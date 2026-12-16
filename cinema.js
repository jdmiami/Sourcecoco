(()=>{var ep=0,Bh=1,tp=2;var cf=1,fl=2,bi=3,On=0,Jt=1,yt=2,Yi=0,nr=1,zh=2,kh=3,Vh=4,np=5,xs=100,ip=101,sp=102,rp=103,op=104,ap=200,cp=201,lp=202,hp=203,Z0=204,K0=205,up=206,fp=207,dp=208,pp=209,mp=210,gp=211,xp=212,_p=213,yp=214,J0=0,j0=1,$0=2,or=3,Q0=4,ec=5,tc=6,nc=7,dl=0,vp=1,Mp=2,Zi=0,bp=1,Sp=2,wp=3,pl=4,Tp=5,Ap=6,Ep=7,Hh="attached",Rp="detached",lf=300,ar=301,cr=302,ic=303,sc=304,Ga=306,bn=1e3,wi=1001,no=1002,cn=1003,ml=1004;var Qs=1005;var gn=1006,Kr=1007;var ci=1008;var Ei=1009,hf=1010,uf=1011,io=1012,gl=1013,Ri=1014,ii=1015,As=1016,xl=1017,_l=1018,lr=1020,ff=35902,df=1021,pf=1022,Nn=1023,mf=1024,gf=1025,ir=1026,hr=1027,yl=1028,vl=1029,xf=1030,Ml=1031;var bl=1033,la=33776,ha=33777,ua=33778,fa=33779,rc=35840,oc=35841,ac=35842,cc=35843,lc=36196,hc=37492,uc=37496,fc=37808,dc=37809,pc=37810,mc=37811,gc=37812,xc=37813,_c=37814,yc=37815,vc=37816,Mc=37817,bc=37818,Sc=37819,wc=37820,Tc=37821,da=36492,Ac=36494,Ec=36495,_f=36283,Rc=36284,Cc=36285,Ic=36286;var ur=2300,fr=2301,d0=2302,Gh=2400,Wh=2401,Xh=2402,Cp=2500;var yf=0,Wa=1,yo=2,Ip=3200,Pp=3201;var Sl=0,Lp=1,Xi="",gt="srgb",ln="srgb-linear",Xa="linear",St="srgb";var Bs=7680;var qh=519,Dp=512,Up=513,Np=514,vf=515,Fp=516,Op=517,Bp=518,zp=519,Pc=35044,Es=35048;var Yh="300 es",Ti=2e3,pa=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,Jr=Math.PI/180,dr=180/Math.PI;function Fn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function wl(i,e){return(i%e+e)%e}function kp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vp(i,e,t){return i!==e?(t-i)/(e-i):0}function jr(i,e,t){return(1-t)*i+t*e}function Hp(i,e,t,n){return jr(i,e,1-Math.exp(-t*n))}function Gp(i,e=1){return e-Math.abs(wl(i,e*2)-e)}function Wp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yp(i,e){return i+Math.random()*(e-i)}function Zp(i){return i*(.5-Math.random())}function Kp(i){i!==void 0&&(Zh=i);let e=Zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(i){return i*Jr}function jp(i){return i*dr}function $p(i){return(i&i-1)===0&&i!==0}function Qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function e1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function t1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Di={DEG2RAD:Jr,RAD2DEG:dr,generateUUID:Fn,clamp:Vt,euclideanModulo:wl,mapLinear:kp,inverseLerp:Vp,lerp:jr,damp:Hp,pingpong:Gp,smoothstep:Wp,smootherstep:Xp,randInt:qp,randFloat:Yp,randFloatSpread:Zp,seededRandom:Kp,degToRad:Jp,radToDeg:jp,isPowerOfTwo:$p,ceilPowerOfTwo:Qp,floorPowerOfTwo:e1,setQuaternionFromProperEuler:t1,normalize:bt,denormalize:ni},Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],I=s[2],T=s[5],S=s[8];return r[0]=o*x+a*v+c*I,r[3]=o*m+a*y+c*T,r[6]=o*p+a*_+c*S,r[1]=l*x+h*v+u*I,r[4]=l*m+h*y+u*T,r[7]=l*p+h*_+u*S,r[2]=f*x+d*v+g*I,r[5]=f*m+d*y+g*T,r[8]=f*p+d*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(p0.makeScale(e,t)),this}rotate(e){return this.premultiply(p0.makeRotation(-e)),this}translate(e,t){return this.premultiply(p0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},p0=new st;function Mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n1(){let i=so("canvas");return i.style.display="block",i}var Kh={};function Yr(i){i in Kh||(Kh[i]=!0,console.warn(i))}function i1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function s1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function r1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?Xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jh=[.64,.33,.3,.6,.15,.06],jh=[.2126,.7152,.0722],$h=[.3127,.329],Qh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[ln]:{primaries:Jh,whitePoint:$h,transfer:Xa,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:jh,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:Jh,whitePoint:$h,transfer:St,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:jh,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});var zs,Lc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=so("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o1=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(m0(s[o].image)):r.push(m0(s[o]))}else r=m0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function m0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a1=0,jt=class i extends Ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=gn,o=ci,a=Nn,c=Ei,l=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Fn(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=lf;jt.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,I=(p+1)/2,T=(h+f)/4,S=(u+x)/4,A=(g+m)/4;return y>_&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=S/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=S/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let I=Math.sqrt(y),T=Math.atan2(I,p*v);m=Math.sin(m*T)/I,a=Math.sin(a*T)/I}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return g0.copy(this).projectOnVector(e),this.sub(g0)}reflect(e){return this.sub(g0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},g0=new N,tu=new ot,Bn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zr),Uo.subVectors(this.max,zr),ks.subVectors(e.a,zr),Vs.subVectors(e.b,zr),Hs.subVectors(e.c,zr),zi.subVectors(Vs,ks),ki.subVectors(Hs,Vs),hs.subVectors(ks,Hs);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-hs.z,hs.y,zi.z,0,-zi.x,ki.z,0,-ki.x,hs.z,0,-hs.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-hs.y,hs.x,0];return!x0(t,ks,Vs,Hs,Uo)||(t=[1,0,0,0,1,0,0,0,1],!x0(t,ks,Vs,Hs,Uo))?!1:(No.crossVectors(zi,ki),t=[No.x,No.y,No.z],x0(t,ks,Vs,Hs,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new N,new N,new N,new N,new N,new N,new N,new N],Qn=new N,Do=new Bn,ks=new N,Vs=new N,Hs=new N,zi=new N,ki=new N,hs=new N,zr=new N,Uo=new N,No=new N,us=new N;function x0(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),c=e.dot(us),l=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var c1=new Bn,kr=new N,_0=new N,Sn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):c1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(_0)),this.expandByPoint(kr.copy(e.center).sub(_0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new N,y0=new N,Fo=new N,Vi=new N,v0=new N,Oo=new N,M0=new N,pr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){y0.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(y0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Vi.dot(this.direction),c=-Vi.dot(Fo),l=Vi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(y0).addScaledVector(Fo,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){v0.subVectors(t,e),Oo.subVectors(n,e),M0.crossVectors(v0,Oo);let o=this.direction.dot(M0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);let c=a*this.direction.dot(Oo.crossVectors(Vi,Oo));if(c<0)return null;let l=a*this.direction.dot(v0.cross(Vi));if(l<0||c+l>o)return null;let h=-a*Vi.dot(M0);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,h1)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Hi.crossVectors(n,vn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Hi.crossVectors(n,vn)),Hi.normalize(),Bo.crossVectors(vn,Hi),s[0]=Hi.x,s[4]=Bo.x,s[8]=vn.x,s[1]=Hi.y,s[5]=Bo.y,s[9]=vn.y,s[2]=Hi.z,s[6]=Bo.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],I=n[15],T=s[0],S=s[4],A=s[8],b=s[12],M=s[1],P=s[5],F=s[9],U=s[13],B=s[2],Z=s[6],G=s[10],q=s[14],k=s[3],oe=s[7],z=s[11],te=s[15];return r[0]=o*T+a*M+c*B+l*k,r[4]=o*S+a*P+c*Z+l*oe,r[8]=o*A+a*F+c*G+l*z,r[12]=o*b+a*U+c*q+l*te,r[1]=h*T+u*M+f*B+d*k,r[5]=h*S+u*P+f*Z+d*oe,r[9]=h*A+u*F+f*G+d*z,r[13]=h*b+u*U+f*q+d*te,r[2]=g*T+x*M+m*B+p*k,r[6]=g*S+x*P+m*Z+p*oe,r[10]=g*A+x*F+m*G+p*z,r[14]=g*b+x*U+m*q+p*te,r[3]=v*T+y*M+_*B+I*k,r[7]=v*S+y*P+_*Z+I*oe,r[11]=v*A+y*F+_*G+I*z,r[15]=v*b+y*U+_*q+I*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,I=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,T=t*v+n*y+s*_+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=v*S,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*S,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*S,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*S,e[4]=y*S,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=_*S,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*S,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*S,e[12]=I*S,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*S,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*S,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,y=c*h,_=c*u,I=n.x,T=n.y,S=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+_)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+y)*S,s[9]=(m-v)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,h=1/o,u=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ti){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Ti)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===pa)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,g,x;if(a===Ti)g=(o+r)*u,x=-2*u;else if(a===pa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new N,ei=new Qe,l1=new N(0,0,0),h1=new N(1,1,1),Hi=new N,Bo=new N,vn=new N,nu=new Qe,iu=new ot,Nt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nt.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u1=0,su=new N,Ws=new ot,_i=new Qe,zo=new N,Vr=new N,f1=new N,d1=new ot,ru=new N(1,0,0),ou=new N(0,1,0),au=new N(0,0,1),cu={type:"added"},p1={type:"removed"},Xs={type:"childadded",child:null},b0={type:"childremoved",child:null},Mt=class i extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Nt,n=new ot,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new st}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(ou,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(ou,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zo.copy(e):zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Vr,zo,this.up):_i.lookAt(zo,Vr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(_i),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p1),b0.child=e,this.dispatchEvent(b0),b0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,f1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,d1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Mt.DEFAULT_UP=new N(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new N,yi=new N,S0=new N,vi=new N,qs=new N,Ys=new N,lu=new N,w0=new N,T0=new N,A0=new N,E0=new _t,R0=new _t,C0=new _t,_s=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),yi.subVectors(n,t),S0.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(yi),c=ti.dot(S0),l=yi.dot(yi),h=yi.dot(S0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return E0.setScalar(0),R0.setScalar(0),C0.setScalar(0),E0.fromBufferAttribute(e,t),R0.fromBufferAttribute(e,n),C0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(E0,r.x),o.addScaledVector(R0,r.y),o.addScaledVector(C0,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),yi.subVectors(e,t),ti.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),ti.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),w0.subVectors(e,n);let c=qs.dot(w0),l=Ys.dot(w0);if(c<=0&&l<=0)return t.copy(n);T0.subVectors(e,s);let h=qs.dot(T0),u=Ys.dot(T0);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(qs,o);A0.subVectors(e,r);let d=qs.dot(A0),g=Ys.dot(A0);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ys,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return lu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(lu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function I0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=wl(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=I0(o,r,e+1/3),this.g=I0(o,r,e),this.b=I0(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return dt.fromWorkingColorSpace(an.copy(this),e),Math.round(Vt(an.r*255,0,255))*65536+Math.round(Vt(an.g*255,0,255))*256+Math.round(Vt(an.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=gt){dt.fromWorkingColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ko);let n=jr(Gi.h,ko.h,t),s=jr(Gi.s,ko.s,t),r=jr(Gi.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ve;Ve.NAMES=bf;var m1=0,xn=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Fn(),this.name="",this.blending=nr,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Z0,this.blendDst=K0,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Z0&&(n.blendSrc=this.blendSrc),this.blendDst!==K0&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends xn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new N,Vo=new Ee,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var _a=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},g1=0,Un=new Qe,P0=new Mt,Zs=new N,Mn=new Bn,Hr=new Bn,Kt=new N,ct=class i extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mf(e)?ya:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return P0.lookAt(e),P0.updateMatrix(),this.applyMatrix4(P0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Mn.min,Hr.min),Mn.expandByPoint(Kt),Kt.addVectors(Mn.max,Hr.max),Mn.expandByPoint(Kt)):(Mn.expandByPoint(Hr.min),Mn.expandByPoint(Hr.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Kt.fromBufferAttribute(a,l),c&&(Zs.fromBufferAttribute(e,l),Kt.add(Zs)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new N,c[A]=new N;let l=new N,h=new N,u=new N,f=new Ee,d=new Ee,g=new Ee,x=new N,m=new N;function p(A,b,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[b].add(x),a[M].add(x),c[A].add(m),c[b].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,b=v.length;A<b;++A){let M=v[A],P=M.start,F=M.count;for(let U=P,B=P+F;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new N,_=new N,I=new N,T=new N;function S(A){I.fromBufferAttribute(s,A),T.copy(I);let b=a[A];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(T,b);let P=_.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,b=v.length;A<b;++A){let M=v[A],P=M.start,F=M.count;for(let U=P,B=P+F;U<B;U+=3)S(e.getX(U+0)),S(e.getX(U+1)),S(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new Qe,fs=new pr,Ho=new Sn,uu=new N,Go=new N,Wo=new N,Xo=new N,L0=new N,qo=new N,fu=new N,Yo=new N,rt=class extends Mt{constructor(e=new ct,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(L0.fromBufferAttribute(u,e),o?qo.addScaledVector(L0,h):qo.addScaledVector(L0.sub(t),h))}t.add(qo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ho.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ho,uu)===null||fs.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,I=y;_<I;_+=3){let T=a.getX(_),S=a.getX(_+1),A=a.getX(_+2);s=Zo(this,p,e,n,l,h,u,T,S,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Zo(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,I=y;_<I;_+=3){let T=_,S=_+1,A=_+2;s=Zo(this,p,e,n,l,h,u,T,S,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Zo(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function x1(i,e,t,n,s,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===On,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yo);return l<t.near||l>t.far?null:{distance:l,point:Yo.clone(),object:i}}function Zo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Go),i.getVertexPosition(c,Wo),i.getVertexPosition(l,Xo);let h=x1(i,e,t,n,Go,Wo,Xo,fu);if(h){let u=new N;_s.getBarycoord(fu,Go,Wo,Xo,u),s&&(h.uv=_s.getInterpolatedAttribute(s,a,c,l,u,new Ee)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,c,l,u,new Ee)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};_s.getNormal(Go,Wo,Xo,f.normal),h.face=f,h.barycoord=u}return h}var dn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(x,m,p,v,y,_,I,T,S,A,b){let M=_/S,P=I/A,F=_/2,U=I/2,B=T/2,Z=S+1,G=A+1,q=0,k=0,oe=new N;for(let z=0;z<G;z++){let te=z*P-U;for(let Me=0;Me<Z;Me++){let be=Me*M-F;oe[x]=be*v,oe[m]=te*y,oe[p]=B,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[p]=T>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Me/S),u.push(1-z/A),q+=1}}for(let z=0;z<A;z++)for(let te=0;te<S;te++){let Me=f+te+Z*z,be=f+te+Z*(z+1),V=f+(te+1)+Z*(z+1),J=f+(te+1)+Z*z;c.push(Me,be,J),c.push(be,V,J),k+=6}a.addGroup(d,k,b),d+=k,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let s in n)e[s]=n[s]}return e}function _1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var y1={clone:mr,merge:fn},v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends xn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=M1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new N,du=new Ee,pu=new Ee,Ht=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,du,pu),t.subVectors(pu,du)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ks=-90,Js=1,Nc=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Ks,Js,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Ks,Js,e,t);r.layers=this.layers,this.add(r);let o=new Ht(Ks,Js,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Ks,Js,e,t);a.layers=this.layers,this.add(a);let c=new Ht(Ks,Js,e,t);c.layers=this.layers,this.add(c);let l=new Ht(Ks,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},va=class extends jt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ar,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Yi});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=gn),new Nc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},D0=new N,b1=new N,S1=new st,Si=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=D0.subVectors(n,t).cross(b1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(D0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||S1.getNormalMatrix(e),s=this.coplanarPoint(D0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Sn,Ko=new N,ro=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+v).normalize(),n[3].setComponents(c-o,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-u,m-x,_-y).normalize(),t===Ti)n[5].setComponents(c+a,f+u,m+x,_+y).normalize();else if(t===pa)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ko.x=s.normal.x>0?e.max.x:e.min.x,Ko.y=s.normal.y>0?e.max.y:e.min.y,Ko.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w1(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ct=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),I=v+1+l*(p+1),T=v+1+l*p;d.push(y,_,T),d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},T1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,U1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,K1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,um=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fm=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gm=`uniform bool receiveShadow;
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
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Sm=`struct PhysicalMaterial {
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
}`,wm=`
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
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l2=`float getShadowMask() {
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
}`,h2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,f2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d2=`#ifdef USE_SKINNING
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
#endif`,p2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_2=`#ifdef USE_TRANSMISSION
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
#endif`,y2=`#ifdef USE_TRANSMISSION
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,w2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T2=`uniform sampler2D t2D;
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
}`,A2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`#include <common>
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
}`,P2=`#if DEPTH_PACKING == 3200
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
}`,L2=`#define DISTANCE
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
}`,D2=`#define DISTANCE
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
}`,U2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F2=`uniform float scale;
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
}`,O2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,z2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,V2=`#define LAMBERT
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
}`,H2=`#define MATCAP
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
}`,G2=`#define MATCAP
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
}`,W2=`#define NORMAL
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
}`,X2=`#define NORMAL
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
}`,q2=`#define PHONG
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
}`,Y2=`#define PHONG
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
}`,Z2=`#define STANDARD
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
}`,K2=`#define STANDARD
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
}`,J2=`#define TOON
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
}`,j2=`#define TOON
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
}`,$2=`uniform float size;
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
}`,Q2=`uniform vec3 diffuse;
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
}`,e3=`#include <common>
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
}`,t3=`uniform vec3 color;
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
}`,n3=`uniform float rotation;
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
}`,i3=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:T1,alphahash_pars_fragment:A1,alphamap_fragment:E1,alphamap_pars_fragment:R1,alphatest_fragment:C1,alphatest_pars_fragment:I1,aomap_fragment:P1,aomap_pars_fragment:L1,batching_pars_vertex:D1,batching_vertex:U1,begin_vertex:N1,beginnormal_vertex:F1,bsdfs:O1,iridescence_fragment:B1,bumpmap_pars_fragment:z1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:G1,color_fragment:W1,color_pars_fragment:X1,color_pars_vertex:q1,color_vertex:Y1,common:Z1,cube_uv_reflection_fragment:K1,defaultnormal_vertex:J1,displacementmap_pars_vertex:j1,displacementmap_vertex:$1,emissivemap_fragment:Q1,emissivemap_pars_fragment:em,colorspace_fragment:tm,colorspace_pars_fragment:nm,envmap_fragment:im,envmap_common_pars_fragment:sm,envmap_pars_fragment:rm,envmap_pars_vertex:om,envmap_physical_pars_fragment:xm,envmap_vertex:am,fog_vertex:cm,fog_pars_vertex:lm,fog_fragment:hm,fog_pars_fragment:um,gradientmap_pars_fragment:fm,lightmap_pars_fragment:dm,lights_lambert_fragment:pm,lights_lambert_pars_fragment:mm,lights_pars_begin:gm,lights_toon_fragment:_m,lights_toon_pars_fragment:ym,lights_phong_fragment:vm,lights_phong_pars_fragment:Mm,lights_physical_fragment:bm,lights_physical_pars_fragment:Sm,lights_fragment_begin:wm,lights_fragment_maps:Tm,lights_fragment_end:Am,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Cm,logdepthbuf_vertex:Im,map_fragment:Pm,map_pars_fragment:Lm,map_particle_fragment:Dm,map_particle_pars_fragment:Um,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:km,morphtarget_vertex:Vm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Km,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:jm,opaque_fragment:$m,packing:Qm,premultiplied_alpha_fragment:e2,project_vertex:t2,dithering_fragment:n2,dithering_pars_fragment:i2,roughnessmap_fragment:s2,roughnessmap_pars_fragment:r2,shadowmap_pars_fragment:o2,shadowmap_pars_vertex:a2,shadowmap_vertex:c2,shadowmask_pars_fragment:l2,skinbase_vertex:h2,skinning_pars_vertex:u2,skinning_vertex:f2,skinnormal_vertex:d2,specularmap_fragment:p2,specularmap_pars_fragment:m2,tonemapping_fragment:g2,tonemapping_pars_fragment:x2,transmission_fragment:_2,transmission_pars_fragment:y2,uv_pars_fragment:v2,uv_pars_vertex:M2,uv_vertex:b2,worldpos_vertex:S2,background_vert:w2,background_frag:T2,backgroundCube_vert:A2,backgroundCube_frag:E2,cube_vert:R2,cube_frag:C2,depth_vert:I2,depth_frag:P2,distanceRGBA_vert:L2,distanceRGBA_frag:D2,equirect_vert:U2,equirect_frag:N2,linedashed_vert:F2,linedashed_frag:O2,meshbasic_vert:B2,meshbasic_frag:z2,meshlambert_vert:k2,meshlambert_frag:V2,meshmatcap_vert:H2,meshmatcap_frag:G2,meshnormal_vert:W2,meshnormal_frag:X2,meshphong_vert:q2,meshphong_frag:Y2,meshphysical_vert:Z2,meshphysical_frag:K2,meshtoon_vert:J2,meshtoon_frag:j2,points_vert:$2,points_frag:Q2,shadow_vert:e3,shadow_frag:t3,sprite_vert:n3,sprite_frag:i3},ze={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ai={basic:{uniforms:fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:fn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:fn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:fn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:fn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:fn([ze.points,ze.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:fn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:fn([ze.common,ze.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:fn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:fn([ze.sprite,ze.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:fn([ze.common,ze.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:fn([ze.lights,ze.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ai.physical={uniforms:fn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Jo={r:0,b:0,g:0},ps=new Nt,s3=new Qe;function r3(i,e,t,n,s,r,o){let a=new Ve(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,_=g(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===Ga)?(h===void 0&&(h=new rt(new dn(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:mr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s3.makeRotationFromEuler(ps)),h.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new rt(new Ct(2,2),new Bt({name:"BackgroundMaterial",uniforms:mr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Jo,Sf(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m}}function o3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,F,U,B){let Z=!1,G=u(U,F,P);r!==G&&(r=G,l(r.object)),Z=d(M,U,F,B),Z&&g(M,U,F,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,_(M,P,F,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,F){let U=F.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let Z=B[P.id];Z===void 0&&(Z={},B[P.id]=Z);let G=Z[U];return G===void 0&&(G=f(c()),Z[U]=G),G}function f(M){let P=[],F=[],U=[];for(let B=0;B<t;B++)P[B]=0,F[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,P,F,U){let B=r.attributes,Z=P.attributes,G=0,q=F.getAttributes();for(let k in q)if(q[k].location>=0){let z=B[k],te=Z[k];if(te===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),z===void 0||z.attribute!==te||te&&z.data!==te.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(M,P,F,U){let B={},Z=P.attributes,G=0,q=F.getAttributes();for(let k in q)if(q[k].location>=0){let z=Z[k];z===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(z=M.instanceColor));let te={};te.attribute=z,z&&z.data&&(te.data=z.data),B[k]=te,G++}r.attributes=B,r.attributesNum=G,r.index=U}function x(){let M=r.newAttributes;for(let P=0,F=M.length;P<F;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let F=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;F[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),B[M]!==P&&(i.vertexAttribDivisor(M,P),B[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let F=0,U=P.length;F<U;F++)P[F]!==M[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(M,P,F,U,B,Z,G){G===!0?i.vertexAttribIPointer(M,P,F,B,Z):i.vertexAttribPointer(M,P,F,U,B,Z)}function _(M,P,F,U){x();let B=U.attributes,Z=F.getAttributes(),G=P.defaultAttributeValues;for(let q in Z){let k=Z[q];if(k.location>=0){let oe=B[q];if(oe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let z=oe.normalized,te=oe.itemSize,Me=e.get(oe);if(Me===void 0)continue;let be=Me.buffer,V=Me.type,J=Me.bytesPerElement,H=V===i.INT||V===i.UNSIGNED_INT||oe.gpuType===gl;if(oe.isInterleavedBufferAttribute){let ee=oe.data,ve=ee.stride,Ie=oe.offset;if(ee.isInstancedInterleavedBuffer){for(let Pe=0;Pe<k.locationSize;Pe++)p(k.location+Pe,ee.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Pe=0;Pe<k.locationSize;Pe++)m(k.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,be);for(let Pe=0;Pe<k.locationSize;Pe++)y(k.location+Pe,te/k.locationSize,V,z,ve*J,(Ie+te/k.locationSize*Pe)*J,H)}else{if(oe.isInstancedBufferAttribute){for(let ee=0;ee<k.locationSize;ee++)p(k.location+ee,oe.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee);i.bindBuffer(i.ARRAY_BUFFER,be);for(let ee=0;ee<k.locationSize;ee++)y(k.location+ee,te/k.locationSize,V,z,te*J,te/k.locationSize*ee*J,H)}}else if(G!==void 0){let z=G[q];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(k.location,z);break;case 3:i.vertexAttrib3fv(k.location,z);break;case 4:i.vertexAttrib4fv(k.location,z);break;default:i.vertexAttrib1fv(k.location,z)}}}}v()}function I(){A();for(let M in n){let P=n[M];for(let F in P){let U=P[F];for(let B in U)h(U[B].object),delete U[B];delete P[F]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let F in P){let U=P[F];for(let B in U)h(U[B].object),delete U[B];delete P[F]}delete n[M.id]}function S(M){for(let P in n){let F=n[P];if(F[M.id]===void 0)continue;let U=F[M.id];for(let B in U)h(U[B].object),delete U[B];delete F[M.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function a3(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Nn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ei&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ii&&!A)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:T}}function l3(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Si,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let I=0;I!==y;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function h3(i){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=ar:a===sc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===sc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var xr=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},er=4,mu=[.125,.215,.35,.446,.526,.582],ys=20,U0=new xr,gu=new Ve,N0=null,F0=0,O0=0,B0=!1,gs=(1+Math.sqrt(5))/2,js=1/gs,xu=[new N(-gs,js,0),new N(gs,js,0),new N(-js,0,gs),new N(js,0,gs),new N(0,gs,-js),new N(0,gs,js),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],_r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){N0=this._renderer.getRenderTarget(),F0=this._renderer.getActiveCubeFace(),O0=this._renderer.getActiveMipmapLevel(),B0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(N0,F0,O0),this._renderer.xr.enabled=B0,e.scissorTest=!1,jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),N0=this._renderer.getRenderTarget(),F0=this._renderer.getActiveCubeFace(),O0=this._renderer.getActiveMipmapLevel(),B0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:As,format:Nn,colorSpace:ln,depthBuffer:!1},s=_u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_u(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u3(r)),this._blurMaterial=f3(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,U0)}_sceneToCubeUV(e,t,n,s){let a=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(gu),h.toneMapping=Zi,h.autoClear=!1;let d=new Dt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new rt(new dn,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(gu),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;jo(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ar||e.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;jo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,U0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xu[(s-r-1)%xu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let p=[],v=0;for(let S=0;S<ys;++S){let A=S/x,b=Math.exp(-A*A/2);p.push(b),S===0?v+=b:S<m&&(v+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],I=3*_*(s>y-er?s-y+er:0),T=4*(this._cubeSize-_);jo(t,I,T,3*_,2*_),c.setRenderTarget(t),c.render(u,U0)}};function u3(i){let e=[],t=[],n=[],s=i,r=i-er+1+mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-er?c=mu[o-i+er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,A=T>2?0:-1,b=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];v.set(b,x*g*T),y.set(f,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let I=new ct;I.setAttribute("position",new Lt(v,x)),I.setAttribute("uv",new Lt(y,m)),I.setAttribute("faceIndex",new Lt(_,p)),e.push(I),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _u(i,e,t){let n=new si(i,e,t);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function f3(i,e,t){let n=new Float32Array(ys),s=new N(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function yu(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tl(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function vu(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Tl(){return`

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
	`}function d3(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ic||c===sc,h=c===ar||c===cr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _r(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new _r(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function p3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function m3(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let I=v[y+0],T=v[y+1],S=v[y+2];f.push(I,T,T,S,S,I)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let I=y+0,T=y+1,S=y+2;f.push(I,T,T,S,S,I)}}else return;let m=new(Mf(f)?ya:_a)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function g3(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _3(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*I*4*u),S=new ga(T,_,I,u);S.type=ii,S.needsUpdate=!0;let A=y*4;for(let M=0;M<u;M++){let P=m[M],F=p[M],U=v[M],B=_*I*4*M;for(let Z=0;Z<P.count;Z++){let G=Z*A;d===!0&&(s.fromBufferAttribute(P,Z),T[B+G+0]=s.x,T[B+G+1]=s.y,T[B+G+2]=s.z,T[B+G+3]=0),g===!0&&(s.fromBufferAttribute(F,Z),T[B+G+4]=s.x,T[B+G+5]=s.y,T[B+G+6]=s.z,T[B+G+7]=0),x===!0&&(s.fromBufferAttribute(U,Z),T[B+G+8]=s.x,T[B+G+9]=s.y,T[B+G+10]=s.z,T[B+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new Ee(_,I)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function y3(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var yr=class extends jt{constructor(e,t,n,s,r,o,a,c,l,h=ir){if(h!==ir&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=Ri),n===void 0&&h===hr&&(n=lr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tf=new jt,Mu=new yr(1,1),Af=new ga,Ef=new Uc,Rf=new va,bu=[],Su=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qa(i,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function b3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function S3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function w3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Wt(t,n)}}function T3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Wt(t,n)}}function A3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Wt(t,n)}}function E3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function C3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function I3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function P3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function D3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function U3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function N3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mu.compareFunction=vf,r=Mu):r=Tf,t.setTexture2D(e||r,s)}function F3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ef,s)}function O3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rf,s)}function B3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Af,s)}function z3(i){switch(i){case 5126:return v3;case 35664:return M3;case 35665:return b3;case 35666:return S3;case 35674:return w3;case 35675:return T3;case 35676:return A3;case 5124:case 35670:return E3;case 35667:case 35671:return R3;case 35668:case 35672:return C3;case 35669:case 35673:return I3;case 5125:return P3;case 36294:return L3;case 36295:return D3;case 36296:return U3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return F3;case 35680:case 36300:case 36308:case 36293:return O3;case 36289:case 36303:case 36311:case 36292:return B3}}function k3(i,e){i.uniform1fv(this.addr,e)}function V3(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function H3(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function G3(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function W3(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X3(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q3(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y3(i,e){i.uniform1iv(this.addr,e)}function Z3(i,e){i.uniform2iv(this.addr,e)}function K3(i,e){i.uniform3iv(this.addr,e)}function J3(i,e){i.uniform4iv(this.addr,e)}function j3(i,e){i.uniform1uiv(this.addr,e)}function $3(i,e){i.uniform2uiv(this.addr,e)}function Q3(i,e){i.uniform3uiv(this.addr,e)}function eg(i,e){i.uniform4uiv(this.addr,e)}function tg(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tf,r[o])}function ng(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ef,r[o])}function ig(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rf,r[o])}function sg(i,e,t){let n=this.cache,s=e.length,r=qa(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Af,r[o])}function rg(i){switch(i){case 5126:return k3;case 35664:return V3;case 35665:return H3;case 35666:return G3;case 35674:return W3;case 35675:return X3;case 35676:return q3;case 5124:case 35670:return Y3;case 35667:case 35671:return Z3;case 35668:case 35672:return K3;case 35669:case 35673:return J3;case 5125:return j3;case 36294:return $3;case 36295:return Q3;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z3(t.type)}},Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rg(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},z0=/(\w+)(\])?(\[|\.)?/g;function Eu(i,e){i.seq.push(e),i.map[e.id]=e}function og(i,e,t){let n=i.name,s=n.length;for(z0.lastIndex=0;;){let r=z0.exec(n),o=z0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Eu(t,l===void 0?new Oc(a,i,e):new Bc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new zc(a),Eu(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);og(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ag=37297,cg=0;function lg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Cu=new st;function hg(i){dt._getMatrix(Cu,dt.workingColorSpace,i);let e=`mat3( ${Cu.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Xa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Iu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+lg(i.getShaderSource(e),o)}else return s}function ug(i,e){let t=hg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,e){let t;switch(e){case bp:t="Linear";break;case Sp:t="Reinhard";break;case wp:t="Cineon";break;case pl:t="ACESFilmic";break;case Ap:t="AgX";break;case Ep:t="Neutral";break;case Tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $o=new N;function dg(){dt.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),e=$o.y.toFixed(4),t=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function mg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Zr(i){return i!==""}function Pu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(xg,yg)}var _g=new Map;function yg(i,e){let t=it[e];if(t===void 0){let n=_g.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kc(t)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(vg,Mg)}function Mg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function bg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case cr:e="ENVMAP_TYPE_CUBE";break;case Ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===cr&&(e="ENVMAP_MODE_REFRACTION"),e}function Tg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case Mp:e="ENVMAP_BLENDING_ADD";break}return e}function Ag(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Eg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=bg(t),l=Sg(t),h=wg(t),u=Tg(t),f=Ag(t),d=pg(t),g=mg(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(m=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?it.tonemapping_pars_fragment:"",t.toneMapping!==Zi?fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ug("linearToOutputTexel",t.outputColorSpace),dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),o=kc(o),o=Pu(o,t),o=Lu(o,t),a=kc(a),a=Pu(a,t),a=Lu(a,t),o=Du(o),a=Du(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,I=Ru(s,s.VERTEX_SHADER,y),T=Ru(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(I).trim(),B=s.getShaderInfoLog(T).trim(),Z=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,T);else{let q=Iu(s,I,"vertex"),k=Iu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+q+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||B==="")&&(G=!1);G&&(P.diagnostics={runnable:Z,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(I),s.deleteShader(T),A=new rr(s,x),b=gg(s,x)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,ag)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=T,this}var Rg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hc(e),t.set(e,n)),n}},Hc=class{constructor(e){this.id=Rg++,this.code=e,this.usedTimes=0}};function Cg(i,e,t,n,s,r,o){let a=new xa,c=new Vc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,F,U){let B=F.fog,Z=U.geometry,G=b.isMeshStandardMaterial?F.environment:null,q=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),k=q&&q.mapping===Ga?q.image.height:null,oe=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let z=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,te=z!==void 0?z.length:0,Me=0;Z.morphAttributes.position!==void 0&&(Me=1),Z.morphAttributes.normal!==void 0&&(Me=2),Z.morphAttributes.color!==void 0&&(Me=3);let be,V,J,H;if(oe){let et=ai[oe];be=et.vertexShader,V=et.fragmentShader}else be=b.vertexShader,V=b.fragmentShader,c.update(b),J=c.getVertexShaderID(b),H=c.getFragmentShaderID(b);let ee=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Oe=!!b.map,D=!!b.matcap,$=!!q,C=!!b.aoMap,ge=!!b.lightMap,re=!!b.bumpMap,Ae=!!b.normalMap,L=!!b.displacementMap,W=!!b.emissiveMap,j=!!b.metalnessMap,E=!!b.roughnessMap,w=b.anisotropy>0,X=b.clearcoat>0,Q=b.dispersion>0,me=b.iridescence>0,he=b.sheen>0,ne=b.transmission>0,pe=w&&!!b.anisotropyMap,_e=X&&!!b.clearcoatMap,Re=X&&!!b.clearcoatNormalMap,ae=X&&!!b.clearcoatRoughnessMap,ye=me&&!!b.iridescenceMap,Ce=me&&!!b.iridescenceThicknessMap,Be=he&&!!b.sheenColorMap,Le=he&&!!b.sheenRoughnessMap,Xe=!!b.specularMap,He=!!b.specularColorMap,$e=!!b.specularIntensityMap,O=ne&&!!b.transmissionMap,we=ne&&!!b.thicknessMap,ce=!!b.gradientMap,fe=!!b.alphaMap,Ne=b.alphaTest>0,Ue=!!b.alphaHash,We=!!b.extensions,Ke=Zi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let je={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:be,fragmentShader:V,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ln,alphaToCoverage:!!b.alphaToCoverage,map:Oe,matcap:D,envMap:$,envMapMode:$&&q.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:ge,bumpMap:re,normalMap:Ae,displacementMap:f&&L,emissiveMap:W,normalMapObjectSpace:Ae&&b.normalMapType===Lp,normalMapTangentSpace:Ae&&b.normalMapType===Sl,metalnessMap:j,roughnessMap:E,anisotropy:w,anisotropyMap:pe,clearcoat:X,clearcoatMap:_e,clearcoatNormalMap:Re,clearcoatRoughnessMap:ae,dispersion:Q,iridescence:me,iridescenceMap:ye,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:Be,sheenRoughnessMap:Le,specularMap:Xe,specularColorMap:He,specularIntensityMap:$e,transmission:ne,transmissionMap:O,thicknessMap:we,gradientMap:ce,opaque:b.transparent===!1&&b.blending===nr&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ne,alphaHash:Ue,combine:b.combine,mapUv:Oe&&x(b.map.channel),aoMapUv:C&&x(b.aoMap.channel),lightMapUv:ge&&x(b.lightMap.channel),bumpMapUv:re&&x(b.bumpMap.channel),normalMapUv:Ae&&x(b.normalMap.channel),displacementMapUv:L&&x(b.displacementMap.channel),emissiveMapUv:W&&x(b.emissiveMap.channel),metalnessMapUv:j&&x(b.metalnessMap.channel),roughnessMapUv:E&&x(b.roughnessMap.channel),anisotropyMapUv:pe&&x(b.anisotropyMap.channel),clearcoatMapUv:_e&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&x(b.sheenRoughnessMap.channel),specularMapUv:Xe&&x(b.specularMap.channel),specularColorMapUv:He&&x(b.specularColorMap.channel),specularIntensityMapUv:$e&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:we&&x(b.thicknessMap.channel),alphaMapUv:fe&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ae||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&(Oe||fe),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Oe&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:W&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yt,flipSided:b.side===Jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:We&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&b.extensions.multiDraw===!0||Pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],P;if(M){let F=ai[M];P=y1.clone(F.uniforms)}else P=b.uniforms;return P}function I(b,M){let P;for(let F=0,U=h.length;F<U;F++){let B=h[F];if(B.cacheKey===M){P=B,++P.usedTimes;break}}return P===void 0&&(P=new Eg(i,M,b,r),h.push(P)),P}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function S(b){c.remove(b)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:T,releaseShaderCache:S,programs:h,dispose:A}}function Ig(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Pg),n.length>1&&n.sort(f||Nu),s.length>1&&s.sort(f||Nu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Lg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Fu,i.set(n,[o])):s>=r.length?(o=new Fu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ve};break;case"SpotLight":t={position:new N,direction:new N,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ng=0;function Fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Og(i){let e=new Dg,t=Ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Qe,o=new Qe;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,I=0,T=0,S=0;l.sort(Fg);for(let b=0,M=l.length;b<M;b++){let P=l[b],F=P.color,U=P.intensity,B=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*U,u+=F.g*U,f+=F.b*U;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],U);S++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,k=t.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=G,d++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(F).multiplyScalar(U),G.distance=B,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[x]=G;let q=P.shadow;if(P.map&&(n.spotLightMap[I]=P.map,I++,q.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=q.matrix,P.castShadow){let k=t.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=Z,_++}x++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(F).multiplyScalar(U),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let q=P.shadow,k=t.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(U),G.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==I||A.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=S,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=I,A.numLightProbes=S,n.version=Ng++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Ou(i){let e=new Og(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Bg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ou(i),e.set(s,[a])):r>=o.length?(a=new Ou(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gc=class extends xn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends xn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function Vg(i,e,t){let n=new ro,s=new Ee,r=new Ee,o=new _t,a=new Gc({depthPacking:Pp}),c=new Wc,l={},h=t.maxTextureSize,u={[On]:Jt,[Jt]:On,[yt]:yt},f=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:zg,fragmentShader:kg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let p=this.type;this.render=function(T,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Yi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=p!==bi&&this.type===bi,B=p===bi&&this.type!==bi;for(let Z=0,G=T.length;Z<G;Z++){let q=T[Z],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let oe=k.getFrameExtents();if(s.multiply(oe),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,k.mapSize.y=r.y)),k.map===null||U===!0||B===!0){let te=this.type!==bi?{minFilter:cn,magFilter:cn}:{};k.map!==null&&k.map.dispose(),k.map=new si(s.x,s.y,te),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let z=k.getViewportCount();for(let te=0;te<z;te++){let Me=k.getViewport(te);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),F.viewport(o),k.updateMatrices(q,te),n=k.getFrustum(),_(S,A,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===bi&&v(k,A),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,P)};function v(T,S){let A=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(S,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(S,null,A,d,x,null)}function y(T,S,A,b){let M=null,P=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)M=P;else if(M=A.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let F=M.uuid,U=S.uuid,B=l[F];B===void 0&&(B={},l[F]=B);let Z=B[U];Z===void 0&&(Z=M.clone(),B[U]=Z,S.addEventListener("dispose",I)),M=Z}if(M.visible=S.visible,M.wireframe=S.wireframe,b===bi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:u[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=A}return M}function _(T,S,A,b,M){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===bi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let U=e.update(T),B=T.material;if(Array.isArray(B)){let Z=U.groups;for(let G=0,q=Z.length;G<q;G++){let k=Z[G],oe=B[k.materialIndex];if(oe&&oe.visible){let z=y(T,oe,b,M);T.onBeforeShadow(i,T,S,A,U,z,k),i.renderBufferDirect(A,null,U,z,T,k),T.onAfterShadow(i,T,S,A,U,z,k)}}}else if(B.visible){let Z=y(T,B,b,M);T.onBeforeShadow(i,T,S,A,U,Z,null),i.renderBufferDirect(A,null,U,Z,T,null),T.onAfterShadow(i,T,S,A,U,Z,null)}}let F=T.children;for(let U=0,B=F.length;U<B;U++)_(F[U],S,A,b,M)}function I(T){T.target.removeEventListener("dispose",I);for(let A in l){let b=l[A],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Hg={[J0]:j0,[$0]:tc,[Q0]:nc,[or]:ec,[j0]:J0,[tc]:$0,[nc]:Q0,[ec]:or};function Gg(i,e){function t(){let O=!1,we=new _t,ce=null,fe=new _t(0,0,0,0);return{setMask:function(Ne){ce!==Ne&&!O&&(i.colorMask(Ne,Ne,Ne,Ne),ce=Ne)},setLocked:function(Ne){O=Ne},setClear:function(Ne,Ue,We,Ke,je){je===!0&&(Ne*=Ke,Ue*=Ke,We*=Ke),we.set(Ne,Ue,We,Ke),fe.equals(we)===!1&&(i.clearColor(Ne,Ue,We,Ke),fe.copy(we))},reset:function(){O=!1,ce=null,fe.set(-1,0,0,0)}}}function n(){let O=!1,we=!1,ce=null,fe=null,Ne=null;return{setReversed:function(Ue){if(we!==Ue){let We=e.get("EXT_clip_control");we?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Ke=Ne;Ne=null,this.setClear(Ke)}we=Ue},getReversed:function(){return we},setTest:function(Ue){Ue?ee(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Ue){ce!==Ue&&!O&&(i.depthMask(Ue),ce=Ue)},setFunc:function(Ue){if(we&&(Ue=Hg[Ue]),fe!==Ue){switch(Ue){case J0:i.depthFunc(i.NEVER);break;case j0:i.depthFunc(i.ALWAYS);break;case $0:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Q0:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Ue}},setLocked:function(Ue){O=Ue},setClear:function(Ue){Ne!==Ue&&(we&&(Ue=1-Ue),i.clearDepth(Ue),Ne=Ue)},reset:function(){O=!1,ce=null,fe=null,Ne=null,we=!1}}}function s(){let O=!1,we=null,ce=null,fe=null,Ne=null,Ue=null,We=null,Ke=null,je=null;return{setTest:function(et){O||(et?ee(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(et){we!==et&&!O&&(i.stencilMask(et),we=et)},setFunc:function(et,At,ht){(ce!==et||fe!==At||Ne!==ht)&&(i.stencilFunc(et,At,ht),ce=et,fe=At,Ne=ht)},setOp:function(et,At,ht){(Ue!==et||We!==At||Ke!==ht)&&(i.stencilOp(et,At,ht),Ue=et,We=At,Ke=ht)},setLocked:function(et){O=et},setClear:function(et){je!==et&&(i.clearStencil(et),je=et)},reset:function(){O=!1,we=null,ce=null,fe=null,Ne=null,Ue=null,We=null,Ke=null,je=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,I=null,T=null,S=new Ve(0,0,0),A=0,b=!1,M=null,P=null,F=null,U=null,B=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=q>=2);let oe=null,z={},te=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),be=new _t().fromArray(te),V=new _t().fromArray(Me);function J(O,we,ce,fe){let Ne=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(O,Ue),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ce;We++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(we,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(we+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Ue}let H={};H[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(or),re(!1),Ae(Bh),ee(i.CULL_FACE),C(Yi);function ee(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ve(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ie(O,we){return u[O]!==we?(i.bindFramebuffer(O,we),u[O]=we,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=we),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=we),!0):!1}function Pe(O,we){let ce=d,fe=!1;if(O){ce=f.get(we),ce===void 0&&(ce=[],f.set(we,ce));let Ne=O.textures;if(ce.length!==Ne.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,We=Ne.length;Ue<We;Ue++)ce[Ue]=i.COLOR_ATTACHMENT0+Ue;ce.length=Ne.length,fe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ce)}function Oe(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let D={[xs]:i.FUNC_ADD,[ip]:i.FUNC_SUBTRACT,[sp]:i.FUNC_REVERSE_SUBTRACT};D[rp]=i.MIN,D[op]=i.MAX;let $={[ap]:i.ZERO,[cp]:i.ONE,[lp]:i.SRC_COLOR,[Z0]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[K0]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[_p]:i.CONSTANT_ALPHA,[yp]:i.ONE_MINUS_CONSTANT_ALPHA};function C(O,we,ce,fe,Ne,Ue,We,Ke,je,et){if(O===Yi){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),O!==np){if(O!==m||et!==b){if((p!==xs||_!==xs)&&(i.blendEquation(i.FUNC_ADD),p=xs,_=xs),et)switch(O){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zh:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,I=null,T=null,S.set(0,0,0),A=0,m=O,b=et}return}Ne=Ne||we,Ue=Ue||ce,We=We||fe,(we!==p||Ne!==_)&&(i.blendEquationSeparate(D[we],D[Ne]),p=we,_=Ne),(ce!==v||fe!==y||Ue!==I||We!==T)&&(i.blendFuncSeparate($[ce],$[fe],$[Ue],$[We]),v=ce,y=fe,I=Ue,T=We),(Ke.equals(S)===!1||je!==A)&&(i.blendColor(Ke.r,Ke.g,Ke.b,je),S.copy(Ke),A=je),m=O,b=!1}function ge(O,we){O.side===yt?ve(i.CULL_FACE):ee(i.CULL_FACE);let ce=O.side===Jt;we&&(ce=!ce),re(ce),O.blending===nr&&O.transparent===!1?C(Yi):C(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let fe=O.stencilWrite;a.setTest(fe),fe&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),W(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(O){M!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),M=O)}function Ae(O){O!==ep?(ee(i.CULL_FACE),O!==P&&(O===Bh?i.cullFace(i.BACK):O===tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=O}function L(O){O!==F&&(G&&i.lineWidth(O),F=O)}function W(O,we,ce){O?(ee(i.POLYGON_OFFSET_FILL),(U!==we||B!==ce)&&(i.polygonOffset(we,ce),U=we,B=ce)):ve(i.POLYGON_OFFSET_FILL)}function j(O){O?ee(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function E(O){O===void 0&&(O=i.TEXTURE0+Z-1),oe!==O&&(i.activeTexture(O),oe=O)}function w(O,we,ce){ce===void 0&&(oe===null?ce=i.TEXTURE0+Z-1:ce=oe);let fe=z[ce];fe===void 0&&(fe={type:void 0,texture:void 0},z[ce]=fe),(fe.type!==O||fe.texture!==we)&&(oe!==ce&&(i.activeTexture(ce),oe=ce),i.bindTexture(O,we||H[O]),fe.type=O,fe.texture=we)}function X(){let O=z[oe];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Be(O){be.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),be.copy(O))}function Le(O){V.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function Xe(O,we){let ce=l.get(we);ce===void 0&&(ce=new WeakMap,l.set(we,ce));let fe=ce.get(O);fe===void 0&&(fe=i.getUniformBlockIndex(we,O.name),ce.set(O,fe))}function He(O,we){let fe=l.get(we).get(O);c.get(we)!==fe&&(i.uniformBlockBinding(we,fe,O.__bindingPointIndex),c.set(we,fe))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},oe=null,z={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,I=null,T=null,S=new Ve(0,0,0),A=0,b=!1,M=null,P=null,F=null,U=null,B=null,be.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ve,bindFramebuffer:Ie,drawBuffers:Pe,useProgram:Oe,setBlending:C,setMaterial:ge,setFlipSided:re,setCullFace:Ae,setLineWidth:L,setPolygonOffset:W,setScissorTest:j,activeTexture:E,bindTexture:w,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:me,texImage2D:ye,texImage3D:Ce,updateUBOMapping:Xe,uniformBlockBinding:He,texStorage2D:Re,texStorage3D:ae,texSubImage2D:he,texSubImage3D:ne,compressedTexSubImage2D:pe,compressedTexSubImage3D:_e,scissor:Be,viewport:Le,reset:$e}}function Bu(i,e,t,n){let s=Wg(n);switch(t){case df:return i*e;case mf:return i*e;case gf:return i*e*2;case yl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case xf:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case pf:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case la:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(i,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(i,8)*Math.max(e,8)/2;case lc:case hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case da:case Ac:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _f:case Rc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(i){switch(i){case Ei:case hf:return{byteLength:1,components:1};case io:case uf:case As:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Ri:case gl:case ii:return{byteLength:4,components:1};case ff:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,w){return d?new OffscreenCanvas(E,w):so("canvas")}function x(E,w,X){let Q=1,me=j(E);if((me.width>X||me.height>X)&&(Q=X/Math.max(me.width,me.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let he=Math.floor(Q*me.width),ne=Math.floor(Q*me.height);u===void 0&&(u=g(he,ne));let pe=w?g(he,ne):u;return pe.width=he,pe.height=ne,pe.getContext("2d").drawImage(E,0,0,he,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+he+"x"+ne+")."),pe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,w,X,Q,me=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let he=w;if(w===i.RED&&(X===i.FLOAT&&(he=i.R32F),X===i.HALF_FLOAT&&(he=i.R16F),X===i.UNSIGNED_BYTE&&(he=i.R8)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.R8UI),X===i.UNSIGNED_SHORT&&(he=i.R16UI),X===i.UNSIGNED_INT&&(he=i.R32UI),X===i.BYTE&&(he=i.R8I),X===i.SHORT&&(he=i.R16I),X===i.INT&&(he=i.R32I)),w===i.RG&&(X===i.FLOAT&&(he=i.RG32F),X===i.HALF_FLOAT&&(he=i.RG16F),X===i.UNSIGNED_BYTE&&(he=i.RG8)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.RG8UI),X===i.UNSIGNED_SHORT&&(he=i.RG16UI),X===i.UNSIGNED_INT&&(he=i.RG32UI),X===i.BYTE&&(he=i.RG8I),X===i.SHORT&&(he=i.RG16I),X===i.INT&&(he=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.RGB8UI),X===i.UNSIGNED_SHORT&&(he=i.RGB16UI),X===i.UNSIGNED_INT&&(he=i.RGB32UI),X===i.BYTE&&(he=i.RGB8I),X===i.SHORT&&(he=i.RGB16I),X===i.INT&&(he=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),X===i.UNSIGNED_INT&&(he=i.RGBA32UI),X===i.BYTE&&(he=i.RGBA8I),X===i.SHORT&&(he=i.RGBA16I),X===i.INT&&(he=i.RGBA32I)),w===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),w===i.RGBA){let ne=me?Xa:dt.getTransfer(Q);X===i.FLOAT&&(he=i.RGBA32F),X===i.HALF_FLOAT&&(he=i.RGBA16F),X===i.UNSIGNED_BYTE&&(he=ne===St?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(E,w){let X;return E?w===null||w===Ri||w===lr?X=i.DEPTH24_STENCIL8:w===ii?X=i.DEPTH32F_STENCIL8:w===io&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ri||w===lr?X=i.DEPTH_COMPONENT24:w===ii?X=i.DEPTH_COMPONENT32F:w===io&&(X=i.DEPTH_COMPONENT16),X}function I(E,w){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==cn&&E.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function T(E){let w=E.target;w.removeEventListener("dispose",T),A(w),w.isVideoTexture&&h.delete(w)}function S(E){let w=E.target;w.removeEventListener("dispose",S),M(w)}function A(E){let w=n.get(E);if(w.__webglInit===void 0)return;let X=E.source,Q=f.get(X);if(Q){let me=Q[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(E),Object.keys(Q).length===0&&f.delete(X)}n.remove(E)}function b(E){let w=n.get(E);i.deleteTexture(w.__webglTexture);let X=E.source,Q=f.get(X);delete Q[w.__cacheKey],o.memory.textures--}function M(E){let w=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let me=0;me<w.__webglFramebuffer[Q].length;me++)i.deleteFramebuffer(w.__webglFramebuffer[Q][me]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=E.textures;for(let Q=0,me=X.length;Q<me;Q++){let he=n.get(X[Q]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(E)}let P=0;function F(){P=0}function U(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function B(E){let w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function Z(E,w){let X=n.get(E);if(E.isVideoTexture&&L(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){let Q=E.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,E,w);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function G(E,w){let X=n.get(E);if(E.version>0&&X.__version!==E.version){V(X,E,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function q(E,w){let X=n.get(E);if(E.version>0&&X.__version!==E.version){V(X,E,w);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function k(E,w){let X=n.get(E);if(E.version>0&&X.__version!==E.version){J(X,E,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let oe={[bn]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},z={[cn]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Kr]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},te={[Dp]:i.NEVER,[zp]:i.ALWAYS,[Up]:i.LESS,[vf]:i.LEQUAL,[Np]:i.EQUAL,[Bp]:i.GEQUAL,[Fp]:i.GREATER,[Op]:i.NOTEQUAL};function Me(E,w){if(w.type===ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===gn||w.magFilter===Kr||w.magFilter===Qs||w.magFilter===ci||w.minFilter===gn||w.minFilter===Kr||w.minFilter===Qs||w.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,oe[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,oe[w.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,oe[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,z[w.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,z[w.minFilter]),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,te[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Qs&&w.minFilter!==ci||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function be(E,w){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",T));let Q=w.source,me=f.get(Q);me===void 0&&(me={},f.set(Q,me));let he=B(w);if(he!==E.__cacheKey){me[he]===void 0&&(me[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),me[he].usedTimes++;let ne=me[E.__cacheKey];ne!==void 0&&(me[E.__cacheKey].usedTimes--,ne.usedTimes===0&&b(w)),E.__cacheKey=he,E.__webglTexture=me[he].texture}return X}function V(E,w,X){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);let me=be(E,w),he=w.source;t.bindTexture(Q,E.__webglTexture,i.TEXTURE0+X);let ne=n.get(he);if(he.version!==ne.__version||me===!0){t.activeTexture(i.TEXTURE0+X);let pe=dt.getPrimaries(dt.workingColorSpace),_e=w.colorSpace===Xi?null:dt.getPrimaries(w.colorSpace),Re=w.colorSpace===Xi||pe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ae=x(w.image,!1,s.maxTextureSize);ae=W(w,ae);let ye=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),Be=y(w.internalFormat,ye,Ce,w.colorSpace,w.isVideoTexture);Me(Q,w);let Le,Xe=w.mipmaps,He=w.isVideoTexture!==!0,$e=ne.__version===void 0||me===!0,O=he.dataReady,we=I(w,ae);if(w.isDepthTexture)Be=_(w.format===hr,w.type),$e&&(He?t.texStorage2D(i.TEXTURE_2D,1,Be,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,Be,ae.width,ae.height,0,ye,Ce,null));else if(w.isDataTexture)if(Xe.length>0){He&&$e&&t.texStorage2D(i.TEXTURE_2D,we,Be,Xe[0].width,Xe[0].height);for(let ce=0,fe=Xe.length;ce<fe;ce++)Le=Xe[ce],He?O&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Le.width,Le.height,ye,Ce,Le.data):t.texImage2D(i.TEXTURE_2D,ce,Be,Le.width,Le.height,0,ye,Ce,Le.data);w.generateMipmaps=!1}else He?($e&&t.texStorage2D(i.TEXTURE_2D,we,Be,ae.width,ae.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,ye,Ce,ae.data)):t.texImage2D(i.TEXTURE_2D,0,Be,ae.width,ae.height,0,ye,Ce,ae.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){He&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Be,Xe[0].width,Xe[0].height,ae.depth);for(let ce=0,fe=Xe.length;ce<fe;ce++)if(Le=Xe[ce],w.format!==Nn)if(ye!==null)if(He){if(O)if(w.layerUpdates.size>0){let Ne=Bu(Le.width,Le.height,w.format,w.type);for(let Ue of w.layerUpdates){let We=Le.data.subarray(Ue*Ne/Le.data.BYTES_PER_ELEMENT,(Ue+1)*Ne/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ue,Le.width,Le.height,1,ye,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Le.width,Le.height,ae.depth,ye,Le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Be,Le.width,Le.height,ae.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Le.width,Le.height,ae.depth,ye,Ce,Le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Be,Le.width,Le.height,ae.depth,0,ye,Ce,Le.data)}else{He&&$e&&t.texStorage2D(i.TEXTURE_2D,we,Be,Xe[0].width,Xe[0].height);for(let ce=0,fe=Xe.length;ce<fe;ce++)Le=Xe[ce],w.format!==Nn?ye!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Le.width,Le.height,ye,Le.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Be,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?O&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Le.width,Le.height,ye,Ce,Le.data):t.texImage2D(i.TEXTURE_2D,ce,Be,Le.width,Le.height,0,ye,Ce,Le.data)}else if(w.isDataArrayTexture)if(He){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Be,ae.width,ae.height,ae.depth),O)if(w.layerUpdates.size>0){let ce=Bu(ae.width,ae.height,w.format,w.type);for(let fe of w.layerUpdates){let Ne=ae.data.subarray(fe*ce/ae.data.BYTES_PER_ELEMENT,(fe+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ae.width,ae.height,1,ye,Ce,Ne)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ce,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,ae.width,ae.height,ae.depth,0,ye,Ce,ae.data);else if(w.isData3DTexture)He?($e&&t.texStorage3D(i.TEXTURE_3D,we,Be,ae.width,ae.height,ae.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ce,ae.data)):t.texImage3D(i.TEXTURE_3D,0,Be,ae.width,ae.height,ae.depth,0,ye,Ce,ae.data);else if(w.isFramebufferTexture){if($e)if(He)t.texStorage2D(i.TEXTURE_2D,we,Be,ae.width,ae.height);else{let ce=ae.width,fe=ae.height;for(let Ne=0;Ne<we;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Be,ce,fe,0,ye,Ce,null),ce>>=1,fe>>=1}}else if(Xe.length>0){if(He&&$e){let ce=j(Xe[0]);t.texStorage2D(i.TEXTURE_2D,we,Be,ce.width,ce.height)}for(let ce=0,fe=Xe.length;ce<fe;ce++)Le=Xe[ce],He?O&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ye,Ce,Le):t.texImage2D(i.TEXTURE_2D,ce,Be,ye,Ce,Le);w.generateMipmaps=!1}else if(He){if($e){let ce=j(ae);t.texStorage2D(i.TEXTURE_2D,we,Be,ce.width,ce.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ce,ae)}else t.texImage2D(i.TEXTURE_2D,0,Be,ye,Ce,ae);m(w)&&p(Q),ne.__version=he.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function J(E,w,X){if(w.image.length!==6)return;let Q=be(E,w),me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+X);let he=n.get(me);if(me.version!==he.__version||Q===!0){t.activeTexture(i.TEXTURE0+X);let ne=dt.getPrimaries(dt.workingColorSpace),pe=w.colorSpace===Xi?null:dt.getPrimaries(w.colorSpace),_e=w.colorSpace===Xi||ne===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Re=w.isCompressedTexture||w.image[0].isCompressedTexture,ae=w.image[0]&&w.image[0].isDataTexture,ye=[];for(let fe=0;fe<6;fe++)!Re&&!ae?ye[fe]=x(w.image[fe],!0,s.maxCubemapSize):ye[fe]=ae?w.image[fe].image:w.image[fe],ye[fe]=W(w,ye[fe]);let Ce=ye[0],Be=r.convert(w.format,w.colorSpace),Le=r.convert(w.type),Xe=y(w.internalFormat,Be,Le,w.colorSpace),He=w.isVideoTexture!==!0,$e=he.__version===void 0||Q===!0,O=me.dataReady,we=I(w,Ce);Me(i.TEXTURE_CUBE_MAP,w);let ce;if(Re){He&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Xe,Ce.width,Ce.height);for(let fe=0;fe<6;fe++){ce=ye[fe].mipmaps;for(let Ne=0;Ne<ce.length;Ne++){let Ue=ce[Ne];w.format!==Nn?Be!==null?He?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,Ue.width,Ue.height,Be,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,Xe,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,0,0,Ue.width,Ue.height,Be,Le,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne,Xe,Ue.width,Ue.height,0,Be,Le,Ue.data)}}}else{if(ce=w.mipmaps,He&&$e){ce.length>0&&we++;let fe=j(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,Xe,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ae){He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ye[fe].width,ye[fe].height,Be,Le,ye[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Xe,ye[fe].width,ye[fe].height,0,Be,Le,ye[fe].data);for(let Ne=0;Ne<ce.length;Ne++){let We=ce[Ne].image[fe].image;He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,We.width,We.height,Be,Le,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,Xe,We.width,We.height,0,Be,Le,We.data)}}else{He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Be,Le,ye[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Xe,Be,Le,ye[fe]);for(let Ne=0;Ne<ce.length;Ne++){let Ue=ce[Ne];He?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,0,0,Be,Le,Ue.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne+1,Xe,Be,Le,Ue.image[fe])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),he.__version=me.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function H(E,w,X,Q,me,he){let ne=r.convert(X.format,X.colorSpace),pe=r.convert(X.type),_e=y(X.internalFormat,ne,pe,X.colorSpace),Re=n.get(w),ae=n.get(X);if(ae.__renderTarget=w,!Re.__hasExternalTextures){let ye=Math.max(1,w.width>>he),Ce=Math.max(1,w.height>>he);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,he,_e,ye,Ce,w.depth,0,ne,pe,null):t.texImage2D(me,he,_e,ye,Ce,0,ne,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,me,ae.__webglTexture,0,re(w)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,me,ae.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(E,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer){let Q=w.depthTexture,me=Q&&Q.isDepthTexture?Q.type:null,he=_(w.stencilBuffer,me),ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=re(w);Ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,he,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,he,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,he,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,E)}else{let Q=w.textures;for(let me=0;me<Q.length;me++){let he=Q[me],ne=r.convert(he.format,he.colorSpace),pe=r.convert(he.type),_e=y(he.internalFormat,ne,pe,he.colorSpace),Re=re(w);X&&Ae(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,_e,w.width,w.height):Ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Z(w.depthTexture,0);let me=Q.__webglTexture,he=re(w);if(w.depthTexture.format===ir)Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(w.depthTexture.format===hr)Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Ie(E){let w=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",me)};Q.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=Q}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ve(w.__webglFramebuffer,E)}else if(X){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[Q],E,!1);else{let me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(E,w,X){let Q=n.get(E);w!==void 0&&H(Q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ie(E)}function Oe(E){let w=E.texture,X=n.get(E),Q=n.get(w);E.addEventListener("dispose",S);let me=E.textures,he=E.isWebGLCubeRenderTarget===!0,ne=me.length>1;if(ne||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,o.memory.textures++),he){X.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[pe]=[];for(let _e=0;_e<w.mipmaps.length;_e++)X.__webglFramebuffer[pe][_e]=i.createFramebuffer()}else X.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)X.__webglFramebuffer[pe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ne)for(let pe=0,_e=me.length;pe<_e;pe++){let Re=n.get(me[pe]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Ae(E)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pe=0;pe<me.length;pe++){let _e=me[pe];X.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[pe]);let Re=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),ye=y(_e.internalFormat,Re,ae,_e.colorSpace,E.isXRRenderTarget===!0),Ce=re(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ye,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,X.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(X.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Me(i.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)H(X.__webglFramebuffer[pe][_e],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,_e);else H(X.__webglFramebuffer[pe],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ne){for(let pe=0,_e=me.length;pe<_e;pe++){let Re=me[pe],ae=n.get(Re);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Me(i.TEXTURE_2D,Re),H(X.__webglFramebuffer,E,Re,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(Re)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),Me(pe,w),w.mipmaps&&w.mipmaps.length>0)for(let _e=0;_e<w.mipmaps.length;_e++)H(X.__webglFramebuffer[_e],E,w,i.COLOR_ATTACHMENT0,pe,_e);else H(X.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,pe,0);m(w)&&p(pe),t.unbindTexture()}E.depthBuffer&&Ie(E)}function D(E){let w=E.textures;for(let X=0,Q=w.length;X<Q;X++){let me=w[X];if(m(me)){let he=v(E),ne=n.get(me).__webglTexture;t.bindTexture(he,ne),p(he),t.unbindTexture()}}}let $=[],C=[];function ge(E){if(E.samples>0){if(Ae(E)===!1){let w=E.textures,X=E.width,Q=E.height,me=i.COLOR_BUFFER_BIT,he=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(E),pe=w.length>1;if(pe)for(let _e=0;_e<w.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let _e=0;_e<w.length;_e++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_e]);let Re=n.get(w[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Re,0)}i.blitFramebuffer(0,0,X,Q,0,0,X,Q,me,i.NEAREST),c===!0&&($.length=0,C.length=0,$.push(i.COLOR_ATTACHMENT0+_e),E.depthBuffer&&E.resolveDepthBuffer===!1&&($.push(he),C.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let _e=0;_e<w.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ne.__webglColorRenderbuffer[_e]);let Re=n.get(w[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function re(E){return Math.min(s.maxSamples,E.samples)}function Ae(E){let w=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function L(E){let w=o.render.frame;h.get(E)!==w&&(h.set(E,w),E.update())}function W(E,w){let X=E.colorSpace,Q=E.format,me=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==ln&&X!==Xi&&(dt.getTransfer(X)===St?(Q!==Nn||me!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function j(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=Pe,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Ae}function qg(i,e){function t(n,s=Xi){let r,o=dt.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hf)return i.BYTE;if(n===uf)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===df)return i.ALPHA;if(n===pf)return i.RGB;if(n===Nn)return i.RGBA;if(n===mf)return i.LUMINANCE;if(n===gf)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===la||n===ha||n===ua||n===fa)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===hc||n===uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===hc)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===wc||n===Tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===Ac||n===Ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===Rc||n===Cc||n===Ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ot=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bt({vertexShader:Zg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new qc,m=t.getContextAttributes(),p=null,v=null,y=[],_=[],I=new Ee,T=null,S=new Ht;S.viewport=new _t;let A=new Ht;A.viewport=new _t;let b=[S,A],M=new Xc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=y[V];return J===void 0&&(J=new $r,y[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=y[V];return J===void 0&&(J=new $r,y[V]=J),J.getGripSpace()},this.getHand=function(V){let J=y[V];return J===void 0&&(J=new $r,y[V]=J),J.getHandSpace()};function U(V){let J=_.indexOf(V.inputSource);if(J===-1)return;let H=y[J];H!==void 0&&(H.update(V.inputSource,V.frame,l||o),H.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let V=0;V<y.length;V++){let J=_[V];J!==null&&(_[V]=null,y[V].disconnect(J))}P=null,F=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new si(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,H=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?hr:ir,H=m.stencil?lr:Ri);let ve={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new si(f.textureWidth,f.textureHeight,{format:Nn,type:Ei,depthTexture:new yr(f.textureWidth,f.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(V){for(let J=0;J<V.removed.length;J++){let H=V.removed[J],ee=_.indexOf(H);ee>=0&&(_[ee]=null,y[ee].disconnect(H))}for(let J=0;J<V.added.length;J++){let H=V.added[J],ee=_.indexOf(H);if(ee===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=_.length){_.push(H),ee=Ie;break}else if(_[Ie]===null){_[Ie]=H,ee=Ie;break}if(ee===-1)break}let ve=y[ee];ve&&ve.connect(H)}}let G=new N,q=new N;function k(V,J,H){G.setFromMatrixPosition(J.matrixWorld),q.setFromMatrixPosition(H.matrixWorld);let ee=G.distanceTo(q),ve=J.projectionMatrix.elements,Ie=H.projectionMatrix.elements,Pe=ve[14]/(ve[10]-1),Oe=ve[14]/(ve[10]+1),D=(ve[9]+1)/ve[5],$=(ve[9]-1)/ve[5],C=(ve[8]-1)/ve[0],ge=(Ie[8]+1)/Ie[0],re=Pe*C,Ae=Pe*ge,L=ee/(-C+ge),W=L*-C;if(J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(W),V.translateZ(L),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ve[10]===-1)V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let j=Pe+L,E=Oe+L,w=re-W,X=Ae+(ee-W),Q=D*Oe/E*j,me=$*Oe/E*j;V.projectionMatrix.makePerspective(w,X,Q,me,j,E),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function oe(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let J=V.near,H=V.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(H=x.depthFar)),M.near=A.near=S.near=J,M.far=A.far=S.far=H,(P!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,F=M.far),S.layers.mask=V.layers.mask|2,A.layers.mask=V.layers.mask|4,M.layers.mask=S.layers.mask|A.layers.mask;let ee=V.parent,ve=M.cameras;oe(M,ee);for(let Ie=0;Ie<ve.length;Ie++)oe(ve[Ie],ee);ve.length===2?k(M,S,A):M.projectionMatrix.copy(S.projectionMatrix),z(V,M,ee)};function z(V,J,H){H===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(H.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=dr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let te=null;function Me(V,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let H=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ee=!1;H.length!==M.cameras.length&&(M.cameras.length=0,ee=!0);for(let Ie=0;Ie<H.length;Ie++){let Pe=H[Ie],Oe=null;if(d!==null)Oe=d.getViewport(Pe);else{let $=u.getViewSubImage(f,Pe);Oe=$.viewport,Ie===0&&(e.setRenderTargetTextures(v,$.colorTexture,f.ignoreDepthValues?void 0:$.depthStencilTexture),e.setRenderTarget(v))}let D=b[Ie];D===void 0&&(D=new Ht,D.layers.enable(Ie),D.viewport=new _t,b[Ie]=D),D.matrix.fromArray(Pe.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Pe.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Ie===0&&(M.matrix.copy(D.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ee===!0&&M.cameras.push(D)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")){let Ie=u.getDepthInformation(H[0]);Ie&&Ie.isValid&&Ie.texture&&x.init(e,Ie,s.renderState)}}for(let H=0;H<y.length;H++){let ee=_[H],ve=y[H];ee!==null&&ve!==void 0&&ve.update(ee,J,l||o)}te&&te(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let be=new wf;be.setAnimationLoop(Me),this.setAnimationLoop=function(V){te=V},this.dispose=function(){}}},ms=new Nt,Jg=new Qe;function jg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,ms.copy(_),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(ms)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let I=y.program;n.updateUBOMapping(v,I);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),I=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,S=_.length;T<S;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,M=A.length;b<M;b++){let P=A[b];if(d(P,T,b,I)===!0){let F=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],B=0;for(let Z=0;Z<U.length;Z++){let G=U[Z],q=x(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+B,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,I){let T=v.value,S=y+"_"+_;if(I[S]===void 0)return typeof T=="number"||typeof T=="boolean"?I[S]=T:I[S]=T.clone(),!0;{let A=I[S];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return I[S]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(v){let y=v.uniforms,_=0,I=16;for(let S=0,A=y.length;S<A;S++){let b=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,P=b.length;M<P;M++){let F=b[M],U=Array.isArray(F.value)?F.value:[F.value];for(let B=0,Z=U.length;B<Z;B++){let G=U[B],q=x(G),k=_%I,oe=k%q.boundary,z=k+oe;_+=oe,z!==0&&I-z<q.storage&&(_+=I-z),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=q.storage}}}let T=_%I;return T>0&&(_+=I-T),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ma=class{constructor(e={}){let{canvas:t=n1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=Zi,this.toneMappingExposure=1;let _=this,I=!1,T=0,S=0,A=null,b=-1,M=null,P=new _t,F=new _t,U=null,B=new Ve(0),Z=0,G=t.width,q=t.height,k=1,oe=null,z=null,te=new _t(0,0,G,q),Me=new _t(0,0,G,q),be=!1,V=new ro,J=!1,H=!1,ee=new Qe,ve=new Qe,Ie=new N,Pe=new _t,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function $(){return A===null?k:1}let C=n;function ge(R,Y){return t.getContext(R,Y)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),C===null){let Y="webgl2";if(C=ge(Y,R),C===null)throw ge(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,Ae,L,W,j,E,w,X,Q,me,he,ne,pe,_e,Re,ae,ye,Ce,Be,Le,Xe,He,$e,O;function we(){re=new p3(C),re.init(),He=new qg(C,re),Ae=new c3(C,re,e,He),L=new Gg(C,re),Ae.reverseDepthBuffer&&f&&L.buffers.depth.setReversed(!0),W=new x3(C),j=new Ig,E=new Xg(C,re,L,j,Ae,He,W),w=new h3(_),X=new d3(_),Q=new w1(C),$e=new o3(C,Q),me=new m3(C,Q,W,$e),he=new y3(C,me,Q,W),Be=new _3(C,Ae,E),ae=new l3(j),ne=new Cg(_,w,X,re,Ae,$e,ae),pe=new jg(_,j),_e=new Lg,Re=new Bg(re),Ce=new r3(_,w,X,L,he,d,c),ye=new Vg(_,he,Ae),O=new $g(C,W,Ae,L),Le=new a3(C,re,W),Xe=new g3(C,re,W),W.programs=ne.programs,_.capabilities=Ae,_.extensions=re,_.properties=j,_.renderLists=_e,_.shadowMap=ye,_.state=L,_.info=W}we();let ce=new Yc(_,C);this.xr=ce,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(G,q,!1))},this.getSize=function(R){return R.set(G,q)},this.setSize=function(R,Y,se=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,q=Y,t.width=Math.floor(R*k),t.height=Math.floor(Y*k),se===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(G*k,q*k).floor()},this.setDrawingBufferSize=function(R,Y,se){G=R,q=Y,k=se,t.width=Math.floor(R*se),t.height=Math.floor(Y*se),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(te)},this.setViewport=function(R,Y,se,ie){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,Y,se,ie),L.viewport(P.copy(te).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(Me)},this.setScissor=function(R,Y,se,ie){R.isVector4?Me.set(R.x,R.y,R.z,R.w):Me.set(R,Y,se,ie),L.scissor(F.copy(Me).multiplyScalar(k).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(R){L.setScissorTest(be=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){z=R},this.getClearColor=function(R){return R.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(R=!0,Y=!0,se=!0){let ie=0;if(R){let K=!1;if(A!==null){let de=A.texture.format;K=de===bl||de===Ml||de===vl}if(K){let de=A.texture.type,Te=de===Ei||de===Ri||de===io||de===lr||de===xl||de===_l,Se=Ce.getClearColor(),Fe=Ce.getClearAlpha(),Je=Se.r,nt=Se.g,qe=Se.b;Te?(g[0]=Je,g[1]=nt,g[2]=qe,g[3]=Fe,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Je,x[1]=nt,x[2]=qe,x[3]=Fe,C.clearBufferiv(C.COLOR,0,x))}else ie|=C.COLOR_BUFFER_BIT}Y&&(ie|=C.DEPTH_BUFFER_BIT),se&&(ie|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),_e.dispose(),Re.dispose(),j.dispose(),w.dispose(),X.dispose(),he.dispose(),$e.dispose(),O.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",$t),ce.removeEventListener("sessionend",Zn),hn.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let R=W.autoReset,Y=ye.enabled,se=ye.autoUpdate,ie=ye.needsUpdate,K=ye.type;we(),W.autoReset=R,ye.enabled=Y,ye.autoUpdate=se,ye.needsUpdate=ie,ye.type=K}function Ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function We(R){let Y=R.target;Y.removeEventListener("dispose",We),Ke(Y)}function Ke(R){je(R),j.remove(R)}function je(R){let Y=j.get(R).programs;Y!==void 0&&(Y.forEach(function(se){ne.releaseProgram(se)}),R.isShaderMaterial&&ne.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,se,ie,K,de){Y===null&&(Y=Oe);let Te=K.isMesh&&K.matrixWorld.determinant()<0,Se=Or(R,Y,se,ie,K);L.setMaterial(ie,Te);let Fe=se.index,Je=1;if(ie.wireframe===!0){if(Fe=me.getWireframeAttribute(se),Fe===void 0)return;Je=2}let nt=se.drawRange,qe=se.attributes.position,ut=nt.start*Je,mt=(nt.start+nt.count)*Je;de!==null&&(ut=Math.max(ut,de.start*Je),mt=Math.min(mt,(de.start+de.count)*Je)),Fe!==null?(ut=Math.max(ut,0),mt=Math.min(mt,Fe.count)):qe!=null&&(ut=Math.max(ut,0),mt=Math.min(mt,qe.count));let vt=mt-ut;if(vt<0||vt===1/0)return;$e.setup(K,ie,Se,se,Fe);let Pt,ft=Le;if(Fe!==null&&(Pt=Q.get(Fe),ft=Xe,ft.setIndex(Pt)),K.isMesh)ie.wireframe===!0?(L.setLineWidth(ie.wireframeLinewidth*$()),ft.setMode(C.LINES)):ft.setMode(C.TRIANGLES);else if(K.isLine){let Ze=ie.linewidth;Ze===void 0&&(Ze=1),L.setLineWidth(Ze*$()),K.isLineSegments?ft.setMode(C.LINES):K.isLineLoop?ft.setMode(C.LINE_LOOP):ft.setMode(C.LINE_STRIP)}else K.isPoints?ft.setMode(C.POINTS):K.isSprite&&ft.setMode(C.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ft.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ze=K._multiDrawStarts,jn=K._multiDrawCounts,xt=K._multiDrawCount,tn=Fe?Q.get(Fe).bytesPerElement:1,nn=j.get(ie).currentProgram.getUniforms();for(let kt=0;kt<xt;kt++)nn.setValue(C,"_gl_DrawID",kt),ft.render(Ze[kt]/tn,jn[kt])}else if(K.isInstancedMesh)ft.renderInstances(ut,vt,K.count);else if(se.isInstancedBufferGeometry){let Ze=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,jn=Math.min(se.instanceCount,Ze);ft.renderInstances(ut,vt,jn)}else ft.render(ut,vt)};function et(R,Y,se){R.transparent===!0&&R.side===yt&&R.forceSinglePass===!1?(R.side=Jt,R.needsUpdate=!0,Qt(R,Y,se),R.side=On,R.needsUpdate=!0,Qt(R,Y,se),R.side=yt):Qt(R,Y,se)}this.compile=function(R,Y,se=null){se===null&&(se=R),p=Re.get(se),p.init(Y),y.push(p),se.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),R!==se&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ie=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let de=K.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){let Se=de[Te];et(Se,se,K),ie.add(Se)}else et(de,se,K),ie.add(de)}),y.pop(),p=null,ie},this.compileAsync=function(R,Y,se=null){let ie=this.compile(R,Y,se);return new Promise(K=>{function de(){if(ie.forEach(function(Te){j.get(Te).currentProgram.isReady()&&ie.delete(Te)}),ie.size===0){K(R);return}setTimeout(de,10)}re.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let At=null;function ht(R){At&&At(R)}function $t(){hn.stop()}function Zn(){hn.start()}let hn=new wf;hn.setAnimationLoop(ht),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(R){At=R,ce.setAnimationLoop(R),R===null?hn.stop():hn.start()},ce.addEventListener("sessionstart",$t),ce.addEventListener("sessionend",Zn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Y),Y=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Y,A),p=Re.get(R,y.length),p.init(Y),y.push(p),ve.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V.setFromProjectionMatrix(ve),H=this.localClippingEnabled,J=ae.init(this.clippingPlanes,H),m=_e.get(R,v.length),m.init(),v.push(m),ce.enabled===!0&&ce.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Kn(de,Y,-1/0,_.sortObjects)}Kn(R,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(oe,z),D=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,D&&Ce.addToRenderList(m,R),this.info.render.frame++,J===!0&&ae.beginShadows();let se=p.state.shadowsArray;ye.render(se,R,Y),J===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,K=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let de=Y.cameras;if(K.length>0)for(let Te=0,Se=de.length;Te<Se;Te++){let Fe=de[Te];mi(ie,K,R,Fe)}D&&Ce.render(R);for(let Te=0,Se=de.length;Te<Se;Te++){let Fe=de[Te];yn(m,R,Fe,Fe.viewport)}}else K.length>0&&mi(ie,K,R,Y),D&&Ce.render(R),yn(m,R,Y);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,Y),$e.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&ae.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Kn(R,Y,se,ie){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){ie&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ve);let Te=he.update(R),Se=R.material;Se.visible&&m.push(R,Te,Se,se,Pe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){let Te=he.update(R),Se=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Pe.copy(Te.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(ve)),Array.isArray(Se)){let Fe=Te.groups;for(let Je=0,nt=Fe.length;Je<nt;Je++){let qe=Fe[Je],ut=Se[qe.materialIndex];ut&&ut.visible&&m.push(R,Te,ut,se,Pe.z,qe)}}else Se.visible&&m.push(R,Te,Se,se,Pe.z,null)}}let de=R.children;for(let Te=0,Se=de.length;Te<Se;Te++)Kn(de[Te],Y,se,ie)}function yn(R,Y,se,ie){let K=R.opaque,de=R.transmissive,Te=R.transparent;p.setupLightsView(se),J===!0&&ae.setGlobalState(_.clippingPlanes,se),ie&&L.viewport(P.copy(ie)),K.length>0&&Jn(K,Y,se),de.length>0&&Jn(de,Y,se),Te.length>0&&Jn(Te,Y,se),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function mi(R,Y,se,ie){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new si(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?As:Ei,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let de=p.state.transmissionRenderTarget[ie.id],Te=ie.viewport||P;de.setSize(Te.z,Te.w);let Se=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(B),Z=_.getClearAlpha(),Z<1&&_.setClearColor(16777215,.5),_.clear(),D&&Ce.render(se);let Fe=_.toneMapping;_.toneMapping=Zi;let Je=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),J===!0&&ae.setGlobalState(_.clippingPlanes,ie),Jn(R,se,ie),E.updateMultisampleRenderTarget(de),E.updateRenderTargetMipmap(de),re.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let qe=0,ut=Y.length;qe<ut;qe++){let mt=Y[qe],vt=mt.object,Pt=mt.geometry,ft=mt.material,Ze=mt.group;if(ft.side===yt&&vt.layers.test(ie.layers)){let jn=ft.side;ft.side=Jt,ft.needsUpdate=!0,Pn(vt,se,ie,Pt,ft,Ze),ft.side=jn,ft.needsUpdate=!0,nt=!0}}nt===!0&&(E.updateMultisampleRenderTarget(de),E.updateRenderTargetMipmap(de))}_.setRenderTarget(Se),_.setClearColor(B,Z),Je!==void 0&&(ie.viewport=Je),_.toneMapping=Fe}function Jn(R,Y,se){let ie=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,de=R.length;K<de;K++){let Te=R[K],Se=Te.object,Fe=Te.geometry,Je=ie===null?Te.material:ie,nt=Te.group;Se.layers.test(se.layers)&&Pn(Se,Y,se,Fe,Je,nt)}}function Pn(R,Y,se,ie,K,de){R.onBeforeRender(_,Y,se,ie,K,de),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(_,Y,se,ie,R,de),K.transparent===!0&&K.side===yt&&K.forceSinglePass===!1?(K.side=Jt,K.needsUpdate=!0,_.renderBufferDirect(se,Y,ie,K,R,de),K.side=On,K.needsUpdate=!0,_.renderBufferDirect(se,Y,ie,K,R,de),K.side=yt):_.renderBufferDirect(se,Y,ie,K,R,de),R.onAfterRender(_,Y,se,ie,K,de)}function Qt(R,Y,se){Y.isScene!==!0&&(Y=Oe);let ie=j.get(R),K=p.state.lights,de=p.state.shadowsArray,Te=K.state.version,Se=ne.getParameters(R,K.state,de,Y,se),Fe=ne.getProgramCacheKey(Se),Je=ie.programs;ie.environment=R.isMeshStandardMaterial?Y.environment:null,ie.fog=Y.fog,ie.envMap=(R.isMeshStandardMaterial?X:w).get(R.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",We),Je=new Map,ie.programs=Je);let nt=Je.get(Fe);if(nt!==void 0){if(ie.currentProgram===nt&&ie.lightsStateVersion===Te)return ri(R,Se),nt}else Se.uniforms=ne.getUniforms(R),R.onBeforeCompile(Se,_),nt=ne.acquireProgram(Se,Fe),Je.set(Fe,nt),ie.uniforms=Se.uniforms;let qe=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=ae.uniform),ri(R,Se),ie.needsLights=Ln(R),ie.lightsStateVersion=Te,ie.needsLights&&(qe.ambientLightColor.value=K.state.ambient,qe.lightProbe.value=K.state.probe,qe.directionalLights.value=K.state.directional,qe.directionalLightShadows.value=K.state.directionalShadow,qe.spotLights.value=K.state.spot,qe.spotLightShadows.value=K.state.spotShadow,qe.rectAreaLights.value=K.state.rectArea,qe.ltc_1.value=K.state.rectAreaLTC1,qe.ltc_2.value=K.state.rectAreaLTC2,qe.pointLights.value=K.state.point,qe.pointLightShadows.value=K.state.pointShadow,qe.hemisphereLights.value=K.state.hemi,qe.directionalShadowMap.value=K.state.directionalShadowMap,qe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qe.spotShadowMap.value=K.state.spotShadowMap,qe.spotLightMatrix.value=K.state.spotLightMatrix,qe.spotLightMap.value=K.state.spotLightMap,qe.pointShadowMap.value=K.state.pointShadowMap,qe.pointShadowMatrix.value=K.state.pointShadowMatrix),ie.currentProgram=nt,ie.uniformsList=null,nt}function en(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=rr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function ri(R,Y){let se=j.get(R);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function Or(R,Y,se,ie,K){Y.isScene!==!0&&(Y=Oe),E.resetTextureUnits();let de=Y.fog,Te=ie.isMeshStandardMaterial?Y.environment:null,Se=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ln,Fe=(ie.isMeshStandardMaterial?X:w).get(ie.envMap||Te),Je=ie.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,nt=!!se.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),qe=!!se.morphAttributes.position,ut=!!se.morphAttributes.normal,mt=!!se.morphAttributes.color,vt=Zi;ie.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(vt=_.toneMapping);let Pt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ft=Pt!==void 0?Pt.length:0,Ze=j.get(ie),jn=p.state.lights;if(J===!0&&(H===!0||R!==M)){let Dn=R===M&&ie.id===b;ae.setState(ie,R,Dn)}let xt=!1;ie.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==jn.state.version||Ze.outputColorSpace!==Se||K.isBatchedMesh&&Ze.batching===!1||!K.isBatchedMesh&&Ze.batching===!0||K.isBatchedMesh&&Ze.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ze.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ze.instancing===!1||!K.isInstancedMesh&&Ze.instancing===!0||K.isSkinnedMesh&&Ze.skinning===!1||!K.isSkinnedMesh&&Ze.skinning===!0||K.isInstancedMesh&&Ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ze.instancingMorph===!1&&K.morphTexture!==null||Ze.envMap!==Fe||ie.fog===!0&&Ze.fog!==de||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ae.numPlanes||Ze.numIntersection!==ae.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==nt||Ze.morphTargets!==qe||Ze.morphNormals!==ut||Ze.morphColors!==mt||Ze.toneMapping!==vt||Ze.morphTargetsCount!==ft)&&(xt=!0):(xt=!0,Ze.__version=ie.version);let tn=Ze.currentProgram;xt===!0&&(tn=Qt(ie,Y,K));let nn=!1,kt=!1,$n=!1,Rt=tn.getUniforms(),oi=Ze.uniforms;if(L.useProgram(tn.program)&&(nn=!0,kt=!0,$n=!0),ie.id!==b&&(b=ie.id,kt=!0),nn||M!==R){L.buffers.depth.getReversed()?(ee.copy(R.projectionMatrix),s1(ee),r1(ee),Rt.setValue(C,"projectionMatrix",ee)):Rt.setValue(C,"projectionMatrix",R.projectionMatrix),Rt.setValue(C,"viewMatrix",R.matrixWorldInverse);let Oi=Rt.map.cameraPosition;Oi!==void 0&&Oi.setValue(C,Ie.setFromMatrixPosition(R.matrixWorld)),Ae.logarithmicDepthBuffer&&Rt.setValue(C,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Rt.setValue(C,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,kt=!0,$n=!0)}if(K.isSkinnedMesh){Rt.setOptional(C,K,"bindMatrix"),Rt.setOptional(C,K,"bindMatrixInverse");let Dn=K.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Rt.setValue(C,"boneTexture",Dn.boneTexture,E))}K.isBatchedMesh&&(Rt.setOptional(C,K,"batchingTexture"),Rt.setValue(C,"batchingTexture",K._matricesTexture,E),Rt.setOptional(C,K,"batchingIdTexture"),Rt.setValue(C,"batchingIdTexture",K._indirectTexture,E),Rt.setOptional(C,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(C,"batchingColorTexture",K._colorsTexture,E));let Br=se.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Be.update(K,se,tn),(kt||Ze.receiveShadow!==K.receiveShadow)&&(Ze.receiveShadow=K.receiveShadow,Rt.setValue(C,"receiveShadow",K.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(oi.envMap.value=Fe,oi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&Y.environment!==null&&(oi.envMapIntensity.value=Y.environmentIntensity),kt&&(Rt.setValue(C,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&Os(oi,$n),de&&ie.fog===!0&&pe.refreshFogUniforms(oi,de),pe.refreshMaterialUniforms(oi,ie,k,q,p.state.transmissionRenderTarget[R.id]),rr.upload(C,en(Ze),oi,E)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(rr.upload(C,en(Ze),oi,E),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Rt.setValue(C,"center",K.center),Rt.setValue(C,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(C,"normalMatrix",K.normalMatrix),Rt.setValue(C,"modelMatrix",K.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Dn=ie.uniformsGroups;for(let Oi=0,Bi=Dn.length;Oi<Bi;Oi++){let Oh=Dn[Oi];O.update(Oh,tn),O.bind(Oh,tn)}}return tn}function Os(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Ln(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,Y,se){j.get(R.texture).__webglTexture=Y,j.get(R.depthTexture).__webglTexture=se;let ie=j.get(R);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=se===void 0,ie.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,Y){let se=j.get(R);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,se=0){A=R,T=Y,S=se;let ie=!0,K=null,de=!1,Te=!1;if(R){let Fe=j.get(R);if(Fe.__useDefaultFramebuffer!==void 0)L.bindFramebuffer(C.FRAMEBUFFER,null),ie=!1;else if(Fe.__webglFramebuffer===void 0)E.setupRenderTarget(R);else if(Fe.__hasExternalTextures)E.rebindTextures(R,j.get(R.texture).__webglTexture,j.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qe=R.depthTexture;if(Fe.__boundDepthTexture!==qe){if(qe!==null&&j.has(qe)&&(R.width!==qe.image.width||R.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Te=!0);let nt=j.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[Y])?K=nt[Y][se]:K=nt[Y],de=!0):R.samples>0&&E.useMultisampledRTT(R)===!1?K=j.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?K=nt[se]:K=nt,P.copy(R.viewport),F.copy(R.scissor),U=R.scissorTest}else P.copy(te).multiplyScalar(k).floor(),F.copy(Me).multiplyScalar(k).floor(),U=be;if(L.bindFramebuffer(C.FRAMEBUFFER,K)&&ie&&L.drawBuffers(R,K),L.viewport(P),L.scissor(F),L.setScissorTest(U),de){let Fe=j.get(R.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Fe.__webglTexture,se)}else if(Te){let Fe=j.get(R.texture),Je=Y||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Fe.__webglTexture,se||0,Je)}b=-1},this.readRenderTargetPixels=function(R,Y,se,ie,K,de,Te){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Se){L.bindFramebuffer(C.FRAMEBUFFER,Se);try{let Fe=R.texture,Je=Fe.format,nt=Fe.type;if(!Ae.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-ie&&se>=0&&se<=R.height-K&&C.readPixels(Y,se,ie,K,He.convert(Je),He.convert(nt),de)}finally{let Fe=A!==null?j.get(A).__webglFramebuffer:null;L.bindFramebuffer(C.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,se,ie,K,de,Te){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=j.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Se){let Fe=R.texture,Je=Fe.format,nt=Fe.type;if(!Ae.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=R.width-ie&&se>=0&&se<=R.height-K){L.bindFramebuffer(C.FRAMEBUFFER,Se);let qe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),C.readPixels(Y,se,ie,K,He.convert(Je),He.convert(nt),0);let ut=A!==null?j.get(A).__webglFramebuffer:null;L.bindFramebuffer(C.FRAMEBUFFER,ut);let mt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await i1(C,mt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(qe),C.deleteSync(mt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,Y=null,se=0){R.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1]);let ie=Math.pow(2,-se),K=Math.floor(R.image.width*ie),de=Math.floor(R.image.height*ie),Te=Y!==null?Y.x:0,Se=Y!==null?Y.y:0;E.setTexture2D(R,0),C.copyTexSubImage2D(C.TEXTURE_2D,se,0,0,Te,Se,K,de),L.unbindTexture()},this.copyTextureToTexture=function(R,Y,se=null,ie=null,K=0){R.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,R=arguments[1],Y=arguments[2],K=arguments[3]||0,se=null);let de,Te,Se,Fe,Je,nt,qe,ut,mt,vt=R.isCompressedTexture?R.mipmaps[K]:R.image;se!==null?(de=se.max.x-se.min.x,Te=se.max.y-se.min.y,Se=se.isBox3?se.max.z-se.min.z:1,Fe=se.min.x,Je=se.min.y,nt=se.isBox3?se.min.z:0):(de=vt.width,Te=vt.height,Se=vt.depth||1,Fe=0,Je=0,nt=0),ie!==null?(qe=ie.x,ut=ie.y,mt=ie.z):(qe=0,ut=0,mt=0);let Pt=He.convert(Y.format),ft=He.convert(Y.type),Ze;Y.isData3DTexture?(E.setTexture3D(Y,0),Ze=C.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(E.setTexture2DArray(Y,0),Ze=C.TEXTURE_2D_ARRAY):(E.setTexture2D(Y,0),Ze=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,Y.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,Y.unpackAlignment);let jn=C.getParameter(C.UNPACK_ROW_LENGTH),xt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),tn=C.getParameter(C.UNPACK_SKIP_PIXELS),nn=C.getParameter(C.UNPACK_SKIP_ROWS),kt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,vt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,vt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Je),C.pixelStorei(C.UNPACK_SKIP_IMAGES,nt);let $n=R.isDataArrayTexture||R.isData3DTexture,Rt=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let oi=j.get(R),Br=j.get(Y),Dn=j.get(oi.__renderTarget),Oi=j.get(Br.__renderTarget);L.bindFramebuffer(C.READ_FRAMEBUFFER,Dn.__webglFramebuffer),L.bindFramebuffer(C.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Bi=0;Bi<Se;Bi++)$n&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,j.get(R).__webglTexture,K,nt+Bi),R.isDepthTexture?(Rt&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,j.get(Y).__webglTexture,K,mt+Bi),C.blitFramebuffer(Fe,Je,de,Te,qe,ut,de,Te,C.DEPTH_BUFFER_BIT,C.NEAREST)):Rt?C.copyTexSubImage3D(Ze,K,qe,ut,mt+Bi,Fe,Je,de,Te):C.copyTexSubImage2D(Ze,K,qe,ut,mt+Bi,Fe,Je,de,Te);L.bindFramebuffer(C.READ_FRAMEBUFFER,null),L.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Rt?R.isDataTexture||R.isData3DTexture?C.texSubImage3D(Ze,K,qe,ut,mt,de,Te,Se,Pt,ft,vt.data):Y.isCompressedArrayTexture?C.compressedTexSubImage3D(Ze,K,qe,ut,mt,de,Te,Se,Pt,vt.data):C.texSubImage3D(Ze,K,qe,ut,mt,de,Te,Se,Pt,ft,vt):R.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,K,qe,ut,de,Te,Pt,ft,vt.data):R.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,K,qe,ut,vt.width,vt.height,Pt,vt.data):C.texSubImage2D(C.TEXTURE_2D,K,qe,ut,de,Te,Pt,ft,vt);C.pixelStorei(C.UNPACK_ROW_LENGTH,jn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,xt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,tn),C.pixelStorei(C.UNPACK_SKIP_ROWS,nn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,kt),K===0&&Y.generateMipmaps&&C.generateMipmap(Ze),L.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,se=null,ie=null,K=0){return R.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,ie=arguments[1]||null,R=arguments[2],Y=arguments[3],K=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,Y,se,ie,K)},this.initRenderTarget=function(R){j.get(R).__webglFramebuffer===void 0&&E.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?E.setTextureCube(R,0):R.isData3DTexture?E.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?E.setTexture2DArray(R,0):E.setTexture2D(R,0),L.unbindTexture()},this.resetState=function(){T=0,S=0,A=null,L.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}},oo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var vr=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},un=new N,co=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),s=bt(s,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var zu=new N,ku=new _t,Vu=new _t,Qg=new N,Hu=new Qe,Qo=new N,k0=new Sn,Gu=new Qe,V0=new pr,ba=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qo),this.boundingSphere.expandByPoint(Qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),k0.copy(this.boundingSphere),k0.applyMatrix4(s),e.ray.intersectsSphere(k0)!==!1&&(Gu.copy(s).invert(),V0.copy(e.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&V0.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,V0)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ku.fromBufferAttribute(s.attributes.skinIndex,e),Vu.fromBufferAttribute(s.attributes.skinWeight,e),zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Vu.getComponent(r);if(o!==0){let a=ku.getComponent(r);Hu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Qg.copy(zu).applyMatrix4(Hu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},lo=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sa=class extends jt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=cn,h=cn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wu=new Qe,e4=new Qe,wa=class i{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:e4;Wu.multiplyMatrices(a,t[r]),Wu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sa(t,e,e,Nn,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new lo),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},vs=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Qe,Xu=new Qe,ea=[],qu=new Bn,t4=new Qe,Gr=new rt,Wr=new Sn,pn=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,t4)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),qu.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),Wr.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Xu.multiplyMatrices(n,$s),Gr.matrixWorld=Xu,Gr.raycast(e,ea);for(let o=0,a=ea.length;o<a;o++){let c=ea[o];c.instanceId=r,c.object=this,t.push(c)}ea.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sa(new Float32Array(s*this.count),s,this.count,yl,ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ms=class extends xn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ta=new N,Aa=new N,Yu=new Qe,Xr=new pr,ta=new Sn,H0=new N,Zu=new N,Mr=class extends Mt{constructor(e=new ct,t=new Ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ta.fromBufferAttribute(t,s-1),Aa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ta.distanceTo(Aa);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,e.ray.intersectsSphere(ta)===!1)return;Yu.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),y=na(this,e,Xr,c,p,v);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=na(this,e,Xr,c,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=na(this,e,Xr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=na(this,e,Xr,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function na(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ta.fromBufferAttribute(o,s),Aa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ta,Aa,H0,Zu)>n)return;H0.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(H0);if(!(c<e.near||c>e.far))return{distance:c,point:Zu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ku=new N,Ju=new N,br=class extends Mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ku.fromBufferAttribute(t,s),Ju.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ku.distanceTo(Ju);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends Mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ho=class extends xn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ju=new Qe,Zc=new pr,ia=new Sn,sa=new N,Ra=class extends Mt{constructor(e=new ct,t=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;ju.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);sa.fromBufferAttribute(u,m),$u(sa,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)sa.fromBufferAttribute(u,g),$u(sa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $u(i,e,t,n,s,r,o){let a=Zc.distanceSqToPoint(i);if(a<t){let c=new N;Zc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wn=class extends jt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],o=[],a=new N,c=new Qe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},uo=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kc=class extends uo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Al(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ra=new N,G0=new Al,W0=new Al,X0=new Al,kn=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),l=ra);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),G0.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),W0.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),X0.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(G0.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),W0.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),X0.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(G0.calc(c),W0.calc(c),X0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function n4(i,e){let t=1-i;return t*t*e}function i4(i,e){return 2*(1-i)*i*e}function s4(i,e){return i*i*e}function Qr(i,e,t,n){return n4(i,e)+i4(i,t)+s4(i,n)}function r4(i,e){let t=1-i;return t*t*t*e}function o4(i,e){let t=1-i;return 3*t*t*i*e}function a4(i,e){return 3*(1-i)*i*i*e}function c4(i,e){return i*i*i*e}function eo(i,e,t,n,s){return r4(i,e)+o4(i,t)+a4(i,n)+c4(i,s)}var Ca=class extends zn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends zn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,s.x,r.x,o.x,a.x),eo(e,s.y,r.y,o.y,a.y),eo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends zn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends zn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends zn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends zn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Qu(a,c.x,l.x,h.x,u.x),Qu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:Kc,CatmullRomCurve3:kn,CubicBezierCurve:Ca,CubicBezierCurve3:fo,EllipseCurve:uo,LineCurve:Ia,LineCurve3:Jc,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:La,SplineCurve:Da}),jc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ua[s.type]().fromJSON(s))}return this}},Na=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ia(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ca(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Da(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new uo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fa=class i extends ct{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new N,f=new Ee,d=new N,g=new N,x=new N,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let v=0;v<=t;v++){let y=n+v*h*s,_=Math.sin(y),I=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*_,u.y=e[T].y,u.z=e[T].x*I,o.push(u.x,u.y,u.z),f.x=v/t,f.y=T/(e.length-1),a.push(f.x,f.y);let S=c[3*T+0]*_,A=c[3*T+1],b=c[3*T+0]*I;l.push(S,A,b)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,I=_,T=_+e.length,S=_+e.length+1,A=_+1;r.push(I,T,A),r.push(S,A,T)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Oa=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,h=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function v(){let _=new N,I=new N,T=0,S=(t-e)/n;for(let A=0;A<=r;A++){let b=[],M=A/r,P=M*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,B=U*c+a,Z=Math.sin(B),G=Math.cos(B);I.x=P*Z,I.y=-M*n+m,I.z=P*G,u.push(I.x,I.y,I.z),_.set(Z,S,G).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-M),b.push(g++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=x[b][A],P=x[b+1][A],F=x[b+1][A+1],U=x[b][A+1];(e>0||b!==0)&&(h.push(M,P,U),T+=3),(t>0||b!==r-1)&&(h.push(P,F,U),T+=3)}l.addGroup(p,T,0),p+=T}function y(_){let I=g,T=new Ee,S=new N,A=0,b=_===!0?e:t,M=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let B=F/s*c+a,Z=Math.cos(B),G=Math.sin(B);S.x=b*G,S.y=m*M,S.z=b*Z,u.push(S.x,S.y,S.z),f.push(0,M,0),T.x=Z*.5+.5,T.y=G*.5*M+.5,d.push(T.x,T.y),g++}for(let F=0;F<s;F++){let U=I+F,B=P+F;_===!0?h.push(B,B+1,U):h.push(B+1,B,U),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $c=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new N,_=new N,I=new N;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],_),d(t[T+2],I),c(y,_,I,v)}function c(v,y,_,I){let T=I+1,S=[];for(let A=0;A<=T;A++){S[A]=[];let b=v.clone().lerp(_,A/T),M=y.clone().lerp(_,A/T),P=T-A;for(let F=0;F<=P;F++)F===0&&A===T?S[A][F]=b:S[A][F]=b.clone().lerp(M,F/P)}for(let A=0;A<T;A++)for(let b=0;b<2*(T-A)-1;b++){let M=Math.floor(b/2);b%2===0?(f(S[A][M+1]),f(S[A+1][M]),f(S[A][M])):(f(S[A][M+1]),f(S[A+1][M+1]),f(S[A+1][M]))}}function l(v){let y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;o.push(_,1-I)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],I=o[v+4],T=Math.max(y,_,I),S=Math.min(y,_,I);T>.9&&S<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let v=new N,y=new N,_=new N,I=new N,T=new Ee,S=new Ee,A=new Ee;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),I.copy(v).add(y).add(_).divideScalar(3);let P=m(I);x(T,M+0,v,P),x(S,M+2,y,P),x(A,M+4,_,P)}}function x(v,y,_,I){I<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var bs=class extends Na{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}},l4={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=p4(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return po(r,o,t,a,c,d,0),o}};function Cf(i,e,t,n,s){let r,o;if(s===T4(i,e,t,n)>0)for(r=e;r<t;r+=n)o=ef(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=ef(r,i[r],i[r+1],o);return o&&Ya(o,o.next)&&(go(o),o=o.next),o}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ya(t,t.next)||Ut(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,s,r,o){if(!i)return;!o&&r&&y4(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?u4(i,n,s,r):h4(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),go(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=f4(Ss(i),e,t),po(i,e,t,n,s,r,2)):o===2&&d4(i,e,t,n,s,r):po(Ss(i),e,t,n,s,r,1);break}}}function h4(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&tr(s,a,r,c,o,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u4(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Qc(d,g,e,t,n),v=Qc(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&tr(a,h,c,u,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&tr(a,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&tr(a,h,c,u,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&tr(a,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function f4(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!Ya(s,r)&&If(s,n,n.next,r)&&mo(s,r)&&mo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),go(n),go(n.next),n=i=r),n=n.next}while(n!==i);return Ss(n)}function d4(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&b4(o,a)){let c=Pf(o,a);o=Ss(o,o.next),c=Ss(c,c.next),po(o,e,t,n,s,r,0),po(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function p4(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Cf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(M4(l));for(s.sort(m4),r=0;r<s.length;r++)t=g4(s[r],t);return t}function m4(i,e){return i.x-e.x}function g4(i,e){let t=x4(i,e);if(!t)return e;let n=Pf(t,i);return Ss(n,n.next),Ss(t,t.next)}function x4(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&tr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),mo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&_4(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function _4(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function y4(i,e,t,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,v4(s)}function v4(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Qc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function M4(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function b4(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!S4(i,e)&&(mo(i,e)&&mo(e,i)&&w4(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Ya(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ya(i,e){return i.x===e.x&&i.y===e.y}function If(i,e,t,n){let s=aa(Ut(i,e,t)),r=aa(Ut(i,e,n)),o=aa(Ut(t,n,i)),a=aa(Ut(t,n,e));return!!(s!==r&&o!==a||s===0&&oa(i,t,e)||r===0&&oa(i,n,e)||o===0&&oa(t,i,n)||a===0&&oa(t,e,n))}function oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function aa(i){return i>0?1:i<0?-1:0}function S4(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&If(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function w4(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=new el(i.i,i.x,i.y),n=new el(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ef(i,e,t,n){let s=new el(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function el(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function T4(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var to=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];tf(e),nf(n,e);let o=e.length;t.forEach(tf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,nf(n,t[c]);let a=l4.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function tf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Sr=class i extends ct{constructor(e=new bs([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:A4,y,_=!1,I,T,S,A;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,I=p.computeFrenetFrames(h,!1),T=new N,S=new N,A=new N),f||(m=0,d=0,g=0,x=0);let b=a.extractPoints(l),M=b.shape,P=b.holes;if(!to.isClockWise(M)){M=M.reverse();for(let D=0,$=P.length;D<$;D++){let C=P[D];to.isClockWise(C)&&(P[D]=C.reverse())}}let U=to.triangulateShape(M,P),B=M;for(let D=0,$=P.length;D<$;D++){let C=P[D];M=M.concat(C)}function Z(D,$,C){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector($,C)}let G=M.length,q=U.length;function k(D,$,C){let ge,re,Ae,L=D.x-$.x,W=D.y-$.y,j=C.x-D.x,E=C.y-D.y,w=L*L+W*W,X=L*E-W*j;if(Math.abs(X)>Number.EPSILON){let Q=Math.sqrt(w),me=Math.sqrt(j*j+E*E),he=$.x-W/Q,ne=$.y+L/Q,pe=C.x-E/me,_e=C.y+j/me,Re=((pe-he)*E-(_e-ne)*j)/(L*E-W*j);ge=he+L*Re-D.x,re=ne+W*Re-D.y;let ae=ge*ge+re*re;if(ae<=2)return new Ee(ge,re);Ae=Math.sqrt(ae/2)}else{let Q=!1;L>Number.EPSILON?j>Number.EPSILON&&(Q=!0):L<-Number.EPSILON?j<-Number.EPSILON&&(Q=!0):Math.sign(W)===Math.sign(E)&&(Q=!0),Q?(ge=-W,re=L,Ae=Math.sqrt(w)):(ge=L,re=W,Ae=Math.sqrt(w/2))}return new Ee(ge/Ae,re/Ae)}let oe=[];for(let D=0,$=B.length,C=$-1,ge=D+1;D<$;D++,C++,ge++)C===$&&(C=0),ge===$&&(ge=0),oe[D]=k(B[D],B[C],B[ge]);let z=[],te,Me=oe.concat();for(let D=0,$=P.length;D<$;D++){let C=P[D];te=[];for(let ge=0,re=C.length,Ae=re-1,L=ge+1;ge<re;ge++,Ae++,L++)Ae===re&&(Ae=0),L===re&&(L=0),te[ge]=k(C[ge],C[Ae],C[L]);z.push(te),Me=Me.concat(te)}for(let D=0;D<m;D++){let $=D/m,C=d*Math.cos($*Math.PI/2),ge=g*Math.sin($*Math.PI/2)+x;for(let re=0,Ae=B.length;re<Ae;re++){let L=Z(B[re],oe[re],ge);ee(L.x,L.y,-C)}for(let re=0,Ae=P.length;re<Ae;re++){let L=P[re];te=z[re];for(let W=0,j=L.length;W<j;W++){let E=Z(L[W],te[W],ge);ee(E.x,E.y,-C)}}}let be=g+x;for(let D=0;D<G;D++){let $=f?Z(M[D],Me[D],be):M[D];_?(S.copy(I.normals[0]).multiplyScalar($.x),T.copy(I.binormals[0]).multiplyScalar($.y),A.copy(y[0]).add(S).add(T),ee(A.x,A.y,A.z)):ee($.x,$.y,0)}for(let D=1;D<=h;D++)for(let $=0;$<G;$++){let C=f?Z(M[$],Me[$],be):M[$];_?(S.copy(I.normals[D]).multiplyScalar(C.x),T.copy(I.binormals[D]).multiplyScalar(C.y),A.copy(y[D]).add(S).add(T),ee(A.x,A.y,A.z)):ee(C.x,C.y,u/h*D)}for(let D=m-1;D>=0;D--){let $=D/m,C=d*Math.cos($*Math.PI/2),ge=g*Math.sin($*Math.PI/2)+x;for(let re=0,Ae=B.length;re<Ae;re++){let L=Z(B[re],oe[re],ge);ee(L.x,L.y,u+C)}for(let re=0,Ae=P.length;re<Ae;re++){let L=P[re];te=z[re];for(let W=0,j=L.length;W<j;W++){let E=Z(L[W],te[W],ge);_?ee(E.x,E.y+y[h-1].y,y[h-1].x+C):ee(E.x,E.y,u+C)}}}V(),J();function V(){let D=s.length/3;if(f){let $=0,C=G*$;for(let ge=0;ge<q;ge++){let re=U[ge];ve(re[2]+C,re[1]+C,re[0]+C)}$=h+m*2,C=G*$;for(let ge=0;ge<q;ge++){let re=U[ge];ve(re[0]+C,re[1]+C,re[2]+C)}}else{for(let $=0;$<q;$++){let C=U[$];ve(C[2],C[1],C[0])}for(let $=0;$<q;$++){let C=U[$];ve(C[0]+G*h,C[1]+G*h,C[2]+G*h)}}n.addGroup(D,s.length/3-D,0)}function J(){let D=s.length/3,$=0;H(B,$),$+=B.length;for(let C=0,ge=P.length;C<ge;C++){let re=P[C];H(re,$),$+=re.length}n.addGroup(D,s.length/3-D,1)}function H(D,$){let C=D.length;for(;--C>=0;){let ge=C,re=C-1;re<0&&(re=D.length-1);for(let Ae=0,L=h+m*2;Ae<L;Ae++){let W=G*Ae,j=G*(Ae+1),E=$+ge+W,w=$+re+W,X=$+re+j,Q=$+ge+j;Ie(E,w,X,Q)}}}function ee(D,$,C){c.push(D),c.push($),c.push(C)}function ve(D,$,C){Pe(D),Pe($),Pe(C);let ge=s.length/3,re=v.generateTopUV(n,s,ge-3,ge-2,ge-1);Oe(re[0]),Oe(re[1]),Oe(re[2])}function Ie(D,$,C,ge){Pe(D),Pe($),Pe(ge),Pe($),Pe(C),Pe(ge);let re=s.length/3,Ae=v.generateSideWallUV(n,s,re-6,re-3,re-2,re-1);Oe(Ae[0]),Oe(Ae[1]),Oe(Ae[3]),Oe(Ae[1]),Oe(Ae[2]),Oe(Ae[3])}function Pe(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Oe(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return E4(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ua[s.type]().fromJSON(s)),new i(n,e.options)}},A4={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,c),new Ee(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-u),new Ee(f,1-g),new Ee(x,1-p)]:[new Ee(a,1-c),new Ee(h,1-u),new Ee(d,1-g),new Ee(m,1-p)]}};function E4(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ws=class i extends $c{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Tn=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let T=I/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],I=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||c<Math.PI)&&d.push(_,I,T)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ji=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ji=class i extends ct{constructor(e=new La(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Ee,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],I=o.binormals[y];for(let T=0;T<=s;T++){let S=T/s*Math.PI*2,A=Math.sin(S),b=-Math.cos(S);c.x=b*_.x+A*I.x,c.y=b*_.y+A*I.y,c.z=b*_.z+A*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let I=(s+1)*(y-1)+(_-1),T=(s+1)*y+(_-1),S=(s+1)*y+_,A=(s+1)*(y-1)+_;g.push(I,T,A),g.push(T,S,A)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pt=class extends xn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var En=class extends xn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ca(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function R4(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function C4(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Lf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tl=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:r=e,a=2*t-n;break;case Xh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wh:o=e,c=2*n-t;break;case Xh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+v*o[l+I]+y*o[c+I]+_*o[u+I];return r}},nl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},il=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ca(t,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ca(e.times,Array),values:ca(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case fr:t=this.InterpolantFactoryMethodLinear;break;case d0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return d0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&R4(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===d0,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=fr;var Qi=class extends Vn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ur;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Vn{};Ba.prototype.ValueTypeName="color";var Ci=class extends Vn{};Ci.prototype.ValueTypeName="number";var sl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ot.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ii=class extends Vn{InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Vn{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ur;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Vn{};Pi.prototype.ValueTypeName="vector";var za=class{constructor(e="",t=-1,n=[],s=Cp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(P4(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=C4(c);c=sf(c,1,h),l=sf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Lf(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ci(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(Pi,d+".position",f,"pos",s),n(Ii,d+".quaternion",f,"rot",s),n(Pi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function I4(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return Ba;case"quaternion":return Ii;case"bool":case"boolean":return Qi;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function P4(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=I4(i.type);if(i.times===void 0){let t=[],n=[];Lf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},rl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},L4=new rl,Li=class{constructor(e){this.manager=e!==void 0?e:L4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},ol=class extends Error{constructor(e,t){super(e),this.response=t}},xo=class extends Li{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let I=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,S=h.length;T<S;T++){let A=h[T];A.onProgress&&A.onProgress(I)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new ol(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{qi.add(e,l);let h=Mi[e];delete Mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var al=class extends Li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=so("img");function c(){h(),qi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ts=class extends Li{constructor(e){super(e)}load(e,t,n,s){let r=new jt,o=new al(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wr=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ka=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},q0=new Qe,rf=new N,of=new N,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rf.setFromMatrixPosition(e.matrixWorld),t.position.copy(rf),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),q0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(q0),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(q0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=class extends _o{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Va=class extends wr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},af=new Qe,qr=new N,Y0=new N,ll=class extends _o{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),Y0.copy(n.position),Y0.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Y0),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(af)}},ns=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ll}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hl=class extends _o{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var is=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ha=class extends Li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=qi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),qi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(e,c),r.manager.itemStart(e)}};var El="\\[\\]\\.:\\/",D4=new RegExp("["+El+"]","g"),Rl="[^"+El+"]",U4="[^"+El.replace("\\.","")+"]",N4=/((?:WC+[\/:])*)/.source.replace("WC",Rl),F4=/(WCOD+)?/.source.replace("WCOD",U4),O4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),B4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),z4=new RegExp("^"+N4+F4+O4+B4+"$"),k4=["material","materials","bones","map"],ul=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D4,"")}static parseTrackName(e){let t=z4.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k4.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ul;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Df(i,e,t){for(let n of[e,t])n.wrapS=n.wrapT=bn,n.anisotropy=8;e.colorSpace=gt,i.map=e,i.normalMap=i.roughnessMap=t,i.normalScale.set(.64,.64),i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",it.normal_fragment_maps.replace("mapN.xy *=","mapN.z=sqrt(max(.0001,1.-dot(mapN.xy,mapN.xy)));mapN.xy *=")).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.68+.84*texture2D(roughnessMap,vRoughnessMapUv).b);")}}function Uf(i,e,t){let{position:n,uv:s}=i.geometry.attributes;for(let r=0;r<n.count;r++)s.setXY(r,.5+(n.getX(r)+.102*(e-3.5)+.3*n.getY(r))/.89,.5+(n.getZ(r)+.158*t+.5*n.getY(r))/.89)}function V4(i,e,t,n){i.customProgramCacheKey=()=>e,i.onBeforeCompile=s=>{let r=`varying vec3 surfaceP;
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
#include <opaque_fragment>`)}}function Nf(i){V4(i,`
  float band=mm.y+.031*sin(mm.x*.86)+.02*cos(mm.z*.53);
  float aa=1.-smoothstep(.15,.85,fwidth(band));
  float lines=aa*(pores(vec3(band*4.2,mm.xz*.024))-.5)+.39*(pores(vec3(band*.94,mm.xz*.012))-.5);
  diffuseColor.rgb*=.96+.24*lines;`,"roughnessFactor=.208+.128*lines;",`
   float softbox=exp(-pow(abs(normal.x-.32)*8.,2.))+.7*exp(-pow(abs(normal.x+.71)*13.,2.));
   outgoingLight+=vec3(.81,.89,.93)*softbox*(.21+lines*.05);
  `)}var xe=(i=0,e=0,t=0)=>new N(i,e,t),{sin:le,cos:ke,PI:De,sqrt:$x}=Math,wt=(i,e,t)=>i+(e-i)*t;function ue(i,e=0,t=1){let n=Di.clamp((i-e)/(t-e),0,1);return n*n*n*(10+n*(-15+6*n))}function It(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function tt(i,e=0,t=0,n=0){let s=new Ot;return i.add(s),s.position.set(e,t,n),s}function at(i,e,t,n=0,s=0,r=0){let o=new rt(e,t);return i.add(o),o.position.set(n,s,r),o}function Tt(i,e=.7,t=0){return new pt({color:i,roughness:e,metalness:t})}var Ff=new dn,H4=new ws(1,0),G4=new Xt(1,1,1,12),Cl=new En;function Rs(i,e,t,n,s=!1){if(!n.length)return;let r=new pn(e,t,n.length),o=new Mt;return n.forEach(([a,c,l,h,u,f,d,g=0,x=0,m=0],p)=>{o.position.set(c,l,h),o.scale.set(u,f,d),o.rotation.set(x,g,m,"YXZ"),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,new Ve(a))}),i.add(r),r.castShadow=s,r.receiveShadow=!0,r}function zt(i){let e=[],t=[],n=[],s=[];return{block:(...r)=>e.push(r),ball:(...r)=>t.push(r),cylinder:(...r)=>n.push(r),shine:(...r)=>s.push(r),finish(r=!1){Rs(i,Ff,Cl,e,r),Rs(i,H4,Cl,t,r),Rs(i,G4,Cl,n,r),Rs(i,Ff,new Dt,s)}}}var Il=`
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
}`;function Of(i){let e={value:0},t=at(i.scene,new Tn(1,32,18),new Bt({depthWrite:!1,side:Jt,uniforms:{clock:e},vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform float clock;
    ${Il}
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
    }`}));return t.renderOrder=-20,{clock:e,sky:t}}function Bf(i){let e=i.roots.bay.root,t=i.props.aerial;t.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy());let n={clock:i.weather.clock,photo:{value:t},county:{value:i.props.route},...Object.fromEntries(["dadeland","redland","nursery","orchard","field","groves","close"].map(o=>[o,{value:i.props.terrain[o]}]))},s=`
    float bank(vec2 p,float t){
      vec2 offset=vec2(.068*t,.029*t);
      vec2 base=(p+offset)*.36;
      float broad=fbm(base+.31*noise(base*1.74));
      float detail=fbm(3.*base-vec2(.017*t,0.));
      return broad*.65+detail*.35;
    }
  `,r=at(e,new Ct(150,150),new Bt({uniforms:n,vertexShader:`varying vec2 pos;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        pos=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`uniform sampler2D photo,county,dadeland,redland,nursery,orchard,field,groves,close;
      uniform float clock;
      varying vec2 pos;
      ${Il}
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
      }`}));r.rotation.x=-De/2;for(let[o,a,c]of[[.31,7.6,4],[.67,3.9,3],[1.05,3.55,3.1],[2.2,1,0],[5.25,.78,9]]){let l=at(e,new Ct(120,120),new Bt({uniforms:{...n,scale:{value:a},seed:{value:c},level:{value:o}},transparent:!0,depthWrite:!1,side:yt,vertexShader:`varying vec2 pos;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          pos=world.xz;
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,fragmentShader:`varying vec2 pos; uniform float level,clock,scale,seed;
        ${Il}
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
        }`}),0,o,0);l.rotation.x=-De/2}i.bay=o=>{let a=i.weather.clock.value,c=i.cam,l=ue(c.aspect,.64,1.67),h=3.95-2.18*l+.19*le(a*.235),u=.74-1.25*l+.13*ke(a*.29),f=Math.min(24.1,20.2/c.aspect/.65)+.21*le(a*.47),[d,g]=[[3.88,-4.43],[3.13,-2.29],[2.29,-1.87],[3.25,1.61],[3,2.84]][i.zone],x=ue(o,0,1.12),m=ue(o,.54,4.65),p=xe(h,f+2.45*x,u);new fo(p,xe(d,f+3,g),xe(-28.12,7.6,31.85),xe(-28.119971,.18,31.850009)).getPoint(m,c.position),c.rotation.set(-De/2,0,0)}}async function zf(){let i=new URL("assets/rapier.mjs",document.baseURI),{default:e}=await import(i.href);return await e.init(),e}var Pl=xe(0,1,0);function W4(i,e=xe(1,1,1),t=xe()){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++)s[3*r]=n.getX(r)*e.x+t.x,s[3*r+1]=n.getY(r)*e.y+t.y,s[3*r+2]=n.getZ(r)*e.z+t.z;return s}function kf(i,e){let t=new i.World({x:0,y:-9.81,z:0}),n=i.ColliderDesc,s=i.RigidBodyDesc;t.lengthUnit=.13,t.timestep=1/120,t.numSolverIterations=7,t.maxCcdSubsteps=5;let{tray:r,trough:o,nuts:a}=e.carrier,{curve:c,groups:l,members:h}=e.tree,u=e.serviceProps,f=[],d={},g=(z,te,Me)=>n.convexHull(W4(z,te,Me));function x(z,te,Me,be=.54,V=.08){return d[z]=(d[z]||0)+1,t.createCollider(Me.setFriction(be).setRestitution(V),te)}function m(z,te,Me=null){let be=t.createRigidBody(s.kinematicPositionBased().setCcdEnabled(!0));be.setEnabled(!1);let V={body:be,node:z,mode:te,locate:Me,p:xe(),q:new ot,active:!1};return f.push(V),be}function p(z,te,Me,be,V){let J=be.clone().sub(Me);if(J.length()<1e-4)return;let H=Me.clone().lerp(be,.5);x(z,te,n.capsule(J.length()*.5,V).setTranslation(...H.toArray()).setRotation(new ot().setFromUnitVectors(Pl,J.normalize())))}let v=m(e.roots.orchard.root,"orchard");for(let z=0;z<16;z++){let te=c.getPointAt(z/16),Me=c.getPointAt((z+1)/16);p("trunk",v,te,Me,.089),z>10&&p("sheath",v,te,Me,.104)}for(let{branch:z,segments:te,spikes:Me,path:be}of l){let V=m(z,"orchard");for(let J=0;J<60;J+=4)p("rachis",J<12?v:V,be[J],be[J+4],.024*(1-(J+2)/60)+.001);for(let J of Me)for(let H=1;H<J.length;H+=5)p("spike",V,J[H-1],J[Math.min(H+4,J.length-1)],H===1?.0038:.0019);for(let J of te)for(let H=1;H<J.length;H+=2)p("branch",V,J[H-1],J[Math.min(H+1,J.length-1)],.007)}for(let z of h){let te=m(z.pivot,"orchard"),Me=xe(1,1,1).multiplyScalar(z.size);x("husk",te,g(z.surface.geometry,Me)),x("calyx",te,g(z.calyx.geometry,z.calyx.scale.clone().multiplyScalar(z.size),z.calyx.position.clone().multiplyScalar(z.size))),p("pedicel",te,xe(0,.067*z.size,0),z.local.clone().multiplyScalar(z.size),.003),x("pedicel",m(z.tie,"orchard"),n.cylinder(z.length*.5,.0035))}let y=m(e.pruner,"orchard");for(let z of e.pruner.children)z.isMesh&&z.geometry.type!=="BufferGeometry"&&x("pruner",y,g(z.geometry.clone().applyQuaternion(z.quaternion),z.scale,z.position));for(let z of o.children.filter(te=>te.isMesh&&te.geometry.isBufferGeometry&&te.geometry.type==="BoxGeometry"))x("basin",m(z,"orchard"),g(z.geometry),.6,.1);x("cushion",m(r,"orchard"),n.cuboid(.16,.04,.185).setTranslation(0,-.022,0),.71,.05);let _=m(u.top,"bench unfold");x("table",_,n.cuboid(.407,.0185,.314),.56,.1);for(let[z,te,Me]of[["jar","ball_jar",u.jar],["pitcher","pitcher",u.pitcher],["cup","tasting_cup",u.cup],["opener","furador_de_coco",u.tool]]){let be=m(Me,"bench unfold");e.props[te].traverse(V=>{if(!V.isMesh||z==="jar"&&V.name!=="jar_glass")return;let J=z==="jar"?xe(1,1,1):e.props[te].scale;x(z,be,g(V.geometry.clone().applyQuaternion(V.quaternion),J,V.position),.46,.065)})}let I=m(u.lid,"bench");x("lid",I,n.cylinder(75e-5,.043).setTranslation(0,.01635,0));for(let z=0;z<32;z++){let te=z*Math.PI/16;x("lid",I,n.cuboid(.0043,.00875,94e-5).setRotation(new ot().setFromAxisAngle(Pl,te)).setTranslation(.0444*le(te),.00875,.0444*Math.cos(te)))}x("sieve",m(u.sieve,"bench"),n.cylinder(.002,.0444).setTranslation(0,.002,0));for(let{g:z,cap:te,plug:Me}of u.nuts)x("husk",m(z,"bench"),g(e.art.fruit)),x("calyx",m(te,"bench"),g(e.art.rosette)),x("plug",m(Me,"bench"),n.cylinder(.023,.0094).setTranslation(0,.023,0));let T=m(u.landing,"bench");x("destination",T,n.cuboid(.73,.014,.35).setTranslation(0,-.014,-.14));for(let z of a){let te=m(z,"drive arrival unfold");x("husk",te,g(e.art.fruit,void 0,xe(0,-.066,0))),x("calyx",te,g(e.art.rosette,void 0,xe(0,.067,0)))}let S=z=>f.find(te=>te.node===z).body.collider(0).shape,A=[u.cup,u.pitcher,u.jar].map(z=>({node:z,shell:S(z)})),b=S(u.tool),M=xe(),P=null;function F(z){let te=u.tool;for(let{node:Me,shell:be}of A){if(Me.position.distanceTo(te.position)>.35)continue;if(!z&&P&&te.position.distanceToSquared(P)<.04){let J=te.position.clone().sub(P);if(J.lengthSq()>1e-8){let H=b.castShape(P,te.quaternion,J,be,Me.position,Me.quaternion,M,3e-4,1,!1);H&&H.time_of_impact>0&&te.position.copy(P).addScaledVector(J,H.time_of_impact)}}let V=b.contactShape(te.position,te.quaternion,be,Me.position,Me.quaternion,3e-4);V&&V.distance<0&&te.position.addScaledVector(V.normal1,V.distance-3e-4)}P=te.position.clone()}let U=u.nuts.map(({g:z,cap:te})=>({g:z,cap:te,hull:S(z),petal:S(te)}));function B(){for(let{g:z,cap:te,hull:Me,petal:be}of U){if(z.position.distanceTo(te.position)>.176)continue;let V=Pl.clone().applyQuaternion(z.quaternion);if(!(V.dot(te.position.clone().sub(z.position))<.099))for(let J=0;J<4;J++){let H=Me.contactShape(z.position,z.quaternion,be,te.position,te.quaternion,12e-5);if(!H||H.distance>=8e-5)break;te.position.addScaledVector(V,(12e-5-H.distance)/Math.max(.4,V.dot(H.normal1)))}}}let Z=t.timestep,G=0,q="",k=0;function oe(z,te,Me){let be=z!==q||te<k||Math.abs(te-k)>.45;z==="bench"&&(B(),F(be)),q=z,k=te;let J=z==="arrival"||z==="drive"||z==="unfold"||z==="orchard"&&te>8.6;if(!J&&z!=="orchard"&&z!=="bench")return;for(let ee of f){let{node:ve,body:Ie,p:Pe,q:Oe,locate:D}=ee,$=ee.mode.includes(z)&&(ve.visible||D&&z==="orchard")&&(!D||J);$!==ee.active&&Ie.setEnabled($),$&&(ve.getWorldPosition(Pe),ve.getWorldQuaternion(Oe),D&&D(Pe,Oe),(be||!ee.active)&&(Ie.setTranslation(Pe,!0),Ie.setRotation(Oe,!0))),ee.active=$}G+=Math.min(.083,Math.max(0,Me));let H=Math.max(be?1:0,Math.floor(G/Z));G=Math.max(0,G-H*Z);for(let ee=0;ee<H;ee++){for(let{body:ve,p:Ie,q:Pe,active:Oe}of f)if(Oe){let D=1/(H-ee),$=ve.translation(),C=ve.rotation();ve.setNextKinematicTranslation(xe($.x,$.y,$.z).lerp(Ie,D)),ve.setNextKinematicRotation(new ot(C.x,C.y,C.z,C.w).slerp(Pe,D))}t.step()}}return{step:oe,counts:d,world:t,paths:f}}function vo(i,e=!1){let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=Math.hypot(r,a),l=Math.max(0,Math.min(1,(c-.014)/.006)),h=e?-.007*(c/.035)**2:4e-4+6e-4*l,u=e?h:h+.0015*l;n.setY(s,Math.max(u,o+h+(e?.004:.006)*l))}return t.computeVertexNormals(),t}function Vf(i,e,t){let n=It(412);for(let s of[-1,1])for(let r=0;r<48;r++){let o=[],a=2*De*(r+.4*n())/48,c=.71+.05*n();for(let l=0;l<=27;l++){let h=l/27,u=i.getPointAt(c+.236*h),f=a+s*2.35*h,d=.093+.008*le(h*De)+.0017*s*ke(48*f)+.0014*n();o.push(u.add(xe(ke(f)*d,0,le(f)*d)))}t(e,o,.0013+.0017*n(),.0012,[9987118,12751180,7553568,9988406][r%4],32,.56,4)}}function Hf(i,e,t){if(t<0)return 0;let n=3e3,s=.23,r=Math.sqrt(n/(.48+Math.max(0,i-e))),o=r*Math.sqrt(1-s*s);return e*9.81/n*(1-Math.exp(-s*r*t)*(ke(o*t)+s*r/o*le(o*t)))}function Za(i=0,e=new Ve(9016887)){let t=new pt({roughness:.71,side:yt});return t.onBeforeCompile=n=>{n.uniforms.husk={value:e},n.uniforms.ripeness={value:[.27,.68,.19,.49,.91,.38,.56,.14,.77][i%9]},n.vertexShader=`varying vec3 bract;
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
   `)},t}var Gf={"0":[[-.317943,.171283,-.93251],[-.735156,.139115,.66347],[-.253867,.850998,-.459732]],"1":[[-.786363,.610038,.097399],[.695953,.24445,.675199],[-.166899,.969589,-.179003]],"2":[[-.674751,.628051,-.387637],[-.057473,-.151515,.986783],[.626752,.763891,.153795]],"3":[[-.119776,.938159,-.324826],[.525566,-.100049,.844849],[.618823,.726427,-.298935]],"4":[[-.13096,.837507,-.530501],[-.009846,.183931,.98289],[.816075,.569508,-.098399]],"5":[[-.189319,.918138,.34811],[.339425,-.68933,.640011],[.856958,.507153,.091752]],"6":[[-.563003,.822877,-.076816],[.673493,.161624,.721308],[.091063,.95023,-.297945]],"7":[[.05141,.695176,-.716999],[.77282,.064027,.631388],[-.456643,.747003,.483181]],"8":[[.09871,.570014,-.815684],[.583151,.282851,.761531],[-.661132,.709975,.242568]],"9":[[.532019,.526171,-.6634],[.533319,-.103119,.839605],[-.111982,.975201,.190903]],"10":[[-.664614,.502548,-.552932],[-.114459,.36416,.924276],[.4371,.853954,-.282324]],"11":[[.01773,.783721,.62086],[.823828,-.436444,.361695],[.556328,.500238,-.663522]],"12":[[.039454,.713102,-.699949],[.724975,.22438,.651203],[-.610348,.647427,.456414]],"13":[[-.046297,.809281,-.585594],[.360486,.20253,.910512],[-.787312,.589518,.18058]],"14":[[-.69936,.577345,-.421389],[-.116578,.341266,.932709],[.664444,.724801,-.182148]],"15":[[-.005073,.83897,-.544155],[.700008,.005059,.714117],[-.571963,.602733,.556392]],"16":[[-.007385,.647187,-.762296],[.88687,.080767,.454905],[-.181064,.966601,.181379]],"17":[[-.347817,.83222,-.431779],[.039695,.259132,.965026],[.476434,.844025,-.246238]],"18":[[.334474,.596808,-.729347],[.676559,-.021624,.736071],[-.54376,.659386,.519168]],"19":[[.086418,.942095,-.32402],[.459989,-.005745,.887906],[-.738198,.553227,.386011]],"20":[[-.011832,.898919,-.437955],[.656274,-.086163,.749586],[-.594391,.5529,.583953]],"21":[[-.462161,.831988,-.306926],[.445048,.13635,.885065],[.619074,.667287,-.414096]],"22":[[.139046,.780288,-.609768],[.714164,-.025187,.699525],[-.539462,.617,.572968]],"23":[[-.117359,.989351,-.086091],[.739638,.079087,.668342],[-.514887,.705997,.486271]],"24":[[-.193165,.891299,-.410211],[.644382,.167867,.746052],[-.632668,.665036,.396811]],"25":[[.303147,.802241,.514306],[.679438,-.216377,.701103],[-.25128,.829129,.499404]],"26":[[-.36315,.896362,.254278],[.494097,-.387508,.778271],[.42409,.888876,.17334]],"27":[[.319121,.939766,.122484],[.661568,-.104245,.742604],[-.548129,.60858,.573746]],"28":[[.144913,.988921,.032165],[.68061,-.107607,.7247],[-.596738,.492455,.633555]],"29":[[.285708,.941591,.178263],[.688732,-.088804,.719557],[-.595763,.496275,.631489]],"30":[[-.0037,.858685,-.51249],[.540153,.029038,.841066],[-.719753,.533842,.443812]],"31":[[.006693,.680502,-.732716],[.778186,.056074,.625526],[-.42502,.780295,.458799]],"32":[[.121492,.753672,-.645924],[.569353,.036379,.821288],[-.580206,.725531,.370088]],"33":[[.011334,.839008,-.544001],[.65206,.017878,.757956],[-.642526,.543722,.539932]],"34":[[.005618,.588054,-.808802],[.778144,.150268,.609846],[-.440507,.822687,.35936]],"35":[[-.003313,.62412,-.781322],[.766313,.188759,.614113],[-.534397,.717868,.44619]],"36":[[.303511,.951109,-.057208],[.669289,-.123237,.73271],[-.57761,.533994,.617428]],"37":[[-.013473,.712094,-.701955],[.797755,-.022386,.602566],[-.26982,.880427,.389931]],"38":[[-.304164,.907015,-.291219],[.104901,.041149,.993631],[.541049,.835972,-.09174]],"39":[[-.005885,.648194,-.761452],[.718931,.142551,.680306],[-.617943,.579209,.531661]],"40":[[589e-6,.726277,-.687402],[.552344,.147211,.820515],[-.701699,.613484,.362294]]};var ss=Object.fromEntries(Object.entries(Gf).map(([i,[e,t,n]])=>{let s=xe(...t).normalize(),r=xe(...n).normalize(),o=s.clone().cross(r).normalize(),a=new ot().setFromRotationMatrix(new Qe().makeBasis(s,r,o));return[i,{d:xe(...e).normalize(),X:s,Y:r,Z:o,rotation:a}]})),q4=new Set([1,7,13,37,16,34,23,25]),Ar=i=>q4.has(i),Dl=i=>Ar(i)?.019:.0185+.011*(.5+.5*Math.cos(i*19.35+1.08)),Ka=(i,e)=>.067*i+Dl(e),Mo=960,Wf=-.6,qf=i=>ue(i,-.399,-.34)*(1-.72*ue(i,-.269,-.223)+.72*ue(i,-.215,-.166))*(1-ue(i,-.012,.002)),Yf=i=>qf(i)*(1-1.72*ue(i,-.283,-.249)+1.72*ue(i,-.197,-.161)+.08*le(214*i));function Zf(i,e,t){let n=2*Math.PI*i,s=[],r=0,o=0;for(let a=0;a<=1.2*Mo;a++){let c=Wf+a/Mo;o+=(n*n*(t(c)-r)-2*e*n*o)/Mo,r+=o/Mo,s.push(r)}return a=>{let c=(a-Wf)*Mo,l=Math.floor(c);return l<0||l+1>=s.length?0:s[l]+(s[l+1]-s[l])*(c-l)}}var Y4=2e11*.024*.0015**3/12,Xf=Zf(16,.21,i=>1.19*.219**3/(3*Y4)*Yf(i)),Z4=Zf(9.2,.34,i=>.0023*Yf(i)),Kf=i=>.003-.0022*ue(i,-.39,-.272)-.004*ue(i,-.2,.04),K4=Kf(0),Ul=i=>Kf(i)-K4-.003;function Nl(i){let e=Math.max(0,(.118-i)/.219);return e<1?.5*e*e*(3-e):1+1.5*(e-1)}var Ll=i=>.046+.031*ue(i,-.39,-.261)-.029*ue(i,-.263,-.188)+.055*ue(i,-.191,.038),J4=i=>-.011*(i/.13)**2;function Jf(i){let e=ue(i,.025,.427),n=1-ue(i,-.849,-.43)+e,s=Ll(i)*(1-n)+.51*n,r=(Ul(i)-J4(Ll(i)))*(1-n)+.029*n+.015*(1-ue(i,-.49,-.397));return{x:s,y:r,z:-Xf(i)*Nl(-Ll(i)),bend:Xf(i),away:n}}function Fl(i,e,t,n){let{d:s,X:r,Y:o}=ss[e],a=r.clone().multiplyScalar(Z4(n)).addScaledVector(o,-.0015*qf(n));return a.addScaledVector(s,-a.dot(s)),s.clone().multiplyScalar(Ka(t,e)).add(a).setLength(Ka(t,e)).add(i)}function jf(i,e,t,n){let s=Fl(i,e,t,0).sub(i).normalize();return new ot().setFromUnitVectors(ss[e].d,s).multiply(n)}function Qf({rod:i,steel:e,wood:t}){let n=new Ot,s=Tt(7832193,.47,.84),r=Tt(9542297,.32,.92),o=Tt(13226703,.28,.93),a=new bs;a.moveTo(-.14,-.013),a.bezierCurveTo(-.153,.013,-.012,.04,.115,.028),a.lineTo(.153,.019),a.lineTo(.154,-.031),a.lineTo(.128,-.026),a.lineTo(.118,-.01);let c=S=>.004-.011*(S/.13)**2;for(let S=0;S<46;S++){let A=.118-S*.0054;a.lineTo(A,c(A)),a.lineTo(A-.0046,c(A)-.004)}a.lineTo(-.137,-.021),a.closePath();let l=at(n,new Sr(a,{depth:.0015,bevelEnabled:!1}),s);l.position.z=-75e-5;let h=[];for(let S=0;S<46;S++){let A=.118-S*.0054;h.push(A,c(A),79e-5,A-.0046,c(A)-.004,79e-5,A+.001,c(A)+.001,79e-5)}let u=new ct;u.setAttribute("position",new Ye(h,3)),u.computeVertexNormals(),o.side=yt;let f=at(n,u,o),d=xe(.8,-.6,0),g=xe(.138,.002,0),x=tt(n),m=(S,A,b,M,P=b)=>i(x,g.clone().addScaledVector(d,S).toArray(),g.clone().addScaledVector(d,A).toArray(),b,M,P),p=at(x,new Xt(.017,.0146,1.847,20,24),t);p.position.copy(g).addScaledVector(d,.9765),p.quaternion.setFromUnitVectors(xe(0,1,0),d);let v=p.geometry.attributes.position,y=Float32Array.from({length:v.count},(S,A)=>v.getZ(A)),_=Float32Array.from({length:v.count},(S,A)=>{let b=Math.max(0,(v.getY(A)+.907)/1.83);return 16*b*b*(1-b)*(1-b)});v.setUsage(Es),m(-.011,.056,.02,r,.016),m(.048,.068,.017,e,.016),m(.003,.009,.0205,e);for(let[S,A]of[[.129,.011],[.147,-.003]])i(n,[S,A,-.017],[S,A,.017],.0044,e);let I=[l,f].map(({geometry:S})=>{let A=S.attributes.position,b=A.array.slice(),M=Float32Array.from({length:A.count},(P,F)=>Nl(A.getX(F)));return A.setUsage(Es),S.computeBoundingSphere(),S.boundingSphere.radius+=.014,{g:S,a:A,rest:b,weight:M}}),T=NaN;return n.userData.flex=S=>{if(S!==T){T=S;for(let A=0;A<v.count;A++)v.setZ(A,y[A]-.52*S*_[A]);v.needsUpdate=!0,p.geometry.computeVertexNormals();for(let{g:A,a:b,rest:M,weight:P}of I){for(let F=0;F<b.count;F++)b.setZ(F,M[3*F+2]+P[F]*S);b.needsUpdate=!0,A.computeVertexNormals()}}},n}function $f(i,e){let t=ss[i.n],n=Jf(e);return{p:i.socket.clone().addScaledVector(t.X,n.x).addScaledVector(t.Y,n.y).addScaledVector(t.Z,n.z),q:t.rotation,bend:n.bend}}function ed(i,e,t,n){let s=t.findIndex(u=>n-u.time<.427),r=s<0,o=r?t.length-1:s,a=t[o],c=n-a.time,l=e[a.fruit],h=$f(l,c);if(i.visible=!0,i.position.copy(h.p),i.quaternion.copy(h.q),o===0&&c<-.849)i.position.z+=.48*(1-ue(c,-1.18,-.849));else if(o>0&&c<-.849){let u=t[o-1],f=ue(n,u.time+.427,a.time-.849),d=$f(e[u.fruit],.427);i.position.lerpVectors(d.p,h.p,f),i.position.z+=.07*le(De*f),i.quaternion.slerpQuaternions(d.q,h.q,f)}else r&&(i.position.z+=.48*ue(c,.427,.77));i.userData.flex(h.bend)}var td={full:[[[-.165,.05205,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0512729,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0489631,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0451204,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0397449,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0328366,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0243955,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0144216,-.139,.1667786,-.0637683,.2795993,.9433678],[-.1649824,.0134537,-.1390241,.1659306,-.0636311,.2790734,.9436823],[-.1649575,.0131357,-.1390586,.1649858,-.0634766,.2784958,.9440289],[-.1649406,.0128883,-.1390889,.1639096,-.063269,.2779985,.9443768],[-.1649271,.0128366,-.1391184,.1627913,-.0630354,.2775767,.9447098],[-.1649153,.0127867,-.1391489,.1616346,-.0627792,.277216,.9450314],[-.1649049,.0127378,-.1391807,.1604252,-.0624984,.2769065,.9453468],[-.1648955,.0126889,-.1392143,.1591474,-.0621904,.2766381,.9456616],[-.1648869,.0126393,-.13925,.1577867,-.0618529,.2764031,.9459804],[-.1648789,.0125881,-.1392882,.1563282,-.0614831,.2761934,.9463079],[-.1648712,.0125345,-.1393292,.1547576,-.0610787,.2760009,.9466484],[-.1648635,.0124777,-.1393734,.1530581,-.060636,.2758187,.9470062],[-.1648584,.0124219,-.139421,.1512228,-.060137,.2757381,.9473562],[-.1648592,.0123739,-.1394722,.1492513,-.0595573,.2758962,.9476594],[-.1648646,.0123302,-.1395276,.1471232,-.0589014,.2762371,.9479339],[-.1648727,.0122871,-.1395875,.1448186,-.058175,.2766966,.9481995],[-.1648789,.0122373,-.13965,.1424036,-.057429,.2770861,.9484969],[-.1648767,.0121716,-.1397109,.1400129,-.056745,.2771433,.9488773],[-.1648665,.0120901,-.1397712,.1376172,-.0561116,.2768831,.9493413],[-.1648496,.0119958,-.1398312,.1351956,-.0555139,.2763536,.9498785],[-.1648364,.0119171,-.1398884,.132873,-.0549227,.2759577,.9503555],[-.1648293,.0118532,-.139943,.1306553,-.0543236,.2757995,.9507433],[-.164828,.0118023,-.1399961,.1284986,-.0537067,.2758667,.9510528],[-.1648314,.0117615,-.140049,.1263514,-.0530637,.2761256,.9513014],[-.1648361,.0117218,-.1401034,.1241336,-.0523923,.2764434,.9515382],[-.1648418,.0116813,-.1401604,.1218007,-.0516814,.276807,.9517729],[-.1648486,.0116397,-.1402209,.1193162,-.0509192,.2772261,.9520067],[-.1648569,.0115966,-.1402858,.1166423,-.0500934,.2777127,.9522399],[-.1648666,.0115511,-.140356,.1137365,-.049191,.2782745,.9524744],[-.1648733,.0114927,-.1404317,.1105874,-.0482336,.2787121,.9527663],[-.1648729,.0114128,-.1405125,.1071914,-.047242,.2788663,.9531589],[-.1648669,.0113212,-.1405992,.1035079,-.0461965,.2787903,.9536394],[-.1648553,.0112101,-.1406928,.0994799,-.0450792,.2784888,.9542095],[-.1648395,.0110792,-.1407946,.0950419,-.0438648,.2780066,.9548588],[-.1648201,.0109286,-.1409058,.0901233,-.0425282,.2773791,.9555784],[-.1647984,.0107593,-.1410267,.0846933,-.0410557,.2766464,.9563516],[-.1647771,.010582,-.1411526,.0789436,-.0394894,.2759244,.9571177],[-.1647567,.0104048,-.1412845,.0728293,-.0378154,.2752268,.9578707],[-.1647369,.0102305,-.141424,.066254,-.0360067,.2745541,.9586105],[-.164718,.0100524,-.1415727,.0591206,-.0340359,.2739088,.9593333],[-.164694,.0098497,-.1417298,.0514226,-.0319207,.2730042,.960107],[-.1646624,.0096127,-.1418958,.043096,-.0296514,.2716908,.9609618],[-.1646276,.0093515,-.1420712,.0340627,-.027192,.270178,.9618234],[-.1645938,.0090979,-.1422565,.0242487,-.0245117,.2686562,.9626188],[-.1645603,.0088222,-.1424532,.0135085,-.0215718,.2670897,.9633356],[-.1645268,.0085191,-.142662,.0016797,-.018329,.2654408,.9639515],[-.1644949,.0083382,-.1428634,-.0100362,-.0151135,.2637954,.964408],[-.1644671,.0084442,-.1430322,-.0198157,-.0124248,.2623304,.9646946],[-.1644431,.0085327,-.1431708,-.0277233,-.01025,.2610556,.9648712],[-.1644214,.0086065,-.1432783,-.0337946,-.0085751,.2598916,.9650083],[-.1644002,.0086447,-.1433558,-.0381493,-.0073633,.258738,.9651659],[-.1643799,.0086541,-.143406,-.0409671,-.0065655,.2576261,.9653535],[-.1643613,.0086376,-.1434315,-.0423999,-.0061404,.2565898,.9655704],[-.1643447,.0085986,-.1434345,-.0425754,-.0060542,.2556603,.9658098],[-.1643306,.0085414,-.1434158,-.0415228,-.0062987,.2548546,.966067],[-.1643192,.0084651,-.1433758,-.039234,-.0068754,.2541873,.9663345],[-.1643102,.0083708,-.1433168,-.0358245,-.0077516,.2536363,.966605],[-.1643025,.0082584,-.1432414,-.0314101,-.0088941,.2531476,.9668768],[-.1642945,.008129,-.1431551,-.0262807,-.0102227,.2526201,.9671546],[-.1642859,.0079949,-.1430593,-.0204982,-.0117204,.2520356,.9674299],[-.1642768,.0078539,-.142955,-.0140849,-.0133809,.251388,.9676914],[-.1642675,.0077029,-.1428457,-.0072474,-.0151505,.2507046,.967918],[-.1642563,.0076914,-.1427678,-.0023399,-.0164215,.2499193,.9681246],[-.1642429,.0076983,-.1427264,2583e-7,-.0170942,.2490305,.9683447],[-.1642281,.0076661,-.1427161,8886e-7,-.0172611,.2480779,.968586],[-.1642122,.0076014,-.1427319,-1389e-7,-.0170038,.2470846,.9688447],[-.1641957,.00751,-.1427689,-.0025405,-.0163961,.2460583,.969113],[-.164179,.0074126,-.1428095,-.0052048,-.015721,.2450144,.9693781],[-.1641636,.0073786,-.1428214,-.0060041,-.0155174,.2440182,.9696279],[-.164149,.0073356,-.142822,-.0060613,-.0155009,.2430469,.9698718],[-.1641345,.0072932,-.1428228,-.0061269,-.0154823,.2420845,.9701123],[-.1641203,.0072513,-.1428235,-.0061927,-.0154636,.2411347,.9703488],[-.1641065,.0072102,-.1428242,-.006257,-.0154454,.2402014,.9705801],[-.164093,.0071698,-.1428249,-.0063159,-.0154285,.2392873,.9708058],[-.16408,.0071303,-.1428255,-.0063747,-.0154117,.2383948,.9710252],[-.1640674,.007092,-.1428262,-.0064337,-.0153949,.237526,.9712379],[-.1640552,.0070547,-.1428268,-.0064927,-.0153781,.2366823,.9714437],[-.1640435,.0070186,-.1428274,-.0065515,-.0153614,.2358635,.9716427],[-.1640322,.0069834,-.1428279,-.0065961,-.0153483,.235071,.9718347],[-.1640213,.0069489,-.142828,-.006617,-.0153409,.2343038,.9720199],[-.1640109,.0069151,-.1428278,-.0066164,-.0153389,.2335614,.9721986],[-.1640009,.0068822,-.1428274,-.0065969,-.0153414,.2328432,.9723709],[-.1639912,.0068499,-.1428267,-.0065609,-.0153479,.2321476,.9725374],[-.1639834,.0068237,-.1428261,-.0065229,-.0153557,.2315857,.9726714],[-.1639783,.006806,-.1428255,-.0064905,-.0153625,.2312087,.9727613],[-.1639739,.0067909,-.1428249,-.0064559,-.01537,.2308913,.9728368],[-.1639698,.0067767,-.1428244,-.0064196,-.0153779,.2305934,.9729075],[-.1639659,.0067628,-.1428238,-.0063823,-.0153861,.2303024,.9729766],[-.163962,.0067491,-.1428232,-.0063439,-.0153947,.2300157,.9730445],[-.1639581,.0067355,-.1428226,-.0063043,-.0154035,.2297328,.9731115],[-.1639543,.006722,-.142822,-.006264,-.0154125,.2294524,.9731777],[-.1639505,.0067087,-.1428214,-.0062227,-.0154216,.2291744,.9732434],[-.1639468,.0066955,-.1428207,-.0061796,-.0154313,.2289019,.9733076],[-.1639433,.0066826,-.14282,-.0061342,-.0154414,.2286369,.97337],[-.1639398,.0066701,-.1428194,-.0060886,-.0154516,.2283798,.9734305],[-.1639365,.0066581,-.1428187,-.0060434,-.0154617,.2281326,.9734886],[-.1639333,.0066465,-.142818,-.0059989,-.0154718,.2278947,.9735444],[-.1639303,.0066352,-.1428174,-.005955,-.0154816,.2276653,.9735982],[-.1639273,.0066244,-.1428168,-.0059119,-.0154913,.227443,.9736503],[-.1639244,.0066138,-.1428162,-.0058698,-.0155009,.2272278,.9737006],[-.1639217,.0066036,-.1428156,-.0058287,-.0155101,.2270193,.9737493],[-.163919,.0065936,-.142815,-.0057886,-.0155191,.2268152,.973797],[-.1639163,.0065838,-.1428144,-.0057495,-.0155279,.2266162,.9738434],[-.1639138,.0065743,-.1428139,-.0057117,-.0155365,.2264217,.9738887],[-.1639113,.006565,-.1428133,-.0056747,-.0155448,.2262324,.9739328],[-.1639089,.0065559,-.1428128,-.0056388,-.0155529,.2260468,.973976]],[[-.052,.0713491,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.070572,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0682622,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0644195,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.059044,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0521357,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0436946,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0337206,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0222139,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.0520604,.016685,-.1750689,-.2741593,.1884272,-.2318451,.9141005],[-.0521977,.0172979,-.1752258,-.2783409,.1865952,-.2294728,.9138112],[-.0523482,.0165326,-.1753956,-.2822907,.1848443,-.2271761,.9135292],[-.0525021,.0165735,-.1755378,-.2870314,.1825671,-.2237417,.9133576],[-.0526763,.0166108,-.1756854,-.2920461,.1800555,-.2197586,.9132335],[-.0528581,.0166817,-.1758343,-.2971098,.1774695,-.2155695,.9131047],[-.0530457,.0167533,-.1759893,-.3023402,.1747935,-.2112545,.9129125],[-.0532414,.0168263,-.1761524,-.3078001,.1719913,-.2067678,.9126474],[-.0534491,.0168875,-.1763133,-.3132098,.169096,-.2019573,.912425],[-.0536575,.0169842,-.1764744,-.318594,.1662007,-.1971271,.9121492],[-.0538665,.0170912,-.1766359,-.323943,.1633034,-.1922964,.9118197],[-.0540839,.0171781,-.1767914,-.329114,.1603644,-.1872419,.9115415],[-.0543113,.0172569,-.1769435,-.3342088,.1573516,-.1818996,.9112945],[-.054542,.0173397,-.1770919,-.3391851,.1543396,-.1764511,.9110422],[-.0547785,.0174302,-.1772391,-.3440862,.151276,-.1708931,.9107776],[-.0550239,.0175114,-.1773871,-.3490066,.1481232,-.16512,.9104885],[-.0552833,.0175807,-.1775369,-.3539869,.1448245,-.1590014,.9101855],[-.0555637,.0176266,-.1776847,-.3589585,.1413211,-.1523373,.9099288],[-.05587,.0176408,-.1778279,-.3638813,.1375644,-.1449787,.9097514],[-.0561968,.0176237,-.1779652,-.368687,.1336127,-.1370627,.9096326],[-.0565463,.017616,-.1780981,-.3734265,.1294237,-.1285283,.9095508],[-.0569242,.0175934,-.1782268,-.3781162,.1249257,-.1192327,.9095083],[-.0573238,.0175423,-.1783353,-.3823214,.1202414,-.109258,.9096346],[-.0577444,.0174659,-.1784241,-.3860505,.1153526,-.0986149,.9099088],[-.058191,.0173195,-.1784914,-.3892639,.1101823,-.087127,.9103529],[-.0586642,.0171612,-.1785265,-.3916676,.1047321,-.0747271,.9110673],[-.0591567,.0169754,-.1785406,-.3935177,.09902,-.0615805,.9118919],[-.0596619,.0168016,-.1785474,-.3951356,.0930966,-.047942,.9126349],[-.0601657,.0166702,-.1785533,-.3966551,.0871211,-.0341924,.9131842],[-.0606745,.016554,-.17856,-.3981328,.0810185,-.0201794,.9135202],[-.0611884,.0164765,-.178554,-.3991804,.074806,-.0059289,.9137965],[-.0617001,.0163781,-.1785211,-.3993776,.068572,.0083646,.9141802],[-.0622018,.0163144,-.178461,-.3987013,.0624097,.0225304,.9146774],[-.0626898,.0162293,-.1783753,-.3971794,.0563536,.0364173,.915285],[-.0631579,.0161197,-.1782657,-.3948455,.0504695,.0498489,.9160048],[-.0636055,.0159762,-.1781262,-.391514,.0447148,.0628814,.9169315],[-.0640028,.0160035,-.1779741,-.3876741,.0395485,.0744722,.9179317],[-.0643413,.0159605,-.1778158,-.3835097,.0350572,.0844087,.919003],[-.0646251,.0158682,-.1776538,-.3791208,.0312001,.0927855,.9201549],[-.0648588,.0157697,-.1774954,-.3747234,.027931,.0997383,.921333],[-.0650528,.0156471,-.1773458,-.3704916,.0251386,.1055645,.9224751],[-.0652043,.0155195,-.1772077,-.3665144,.0228652,.1101643,.9235844],[-.0653073,.0154004,-.1770833,-.3628681,.0211987,.1133335,.9246799],[-.0653683,.0152722,-.1769796,-.3597774,.0200919,.1152453,.9256755],[-.0653921,.0151514,-.1768988,-.3573264,.0195028,.1160242,.9265398],[-.0653812,.0150344,-.1768381,-.3554513,.019399,.1157263,.9273002],[-.0653372,.014913,-.1767955,-.3540992,.0197578,.1143863,.927976],[-.0652614,.0147852,-.1767693,-.3532258,.0205642,.1120232,.9285793],[-.0651546,.0146488,-.1767581,-.3527937,.0218105,.1086402,.929117],[-.0650235,.0144906,-.176751,-.3524612,.0233786,.1044441,.929686],[-.064877,.0142959,-.176735,-.35182,.0251217,.0997047,.9304035],[-.0647162,.0140793,-.1767184,-.3511257,.0270616,.0944313,.9311612],[-.0645425,.0138936,-.1767084,-.350616,.0292139,.0886395,.9318573],[-.0643548,.0137045,-.1767043,-.3502696,.0315925,.082283,.9324927],[-.0641527,.0135063,-.1767056,-.3500687,.0342094,.0753203,.933064],[-.063937,.0133087,-.1767169,-.3501745,.0370695,.0677595,.9334947],[-.0637096,.013123,-.1767428,-.3507603,.0401624,.0596523,.9337001],[-.0634742,.0129068,-.1767617,-.3510574,.0433913,.0511531,.9339483],[-.0632333,.0126933,-.1767721,-.3510061,.0467283,.042328,.9342481],[-.063024,.0125962,-.1767573,-.3500572,.0496116,.0346179,.9347729],[-.0628774,.0125778,-.176732,-.3488208,.0516199,.0292179,.9353105],[-.0627873,.0125269,-.1767007,-.3474653,.052837,.0259271,.9358439],[-.0627453,.0124501,-.1766647,-.3460237,.0533849,.0244285,.9363872],[-.0627425,.0123563,-.1766267,-.3445778,.0533862,.0244037,.9369208],[-.0627712,.0122507,-.1765878,-.3431579,.0529448,.0255828,.9374354],[-.0628246,.0121366,-.176549,-.3417757,.0521494,.0277284,.9379238],[-.0628967,.012016,-.1765105,-.3404286,.0510788,.0306271,.9383823],[-.0629801,.0118803,-.1764683,-.3389397,.0498301,.0340046,.938872],[-.0630702,.0118018,-.1764223,-.3372896,.0484638,.0376953,.9393967],[-.0631329,.0117852,-.176386,-.3359917,.0475043,.0402004,.9398068],[-.0631491,.0117612,-.1763677,-.3353071,.0472367,.0408399,.9400373],[-.063149,.0117398,-.1763581,-.3349172,.0472216,.0408575,.9401761],[-.063149,.0117249,-.1763514,-.334646,.0472103,.0408726,.9402727],[-.0631492,.0117124,-.1763457,-.3344148,.0471973,.0408952,.9403546],[-.0631491,.0117002,-.1763402,-.3341915,.0471886,.0409073,.9404339],[-.0631488,.0116882,-.1763349,-.3339777,.047184,.040908,.94051],[-.0631482,.0116765,-.17633,-.3337728,.0471844,.040899,.9405832],[-.0631474,.0116651,-.1763252,-.3335769,.0471873,.0408804,.9406533],[-.0631465,.011654,-.1763207,-.3333903,.0471931,.0408534,.9407203],[-.0631453,.0116433,-.1763165,-.3332123,.0472025,.0408187,.9407844],[-.063144,.0116328,-.1763124,-.3330422,.0472145,.0407768,.9408459],[-.0631426,.0116226,-.1763085,-.3328796,.0472285,.0407284,.9409048],[-.063141,.0116126,-.1763048,-.332724,.0472448,.040674,.9409614],[-.0631393,.0116029,-.1763013,-.3325744,.0472632,.040614,.941016],[-.0631375,.0115934,-.176298,-.332431,.0472836,.040549,.9410684],[-.0631356,.0115842,-.1762948,-.332294,.0473056,.0404793,.9411187],[-.0631333,.0115729,-.1762909,-.3321261,.0473322,.0403964,.9411802],[-.0631307,.0115597,-.1762862,-.3319282,.047362,.040302,.9412525],[-.063128,.0115461,-.1762815,-.3317258,.0473932,.0402028,.9413266],[-.0631252,.0115326,-.1762768,-.3315267,.0474253,.0401005,.9413994],[-.0631224,.0115194,-.1762723,-.3313324,.0474583,.039996,.9414706],[-.0631196,.0115065,-.1762679,-.3311441,.0474922,.0398899,.9415396],[-.0631168,.0114938,-.1762637,-.3309622,.0475261,.0397826,.9416065],[-.0631139,.0114817,-.1762596,-.3307879,.04756,.0396756,.9416705],[-.0631112,.01147,-.1762558,-.3306218,.0475938,.0395693,.9417316],[-.0631084,.0114587,-.1762521,-.3304632,.0476278,.0394641,.9417899],[-.0631057,.0114479,-.1762486,-.330312,.0476616,.0393599,.9418457],[-.063103,.0114375,-.1762453,-.3301673,.0476954,.0392568,.9418989],[-.0631003,.0114274,-.1762421,-.3300285,.0477291,.0391549,.9419501],[-.0630977,.0114176,-.1762391,-.3298951,.0477616,.0390539,.9419994],[-.0630952,.0114083,-.1762362,-.3297675,.0477937,.0389547,.9420466],[-.0630928,.0113992,-.1762334,-.3296448,.0478248,.0388578,.9420919],[-.0630903,.0113905,-.1762308,-.3295273,.0478557,.0387634,.9421353],[-.063088,.0113821,-.1762282,-.3294145,.0478852,.0386712,.9421771]],[[.065,.0692157,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0684386,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0661288,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0622861,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0569106,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0500023,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0415612,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0315873,-.175,.2735633,-.1535794,-.3551524,.8805926],[.0650002,.0232163,-.1749996,.2735697,-.1535778,-.3551573,.8805889],[.0650015,.0232666,-.1749991,.2735742,-.1535828,-.3551826,.8805764],[.0650029,.0232169,-.1750013,.2735279,-.1536079,-.3552006,.8805792],[.0650061,.0232131,-.1750072,.2734054,-.153672,-.3552416,.8805895],[.0650117,.0232096,-.175015,.273238,-.1537652,-.3553224,.8805926],[.0650184,.0232047,-.1750253,.2730218,-.1538831,-.3554159,.8806013],[.0650243,.0231957,-.1750385,.2727505,-.1540195,-.3554837,.8806342],[.0650297,.0231825,-.1750549,.2724215,-.1541767,-.3555308,.8806896],[.0650347,.0231654,-.1750745,.2720319,-.1543568,-.3555612,.8807661],[.0650396,.0231442,-.1750975,.2715779,-.1545626,-.3555789,.880863],[.0650452,.0231241,-.17512,.2711295,-.1547684,-.3556078,.8809533],[.0650515,.0231091,-.1751388,.2707486,-.1549512,-.3556671,.8810144],[.0650586,.0230978,-.175155,.270415,-.155118,-.3557488,.8810545],[.0650664,.0230891,-.1751695,.2701115,-.1552756,-.3558486,.8810795],[.0650748,.0230823,-.1751829,.2698267,-.1554285,-.3559639,.8810931],[.0650838,.023077,-.1751956,.2695527,-.1555799,-.356094,.8810978],[.0650936,.0230727,-.1752081,.2692831,-.1557324,-.3562376,.8810952],[.0651041,.0230692,-.1752204,.2690113,-.1558893,-.3563967,.8810862],[.0651157,.0230667,-.175233,.2687317,-.1560546,-.3565763,.8810697],[.0651287,.023065,-.1752461,.2684374,-.156232,-.3567814,.8810449],[.0651434,.0230642,-.1752598,.2681243,-.1564246,-.3570172,.8810105],[.06516,.0230644,-.1752744,.2677888,-.1566342,-.3572845,.8809668],[.0651783,.0230651,-.17529,.2674274,-.1568622,-.3575824,.8809152],[.0651984,.0230664,-.1753067,.267039,-.1571092,-.3579116,.8808554],[.0652204,.0230682,-.1753247,.2666206,-.1573765,-.3582722,.8807878],[.0652444,.0230705,-.1753439,.2661705,-.1576654,-.3586661,.880712],[.0652705,.0230733,-.1753644,.265688,-.1579765,-.3590948,.8806272],[.0652987,.023077,-.175386,.2651763,-.1583086,-.3595608,.8805317],[.0653292,.0230817,-.1754086,.2646385,-.1586611,-.3600663,.8804234],[.065362,.0230879,-.175432,.2640779,-.1590328,-.3606136,.8803008],[.0653973,.0230958,-.1754561,.2634954,-.1594239,-.3612052,.880162],[.0654352,.0231054,-.1754808,.2628922,-.1598343,-.3618432,.8800058],[.0654757,.0231193,-.175506,.2622686,-.1602644,-.362531,.8798306],[.0655192,.0231364,-.1755317,.2616249,-.1607147,-.3632711,.8796347],[.0655657,.0231561,-.1755581,.2609606,-.161186,-.3640667,.879417],[.0656155,.0231786,-.175585,.2602741,-.1616796,-.3649217,.8791754],[.065669,.0232038,-.1756127,.2595579,-.1622003,-.3658427,.8789083],[.0657266,.0232315,-.1756421,.2587989,-.1627555,-.3668347,.8786161],[.0657869,.0232574,-.1756751,.2579598,-.1633541,-.3678623,.8783221],[.0658503,.0232812,-.1757126,.2570243,-.1640051,-.3689315,.8780265],[.0659179,.0233035,-.175755,.2559809,-.1647177,-.3700626,.8777218],[.0659911,.0233251,-.1758028,.2548167,-.1655023,-.3712767,.8774002],[.0660706,.0233465,-.1758562,.2535225,-.1663659,-.3725886,.8770556],[.0661418,.0233622,-.1759065,.2523184,-.1671566,-.3737499,.8767583],[.0661982,.0233706,-.1759496,.2513026,-.1678087,-.3746569,.8765385],[.0662428,.0233728,-.1759875,.2504288,-.1683542,-.3753605,.8763828],[.0662787,.0233694,-.1760221,.2496471,-.1688264,-.3759097,.8762796],[.066308,.0233613,-.176055,.2489225,-.1692488,-.3763424,.8762185],[.0663325,.0233491,-.176087,.2482301,-.169639,-.3766869,.8761914],[.0663534,.0233331,-.1761189,.2475523,-.1700091,-.3769648,.876192],[.0663718,.0233142,-.1761511,.2468779,-.1703683,-.3771934,.8762141],[.0663883,.0232926,-.1761838,.2461997,-.1707219,-.3773849,.8762537],[.0664034,.0232703,-.1762171,.2455142,-.1710733,-.3775482,.8763071],[.0664176,.0232477,-.176251,.2448207,-.1714246,-.37769,.8763713],[.0664309,.0232239,-.1762854,.2441202,-.1717757,-.3778151,.8764441],[.0664436,.0231988,-.1763202,.2434141,-.1721268,-.3779263,.8765237],[.0664557,.023175,-.1763551,.2427057,-.1724766,-.3780259,.8766084],[.0664673,.0231514,-.1763901,.2419965,-.1728247,-.3781155,.8766972],[.0664784,.0231272,-.176425,.2412897,-.1731698,-.3781957,.8767893],[.066489,.0231026,-.1764597,.2405878,-.173511,-.3782666,.8768842],[.0664991,.0230777,-.1764941,.2398936,-.1738468,-.3783292,.8769809],[.0665092,.0230543,-.1765269,.2392277,-.17417,-.3783957,.87707],[.0665201,.0230361,-.1765557,.2386366,-.1744642,-.3784961,.8771292],[.0665315,.0230219,-.176581,.2381082,-.1747328,-.3786182,.8771666],[.0665431,.0230105,-.1766038,.2376282,-.1749809,-.3787519,.8771896],[.0665544,.023001,-.1766246,.2371862,-.1752121,-.3788904,.8772033],[.0665655,.0229927,-.1766439,.2367739,-.1754294,-.3790291,.8772113],[.0665763,.0229853,-.176662,.236385,-.1756353,-.3791659,.8772158],[.0665867,.0229784,-.1766792,.236015,-.1758319,-.3792998,.8772182],[.0665968,.0229719,-.1766957,.2356599,-.1760207,-.37943,.8772195],[.0666065,.0229657,-.1767116,.2353174,-.176203,-.3795561,.8772203],[.066616,.0229597,-.176727,.2349858,-.1763794,-.379678,.877221],[.0666251,.0229538,-.1767419,.2346634,-.1765507,-.3797959,.8772218],[.066634,.0229479,-.1767564,.2343498,-.1767171,-.3799095,.8772228],[.0666425,.0229422,-.1767706,.2340442,-.1768791,-.3800194,.8772242],[.0666509,.0229365,-.1767844,.2337468,-.1770368,-.3801259,.8772256],[.0666589,.022931,-.1767978,.233457,-.1771902,-.3802285,.8772274],[.0666667,.0229255,-.1768109,.2331747,-.1773395,-.3803276,.8772293],[.0666743,.0229201,-.1768237,.2328999,-.1774847,-.3804232,.8772315],[.0666816,.0229148,-.1768362,.2326323,-.177626,-.3805161,.8772336],[.0666888,.0229096,-.1768483,.2323718,-.1777635,-.3806062,.8772357],[.0666957,.0229046,-.1768601,.2321183,-.1778973,-.3806937,.8772377],[.0667024,.0228996,-.1768715,.2318714,-.1780274,-.3807787,.8772397],[.066709,.0228948,-.1768827,.2316306,-.1781542,-.380861,.8772419],[.0667154,.02289,-.1768936,.2313958,-.1782778,-.3809413,.8772438],[.0667216,.0228854,-.1769042,.2311672,-.1783983,-.3810191,.8772459],[.0667276,.0228808,-.1769146,.2309438,-.1785157,-.3810943,.8772482],[.0667335,.0228763,-.1769247,.2307258,-.1786304,-.3811677,.8772503],[.0667392,.0228719,-.1769346,.230513,-.1787423,-.3812393,.8772523],[.0667447,.0228676,-.1769443,.2303047,-.1788518,-.3813089,.8772544],[.0667502,.0228634,-.1769538,.2301008,-.1789589,-.3813769,.8772566],[.0667555,.0228592,-.1769631,.2299011,-.1790641,-.3814431,.8772587],[.0667608,.022855,-.1769722,.2297051,-.179167,-.3815077,.8772609],[.0667659,.0228509,-.1769812,.2295124,-.1792682,-.3815708,.8772632],[.0667709,.0228469,-.17699,.2293233,-.1793675,-.3816326,.8772655],[.0667758,.0228429,-.1769986,.2291374,-.1794649,-.3816929,.8772679],[.0667806,.022839,-.1770072,.2289546,-.1795609,-.3817523,.8772702],[.0667854,.0228351,-.1770155,.2287747,-.1796552,-.381811,.8772722],[.0667901,.0228313,-.1770237,.2285975,-.1797482,-.3818683,.8772744],[.0667947,.0228275,-.1770319,.2284225,-.1798401,-.3819247,.8772767],[.0667992,.0228238,-.1770399,.2282497,-.1799306,-.3819803,.8772788],[.0668036,.0228201,-.1770479,.2280795,-.1800199,-.3820353,.8772808],[.0668081,.0228164,-.1770557,.2279113,-.180108,-.3820894,.8772829],[.0668125,.0228128,-.1770634,.2277452,-.1801952,-.3821431,.8772848],[.0668168,.0228092,-.177071,.2275804,-.1802816,-.3821962,.8772866]]]};var nd={fruit:[[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211938,4e-6,.038893,223e-6,.232465,414e-6,.972605],[-.212475,-109e-6,.039035,.002753,.232469,.005123,.972586],[-.213864,-212e-6,.039402,.009291,.232513,.017293,.972395],[-.215379,193e-6,.039803,.016428,.232615,.030579,.971949],[-.215835,314e-6,.039924,.018576,.232656,.034579,.971767],[-.214955,79e-6,.039691,.014428,.23258,.026855,.972099],[-.213113,-243e-6,.039203,.005754,.232484,.010708,.972524],[-.211417,114e-6,.038755,-.002229,.232468,-.004148,.972593],[-.210522,302e-6,.038519,-.006442,.232488,-.01199,.972504],[-.210515,303e-6,.038517,-.006476,.232488,-.012053,.972503],[-.211083,184e-6,.038667,-.003804,.232473,-.00708,.97257],[-.211784,36e-6,.038852,-501e-6,.232465,-932e-6,.972604],[-.212281,-68e-6,.038983,.001835,.232467,.003415,.972597],[-.212438,-101e-6,.039025,.002576,.232469,.004794,.972589],[-.212312,-75e-6,.038992,.001982,.232467,.003688,.972595],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.212129,99e-6,.039622,.007472,.232475,571e-6,.972574],[-.212344,114e-6,.03998,.0113,.232495,.001782,.97253],[-.212515,69e-6,.039979,.011674,.23251,.003379,.972518],[-.212624,18e-6,.039869,.010891,.232514,.00465,.972521],[-.212662,6e-6,.039856,.010848,.232516,.005033,.972519],[-.212624,3e-5,.039928,.011439,.232517,.004519,.972515],[-.212515,57e-6,.039918,.011097,.232508,.003517,.972525],[-.212344,57e-6,.039695,.008636,.232489,.002418,.972558],[-.212129,35e-6,.039299,.004451,.232472,.001293,.972592],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211689,67e-6,.03888,-467e-6,.240522,-.001883,.970642],[-.211512,114e-6,.03888,-904e-6,.247859,-.003532,.968789],[-.21138,148e-6,.03888,-.001247,.253841,-.004751,.967233],[-.21131,167e-6,.03888,-.001441,.257954,-.005397,.966141],[-.21131,167e-6,.03888,-.001452,.259844,-.005394,.965634],[-.21138,148e-6,.03888,-.001274,.259351,-.004744,.965771],[-.211512,114e-6,.03888,-935e-6,.256515,-.003524,.966533],[-.211689,67e-6,.03888,-488e-6,.25158,-.001878,.967835],[-.211891,14e-6,.03888,-0,.244969,-0,.969531],[-.211891,14e-6,.03888,0,.244694,0,.9696],[-.211891,14e-6,.03888,0,.244182,0,.969729],[-.211891,14e-6,.03888,0,.243907,0,.969799],[-.212082,-36e-6,.03888,454e-6,.247197,.00178,.968964],[-.212244,-79e-6,.03888,849e-6,.25028,.003286,.968168],[-.212352,-107e-6,.03888,.001122,.252913,.00429,.967479],[-.21239,-117e-6,.03888,.001223,.254833,.004641,.966973],[-.212352,-107e-6,.03888,.001134,.255781,.004287,.966725],[-.212244,-79e-6,.03888,867e-6,.255529,.003281,.966795],[-.212082,-36e-6,.03888,466e-6,.253923,.001777,.967223],[-.211891,14e-6,.03888,-0,.250904,0,.968012],[-.211891,-104e-6,.03829,-.005498,.246259,.001397,.969188],[-.211891,-19e-5,.037859,-.009542,.238137,.00234,.971182],[-.211891,-221e-6,.037701,-.011036,.231718,.002629,.972717],[-.211891,-19e-5,.037859,-.009555,.232454,.002284,.972558],[-.211891,-104e-6,.03829,-.005517,.232461,.001319,.972589],[-.211891,14e-6,.03888,-0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211886,.006687,.04165,0,.232465,0,.972605],[-.211839,.016843,.045435,0,.232465,0,.972605],[-.211691,.02885,.048912,0,.232465,0,.972605],[-.211387,.042696,.051454,-344e-6,.231979,-.001976,.972719],[-.210877,.058647,.052665,-.002433,.228929,-.014244,.973336],[-.210134,.076925,.052307,-.007046,.221542,-.043129,.974171],[-.209144,.097578,.050278,-.013787,.208622,-.09125,.973632],[-.207917,.120416,.046596,-.021215,.189502,-.158031,.968847],[-.206482,.144992,.041386,-.027309,.164266,-.240112,.956356],[-.204887,.170614,.034871,-.030142,.133999,-.331902,.933261],[-.203193,.19639,.027353,-.028547,.100798,-.426499,.898401],[-.201475,.221285,.019196,-.022494,.067393,-.516916,.853083],[-.199813,.244207,.01081,-.013052,.036512,-.597334,.801055],[-.198286,.264106,.002619,-.001976,.010252,-.663965,.747691],[-.196968,.280096,-.004956,.008857,-.01027,-.715273,.698714],[-.195916,.291584,-.011533,.017931,-.024905,-.751637,.658863],[-.195166,.29843,-.016801,.024381,-.03421,-.774735,.630889],[-.194717,.301108,-.02055,.028057,-.039162,-.787044,.615013],[-.194527,.300897,-.022709,.029478,-.041012,-.791647,.608888],[-.194496,.300098,-.02338,.029673,-.041264,-.792273,.608046],[-.19445,.300296,-.024085,.030694,-.042587,-.792225,.607966],[-.194349,.30053,-.02478,.031704,-.043901,-.792302,.607721],[-.19415,.300833,-.02544,.03266,-.045169,-.792614,.607171],[-.193816,.301231,-.02604,.033523,-.046358,-.793255,.606196],[-.193317,.301746,-.02656,.034259,-.047442,-.7943,.604701],[-.192627,.302392,-.026985,.034841,-.048399,-.795808,.602605],[-.191725,.303183,-.027304,.035255,-.049215,-.797821,.599847],[-.190593,.304125,-.027513,.035492,-.049886,-.800365,.596379],[-.189218,.305221,-.027613,.035554,-.050411,-.80345,.592167],[-.187588,.306469,-.027611,.035453,-.050803,-.807075,.58719],[-.185694,.307866,-.027519,.035207,-.051076,-.811222,.581439],[-.183531,.309403,-.027351,.034842,-.051254,-.815864,.574913],[-.181097,.31107,-.027127,.034385,-.051364,-.820963,.567625],[-.178394,.312854,-.026864,.033866,-.051436,-.826474,.559596],[-.175426,.314737,-.026583,.033316,-.0515,-.832344,.550855],[-.172203,.316703,-.0263,.032762,-.051587,-.838514,.541442],[-.168739,.318733,-.026033,.032226,-.051723,-.844925,.531402],[-.16505,.320807,-.025792,.031726,-.051931,-.851511,.520793],[-.161157,.322904,-.025585,.031273,-.052225,-.858212,.509674],[-.157086,.325004,-.025417,.030872,-.052612,-.864963,.498115],[-.152864,.327088,-.025288,.03052,-.053092,-.871705,.486189],[-.148523,.329136,-.025192,.030209,-.053653,-.878383,.473974],[-.144094,.331132,-.025121,.029928,-.054276,-.884944,.461554],[-.139614,.333059,-.025065,.029661,-.054933,-.891342,.449013],[-.135116,.334905,-.025012,.02939,-.055591,-.897535,.436437],[-.130636,.33666,-.024946,.029098,-.05621,-.903488,.423914],[-.12621,.338313,-.024855,.028771,-.056751,-.909173,.41153],[-.121869,.339861,-.024725,.028393,-.057174,-.914566,.399368],[-.117647,.341298,-.024546,.027956,-.057442,-.91965,.387509],[-.113573,.342625,-.02431,.027453,-.057525,-.924412,.376032],[-.109672,.343841,-.024011,.026882,-.057401,-.928845,.365005],[-.105968,.344949,-.023648,.026246,-.057058,-.932947,.354494],[-.102481,.345953,-.023223,.025549,-.056494,-.936716,.344557],[-.099227,.346858,-.022742,.024803,-.05572,-.940155,.335243],[-.096218,.347668,-.022214,.024017,-.054759,-.943272,.326593],[-.093464,.348391,-.021652,.023205,-.053644,-.946072,.318639],[-.09097,.349033,-.021071,.022382,-.052419,-.948567,.311402],[-.088737,.349601,-.020487,.021562,-.051132,-.950768,.304896],[-.086763,.3501,-.019919,.020759,-.049838,-.952686,.299122],[-.085046,.350539,-.019384,.019986,-.048594,-.954338,.294073],[-.083575,.350922,-.018899,.019255,-.047453,-.955737,.289732],[-.082341,.351257,-.01848,.018577,-.046466,-.956901,.286072],[-.081329,.351549,-.018138,.017959,-.045676,-.957847,.283057],[-.080522,.351805,-.017885,.017408,-.045118,-.958594,.280641],[-.079902,.35203,-.017726,.016927,-.044813,-.959162,.278771],[-.079447,.35223,-.017664,.016515,-.044773,-.959573,.277385],[-.079132,.352409,-.017695,.016172,-.044996,-.959848,.276417],[-.078933,.352574,-.017814,.015891,-.045467,-.96001,.275792],[-.078823,.352729,-.018011,.015665,-.04616,-.960083,.275436],[-.078776,.352879,-.018273,.015483,-.04704,-.96009,.275271],[-.078765,.35303,-.018584,.015333,-.048062,-.960056,.275221],[-.07877,.353184,-.018927,.015202,-.04918,-.960002,.27522],[-.08203,.36029,-.01498,.015409,-.049196,-.958907,.278997],[-.087974,.362145,-.009436,.016671,-.049275,-.951946,.301816],[-.096967,.353176,-.002808,.019599,-.049322,-.933976,.353373],[-.108977,.332263,.004714,.024414,-.048993,-.899099,.434309],[-.123421,.30062,.012791,.030988,-.047732,-.841257,.537631],[-.139339,.260877,.020966,.03883,-.044959,-.756846,.650888],[-.155591,.216413,.028733,.047148,-.040335,-.64749,.759544],[-.171033,.170795,.035611,.055032,-.033971,-.521,.851103],[-.184667,.127343,.041209,.061711,-.026476,-.389701,.91849],[-.195754,.088786,.045281,.066768,-.018778,-.266972,.961205],[-.203895,.057025,.047757,.070195,-.011837,-.163766,.983927],[-.209077,.032999,.048764,.072277,-.006373,-.08647,.993609],[-.211668,.016659,.048623,.073403,-.002715,-.036379,.996635],[-.212375,.007067,.047819,.07392,-767e-6,-.01021,.997212],[-.21213,.002638,.046941,.074089,-81e-6,-.00108,.997251],[-.211891,.001546,.046566,.074108,-0,-0,.99725],[-.211402,.00319,.045491,.063693,-299e-6,-.004688,.997958],[-.211242,.003619,.045137,.060274,-376e-6,-.006228,.998162],[-.211517,.002854,.045745,.066151,-237e-6,-.003581,.997803],[-.211977,.00177,.046755,.075942,63e-6,825e-6,.997112],[-.212115,.002062,.047059,.078891,17e-5,.002152,.996881],[-.211891,.001546,.046566,.074109,0,0,.99725]],opener:[[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.081,.006097,.133,-.372054,-.613642,-.589306,.37113],[-.08,.008131,.134,-.391435,-.602331,-.591549,.366122],[-.075857,.034323,.140359,-.384042,-.601775,-.57243,.403363],[-.083763,.068987,.135173,-.32515,-.576086,-.489671,.568],[-.104084,.10395,.117398,-.163099,-.469489,-.406764,.766499],[-.129403,.131035,.093899,.03864,-.324936,-.417519,.847704],[-.151902,.144596,.072155,.165823,-.238829,-.490531,.821488],[-.166954,.144726,.056873,.211925,-.213649,-.546349,.78163],[-.174137,.137763,.049004,.222379,-.209765,-.565902,.765703],[-.175891,.133597,.04688,.223246,-.209517,-.567783,.764124],[-.176202,.133656,.04688,.223467,-.209871,-.569326,.762813],[-.18006,.134379,.04688,.226057,-.214278,-.588214,.746316],[-.188347,.135933,.04688,.230662,-.223821,-.627422,.709254],[-.191891,.136597,.04688,.232222,-.22792,-.643592,.692759],[-.199486,.146804,.04783,.242575,-.250159,-.701168,.622046],[-.207344,.147757,.048812,.249711,-.271753,-.754132,.543212],[-.207891,.147597,.04888,.250063,-.273188,-.757556,.537536],[-.204801,.157435,.052618,.246709,-.265922,-.745991,.558496],[-.202154,.171395,.055309,.225977,-.22813,-.681594,.657511],[-.201465,.184971,.055088,.176498,-.159042,-.543216,.805276],[-.202679,.194948,.052338,.107719,-.084304,-.351155,.926272],[-.205196,.199253,.048152,.047738,-.032301,-.168101,.984083],[-.208195,.197891,.043765,.013335,-.008057,-.049944,.998631],[-.210763,.193407,.040317,.001328,-763e-6,-.005106,.999986],[-.211891,.190597,.03888,0,0,0,1],[-.211891,.169254,.03888,0,0,0,1],[-.211891,.13763,.03888,0,0,0,1],[-.211891,.133597,.03888,0,-0,-0,1],[-.211891,.128262,.03888,972e-6,-2e-6,-.001621,.999998],[-.211891,.118353,.03888,.002616,-11e-6,-.00436,.999987],[-.211891,.113017,.03888,.002546,-11e-6,-.004243,.999988],[-.211891,.10938,.03888,0,-0,-0,1],[-.211891,.105319,.03888,-.003147,-17e-6,.005245,.999981],[-.211891,.101116,.03888,-.004233,-3e-5,.007054,.999966],[-.211891,.097055,.03888,-.002546,-11e-6,.004243,.999988],[-.211891,.093417,.03888,-0,-0,0,1],[-.211891,.086537,.03888,972e-6,-2e-6,-.001621,.999998],[-.211891,.084597,.03888,0,-0,-0,1],[-.211891,.084583,.03888,0,.028477,-0,.999594],[-.211891,.084541,.03888,0,.177678,0,.984089],[-.211891,.084476,.03888,0,.446838,0,.894615],[-.211891,.084389,.03888,0,.734614,0,.678485],[-.211891,.084285,.03888,0,.925463,0,.378839],[-.211891,.084165,.03888,0,.994211,0,.10744],[-.211891,.084034,.03888,0,-.998195,0,.05999],[-.211891,.083893,.03888,0,-.992406,0,.123007],[-.211891,.083747,.03888,-0,-.991445,0,.130526],[-.211891,.083597,.03888,0,-.98789,0,.155157],[-.211891,.083448,.03888,0,-.979666,0,.200635],[-.211891,.083301,.03888,0,-.97437,0,.224951],[-.211891,.083161,.03888,0,-.965022,0,.262168],[-.211891,.083029,.03888,0,-.900333,0,.435202],[-.211891,.08291,.03888,0,-.724419,0,.689359],[-.211891,.082805,.03888,0,-.456254,0,.88985],[-.211891,.082719,.03888,0,-.20543,0,.978672],[-.211891,.082653,.03888,0,-.055597,0,.998453],[-.211891,.082612,.03888,0,-.004876,0,.999988],[-.211891,.082597,.03888,0,0,0,1],[-.211883,.082715,.0389,0,0,0,1],[-.21181,.083864,.039096,0,0,0,1],[-.211585,.087391,.039696,0,0,0,1],[-.211144,.094297,.040872,-.005158,-666e-6,-.002448,.999983],[-.210469,.104869,.042671,-.032656,-.003797,-.015637,.999337],[-.209596,.118551,.045,-.085254,-.007761,-.041492,.995465],[-.20861,.133997,.047629,-.152313,-.008775,-.075528,.985403],[-.207633,.149301,.050234,-.218249,-.005009,-.109992,.969662],[-.206799,.162367,.052458,-.269926,.001571,-.137561,.953003],[-.206219,.171449,.054004,-.301057,.00722,-.15435,.941004],[-.20594,.17582,.054748,-.313231,.009798,-.160945,.935889],[-.205891,.176597,.05488,-.314802,.010147,-.161797,.93521],[-.209203,.177462,.05764,-.351822,-.005704,-.164885,.921413],[-.219193,.175859,.065966,-.45924,-.051182,-.183848,.867571],[-.22717,.168049,.072613,-.538615,-.083292,-.208946,.811972],[-.229722,.164814,.07474,-.562492,-.092482,-.21872,.791967],[-.229891,.164597,.07488,-.56404,-.093068,-.219394,.790609],[-.227348,.170251,.078273,-.563942,-.094836,-.220375,.790197],[-.222569,.17465,.08286,-.563299,-.105636,-.226394,.787579],[-.215076,.17484,.088124,-.561552,-.130457,-.240418,.780922],[-.204673,.169947,.09395,-.557892,-.170463,-.263607,.768251],[-.191622,.160039,.100176,-.551222,-.223659,-.295681,.747465],[-.176544,.145787,.106562,-.540389,-.285704,-.33514,.716962],[-.160294,.12825,.112819,-.524588,-.350944,-.3795,.67648],[-.143841,.108699,.118639,-.5038,-.413629,-.425625,.627647],[-.128149,.088474,.123735,-.479049,-.469078,-.470223,.573906],[-.114086,.068855,.127873,-.452349,-.514441,-.510388,.519842],[-.102327,.050958,.130904,-.426294,-.548871,-.544036,.470147],[-.093295,.035652,.132784,-.403453,-.573121,-.570105,.428648],[-.087106,.023496,.133594,-.38574,-.588858,-.588506,.397632],[-.083544,.014706,.133543,-.373982,-.598033,-.599955,.377556],[-.082073,.009141,.132967,-.367764,-.602511,-.605782,.367096],[-.081876,.00634,.132299,-.36559,-.604018,-.607783,.363464],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.006857,.132,-.359773,-.608396,-.603808,.368557],[-.082,.00719,.132,-.357931,-.609767,-.602419,.370352],[-.082,.006599,.132,-.361091,-.607407,-.604804,.367261],[-.082,.006313,.132,-.366306,-.60345,-.608756,.362056],[-.082,.007411,.132,-.367864,-.602252,-.60994,.360474],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036]],cap:[[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,-0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.212125,.13358,.039063,.004103,.233666,.006088,.972289],[-.214604,.135088,.040966,.042963,.245706,.062459,.966375],[-.220823,.138445,.045707,.133547,.278581,.185884,.93274],[-.227552,.141966,.050828,.22298,.316984,.299907,.871698],[-.229563,.142898,.052357,.247413,.328457,.330162,.849644],[-.238057,.170982,.060447,.394484,.326821,.396287,.761923],[-.246712,.188369,.068989,.528093,.314194,.448997,.648692],[-.255476,.194879,.078036,.643813,.291045,.486577,.513849],[-.264282,.190332,.087576,.737841,.25819,.507828,.361993],[-.273057,.174567,.097527,.807126,.216763,.512108,.19826],[-.281729,.147469,.107754,.849461,.168177,.49934,.028145],[-.290242,.108979,.118084,-.863543,-.114073,-.470014,.142681],[-.298556,.059103,.12833,-.849031,-.056265,-.425173,.308559],[-.306016,.023714,.134847,-.828954,-.060095,-.355665,.427464],[-.31181,.029206,.133197,-.833264,-.209431,-.249442,.446754],[-.317245,.026223,.130655,-.827895,-.335105,-.152436,.423153],[-.320535,.023822,.125099,-.871285,-.372445,-.099505,.303721],[-.32229,.019353,.118867,-.923444,-.34764,-.054689,.152994],[-.323506,.017649,.113176,-.940016,-.341047,-.006782,.003379],[-.323409,.017811,.108976,.9349,.336461,-.033919,.107692],[-.323243,.01775,.105789,.923281,.327375,-.064498,.190309],[-.32258,.017969,.103733,.917532,.304223,-.08692,.240892],[-.322212,.018125,.102868,.914563,.292652,-.096562,.261926],[-.322249,.018117,.102946,.914826,.293784,-.09569,.260052],[-.322622,.018058,.103693,.916921,.305176,-.087007,.241978],[-.323174,.017893,.104799,.919164,.321775,-.073966,.214772],[-.323363,.01777,.105948,.924183,.328016,-.062804,.185332],[-.32343,.017829,.106784,.927825,.330577,-.055165,.163757],[-.323529,.01785,.107957,.932134,.333782,-.044218,.13327],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211]],plug:[[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,-0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211997,.084601,.038946,223e-6,.232465,414e-6,.972605],[-.21321,.084483,.039689,.002753,.232469,.005123,.972586],[-.216344,.08432,.041611,.009291,.232513,.017293,.972395],[-.219761,.084586,.043708,.016428,.232615,.030579,.971949],[-.220789,.084651,.044339,.018576,.232656,.034579,.971767],[-.218804,.084519,.04312,.014428,.232581,.026855,.972099],[-.214648,.08433,.040571,.005754,.232484,.010708,.972524],[-.210822,.084707,.038225,-.002229,.232468,-.004148,.972593],[-.208803,.084868,.036987,-.006442,.232488,-.01199,.972504],[-.208787,.084869,.036977,-.006476,.232488,-.012053,.972503],[-.210067,.08477,.037762,-.003804,.232473,-.00708,.97257],[-.211651,.084634,.038733,-501e-6,.232465,-932e-6,.972604],[-.21277,.084527,.03942,.001835,.232467,.003415,.972597],[-.213126,.084491,.039637,.002576,.232469,.004794,.972589],[-.212841,.08452,.039463,.001982,.232467,.003688,.972595],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211929,.084687,.040874,.007472,.232475,571e-6,.972574],[-.212193,.084689,.04191,.0113,.232495,.001782,.97253],[-.212612,.084641,.042033,.011674,.23251,.003379,.972518],[-.212961,.084592,.041844,.010891,.232514,.00465,.972521],[-.213064,.084579,.041839,.010848,.232516,.005033,.972519],[-.212918,.084602,.041988,.011439,.232517,.004519,.972515],[-.212657,.084631,.041882,.011097,.232508,.003517,.972525],[-.212402,.084641,.041212,.008636,.232489,.002418,.972558],[-.212167,.084629,.040083,.004451,.232472,.001293,.972592],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211399,.084664,.038727,-467e-6,.240522,-.001883,.970642],[-.21097,.084709,.038584,-904e-6,.247859,-.003532,.968789],[-.210656,.084742,.038472,-.001247,.253841,-.004751,.967233],[-.21049,.084759,.038409,-.001441,.257954,-.005397,.966141],[-.210492,.084759,.038406,-.001452,.259844,-.005394,.965634],[-.210661,.084742,.038464,-.001274,.259351,-.004744,.965771],[-.210976,.084709,.038574,-935e-6,.256515,-.003524,.966533],[-.211402,.084664,.03872,-488e-6,.25158,-.001878,.967835],[-.211891,.084611,.03888,-0,.244969,-0,.969531],[-.211891,.084611,.03888,0,.244693,0,.9696],[-.211891,.084611,.03888,0,.244182,0,.969729],[-.211891,.084611,.03888,0,.243907,0,.969799],[-.212355,.084561,.039029,454e-6,.247197,.00178,.968964],[-.212746,.084517,.039159,849e-6,.25028,.003286,.968168],[-.213006,.084487,.039247,.001122,.252913,.00429,.967479],[-.213096,.084476,.039281,.001223,.254833,.004641,.966973],[-.213004,.084487,.039251,.001134,.25578,.004287,.966725],[-.212743,.084517,.039164,867e-6,.255529,.003281,.966795],[-.212352,.084561,.039033,466e-6,.253922,.001777,.967223],[-.211891,.086397,.04128,-.021815,0,0,.999762],[-.211883,.086515,.0413,-.021815,0,0,.999762],[-.21181,.087664,.041496,-.021815,0,0,.999762],[-.211585,.091191,.042096,-.021815,0,0,.999762],[-.211128,.098122,.043232,-.026972,-613e-6,-.002462,.999633],[-.210365,.108816,.044819,-.054448,-.003455,-.015716,.998387],[-.209297,.122691,.046722,-.10695,-.006854,-.041651,.993368],[-.20802,.138301,.048782,-.173774,-.007125,-.075701,.981846],[-.206722,.153665,.050801,-.23935,-.002608,-.110076,.96467],[-.205621,.166703,.052552,-.290652,.004572,-.137494,.946887],[-.204876,.175733,.053807,-.321513,.010586,-.154156,.934213],[-.204533,.180077,.054437,-.333572,.013307,-.160693,.928833],[-.204475,.180851,.054554,-.335129,.013674,-.161537,.92812],[-.207779,.181675,.056989,-.371838,-.002106,-.16497,.913519],[-.21761,.179757,.064384,-.478057,-.047159,-.184921,.857346],[-.225325,.171495,.070396,-.556199,-.078714,-.210714,.800029],[-.239073,.188226,.070003,-.393051,-.054634,-.35073,.848242],[-.251846,.198363,.067485,-.210843,-.027907,-.473368,.854803],[-.262518,.202,.064669,-.018564,15e-5,-.572698,.819556],[-.270369,.198384,.063429,.174369,.028163,-.643967,.744385],[-.275228,.186064,.065319,.358567,.054769,-.683819,.633105],[-.277494,.163178,.071284,.525129,.078684,-.690446,.491257],[-.27806,.127812,.081481,.666065,.09876,-.663657,.325826],[-.278134,.078366,.095255,.774669,.114043,-.604875,.14489],[-.2662,.052193,.110317,-.831614,-.044409,.550187,.061159],[-.242968,.044398,.124904,-.817611,.107004,.491369,.280391],[-.223782,.021862,.139436,-.67948,.214878,.423718,.559104],[-.215345,.002598,.145619,-.534282,.285406,.335516,.721467],[-.209879,.002183,.149375,-.549001,.28518,.353491,.701651],[-.209118,.00217,.150059,-.545922,.281675,.357591,.70339],[-.209097,.002153,.150016,-.549639,.287746,.351254,.701227],[-.209126,.002163,.150027,-.547916,.284845,.35431,.702222],[-.209143,.002161,.150033,-.546643,.283095,.356111,.70301],[-.209151,.002161,.150016,-.547555,.284443,.354756,.702442],[-.209163,.002161,.150009,-.547382,.284225,.35502,.702531],[-.20918,.002161,.149995,-.547384,.284272,.355019,.702511],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462]]};var Yt=9.81,Bl=-.064,li=-.136,Rn=.7615,Cn=.136+.764*.86,zl=2.64,Q4=6.53+2.81+2.4+zl+.46,In=1.86,p5=In+9.43,Ja=i=>Q4+.8*(i?.extra||0),ja=1.18,kl=[[-.088,-.04,-.27,.58,-.79],[.078,-.056,.61,2.22,.38],[.009,.078,-.66,4.38,-.32]];function hi(i,e,t=0){let n=i.attributes.position,s=xe(0,1,0).applyQuaternion(e.clone().invert()),r=1/0;for(let o=0;o<n.count;o++)r=Math.min(r,s.x*n.getX(o)+s.y*(n.getY(o)-t)+s.z*n.getZ(o));return-r}var Ps=Bl+.082,Is=.0125;function sd(i,e,t){let n=t+Is,s=Math.sqrt(2*(e-n)/Yt);if(i<s)return{y:e-.5*Yt*Math.max(0,i)**2,contact:0};let r=s*Yt,o=.027,a=2*o/r,c=i-s;if(c<a)return{y:n-r*c*(1-.5*c/a),contact:1};let l=c-a,h=(o-Is)*Math.exp(-14*l)*(Math.cos(26*l)+14/26*Math.sin(26*l));return{y:t-h*(1-ue(l,.26,.49)),contact:2}}var ex=new ot,Ol=nd.fruit.at(-1),rd=new ot().fromArray(Ol,3).normalize(),od=xe(0,.061,0),id=od.clone().applyQuaternion(rd).add(xe(.079+Ol[0],0,.057+Ol[2])),tx=[[-.316,-.197,.34,-.34,-.16],[-.326,-.038,.22,.52,.29],[-.308,.117,.415,.14,.098]].map(([i,e,t,n,s])=>({x:i,z:e,q:new ot().setFromEuler(new Nt(t,n,s,"YXZ"))})),nx=1.37;function ix(i,e,t,n){let s=tx[e],r=t/nx,o=ue(r,.04,.9),a=ue(r,.14,.99),c=ue(r,.035,.9),l=i.quaternion;l.copy(rd).slerp(s.q,c);let h=Math.max(0,t-1.12);l.multiply(ex.setFromAxisAngle(xe(0,0,1),.068*le(De*c)+.024*le(23*h)*Math.exp(-9*h)));let u=od.clone().applyQuaternion(l);i.position.set(wt(id.x,s.x,o)-u.x,hi(n,l),wt(id.z,s.z,a)-u.z)}var sx=new ot;function $a(i,e,t,n,s=!1){if(s)return ix(i,e,t,n);let r=td.full[e],o=Math.min(Math.max(0,t*80),r.length-1),a=Math.floor(o),c=r[a],l=r[a+1]||c,h=o-a;i.quaternion.fromArray(c,3).normalize().slerp(sx.fromArray(l,3).normalize(),h);let u=i.position.set(wt(c[0],l[0],h),wt(c[1],l[1],h),wt(c[2],l[2],h)),f=hi(n,i.quaternion);u.y=t>.26?f:Math.max(f,u.y)}var Cs=6.58,Vl=1.57,Ls=ja+2*Vl,Hl=Ls+1.06,Ds=Hl-2.61,Qa=[...kl,[-.149,.148,.68,1,-.73],[-.026,.216,-.52,2.14,.78],[.126,.18,-.71,-1.5,-.11],[.154,-.174,.61,.48,.62],[.006,-.195,.37,.72,-.71],[-.15,-.174,-.62,1,-.52]];function e0(i){let e=[];for(let t=0;t<i;t+=3){let n=Math.min(3,i-t),s=(n-1)*3;e.push({start:3*t,extra:s,total:i*3,final:t+n===i,offset:s*Vl})}return e}function ad(i){return(i===6?[5,3,4,7,8,6,2,0,1]:i===3?[5,3,4,1,0,2]:[2,0,1]).map((t,n)=>({id:t,time:ja+(n-i)*Vl}))}function cd(i){let t=8.1/(Cs-1.36),n=s=>{let r=Math.max(0,s/1.36);return t*1.36*r**4*(2.5+r*(-3+r))};return i<1.36?n(i):i>Cs-1.36?8.1-n(Cs-i):t*(i-.5*1.36)}function ld(i,{box:e,mat:t}){let n=t(13086075,0,.93);n.onBeforeCompile=v=>{v.vertexShader=`varying vec3 flax;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flax=position;`),v.fragmentShader=`varying vec3 flax;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec2 thread=flax.xz*5350.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=.98+.05*weave.x+.052*weave.y+.03*sin(490.*flax.z);
  `)},e(i,.339,.049,.374,.011,n,0,Bl+.0245,0);let s=45,r=new Ct(.341,.375,s,s);r.rotateX(-De/2);let o=r.attributes.position,a=[],c=[];for(let v=0;v<o.count;v++){let y=o.getX(v),_=o.getZ(v),I=Math.max(Math.abs(y/.1705),Math.abs(_/.1875));a.push(Ps-.038*I**12-.002*le(137*y+17*_)*ke(102*_)*I**2)}let l=at(i,r,n);l.receiveShadow=!0;let h=[];for(let v=0;v<64;v++){let y=v*De/32,_=I=>Math.sign(I)*Math.abs(I)**.22;h.push(xe(.169*_(ke(y)),Ps-.028,.186*_(le(y))))}let u=new kn(h,!0);at(i,new ji(u,112,.0031,6,!0),t(12095316));let f=Array(9).fill(0),d=!0,g=kl,x=null,m=new Lt(new Float32Array(o.count*3).fill(1),3);n.vertexColors=!0,r.setAttribute("color",m);let p=i.children.find(v=>v.material===n&&v!==l);return p.material=t(13086075,0,.93),{configure(v){g=v},resize(v){if(x===v)return;x=v;let y=x?1.28:1,_=x?1.55:1;c.length=0;for(let I=0;I<o.count;I++){let T=o.getX(I)*y,S=o.getZ(I)*_;c.push(g.slice(0,x?9:3).map(([A,b])=>Math.exp(-((T-A)**2+(S-b)**2)/.0028)))}d=!0},press(v,y){let _=Math.min(.028,Math.max(0,Is-y));Math.abs(f[v]-_)>1e-5&&(d=!0),f[v]=_},update(){if(d){for(let v=0;v<o.count;v++){let y=c[v],_=0;for(let T=0;T<y.length;T++)_=Math.max(_,y[T]*f[T]);o.setY(v,a[v]-_);let I=Math.max(.12,1-_*78);m.setXYZ(v,I,I,I)}m.needsUpdate=o.needsUpdate=!0,r.computeVertexNormals(),d=!1}}}}var Er=-.464,Us=.325,rs=.387,Gl=.458;function rx(i){let e=Math.ceil((i?.total||3)/9);return e===1?[[0,Gl]]:[[.259,-.018],[-.259,-.018],[.259,Gl],[-.259,Gl]].slice(4-e)}var Hn=2.4,ox=[0,2,1,8,7,6,3,4,5],bo=(i,e)=>e===6&&i>=3?i:ox.indexOf(i),Rr=(i,e)=>Math.floor(bo(i,e)/3),So=i=>Hn*(1+(i?.extra||0)/3);async function hd(){let i=await fetch("assets/pack.bin");if(!i.ok)throw Error("Packing tracks unavailable");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return ax(new Int16Array(e))}function ax(i){let[e,t,n,s,r]=i,o=i.subarray(5,5+r),a=[],c=r+5;for(let f=0;f<n+s*3;f++){let d=i[c++],g=i[c++],x=c+d*7;for(let m=0;m<g;m++){let p=Math.ceil(o[m]*.00432),v=x+m*3;i[v]=Math.max(-956+p,Math.min(956-p,i[v])),i[v+1]=Math.max(-472+p,i[v+1]),i[v+2]=Math.max(-868+p,Math.min(868-p,i[v+2]))}a.push({count:d,chips:g,fruit:c,xyz:x}),c=x+g*3}if(c!==i.length||t!==e*Hn)throw Error("Invalid packing track");let l=(f,d,g=-1)=>{let x=g<0?0:n+(d/3-1)*s,m=g<0?t*d/3-1:s-1,p=Math.max(0,Math.min(m,(g<0?f:g)*e)),v=a[x+Math.floor(p)],y=a[x+Math.ceil(p)];return{a:v,b:y,u:p%1}},h=new ot;function u(f,d,{a:g,b:x,u:m}){let p=g.fruit+d*7,v=x.fruit+d*7,y=I=>(i[p+I]+m*(i[v+I]-i[p+I]))/3e4;f.position.set(y(0),y(1),y(2));let _=(I,T)=>I.set(i[T+3],i[T+4],i[T+5],i[T+6]).normalize();_(f.quaternion,p).slerp(_(h,v),m)}return{sample:l,fruit:u,radii:o,data:i}}function cx(i,e){let t=It(3872),n=new pn(new ws(1,0),new pt({roughness:.335,metalness:.045,flatShading:!1,envMapIntensity:1.02}),e.radii.length);n.frustumCulled=!1,n.receiveShadow=!0,n.material.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <color_vertex>",`
     #include <color_vertex>
     vColor.xyz*=mix(vec3(.41,.6,.70),vec3(1.),smoothstep(-.118,.035,instanceMatrix[3].y));
   `)},n.instanceMatrix.setUsage(Es);let s=new Mt;for(let o=0;o<e.radii.length;o++)s.scale.setScalar(e.radii[o]*108e-8),s.rotation.set(t()*6,t()*6,t()*6),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,new Ve([10008509,9154230,12309203,14149092,11653074][Math.floor(t()*5)]));n.count=0,i.add(n);let r=null;return o=>{if(!o){n.count=0,r=null;return}let{a,b:c,u:l}=o;if(r===a&&!l)return;r=l?null:a;let{data:h}=e,u=n.instanceMatrix.array;n.count=a.chips;for(let f=0;f<n.count;f++){let d=a.xyz+f*3,g=c.xyz+f*3;for(let x=0;x<3;x++)u[f*16+12+x]=(h[d+x]+(h[g+x]-h[d+x])*l)*25e-5}n.instanceMatrix.needsUpdate=!0}}function ud(i,e,t,n){let s=document.createElement("canvas");s.width=1024,s.height=192;let r=s.getContext("2d");r.fillStyle="#15352c",r.fillRect(0,0,1024,192),r.strokeStyle="#d1b687",r.lineWidth=5,r.strokeRect(12,12,1e3,168),r.fillStyle="#fff0d5",r.textAlign="center",r.textBaseline="middle",r.font=e==="Source Coco"?"italic 140px Georgia,serif":"bold 71px Arial,sans-serif",r.fillText(e,512,103);let o=new wn(s);o.anisotropy=4,o.colorSpace=gt,at(i,new Ct(t,t*192/1024),new pt({map:o,roughness:.46,metalness:.32}),0,.0235,n).rotation.x=-De/2}function fd(i,{box:e,rod:t,metal:n,steel:s,mat:r,shadow:o}){let a=new Ot,c=tt(a),l=r(11846333,.76,.3),h=r(4412244,.86,.34);e(a,.502,.016,.458,.005,n,0,li+.008,0),e(a,.478,.002,.434,8e-4,l,0,-.119,0);let u=Array.from({length:9},()=>o(a,.083,-.1176)),f=cx(a,i),d=new Mt,g=x=>{f(x);for(let m=0;m<u.length;m++){let p=u[m];p.visible=!!x&&m<x.a.count,p.visible&&(i.fruit(d,m,x),p.position.x=d.position.x,p.position.z=d.position.z,p.material.opacity=.84*(1-ue(d.position.y,-.049,.123)))}};for(let x of[-1,1]){e(a,.502,.317,.012,.004,l,0,.0355,x*.223),e(a,.012,.317,.434,.004,l,x*.245,.0355,0),t(a,[-.245,.19,x*.223],[.245,.19,x*.223],.0055,s),t(a,[x*.245,.19,-.221],[x*.245,.19,.221],.0055,s),e(a,.492,.019,.006,.002,h,0,-.102,x*.231),e(a,.008,.014,.422,.002,h,x*.253,-.102,0);for(let m of[-.156,.156])e(a,.046,.026,.058,.003,h,x*.232,-.123,m),e(a,.012,.037,.036,.002,s,x*.25,-.105,m),t(a,[x*.244,-.103,m],[x*.258,-.103,m],.007,n);for(let m of[-.162,.162])e(a,.036,.067,.006,.002,n,m,.16,.232*x),e(a,.022,.043,.005,.002,s,m,.155,.237*x),t(a,[m-.017,.171,x*.239],[m+.017,.171,x*.239],.004,h),e(c,.027,.023,.005,.002,s,m,-.009,.234*x);for(let m=-2;m<=2;m++)e(a,.007,.176,.005,.002,s,m*.055,.009,x*.231);for(let m of[-1,1])e(a,.019,.304,.018,.005,n,m*.241,.032,x*.222)}e(c,.506,.021,.462,.008,l,0,.0105,0),e(c,.487,.002,.442,.001,n,0,.022,0),ud(c,"Source Coco",.241,.007);for(let x of[-1,1]){for(let m=0;m<3;m++)e(c,.408,.006,.014,.003,l,0,.024,x*(.132+m*.027));e(c,.042,.004,.149,.002,h,x*.19,.024,0);for(let m of[-.054,.054])t(c,[x*.19,.025,m],[x*.19,.044,m],.006,s);t(c,[x*.19,.044,-.054],[x*.19,.044,.054],.007,s)}return c.position.y=.196,{cold:a,lid:c,ice:g}}function dd(i,e){let{box:t,metal:n,steel:s,rod:r,mat:o}=e,{cold:a,lid:c,ice:l}=i.carrier,h=i.truck,u=tt(h);u.add(a);let f=[],d=tt(h),g=tt(u);g.visible=!1;let x=tt(g);x.rotation.x=.705,t(x,.164,.006,.365,.003,s,0,-.003,-.182);for(let b of[-1,1])t(x,.005,.072,.37,.002,n,b*.081,.034,-.182),r(x,[b*.081,.068,.001],[b*.081,.068,-.367],.004,s);t(x,.16,.073,.005,.002,n,0,.035,-.365),r(x,[0,.027,-.365],[0,.027,-.704],.015,s);let m=new pn(new ws(1,0),o(12640747,.19,.21),420);x.add(m);let p=new Mt,v=It(114);for(let b=0;b<420;b++){let M=Math.floor(b/136);p.position.set((b%8-3.5)*.018+.005*(v()-.5),.01+M*.017+.008*v(),-.009-Math.floor(b%136/8)*.019+.006*(v()-.5)),m.setColorAt(b,new Ve().setScalar(.58+.42*v())),p.rotation.set(v()*6,v()*6,v()*6),p.scale.setScalar(.009+v()*.002),p.updateMatrix(),m.setMatrixAt(b,p.matrix)}i.scoop=(b,M)=>{let P=Math.floor(b/Hn),F=b-P*Hn;if(g.visible=b>=0&&b<M&&F>.07&&F<1.78,!g.visible)return;let U=ue(F,.07,.51),B=ue(F,1.27,1.78);g.position.set(-.15+.3*Math.min(1,Math.max(0,(F-.5)/.767)),.333+.69*(1-U+B),(P-1)*.114-.034-.53*(1-U+B)),x.rotation.x=.68*U+.091*ue(F,.52,1.26)-.68*B,m.count=Math.floor(410*(1-ue(F,.57,1.29))),m.position.z=F*1.13%.019,m.rotation.z=.024*le(F*34)};let y=o(3426627,.68,.4);for(let b of[-1,1])t(d,.032,.022,.423,.004,y,b*.478,-.125,Er),t(d,.024,.048,.088,.005,s,b*.479,-.094,Er);let _=tt(h,0,li,Er),I=tt(_,0,Us,-rs/2);t(_,.918,.016,rs,.005,n,0,.008,0);let T=tt(_);for(let b of[-1,1]){t(_,.918,Us,.013,.004,n,0,Us/2,b*(rs/2-.0065)),t(_,.017,Us,rs-.026,.004,n,.45*b,Us/2,0),t(_,.91,.012,.006,.002,s,0,Us-.008,b*.195);for(let M of[-.317,.317])t(_,.04,.063,.008,.002,s,M,.293,b*.197),t(_,.023,.037,.006,.002,y,M,.291,b*.203);r(_,[b*.451,.162,-.063],[b*.451,.162,.063],.008,s);for(let M=0;M<3;M++)t(I,.77,.007,.012,.003,s,0,.025,rs/2+b*(.107+M*.024));t(T,.008,.121,.343,.003,s,b*.217,.077,0),t(_,.019,.012,.347,.002,s,b*.423,.144,0)}t(I,.916,.022,rs,.006,S(),0,.011,rs/2);function S(){return o(10596266,.76,.27)}ud(I,"TABLE   /   TOOLS",.315,rs/2);let A="";return i.configureCargo=b=>{g.visible=!1;let M=rx(b),P=(b?.start||0)/9,[F,U]=M[P];if(u.position.set(F,0,U),A!==M.length)for(A=M.length;f.length<M.length-1;){let B=tt(h);for(let Z of a.children)if(!Z.isInstancedMesh&&!Z.material?.transparent){let G=Z.clone(!0);Z===c&&(G.position.set(0,.196,0),G.rotation.set(0,0,0)),B.add(G)}f.push(B)}f.forEach((B,Z)=>{B.visible=Z<P,B.visible&&B.position.set(M[Z][0],0,M[Z][1])}),_.parent!==h&&h.add(_),_.position.set(0,li,Er),_.rotation.set(0,0,0),I.rotation.x=0},i.packLid=(b,M=!1)=>{let P=ue(b,.18,.78),F=ue(b,0,.32),U=ue(b,.68,.965),B=M?li+.232:li+Us+.03,Z=B+(.463-B)*F-(.463-.196)*U,G=.0016*le(De*ue(b,.965,1));c.position.set(-u.position.x*(1-P),Z+G,((M?-.585:-.49)-u.position.z)*(1-P)),c.rotation.set(.129*le(De*P)+(M?De/2*(1-ue(b,.24,.49)):0),.041*le(De*P),-.061*le(De*P))},i.packIce=l,i.gear={gear:_,cover:I,toolBed:T},u}function pd(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=new si(1,1,{type:As,depthTexture:new yr(1,1,Ri)}),n=new Ee,s={film:{value:t.texture},depthMap:{value:t.depthTexture},planes:{value:new Ee},focus:{value:1},aperture:{value:0},size:{value:n},time:{value:0}},r=new rt(new Ct(2,2),new Bt({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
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
      col*=vec3(1.023,1.,.986)*(1.03-.63*dot(p,p));
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb+=grain*.025;
    }`}));r.frustumCulled=!1;let o=new gr;return function(c){i.getDrawingBufferSize(n),t.setSize(n.x,n.y),s.planes.value.set(c.cam.near,c.cam.far),s.focus.value=c.distance,s.aperture.value=c.aperture,s.time.value=c.weather.clock.value,i.setRenderTarget(t),i.render(c.scene,c.cam),i.setRenderTarget(null),i.render(r,o)}}var _n={x:1.01,cart:8.1,ground:-.407},Cr=1.12,Zl=6.35,md=2.48,gd=7.2;var xd=10.8,ui=6.2,lx=Cr,Xl=Cr+Zl,_d=i=>-De*.5*ue(i,lx,Xl),wo=[{x:_n.x,z:_n.cart-.72-Cr}];for(let i=1;i<=512;i++){let e=wo[i-1],t=Zl/512,n=_d(Cr+(i-.5)*t);wo.push({x:e.x-le(n)*t,z:e.z-ke(n)*t})}var ql=wo.at(-1),Ir=ql.z;function Kl(i){if(i<=Cr)return{x:_n.x,z:_n.cart-.72-i,yaw:0};if(i>=Xl)return{x:ql.x+i-Xl,z:ql.z,yaw:-De/2};let e=(i-Cr)*512/Zl,t=Math.min(511,Math.floor(e)),n=wo[t],s=wo[t+1];return{x:n.x+(s.x-n.x)*(e-t),z:n.z+(s.z-n.z)*(e-t),yaw:_d(i)}}var Yl=(i,e)=>{let t=Math.max(0,Math.min(1,i/e));return e*t**4*(2.5-3*t+t*t)+Math.max(0,i-e)};function hx(i){return md*Yl(i-.25,1.85)+(gd-md)*Yl(i-4.35,3.25)}function Wl(i){let e=Math.min(ui,Math.max(0,i));return gd*(e-Yl(e-1.8,ui-1.8))}function Jl(i,e=0){let t=hx(i)+Wl(e),n=Kl(t),s=ue(e,.18,4.54);n.z-=4.4*s;let r=Math.min(ui,e+.001),o=4.4*(ue(r,.18,4.54)-s);return o>0&&(n.yaw+=Math.atan2(o,Wl(r)-Wl(e))),{...n,distance:t}}var $l=6.53,To=2.81;function yd(i,e,t,n,s,r,o,a,c,l=0){let h=ue(r,0,1.07),u=ue(r,.43,a-.51),f=ue(r,a-.82,a),d=4*u*(1-u);i.position.lerpVectors(e,t,u),i.position.y=wt(e.y,o,h)+(t.y-o)*f,i.position.z+=.039*d,i.position.x+=l*d,i.quaternion.slerpQuaternions(n,s,u),i.rotateZ(c*d)}function vd(i,e,t,n,s,r,o,a){let c=t-To,l=t-Rr(e,a)*Hn;if(l<=0)return;let h=bo(e,a),u=xe(n+r.x,s+Cn,r.z-.72),f=i.position.clone(),d=i.quaternion.clone();if(o.fruit(i,h,o.sample(Math.max(Rr(e,a)*Hn,c),a)),i.position.add(u),l<To){let g=i.position.clone(),x=i.quaternion.clone();yd(i,f,g,d,x,l,.914+.014*(e%3),To,.057,.026*(h%3-1))}}function Ao(i,e,t,n,s,r=0){let o=i.cam,a=e.reduce((f,d)=>f.add(d),xe()).multiplyScalar(1/e.length);a.y+=r;let c=xe(le(t)*ke(n),le(n),ke(t)*ke(n)),l=xe(ke(t),0,-le(t)),h=Math.tan(o.fov*Math.PI/360),u=s/(2*h*Math.min(1,o.aspect));for(let f of e){let d=f.clone().sub(a);u=Math.max(u,d.dot(c)+.072+(Math.abs(d.dot(l))+.078)/(h*o.aspect*.86))}return o.position.copy(a).addScaledVector(c,u),o.lookAt(a),i.distance=u,a}var t0=[0,2,1],jl=2.91;function Md(i,e,t,n){if(t<0)return 0;let s=i.position.clone(),r=i.quaternion.clone(),o=t-jl;$a(i,e,o,n);let a=i.position.clone().add(xe(0,.066,0).applyQuaternion(i.quaternion));a.y+=Rn,yd(i,s,a,r,i.quaternion.clone(),t,1.186+.008*e,jl,-.105);let c=ue(t,.43,jl-.51),l=c*Math.PI*.5,h=(e-1)*.172;return i.position.x+=h*(le(l)-c),i.position.z+=h*(ke(l)-(1-c)),ue(o,-.46,.12)}function Eo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ct,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=bd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=bd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function bd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Lt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Ql(i,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yo||e===Wa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===yo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Sd=[[-.09656,1.304004,-.060394,1],[.001746,1.22582,.066569,1],[.010345,1.244323,-.128304,1],[.106655,1.31604,-.078042,1],[-.138693,1.438663,-.110731,1],[.062598,1.339499,.04995,1],[-.050385,1.400177,.028335,1],[.08201,1.446368,-.021838,1],[-.055223,1.548287,-.022414,.7],[.219704,1.414224,-.134578,1.09],[.180935,1.270751,-.190799,1.08],[.32167,1.201682,-.110988,1.15],[.407984,1.349986,-.140579,1.11],[.444316,1.296299,-.294876,1],[.361904,1.201501,-.252385,1.02],[-.412527,1.235319,-.385833,1.02],[-.531828,1.256247,-.331093,1.02],[-.476079,1.368596,-.226551,1.02],[-.343371,1.304334,-.252974,1.02],[-.359479,1.468012,-.236699,1.02],[-.310454,1.492308,-.360401,1.02],[-.63648,1.457708,-.323063,1.02],[-.507803,1.56518,-.303239,1.02],[-.125748,1.650384,-.137794,.72],[-.164226,1.712277,-.075156,.72],[-.074626,1.715422,-.18427,.72],[-.167305,1.663966,-.259483,.72],[-.032069,1.772319,-.273617,.72],[-.123407,1.802089,-.135898,.72],[-.055864,1.831044,-.19504,.72],[.526733,1.529339,-.220991,1],[.666085,1.611532,-.225763,1],[.618373,1.419904,-.239434,1],[.757712,1.52383,-.327378,1],[.639659,1.239042,-.400058,1],[.708841,1.216829,-.292327,1],[.145263,1.496631,-.243959,.95],[-.049235,1.418586,-.205457,.95],[.058221,1.418925,-.305987,.95],[-.348806,1.268337,-.49289,.95],[.293377,1.361919,-.325489,.95]];var Ad=Sd.map(([i,e,t,n],s)=>[i,e,t,n*(1-.15*ue(e,1.335,1.58))]),eh=[1,0,2,3,4,5,6,7,8,10,11,14,13,12,9,40,37,38,18,15,16,17,21,19,20,22,39,34,35,32,30,33,31,23,26,24];var wd=xe(0,-.47,Math.sqrt(1-.47**2)),th=xe(0,1.352,-.06);function fx(i,e,t){let n=(1.75-t)/1200;return xe((i-572)*n,wd.z*(381-e)*n,.47*(381-e)*n).addScaledVector(wd,t).add(th)}function nh(i){let e=xe(...Ad[i]),t=ss[i].d,n=Math.asin(t.z),s=Math.atan2(-t.x,t.y);return[e.x,e.y,e.z,n,(i*2.399+De)%(2*De)-De,s]}function Gn(i,e,t,n,s,r=12,o=.06,a=7){let c=new kn(e),l=c.computeFrenetFrames(r,!1),h=[],u=[],f=[],d=new Ve(s);for(let x=0;x<=r;x++){let m=c.getPointAt(x/r),p=x/r,v=wt(1,o,p)*(.98+.05*le(p*17));for(let y=0;y<a;y++){let _=y*2*De/a;h.push(...m.clone().addScaledVector(l.normals[x],t*ke(_)*v).addScaledVector(l.binormals[x],n*le(_)*v).toArray());let I=(.52+.55*Math.sqrt(p))*(.74+.27*ke(_*2)+.05*le(y*7.6));if(u.push(...d.clone().multiplyScalar(I).toArray()),x>0){let T=(x-1)*a+y,S=(x-1)*a+(y+1)%a;f.push(T,S,T+a,T+a,S,S+a)}}}let g=new ct;return g.setAttribute("position",new Ye(h,3)),g.setAttribute("color",new Ye(u,3)),g.setIndex(f),g.computeVertexNormals(),i.push(g),c}function dx(i){let e=[],t=It(6031),n=xe(.025,1.601,-.464),s=xe(.035,1.363,-.439),r=[[[555,474,-.26],[429,621,-.21],[323,835,-.13],[202,1161,-.08]],[[656,458,-.24],[728,617,-.19],[811,845,-.14],[934,1170,-.08]],[[694,432,-.32],[943,566,-.18],[1213,743,.02],[1412,994,.14]],[[383,513,-.54],[124,638,-.29],[-186,825,-.25],[-460,981,-.12]],[[506,328,-.39],[289,258,-.39],[105,266,-.32],[-183,307,-.21]],[[694,335,-.39],[928,94,-.17],[1087,-30,-.02],[1396,-177,.16]],[[670,284,-.31],[691,26,-.26],[654,-242,-.09],[558,-519,.09]],[[512,287,-.54],[283,89,-.44],[114,-69,-.41],[-20,-276,-.13]],[[737,402,-.45],[945,417,-.34],[1222,458,-.29],[1419,545,-.25]]];for(let[o,a]of r.entries()){let c=o===0?[s,xe(-.086,1.407,-.654),xe(-.294,1.332,-.961),xe(-.654,1.064,-1.198),xe(-1.19,.198,-1.387)]:[o<4?s:n,...a.map(h=>fx(...h))],l=Gn(e,c,.046,o<4?.022:.031,[14732098,14859569,14859057,10392888,8684590,11056437,13488461,7833386,9872420][o],36,.15,14);for(let h=0;h<40;h++){let u=o<2?.68+.31*h/40:.49+.5*h/40;if(o===4&&u<.45)continue;let f=l.getPoint(u);for(let d of[-1,1]){let g=(.22+.24*t())*d,x=o===0&&d===1||o===1&&d===-1,m=x?g*.34:o<2?g:g*.32,p=o===0?g*.67:o===4?-Math.abs(g)*.5:x?-.32:o<2?-.085:g*.67,v=(o<2?.41:.54)*(.72+.55*t()),y=f.clone().add(xe(m,-v,p)),_=f.clone().add(xe(m*.67,-v*.16,p*.54));Gn(e,[f,_,y],.013,.0016,[8293170,10198329,5076773,11117113][h%4],6,.03,4)}}}for(let o=0;o<34;o++){let a=o*2.4,c=ke(a),l=le(a),h=1.19+.32*t();if(l>.42)continue;let u=xe(.031+.139*c,h,-.47+.134*l),f=xe(.029+c*(.24+.23*t()),h+.17+.45*t(),-.48+l*.27),d=u.clone().lerp(f,.52).add(xe(.066*c,.075,.03*l));Gn(e,[u,d,f],.047,.013,[8868910,5910554,11302468,5584158][o%4],10,.03,9);for(let g=0;g<5;g++){let x=d.clone().add(xe(.055*(t()-.5),.023*t(),.03*t()));Gn(e,[u,x,x.clone().add(xe(.06*c,-.07-t()*.18,.025*l))],.0016,.001,11240020,6,.06,4)}}return e}var px=[[[26,1610,-447],[39,1663.6,-338],[50,1684.2,-233],[46,1660.8,-139],[26,1582.4,-87],[13,1474,-62],[0,1359,-44],[-7,1231,-30],[-10,1094,-21]],[[56,1550,-463],[235,1570,-378],[345,1526,-236],[362,1441,-110],[340,1340,-38],[296,1197,-22],[274,1076,-18]],[[-25,1562,-462],[-225,1640,-474],[-376,1606,-433],[-451,1517,-366],[-461,1391,-314],[-438,1232,-268],[-420,1099,-229]],[[-23,1721,-456],[-95,1843,-391],[-161,1913,-285],[-216,1869,-201],[-235,1751,-151],[-224,1611,-142],[-212,1513,-140]],[[52,1597,-464],[317,1702,-411],[477,1694,-349],[572,1613,-335],[605,1487,-332],[604,1318,-298],[615,1081,-255]]];var Ed=[[[5,1],[8,7,3],[4,6],[38,37,2,0]],[[36,9,12],[40,13],[10,14,11]],[[20,19,18],[39,15,16],[22,17,21]],[[26,23,24],[27,29,28,25]],[[30,31,33],[32,34,35]]],mx=Ed.flatMap((i,e)=>i.map(t=>({i:e,ids:t}))),Td=i=>mx.find(e=>e.ids.includes(i)).i;function gx(i,e,t,n,s){let r=n.clone().sub(t).normalize(),o=n.clone().sub(e.center).normalize(),a=r.clone().addScaledVector(o,-o.dot(r)).normalize(),c=xe().crossVectors(o,a).normalize(),l=.108+.106*s(),h=.042+.071*s(),u=6.28*s(),f=[],d=-1/0;for(let g=0;g<30;g++){let x=(g%2?1:-1)*Math.ceil(g/2)*.206,m=a.clone().applyAxisAngle(o,x).addScaledVector(o,.23).normalize(),p=[n.clone()];for(let y=1;y<=18;y++){let _=y/18,I=n.clone().addScaledVector(m,l*_);if(I.y-=h*_*_,I.addScaledVector(c,.0035*_*le(u+19*_)+.0017*_*le(42*_)),i.some(T=>I.distanceToSquared(T.center)<(.071*T.size+.005)**2||I.distanceToSquared(T.cut)<.012**2))break;p.push(I)}let v=p.length-1.2*Math.abs(x)+m.dot(r);if(v>d&&(f=p,d=v),g>4&&f.length===19)break}return f}function xx(i,e,t,n){if(e.length<3)return;let s=Math.max(1,Math.floor(.28*e.length)),r=e.slice(0,s+1);r.length===2&&r.splice(1,0,e[0].clone().lerp(e[1],.5)),Gn(i,r,.0045,.0039,t%3?9741122:9929268,9,.58,7);let o=e.slice(s);if(!(o.length<3)){Gn(i,o,.00255,.00229,t%3?8672304:10123069,18,.19,6);for(let a=2;a<e.length-1;a+=2){let c=e[a],l=e[a+1].clone().sub(e[a-1]).normalize(),h=l.clone().cross(xe(.3,1,.6)).normalize().multiplyScalar(a%4?1:-1),u=(.0037-.0019*a/e.length)*(.9+.26*n()),f=c.clone().addScaledVector(h,u*.62).addScaledVector(l,.0018),d=f.clone().addScaledVector(h,u*.82).addScaledVector(l,.0014);Gn(i,[c,f,d],u,u*.84,a%4?11571281:6567708,4,.51,5)}}}function _x(i,e){let t=[],n=[],s=[],r=[],o=[];for(let c=0;c<=24;c++){let l=c/24,h=e[c],u=.003+.052*Math.pow(Math.sin(Math.PI*(.14+.86*l)),.76);for(let f=0;f<=14;f++){let d=f/7-1,g=h.clone().add(xe(u*d,.027+.035*(1-d*d)*Math.sin(Math.PI*l)+.018*l,-.005*d*d));if(f===0&&t.push(g),f===14&&n.push(g),s.push(...g.toArray()),r.push(...new Ve([11041094,12885101,11304786,8477496][f%4]).multiplyScalar(.56+.39*l).toArray()),c*f){let x=c*15+f;o.push(x-16,x-1,x,x-16,x,x-15)}}}let a=new ct;a.setAttribute("position",new Ye(s,3)),a.setAttribute("color",new Ye(r,3)),a.setIndex(o),a.computeVertexNormals(),i.push(a);for(let c of[t,n])Gn(i,c,.004,.003,11698763,24,.15,6)}function yx(i,e,t){let n=[],s=It(289);for(let[r,o]of px.entries()){let _=function(S){if(y!==S){y=S;for(let A=0;A<m.count;A++)m.setY(A,v[A*3+1]+S*ue(Math.floor(A/16),0,23));m.needsUpdate=!0}},a=new kn(o.map(S=>xe(...S).multiplyScalar(.001))).getSpacedPoints(60),c=[12037706,11837257,8683829,10330438,10981945][r],l=a[0],h=[l.clone().add(xe(0,-.118,-.008)),l.clone().add(xe(.004,-.044,.057)),a[10].clone().add(xe(.003,-.056,0)),a[15].clone().add(xe(.003,-.018,0))];Gn(i,h,.071,.034,8421691,20,.13,14),_x(i,a);let u=[],f=[],d=[],g=[];Gn(u,a,.026,.021,c,60,.048,16);let x=u[0],m=x.attributes.position,p=x.attributes.color;for(let S=0;S<m.count;S++){let A=Math.floor(S/16),b=A/60,M=a[A],P=1+.98*(1-ue(b,0,.17));m.setX(S,M.x+(m.getX(S)-M.x)*P);let F=.95+.18*Math.sin(S*7*Math.PI/8);p.setXYZ(S,p.getX(S)*F,p.getY(S)*F*(1-.42*ue(b,.65,1)),p.getZ(S)*F)}x.computeVertexNormals();let v=m.array.slice(),y=0,I=at(t,x,new En({vertexColors:!0,side:yt}));I.name="Arching peduncle "+r;for(let S of Ed[r]){let A=a.slice(23,50);for(let b of S){let q=function(z,te){G.subVectors(te,z);let Me=1/Math.max(1e-9,G.lengthSq()),be=0;for(let V of e){Z.subVectors(V.center,z);let J=Z.addScaledVector(G,-Di.clamp(Z.dot(G)*Me,0,1)).length();be+=Math.max(0,.067*V.size+.006-J)*150}return be},M=e[b],P=M.fork,F=1/0,U,B,Z=xe(),G=xe();for(let z of A){let te=z.distanceTo(P)+.57*Math.abs(z.y-P.y-.04)+q(z,P);te<F&&(U=z,B=z.clone().lerp(P,.5),F=te)}if(F>.28)for(let z of A)for(let te=0;te<26;te++){let Me=te*2.4,be=.036+.003*te,V=z.clone().lerp(P,.5).add(xe(ke(Me)*be,.025+.052*le(te*1.8),le(Me)*be)),J=z.distanceTo(V)+V.distanceTo(P)+q(z,V)+q(V,P);J<F&&(U=z,B=V,F=J)}let k=Gn(f,[U,B,P],.0071,.0062,c,12,.54,8).getSpacedPoints(8);A.push(...k.slice(2,7)),d.push(k);let oe=gx(e,M,B,P,s);xx(f,oe,b,s),g.push(oe)}}let T=at(t,Eo(f),new En({vertexColors:!0,side:yt}));T.name="Flowering laterals "+r,n.push({stalk:I,branch:T,path:a,segments:d,spikes:g,flex:_}),f.forEach(S=>S.dispose())}return n}function vx(){let i=[],e=[],t=[],n=[[1e-5,-.001,5845787],[.0021,-3e-4,7815977],[.0033,.001,14265975],[.0057,.0017,9462579],[.0061,-9e-4,6832929],[.0038,-.0048,7364910]];for(let[r,[o,a,c]]of n.entries())for(let l=0;l<20;l++){let h=l*De/10,u=o*(1+.073*le(5*h));if(i.push(u*ke(h),a+25e-5*ke(h*5),u*le(h)),e.push(...new Ve(c).multiplyScalar(1+.11*le(9*h)).toArray()),r){let f=r*20+l,d=r*20+(l+1)%20;t.push(f-20,d-20,f,f,d-20,d)}}let s=new ct;return s.setAttribute("position",new Ye(i,3)),s.setAttribute("color",new Ye(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function Mx(i){let e=Dl(i),t=i*2.39996,n=new Xt(.003+45e-5*le(t),.0046+5e-4*ke(t),e,21,6),s=n.attributes.position,r=n.attributes.normal,o=[];for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a),h=s.getY(a)/e+.5,u=Math.atan2(l,c),f=le(7*u+t+.4*h),d=1+.046*f+.025*ke(4*u-t),g=(c*ke(t)+l*le(t))*.37+35e-5*le(u*8+t);s.setXYZ(a,c*d+.0017*ke(t)*le(De*h),h*e+h**5*g,l*d+.0017*le(t)*le(De*h));let x=r.getY(a)>.9?new Ve(15783582):new Ve([9082424,7557930,9738053,7764006,9806650][i%5]);o.push(...x.multiplyScalar((.69+.35*h)*(1+.18*f)).toArray())}return n.setAttribute("color",new Ye(o,3)),n.computeVertexNormals(),n}function bx(i,e=!1){let t=2.399*i+.31,n=.946+.052*ke(t),s=.968+.032*le(t*2.37),r=new Tn(1,e?112:48,e?80:36),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a),l=o.getY(a),h=o.getZ(a),u=Math.atan2(h,c),f=Math.sqrt(Math.max(0,1-l*l)),d=ke(3*u+.38*l+t+.13*le(l*3.1)),g=Math.pow(Math.max(0,-d),9),x=.0605*(1+.097*l+(.056*d-.014*g)*f+.018*le(2*u+t)+.008*le(7*u+l)+.004*le(12*u+l*4+t))*(1-(.247+.025*ke(t))*ue(-l,.32,1)),m=l*.067-(.008+.004*le(t))*Math.exp(-f*f*9)*(l<0?1:0)+.0015*le(u*3+t)*f,p=.0035*f**2*le(l*2+t);o.setXYZ(a,c*x*n+p,m*(l<0?s:1),h*x*(.958+.04*le(t)))}return r.computeVertexNormals(),r}function Sx(i,e){let t=new Ve([10266683,11647038,10202689,9808944,11251778,9413431,10529072][i%7]),n=(2*i+1)%5,s=e?.["skin"+n],r=e?.["pore"+n];s&&(s.colorSpace=gt);for(let a of[s,r])a&&(a.wrapS=bn,a.anisotropy=4);let o=new pt({color:s?15263700:t,roughness:.47,map:s||null,bumpMap:r||null,bumpScale:11e-5});return o.uniforms={nearFruit:{value:Array.from({length:7},()=>new _t)},chill:{value:0},tone:{value:t},seed:{value:i*2.399}},o.onBeforeCompile=a=>{Object.assign(a.uniforms,o.uniforms),a.vertexShader=`varying vec3 skinPos,skinWorld,skinN;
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
    diffuseColor.rgb*=occ*(1.-.045*chill);
   `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(.39+.109*stria+.075*fine+.17*scuff-.11*chill,.21,.78);`)},o}function ih(i,e){return e.map((t,n)=>({...t,fruit:eh[i.start+n]}))}function Rd(i,e,t,n){let s=dx(e);Vf(n,s,Gn);let r=vx(),o=new En({side:yt,vertexColors:!0}),a=vo(i.art.originalCap,!0),c=new pt({vertexColors:!0,roughness:.76}),l=Tt(8753465),h=Tt(13877124),u=Ad.map(([y,_,I,T],S)=>{let[,,,A,b,M]=nh(S),P=xe(y,_,I),F=Td(S),U=new ot().setFromEuler(new Nt(A,b,M,"ZXY")),B=tt(e,y,_,I),Z=xe(0,Ka(T,S)/T,0),G=Z.clone().multiplyScalar(T).applyQuaternion(U).add(P),{d:q,Z:k}=ss[S],oe=k.clone().multiplyScalar(Math.sign(q.dot(k))),z=G.clone().addScaledVector(oe,.009).addScaledVector(q,.003),te=t.rod(e,z.toArray(),G.toArray(),.004,l,.003),Me=at(e,r,o),be=at(B,bx(S),Sx(S,i.props.terrain));be.castShadow=be.receiveShadow=!0;let V=at(B,a,Za(S,be.material.uniforms.tone.value),0,.067,0);V.scale.set(.665+.02*le(S),.514+.025*ke(S),.66+.021*ke(S)),V.castShadow=V.receiveShadow=!0,V.rotation.y=S*2.399;let J=at(B,Mx(S),c,0,.067,0);J.scale.setScalar(1/T);let H=t.rod(B,[0,.075,0],[0,.077,0],.0035,h);return B.scale.setScalar(T),{calyx:V,mass:1.25*T**3,release:jf(P,S,T,U),socket:G.clone(),pivot:B,n:S,center:P,size:T,rest:U,family:F,cut:G,local:Z,fork:z,tie:te,slice:Me,stub:J,tip:H,length:z.distanceTo(G),surface:be}}),f=yx(s,u,e),d=f.map((y,_)=>u.filter(I=>I.family===_).reduce((I,T)=>I+T.mass,0));function g(y,_,I){let T=d.slice(),S=d.map(()=>0),A=(b,M)=>{let P=u[b],F=P.family;S[F]+=Hf(T[F],P.mass,M),T[F]-=P.mass};for(let b of eh.slice(0,y.start))A(b,12);for(let b of _)b.time<=I&&A(b.fruit,I-b.time);return S}let x=Eo(s);s.forEach(y=>y.dispose());let m=at(e,x,new pt({vertexColors:!0,side:yt}));m.receiveShadow=m.castShadow=!0;for(let y of u)y.neighbors=u.filter(_=>_!==y).sort((_,I)=>y.center.distanceToSquared(_.center)-y.center.distanceToSquared(I.center)).slice(0,7);let p=xe(0,1,0);function v(y,_,I,T,S){let A=ih(y,_),b=g(y,A,T);f.forEach(({flex:U,branch:B},Z)=>{U(b[Z]),B.position.y=b[Z]});let M=[],P=new Set(eh.slice(0,y.start)),F=0;for(let U of u){let{pivot:B,n:Z,local:G,tie:q,size:k,rest:oe}=U,z=xe(0,b[U.family],0),te=U.center.clone().add(z),Me=U.fork.clone().add(z),be=U.cut.clone().add(z),V=A.find(C=>C.fruit===Z),J=P.has(Z),H=V?T-V.time:10,ee=J||V&&Ul(H)<=-.003,{Z:ve,d:Ie}=ss[Z];B.visible=!J,ee||F++;let Pe=0;for(let C of A){if(Td(C.fruit)!==U.family)continue;let ge=.24*be.distanceTo(u[C.fruit].cut),re=Math.max(0,T-C.time-ge);Pe+=.064*le(14*re)*Math.exp(-3.25*re)}let Oe=(.012*le(1.73*S+U.family)+.005*le(4.3*S+Z*.3)+Pe)*(V?1-ue(H,-.61,-.413):1),D=be.clone().sub(Me).applyAxisAngle(xe(1,0,0),Oe).add(Me);if((J||V&&H>=-.413)&&D.copy(Fl(te,Z,k,Math.min(0,H))),U.socket.copy(D),ee){let C=J?3:H,ge=.0011*ue(C,0,.07)+.0016*le(38*C)*Math.exp(-9*C);D.addScaledVector(Ie,ge),D.addScaledVector(ve,.0024*le(23*C)*Math.exp(-6*C)+.001*ue(C,0,.15))}if(!J&&ee){let C=I[V.id];C.getWorldPosition(B.position),C.getWorldQuaternion(B.quaternion)}else B.quaternion.copy(oe).premultiply(new ot().setFromUnitVectors(Ie,D.clone().sub(te).normalize())),B.position.copy(D).sub(G.clone().multiplyScalar(k).applyQuaternion(B.quaternion));let $=D.clone().sub(Me);q.position.lerpVectors(Me,D,.5),q.scale.y=$.length()/U.length,q.quaternion.setFromUnitVectors(p,$.normalize()),U.slice.visible=ee,U.slice.position.copy(D),U.slice.quaternion.copy(q.quaternion),U.stub.visible=!ee||!Ar(Z),U.tip.visible=ee&&Ar(Z),V&&(M[V.id]=D)}for(let U of u){let B=U.surface.material.uniforms.nearFruit.value;U.neighbors.forEach((Z,G)=>{let q=Z.pivot.position;B[G].set(q.x,q.y,q.z,Z.pivot.visible?.062*Z.size:0)})}return i.canvas.dataset.attached=String(F),{endpoints:M,events:A}}return{members:u,update:v,groups:f,displacement:g}}function Cd(i,e){let t=It(e),n=[],s=[],r=[];function o(l,h,u,f,d=[0,0],g=d,x=d){i&&r.push(...d,...g,...x),n.push(...l,...h,...u),s.push(...f,...f,...f)}let a=i?25:16;for(let l=0;l<a;l++){let m=function(_,I=0,T=0){let S=_*f*(1-.26*_*_*(1-h)),A=f*_*(d-g*_**1.52)-T,b=I+x*f*_*_;return[S*ke(u)-b*le(u),A,S*le(u)+b*ke(u)]},h=l/(a-1),u=l*2.39996+.16*t()+.96+(i&&l===0?-.52:0)+(i&&l===8?.43:0),f=(2.64-1.48*h**4)*(.94+.18*t()),d=.51+h*1.31+.18*t(),g=1.037-h*.43+t()*.15,x=.075*(t()-.5),p=i?65:23,v=new Ve([7505717,10132292,5863474,6325298,8688947,5271075][l%6]);l<2&&v.set(l===0?9398324:9862197);let y=new Ve(l<=2?11962182:10988884);for(let _=0;_<p;_++){let I=_/p,T=(_+1)/p,S=m(I,.047*(1-I)**2+.002),A=m(I,-.047*(1-I)**2-.002),b=m(T,.047*(1-T)**2+.002),M=m(T,-.047*(1-T)**2-.002),P=y.clone().multiplyScalar(.53+I*.4).toArray();if(o(S,A,b,P),o(A,M,b,P),i){let F=m(I,0,.031*(1-I)),U=m(T,0,.031*(1-T));o(S,F,b,P),o(F,U,b,P),o(F,A,U,P),o(U,A,M,P)}if(!(I<.126+.016*(l%3)))for(let F of[-1,1]){if(t()<.03)continue;let U=F*(.024+.49*le(De*I)**.64)*(.81+.26*t()),B=I+(.024+.084*t()+.063*I)*(.93-.64*I*I),Z=(.37+.63*t()+.28*(1-h))*Math.abs(U),G=(.57+.4*t())/p,q=v.clone().multiplyScalar((.54+.42*I)*(.76+.44*t())),k=m(B,U,Z),oe=m(I),z=m(I+G);if(!i){let H=m(wt(I,B,.62),U*.64,Z*.22);o(oe,z,H,q.toArray()),o(oe,H,k,q.multiplyScalar(.8).toArray());continue}let te=oe,Me=z,be=m(I+G*.49,0,-.005),V=0,J=t()*.12;for(let H of[.37,.72,1]){let ee=wt(I,B,H)+H*(1-H)*J,ve=Z*H*H-.044*le(H*De),Ie=G*(1-H*H),Pe=m(ee,U*H,ve),Oe=m(ee+Ie,U*H,ve),D=m(ee+Ie*.46,U*H,ve-.006*(1-H)),$=q.clone().multiplyScalar(.63+.58*H).toArray(),C=$.map(ge=>ge*.61);o(te,be,Pe,$,[0,V],[.5,V],[0,H]),o(be,D,Pe,$,[.5,V],[.5,H],[0,H]),o(be,Me,D,C,[.5,V],[1,V],[.5,H]),o(Me,Oe,D,C,[1,V],[1,H],[.5,H]),V=H,te=Pe,Me=Oe,be=D}}}}let c=new ct;return c.setAttribute("position",new Ye(n,3)),c.setAttribute("color",new Ye(s,3)),i&&c.setAttribute("uv",new Ye(r,2)),c.computeVertexNormals(),c}var Id=new En({side:yt,vertexColors:!0}),wx=Cd(!1,45);function os(i,e){let t=zt(i),n=[];for(let[s,r,o,a,c,l]of e){let h=a*.065*le(l);t.cylinder(7491888,s+h/2,r+a/2,o,a*.024,a,a*.024,0,0,-h/a),t.cylinder(7431457,s+h,r+a-.11*c,o,.137*c,.41*c,.137*c),n.push([16777215,s+h,r+a,o,c,c,c,l])}return t.finish(),Rs(i,wx,Id,n)}function Pd(i,e){let{rod:t,mat:n}=e,s=i.roots.orchard.root,r=It(701),o=_n.ground,a=zt(s),c=[],l=[],h=[],u=[];for(let D=0;D<24;D++){let $=D*2.39996,C=.22+D*.023,ge=.97-D*.028,re=(w,X,Q)=>[w*ke($)-X*le($),Q,w*le($)+X*ke($)],Ae=re(.04,0,0),L=re(.48*C,-.073,ge*.74),W=re(.48*C,.073,ge*.74),j=re(.48*C,0,ge*.8),E=re(C,0,ge*.88);h.push(...Ae,...L,...j,...Ae,...j,...W,...L,...E,...j,...j,...E,...W);for(let w of[.22,.81,.98,.22,.98,.6,.81,1.15,.98,.98,1.15,.6])u.push(w,w,w)}let f=new ct;f.setAttribute("position",new Ye(h,3)),f.setAttribute("color",new Ye(u,3)),f.computeVertexNormals();let d=i.props.terrain;function g(D,$,C){let ge=d[D];return ge.wrapS=ge.wrapT=bn,ge.repeat.set($,C),ge.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy()),D!=="trunk-n"&&(ge.colorSpace=gt),ge}let x=g("soil",1,46),m=g("meadow",48,82);for(let[D,$,C,ge,re,Ae]of[[m,192,330,-67,-.005,11592831],[x,2.45,135,0,0,13940368]]){let L=at(s,new Ct($,C),new En({map:D,color:Ae}),ge,o+re,0);L.rotation.x=-De/2,L.receiveShadow=!0}for(let D=0;D<850;D++){let $=r()*5-2.5,C=r()*30-12;a.ball(D%4?9528116:15716e3,$,o+.005,C,.01+r()*.03,.005,.02+r()*.07,r()*De)}for(let D=-8;D<=8;D++)for(let $=-5;$<=5;$++){if(!$&&(!D||D===2||D===3))continue;let C=$*5.15-1.21+(r()-.5)*.32,ge=D*5-.72+(r()-.5)*.36;if($>0&&Math.abs(ge-Ir)<3.7||$>0&&$<3&&D===2)continue;let re=3.55+r()*3;c.push([C,o,ge,re,1.1+r()*.54,r()*De*2]);for(let Ae=0;Ae<7;Ae++){let L=.45+r()*.58,W=C+r()*2-1,j=ge+r()*4-2;Math.abs(W)<1.05+L*.78&&j>-.7&&j<10.2||l.push([[4808487,6846757,2704412,4612909][Ae%4],W,o,j,L,L*.8,L,W*7])}}for(let D=0;D<460;D++){let $=(D%2?1:-1)*(1.23+r()*1.3),C=r()*24-10;$>0&&C>Ir-2.1&&C<8.8||a.ball(D%5?5466660:9350188,$,o+.08,C,.078,.15+r()*.32,.088,r()*6,r()*.87,r()*1.25)}for(let D=0;D<8;D++){let $=-13-D*6;a.block(12239196,$,o,42,5.9,.01,58);for(let C=0;C<5;C++)a.block(5533737,$-2+C,o+.12,42,.72,.24,58)}for(let D of[-1,1]){for(let[$,C]of D<0?[[0,48]]:[[-12,24],[17,14]])a.block(8938038,1.97*D,.02,$,.065,.075,C),a.block(10844486,1.97*D,.4,$,.065,.072,C);for(let $=-10;$<=10;$++)(D<0||$<=0||$>=5)&&a.block(8411958,1.97*D,.1,$*2,.094,1.02,.094)}for(let D=0;D<5;D++)for(let $ of[-1,1])a.block(6371613,$*1.86,1.24,11.2+D*1.25,.12,3.3,.12);for(let D of[-1,1])a.block(8869673,D*1.1,3.03,13.5,2.4,.15,6,0,0,-.32*D);for(let D=0;D<40;D++)a.block(9527597,0,2.64,10.5+D*.15,4.16,.08,.047);a.finish(),Rs(s,f,Id,l);let p=os(s,c),v=new kn([xe(-1.21,o,-.72),xe(-.89,.23,-.655),xe(-.39,.85,-.59),xe(-.028,1.34,-.49),xe(.035,1.766,-.438)]),y=new ji(v,210,.08,32,!1),_=y.attributes.position,I=[];for(let D=0;D<_.count;D++){let $=Math.floor(D/33)/210,C=D%33*2*De/32,ge=$*37+le($*14)*.22+.12*le(C*3+$*67)+.03*le(C*5),re=Math.pow(.5+.5*ke(ge*De*2),3),Ae=.8+.13*r()+.07*le(C*4+ge),L=xe().fromBufferAttribute(y.attributes.normal,D),W=xe().fromBufferAttribute(_,D).addScaledVector(L,.009*re+.004*Ae);_.setXYZ(D,W.x,W.y,W.z),I.push(...new Ve(16772310).multiplyScalar(Ae*(.9+.23*re)).toArray())}y.setAttribute("color",new Ye(I,3)),y.computeVertexNormals();let T=y.attributes.uv;for(let D=0;D<T.count;D++)T.setXY(D,T.getY(D),T.getX(D));let S=at(s,y,new pt({vertexColors:!0,roughness:.9,map:g("trunk",1,2.45),normalMap:g("trunk-n",1,2.45),normalScale:new Ee(.7,.7)}));S.receiveShadow=!0;let A=new pt({side:yt,vertexColors:!0,roughness:.57});A.defines={USE_UV:""},A.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(vUv.y>.0){
        float vein=vUv.x+.004*sin(27.*vUv.y);
        float strength=1.-smoothstep(.008,.05,fwidth(vein));
        float fibres=.06*sin(vein*145.)+.05*sin(vein*227.+vUv.y*3.);
        float rib=1.-smoothstep(.0,.047,abs(vein-.5));
        diffuseColor.rgb*=1.+strength*(fibres+.42*rib);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,.83,.62),smoothstep(.79,1.,vUv.y));
      }`)};let b=at(s,Cd(!0,6),A,.032,1.768,-.447);b.receiveShadow=!0,b.castShadow=!0;let M=Rd(i,s,e,v);i.tree={...M,curve:v};let P=[],F=[],U=i.carrier.nuts.slice();for(let D=3;D<9;D++){let $=tt(i.carrier.tray);i.makeFruit($).position.y=-.066,U.push($)}let B=i.carrier;i.crop=U;let{tray:Z,fruitGroup:G,tyre:q,pad:k}=B;k.configure(Qa);let oe=tt(s);oe.add(Z,G);let z=e.shadow(s,.32,o+.009);z.scale.set(1.28,1.66,1);let te=e.shadow(s,.105,o+.01);te.scale.set(.57,1.4,1);let Me=_n.cart,be=_n.x,V=U.map(()=>{let D=e.shadow(Z,.104,Ps+.0013);return D.scale.y=1.28,D}),J=(D,$)=>hi(D.surface.geometry,$)*D.size,H=Qa.map(D=>new ot().setFromEuler(new Nt(...D.slice(2),"ZXY"))),ee=[],ve=[],Ie=[];function Pe(D,$){U.forEach((C,ge)=>{if(C.visible=!1,V[ge].visible=Number.isFinite(Ie[ge]),!V[ge].visible)return;let re=D-Ie[ge],Ae=F[ge],L=ee[ge],[W,,j]=P[ge],[E,w,X,Q,me]=Qa[ge],he=0,ne=sd(re,Ae,L),pe=ue(re,0,.55),_e=Math.max(0,re-Math.sqrt(2*(Ae-L)/Yt)),Re=.13*le(_e*29)*Math.exp(-9*_e)*(1-ue(_e,.22,.47)),ae=Math.min(1,Math.max(0,re)/Math.sqrt(2*(Ae-L)/Yt));C.position.set(wt(W+he,E,ae),ne.y,wt(j,w,ae)),C.quaternion.copy(ve[ge].release).slerp(H[ge],pe),C.rotateX(Re),C.rotateZ(Re*ke(ge*2)),ne.contact&&(C.position.y+=J(ve[ge],C.quaternion)+Ps-Is-L),vd(C,ge,D-Ds-$l,be,o,i.tail.position,B.pack,3+i.lot.extra),k.press(ge,C.position.y-L);let ye=V[ge];ye.position.x=C.position.x+.024,ye.position.z=C.position.z+.012,ye.material.opacity=1-ue(C.position.y,L,.154)})}let Oe=at(s,new Ct(160,160),new Bt({uniforms:{tile:{value:d.close},blend:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform sampler2D tile; uniform float blend;
     void main(){vec3 c=pow(texture2D(tile,v).rgb*vec3(1.12,1.03,.895),vec3(2.17))*1.42;
       float border=1.-smoothstep(.445,.498,max(abs(v.x-.5),abs(v.y-.5)));
       gl_FragColor=vec4(c+vec3(.012,.024,.023),blend*border);
       #include <colorspace_fragment>
     }`}),0,12,0);Oe.rotation.x=-De/2,Oe.renderOrder=40,i.orchard=D=>{let $=i.weather.clock.value,C=D===0&&!i.cutting,ge=D<0&&!i.cutting,re=i.lot??=e0(1)[0],Ae=ad(re.extra);Ie=[];let L=ih(re,Ae);for(let{time:Ke,id:je,fruit:et}of L){Ie[je]=Ke;let At=M.members[et];F[je]=At.center.y+M.displacement(re,L,Ke)[At.family],ve[je]!==M.members[et]&&(ve[je]=M.members[et],P[je]=nh(et),ee[je]=Ps-Is+J(ve[je],H[je]))}(C||ge)&&(D=Math.min(D,-re.offset));let W=D-Ds,j=cd((W-2.61)*Cs/(6.5-2.61)),E=j/Me,w=.0037*le(De*E)*le(145*E);oe.position.set(0,0,j),z.position.z=j,te.position.z=j+.02,oe.add(G,Z),B.trough.scale.set(re.extra?1.28:1,1,re.extra?1.55:1),k.resize(re.extra>0),Z.position.set(0,0,0);let X=Ie.reduce((Ke,je)=>{let et=D-je-.5;return Ke+(et>0?.011*le(30*et)*Math.exp(-10*et):0)},0);Z.rotation.z=X+w,q.rotation.set(j/.127,De/2,0,"XYZ"),i.parkTruck(s,be,o+Cn,Me-.72),G.position.set(0,0,0),Pe(D,$),k.update();let Q=W-$l-To,me=So(re),he=(Q-me)/zl,ne=ue(he,.17,1.1);i.packIce(Q>=0?B.pack.sample(Q,3+re.extra):null),i.packLid(he),i.scoop(Q,me),B.chill(Q);for(let Ke of M.members)Ke.surface.material.uniforms.chill.value=0;for(let{id:Ke,fruit:je}of L)M.members[je].surface.material.uniforms.chill.value=ue(Q-Rr(Ke,3+re.extra)*Hn,.49,1.75);let pe=Math.max(0,D-ja);b.rotation.x=.016*le($*2)+.006*le($*5)+.042*le(pe*16)*Math.exp(-3*pe),b.rotation.y=.024*le($*.71),p.position.x=.013*le($*1.5);let{endpoints:_e,events:Re}=M.update(re,Ae,U,D,$);i.loadManifest=Re.map(({id:Ke,fruit:je})=>({id:Ke,member:M.members[je]})),i.loadReady=W>=Ja(re)-.01;let ae=i.pruner;s.add(ae);let ye=D+re.offset,Ce=ue(ye,0,re.offset+Ls+.02),Be=re.start%2?-1:1,Le=Re.find(Ke=>Ke.fruit===0),Xe=Le?D-Le.time:0,He=Le?ue(Xe,-1.37,-.5)-ue(Xe,.24,1.19):0,$e=wt(-.44-.16*le(De*Ce)+Be*.13*ke(De*Ce),-1.24,He);!ge&&!C&&D<Ls+.77?ed(ae,M.members,Re,D):ae.visible=!1;let O=i.cam;i.aperture=D>Ls+.3?.006:.008;let we=Math.max(1,.535/O.aspect),ce=C?i.focus:ge?0:1,fe=(1.92-.24*ce)*Math.max(1,.45/O.aspect),Ne=.038*le($*.53)*(ge?ue(D,-.42,0):1),Ue=.018*ke($*.71),We=th.clone().add(xe(.035,-.056+.019*ce,-.036));if(O.position.copy(We).addScaledVector(xe(.70628687,-.258,.65902569).normalize(),fe).add(xe(Ne,Ue,0)),Oe.visible=ge&&D<-1.35,i.scene.fog.density=ge?.018-.0165*ue(-D,.85,1.9):.018,ge){let Ke=1-ue(D,-2.72,0),je=ue(Ke,.48,.99);O.position.add(xe(0,190.5*Ke**5,2.16*Ke+4.5*Ke*Ke)),O.position.x=wt(O.position.x,We.x,je),O.position.z=wt(O.position.z,We.z+1e-5,je),We.add(xe(0,-.26*Ke,0)),Oe.material.uniforms.blend.value=ue(O.position.y,63,151)}else if(!C){let Ke=ue(ye,0,.89),je=_e[Ae[0].id].clone();for(let ht=1;ht<Ae.length;ht++){let $t=Ae[ht];je.lerp(_e[$t.id],ue(D,$t.time-1.33,$t.time-.49))}let et=.923*we;je.y-=.042,We.lerp(je,Ke);let At=xe(et*le($e),-.309+.065*He+.026*le($*1.17),et*ke($e)).add(je);if(O.position.lerp(At,Ke),O.position.z+=.166*le(De*Ke),D>Ls){let ht=D-Ls,$t=ue(ht,0,.49),Zn=ue(ht,.318,.67),hn=U[Ae.at(-1).id].position.clone(),Kn=xe(0,.062,0),yn=hn.clone().lerp(Kn,Zn);We.lerp(yn,ue(ht,0,.15));let mi=xe(-.23,.994,1.08*we),Jn=xe(.18,1.179+(re.extra?.31:0),(1.046+(re.extra?.23:0))*we);O.position.lerp(mi,$t).lerp(Jn,Zn);let Pn=ue(ht,.91,2.19),Qt=le(De*E),en=ue(W,6.19,9.27),ri=ue(W,8.45,9.34),Os=i.tail.getWorldPosition(xe()).add(xe(0,.055+.105*ne+.046*ue(Q,-.55,.45)*(1-ne),0)),Ln=U.slice(0,3+re.extra).map(Se=>Se.position.clone().add(xe(0,0,j)).lerp(Os,ri));if(Q>0&&re.extra){let Se=Math.floor(Q/Hn)+1;if(Se<=re.extra/3){let Fe=ue(Q%Hn,0,.58)*(1-ue(Q%Hn,1.04,2.14));Ln.length=0;for(let Je=0;Je<U.length;Je++)Rr(Je,3+re.extra)===Se&&Ln.push(Os.clone().lerp(U[Je].position.clone().add(xe(0,0,j)),Fe))}}let R=O.position.clone(),Y=-.39*Qt+.665*en+.026*le($*.85)-.38*en*(1-ne),se=.44+.22*Qt+.12*le(De*en)+.669*en-.359*ne,ie=ue(he,-.32,.11)*(1-ue(he,.52,1.14));if(ie){let Se=i.truck.localToWorld(xe(i.tail.position.x*.48,.167,(i.tail.position.z-.49)*.5));Se.lerp(B.lid.getWorldPosition(xe()),.35);for(let Fe of Ln)Fe.lerp(Se,ie)}let K=Ao(i,Ln,Y,se-.17*ie,.454+.061*Qt+.32*en+.05*ne+.44*ie),de=O.position.clone();O.position.copy(R).lerp(de,Pn),We.lerp(K,Pn),i.loadYaw=Y;let Te=Math.max(0,ht-.5);O.position.y+=.005*le(Te*53)*Math.exp(-14*Te)}}O.lookAt(We),i.distance=O.position.distanceTo(We),ge&&(i.aperture*=ue(D,-2.2,-.2))}}function Tx(i){let e=document.createElement("canvas");e.width=512,e.height=1024;let t=e.getContext("2d"),n=It(145+i),s=["#467983","#649495","#788d9a","#508086"][i],r=t.createLinearGradient(0,0,115,1024);r.addColorStop(0,"#aacdd0"),r.addColorStop(.31,s),r.addColorStop(.79,"#385762"),r.addColorStop(1,"#c79f79"),t.fillStyle=r,t.fillRect(0,0,512,1024);for(let a=0;a<12;a++)t.fillStyle="rgba(24,49,55,.18)",t.fillRect(n()*512,280+n()*520,n()*87+28,755);for(let a=0;a<16;a++){let c=a*64;for(let l=0;l<8;l++){let h=l*64,u=n();t.fillStyle=u<.13?"rgba(255,216,153,.55)":u<.42?"rgba(33,60,66,.29)":"rgba(225,254,252,.09)",t.fillRect(h,c,64,64),n()<.38&&(t.fillStyle="rgba(244,237,217,.35)",t.fillRect(h,c,64,n()*31+9)),t.fillStyle="rgba(23,48,50,.8)",t.fillRect(h,c,4,64),t.fillStyle="rgba(223,255,247,.42)",t.fillRect(h+4,c,2,64)}t.fillStyle="#274955",t.fillRect(0,c,512,6),t.fillStyle="rgba(249,242,214,.71)",t.fillRect(0,c+59,512,5),i!==2&&(t.fillStyle="rgba(33,83,96,.57)",t.fillRect(0,c+40,512,19),t.fillStyle="#cae0d7",t.fillRect(0,c+39,512,2))}let o=new wn(e);return o.colorSpace=gt,o.anisotropy=4,new Dt({map:o})}function Ld(i,e){let t=tt(i),n=zt(t),s=Tt(16775397,.31,.11),r=Tt(e?1455945:2380629,.24,.19),o=Tt(3168358,.165,.29);function a(h,u,f){let d=[],g=[];for(let[m,p,v,y]of[h,u])for(let _=0;_<32;_++){let I=_*De/16,T=ke(I);d.push(p*le(I)*(1+.28*T),m,T>0?y*T:v*T)}for(let m=0;m<32;m++){let p=(m+1)%32;g.push(m,p,m+32,m+32,p,p+32)}let x=new ct;x.setAttribute("position",new Ye(d,3)),x.setIndex(g),x.computeVertexNormals(),at(t,x,f)}let c=[[-.31,1.16,4.43,4.3],[.21,1.36,5.17,4.65],[.28,1.387,5.28,4.69],[.89,1.49,5.72,4.78],[.96,1.502,5.8,4.8],[1.02,1.48,5.72,4.75],[1.08,0,0,0]];c.slice(1).forEach((h,u)=>a(c[u],h,[r,s,s,r,s,s][u]));let l=[[1.025,1.27,3.39,3.13],[1.35,1.237,2.87,2.87],[2.09,1.053,1.49,2.18],[2.18,1.16,1.63,2.34],[2.24,0,0,0]];l.slice(1).forEach((h,u)=>a(l[u],h,u===1?o:s));for(let h of[-1,1]){for(let u of[-.88,.83])n.block(15525847,h*(1.08+.14*u),1.717,u,.11,.78,.101,0,.24,h*.28);for(let u=-2;u<=2;u++)n.cylinder(13819863,h*1.39,1.26,u*.89,.022,.466,.022);n.block(16247501,h*1.39,1.49,0,.046,.038,3.68);for(let u=-1;u<=1;u++)n.ball(1451826,h*(1.436+u*.053),.63,u*.61,.069,.097,.157)}return n.cylinder(16248537,0,2.55,.46,.066,.78,.11),n.cylinder(15133409,0,2.96,.46,.319,.19,.319),n.cylinder(5269608,0,3.25,1.18,.012,2.15,.036),n.shine(16768941,0,4.33,1.18,.064,.09,.064),n.finish(),t}function Dd(i,e){let t=It(473),n=[0,1,2,3].map(Tx),s=zt(i),r=tt(i),o=zt(r),a=n.map(()=>[]),c=[];for(let u=-12;u<=12;u++){let f=(u+20)%10;if(f===5||f===9)continue;let d=6.3+1.52*le(f*4.3),g=6.35+.97*ke(1.71*f),x=-37-3.3*ke(4.12*f),m=u*8.4,p=9.4+18*(.52+.46*ke(f*7));a[f%4].push([x,p/2-1,m,d,p,g]);let v=f%2?16773079:13358282;o.block(v,x,p-.9,m,d+.56,.2,g+.56),o.block(8819608,x,p-.41,m,d*.62,.78,g*.49);for(let y=1;y<16;y+=f%4===2?4:2)o.block(v,x,p*y/16-1,m,d+.43,.118,g+.43);for(let y of[-1,1])o.block(v,x+d*.5+.066,p*.5-1,m+y*(g*.5-.28),.13,p,.25);o.block(3164235,x,.12,m,d+.85,2.24,g+.86),o.block(v,x,1.26,m,d+1.24,.19,g+1.05);for(let y=-2;y<=2;y++)o.block(v,x+d/2+.51,.25,m+y*g*.222,.18,2.1,.18);f%2&&c.push([-29.88,-.62,m+1.77,3.8+.51*ke(f),.84,f])}for(let u=-7;u<8;u++){let f=4+t()**1.6*32;s.block(7508364,u*7.1,f*.5-.98,-86,6.3,f,6.47)}for(let[u,f]of a.entries()){let d=new pn(new dn,n[u],f.length);f.forEach(([g,x,m,p,v,y],_)=>d.setMatrixAt(_,new Qe().makeScale(p,v,y).setPosition(g,x,m))),r.add(d)}o.finish(),os(r,c),s.block(11244141,-29,-.83,-12,.77,.45,153);for(let u=-18;u<=12;u++)s.cylinder(7886143,-28.14,-.44,4*u,.113,1.37,.14),s.cylinder(16772052,-28.14,.31,4*u,.129,.14,.129);s.finish();let l=at(i,new Ct(89,195),new Bt({uniforms:{clock:e,shift:{value:0}},vertexShader:"varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; uniform float clock,shift;
   void main(){
     vec2 v=p+vec2(0.,shift);
     float ripple=sin(v.x*9.+v.y*1.48+clock*1.66)+.5*sin(17.*v.x-3.1*v.y-clock*1.24);
     vec3 water=mix(vec3(.018,.22,.24),vec3(.074,.47,.45),.48+.22*ripple+.13*sin(v.y*.51+ripple));
     gl_FragColor=vec4(water+vec3(.97,.77,.48)*smoothstep(1.25,1.51,ripple),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),-56,-1.004,-19);l.rotation.x=-De*.5;let h=[Ld(i,0),Ld(i,1)];return u=>{let f=e.value;r.position.z=(u*.31+42)%84-42,l.material.uniforms.shift.value=u,h.forEach((d,g)=>{d.position.set(-18.1-g*5.8,-1.004+.047*le(f*1.37+g),(u*.63+32*g+35)%64-46),d.rotation.set(.018*ke(1.83*f+g),g?De-.19:.16,.022*le(f*1.47))})}}var Ro=new N;function Wn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ro.copy(e),Ro[n]=0,Ro.normalize();let l=.5*o/(o+a),h=1-Ro.angleTo(i)/c;return Math.sign(Ro[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Pr=class extends dn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,c=new N,l=new N(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new N,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Wn(g,c,"z","y",r,n),f[p+1]=1-Wn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Wn(g,c,"z","y",r,n),f[p+1]=1-Wn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-Wn(g,c,"x","z",r,e),f[p+1]=Wn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Wn(g,c,"x","z",r,e),f[p+1]=1-Wn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Wn(g,c,"x","y",r,e),f[p+1]=1-Wn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=Wn(g,c,"x","y",r,e),f[p+1]=1-Wn(g,c,"y","x",r,t);break}}};var Lr=.266,Ax={width:1.475,rear:.865,nose:-2.53,height:1.745,wheelbase:1.9};function n0(i,e,t,n,s,r,o=0,a="#163c32",c=null){let l=document.createElement("canvas");l.width=768,l.height=144;let h=l.getContext("2d");c&&(h.fillStyle=c,h.fillRect(0,0,768,144)),h.font=e==="Source Coco"?"italic 135px Georgia":"bold italic 120px Arial",h.textAlign="center",h.fillStyle=a,h.fillText(e,384,117,735);let u=new wn(l);u.colorSpace=gt,u.anisotropy=4;let f=at(i,new Ct(t,t*144/768),new pt({map:u,transparent:!0,depthWrite:!1,roughness:.56}),n,s,r);f.rotation.y=o}function Ud(i,e){let{metal:t,wood:n,steel:s}=e,r=tt(i),o=tt(r,0,-Cn,0),a=Tt(16118239,.32,.22),c=Tt(1524535,.36,.32),l=Tt(1515295,.69),h=Tt(2178630,.17,.44),u=Tt(10924719,.35,.82),f=Tt(12525844,.31),d=Tt(16746546,.31),g=Tt(16772546,.18,.25),x=new Map;function m(S,A,b=0,M=0,P=0,F=0,U=0,B=0){A.index&&(A=A.toNonIndexed()),A.applyMatrix4(new Qe().makeRotationFromEuler(new Nt(F,U,B))),A.translate(b,M,P),x.has(S)||x.set(S,[]),x.get(S).push(A)}function p(S,A,b,M,P,F,U,B=0,...Z){m(S,B?new Pr(P,F,U,1,B):new dn(P,F,U),A,b,M,...Z)}function v(S,A,b,M){let P=xe(...b).sub(xe(...A)),F=xe(...A).addScaledVector(P,.5),U=new Xt(M,M,P.length(),10);U.applyQuaternion(new ot().setFromUnitVectors(xe(0,1,0),P.normalize())),m(S,U,F.x,F.y,F.z)}let y=Cn+li;p(c,0,y-.069,-.111,1.412,.054,1.888,.008),p(n,0,y-.021,-.111,.746,.042,1.886,.004);for(let S of[-1,1]){p(n,S*.572,y-.021,-.111,.216,.042,1.886,.004),p(t,S*.4185,y-.022,-.111,.086,.04,1.886,.004);for(let A=0;A<11;A++)p(l,S*.4185,y-.0014,-.94+A*.166,.022,.001,.068);p(c,S*.425,.443,-.822,.105,.211,2.975,.012),p(a,S*.708,y+.117,-.111,.05,.306,1.887,.008);for(let A of[y+.003,y+.209,y+.269])p(a,S*.729,A,-.111,.017,.026,1.88,.005);p(c,S*.708,y+.278,-.111,.059,.022,1.895,.005);for(let A of[-.965,-.46,.17,.733])p(u,S*.728,.585,A,.016,.064,.082,.003),v(s,[S*.735,.614,A-.054],[S*.735,.614,A+.054],.011),v(t,[S*.733,.862,A],[S*.743,.903,A],.006);n0(o,"Source Coco",.68,S*.735,.774,-.122,S*De/2),v(l,[-.625,Lr,S===1?.228:-1.672],[.625,Lr,S===1?.228:-1.672],.052),p(l,S*.61,.264,.541,.208,.308,.016,.007),p(s,S*.61,.386,.564,.194,.044,.025)}p(a,0,.775,.849,1.455,.296,.032,.008),p(c,0,.93,.849,1.457,.021,.033,.005),p(a,0,.475,.78,1.426,.19,.107,.014),p(u,0,.634,.852,1.391,.017,.02);for(let S of[-1,1]){p(l,S*.511,.471,.838,.329,.119,.019,.009);for(let A=-1;A<=1;A++)p([g,f,d][A+1],S*(.511+.101*A),.471,.85,.093,.091,.019,.009);p(s,S*.572,.88,.872,.161,.032,.019,.004);for(let A of[.19,.56])v(u,[S*A-.045,.61,.844],[S*A+.045,.61,.844],.014)}n0(o,"H ACTY",.325,.416,.746,.866),p(Tt(16762181),0,.461,.847,.31,.143,.016,.008),n0(o,"SC \u2022 064",.261,0,.463,.857),p(a,0,.97,-1.808,1.454,.325,1.411,.049),p(a,0,.611,-2.268,1.463,.434,.483,.041),p(a,0,.612,-1.233,1.45,.427,.24,.026),p(a,0,.369,-2.28,1.474,.117,.5,.03),p(l,0,.542,-2.511,.709,.241,.016,.01);for(let S=0;S<3;S++)p(a,0,.459+.079*S,-2.521,.722,.015,.012);for(let S of[-.173,0,.173])p(u,S,.541,-2.521,.009,.23,.014);p(a,0,.765,-2.502,.835,.148,.025,.019),p(s,0,.816,-2.514,.107,.096,.015,.012),n0(o,"H",.372,0,.816,-2.524,De),p(c,0,1.684,-1.722,1.475,.122,1.225,.058),p(h,0,1.355,-2.404,1.343,.631,.029,.014,.34),p(a,0,1.356,-1.14,1.416,.597,.057,.027),p(l,0,1.367,-1.108,1.159,.476,.026,.013),p(h,0,1.367,-1.092,1.108,.433,.014,.007);for(let S of[1.107,1.685])v(a,[-.67,S,-1.06],[.67,S,-1.06],.021);for(let S of[-1,1]){let A=new bs;A.moveTo(-.579,.385),A.lineTo(-.579,.847),A.lineTo(.579,.847),A.lineTo(.579,.385);for(let b=0;b<=24;b++){let M=.319+b*(De-.638)/24;A.lineTo(.371*ke(M),.264+.371*le(M))}A.closePath(),m(a,new Sr(A,{depth:.021,bevelEnabled:!1}),S*.71-.0105,0,-1.672,0,De/2);for(let b=0;b<12;b++){let M=P=>[S*.721,.264+.387*le(.319+P*(De-.638)/12),-1.672-.387*ke(.319+P*(De-.638)/12)];v(a,M(b),M(b+1),.014)}p(l,S*.547,.846,-2.504,.33,.199,.021,.01),p(g,S*.514,.848,-2.518,.242,.165,.024,.012),p(d,S*.674,.848,-2.519,.061,.165,.022,.01),p(l,S*.693,1.38,-1.731,.031,.562,1.095,.015),p(h,S*.711,1.381,-1.736,.012,.506,1.032,.006),p(a,S*.691,1.371,-1.181,.072,.581,.123,.023),p(a,S*.683,1.35,-2.39,.083,.63,.117,.03,.34),p(a,S*.67,1.379,-1.06,.041,.611,.041,.016),p(a,S*.223,1.398,-1.06,.029,.563,.029,.011),p(l,S*.727,1.003,-1.254,.026,.141,.056,.013),p(l,S*.73,.998,-1.166,.007,.364,.009),p(c,S*.728,.915,-1.731,.008,.022,1.118),v(l,[S*.707,1.114,-2.231],[S*.817,1.227,-2.227],.016),p(l,S*.821,1.297,-2.225,.135,.176,.079,.032),p(u,S*.821,1.297,-2.181,.115,.159,.011,.005),v(l,[S*.31-.238,1.098,-2.516],[S*.31+.219,1.125,-2.505],.009)}for(let[S,A]of x){let b=at(o,Eo(A),S);b.castShadow=b.receiveShadow=!0,A.forEach(M=>M.dispose())}let _=e.shadow(i,1.14,-Cn+.006);_.scale.set(1.02,2.49,1),_.position.z=-.826;let I=[],T=Tt(1645855,.9);for(let S of[-1,1])for(let A of[.228,.228-Ax.wheelbase]){let b=tt(o,S*.632,Lr,A),M=tt(b),P=e.shadow(i,.263,-Cn+.009);P.scale.set(.49,1.32,1),P.position.set(S*.632,-Cn+.009,A);let F=(U,B,Z,G,q=0,k=0)=>{at(M,new Xt(U,U,B,32),G,Z*S,q,k).rotation.z=De/2};F(Lr,.144,0,T),F(.164,.019,.075,u),F(.072,.024,.092,s);for(let U=0;U<10;U++)F(.018,.006,.085,l,.121*le(U*De/5),.121*ke(U*De/5));I.push({swivel:b,hub:M,front:A<0})}return I}function sh(i,e,t,n){let s=tt(i,e,-.89,t),r=zt(s);r.block(n,0,.35,0,1.67,.48,3.9),r.block(2441286,0,.81,-.21,1.48,.55,2.25),r.block(n,0,1.1,-.21,1.51,.084,2.26);for(let o of[-1,1]){r.shine(16740953,o*.57,.42,1.96,.42,.12,.036),r.shine(16772012,o*.57,.42,-1.96,.42,.12,.036);for(let a of[-1,1])r.cylinder(1384227,o*.769,.275,a*1.16,.27,.19,.27,0,0,De/2)}return r.finish(),s}function Nd(i,e){let{box:t,metal:n,wood:s,rod:r,steel:o}=e,{cold:a,fruitGroup:c,chill:l,pack:h}=i.carrier,u=i.roots.drive.root,f=i.truck=tt(u),d=i.roots.orchard.root,g=tt(u,44,_n.ground+.9,Ir);g.rotation.y=-De/2;let x=tt(g),m=zt(d),p=[],v=[],y=[],_=new Ve(10056010),I=new Ve(6052177);for(let L=0;L<=138;L++){let W=Kl(L*.235),j=ue(L,37,122);for(let E of[-1,1]){let w=E*(1.61+1.6*j);p.push(W.x+w*ke(W.yaw),_n.ground+.0015,W.z-w*le(W.yaw)),v.push(..._.clone().lerp(I,ue(L,65,105)).multiplyScalar(1+.019*le(L*57+E)).toArray()),L>24&&m.block(L<89?13084795:16309669,W.x+w*ke(W.yaw),_n.ground+.003,W.z-w*le(W.yaw),.074,.01,.43,W.yaw)}}for(let L=0;L<276;L+=2)y.push(L,L+1,L+2,L+1,L+3,L+2);let T=new ct;T.setAttribute("position",new Ye(p,3)),T.setAttribute("color",new Ye(v,3));let S=[];for(let L=0;L<p.length;L+=3)S.push(p[L]/2.45+.5,-p[L+2]/2.94+.5);T.setAttribute("uv",new Ye(S,2));let A=i.props.terrain.soil.clone();A.repeat.set(1,1),A.needsUpdate=!0,T.setIndex(y),T.computeVertexNormals(),at(d,T,new En({map:A,color:new Ve(2,2,2),vertexColors:!0,side:yt})).receiveShadow=!0;for(let L of[-1,1])for(let W=0;W<11;W++){let j=6.2+W*2.18,E=Ir+L*3.61;m.block(8741441,j,.14,E,.11,1.06,.11);for(let w of[.05,.45])m.block(10648916,j+1.09,w,E,2.19,.092,.06)}m.finish();let b=It(8113),M=zt(x),P=[],F=66;M.block(5132620,0,-.975,-54,22,.15,150);for(let L=-2;L<23;L++){let W=-L*6;M.block(16772285,1.82,-.895,W,.093,.011,3.3),M.block(16304262,-1.8,-.891,W,.095,.016,6.04);for(let j of[-1,1]){let E=(L+11)%11,w=6+21*(.5+.5*le(E*641.1+j*3)),X=[11761749,16177324,12234160,12175810,13214320][(E+1+j)%5];if(M.block(13874832,j*(j<0?10.7:7.3),-.84,W,4.2,.29,5.998),j<0){M.block(5662567,-8.57,-.56,W,.32,.35,5.999),M.block(12306106,-8.57,-.034,W,.064,.091,5.999);for(let Q=-2;Q<2;Q++)M.block(6647651,-8.57,-.26,W+Q*1.2,.042,.56,.059);E%2===0&&(M.cylinder(4281170,-9.43,1.44,W,.05,4.29,.05),M.shine(16772553,-9.43,3.61,W,.19,.32,.19)),E%3!==1&&P.push([-9.41,-.7,W,3.33+1.15*ke(E*3.71),1.12,E]);continue}M.block(X,j*12,w/2-.71,W,6.2,w,5.98),M.block(3367011,j*8.84,w/2-.7,W,.18,w*.89,5.18);for(let Q=1;Q<w/2;Q++){for(let me of[-1,0,1])M.block(1786955,j*8.71,2*Q-.008,W+1.76*me,.086,1.37,1.63),M.block(7574680,j*8.64,2*Q-.14,W+1.76*me,.06,1.02,.68);M.block(3494229,j*8.29,2*Q-.282,W,.057,.67,5.64),M.block(15456442,j*8.29,2*Q+.066,W,.061,.044,5.77),M.block(15586478,j*8.77,2*Q-.7,W,.87,.18,5.96),M.block(6371618,j*8.85,2*Q-.96,W,.43,.08,5.4)}M.block(14066792,j*8.39,2.1,W,1.3,.17,5.99),M.block(7813666,j*8.66,.65,W+.37,.81,2.76,.28);for(let Q=-2;Q<=2;Q++)M.block(1588547,j*8.51,1,W+Q*1.05,.06,2.28,.97),M.block(15387555,j*8.46,1,W+.52+Q*1.05,.09,2.31,.078),Q%2===0&&M.shine(16767647,j*8.419,1.79,W+Q*1.05,.03,.026,.63);M.block(5599543,j*6.52,-.25,W,1.1,.92,5.8);for(let Q=0;Q<6;Q++)M.ball(4350779,j*6.62,.16,W+Q-2.5,.64,.45,.7);P.push([j*5.97,-.69,W,4.4+1.54*le(E*8+j),1.29,E+j]),E%2===0&&(M.cylinder(3355945,j*5.39,1.33,W+2,.052,4.15,.052),M.shine(16768416,j*5.39,3.55,W+2,.26,.41,.26))}}M.finish(),os(x,P);let U=tt(g),B=Dd(U,i.weather.clock),Z=[sh(g,2.7,-27,13158067),sh(g,3.5,-8,7680036),sh(g,3.65,-36,15647895)],G=Ud(f,e),q=-.03,k=i.tail=dd(i,e);i.parkTruck=(L,W,j,E)=>{i.configureCargo(i.lot),f.parent!==L&&L.add(f),f.position.set(W,j,E),f.rotation.set(0,0,0),a.parent!==k&&k.add(a),a.position.set(0,0,0)};let oe=[];i.unloadTruck=()=>{for(let{member:L,node:W,id:j}of oe)d.add(L.pivot),j<3?W.children[0].visible=!0:W.removeFromParent();oe=[],i.loadReady=!1};function z(){oe.length||(i.loadReady||i.orchard(Ja(i.lot??{extra:0})+Ds),f.updateWorldMatrix(!0,!0),k.add(c),c.position.set(0,0,0),oe=i.loadManifest.map(({id:L,member:W})=>{let j=L<3?i.crop[L]:tt(k);return j.position.copy(k.worldToLocal(W.pivot.getWorldPosition(xe()))),j.quaternion.copy(W.pivot.quaternion),L<3&&(j.visible=!0,j.children[0].visible=!1),j.add(W.pivot),W.pivot.position.set(0,0,0),W.pivot.quaternion.identity(),{id:L,node:j,member:W,rest:j.position.clone(),rotation:j.quaternion.clone()}}),i.rideCargo=oe)}function te(L=-1){z(),c.parent!==k&&k.add(c),c.position.set(0,0,0);let W=oe.length,j=h.sample(So(i.lot),W,L),E=h.sample(So(i.lot),W);i.packIce(j),i.packLid(L>=0?0:1,L>=0),l(2);for(let{node:w,id:X}of oe){let Q=bo(X,W);L>=0&&Q>=3?h.fruit(w,Q-3,j):h.fruit(w,Q,E),w.visible=!0}for(let{member:w}of oe){let X=w.surface.material.uniforms.nearFruit.value;for(let me of X)me.w=0;let Q=0;for(let me of oe)if(me.member!==w&&Q<X.length){let he=me.node.getWorldPosition(xe());X[Q++].set(he.x,he.y,he.z,.062*me.member.size)}}}let Me=()=>i.carrier.nuts.map(L=>L.getWorldPosition(xe()));function be(L,W=0){z();let j=Jl(L,W),E=L+W,w=i.weather.clock.value,X=ue(L,1.2,6.7),Q=ue(W,.24,ui),me=ue(W,3.7,ui);d.visible=j.x<109,u.visible=!0;let he=Math.max(0,j.x-44);x.position.z=-F*Math.floor(he/F),U.position.z=-he,B(he),Z.forEach((Xe,He)=>Xe.position.z=-he+(He===0?-59+E*12%75:-13-He*12+5*le(.51*E+He))),i.parkTruck(u,j.x,_n.ground+Cn,j.z),f.rotation.y=j.yaw;for(let{hub:Xe,swivel:He,front:$e}of G)Xe.rotation.x=-j.distance/Lr,He.rotation.y=$e?-.56*le(De*ue(j.distance,.26,8.1)):0;let ne=ue(L,.03,.88)*(1-me);te();let pe=ue(L,.24,2.37)-ue(L,4.02,6.79),_e=ue(W,2.62,ui),Re=j.yaw+wt(i.loadYaw??.665,1.073,X)+(.18+.69*le(De*ue(L,1.8,4.65)))*pe+X*(1-Q)*(.041*le(w*.77)+.047*le(E*.43))-3.35*ue(W,ui-3.4,ui+1.36),ae=wt(.75,.264,X)+.33*_e-.31*pe*(1-X);i.cam.fov=36+13*X*(1-_e)+(41-10*X)*pe,i.cam.updateProjectionMatrix();let Ce=[k.getWorldPosition(xe()).add(xe(0,.151,0))],Be=xe(-le(j.yaw),0,-ke(j.yaw));for(let Xe of Ce)Xe.addScaledVector(Be,(k.position.z+.87)*pe);let Le=ne*(.0026*le(E*17)+.0012*le(E*37));Ao(i,Ce,Re,ae,.824-.082*X+3.94*pe+.14*_e,Le),i.cam.rotateZ(ne*(.0077*le(E*2.57)+.031*pe+.015*le(.76*w))),i.aperture=wt(.006,.00135,X)+.00145*_e,i.scene.fog.density=wt(.018,.0071,X)+.0199*_e}i.drive=L=>be(L);let V=i.roots.arrival.root,J=zt(V);J.block(10652523,0,-.238,-1,24,.42,8.3);for(let L=-12;L<=12;L++)J.block(7693911,L,-.025,-1,.009,.012,8.3),L>=-5&&L<=3&&J.block(7693911,0,-.025,L,24,.012,.009);let H=Tt(2112573,.23,.49),ee=Tt(13802343,.27,.52),ve=Tt(15655118),Ie=[14793610,9549238,13005136,12361860,5718330],Pe=tt(V,0,0,-4.4);for(let L of[-1,1]){t(Pe,9,12,4,.019,ve,L*6.4,5.95,-1.81),t(Pe,1.94,3.94,.12,.012,H,L*.98,1.97,0),r(Pe,[.13*L,1,.151],[.13*L,2.05,.151],.02,ee);for(let W=0;W<6;W++)t(Pe,.028,3.85,.045,.004,ee,L*(.02+.38*W),1.91,.083);for(let W=0;W<3;W++){let j=L*(2.16+W*2.5);J.cylinder(10778441,j,2,-3.31,.278,4,.278),J.cylinder(16305801,j,.19,-3.31,.34,.4,.34);for(let E=0;E<16;E++){let w=2*De*E/16;J.cylinder(15581575,j+.282*ke(w),2,-3.31+.282*le(w),.021,4,.021)}J.shine(16768929,j+.43*L,1.8,-4.13,.089,1.3,.072)}for(let W=0;W<6;W++)J.block(4612198,L*4.89,4.9+W*1.63,-4.14,5.7,1.33,.112);for(let W=0;W<9;W++)J.block(15913638,L*(2.3+.74*W),7.62,-4.08,.069,7.3,.158);for(let[W,j]of[[1.48,-3.08],[3,-2.6],[4.1,-2.34]]){J.cylinder(12288336,W*L,.33,j,.311,.7,.311);for(let E=0;E<28;E++){let w=2.4*E;J.ball(E%3?3229479:6979635,W*L+.201*ke(w),.91+b()*.28,j+.201*le(w),.114,.37+b()*.36,.053,w,0,-.77*b())}}}t(Pe,5.6,.32,2.8,.033,ee,0,3.86,.77),t(Pe,4.1,9,2,.03,ve,0,8.34,-.89),J.shine(16765834,0,3.684,-2.56,5.24,.022,.073);for(let L=0;L<9;L++)J.shine(16771776,L*.59-2.36,3.674,-3.52,.12,.036,.12);for(let L=0;L<5;L++)J.block(16307614,0,4.65+L*.35,-4.17,3.7,.037,.18);J.block(6905680,0,-.045,6.3,68,.058,6.6);for(let L of[3.14,9.52])J.block(14402721,0,.012,L,62,.104,.18);for(let L=-7;L<=7;L++){let W=3.6*L,j=12.4+.56*ke(2.2*L);J.block(4609367,W,5.02,j,3.595,10.1,1.7);for(let E=0;E<4;E++)J.block(14862755,W,2.85*E+.11,j-.9,3.595,.22,1.14),J.block(11568480,W-1.63,2.85*E+1.47,j-.95,.19,2.82,.57),J.block(8558741,W,2.85*E+1.55,j-.89,3,2.56,.03),J.block(5464413,W,2.85*E+1.55,j-.94,.045,2.6,.06);J.block(11437665,W,.22,10.27,3.52,.5,1.18);for(let E=0;E<12;E++)J.ball(E%3?4940597:8623432,W+(E-5.5)*.29,.61+b()*.27,10.25+b()*.17,.4,.49,.45,0,0,b())}J.finish();for(let L of[-1,1])for(let[W,j,E]of[[1.48,-3.08,.52],[3,-2.6,.54],[4.1,-2.34,.58],[2.16,-3.31,.74]])e.shadow(V,E,-.028).position.set(W*L,-.028,j);os(V,[[-3.42,0,-2.61,4.37,1.1,1],[3.51,0,-2.64,5,1.1,2],[6.1,0,-2,6,1.5,1],[-7.2,0,-2.53,4.4,1.1,1],[-6.8,0,5.73,6.2,1.41,2],[2.38,0,2.7,4.3,1.21,2],[-12,0,9.9,6.4,1.44,1]]);let Oe=zt(Pe);for(let L of[-1,1]){for(let W=0;W<9;W++)Oe.block(12024904,L*(1.98+W*.087),1.87,.19,.041,3.72,.12);for(let W=0;W<5;W++)Oe.shine(16768674,L*(.4+.265*W),3.31-.13*W,.081,.045,.045,.01);Oe.shine(16638901,L*1.907,1.81,.197,.028,3.53,.023),Oe.block(12554581,L*.974,.148,.091,1.915,.211,.048),Oe.block(8940874,L*.973,3.01,.103,1.896,.065,.08),Oe.block(13149800,L*.972,3.65,.125,1.91,.072,.08)}Oe.finish();let D=Array.from({length:5},()=>tt(Pe));at(D[0],new Ji(1.96,.13,10,54,De),ve,0,1.79,.18);for(let L=0;L<11;L++)t(D[1],5.4,.053,.07,.004,o,0,4.19+.22*L,.29);for(let L=0;L<12;L++)t(D[2],.33,.33,.28,.004,Tt([11877668,16032582,3493957][L%3]),.39*(L-5.5),4.65+.41*le(L),.39).rotation.z=De/4;for(let L=0;L<4;L++)t(D[3],4.8-L*.79,.27,.24,.01,ee,0,4.23+L*.42,.44);for(let L=-9;L<10;L++)t(D[4],.061,6.08,.22,.005,ee,L*.23,7.03,.34);i.dressCurb=()=>{ve.color.set(Ie[i.zone]),H.color.set([3758165,4354435,8601385,4610902,1848369][i.zone]),D.forEach((L,W)=>L.visible=W===i.zone)};let $=.88,C=-.963,ge=q+Cn,re=()=>{k.rotation.z=0,k.position.y=0};i.arrival=L=>{let W=i.approachAt??xd,j=Jl(W,ui);V.position.set(j.x-$-.48,_n.ground-q,j.z-C),be(W,L)};let Ae=[0,1,2].map(()=>e.shadow(i.roots.unfold.root,.119,Rn+65e-5));i.setTable=(L,W=0,j=0)=>{z(),re(),i.parkTruck(V,$+.48,ge,C),f.rotation.y=-De/2,te(L-3.02),i.packLid(1-(L-.74)/1.67,!0),i.roots.unfold.root.add(c),c.position.y=W+j;for(let[Xe,He]of t0.entries()){let $e=i.carrier.nuts[He];$e.position.applyQuaternion(f.quaternion).add(k.position.clone().applyQuaternion(f.quaternion)).add(f.position),$e.quaternion.premultiply(f.quaternion);let O=Md($e,Xe,L-3.02,i.art.fruit),we=Ae[Xe];we.position.x=$e.position.x+.018,we.position.z=$e.position.z+.009,we.visible=O>0,we.position.y=Rn+65e-5+W,we.material.opacity=O*(1-.95*ue(j,0,.124))}let E=ue(L,3.06,6.47),w=ue(L,-In,-In+.78)*(1-ue(L,.89,2.89)),X=k.getWorldPosition(xe()).add(xe(0,.151,0)),Q=ue(L,-In+.42,-In+1.42),me=xe(1.82*(1-Q),.824+.605*ue(L,-In,-In+.52)-1.259*ue(L,-In+1.33,0)+.68*ue(L,.45,1.27),C*(1-Q)),he=Me().map(Xe=>Xe.lerp(X,1-ue(L,2,3.21)).lerp(me,w)),ne=1.073-De/2-3.35*ue(3.4,0,4.76),pe=ue(L,-In,-.99),_e=wt(ne,-1.02,pe)+.93*E,Re=Ao(i,he,_e,.594+.43*pe-.55*E+.115*le(E*De),.882+.52*w-.279*E),ae=ue(L,7.2,9.43),ye=xe(.008,Rn+.176,.055),Ce=Math.max(0,L-9.43);ye.x+=.004*le(.81*Ce),ye.y+=.002*le(1.13*Ce),ye.y+=W+j*.39;let Be=.21-.066*i.turn.lift,Le=(1.82+.109*i.turn.lift)*Math.max(1,.54/i.cam.aspect);i.cam.position.lerp(ye.clone().add(xe(0,le(Be)*Le,ke(Be)*Le)),ae),Re.lerp(ye,ae),i.cam.lookAt(Re),i.distance=i.cam.position.distanceTo(Re)},i.park=()=>{i.mode==="unfold"&&z(),re(),i.parkTruck(V,$+.48,ge,C),f.rotation.y=-De/2,i.packLid(1)}}var Dr=2*De/3;function Ex(){let i,e,t,n,s;function r(c=0){t=c,i=c===2?Dr:-c*Dr,s=e=0,n=null}r();function o(c){if(t===c)return;t=c;let l=-c*Dr-i,h=Math.atan2(le(l),ke(l));if(Math.abs(h)<1e-7&&!e)return r(c);let u=.64*(1-e),f=Math.abs(h)<1e-7?0:1.68*Math.sqrt(Math.abs(h)/Dr);n={start:i,arc:h,from:e,up:u,sweep:f,end:u+f+.61},s=0}function a(c){if(!n)return;s+=c;let{start:l,arc:h,from:u,up:f,sweep:d,end:g}=n;if(s>=g)return r(t);let x=d?ue(s,f,f+d):1;i=l+h*x,e=(f?u+(1-u)*ue(s,0,f):1)*(1-ue(s,f+d,g))}return{choose:o,advance:a,reset:r,get angle(){return i},get lift(){return e},get busy(){return!!n},get place(){return t}}}function Rx(i,{box:e,rod:t,tor:n,mat:s,steel:r}){let o=tt(i),a=zt(i),c=zt(o),l=2437422,h=11570007,u=s(1515294,.06,.55),f=s(13081175,.64,.34);a.block(2175278,0,1.76,-2.77,9.6,3.6,.1),a.block(3225143,0,-.035,-2.04,6,.025,2.2);for(let d=-10;d<=10;d++){let g=.425*d;a.block(4412752,g,1.44,-2.71,.412,2.82,.023),a.block(2503474,g,1.09,-2.68,.42,.011,.025),d%4===0&&a.shine(16768941,g+.201,1.4,-2.68,.016,2.8,.031)}for(let d of[-1,1]){for(let g=0;g<14;g++)a.block(g%3?8610375:9923398,d*(1.04+g*.058),1.51,-2.57,.037,3.02,.22);for(let g of[-1.49,-2.25]){let x=d*.541;c.block(l,x,1.085,g,.065,2.21,.065);for(let m=0;m<26;m++)c.cylinder(726549,x,.26+m*.069,g+.033,.009,.004,.009,0,De/2);c.block(h,x,2.11,g,.069,.025,.069)}c.block(l,d*.541,2.16,-1.87,.064,.07,.84),c.block(l,d*.541,.022,-1.78,.081,.085,1.28),c.block(l,d*.541,1.045,-1.406,.056,.032,.17);for(let g=0;g<2;g++){let x=d*(.69+g*.077);t(o,[x-.036,1.08,-1.39],[x+.036,1.08,-1.39],.222,u),t(o,[x-.038,1.08,-1.39],[x+.038,1.08,-1.39],.054,f);for(let m of[.16,.208])n(o,m,.004,f,x-d*.037,1.08,-1.39).rotation.y=De/2}for(let g of[.53,.85]){a.block(l,d*2.22,g,-1.91,2.21,.065,.41);for(let x=0;x<7;x++){let m=d*(1.34+x*.3);a.cylinder(12102816,m,g+.11,-1.91,.019,.34,.019,0,De/2);for(let p of[-1.78,-2.04])a.cylinder(1449242,m,g+.11,p,.095,.096,.095,0,De/2)}}for(let g of[1.32,3.17])a.block(l,d*g,.41,-1.91,.082,.86,.13)}c.block(l,0,2.16,-1.49,1.08,.061,.061),c.shine(16772546,0,2.12,-1.49,1.04,.01,.038),t(o,[-1.07,1.08,-1.39],[1.07,1.08,-1.39],.017,r);for(let d of[-1,1]){t(o,[d*.641,1.08,-1.39],[d*1.07,1.08,-1.39],.025,r);for(let g of[.17,.41,.825])c.cylinder(h,d*g,1.08,-1.39,.027,.016,.027,0,0,De/2)}e(o,.317,.767,.082,.035,u,.015,.772,-1.683).rotation.x=-.41,e(o,.331,.071,.372,.031,u,.015,.417,-1.303),c.block(l,.015,.17,-1.5,.083,.385,.09),c.block(l,.015,.023,-1.5,.63,.09,.1),t(o,[.015,.12,-1.52],[.015,.848,-1.794],.028,r),a.finish(),c.finish(),o.rotation.y=-.61,o.position.set(.45+1.58*le(o.rotation.y),0,-1.44+1.58*ke(o.rotation.y))}function Cx(i,{box:e,rod:t,tor:n,mat:s}){let r=zt(i),o=12028510;r.block(14663059,0,1.74,-2.77,9.6,3.55,.1);for(let d=-28;d<=28;d++)r.block(d%3?13145698:o,.13*d,-.034,-2,.128,.026,2.42);for(let d of[-1,1]){for(let g=0;g<24;g++)r.block(g%2?11696715:13013592,d*(1.07+g*.061),1.48,-2.676,.038,3,.09);r.shine(16768671,d*1.025,1.48,-2.66,.019,3,.025)}let a=s(12289874,.58,.34),c=s(5472631,0,.8),l=s(12749139,0,.81),h=new Dt({color:16770996});n(i,.825,.018,h,0,1.41,-2.677),n(i,.793,.021,a,0,1.41,-2.662),at(i,new Oa(.788,96),s(11848382,.47,.22),0,1.41,-2.66);for(let d of[-1,1]){let g=d*.901,x=d>0?1.66:1.96;r.cylinder(5520679,g,(3.6+x)/2,-1.85,.006,3.6-x,.006),r.cylinder(10844231,g,x+.118,-1.85,.044,.054,.044),at(i,new Tn(.124,24,16),h,g,x,-1.85)}let u=[c,s(13809554),s(9021848)];for(let d of[.02,.295,.57,.845,1.12])r.block(o,.493,d,-2.012,.697,.033,.694);for(let d of[.16,.826])r.block(9462078,d,.57,-2.012,.032,1.14,.694);for(let d=0;d<12;d++){let g=.284+d%3*.209,x=.133+Math.floor(d/3)*.275;t(i,[g,x,-2.311],[g,x,-1.635],.096,u[(d+Math.floor(d/3))%3]);for(let m of[.018,.043,.066,.089])n(i,m,.003,l,g,x,-1.632);r.cylinder(4799282,g,x,-1.632,.018,.004,.018,0,De/2)}for(let d=0;d<2;d++)e(i,.24,.082,.146,.012,l,.465,1.178+d*.083,-1.795).rotation.y=.14-d*.25;for(let d=-2;d<3;d++)e(i,.61,.006,1.76,.003,c,-.24+d*1.24,-.018,-1.643),t(i,[-.544+d*1.24,.043,-.869],[.064+d*1.24,.043,-.869],.063,c);let f=It(159);t(i,[-.76,-.018,-1.92],[-.76,.475,-1.92],.16,s(12678984),.21);for(let d=0;d<23;d++){let g=f()*De*2,x=.25+f()*.84,m=-.76+.56*le(g)*le(x),p=-1.92+.56*ke(g)*le(x),v=1.49-.56*x+f()*.29;t(i,[-.76,.44,-1.92],[m,v,p],.006,c),r.ball(d%2?4350531:6587224,m,v,p,.095,.38,.035,g+.66,x)}r.finish()}function Ix(i,e,t){let{mat:n,rod:s,box:r}=t,o=tt(i,0,.049,-3.1);e?Cx(o,t):Rx(o,t);let a=e?9726014:2108718,c=e?14796453:5595742,l=n(e?12353867:13873013,.78,.28),h=tt(i,.365,0,-3.18),u=zt(h);u.block(c,0,1.17,-.049,.036,2.39,.12),u.block(a,0,2.4,-.05,6.88,.15,.16),u.block(c,0,2.72,-.16,10.65,.53,.4),u.block(a,0,2.45,.285,4.82,.073,.72),u.shine(16767636,0,2.405,.55,4.7,.009,.023),u.block(12102039,0,-.02,-1.37,7.2,.075,2.8),u.block(13483174,0,-.005,.091,2.06,.047,.143),u.block(4406833,0,-.023,.49,1.52,.012,.62);for(let y=-17;y<=17;y++)u.block(7101764,y*.042,-.016,.49,.005,.003,.606);for(let y=0;y<4;y++)u.block(y%2?13546892:13876116,-.365,-.034,1.058+y*.392,4.29,.032,.384);for(let y of[-1,1]){let _=y>0?5.13:5.86;u.block(c,y*(3.34+_)*.5,1.232,-.085,_-3.34,2.53,.21)}let f=new pt({color:e?6395285:5866646,transparent:!0,opacity:.61,metalness:.56,roughness:.09,depthWrite:!1,envMapIntensity:1.32}),d=at(h,new Ct(6.8,2.34),f,0,1.18,-.046);d.renderOrder=1;let g=It(e?1546:422);for(let y of[-1,1]){let _=y*.126;u.block(a,y*.447,.091,-.035,.884,.16,.092),u.block(a,y*.028,1.18,-.024,.044,2.34,.067);for(let T of[.891,1.84,2.69,3.32])u.block(a,y*T,1.18,-.033,.071,2.34,.13),u.block(12099187,y*T,1.18,.035,.013,2.34,.008);s(h,[_,.458,.062],[_,1.199,.062],.019,l);for(let T of[.542,1.115])s(h,[_,T,-.046],[_,T,.062],.012,l);for(let T of[.215,1.1,2.09])u.block(12427395,.84*y,T,.012,.096,.15,.03);u.block(c,y*2.65,1.19,.02,.811,2.46,.335);for(let T=-4;T<5;T++)u.block(a,y*2.65+T*.088,1.18,.196,.019,2.39,.023);let I=y*1.422;r(h,1.015,.496,.47,.021,n(c),I,.22,.344),u.block(4667941,I,.469,.344,.98,.009,.435);for(let T=0;T<29;T++)u.ball(T%3?6387511:3558441,I+g()*.87-.435,.54+g()*.132,.33+g()*.23-.118,.111,.16,.099,0,.13,T*.91);for(let T=0;T<25;T++){let S=I+.35*(g()-.5),A=.47+g()*.52,b=g()*De*2,M=.18+g()*.83;u.ball([3103030,7442503,5467700][T%3],S+le(b)*M*.37,.49+A*.49,.371+ke(b)*.132,.062,A*.59,.021,b+.72,M)}}u.finish();let x=document.createElement("canvas");x.width=1536,x.height=272;let m=x.getContext("2d");m.fillStyle=e?"#274b40":"#152722",m.fillRect(0,0,x.width,x.height),m.strokeStyle="#c8a678",m.lineWidth=5,m.strokeRect(16,16,1504,240),m.fillStyle="#fff3d3",m.textBaseline="middle",m.textAlign="center",m.font=e?"142px Georgia,serif":"bold 134px Arial,sans-serif",m.fillText(e?"Y O G A   S T U D I O":"G Y M",768,146);let p=new wn(x);p.colorSpace=gt,p.anisotropy=4;let v=e?.607:.447;r(h,v+.009,v*.177+.009,.031,.003,l,-.492,.903,.029),at(h,new Ct(v,v*.177),new Dt({map:p}),-.492,.903,.045)}function Fd(i,e){let t=i.roots.arrival.root,n=tt(t);n.add(...t.children.filter(o=>o!==n));let s=[tt(n),tt(n)];s[0].rotation.y=Dr,s[1].rotation.y=-Dr,s.forEach((o,a)=>Ix(o,a===1,e));let r=i.turn=Ex();i.placeScene=o=>{let a=o?r.angle:0;n.rotation.y=a,s.forEach(c=>c.visible=o&&ke(a+c.rotation.y)>-.5+1e-6),o&&(i.truck.position.x+=6*ue(1-ke(a),0,.22))},i.placeScene(!1)}var Px=[[0,4],[37,3.5],[46,1.5],[49,0],[50,0],[53,1.5],[55.6,5],[57,8.3],[58,12.5],[58.8,17],[59.22,23],[59.4,29],[59.42,165],[59.3,169],[59,172.5],[58.3,176],[57.2,179],[55.1,183],[52.4,187],[48.3,192],[45.2,196],[43.7,199],[43.15,202],[43,205.6],[44.25,206.9],[44.35,207.7],[43.35,208.8],[42.64,211],[42.64,221],[43.25,223.8],[42.55,225.4],[41.5,225.6]],fi=[[30,8.1],[37,8.12],[42,8.2],[46,9.5],[49.5,12.5],[52.5,16.7],[54.7,21.6],[55.9,26.2],[56.45,31],[56.55,42],[56.55,158],[56.45,166],[56.15,171],[55.45,175],[54,179],[51.5,183.5],[48.6,187.3],[44.3,192.3],[41.2,196.5],[39.7,200.8],[39.25,205],[39.25,223.5],[39.6,225]],{PI:Od,sin:Bd,cos:zd}=Math;function rh(i){let e=fi.findIndex(o=>o[1]>=i);if(e<=0)return fi[0][0];let[t,n]=fi[e-1],[s,r]=fi[e];return t+(i-n)*(s-t)/(r-n)}var i0=[0];for(let i=1;i<=2e3;i++)i0.push(i0.at(-1)+rh(8.1+i*.1)**2);function kd(i){return .0081+1e-4*i0.findIndex(e=>e>=i0[1995]*Math.min(1,Math.max(0,i)))}function Vd(i,e,t,n,s){let r=(p,v,y=i,_=4)=>{let I=new rt(p,v);return y.add(I),I.renderOrder=_,I},o=(p,v=128)=>new Fa(p.map(([y,_])=>new Ee(y*.001,_*.001)),v),a=o([...Px,...fi.slice().reverse(),[0,8.1]],192),c=a.attributes.position,l=a.attributes.uv;for(let p=0;p<c.count;p++){let v=Math.atan2(c.getX(p),c.getZ(p));l.setXY(p,.5+v*59.42/91,(c.getY(p)*1e3-40)/118.3)}t.anisotropy=8,s.bumpMap=t,s.bumpScale=1.85,s.side=On,s.depthWrite=!0,r(a,s).name="jar_glass";let h=[];for(let p=0;p<=200;p++){let v=-.72+p/200*3.29*Od;h.push(new N(.04265*Bd(v),.21+.01316*p/200,.04265*zd(v)))}r(new ji(new kn(h),200,.0011,8,!1),s.clone());let u=o([[43.92,0],[44.6,.03],[45.28,.95],[44.62,2.07],[44.04,2.55],[44.54,3.87],[44.08,6.58],[44.74,7.97],[44.87,8.6],[44.85,10],[44.85,15],[44.59,16.68],[43.23,17.49],[39.5,17.47],[38.87,16.62],[39.55,16.04],[42.96,16.05],[43.86,15.66],[43.92,0]],576),f=u.attributes.position;for(let p=0;p<f.count;p++)if(f.getY(p)>.009&&f.getY(p)<.016){let v=1+.0048*Math.cos(96*Math.atan2(f.getX(p),f.getZ(p)));f.setXYZ(p,v*f.getX(p),f.getY(p),v*f.getZ(p))}u.computeVertexNormals(),r(u,n,e),r(o([[0,15.58],[34.5,15.58],[38.5,15.2],[43,15.46],[43,16],[38.55,15.88],[35.1,16.61],[34.3,16.68],[32,16.15],[0,16.15]]),n,e);let d=r(o([[0,8.2],...fi,[0,225]],96),new pt({color:9939361,transparent:!0,opacity:.67,roughness:.15,metalness:.12,depthWrite:!1}),i,1),g=d.geometry.attributes.position,x=g.array.slice();d.frustumCulled=!1;function m(p){for(let v=0;v<g.count;v++){let y=Math.min(p,x[v*3+1]),_=rh(y*1e3)*992e-6,I=2*Od*Math.floor(v/(fi.length+2))/96,T=v%(fi.length+2)===0||v%(fi.length+2)===fi.length+1?0:_;g.setXYZ(v,T*Bd(I),y,T*zd(I))}return g.needsUpdate=!0,d.geometry.computeVertexNormals(),rh(p*1e3)*.001}return{water:d,fillTo:m}}function Hd(i,e,{box:t,mat:n,rod:s,tor:r,shadow:o,wood:a,steel:c},l,h,u,f){let g=tt(e,u+1.82,0,f-.32),x=[0,1,2].map(()=>tt(g)),[m,p,v]=x,y=n(11635806,.67,.38),_=n(15195332,0,.48),I=n(2173737,.28,.61),T=n(2368549,0,.9),S=n(8432790,0,.77),A=n(12552536,0,.83),b=new Dt({color:16773068}),M=new Dt({color:15400959}),P=o(g,.142,5e-4),F=n(12241861,.32,.19);t(m,1.46,.014,.74,.005,F,0,-.007,-.16),t(m,1.46,.023,.015,.004,c,0,-.014,.208),t(m,1.48,1,.025,.01,c,0,.14,-.53),t(m,1.46,.013,.73,.005,F,0,.361,-.17);for(let q=-16;q<=16;q++)t(m,.003,.64,.007,.001,F,q*.039,.08,-.515);for(let q=0;q<5;q++)t(m,.245,.007,.012,.003,I,0,.239+.013*q,-.495);for(let q of[-1,1]){t(m,.029,.96,.74,.01,c,q*.426,.12,-.175),t(m,.017,.349,.026,.005,M,q*.403,.172,-.185),s(m,[q*.211,0,-.314],[q*.211,.204,-.314],.053,_,.051),s(m,[q*.211,.204,-.314],[q*.211,.242,-.314],.051,_,.024),s(m,[q*.211,.242,-.314],[q*.211,.269,-.314],.024,y);for(let k=0;k<3;k++)s(m,[q*.23,k*.097,-.08],[q*.23,k*.097+.096,-.08],.055,c)}t(m,.72,.009,.014,.003,M,0,.34,-.425);let U=new ns(13302527,.32,.87);U.position.set(.1,.325,-.17),m.add(U);let B=It(372);for(let q of[p,v]){let k=zt(q);k.block(16049087,0,1.1,-6,13,5,.08);for(let oe=-22;oe<23;oe++){let z=.51+B()**3*2.1;k.block([9282715,14208694,12433059][(oe+24)%3],.285*oe,z/2,-5.6,.28,z,.21)}for(let oe=-12;oe<=12;oe++)k.block(11307352,oe*.26,1,-1.45,.019,2.06,.031),k.block(15654080,oe*.26+.009,1,-1.428,.004,2,.01),oe%3===0&&k.block(13676672,oe*.26,1,-1.36,.057,2,.069);for(let oe=0;oe<6;oe++)k.block(6969407,0,.04+.44*oe,-1.45,6,.013,.02);k.finish(),os(q,[[-.76,-.7,-2.42,2.28,.91,1],[.71,-.58,-2.5,2.11,1,3],[.11,-.7,-3.1,2.6,1.1,1]])}for(let q=-6;q<=6;q++)t(v,.125,.024,2.42,.001,a,q*.126,-.012,-.503);t(v,.58,.006,1.68,.003,S,.393,.003,-.52),s(v,[.103,.062,-.238],[.683,.062,-.238],.056,S);for(let q of[.015,.023,.031,.039,.047,.054])r(v,q,.0013,n(5272933),.102,.062,-.238).rotation.y=De/2;for(let q=0;q<2;q++)t(v,.185,.071,.109,.008,A,-.202,.0355+.071*q,-.065).rotation.y=.08-.17*q;for(let q=0;q<11;q++)t(v,.016,1.85,.06,.002,a,-.39-q*.024,.925,-.77);for(let q=-2;q<=2;q++)for(let k=-3;k<=1;k++)t(p,.378,.033,.378,.002,T,.38*q,-.0165,k*.38);let Z=tt(p,.338,0,-.515);Z.rotation.y=.34,t(Z,.32,.084,1.24,.029,I,0,.377,0),t(Z,.175,.075,1.13,.008,c,0,.299,0);for(let q of[-1,1])t(Z,.081,.238,.079,.009,I,0,.152,.419*q),t(Z,.371,.046,.094,.01,c,0,.023,.419*q);for(let q=0;q<3;q++){let k=tt(p,-.225-q*.094,.069,-.073-q*.275);k.rotation.y=.95,s(k,[-.127,0,0],[.127,0,0],.015,c);for(let oe of[-1,1]){let z=new rt(new Xt(.079,.079,.081,6),T);z.rotation.z=De/2,z.position.x=oe*.114,k.add(z),s(k,[oe*.153,0,0],[oe*.156,0,0],.032,I)}}for(let q of x)q.traverse(k=>{k.isMesh&&(k.receiveShadow=!0)});g.visible=!1;let G=(q,k,oe,z)=>{let te=ue(q,.55,2.81),be=.133*(ue(q,0,.68)-ue(q,2.52,3.49)),V=1.82*te,J=f-.32*te;if(l.position.set(u+V,be,J),h.position.set(u+V,be+z-.01542,J),g.position.z=f-.32-.96*(1-ue(q,2.38,3.26)),g.visible=q>.55,x.forEach((D,$)=>D.visible=$===i.destination),!q)return;i.roots.arrival.root.visible=te<.76,oe.material.opacity=1-ue(be,0,.045),P.material.opacity=te*(1-ue(be,0,.126));let H=le(.67*k),ee=ue(q,0,1.1),ve=xe(l.position.x,be+wt(.086,.061,ee),J),Ie=wt(.776,.735,ee)*Math.max(1,.54/i.cam.aspect),Pe=.158-.071*ee,Oe=.009*H+.158*le(De*te);i.cam.position.copy(ve).add(xe(Ie*le(Oe)*ke(Pe),Ie*le(Pe),Ie*ke(Oe)*ke(Pe))),i.cam.lookAt(ve),i.distance=Ie-.052,i.aperture=.009};return G.landing=g,G.reset=()=>{g.visible=!1,i.roots.arrival.root.visible=!0},G}var s0=Math.sqrt(88.72059/73.8249);function Gd(i,e){let t=ue(i,.58,2.04)-ue(i,2.85,4.09),n=4*t*(1-t),s=Math.max(0,1-((i-4.12)/.03)**2);return{x:(.173+.014*e)*t-.036*n,y:t*(.418+.007*e)+82e-5*s,z:.06*t+.015*n,twist:.18*t+.045*n*(e-1),roll:.026*n+.71*(ue(i,2.04,2.4)-ue(i,2.58,2.85))}}var{PI:rn,sin:Zt,cos:Ui,sqrt:r0}=Math,sn=(...i)=>new N(...i),di=(i,e,t)=>i+(e-i)*t,Ge=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*n*(10+n*(-15+6*n))},Lx=i=>16*i*i*(1-i)*(1-i),Xd=10.32,Co=Xd+2.8,o0=Co+4.6,a0=o0+6.04,qd=3*a0,Io=qd+3;function Dx(i){let e=Math.max(0,Math.min(i,Io)),t=Math.min(2,Math.floor(e/a0)),n=e-t*a0,s=n-Xd,r=n-o0,o=e-qd,a=Ge(s,.92,2.09)*(1-Ge(n,Co+2.08,Co+2.81)),c=Ge(r,2.07,4.42),l=(t+c)/3,h=Ge(n,4.93,7.34)-.1*Ge(s,.86,2.09)-.9*Ge(r,1.78,4.34),u=e>=Io?"sealed":o>0?"seal":o===0?"full":r>=0?"strain":n>=Co?"taste":s>=0?"sample":n>=4.15?"collect":"open";return{n:t,a:n,b:s,u:r,e:o,phase:u,inCup:a,jarFill:l,inPitcher:h}}function Ux(i,e){let t=e<0,n=t?.104*(Ge(i,0,.39)-Ge(i,2.5,2.79)):.308*(Ge(e,.1,.84)-Ge(e,5.18,6.01)),s=t?Ge(i,.39,.86)-Ge(i,2.09,2.5):Ge(e,1.1,1.78)-Ge(e,4.34,5.02),r=rn*(1-Ge(e,.84,1.34)+Ge(e,4.7,5.18)),o=s*(.71+.32*(t?Ge(i,.86,2.09):Ge(e,1.78,4.34)));return{tilt:s,height:n,yaw:r,angle:o}}var oh=[[3,14],[4.5,16],[12,17.2],[32,19],[52,20.6],[62.5,21.8],[65.4,22.2],[66.5,23.2]];function Wd(i){let e=Math.max(3,Math.min(i*1e3,66.5));for(let t=1;t<oh.length;t++){let[n,s]=oh[t-1],[r,o]=oh[t];if(e<=r)return .001*s0*di(s,o,(e-n)/(r-n))}}function Nx(){let i=new Xt(1,1,1,48,14),e=i.attributes.position,t=e.clone();function n(s,r){let o=-Math.tan(r),a=.0033+.052*s;for(let c=0;c<e.count;c++){let l=t.getX(c),h=t.getZ(c),u=t.getY(c)+.5,f=a;for(let g=0;g<4;g++)f=Di.clamp(a+l*o*(Wd(f)-65e-5),.0033,.064);f=di(.0033,f,u);let d=Wd(f)-65e-5;e.setXYZ(c,l*d,f,h*d)}return e.needsUpdate=!0,i.computeVertexNormals(),a}return{geo:i,set:n}}function Fx(i,e,t=Math.random){let n=t(),s=i%3,r=(e?-.16:-.333)+s*(e?.045:.078)+(t()-.5)*.012,o=(e?.19:.233)+n*(e?.049:.042),a=(e?.71:.89)+t()*.26,c=sn(t()-.5,t()-.5,t()-.5).normalize(),l=(8+t()*6)*(t()<.5?1:-1),h=new ot().setFromEuler(new Nt(e?rn/2:t()<.47?rn:0,t()*6.28,0,"YXZ")),u=(e?.21:.26)+.075*t();return(f,d)=>{if(d<=0)return;let g=f.position,x=f.quaternion,m=M=>Math.max(...f.children.filter(P=>P.visible).map(P=>hi(P.geometry,M,-P.position.y))),p=(a+r0(a*a+2*Yt*(g.y-m(h))))/Yt,v=Yt*p-a,y=Math.max(0,d-p),_=v*u,I=y;I>2*_/Yt&&(I-=2*_/Yt,_*=u);let T=Math.max(0,I*(_-.5*Yt*I)),S=.07,A=(Math.min(d,p)+S*(1-Math.exp(-y/S)))/(p+S);g.x=di(g.x,r,A),g.z=di(g.z,o,A),x.premultiply(new ot().setFromAxisAngle(c,l*(Math.min(d,p)+.08*(1-Math.exp(-y/.08))))),x.slerp(h,Ge(d,p-.068,p+.168)),y>0&&x.multiply(new ot().setFromAxisAngle(c,.21*Zt(y*36)*Math.exp(-12*y)));let b=m(x);g.y=d<p?Math.max(b,g.y+d*(a-.5*Yt*d)):b+T}}function Yd(i,e){let{group:t,add:n,mat:s,box:r,rod:o,tor:a,shadow:c,wood:l,steel:h,coir:u,setup:f}=e,d=f("bench",.72,.29,.14);function g(ne,pe,_e){let Re=i.props[ne];Re.traverse(ae=>{ae.isMesh&&_e(ae)}),pe.add(Re)}let x=i.foldingTable,m=t(i.roots.unfold.root,0,Rn,0),p=new pt({color:12576226,metalness:.45,roughness:.07,transparent:!0,opacity:.7,depthWrite:!1}),v=new pt({color:8691350,metalness:.58,roughness:.075,transparent:!0,opacity:.39,depthWrite:!0});v.onBeforeCompile=ne=>{ne.fragmentShader=ne.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float strip=exp(-pow(abs(normal.x-.55)*21.,2.))+.68*exp(-pow(abs(normal.x+.66)*18.,2.));
   outgoingLight+=vec3(1.,.96,.8)*(strip*.88+rim*rim*.19);
   float edge=length(fwidth(normal));
   outgoingLight*=.58+.38*strip;
   outgoingLight+=vec3(.49,.52,.51)*smoothstep(.04,.33,edge)*max(0.,normal.y*4.);
   diffuseColor.a=clamp(.12+rim*.71+.40*strip+edge*.92,0.,.93);
   #include <opaque_fragment>`)};let y=.267,_=.055,I=.2256,T=t(d,y,0,_),S=t(d),{water:A,fillTo:b}=Vd(T,S,i.props.terrain.relief,h,v);i.props.ball_jar=T;let M=a(T,.056,83e-5,p);M.rotation.x=rn/2;let P=new pn(new Tn(86e-5,7,5),p,62);T.add(P),P.frustumCulled=!1,P.renderOrder=3;let F=new pn(new Tn(.0011,12,9),v,310),U=new Mt;for(let ne=0;ne<310;ne++){let pe=ne*2.399+.39*Zt(7.113*ne);U.position.set(.05945*Ui(pe),.033+.134*(ne*.3271%1),.05945*Zt(pe)),U.scale.setScalar(.28+1.26*Zt(ne*2.17)**8),U.updateMatrix(),F.setMatrixAt(ne,U.matrix)}F.renderOrder=6,T.add(F);let B=(ne,pe,_e)=>{let Re=c(d,_e,4e-4);return Re.position.set(ne,4e-4,pe),Re},Z=B(y+.012,_,.136),G=t(d);for(let ne=0;ne<2;ne++)a(G,.066,.002,h,0,ne*.003+.002,0).rotation.x=rn/2;for(let ne of[-1,1])o(G,[.064,.003,.009*ne],[.201,.017,.009*ne],.0021,h);n(G,new Ji(.009,.0021,8,24,rn),h,.201,.017,0).rotation.set(rn/2,0,-rn/2),o(G,[-.077,.002,0],[-.063,.002,0],.002,h);let q=[];for(let ne=-26;ne<=26;ne++){let pe=ne*.00243,_e=r0(.064**2-pe*pe);for(let Re=0;Re<26;Re++)for(let ae=0;ae<2;ae++)for(let ye=Re;ye<=Re+1;ye++){let Ce=_e*(ye/13-1),Be=.003-.026*(1-(pe*pe+Ce*Ce)/.064**2);q.push(ae?pe:Ce,Be,ae?Ce:pe)}}let k=new ct;k.setAttribute("position",new Ye(q,3)),G.add(new br(k,new Ms({color:10920083,transparent:!0,opacity:.74})));let oe=t(d),z=t(d,-.012,0,.191);g("pitcher",oe,ne=>ne.material=h),g("tasting_cup",z,ne=>ne.material=h),i.props.tasting_cup.scale.set(s0,1,s0);let te=Nx(),Me=n(z,te.geo,p);Me.frustumCulled=!1;let be=n(oe,new Xt(.038,.038,1,44),p),V=Array.from({length:be.geometry.attributes.position.count},(ne,pe)=>be.geometry.attributes.position.getY(pe)>0);be.frustumCulled=!1;let J=B(.099,_,.104),H=B(-.012,.191,.047),ee=t(d);g("furador_de_coco",ee,ne=>ne.material=h);let ve=s(14138505,0,.59),Ie=B(.104,.225,.102);Ie.rotation.order="YXZ",Ie.rotation.y=-.48,Ie.scale.y=.16;let Pe=[0,1,2].map(()=>{let ne=i.makeFruit(d,!1),pe=t(d);for(let Re of["rosette","underside"])n(pe,i.art[Re],Re==="rosette"?i.bracts:u);let _e=t(d);return n(_e,new Xt(.0093,.0074,.046,24),ve,0,.023,0),{g:ne,cap:pe,plug:_e,capShade:B(0,0,.047),plugShade:B(0,0,.034),shadow:B(0,0,.119)}}),Oe=It(3154);for(let ne of[!0,!1]){let pe=[0,1,2];for(let _e of Pe){let Re=pe.splice(Math.floor(Oe()*pe.length),1)[0];_e[ne?"flick":"pop"]=Fx(Re,ne,Oe)}}let D=sn(.079,0,.057),$=new ot;function C(ne,pe,_e){let Re=i.tracks[pe],ae=Di.clamp(_e-44,0,Re.length-1),ye=Math.floor(ae),Ce=Re[ye],Be=Re[ye+1]||Ce;ne.position.set(...Ce.slice(0,3)).lerp(sn(...Be.slice(0,3)),ae-ye).add(D),ne.quaternion.fromArray(Ce,3).slerp($.fromArray(Be,3),ae-ye)}function ge(ne){return ne<.85?44:ne<4.85?44+116*(ne-.85)/4:ne<7.34?160+54*(ne-4.85)/2.49:Math.min(236,214+(ne-7.34)*27)}let re=z.position.clone();function Ae(){let _e=new ct,Re=new Lt(new Float32Array(385*3),3);Re.setUsage(Es),_e.setAttribute("position",Re);let ae=[];for(let Be=0;Be<34;Be++)for(let Le=0;Le<11;Le++){let Xe=Be*11+Le,He=Be*11+(Le+1)%11;ae.push(Xe,He,Xe+11,He,He+11,Xe+11)}_e.setIndex(ae);let ye=n(d,_e,L);ye.renderOrder=2,ye.frustumCulled=!1;let Ce=n(d,new Tn(1,12,9),L);return Ce.renderOrder=2,(Be,Le,Xe,He,$e,O)=>{if(ye.visible=Ce.visible=!1,$e<Xe||$e>=He)return;let we=.19,ce=Be.y-Le.y,fe=(r0(we*we+2*Yt*Math.max(1e-4,ce))-we)/Yt,Ne=(Le.x-Be.x)/fe,Ue=(Le.z-Be.z)/fe,We=Math.hypot(Ne,Ue,we),Ke=Math.min($e-Xe,fe),je=Math.max(0,$e-He+fe),et=ht=>sn(Be.x+Ne*ht,Be.y-we*ht-.5*Yt*ht*ht,Be.z+Ue*ht),At=sn(-Ue,0,Ne);if(At.lengthSq()<1e-8&&At.set(1,0,0),At.normalize(),ye.visible=Ke>je+1e-4,!!ye.visible){for(let ht=0;ht<=34;ht++){let $t=di(je,Ke,ht/34),Zn=et($t),hn=Math.hypot(Ne,Ue,we+Yt*$t),Kn=sn(Ne,-we-Yt*$t,Ue).normalize().cross(At),yn=$e-$t,mi=(.16+.84*Ge(yn,Xe,Xe+.122))*(1-.92*Ge(yn,He-fe-.24,He-fe)),Jn=O*r0(We/hn)*mi*(1+.043*Zt(93*$t-22*$e)+.018*Zt(177*$t-32*$e));for(let Pn=0;Pn<11;Pn++){let Qt=2*rn*Pn/11,en=Jn*Ui(Qt),ri=Jn*Zt(Qt);Re.setXYZ(ht*11+Pn,Zn.x+At.x*en+Kn.x*ri,Zn.y+Kn.y*ri,Zn.z+At.z*en+Kn.z*ri)}}if(Re.needsUpdate=!0,_e.computeVertexNormals(),je>0){Ce.visible=!0,Ce.position.copy(et(je));let ht=.00112*Zt(rn*je/fe)**.39;Ce.scale.set(ht,ht*1.6,ht)}}}}let L=s(11790824,.29,.073);L.transparent=!0,L.opacity=.82,L.depthWrite=!1,L.side=yt,L.onBeforeCompile=ne=>{ne.fragmentShader=ne.fragmentShader.replace("#include <opaque_fragment>",`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
    float glint=exp(-pow(abs(normal.x+.34)*7.5,2.))+.58*exp(-pow(abs(normal.x-.74)*10.,2.));
    outgoingLight=outgoingLight*.38+vec3(.85,.94,1.)*(.57*edge+.8*glint);
    diffuseColor.a=.48+.35*edge+.14*glint;
    #include <opaque_fragment>`)};let W=Ae(),j=Ae(),E=[0,1].map(()=>{let ne=a(T,1,.011,p);return ne.rotation.x=rn/2,ne.renderOrder=3,ne}),w=new pn(new Tn(.00115,7,6),p,12);w.frustumCulled=!1,w.renderOrder=3,T.add(w);function X(ne,pe,_e,Re,ae,ye){let Ce=Re*Math.max(1,.54/i.cam.aspect);i.cam.position.set(ne+.018*Zt(ye*.61),pe+Ce*Zt(ae)+.004*Ui(ye*.95),_e+Ce*Ui(ae)),i.cam.lookAt(ne,pe,_e),i.distance=Ce,i.aperture=.014}let Q=[];ee.traverse(ne=>{ne.isMesh&&Q.push(ne)});function me(ne){C(ee,"opener",ne);let pe=1-Ge(ne,46,53)+Ge(ne,121,135);if(ee.position.x+=.071*pe,ee.position.z+=.018*pe,pe>.97){let _e=0;for(let Re of Q){let ae=ee.quaternion.clone().multiply(Re.quaternion);_e=Math.max(_e,hi(Re.geometry,ae)-Re.position.clone().applyQuaternion(ee.quaternion).y)}ee.position.y=_e+Math.max(0,ee.position.y-.0056)}Ie.material.opacity=1-Ge(ee.position.y,0,.054)}i.stageService=(ne,pe=0,_e=0)=>{m.position.y=Rn+pe;let Re=[[T,Z,y,_,6.65,.324,.083,.119],[oe,J,.087,_,7.19,.034,.07,.078],[z,H,-.012,.191,7.73,-.306,.017,-.083],[ee,Ie,.068,.207,8.27,-.328,.038,.051]];for(let[ae,ye,Ce,Be,Le,Xe,He,$e]of Re){let O=ne-Le,we=Ge(O,.33,.93),ce=Ge(O,0,.485),fe=Ge(O,.86,1.16),Ne=1-fe;if(ae.parent!==m&&m.add(ae,ye),ae.visible=ne>=0,ye.visible=Ne<1,ae===ee)me(44);else if(ae.position.set(Ce,0,Be),ae.rotation.set(0,ae===oe?rn:0,0),ae===oe&&(be.visible=!1),ae===z&&(Me.visible=!1),ae===T){A.visible=M.visible=P.visible=w.visible=!1;for(let je of E)je.visible=!1}let Ue=i.gear.gear.position,We=ae.position;We.x+=(Ue.x+Xe-We.x)*(1-we),We.z+=(Ue.z+$e-We.z)*(1-we)+.085*Zt(rn*we);let Ke=Ue.y+He-Rn;We.y=Ke+(.31-Ke)*ce+(We.y-.31)*fe+_e,(ae===T||ae===oe)&&ae.rotateX(-rn/2*(1-Ge(O,.18,.49))),ye.material.opacity=(1-Ge(Ne,0,.29))*(1-.95*Ge(_e,0,.124))}};let he=Hd(i,d,e,T,S,y,_);i.serviceProps={jar:T,pitcher:oe,cup:z,lid:S,sieve:G,nuts:Pe,tool:ee,top:x,landing:he.landing},i.bench=(ne,pe=0)=>{if(x.parent!==d&&(d.add(x),x.position.set(0,-.0185,0),x.visible=!0,i.openTable()),m.children.length>0){d.add(...m.children.slice());for(let de of[T,oe,z,ee,Z,J,H,Ie])de.visible=!0;T.position.set(y,0,_),z.position.set(-.012,0,.191),Z.material.opacity=H.material.opacity=1}let{n:_e,a:Re,b:ae,u:ye,e:Ce,jarFill:Be,inCup:Le,inPitcher:Xe}=Dx(ne);T.position.set(y,0,_),Z.material.opacity=1;let He=ne+pe,$e=-.133,O,we=ge(Re);me(we);for(let[de,Te]of Pe.entries()){let{g:Se,cap:Fe,plug:Je,capShade:nt,plugShade:qe,shadow:ut}=Te,mt=i.rideCargo?.find(nn=>nn.id===t0[de])?.member??i.tree.members[de];if(Te.identity!==mt.n){Te.identity=mt.n,Te.stem&&Te.stem.removeFromParent(),Te.stem=n(Fe,mt.stub.geometry,mt.stub.material,0,.004,0),Te.stem.visible=!Ar(mt.n),Fe.children[0].material=mt.calyx.material,Fe.children[0].rotation.y=mt.calyx.rotation.y;let nn=Se.children[0];if(!nn.userData.unique){let $n=nn.material;nn.material=$n.clone(),nn.material.onBeforeCompile=$n.onBeforeCompile,nn.userData.unique=!0}let kt=mt.surface.material.uniforms.tone.value;nn.material.color.setRGB(.8+.72*kt.r,.81+.61*kt.g,.74+7.1*kt.b)}let vt=ne-de*a0,Pt=ge(vt),ft=vt<8.91?Ge(vt,0,.85):0,Ze=vt>=8.91,jn=vt-8.91;if($a(Se,de,Ze?jn:2,i.art.fruit,Ze),ft>0){let nn=Se.position.clone(),kt=Se.quaternion.clone();if(C(Se,"fruit",Pt),Se.position.lerp(nn,1-ft),Se.quaternion.slerp(kt,1-ft),Se.position.y+=.133*Lx(ft),Se.position.y<.042){let $n=hi(i.art.fruit,Se.quaternion);ft===1&&Pt<142?Se.position.y=$n:Se.position.y=Math.max($n,Se.position.y)}}_e===de&&(O=Se.localToWorld(sn(0,.133,0)));let xt=sn(0,.048,0).applyQuaternion(Se.quaternion).add(Se.position);ut.position.set(xt.x+.004,42e-5,xt.z+.002),Se.visible=!0,ut.visible=!0,ut.material.opacity=1-Ge(Se.position.y,.031,.136);let tn=Pt>=102;Se.userData.closed.visible=!tn,Se.userData.bore.visible=Se.userData.split.visible=tn,Pt<=54?(Fe.position.copy(Se.localToWorld(sn(0,.133,0))),Fe.quaternion.copy(Se.quaternion)):(C(Fe,"cap",Math.min(59,Pt)),Fe.position.y+=.008*Ge(Pt,54,58),Te.pop(Fe,(Pt-59)/30)),nt.position.set(Fe.position.x,5e-4,Fe.position.z),nt.material.opacity=1-Ge(Fe.position.y,.018,.089),Je.visible=tn,qe.visible=tn,tn&&(C(Je,"plug",Math.min(117,Pt)),Te.flick(Je,(Pt-117)/30),qe.position.set(Je.position.x+.008,4e-4,Je.position.z-.016),qe.material.opacity=1-Ge(Je.position.y,.009,.056))}let ce=Gd(Re-Co,_e);z.position.set(re.x+ce.x,re.y+ce.y,re.z+ce.z),z.rotation.set(0,ce.twist,ce.roll,"YXZ"),H.material.opacity=1-Ge(ce.y,0,.046),A.visible=M.visible=P.visible=Be>0;let fe=kd(Be)-.0081,Ne=Be>.01?.006*Xe*Zt(5.4*ne)*Zt(rn*Be):0;A.rotation.z=0,M.rotation.y=Ne,A.renderOrder=1;let Ue=b(.0081+fe);M.scale.set(Ue/.056,Ue/.056,1),M.position.y=.0081+fe;for(let de=0;de<62;de++){let Te=(de*.489+He*(.29+.12*Ui(de)))%1;U.position.set(.029*Zt(de*8)+.003*Ui(He*3+de),.0081+Te*fe,.022*Ui(17*de)),U.scale.setScalar((.45+.9*Zt(de)**2)*Zt(rn*Te)),U.updateMatrix(),P.setMatrixAt(de,U.matrix)}P.instanceMatrix.needsUpdate=!0;let We=Ge(ye,2.03,2.29)-Ge(ye,4.41,4.92);if(E.forEach((de,Te)=>{let Se=(ye*2.65+Te*.5)%1;de.visible=We>0,de.position.y=.0087+fe,de.scale.setScalar(.006+.036*Se)}),w.visible=We>0,w.visible){for(let de=0;de<12;de++){let Te=.41+.28*Zt(de*39)**2,Se=(ne+de*.317)%(Te*.42),Fe=Math.max(0,Te*Se-4.905*Se*Se);U.position.set(Se*.11*Zt(de*26),.0081+fe+Fe,Se*.11*Ui(de*26)),U.scale.set(1,1+Te*1.6,1).multiplyScalar(Fe>0?We:0),U.updateMatrix(),w.setMatrixAt(de,U.matrix)}w.instanceMatrix.needsUpdate=!0}let Ke=Ge(ne,o0,o0+1.11)-Ge(Ce,-.9,-.02);G.scale.set(.654,.72,.654),G.visible=Ke>0,G.position.set(y+.34*(1-Ke),I+.086*(1-Ge(Ke,.65,1)),_),G.rotation.y=-.31*Ke;let je=.54*Ge(Ce,1.3,1.9)+.024*Ge(Ce,1.9,2)+.436*Ge(Ce,2,2.567);S.position.set(y+.29*(1-Ge(Ce,0,.74)),I-.01542+.012*(1-je)+.083*(1-Ge(Ce,.74,1.3)),_),S.rotation.y=3*rn*(1-je),S.visible=Ce>0,T.rotation.y=-.015*Ge(Ce,2.48,2.57)*(1-Ge(Ce,2.57,3));let et=ye<0,{tilt:At,height:ht,yaw:$t,angle:Zn}=Ux(ae,ye);oe.rotation.set(0,$t,-Zn,"YXZ");let hn=sn(.061,.1445,0).applyQuaternion(oe.quaternion),Kn=et?sn(.015,.157,.191):sn(y-.038,I+.12,_);oe.position.set(.087,ht,_).lerp(Kn.sub(hn),At),J.material.opacity=1-Ge(oe.position.y,0,.085),be.scale.y=Math.max(.001,.11*Xe),be.position.y=.005+be.scale.y*.5,be.visible=Xe>.001;let yn=be.geometry.attributes.position,mi=-Math.tan(oe.rotation.z),Jn=Math.min(.134-.037*mi,be.scale.y);for(let de=0;de<yn.count;de++){let Te=yn.getX(de),Se=yn.getZ(de),Fe=Math.max(0,Jn+Te*mi+At*.0018*Zt(11*ne+Se*48));yn.setY(de,V[de]?Fe/be.scale.y-.5:-.5)}yn.needsUpdate=!0,be.geometry.computeVertexNormals();let Pn=Le>.001?te.set(Le,z.rotation.z):.0033;Me.visible=Le>.001,ae<0?W(O,sn(.087,be.scale.y+.005,_),4.85,7.34,Re,.00368):et?W(oe.position.clone().add(hn),sn(-.012,Pn,.191),.86,2.09,ae,.003):W(oe.position.clone().add(hn),sn(y,I+.002,_),1.78,4.34,ye,.0032),j(sn(y,I-.016,_),sn(y,.0081+fe,_),1.9,4.42,ye,.0027);let Qt=Ge(Re,0,1.22)-Ge(Re,3.72,4.87),en=Ge(Re,8.05,8.97)-Ge(Re,10.19,10.92),ri=1-Ge(Re,0,1.21)+Ge(Re,7.51,8.98),Or=Ge(we,89,111)-Ge(we,118,135),Os=[di(.008,$e,Qt)-.205*en,di(.176,.14,Qt)+.032*Or-.102*en,.055+.043*Qt-.089*en,1.13-.62*Qt+.5*ri+.19*(1-Ge(Re,0,1.21))-.31*en,.21+.35*Qt-.16*Or+.63*en],Ln=Ge(ae,2.1,2.95),R=[-.01-.002*Ln,.103-.046*Ln,.151+.04*Ln,.74-.26*Ln,.56-.44*Ln],Y=Ge(ye,4.4,6.04),se=[y-.049*(1-Y),.207-.044*Y-.077*Ge(Ce,0,2),_,1.25-.32*Y-.154*Ge(Ce,0,2),.16+.028*Ui(He*.66)],ie=[.008,.176,.055,1.82,.21],K=Os.map((de,Te)=>{let Se=di(de,R[Te],Ge(ae,-.1,.57)),Fe=di(Se,se[Te],Ge(ye,-.37,.64));return _e===2?Fe:di(Fe,ie[Te],Ge(ye,5.06,6.04))});X(...K,He),Ce>=3-1e-6?he(i.ending||0,He,Z,I):he.reset()}}var c0=class extends Li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Eh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=is.extractUrlBase(e);o=is.resolveURL(l,this.path)}else o=is.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===$d){try{o[lt.KHR_BINARY_GLTF]=new Rh(e)}catch(u){s&&s(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Nh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new uh;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Ch(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new Ih;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Ph;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Ox(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hh=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ts(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ns(h),l.distance=u;break;case"spot":l=new Va(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Ni(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},uh=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,gt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},xh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},_h=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],ln),Promise.all(r)}},yh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,gt)),Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wh=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Th=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Ah=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Eh=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Xn.TRIANGLES&&l.mode!==Xn.TRIANGLE_STRIP&&l.mode!==Xn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new Qe,m=new N,p=new ot,v=new N(1,1,1),y=new pn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(m,p,v));for(let _ in c)if(_==="_COLOR_0"){let I=c[_];y.instanceColor=new vs(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Mt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},$d="glTF",Po=12,Zd={JSON:1313821514,BIN:5130562},Rh=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Po,r=new DataView(e,Po),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Zd.JSON){let l=new Uint8Array(e,Po+o,a);this.content=n.decode(l)}else if(c===Zd.BIN){let l=Po+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ch=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Dh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Dh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ur[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,ln,f)})})}},Ih=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ph=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},l0=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,y=p-f+u;for(let _=0;_!==a;_++){let I=o[x+_+a],T=o[x+_+c]*h,S=o[g+_+a],A=o[g+_]*h;r[_]=v*I+y*T+m*S+p*A}return r}},Bx=new ot,Lh=class extends l0{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Bx.fromArray(r).normalize().toArray(r),r}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kd={9728:cn,9729:gn,9984:ml,9985:Kr,9986:Qs,9987:ci},Jd={33071:wi,33648:no,10497:bn},ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},as={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},zx={CUBICSPLINE:void 0,LINEAR:fr,STEP:ur},ch={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function kx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ni(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Vx(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Hx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gx(i){let e,t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lh(t.attributes):e=i.indices+":"+lh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+lh(i.targets[n]);return e}function lh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Wx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Xx=new Qe,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ox,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ts(this.options.manager):this.textureLoader=new Ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ns(r,a,s),Ni(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(is.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ah[s.type],a=Ur[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Lt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ah[s.type],l=Ur[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new l(a,p*d,s.count*d/h),y=new ao(x,d/h),t.cache.add(v,y)),m=new co(y,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Lt(x,c,g);if(s.sparse!==void 0){let p=ah.SCALAR,v=Ur[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,I=new v(o[1],y,s.sparse.count*p),T=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,A=I.length;S<A;S++){let b=I[S];if(m.setX(b,T[S*c]),c>=2&&m.setY(b,T[S*c+1]),c>=3&&m.setZ(b,T[S*c+2]),c>=4&&m.setW(b,T[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Kd[f.magFilter]||gn,h.minFilter=Kd[f.minFilter]||ci,h.wrapS=Jd[f.wrapS]||bn,h.wrapT=Jd[f.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==cn&&h.minFilter!==gn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new jt(x);m.needsUpdate=!0,f(m)}),t.load(is.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Ni(u,o),u.userData.mimeType=o.mimeType||Wx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ho,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ms,xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return pt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let u=s[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,gt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let h=r.alphaMode||ch.OPAQUE;if(h===ch.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ch.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ni(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ns(s,u,r),u})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return jd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Gx(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=jd(new ct,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?kx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=l[d];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ba(x,v):new rt(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?p.geometry=Ql(p.geometry,Wa):m.mode===Xn.TRIANGLE_FAN&&(p.geometry=Ql(p.geometry,yo));else if(m.mode===Xn.LINES)p=new br(x,v);else if(m.mode===Xn.LINE_STRIP)p=new Mr(x,v);else if(m.mode===Xn.LINE_LOOP)p=new Ea(x,v);else if(m.mode===Xn.POINTS)p=new Ra(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Hx(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ni(p,r),m.extensions&&Ns(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ns(s,u[0],r),u[0];let f=new Ot;r.extensions&&Ns(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Di.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ni(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new wa(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,y=f.length;v<y;v++){let _=f[v],I=d[v],T=g[v],S=x[v],A=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let b=n._createAnimationTracks(_,I,T,S,A);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new za(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Xx)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new lo:l.length>1?h=new Ot:l.length===1?h=l[0]:h=new Mt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ni(h,r),r.extensions&&Ns(n,h,r),r.matrix!==void 0){let u=new Qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ot;n.name&&(r.name=s.createUniqueName(n.name)),Ni(r,n),n.extensions&&Ns(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof xn||f instanceof jt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];as[r.path]===as.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(as[r.path]){case as.weights:l=Ci;break;case as.rotation:l=Ii;break;case as.position:case as.scale:l=Pi;break;default:n.itemSize===1?l=Ci:l=Pi;break}let h=s.interpolation!==void 0?zx[s.interpolation]:fr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+as[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ii?Lh:l0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qx(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=Uh(Ur[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Uh(Ur[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Dh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Ni(i,e),qx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Vx(i,e.targets,t):i})}var h0=class extends vr{constructor(){super();let e=new dn;e.deleteAttribute("uv");let t=new pt({side:Jt}),n=new pt,s=new ns(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new rt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new rt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new rt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new rt(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new rt(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new rt(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new rt(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new rt(e,Nr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new rt(e,Nr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new rt(e,Nr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new rt(e,Nr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new rt(e,Nr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new rt(e,Nr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nr(i){let e=new Dt;return e.color.setScalar(i),e}var Fi=Math.PI,Lo=(...i)=>new N(...i),Yx=()=>new ot,Zx=i=>i<=0?0:i>=1?1:i*i*i*(10+i*(-15+6*i)),qn=(i,e,t)=>Zx((i-e)/(t-e)),Yn=(i,e=0,t=.6)=>new pt({color:i,metalness:e,roughness:t});function cs(i,...e){let t=new Ot;return i.add(t),e.length&&t.position.set(...e),t}function ls(i,e,t,...n){let s=new rt(e,t);return i.add(s),n.length&&s.position.set(...n),s}function pi(i,e,t,n,s,r,...o){return ls(i,new Pr(e,t,n,2,s),r,...o)}function mn(i,e,t,n,s,r=n){let o=Lo(...e),a=Lo(...t),c=ls(i,new Xt(r,n,o.distanceTo(a),24),s);return c.position.copy(o).lerp(a,.5),c.quaternion.setFromUnitVectors(Lo(0,1,0),a.sub(o).normalize()),c}function Fh(i,e,t,n,...s){return ls(i,new Ji(e,t,10,64),n,...s)}function Kx(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),n=137,s=()=>(n=1664525*n+1013904223>>>0)/4294967296;t.fillStyle=i==="wood"?"#925631":i==="fruit"?"#759122":"#f6e1d4",t.fillRect(0,0,768,768);for(let o=0;o<3e4;o++){let a=s()*768,c=s()*768;t.fillStyle=s()>.48?"#542b13":"#fffccb",t.globalAlpha=s()*.22,i==="wood"&&t.fillRect(a,c,s()*166,1),i==="fruit"&&t.fillRect(a,c,s()*47,1),i==="skin"&&t.fillRect(a,c,2,2)}if(i==="fruit")for(let o=0;o<1700;o++){let a=s()*768,c=s()*768,l=.3+2.4*s()**5;t.fillStyle="#42210c",t.globalAlpha=s()*.85,t.beginPath(),t.ellipse(a,c,l*.86,l*1.05,s()*2,0,Fi*2),t.fill()}if(i==="fruit")for(let o=0;o<59;o++){let a=s()*768,c=s()*768;t.strokeStyle=o%2?"#461d0b":"#5d3517",t.globalAlpha=.14+s()*.51,t.lineWidth=.48+s()*1.63,t.beginPath(),t.moveTo(a,c);for(let l=1;l<16;l++)t.lineTo(a+l*s()*.44,c+l*(1+s()*.24));t.stroke()}let r=new wn(e);return r.colorSpace=gt,r}function Fr(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,"#160e0af2"),r.addColorStop(.43,"#26140390"),r.addColorStop(1,"#150f0800"),s.fillStyle=r,s.fillRect(0,0,128,128);let o=ls(i,new Ct(e*2,e*1.3),new Dt({map:new wn(n),transparent:!0,depthWrite:!1}),0,t,0);return o.rotation.x=-Fi/2,o}var u0=class i{static async load(e,t){let n=zf(),s=new c0,r=["film","pitcher","furador_de_coco","tasting_cup"],[o,a,c,l,h,u,f,...d]=await Promise.all([hd(),fetch("assets/motion.json").then(p=>p.json()),...["miami-aerial","route"].map(p=>new ts().loadAsync("assets/"+p+".jpg")),Promise.all(["relief","dadeland","redland","nursery","orchard","field","groves","close","trunk","trunk-n","soil","meadow",...Array.from({length:5},(p,v)=>["skin"+v,"pore"+v]).flat()].map(async p=>{let v=await new ts().loadAsync("assets/"+p+(p==="relief"?".png":".webp"));return[p,v]})).then(Object.fromEntries),...["table","pores"].map(p=>new ts().loadAsync("assets/"+p+".webp")),...r.map(p=>s.loadAsync("assets/"+p+".glb"))]),g={};d[0].scene.traverse(p=>{p.isMesh&&(g[p.name]=p.geometry)}),g.originalCap=g.rosette,g.rosette=vo(g.rosette),g.underside=vo(g.underside);let x=Object.fromEntries(r.map((p,v)=>[p,d[v].scene])),m=new i(e,t,g,a,{...x,aerial:c,route:l,terrain:h,walnut:u,grain:f,pack:o});return m.dynamics=kf(await n,m),m}constructor(e,t,n,s,r){this.art=n,this.tracks=s,this.props=r,this.zone=0,this.focus=0,this.game=t,this.canvas=e,this.r=new Ma({canvas:e,antialias:!1,powerPreference:"high-performance"});let o=this.r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info");this.soft=!!(a&&/swiftshader|llvmpipe/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL))),this.r.toneMapping=pl,this.r.toneMappingExposure=.925,this.expose=pd(this.r),this.r.shadowMap.enabled=!this.soft,this.r.shadowMap.type=fl,this.cam=new Ht(36,.56,.01,300),this.scene=new vr,this.weather=Of(this);let c=new _r(this.r),l=new h0;this.scene.environment=c.fromScene(l,.028).texture,l.dispose(),c.dispose(),this.scene.environmentIntensity=.54;let h=new Ts(16770742,3.35),u=new Ts(16764306,1.82);this.sun=h,h.position.set(-3,4,-2),u.position.set(3,1,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-36e-5,h.shadow.normalBias=.001,this.scene.add(h,h.target,u,new ka(15989503,13874589,.92)),this.roots={};let f=Yn(13027005,.97,.16),d=Yn(12420162,.88,.28),g=Yn(7960685,.77,.42),x=Yn(16777215,.02,.41);Df(x,r.walnut,r.grain),Nf(f);let m=Yn(16777215,.015,.37);m.map=Kx("fruit"),m.bumpMap=m.map,m.bumpScale=32e-5,m.onBeforeCompile=H=>{H.vertexShader=`varying vec3 huskPos;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
huskPos=position;`),H.fragmentShader=`varying vec3 huskPos;
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
   `)};let p=(H,ee,ve,Ie)=>{let Pe=cs(this.scene);return Pe.visible=!1,this.roots[H]={root:Pe,distance:ee,height:ve,aim:Ie},Pe};p("bay",1,1,0),p("orchard",1,1,0),p("drive",1,1,0),p("arrival",1,1,0),Bf(this);let v=this.pruner=Qf({rod:mn,wood:x,steel:f});this.bracts=Za();let y=new pt({vertexColors:!0,side:yt,roughness:.87}),_=new pt({roughness:.73,side:yt});_.onBeforeCompile=H=>{H.vertexShader=`varying vec3 cut;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cut=position;`),H.fragmentShader=`varying vec3 cut;
`+H.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float a=atan(cut.z,cut.x), r=length(cut.xz)*1000.;
    float fibre=sin(43.*a+.22*r)+.65*sin(131.*a+.18*r)+.44*cos(351.*a+.09*r);
    float band=r+1.8*fibre+1.9*cos(9.*a)+1.2*sin(a*16.+r*.13);
    vec3 meat=mix(vec3(.56,.515,.364),vec3(.46,.57,.166),smoothstep(16.,31.,band));
    meat=mix(meat,vec3(.24,.34,.044),smoothstep(28.,42.,band));
    float scar=(1.-smoothstep(9.5,13.5,r+.77*fibre+.67*cos(11.*a)))*smoothstep(6.,10.,r)*(.5+.23*sin(7.*a));
    diffuseColor.rgb=mix(meat,vec3(.138,.052,.016),scar)*(.95+.066*fibre);
   `)},this.makeFruit=(H,ee=!0)=>{let ve=cs(H),Ie=ls(ve,n.fruit,m);Ie.castShadow=!0,Ie.receiveShadow=!0;let Pe={};for(let Oe of["fibres","husk","closed","bore","split"]){let D=ls(ve,n[Oe],["husk","fibres","closed"].includes(Oe)?_:y);D.visible=!["bore","split"].includes(Oe),ee&&(D.visible=!1),Pe[Oe]=D}if(ee)for(let Oe of["rosette","underside"])ls(ve,n[Oe],Oe==="rosette"?this.bracts:y,0,.133,0);return ve.userData=Pe,ve};let I=new Ot,T=new Ot,S=[0,1,2].map(()=>{let H=cs(I);return this.makeFruit(H).position.y=-.066,H}),A=Fh(T,.101,.026,Yn(3353377),0,-.28,.02);A.rotation.y=Fi/2,mn(T,[-.09,-.28,.02],[.09,-.28,.02],.025,g);for(let H=0;H<12;H++){let ee=H*Fi/6;mn(A,[0,0,0],[.09*Math.cos(ee),.09*Math.sin(ee),0],.0035,g)}let b=cs(T);pi(b,.325,.022,.36,.011,g,0,-.075,0);for(let H of[-1,1])mn(T,[H*.068,-.279,.02],[H*.107,-.085,-.101],.012,g),pi(b,.013,.136,.48,.006,g,.188*H,-.008,0).rotation.z=-H*.38,pi(b,.378,.121,.011,.005,g,0,-.011,.205*H).rotation.x=H*.44,mn(b,[H*.216,.058,-.243],[H*.216,.058,.243],.007,f),mn(b,[-.218,.058,H*.24],[.218,.058,H*.24],.007,f),mn(T,[H*.072,-.28,.03],[H*.208,.07,-.71],.017,x),mn(T,[H*.073,-.277,.03],[H*.13,-.078,.165],.012,g);let{cold:M,lid:P,ice:F}=fd(r.pack,{box:pi,rod:mn,metal:g,steel:f,mat:Yn,shadow:Fr}),U=H=>{m.roughness=.47-.112*qn(H,.11,.92)};this.carrier={pack:r.pack,lid:P,ice:F,trough:b,pad:ld(b,{box:pi,mat:Yn}),tray:T,tyre:A,cold:M,nuts:S,fruitGroup:I,chill:U},Pd(this,{rod:mn,wood:x,mat:Yn,shadow:Fr,skin:m});let B=p("unfold",3.5,.93,.42);Nd(this,{box:pi,metal:g,wood:x,rod:mn,steel:f,shadow:Fr,mat:Yn}),Fd(this,{box:pi,rod:mn,tor:Fh,mat:Yn,steel:f});let Z=cs(B);this.foldingTable=Z;let G=Fr(B,.582,-.0281);G.scale.set(1.23,1.16,1);let q=[],{gear:k,cover:oe}=this.gear,z=[],te=[];for(let H of[-1,1]){let ee=cs(Z);z.push(ee);for(let ve=0;ve<8;ve++)Uf(pi(ee,.099,.037,.31,.003,x,(ve-3.5)*.102,0,.158*H),ve,H);for(let ve of[-.28,.28])mn(ee,[ve-.025,0,0],[ve+.025,0,0],.013,d);for(let ve of[-.23,.23]){let Ie=cs(Z,0,-.361,ve+H*.019);pi(Ie,.048,.838,.036,.004,x),mn(Ie,[0,0,-.027],[0,0,.027],.012,d),te.push([Ie,H]),q.push(Fr(B,.078,-.028))}}let Me=(Rn-.037-.03)/2,be=.25,V=.79;for(let H=0;H<30;H++){let ee=(be+V)*.5;hi(te[0][0].children[0].geometry,Yx().setFromAxisAngle(Lo(0,0,1),ee))>Me+.03?be=ee:V=ee}let J=(be+V)/2;this.openTable=()=>{z[1].rotation.x=0,z[1].position.y=0,te.forEach(([H,ee])=>{H.rotation.z=ee*J,H.position.y=Me-.743,H.position.z=Math.sign(H.position.z)*.22+ee*.019})},this.unfold=H=>{let ee=H-In;Z.parent!==B&&B.add(Z);let ve=qn(ee,1.36,2.36),Ie=qn(ee,2.34,3.01),Pe=qn(ee,.42,1.53),Oe=this.turn.lift,D=.126*Oe,$=.161*Oe;this.aperture=.00135,this.setTable(ee,D,$),B.add(k);let C=Lo(0,li,Er).applyQuaternion(this.truck.quaternion).add(this.truck.position),ge=qn(H,.42,1.42),re=qn(ee,1.34,2.24),Ae=1.231;k.position.set(C.x*(1-ge)-1.17*re,C.y+(Ae-C.y)*qn(H,0,.52)-(Ae+.028)*qn(H,1.33,In),C.z*(1-ge)+.075*Math.sin(Fi*ge)),k.rotation.y=-Fi/2*(1-qn(H,.62,1.53)),oe.rotation.x=-1.79*qn(ee,0,.63),Z.position.y=.234+.809*Pe-.3*Ie+D,Z.position.z=.154*(1-ve),Z.visible=ee>=0,this.stageService(ee,D,$),this.placeScene(!0),z[1].rotation.x=-Fi*(1-ve),z[1].position.y=.038*(1-ve),G.material.opacity=(.54+.38*Ie)*(1-.7*Oe);let L=.419,W=.024;te.forEach(([j,E],w)=>{let X=qn(ee,1.57,2.45);j.rotation.z=E*(Fi/2+(J-Fi/2)*X),j.position.y=-.051+(Me-.743+.051)*X,j.position.z=Math.sign(j.position.z)*(.048+.172*X)+E*.019,q[w].position.set(E*(L*Math.sin(J)-W*Math.cos(J)),-.028,j.position.z),q[w].material.opacity=Ie*(1-Oe)})},Yd(this,{group:cs,add:ls,mat:Yn,box:pi,rod:mn,tor:Fh,shadow:Fr,wood:x,steel:f,skin:m,setup:p,coir:y});for(let H of[T,M,Z,k,v,this.roots.bench.root])H.traverse(ee=>{!ee.isMesh||ee.material?.transparent||(ee.castShadow=!0,ee.receiveShadow=!0)});this.now=performance.now(),this.resize()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.soft?146e3:225e4;this.r.setPixelRatio(Math.min(2.5,devicePixelRatio,Math.sqrt(n/(e*t)))),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prepare(e){let t=e==="bay",n=e==="orchard",s=e==="drive",r=e==="bench";this.roots.arrival.root.position.set(0,0,0),e==="orchard"&&this.unloadTruck(),this.scene.fog??=new oo(16771269,.018),this.mode=e;for(let[c,l]of Object.entries(this.roots))l.root.visible=c===e;if(!t&&!n&&!s){this.dressCurb();let c=this.roots.arrival.root;c.visible=!0,c.position.y=r?-Rn:0,e!=="arrival"&&this.park()}e==="bench"&&this.turn.reset(this.destination||0),this.placeScene(e==="bench"),this.cam.fov=36,this.cam.near=t?.007:n?.025:s||e==="arrival"?.125:r?.013:.045,this.cam.far=t?308:n?295:s?115:49,this.cam.updateProjectionMatrix(),this.scene.fog=new oo(16771269,t?.008:n?.018:s?.0071:.027);let o=t?16:n?2.5:r?.57:2.2,a=this.sun;Object.assign(a.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:.1,far:o*6+10}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=o*.00135,a.position.set(-o*1.3,o*2.1,-o*.92),a.intensity=t?3:3.28,r&&a.position.set(-1.04,1.35,.46),this.weather.sky.scale.setScalar(this.cam.far*.79)}show(e,t,n=0){this.time=t;let s=performance.now(),r=this.frameClock==null?(s-this.now)*.001:1/30;this.weather.clock.value=this.frameClock??this.weather.clock.value+Math.min(.15,r),this.now=s;let{height:o,distance:a,aim:c}=this.roots[e];if(this.cam.position.set(0,o,a*Math.max(1,.56/this.cam.aspect)),this.cam.lookAt(0,c,0),this.distance=a,this.aperture=e==="bay"?0:.0025,this[e](t,n),this.dynamics.step(e,t,r),e==="orchard"){let l=this.carrier.tray.parent.position.z;this.sun.target.position.set(0,.64,l),this.sun.position.set(-3.25,5.25,l-2.3)}else if(e==="drive"||e==="arrival"||e==="unfold"){let l=this.truck.position;if(this.sun.target.position.set(l.x,l.y,l.z),this.sun.position.copy(l).add(new N(-3.25,4.61,-2.3)),e==="unfold"){let h=qn(t,1,4);this.sun.target.position.multiplyScalar(1-h),this.sun.position.lerp(new N(-2.86,4.62,-2.024),h)}}else this.sun.target.position.set(0,0,0);this.weather.sky.position.copy(this.cam.position),this.expose?this.expose(this):this.r.render(this.scene,this.cam)}};var f0={};function Fs(i,e,t,n,s=0){let r=Math.round(t*30),o=Math.round(n*30);f0[i]={id:i,mode:e,start:r,stop:o,frames:o-r,choice:s}}for(let i=0;i<5;i++)Fs("miami-"+i,"bay",0,4.65,i);Fs("grove","orchard",-2.72,0);for(let i=0;i<3;i++){let e=i*23.76;Fs("open-"+i,"bench",e,e+10.32),Fs("taste-"+i,"bench",e+10.32,e+17.72),Fs("strain-"+i,"bench",e+17.72,e+23.76)}Fs("seal","bench",71.28,74.28);for(let i=0;i<3;i++)Fs(["home","gym","yoga"][i],"finish",74.28,78.48,i);Math.random=It(67918);window.spec=f0;window.ready=(async()=>{let i=document.querySelector("canvas"),e=await u0.load(i,document.body);e.lot=e0(1)[0];let t=e.r.getContext();return e.sun.shadow.mapSize.set(2048,2048),e.r.shadowMap.enabled=!0,e.r.setPixelRatio(1),e.r.setSize(1080,1920,!1),e.cam.aspect=9/16,window.frame=(n,s)=>{let r=f0[n],o=s/30,a=r?r.mode==="finish"?"bench":r.mode:["pick","walk","pack"].includes(n)?"orchard":n,c=r?(r.start+s)/30:n==="walk"?Hl+o*(6.5-2.61)/Cs:n==="pack"?6.5+Ds+o:o;return e.zone=a==="bay"?r.choice:4,e.focus=1,e.cutting=n==="pick",e.approachAt=12,e.destination=0,e.mode!==a&&e.prepare(a),e.destination=r?.mode==="finish"?r.choice:0,e.ending=Math.max(0,c-Io),e.frameClock=c+5,e.show(a,Math.min(c,Io),e.ending),i.toDataURL("image/jpeg",.977).split(",")[1]},t.getParameter(t.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL)})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
