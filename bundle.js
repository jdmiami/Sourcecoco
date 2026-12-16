(()=>{var Us={};function Fs(i,e,t,n,s=0){let r=Math.round(t*30),o=Math.round(n*30);Us[i]={id:i,mode:e,start:r,stop:o,frames:o-r,choice:s}}for(let i=0;i<5;i++)Fs("miami-"+i,"bay",0,4.65,i);Fs("grove","orchard",-2.72,0);for(let i=0;i<3;i++){let e=i*23.76;Fs("open-"+i,"bench",e,e+10.32),Fs("taste-"+i,"bench",e+10.32,e+17.72),Fs("strain-"+i,"bench",e+17.72,e+23.76)}Fs("seal","bench",71.28,73.38);for(let i=0;i<3;i++)Fs(["home","gym","yoga"][i],"finish",73.38,77.58,i);function Pu(i,e){return[Us["miami-"+i],Us.grove,...Object.values(Us).filter(t=>t.mode==="bench"||t.mode==="finish"&&t.choice===e)]}function Lu(i,e,t,n,s,r=0){let o=Math.round(30*e),a;if(i==="bay"&&e>=0&&(a="miami-"+t),i==="orchard"&&e<0&&(a="grove"),i==="bench"){if(e>=73.38-1e-7)return!s||r>=4.2?null:{shot:Us[["home","gym","yoga"][n]],local:r};if(!s&&e>=71.28-1e-7)return null;let l=Object.values(Us).find(h=>h.mode==="bench"&&o>=h.start&&o<h.stop);if(!l||l.id==="seal"&&!s)return null;a=l.id}if(!a)return null;let c=Us[a];return{shot:c,local:Math.max(0,e-c.start/30)}}function Du(i){let e=[0,1].map(()=>{let m=document.createElement("video");return m.muted=!0,m.playsInline=!0,m.preload="auto",m.disablePictureInPicture=!0,m.className="sceneClip",m.setAttribute("aria-hidden","true"),i.after(m),m}),t=()=>innerWidth/innerHeight<=.63&&innerWidth/innerHeight>=.415&&!navigator.connection?.saveData&&!matchMedia("(prefers-reduced-motion: reduce)").matches,n=new Set,s,r=[],o="",a=-1,c=0,l=-1,h=0,u=0;for(let m of e)m.onerror=()=>{m.error&&m.dataset.clip&&n.add(m.dataset.clip)};function f(m){if(!t()||!m||m.startsWith("taste-")||n.has(m))return;let p=e.find(v=>v.dataset.clip===m);return p||(p=e.find(v=>v!==s),p.dataset.clip=m,p.src="clips/"+m+".mp4",p.load()),p}function d(){s&&(s.pause(),s.style.opacity="0",s=null,delete i.dataset.clip)}function g(m,p,v,y=!1,_=0){let C=t()&&Lu(m,p,v.zone,v.destination,y,_);if(!C)return d(),!1;let{shot:A,local:S}=C,w=f(A.id);if(!w)return d(),!1;if(s!==w){d(),s=w,a=-1,c=performance.now(),l=-1,h=0,u=c;let I=v.zone+"-"+v.destination;I!==o&&(r=Pu(v.zone,v.destination),o=I);let U=r.slice(r.indexOf(A)+1).find(B=>!B.id.startsWith("taste-"));U&&A.id!=="grove"&&f(U.id)}let M=performance.now(),b=S-w.currentTime;return a<0&&w.readyState>=1&&!w.seeking&&Math.abs(b)>.28&&w.seekable.length&&w.seekable.end(0)>=S&&(a=M,w.currentTime=S),w.paused&&!w.ended&&!document.hidden&&w.play().catch(I=>{I.name==="NotAllowedError"&&n.add(A.id)}),w.readyState>=2&&!w.seeking&&!w.paused&&Math.abs(b)<.28?(l<0&&(l=M,h=w.currentTime,u=M,w.style.opacity="1",i.dataset.clip=A.id),!0):M-c<380||a>=0&&M-a<170?!0:(l=-1,w.style.opacity="0",delete i.dataset.clip,!1)}document.addEventListener("visibilitychange",()=>{document.hidden&&s?.pause()});function x(m){if(!s||document.hidden||!m||s.ended)return m;let p=performance.now();if(l<0)return p-c<350?0:m;let v=s.currentTime-h;return v>1e-4?(h=s.currentTime,u=p,Math.min(1,v)):p-u<210?0:m}return{prime:f,present:g,hide:d,delta:x}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var t1=0,Nu=1,n1=2;var sd=1,Kl=2,zi=3,bi=0,cn=1,St=2,ms=0,Cr=1,Uu=2,Fu=3,Ou=4,i1=5,Ws=100,s1=101,r1=102,o1=103,a1=104,c1=200,l1=201,h1=202,u1=203,Lc=204,Dc=205,f1=206,d1=207,p1=208,m1=209,g1=210,x1=211,_1=212,y1=213,v1=214,Nc=0,Uc=1,Fc=2,Dr=3,Oc=4,Bc=5,zc=6,kc=7,jl=0,M1=1,b1=2,gs=0,S1=1,w1=2,T1=3,Jl=4,A1=5,E1=6,R1=7,Bu="attached",C1="detached",rd=300,Nr=301,Ur=302,Vc=303,Hc=304,w0=306,Wi=1e3,Vi=1001,Uo=1002,vn=1003,Ql=1004;var Ar=1005;var Pn=1006,Ro=1007;var Mi=1008;var Xi=1009,od=1010,ad=1011,Fo=1012,eh=1013,qi=1014,mi=1015,er=1016,th=1017,nh=1018,Fr=1020,cd=35902,ld=1021,hd=1022,$n=1023,ud=1024,fd=1025,Ir=1026,Or=1027,ih=1028,sh=1029,dd=1030,rh=1031;var oh=1033,Xa=33776,qa=33777,Ya=33778,Za=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,$c=37496,Kc=37808,jc=37809,Jc=37810,Qc=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,$a=36492,hl=36494,ul=36495,pd=36283,fl=36284,dl=36285,pl=36286;var Br=2300,zr=2301,j0=2302,zu=2400,ku=2401,Vu=2402,I1=2500;var md=0,T0=1,jo=2,P1=3200,L1=3201;var ah=0,D1=1,ds="",Mt="srgb",Mn="srgb-linear",A0="linear",Rt="srgb";var ur=7680;var Hu=519,N1=512,U1=513,F1=514,gd=515,O1=516,B1=517,z1=518,k1=519,ml=35044,tr=35048;var Gu="300 es",Hi=2e3,Ka=2001,xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,Co=Math.PI/180,kr=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function an(i,e,t){return Math.max(e,Math.min(t,i))}function ch(i,e){return(i%e+e)%e}function V1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function H1(i,e,t){return i!==e?(t-i)/(e-i):0}function Io(i,e,t){return(1-t)*i+t*e}function G1(i,e,t,n){return Io(i,e,1-Math.exp(-t*n))}function W1(i,e=1){return e-Math.abs(ch(i,e*2)-e)}function X1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function q1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Y1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Z1(i,e){return i+Math.random()*(e-i)}function $1(i){return i*(.5-Math.random())}function K1(i){i!==void 0&&(Wu=i);let e=Wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function j1(i){return i*Co}function J1(i){return i*kr}function Q1(i){return(i&i-1)===0&&i!==0}function em(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ji={DEG2RAD:Co,RAD2DEG:kr,generateUUID:Kn,clamp:an,euclideanModulo:ch,mapLinear:V1,inverseLerp:H1,lerp:Io,damp:G1,pingpong:W1,smoothstep:X1,smootherstep:q1,randInt:Y1,randFloat:Z1,randFloatSpread:$1,seededRandom:K1,degToRad:j1,radToDeg:J1,isPowerOfTwo:Q1,ceilPowerOfTwo:em,floorPowerOfTwo:tm,setQuaternionFromProperEuler:nm,normalize:Tt,denormalize:pi},Ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],C=s[2],A=s[5],S=s[8];return r[0]=o*x+a*v+c*C,r[3]=o*m+a*y+c*A,r[6]=o*p+a*_+c*S,r[1]=l*x+h*v+u*C,r[4]=l*m+h*y+u*A,r[7]=l*p+h*_+u*S,r[2]=f*x+d*v+g*C,r[5]=f*m+d*y+g*A,r[8]=f*p+d*_+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(J0.makeScale(e,t)),this}rotate(e){return this.premultiply(J0.makeRotation(-e)),this}translate(e,t){return this.premultiply(J0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},J0=new ct;function xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function im(){let i=Oo("canvas");return i.style.display="block",i}var Xu={};function Ao(i){i in Xu||(Xu[i]=!0,console.warn(i))}function sm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function om(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Rt&&(i.r=Gi(i.r),i.g=Gi(i.g),i.b=Gi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ds?A0:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qu=[.64,.33,.3,.6,.15,.06],Yu=[.2126,.7152,.0722],Zu=[.3127,.329],$u=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[Mn]:{primaries:qu,whitePoint:Zu,transfer:A0,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:Yu,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:qu,whitePoint:Zu,transfer:Rt,toXYZ:$u,fromXYZ:Ku,luminanceCoefficients:Yu,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});var fr,gl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fr===void 0&&(fr=Oo("canvas")),fr.width=e.width,fr.height=e.height;let n=fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,ja=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Q0(s[o].image)):r.push(Q0(s[o]))}else r=Q0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Q0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cm=0,ln=class i extends xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Pn,o=Mi,a=$n,c=Xi,l=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Kn(),this.name="",this.source=new ja(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=rd;ln.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(d+1)/2,C=(p+1)/2,A=(h+f)/4,S=(u+x)/4,w=(g+m)/4;return y>_&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=S/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=S/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends xs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ja(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ja=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),A=Math.atan2(C,p*v);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ec.copy(this).projectOnVector(e),this.sub(ec)}reflect(e){return this.sub(ec.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new N,ju=new lt,jn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),ga.subVectors(this.max,_o),dr.subVectors(e.a,_o),pr.subVectors(e.b,_o),mr.subVectors(e.c,_o),as.subVectors(pr,dr),cs.subVectors(mr,pr),Os.subVectors(dr,mr);let t=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Os.z,Os.y,as.z,0,-as.x,cs.z,0,-cs.x,Os.z,0,-Os.x,-as.y,as.x,0,-cs.y,cs.x,0,-Os.y,Os.x,0];return!tc(t,dr,pr,mr,ga)||(t=[1,0,0,0,1,0,0,0,1],!tc(t,dr,pr,mr,ga))?!1:(xa.crossVectors(as,cs),t=[xa.x,xa.y,xa.z],tc(t,dr,pr,mr,ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Di=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,ma=new jn,dr=new N,pr=new N,mr=new N,as=new N,cs=new N,Os=new N,_o=new N,ga=new N,xa=new N,Bs=new N;function tc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var lm=new jn,yo=new N,nc=new N,Vn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(nc)),this.expandByPoint(yo.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ni=new N,ic=new N,_a=new N,ls=new N,sc=new N,ya=new N,rc=new N,Vr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ic.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ic);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_a),a=ls.dot(this.direction),c=-ls.dot(_a),l=ls.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ic).addScaledVector(_a,f),d}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){sc.subVectors(t,e),ya.subVectors(n,e),rc.crossVectors(sc,ya);let o=this.direction.dot(rc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);let c=a*this.direction.dot(ya.crossVectors(ls,ya));if(c<0)return null;let l=a*this.direction.dot(sc.cross(ls));if(l<0||c+l>o)return null;let h=-a*ls.dot(rc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,um)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),hs.crossVectors(n,zn),hs.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),hs.crossVectors(n,zn)),hs.normalize(),va.crossVectors(zn,hs),s[0]=hs.x,s[4]=va.x,s[8]=zn.x,s[1]=hs.y,s[5]=va.y,s[9]=zn.y,s[2]=hs.z,s[6]=va.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],C=n[15],A=s[0],S=s[4],w=s[8],M=s[12],b=s[1],I=s[5],U=s[9],B=s[13],k=s[2],$=s[6],W=s[10],G=s[14],H=s[3],de=s[7],z=s[11],L=s[15];return r[0]=o*A+a*b+c*k+l*H,r[4]=o*S+a*I+c*$+l*de,r[8]=o*w+a*U+c*W+l*z,r[12]=o*M+a*B+c*G+l*L,r[1]=h*A+u*b+f*k+d*H,r[5]=h*S+u*I+f*$+d*de,r[9]=h*w+u*U+f*W+d*z,r[13]=h*M+u*B+f*G+d*L,r[2]=g*A+x*b+m*k+p*H,r[6]=g*S+x*I+m*$+p*de,r[10]=g*w+x*U+m*W+p*z,r[14]=g*M+x*B+m*G+p*L,r[3]=v*A+y*b+_*k+C*H,r[7]=v*S+y*I+_*$+C*de,r[11]=v*w+y*U+_*W+C*z,r[15]=v*M+y*B+_*G+C*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,A=t*v+n*y+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=v*S,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*S,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*S,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*S,e[4]=y*S,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*S,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*S,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*S,e[8]=_*S,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*S,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*S,e[12]=C*S,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*S,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*S,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=c*l,y=c*h,_=c*u,C=n.x,A=n.y,S=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+_)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+y)*S,s[9]=(m-v)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),a=gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let l=1/r,h=1/o,u=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Hi){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Hi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ka)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h,g,x;if(a===Hi)g=(o+r)*u,x=-2*u;else if(a===Ka)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new N,fi=new tt,hm=new N(0,0,0),um=new N(1,1,1),hs=new N,va=new N,zn=new N,Ju=new tt,Qu=new lt,Xt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xt.DEFAULT_ORDER="XYZ";var Qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,ef=new N,xr=new lt,Ui=new tt,Ma=new N,vo=new N,dm=new N,pm=new lt,tf=new N(1,0,0),nf=new N(0,1,0),sf=new N(0,0,1),rf={type:"added"},mm={type:"removed"},_r={type:"childadded",child:null},oc={type:"childremoved",child:null},wt=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Xt,n=new lt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new ct}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(tf,e)}rotateY(e){return this.rotateOnAxis(nf,e)}rotateZ(e){return this.rotateOnAxis(sf,e)}translateOnAxis(e,t){return ef.copy(e).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tf,e)}translateY(e){return this.translateOnAxis(nf,e)}translateZ(e){return this.translateOnAxis(sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(vo,Ma,this.up):Ui.lookAt(Ma,vo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Ui),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rf),_r.child=e,this.dispatchEvent(_r),_r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rf),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};wt.DEFAULT_UP=new N(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new N,Fi=new N,ac=new N,Oi=new N,yr=new N,vr=new N,of=new N,cc=new N,lc=new N,hc=new N,uc=new vt,fc=new vt,dc=new vt,Xs=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Fi.subVectors(n,t),ac.subVectors(e,t);let o=di.dot(di),a=di.dot(Fi),c=di.dot(ac),l=Fi.dot(Fi),h=Fi.dot(ac),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Oi.x),c.addScaledVector(o,Oi.y),c.addScaledVector(a,Oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uc,r.x),o.addScaledVector(fc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Fi.subVectors(e,t),di.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),di.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),vr.subVectors(r,n),cc.subVectors(e,n);let c=yr.dot(cc),l=vr.dot(cc);if(c<=0&&l<=0)return t.copy(n);lc.subVectors(e,s);let h=yr.dot(lc),u=vr.dot(lc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(yr,o);hc.subVectors(e,r);let d=yr.dot(hc),g=vr.dot(hc);if(g>=0&&d<=g)return t.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(vr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return of.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(of,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(yr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},ba={h:0,s:0,l:0};function pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=ch(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pc(o,r,e+1/3),this.g=pc(o,r,e),this.b=pc(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=_d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return mt.fromWorkingColorSpace(yn.copy(this),e),Math.round(an(yn.r*255,0,255))*65536+Math.round(an(yn.g*255,0,255))*256+Math.round(an(yn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Mt){mt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ba);let n=Io(us.h,ba.h,t),s=Io(us.s,ba.s,t),r=Io(us.l,ba.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ve;Ve.NAMES=_d;var gm=0,Ln=class extends xs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Kn(),this.name="",this.blending=Cr,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lc,this.blendDst=Dc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lc&&(n.blendSrc=this.blendSrc),this.blendDst!==Dc&&(n.blendDst=this.blendDst),this.blendEquation!==Ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nt=class extends Ln{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new N,Sa=new Ie,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ml&&(e.usage=this.usage),e}};var e0=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var t0=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},xm=0,Zn=new tt,mc=new wt,Mr=new N,kn=new jn,Mo=new jn,on=new N,xt=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xd(e)?t0:e0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(kn.min,Mo.min),kn.expandByPoint(on),on.addVectors(kn.max,Mo.max),kn.expandByPoint(on)):(kn.expandByPoint(Mo.min),kn.expandByPoint(Mo.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(e,l),on.add(Mr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new N,c[w]=new N;let l=new N,h=new N,u=new N,f=new Ie,d=new Ie,g=new Ie,x=new N,m=new N;function p(w,M,b){l.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[w].add(x),a[M].add(x),a[b].add(x),c[w].add(m),c[M].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let w=0,M=v.length;w<M;++w){let b=v[w],I=b.start,U=b.count;for(let B=I,k=I+U;B<k;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new N,_=new N,C=new N,A=new N;function S(w){C.fromBufferAttribute(s,w),A.copy(C);let M=a[w];y.copy(M),y.sub(C.multiplyScalar(C.dot(M))).normalize(),_.crossVectors(A,M);let I=_.dot(c[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,I)}for(let w=0,M=v.length;w<M;++w){let b=v[w],I=b.start,U=b.count;for(let B=I,k=I+U;B<k;B+=3)S(e.getX(B+0)),S(e.getX(B+1)),S(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},af=new tt,zs=new Vr,wa=new Vn,cf=new N,Ta=new N,Aa=new N,Ea=new N,gc=new N,Ra=new N,lf=new N,Ca=new N,ft=class extends wt{constructor(e=new xt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(gc.fromBufferAttribute(u,e),o?Ra.addScaledVector(gc,h):Ra.addScaledVector(gc.sub(t),h))}t.add(Ra)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(wa.containsPoint(zs.origin)===!1&&(zs.intersectSphere(wa,cf)===null||zs.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(af.copy(r).invert(),zs.copy(e.ray).applyMatrix4(af),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=y;_<C;_+=3){let A=a.getX(_),S=a.getX(_+1),w=a.getX(_+2);s=Ia(this,p,e,n,l,h,u,A,S,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Ia(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,C=y;_<C;_+=3){let A=_,S=_+1,w=_+2;s=Ia(this,p,e,n,l,h,u,A,S,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Ia(this,o,e,n,l,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _m(i,e,t,n,s,r,o,a){let c;if(e.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===bi,a),c===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ca);return l<t.near||l>t.far?null:{distance:l,point:Ca.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ta),i.getVertexPosition(c,Aa),i.getVertexPosition(l,Ea);let h=_m(i,e,t,n,Ta,Aa,Ea,lf);if(h){let u=new N;Xs.getBarycoord(lf,Ta,Aa,Ea,u),s&&(h.uv=Xs.getInterpolatedAttribute(s,a,c,l,u,new Ie)),r&&(h.uv1=Xs.getInterpolatedAttribute(r,a,c,l,u,new Ie)),o&&(h.normal=Xs.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};Xs.getNormal(Ta,Aa,Ea,f.normal),h.face=f,h.barycoord=u}return h}var wn=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(x,m,p,v,y,_,C,A,S,w,M){let b=_/S,I=C/w,U=_/2,B=C/2,k=A/2,$=S+1,W=w+1,G=0,H=0,de=new N;for(let z=0;z<W;z++){let L=z*I-B;for(let ee=0;ee<$;ee++){let ne=ee*b-U;de[x]=ne*v,de[m]=L*y,de[p]=k,l.push(de.x,de.y,de.z),de[x]=0,de[m]=0,de[p]=A>0?1:-1,h.push(de.x,de.y,de.z),u.push(ee/S),u.push(1-z/w),G+=1}}for(let z=0;z<w;z++)for(let L=0;L<S;L++){let ee=f+L+$*z,ne=f+L+$*(z+1),O=f+(L+1)+$*(z+1),q=f+(L+1)+$*z;c.push(ee,ne,q),c.push(ne,O,q),H+=6}a.addGroup(d,H,M),d+=H,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Hr(i[t]);for(let s in n)e[s]=n[s]}return e}function ym(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var vm={clone:Hr,merge:Sn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends Ln{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gr=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fs=new N,hf=new Ie,uf=new Ie,tn=class extends Gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,hf,uf),t.subVectors(uf,hf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,Sr=1,yl=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(br,Sr,e,t);s.layers=this.layers,this.add(s);let r=new tn(br,Sr,e,t);r.layers=this.layers,this.add(r);let o=new tn(br,Sr,e,t);o.layers=this.layers,this.add(o);let a=new tn(br,Sr,e,t);a.layers=this.layers,this.add(a);let c=new tn(br,Sr,e,t);c.layers=this.layers,this.add(c);let l=new tn(br,Sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},n0=class extends ln{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Nr,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vl=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new n0(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Pn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ms});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Pn),new yl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},xc=new N,Sm=new N,wm=new ct,ki=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xc.subVectors(n,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wm.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Vn,Pa=new N,Bo=class{constructor(e=new ki,t=new ki,n=new ki,s=new ki,r=new ki,o=new ki){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+o,f+h,m+g,_+v).normalize(),n[3].setComponents(c-o,f-h,m-g,_-v).normalize(),n[4].setComponents(c-a,f-u,m-x,_-y).normalize(),t===Hi)n[5].setComponents(c+a,f+u,m+x,_+y).normalize();else if(t===Ka)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ft=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),C=v+1+l*(p+1),A=v+1+l*p;d.push(y,_,A),d.push(_,C,A)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n2="gl_FragColor = linearToOutputTexel( gl_FragColor );",i2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s2=`#ifdef USE_ENVMAP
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
#endif`,r2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,o2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c2=`#ifdef USE_ENVMAP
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
#endif`,l2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d2=`#ifdef USE_GRADIENTMAP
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
}`,p2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x2=`uniform bool receiveShadow;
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
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,y2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S2=`PhysicalMaterial material;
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
#endif`,w2=`struct PhysicalMaterial {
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
}`,T2=`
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
#endif`,A2=`#if defined( RE_IndirectDiffuse )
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
#endif`,E2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U2=`#if defined( USE_POINTS_UV )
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
#endif`,F2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V2=`#ifdef USE_MORPHTARGETS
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
#endif`,H2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z2=`#ifdef USE_NORMALMAP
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
#endif`,$2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h3=`float getShadowMask() {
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
}`,u3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f3=`#ifdef USE_SKINNING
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
#endif`,d3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p3=`#ifdef USE_SKINNING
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
#endif`,m3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y3=`#ifdef USE_TRANSMISSION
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
#endif`,v3=`#ifdef USE_TRANSMISSION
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
#endif`,M3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A3=`uniform sampler2D t2D;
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,C3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P3=`#include <common>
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
}`,L3=`#if DEPTH_PACKING == 3200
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
}`,D3=`#define DISTANCE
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
}`,N3=`#define DISTANCE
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
}`,U3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O3=`uniform float scale;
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
}`,B3=`uniform vec3 diffuse;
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
}`,z3=`#include <common>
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
}`,k3=`uniform vec3 diffuse;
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
}`,V3=`#define LAMBERT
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
}`,H3=`#define LAMBERT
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
}`,G3=`#define MATCAP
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
}`,W3=`#define MATCAP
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
}`,X3=`#define NORMAL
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
}`,q3=`#define NORMAL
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
}`,Y3=`#define PHONG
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
}`,Z3=`#define PHONG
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
}`,$3=`#define STANDARD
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
}`,K3=`#define STANDARD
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
}`,j3=`#define TOON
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
}`,J3=`#define TOON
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
}`,Q3=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Am,alphahash_pars_fragment:Em,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Im,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Om,bsdfs:Bm,iridescence_fragment:zm,bumpmap_pars_fragment:km,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:qm,color_pars_vertex:Ym,color_vertex:Zm,common:$m,cube_uv_reflection_fragment:Km,defaultnormal_vertex:jm,displacementmap_pars_vertex:Jm,displacementmap_vertex:Qm,emissivemap_fragment:e2,emissivemap_pars_fragment:t2,colorspace_fragment:n2,colorspace_pars_fragment:i2,envmap_fragment:s2,envmap_common_pars_fragment:r2,envmap_pars_fragment:o2,envmap_pars_vertex:a2,envmap_physical_pars_fragment:_2,envmap_vertex:c2,fog_vertex:l2,fog_pars_vertex:h2,fog_fragment:u2,fog_pars_fragment:f2,gradientmap_pars_fragment:d2,lightmap_pars_fragment:p2,lights_lambert_fragment:m2,lights_lambert_pars_fragment:g2,lights_pars_begin:x2,lights_toon_fragment:y2,lights_toon_pars_fragment:v2,lights_phong_fragment:M2,lights_phong_pars_fragment:b2,lights_physical_fragment:S2,lights_physical_pars_fragment:w2,lights_fragment_begin:T2,lights_fragment_maps:A2,lights_fragment_end:E2,logdepthbuf_fragment:R2,logdepthbuf_pars_fragment:C2,logdepthbuf_pars_vertex:I2,logdepthbuf_vertex:P2,map_fragment:L2,map_pars_fragment:D2,map_particle_fragment:N2,map_particle_pars_fragment:U2,metalnessmap_fragment:F2,metalnessmap_pars_fragment:O2,morphinstance_vertex:B2,morphcolor_vertex:z2,morphnormal_vertex:k2,morphtarget_pars_vertex:V2,morphtarget_vertex:H2,normal_fragment_begin:G2,normal_fragment_maps:W2,normal_pars_fragment:X2,normal_pars_vertex:q2,normal_vertex:Y2,normalmap_pars_fragment:Z2,clearcoat_normal_fragment_begin:$2,clearcoat_normal_fragment_maps:K2,clearcoat_pars_fragment:j2,iridescence_pars_fragment:J2,opaque_fragment:Q2,packing:e3,premultiplied_alpha_fragment:t3,project_vertex:n3,dithering_fragment:i3,dithering_pars_fragment:s3,roughnessmap_fragment:r3,roughnessmap_pars_fragment:o3,shadowmap_pars_fragment:a3,shadowmap_pars_vertex:c3,shadowmap_vertex:l3,shadowmask_pars_fragment:h3,skinbase_vertex:u3,skinning_pars_vertex:f3,skinning_vertex:d3,skinnormal_vertex:p3,specularmap_fragment:m3,specularmap_pars_fragment:g3,tonemapping_fragment:x3,tonemapping_pars_fragment:_3,transmission_fragment:y3,transmission_pars_fragment:v3,uv_pars_fragment:M3,uv_pars_vertex:b3,uv_vertex:S3,worldpos_vertex:w3,background_vert:T3,background_frag:A3,backgroundCube_vert:E3,backgroundCube_frag:R3,cube_vert:C3,cube_frag:I3,depth_vert:P3,depth_frag:L3,distanceRGBA_vert:D3,distanceRGBA_frag:N3,equirect_vert:U3,equirect_frag:F3,linedashed_vert:O3,linedashed_frag:B3,meshbasic_vert:z3,meshbasic_frag:k3,meshlambert_vert:V3,meshlambert_frag:H3,meshmatcap_vert:G3,meshmatcap_frag:W3,meshnormal_vert:X3,meshnormal_frag:q3,meshphong_vert:Y3,meshphong_frag:Z3,meshphysical_vert:$3,meshphysical_frag:K3,meshtoon_vert:j3,meshtoon_frag:J3,points_vert:Q3,points_frag:eg,shadow_vert:tg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},Fe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},vi={basic:{uniforms:Sn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Sn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Sn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Sn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Sn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Sn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Sn([Fe.points,Fe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Sn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Sn([Fe.common,Fe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Sn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Sn([Fe.sprite,Fe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Sn([Fe.common,Fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Sn([Fe.lights,Fe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};vi.physical={uniforms:Sn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var La={r:0,b:0,g:0},Vs=new Xt,rg=new tt;function og(i,e,t,n,s,r,o){let a=new Ve(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,_=g(v);_===null?p(a,c):_&&_.isColor&&(p(_,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===w0)?(h===void 0&&(h=new ft(new wn(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:Hr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vs.copy(y.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(Vs)),h.material.toneMapped=mt.getTransfer(_.colorSpace)!==Rt,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new Ft(2,2),new Ht({name:"BackgroundMaterial",uniforms:Hr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(La,yd(i)),n.buffers.color.setClear(La.r,La.g,La.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m}}function ag(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,I,U,B,k){let $=!1,W=u(B,U,I);r!==W&&(r=W,l(r.object)),$=d(b,B,U,k),$&&g(b,B,U,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(b,I,U,B),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,I,U){let B=U.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let $=k[I.id];$===void 0&&($={},k[I.id]=$);let W=$[B];return W===void 0&&(W=f(c()),$[B]=W),W}function f(b){let I=[],U=[],B=[];for(let k=0;k<t;k++)I[k]=0,U[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,I,U,B){let k=r.attributes,$=I.attributes,W=0,G=U.getAttributes();for(let H in G)if(G[H].location>=0){let z=k[H],L=$[H];if(L===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(L=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(L=b.instanceColor)),z===void 0||z.attribute!==L||L&&z.data!==L.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function g(b,I,U,B){let k={},$=I.attributes,W=0,G=U.getAttributes();for(let H in G)if(G[H].location>=0){let z=$[H];z===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(z=b.instanceColor));let L={};L.attribute=z,z&&z.data&&(L.data=z.data),k[H]=L,W++}r.attributes=k,r.attributesNum=W,r.index=B}function x(){let b=r.newAttributes;for(let I=0,U=b.length;I<U;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let U=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;U[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),k[b]!==I&&(i.vertexAttribDivisor(b,I),k[b]=I)}function v(){let b=r.newAttributes,I=r.enabledAttributes;for(let U=0,B=I.length;U<B;U++)I[U]!==b[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function y(b,I,U,B,k,$,W){W===!0?i.vertexAttribIPointer(b,I,U,k,$):i.vertexAttribPointer(b,I,U,B,k,$)}function _(b,I,U,B){x();let k=B.attributes,$=U.getAttributes(),W=I.defaultAttributeValues;for(let G in $){let H=$[G];if(H.location>=0){let de=k[G];if(de===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),de!==void 0){let z=de.normalized,L=de.itemSize,ee=e.get(de);if(ee===void 0)continue;let ne=ee.buffer,O=ee.type,q=ee.bytesPerElement,V=O===i.INT||O===i.UNSIGNED_INT||de.gpuType===eh;if(de.isInterleavedBufferAttribute){let J=de.data,pe=J.stride,be=de.offset;if(J.isInstancedInterleavedBuffer){for(let ve=0;ve<H.locationSize;ve++)p(H.location+ve,J.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<H.locationSize;ve++)m(H.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ve=0;ve<H.locationSize;ve++)y(H.location+ve,L/H.locationSize,O,z,pe*q,(be+L/H.locationSize*ve)*q,V)}else{if(de.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,de.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let J=0;J<H.locationSize;J++)y(H.location+J,L/H.locationSize,O,z,L*q,L/H.locationSize*J*q,V)}}else if(W!==void 0){let z=W[G];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(H.location,z);break;case 3:i.vertexAttrib3fv(H.location,z);break;case 4:i.vertexAttrib4fv(H.location,z);break;default:i.vertexAttrib1fv(H.location,z)}}}}v()}function C(){w();for(let b in n){let I=n[b];for(let U in I){let B=I[U];for(let k in B)h(B[k].object),delete B[k];delete I[U]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let U in I){let B=I[U];for(let k in B)h(B[k].object),delete B[k];delete I[U]}delete n[b.id]}function S(b){for(let I in n){let U=n[I];if(U[b.id]===void 0)continue;let B=U[b.id];for(let k in B)h(B[k].object),delete B[k];delete U[b.id]}}function w(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function cg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==$n&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let w=S===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Xi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==mi&&!w)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function hg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ki,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let C=0;C!==y;++C)_[C]=t[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ug(i){let e=new WeakMap;function t(o,a){return a===Vc?o.mapping=Nr:a===Hc&&(o.mapping=Ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vc||a===Hc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new vl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Wr=class extends Gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Er=4,ff=[.125,.215,.35,.446,.526,.582],qs=20,_c=new Wr,df=new Ve,yc=null,vc=0,Mc=0,bc=!1,Gs=(1+Math.sqrt(5))/2,wr=1/Gs,pf=[new N(-Gs,wr,0),new N(Gs,wr,0),new N(-wr,0,Gs),new N(wr,0,Gs),new N(0,Gs,-wr),new N(0,Gs,wr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Xr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){yc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yc,vc,Mc),this._renderer.xr.enabled=bc,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:er,format:$n,colorSpace:Mn,depthBuffer:!1},s=mf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fg(r)),this._blurMaterial=dg(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,_c)}_sceneToCubeUV(e,t,n,s){let a=new tn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(df),h.toneMapping=gs,h.autoClear=!1;let d=new Nt({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new ft(new wn,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(df),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;Da(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Nr||e.mapping===Ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Da(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,_c)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pf[(s-r-1)%pf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):qs;m>qs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qs}`);let p=[],v=0;for(let S=0;S<qs;++S){let w=S/x,M=Math.exp(-w*w/2);p.push(M),S===0?v+=M:S<m&&(v+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],C=3*_*(s>y-Er?s-y+Er:0),A=4*(this._cubeSize-_);Da(t,C,A,3*_,2*_),c.setRenderTarget(t),c.render(u,_c)}};function fg(i){let e=[],t=[],n=[],s=i,r=i-Er+1+ff.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Er?c=ff[o-i+Er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){let S=A%3*2/3-1,w=A>2?0:-1,M=[S,w,0,S+2/3,w,0,S+2/3,w+1,0,S,w,0,S+2/3,w+1,0,S,w+1,0];v.set(M,x*g*A),y.set(f,m*g*A);let b=[A,A,A,A,A,A];_.set(b,p*g*A)}let C=new xt;C.setAttribute("position",new Ut(v,x)),C.setAttribute("uv",new Ut(y,m)),C.setAttribute("faceIndex",new Ut(_,p)),e.push(C),s>Er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mf(i,e,t){let n=new gi(i,e,t);return n.texture.mapping=w0,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dg(i,e,t){let n=new Float32Array(qs),s=new N(0,1,0);return new Ht({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lh(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function gf(){return new Ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function xf(){return new Ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function pg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vc||c===Hc,h=c===Nr||c===Ur;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Xr(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Xr(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function mg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ao("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let C=v[y+0],A=v[y+1],S=v[y+2];f.push(C,A,A,S,S,C)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let C=y+0,A=y+1,S=y+2;f.push(C,A,A,S,S,C)}}else return;let m=new(xd(f)?t0:e0)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _g(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yg(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*C*4*u),S=new Ja(A,_,C,u);S.type=mi,S.needsUpdate=!0;let w=y*4;for(let b=0;b<u;b++){let I=m[b],U=p[b],B=v[b],k=_*C*4*b;for(let $=0;$<I.count;$++){let W=$*w;d===!0&&(s.fromBufferAttribute(I,$),A[k+W+0]=s.x,A[k+W+1]=s.y,A[k+W+2]=s.z,A[k+W+3]=0),g===!0&&(s.fromBufferAttribute(U,$),A[k+W+4]=s.x,A[k+W+5]=s.y,A[k+W+6]=s.z,A[k+W+7]=0),x===!0&&(s.fromBufferAttribute(B,$),A[k+W+8]=s.x,A[k+W+9]=s.y,A[k+W+10]=s.z,A[k+W+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new Ie(_,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var qr=class extends ln{constructor(e,t,n,s,r,o,a,c,l,h=Ir){if(h!==Ir&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ir&&(n=qi),n===void 0&&h===Or&&(n=Fr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:vn,this.minFilter=c!==void 0?c:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Md=new ln,_f=new qr(1,1),bd=new Ja,Sd=new _l,wd=new n0,yf=[],vf=[],Mf=new Float32Array(16),bf=new Float32Array(9),Sf=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function E0(i,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),sn(t,n)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),sn(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),sn(t,n)}}function Rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_f.compareFunction=gd,r=_f):r=Md,t.setTexture2D(e||r,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sd,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wd,s)}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bd,s)}function kg(i){switch(i){case 5126:return Mg;case 35664:return bg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Ag;case 35676:return Eg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Ig;case 35669:case 35673:return Pg;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yg(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function $g(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function jg(i,e){i.uniform4iv(this.addr,e)}function Jg(i,e){i.uniform1uiv(this.addr,e)}function Qg(i,e){i.uniform2uiv(this.addr,e)}function e4(i,e){i.uniform3uiv(this.addr,e)}function t4(i,e){i.uniform4uiv(this.addr,e)}function n4(i,e,t){let n=this.cache,s=e.length,r=E0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Md,r[o])}function i4(i,e,t){let n=this.cache,s=e.length,r=E0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sd,r[o])}function s4(i,e,t){let n=this.cache,s=e.length,r=E0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wd,r[o])}function r4(i,e,t){let n=this.cache,s=e.length,r=E0(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bd,r[o])}function o4(i){switch(i){case 5126:return Vg;case 35664:return Hg;case 35665:return Gg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Jg;case 36294:return Qg;case 36295:return e4;case 36296:return t4;case 35678:case 36198:case 36298:case 36306:case 35682:return n4;case 35679:case 36299:case 36307:return i4;case 35680:case 36300:case 36308:case 36293:return s4;case 36289:case 36303:case 36311:case 36292:return r4}}var Ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}},bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o4(t.type)}},Sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sc=/(\w+)(\])?(\[|\.)?/g;function wf(i,e){i.seq.push(e),i.map[e.id]=e}function a4(i,e,t){let n=i.name,s=n.length;for(Sc.lastIndex=0;;){let r=Sc.exec(n),o=Sc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wf(t,l===void 0?new Ml(a,i,e):new bl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Sl(a),wf(t,u)),t=u}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);a4(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c4=37297,l4=0;function h4(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Af=new ct;function u4(i){mt._getMatrix(Af,mt.workingColorSpace,i);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case A0:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+h4(i.getShaderSource(e),o)}else return s}function f4(i,e){let t=u4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function d4(i,e){let t;switch(e){case S1:t="Linear";break;case w1:t="Reinhard";break;case T1:t="Cineon";break;case Jl:t="ACESFilmic";break;case E1:t="AgX";break;case R1:t="Neutral";break;case A1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Na=new N;function p4(){mt.getLuminanceCoefficients(Na);let i=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function g4(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x4(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Eo(i){return i!==""}function Rf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _4=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(_4,v4)}var y4=new Map;function v4(i,e){let t=at[e];if(t===void 0){let n=y4.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wl(t)}var M4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(M4,b4)}function b4(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function S4(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function w4(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Ur:e="ENVMAP_TYPE_CUBE";break;case w0:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T4(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ur&&(e="ENVMAP_MODE_REFRACTION"),e}function A4(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case M1:e="ENVMAP_BLENDING_MIX";break;case b1:e="ENVMAP_BLENDING_ADD";break}return e}function E4(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R4(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=S4(t),l=w4(t),h=T4(t),u=A4(t),f=E4(t),d=m4(t),g=g4(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(m=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?at.tonemapping_pars_fragment:"",t.toneMapping!==gs?d4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,f4("linearToOutputTexel",t.outputColorSpace),p4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=wl(o),o=Rf(o,t),o=Cf(o,t),a=wl(a),a=Rf(a,t),a=Cf(a,t),o=If(o),a=If(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,C=Tf(s,s.VERTEX_SHADER,y),A=Tf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(A).trim(),$=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,A);else{let G=Ef(s,C,"vertex"),H=Ef(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+G+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||k==="")&&(W=!1);W&&(I.diagnostics={runnable:$,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(C),s.deleteShader(A),w=new Lr(s,x),M=x4(s,x)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,c4)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l4++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}var C4=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Al(e),t.set(e,n)),n}},Al=class{constructor(e){this.id=C4++,this.code=e,this.usedTimes=0}};function I4(i,e,t,n,s,r,o){let a=new Qa,c=new Tl,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,U,B){let k=U.fog,$=B.geometry,W=M.isMeshStandardMaterial?U.environment:null,G=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),H=G&&G.mapping===w0?G.image.height:null,de=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let z=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,L=z!==void 0?z.length:0,ee=0;$.morphAttributes.position!==void 0&&(ee=1),$.morphAttributes.normal!==void 0&&(ee=2),$.morphAttributes.color!==void 0&&(ee=3);let ne,O,q,V;if(de){let rt=vi[de];ne=rt.vertexShader,O=rt.fragmentShader}else ne=M.vertexShader,O=M.fragmentShader,c.update(M),q=c.getVertexShaderID(M),V=c.getFragmentShaderID(M);let J=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),be=B.isInstancedMesh===!0,ve=B.isBatchedMesh===!0,ke=!!M.map,ie=!!M.matcap,ue=!!G,P=!!M.aoMap,Ue=!!M.lightMap,D=!!M.bumpMap,X=!!M.normalMap,j=!!M.displacementMap,xe=!!M.emissiveMap,ge=!!M.metalnessMap,R=!!M.roughnessMap,T=M.anisotropy>0,K=M.clearcoat>0,ae=M.dispersion>0,me=M.iridescence>0,le=M.sheen>0,Be=M.transmission>0,Me=T&&!!M.anisotropyMap,Le=K&&!!M.clearcoatMap,et=K&&!!M.clearcoatNormalMap,Se=K&&!!M.clearcoatRoughnessMap,Oe=me&&!!M.iridescenceMap,Ze=me&&!!M.iridescenceThicknessMap,Q=le&&!!M.sheenColorMap,oe=le&&!!M.sheenRoughnessMap,Te=!!M.specularMap,we=!!M.specularColorMap,De=!!M.specularIntensityMap,F=Be&&!!M.transmissionMap,ye=Be&&!!M.thicknessMap,te=!!M.gradientMap,fe=!!M.alphaMap,Ce=M.alphaTest>0,Re=!!M.alphaHash,Ke=!!M.extensions,_t=gs;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(_t=i.toneMapping);let gt={shaderID:de,shaderType:M.type,shaderName:M.name,vertexShader:ne,fragmentShader:O,defines:M.defines,customVertexShaderID:q,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ve,batchingColor:ve&&B._colorsTexture!==null,instancing:be,instancingColor:be&&B.instanceColor!==null,instancingMorph:be&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Mn,alphaToCoverage:!!M.alphaToCoverage,map:ke,matcap:ie,envMap:ue,envMapMode:ue&&G.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:Ue,bumpMap:D,normalMap:X,displacementMap:f&&j,emissiveMap:xe,normalMapObjectSpace:X&&M.normalMapType===D1,normalMapTangentSpace:X&&M.normalMapType===ah,metalnessMap:ge,roughnessMap:R,anisotropy:T,anisotropyMap:Me,clearcoat:K,clearcoatMap:Le,clearcoatNormalMap:et,clearcoatRoughnessMap:Se,dispersion:ae,iridescence:me,iridescenceMap:Oe,iridescenceThicknessMap:Ze,sheen:le,sheenColorMap:Q,sheenRoughnessMap:oe,specularMap:Te,specularColorMap:we,specularIntensityMap:De,transmission:Be,transmissionMap:F,thicknessMap:ye,gradientMap:te,opaque:M.transparent===!1&&M.blending===Cr&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ce,alphaHash:Re,combine:M.combine,mapUv:ke&&x(M.map.channel),aoMapUv:P&&x(M.aoMap.channel),lightMapUv:Ue&&x(M.lightMap.channel),bumpMapUv:D&&x(M.bumpMap.channel),normalMapUv:X&&x(M.normalMap.channel),displacementMapUv:j&&x(M.displacementMap.channel),emissiveMapUv:xe&&x(M.emissiveMap.channel),metalnessMapUv:ge&&x(M.metalnessMap.channel),roughnessMapUv:R&&x(M.roughnessMap.channel),anisotropyMapUv:Me&&x(M.anisotropyMap.channel),clearcoatMapUv:Le&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:et&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(M.sheenRoughnessMap.channel),specularMapUv:Te&&x(M.specularMap.channel),specularColorMapUv:we&&x(M.specularColorMap.channel),specularIntensityMapUv:De&&x(M.specularIntensityMap.channel),transmissionMapUv:F&&x(M.transmissionMap.channel),thicknessMapUv:ye&&x(M.thicknessMap.channel),alphaMapUv:fe&&x(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(X||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(ke||fe),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pe,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:ke&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:xe&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&M.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let U=vi[b];I=vm.clone(U.uniforms)}else I=M.uniforms;return I}function C(M,b){let I;for(let U=0,B=h.length;U<B;U++){let k=h[U];if(k.cacheKey===b){I=k,++I.usedTimes;break}}return I===void 0&&(I=new R4(i,b,M,r),h.push(I)),I}function A(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function S(M){c.remove(M)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:S,programs:h,dispose:w}}function P4(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function L4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||L4),n.length>1&&n.sort(f||Lf),s.length>1&&s.sort(f||Lf)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function D4(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Df,i.set(n,[o])):s>=r.length?(o=new Df,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function N4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ve};break;case"SpotLight":t={position:new N,direction:new N,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function U4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F4=0;function O4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function B4(i){let e=new N4,t=U4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new tt,o=new tt;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,C=0,A=0,S=0;l.sort(O4);for(let M=0,b=l.length;M<b;M++){let I=l[M],U=I.color,B=I.intensity,k=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],B);S++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,H=t.get(I);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(U).multiplyScalar(B),W.distance=k,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[x]=W;let G=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,G.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=G.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=$,_++}x++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(U).multiplyScalar(B),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let G=I.shadow,H=t.get(I);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(B),W.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==v||w.numPointShadows!==y||w.numSpotShadows!==_||w.numSpotMaps!==C||w.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=v,w.numPointShadows=y,w.numSpotShadows=_,w.numSpotMaps=C,w.numLightProbes=S,n.version=F4++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Nf(i){let e=new B4(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z4(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nf(i),e.set(s,[a])):r>=o.length?(a=new Nf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var El=class extends Ln{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=P1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rl=class extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V4=`uniform sampler2D shadow_pass;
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
}`;function H4(i,e,t){let n=new Bo,s=new Ie,r=new Ie,o=new vt,a=new El({depthPacking:L1}),c=new Rl,l={},h=t.maxTextureSize,u={[bi]:cn,[cn]:bi,[St]:St},f=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:k4,fragmentShader:V4}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let p=this.type;this.render=function(A,S,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ms),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==zi&&this.type===zi,k=p===zi&&this.type!==zi;for(let $=0,W=A.length;$<W;$++){let G=A[$],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let de=H.getFrameExtents();if(s.multiply(de),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,H.mapSize.y=r.y)),H.map===null||B===!0||k===!0){let L=this.type!==zi?{minFilter:vn,magFilter:vn}:{};H.map!==null&&H.map.dispose(),H.map=new gi(s.x,s.y,L),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let z=H.getViewportCount();for(let L=0;L<z;L++){let ee=H.getViewport(L);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),U.viewport(o),H.updateMatrices(G,L),n=H.getFrustum(),_(S,w,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===zi&&v(H,w),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,I)};function v(A,S){let w=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new gi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(S,null,w,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(S,null,w,d,x,null)}function y(A,S,w,M){let b=null,I=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=w.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let U=b.uuid,B=S.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let $=k[B];$===void 0&&($=b.clone(),k[B]=$,S.addEventListener("dispose",C)),b=$}if(b.visible=S.visible,b.wireframe=S.wireframe,M===zi?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=w}return b}function _(A,S,w,M,b){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===zi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let B=e.update(A),k=A.material;if(Array.isArray(k)){let $=B.groups;for(let W=0,G=$.length;W<G;W++){let H=$[W],de=k[H.materialIndex];if(de&&de.visible){let z=y(A,de,M,b);A.onBeforeShadow(i,A,S,w,B,z,H),i.renderBufferDirect(w,null,B,z,A,H),A.onAfterShadow(i,A,S,w,B,z,H)}}}else if(k.visible){let $=y(A,k,M,b);A.onBeforeShadow(i,A,S,w,B,$,null),i.renderBufferDirect(w,null,B,$,A,null),A.onAfterShadow(i,A,S,w,B,$,null)}}let U=A.children;for(let B=0,k=U.length;B<k;B++)_(U[B],S,w,M,b)}function C(A){A.target.removeEventListener("dispose",C);for(let w in l){let M=l[w],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var G4={[Nc]:Uc,[Fc]:zc,[Oc]:kc,[Dr]:Bc,[Uc]:Nc,[zc]:Fc,[kc]:Oc,[Bc]:Dr};function W4(i,e){function t(){let F=!1,ye=new vt,te=null,fe=new vt(0,0,0,0);return{setMask:function(Ce){te!==Ce&&!F&&(i.colorMask(Ce,Ce,Ce,Ce),te=Ce)},setLocked:function(Ce){F=Ce},setClear:function(Ce,Re,Ke,_t,gt){gt===!0&&(Ce*=_t,Re*=_t,Ke*=_t),ye.set(Ce,Re,Ke,_t),fe.equals(ye)===!1&&(i.clearColor(Ce,Re,Ke,_t),fe.copy(ye))},reset:function(){F=!1,te=null,fe.set(-1,0,0,0)}}}function n(){let F=!1,ye=!1,te=null,fe=null,Ce=null;return{setReversed:function(Re){if(ye!==Re){let Ke=e.get("EXT_clip_control");ye?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let _t=Ce;Ce=null,this.setClear(_t)}ye=Re},getReversed:function(){return ye},setTest:function(Re){Re?J(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Re){te!==Re&&!F&&(i.depthMask(Re),te=Re)},setFunc:function(Re){if(ye&&(Re=G4[Re]),fe!==Re){switch(Re){case Nc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Oc:i.depthFunc(i.EQUAL);break;case Bc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Re}},setLocked:function(Re){F=Re},setClear:function(Re){Ce!==Re&&(ye&&(Re=1-Re),i.clearDepth(Re),Ce=Re)},reset:function(){F=!1,te=null,fe=null,Ce=null,ye=!1}}}function s(){let F=!1,ye=null,te=null,fe=null,Ce=null,Re=null,Ke=null,_t=null,gt=null;return{setTest:function(rt){F||(rt?J(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(rt){ye!==rt&&!F&&(i.stencilMask(rt),ye=rt)},setFunc:function(rt,pt,Ot){(te!==rt||fe!==pt||Ce!==Ot)&&(i.stencilFunc(rt,pt,Ot),te=rt,fe=pt,Ce=Ot)},setOp:function(rt,pt,Ot){(Re!==rt||Ke!==pt||_t!==Ot)&&(i.stencilOp(rt,pt,Ot),Re=rt,Ke=pt,_t=Ot)},setLocked:function(rt){F=rt},setClear:function(rt){gt!==rt&&(i.clearStencil(rt),gt=rt)},reset:function(){F=!1,ye=null,te=null,fe=null,Ce=null,Re=null,Ke=null,_t=null,gt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,C=null,A=null,S=new Ve(0,0,0),w=0,M=!1,b=null,I=null,U=null,B=null,k=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,G=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=G>=2);let de=null,z={},L=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ne=new vt().fromArray(L),O=new vt().fromArray(ee);function q(F,ye,te,fe){let Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(F,Re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<te;Ke++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ye+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}let V={};V[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Dr),D(!1),X(Nu),J(i.CULL_FACE),P(ms);function J(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function pe(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function be(F,ye){return u[F]!==ye?(i.bindFramebuffer(F,ye),u[F]=ye,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function ve(F,ye){let te=d,fe=!1;if(F){te=f.get(ye),te===void 0&&(te=[],f.set(ye,te));let Ce=F.textures;if(te.length!==Ce.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ke=Ce.length;Re<Ke;Re++)te[Re]=i.COLOR_ATTACHMENT0+Re;te.length=Ce.length,fe=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,fe=!0);fe&&i.drawBuffers(te)}function ke(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let ie={[Ws]:i.FUNC_ADD,[s1]:i.FUNC_SUBTRACT,[r1]:i.FUNC_REVERSE_SUBTRACT};ie[o1]=i.MIN,ie[a1]=i.MAX;let ue={[c1]:i.ZERO,[l1]:i.ONE,[h1]:i.SRC_COLOR,[Lc]:i.SRC_ALPHA,[g1]:i.SRC_ALPHA_SATURATE,[p1]:i.DST_COLOR,[f1]:i.DST_ALPHA,[u1]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[m1]:i.ONE_MINUS_DST_COLOR,[d1]:i.ONE_MINUS_DST_ALPHA,[x1]:i.CONSTANT_COLOR,[_1]:i.ONE_MINUS_CONSTANT_COLOR,[y1]:i.CONSTANT_ALPHA,[v1]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,ye,te,fe,Ce,Re,Ke,_t,gt,rt){if(F===ms){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),F!==i1){if(F!==m||rt!==M){if((p!==Ws||_!==Ws)&&(i.blendEquation(i.FUNC_ADD),p=Ws,_=Ws),rt)switch(F){case Cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uu:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ou:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,y=null,C=null,A=null,S.set(0,0,0),w=0,m=F,M=rt}return}Ce=Ce||ye,Re=Re||te,Ke=Ke||fe,(ye!==p||Ce!==_)&&(i.blendEquationSeparate(ie[ye],ie[Ce]),p=ye,_=Ce),(te!==v||fe!==y||Re!==C||Ke!==A)&&(i.blendFuncSeparate(ue[te],ue[fe],ue[Re],ue[Ke]),v=te,y=fe,C=Re,A=Ke),(_t.equals(S)===!1||gt!==w)&&(i.blendColor(_t.r,_t.g,_t.b,gt),S.copy(_t),w=gt),m=F,M=!1}function Ue(F,ye){F.side===St?pe(i.CULL_FACE):J(i.CULL_FACE);let te=F.side===cn;ye&&(te=!te),D(te),F.blending===Cr&&F.transparent===!1?P(ms):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let fe=F.stencilWrite;a.setTest(fe),fe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function D(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function X(F){F!==t1?(J(i.CULL_FACE),F!==I&&(F===Nu?i.cullFace(i.BACK):F===n1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),I=F}function j(F){F!==U&&(W&&i.lineWidth(F),U=F)}function xe(F,ye,te){F?(J(i.POLYGON_OFFSET_FILL),(B!==ye||k!==te)&&(i.polygonOffset(ye,te),B=ye,k=te)):pe(i.POLYGON_OFFSET_FILL)}function ge(F){F?J(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+$-1),de!==F&&(i.activeTexture(F),de=F)}function T(F,ye,te){te===void 0&&(de===null?te=i.TEXTURE0+$-1:te=de);let fe=z[te];fe===void 0&&(fe={type:void 0,texture:void 0},z[te]=fe),(fe.type!==F||fe.texture!==ye)&&(de!==te&&(i.activeTexture(te),de=te),i.bindTexture(F,ye||V[F]),fe.type=F,fe.texture=ye)}function K(){let F=z[de];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(F){ne.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ne.copy(F))}function oe(F){O.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),O.copy(F))}function Te(F,ye){let te=l.get(ye);te===void 0&&(te=new WeakMap,l.set(ye,te));let fe=te.get(F);fe===void 0&&(fe=i.getUniformBlockIndex(ye,F.name),te.set(F,fe))}function we(F,ye){let fe=l.get(ye).get(F);c.get(ye)!==fe&&(i.uniformBlockBinding(ye,fe,F.__bindingPointIndex),c.set(ye,fe))}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},de=null,z={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,C=null,A=null,S=new Ve(0,0,0),w=0,M=!1,b=null,I=null,U=null,B=null,k=null,ne.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:pe,bindFramebuffer:be,drawBuffers:ve,useProgram:ke,setBlending:P,setMaterial:Ue,setFlipSided:D,setCullFace:X,setLineWidth:j,setPolygonOffset:xe,setScissorTest:ge,activeTexture:R,bindTexture:T,unbindTexture:K,compressedTexImage2D:ae,compressedTexImage3D:me,texImage2D:Oe,texImage3D:Ze,updateUBOMapping:Te,uniformBlockBinding:we,texStorage2D:et,texStorage3D:Se,texSubImage2D:le,texSubImage3D:Be,compressedTexSubImage2D:Me,compressedTexSubImage3D:Le,scissor:Q,viewport:oe,reset:De}}function Uf(i,e,t,n){let s=X4(n);switch(t){case ld:return i*e;case ud:return i*e;case fd:return i*e*2;case ih:return i*e/s.components*s.byteLength;case sh:return i*e/s.components*s.byteLength;case dd:return i*e*2/s.components*s.byteLength;case rh:return i*e*2/s.components*s.byteLength;case hd:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case oh:return i*e*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ya:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(e,8)/4;case Gc:case Xc:return Math.max(i,8)*Math.max(e,8)/2;case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pd:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X4(i){switch(i){case Xi:case od:return{byteLength:1,components:1};case Fo:case ad:case er:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case qi:case eh:case mi:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function q4(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):Oo("canvas")}function x(R,T,K){let ae=1,me=ge(R);if((me.width>K||me.height>K)&&(ae=K/Math.max(me.width,me.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(ae*me.width),Be=Math.floor(ae*me.height);u===void 0&&(u=g(le,Be));let Me=T?g(le,Be):u;return Me.width=le,Me.height=Be,Me.getContext("2d").drawImage(R,0,0,le,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+le+"x"+Be+")."),Me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,K,ae,me=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le=T;if(T===i.RED&&(K===i.FLOAT&&(le=i.R32F),K===i.HALF_FLOAT&&(le=i.R16F),K===i.UNSIGNED_BYTE&&(le=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.R8UI),K===i.UNSIGNED_SHORT&&(le=i.R16UI),K===i.UNSIGNED_INT&&(le=i.R32UI),K===i.BYTE&&(le=i.R8I),K===i.SHORT&&(le=i.R16I),K===i.INT&&(le=i.R32I)),T===i.RG&&(K===i.FLOAT&&(le=i.RG32F),K===i.HALF_FLOAT&&(le=i.RG16F),K===i.UNSIGNED_BYTE&&(le=i.RG8)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RG8UI),K===i.UNSIGNED_SHORT&&(le=i.RG16UI),K===i.UNSIGNED_INT&&(le=i.RG32UI),K===i.BYTE&&(le=i.RG8I),K===i.SHORT&&(le=i.RG16I),K===i.INT&&(le=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RGB8UI),K===i.UNSIGNED_SHORT&&(le=i.RGB16UI),K===i.UNSIGNED_INT&&(le=i.RGB32UI),K===i.BYTE&&(le=i.RGB8I),K===i.SHORT&&(le=i.RGB16I),K===i.INT&&(le=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),K===i.UNSIGNED_INT&&(le=i.RGBA32UI),K===i.BYTE&&(le=i.RGBA8I),K===i.SHORT&&(le=i.RGBA16I),K===i.INT&&(le=i.RGBA32I)),T===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),T===i.RGBA){let Be=me?A0:mt.getTransfer(ae);K===i.FLOAT&&(le=i.RGBA32F),K===i.HALF_FLOAT&&(le=i.RGBA16F),K===i.UNSIGNED_BYTE&&(le=Be===Rt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(R,T){let K;return R?T===null||T===qi||T===Fr?K=i.DEPTH24_STENCIL8:T===mi?K=i.DEPTH32F_STENCIL8:T===Fo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===Fr?K=i.DEPTH_COMPONENT24:T===mi?K=i.DEPTH_COMPONENT32F:T===Fo&&(K=i.DEPTH_COMPONENT16),K}function C(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Pn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function A(R){let T=R.target;T.removeEventListener("dispose",A),w(T),T.isVideoTexture&&h.delete(T)}function S(R){let T=R.target;T.removeEventListener("dispose",S),b(T)}function w(R){let T=n.get(R);if(T.__webglInit===void 0)return;let K=R.source,ae=f.get(K);if(ae){let me=ae[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&M(R),Object.keys(ae).length===0&&f.delete(K)}n.remove(R)}function M(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let K=R.source,ae=f.get(K);delete ae[T.__cacheKey],o.memory.textures--}function b(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let me=0;me<T.__webglFramebuffer[ae].length;me++)i.deleteFramebuffer(T.__webglFramebuffer[ae][me]);else i.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ae]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=R.textures;for(let ae=0,me=K.length;ae<me;ae++){let le=n.get(K[ae]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(K[ae])}n.remove(R)}let I=0;function U(){I=0}function B(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function k(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function $(R,T){let K=n.get(R);if(R.isVideoTexture&&j(R),R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){let ae=R.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(K,R,T);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function W(R,T){let K=n.get(R);if(R.version>0&&K.__version!==R.version){O(K,R,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function G(R,T){let K=n.get(R);if(R.version>0&&K.__version!==R.version){O(K,R,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function H(R,T){let K=n.get(R);if(R.version>0&&K.__version!==R.version){q(K,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let de={[Wi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},z={[vn]:i.NEAREST,[Ql]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},L={[N1]:i.NEVER,[k1]:i.ALWAYS,[U1]:i.LESS,[gd]:i.LEQUAL,[F1]:i.EQUAL,[z1]:i.GEQUAL,[O1]:i.GREATER,[B1]:i.NOTEQUAL};function ee(R,T){if(T.type===mi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Pn||T.magFilter===Ro||T.magFilter===Ar||T.magFilter===Mi||T.minFilter===Pn||T.minFilter===Ro||T.minFilter===Ar||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,de[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,de[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,de[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,z[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,z[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,L[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==Ar&&T.minFilter!==Mi||T.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(R,T){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",A));let ae=T.source,me=f.get(ae);me===void 0&&(me={},f.set(ae,me));let le=k(T);if(le!==R.__cacheKey){me[le]===void 0&&(me[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),me[le].usedTimes++;let Be=me[R.__cacheKey];Be!==void 0&&(me[R.__cacheKey].usedTimes--,Be.usedTimes===0&&M(T)),R.__cacheKey=le,R.__webglTexture=me[le].texture}return K}function O(R,T,K){let ae=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=i.TEXTURE_3D);let me=ne(R,T),le=T.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+K);let Be=n.get(le);if(le.version!==Be.__version||me===!0){t.activeTexture(i.TEXTURE0+K);let Me=mt.getPrimaries(mt.workingColorSpace),Le=T.colorSpace===ds?null:mt.getPrimaries(T.colorSpace),et=T.colorSpace===ds||Me===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Se=x(T.image,!1,s.maxTextureSize);Se=xe(T,Se);let Oe=r.convert(T.format,T.colorSpace),Ze=r.convert(T.type),Q=y(T.internalFormat,Oe,Ze,T.colorSpace,T.isVideoTexture);ee(ae,T);let oe,Te=T.mipmaps,we=T.isVideoTexture!==!0,De=Be.__version===void 0||me===!0,F=le.dataReady,ye=C(T,Se);if(T.isDepthTexture)Q=_(T.format===Or,T.type),De&&(we?t.texStorage2D(i.TEXTURE_2D,1,Q,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,Q,Se.width,Se.height,0,Oe,Ze,null));else if(T.isDataTexture)if(Te.length>0){we&&De&&t.texStorage2D(i.TEXTURE_2D,ye,Q,Te[0].width,Te[0].height);for(let te=0,fe=Te.length;te<fe;te++)oe=Te[te],we?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,oe.width,oe.height,Oe,Ze,oe.data):t.texImage2D(i.TEXTURE_2D,te,Q,oe.width,oe.height,0,Oe,Ze,oe.data);T.generateMipmaps=!1}else we?(De&&t.texStorage2D(i.TEXTURE_2D,ye,Q,Se.width,Se.height),F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,Oe,Ze,Se.data)):t.texImage2D(i.TEXTURE_2D,0,Q,Se.width,Se.height,0,Oe,Ze,Se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Q,Te[0].width,Te[0].height,Se.depth);for(let te=0,fe=Te.length;te<fe;te++)if(oe=Te[te],T.format!==$n)if(Oe!==null)if(we){if(F)if(T.layerUpdates.size>0){let Ce=Uf(oe.width,oe.height,T.format,T.type);for(let Re of T.layerUpdates){let Ke=oe.data.subarray(Re*Ce/oe.data.BYTES_PER_ELEMENT,(Re+1)*Ce/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Re,oe.width,oe.height,1,Oe,Ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,Se.depth,Oe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Q,oe.width,oe.height,Se.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,oe.width,oe.height,Se.depth,Oe,Ze,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Q,oe.width,oe.height,Se.depth,0,Oe,Ze,oe.data)}else{we&&De&&t.texStorage2D(i.TEXTURE_2D,ye,Q,Te[0].width,Te[0].height);for(let te=0,fe=Te.length;te<fe;te++)oe=Te[te],T.format!==$n?Oe!==null?we?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,oe.width,oe.height,Oe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Q,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,oe.width,oe.height,Oe,Ze,oe.data):t.texImage2D(i.TEXTURE_2D,te,Q,oe.width,oe.height,0,Oe,Ze,oe.data)}else if(T.isDataArrayTexture)if(we){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Q,Se.width,Se.height,Se.depth),F)if(T.layerUpdates.size>0){let te=Uf(Se.width,Se.height,T.format,T.type);for(let fe of T.layerUpdates){let Ce=Se.data.subarray(fe*te/Se.data.BYTES_PER_ELEMENT,(fe+1)*te/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,Se.width,Se.height,1,Oe,Ze,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Oe,Ze,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,Se.width,Se.height,Se.depth,0,Oe,Ze,Se.data);else if(T.isData3DTexture)we?(De&&t.texStorage3D(i.TEXTURE_3D,ye,Q,Se.width,Se.height,Se.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Oe,Ze,Se.data)):t.texImage3D(i.TEXTURE_3D,0,Q,Se.width,Se.height,Se.depth,0,Oe,Ze,Se.data);else if(T.isFramebufferTexture){if(De)if(we)t.texStorage2D(i.TEXTURE_2D,ye,Q,Se.width,Se.height);else{let te=Se.width,fe=Se.height;for(let Ce=0;Ce<ye;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Q,te,fe,0,Oe,Ze,null),te>>=1,fe>>=1}}else if(Te.length>0){if(we&&De){let te=ge(Te[0]);t.texStorage2D(i.TEXTURE_2D,ye,Q,te.width,te.height)}for(let te=0,fe=Te.length;te<fe;te++)oe=Te[te],we?F&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Oe,Ze,oe):t.texImage2D(i.TEXTURE_2D,te,Q,Oe,Ze,oe);T.generateMipmaps=!1}else if(we){if(De){let te=ge(Se);t.texStorage2D(i.TEXTURE_2D,ye,Q,te.width,te.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe,Ze,Se)}else t.texImage2D(i.TEXTURE_2D,0,Q,Oe,Ze,Se);m(T)&&p(ae),Be.__version=le.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function q(R,T,K){if(T.image.length!==6)return;let ae=ne(R,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let le=n.get(me);if(me.version!==le.__version||ae===!0){t.activeTexture(i.TEXTURE0+K);let Be=mt.getPrimaries(mt.workingColorSpace),Me=T.colorSpace===ds?null:mt.getPrimaries(T.colorSpace),Le=T.colorSpace===ds||Be===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let et=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,Oe=[];for(let fe=0;fe<6;fe++)!et&&!Se?Oe[fe]=x(T.image[fe],!0,s.maxCubemapSize):Oe[fe]=Se?T.image[fe].image:T.image[fe],Oe[fe]=xe(T,Oe[fe]);let Ze=Oe[0],Q=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),Te=y(T.internalFormat,Q,oe,T.colorSpace),we=T.isVideoTexture!==!0,De=le.__version===void 0||ae===!0,F=me.dataReady,ye=C(T,Ze);ee(i.TEXTURE_CUBE_MAP,T);let te;if(et){we&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Te,Ze.width,Ze.height);for(let fe=0;fe<6;fe++){te=Oe[fe].mipmaps;for(let Ce=0;Ce<te.length;Ce++){let Re=te[Ce];T.format!==$n?Q!==null?we?F&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Re.width,Re.height,Q,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,Te,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Re.width,Re.height,Q,oe,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,Te,Re.width,Re.height,0,Q,oe,Re.data)}}}else{if(te=T.mipmaps,we&&De){te.length>0&&ye++;let fe=ge(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,Te,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(Se){we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Oe[fe].width,Oe[fe].height,Q,oe,Oe[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Te,Oe[fe].width,Oe[fe].height,0,Q,oe,Oe[fe].data);for(let Ce=0;Ce<te.length;Ce++){let Ke=te[Ce].image[fe].image;we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,Ke.width,Ke.height,Q,oe,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,Te,Ke.width,Ke.height,0,Q,oe,Ke.data)}}else{we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Q,oe,Oe[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Te,Q,oe,Oe[fe]);for(let Ce=0;Ce<te.length;Ce++){let Re=te[Ce];we?F&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,Q,oe,Re.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,Te,Q,oe,Re.image[fe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),le.__version=me.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function V(R,T,K,ae,me,le){let Be=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),Le=y(K.internalFormat,Be,Me,K.colorSpace),et=n.get(T),Se=n.get(K);if(Se.__renderTarget=T,!et.__hasExternalTextures){let Oe=Math.max(1,T.width>>le),Ze=Math.max(1,T.height>>le);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,le,Le,Oe,Ze,T.depth,0,Be,Me,null):t.texImage2D(me,le,Le,Oe,Ze,0,Be,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),X(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,me,Se.__webglTexture,0,D(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,me,Se.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(R,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ae=T.depthTexture,me=ae&&ae.isDepthTexture?ae.type:null,le=_(T.stencilBuffer,me),Be=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=D(T);X(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,le,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,R)}else{let ae=T.textures;for(let me=0;me<ae.length;me++){let le=ae[me],Be=r.convert(le.format,le.colorSpace),Me=r.convert(le.type),Le=y(le.internalFormat,Be,Me,le.colorSpace),et=D(T);K&&X(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Le,T.width,T.height):X(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,Le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Le,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(T.depthTexture);ae.__renderTarget=T,(!ae.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);let me=ae.__webglTexture,le=D(T);if(T.depthTexture.format===Ir)X(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(T.depthTexture.format===Or)X(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function be(R){let T=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",me)};ae.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=ae}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");pe(T.__webglFramebuffer,R)}else if(K){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=i.createRenderbuffer(),J(T.__webglDepthbuffer[ae],R,!1);else{let me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(R,T,K){let ae=n.get(R);T!==void 0&&V(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&be(R)}function ke(R){let T=R.texture,K=n.get(R),ae=n.get(T);R.addEventListener("dispose",S);let me=R.textures,le=R.isWebGLCubeRenderTarget===!0,Be=me.length>1;if(Be||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=T.version,o.memory.textures++),le){K.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Me]=[];for(let Le=0;Le<T.mipmaps.length;Le++)K.__webglFramebuffer[Me][Le]=i.createFramebuffer()}else K.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)K.__webglFramebuffer[Me]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Be)for(let Me=0,Le=me.length;Me<Le;Me++){let et=n.get(me[Me]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&X(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Me=0;Me<me.length;Me++){let Le=me[Me];K.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Me]);let et=r.convert(Le.format,Le.colorSpace),Se=r.convert(Le.type),Oe=y(Le.internalFormat,et,Se,Le.colorSpace,R.isXRRenderTarget===!0),Ze=D(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Oe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,K.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),J(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)V(K.__webglFramebuffer[Me][Le],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Le);else V(K.__webglFramebuffer[Me],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Me=0,Le=me.length;Me<Le;Me++){let et=me[Me],Se=n.get(et);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),ee(i.TEXTURE_2D,et),V(K.__webglFramebuffer,R,et,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,0),m(et)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,ae.__webglTexture),ee(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Le=0;Le<T.mipmaps.length;Le++)V(K.__webglFramebuffer[Le],R,T,i.COLOR_ATTACHMENT0,Me,Le);else V(K.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,Me,0);m(T)&&p(Me),t.unbindTexture()}R.depthBuffer&&be(R)}function ie(R){let T=R.textures;for(let K=0,ae=T.length;K<ae;K++){let me=T[K];if(m(me)){let le=v(R),Be=n.get(me).__webglTexture;t.bindTexture(le,Be),p(le),t.unbindTexture()}}}let ue=[],P=[];function Ue(R){if(R.samples>0){if(X(R)===!1){let T=R.textures,K=R.width,ae=R.height,me=i.COLOR_BUFFER_BIT,le=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(R),Me=T.length>1;if(Me)for(let Le=0;Le<T.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Le=0;Le<T.length;Le++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);let et=n.get(T[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,K,ae,0,0,K,ae,me,i.NEAREST),c===!0&&(ue.length=0,P.length=0,ue.push(i.COLOR_ATTACHMENT0+Le),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ue.push(le),P.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let Le=0;Le<T.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Le]);let et=n.get(T[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function D(R){return Math.min(s.maxSamples,R.samples)}function X(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function j(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function xe(R,T){let K=R.colorSpace,ae=R.format,me=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==Mn&&K!==ds&&(mt.getTransfer(K)===Rt?(ae!==$n||me!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=ve,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=V,this.useMultisampledRTT=X}function Y4(i,e){function t(n,s=ds){let r,o=mt.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.BYTE;if(n===ad)return i.SHORT;if(n===Fo)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===hd)return i.RGB;if(n===$n)return i.RGBA;if(n===ud)return i.LUMINANCE;if(n===fd)return i.LUMINANCE_ALPHA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Or)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===sh)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===rh)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===Xa||n===qa||n===Ya||n===Za)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Zc||n===$c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===Zc)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===jc||n===Jc||n===Qc||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===hl||n===ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pd||n===fl||n===dl||n===pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z4={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z4)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K4=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new ln,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:$4,fragmentShader:K4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends xs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new Il,m=t.getContextAttributes(),p=null,v=null,y=[],_=[],C=new Ie,A=null,S=new tn;S.viewport=new vt;let w=new tn;w.viewport=new vt;let M=[S,w],b=new Cl,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=y[O];return q===void 0&&(q=new Po,y[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=y[O];return q===void 0&&(q=new Po,y[O]=q),q.getGripSpace()},this.getHand=function(O){let q=y[O];return q===void 0&&(q=new Po,y[O]=q),q.getHandSpace()};function B(O){let q=_.indexOf(O.inputSource);if(q===-1)return;let V=y[q];V!==void 0&&(V.update(O.inputSource,O.frame,l||o),V.dispatchEvent({type:O.type,data:O.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let O=0;O<y.length;O++){let q=_[O];q!==null&&(_[O]=null,y[O].disconnect(q))}I=null,U=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new gi(d.framebufferWidth,d.framebufferHeight,{format:$n,type:Xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,V=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=m.stencil?Or:Ir,V=m.stencil?Fr:qi);let pe={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new gi(f.textureWidth,f.textureHeight,{format:$n,type:Xi,depthTexture:new qr(f.textureWidth,f.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(O){for(let q=0;q<O.removed.length;q++){let V=O.removed[q],J=_.indexOf(V);J>=0&&(_[J]=null,y[J].disconnect(V))}for(let q=0;q<O.added.length;q++){let V=O.added[q],J=_.indexOf(V);if(J===-1){for(let be=0;be<y.length;be++)if(be>=_.length){_.push(V),J=be;break}else if(_[be]===null){_[be]=V,J=be;break}if(J===-1)break}let pe=y[J];pe&&pe.connect(V)}}let W=new N,G=new N;function H(O,q,V){W.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(V.matrixWorld);let J=W.distanceTo(G),pe=q.projectionMatrix.elements,be=V.projectionMatrix.elements,ve=pe[14]/(pe[10]-1),ke=pe[14]/(pe[10]+1),ie=(pe[9]+1)/pe[5],ue=(pe[9]-1)/pe[5],P=(pe[8]-1)/pe[0],Ue=(be[8]+1)/be[0],D=ve*P,X=ve*Ue,j=J/(-P+Ue),xe=j*-P;if(q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(xe),O.translateZ(j),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),pe[10]===-1)O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let ge=ve+j,R=ke+j,T=D-xe,K=X+(J-xe),ae=ie*ke/R*ge,me=ue*ke/R*ge;O.projectionMatrix.makePerspective(T,K,ae,me,ge,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function de(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let q=O.near,V=O.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(V=x.depthFar)),b.near=w.near=S.near=q,b.far=w.far=S.far=V,(I!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,U=b.far),S.layers.mask=O.layers.mask|2,w.layers.mask=O.layers.mask|4,b.layers.mask=S.layers.mask|w.layers.mask;let J=O.parent,pe=b.cameras;de(b,J);for(let be=0;be<pe.length;be++)de(pe[be],J);pe.length===2?H(b,S,w):b.projectionMatrix.copy(S.projectionMatrix),z(O,b,J)};function z(O,q,V){V===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(V.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=kr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(O){c=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let L=null;function ee(O,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let V=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let J=!1;V.length!==b.cameras.length&&(b.cameras.length=0,J=!0);for(let be=0;be<V.length;be++){let ve=V[be],ke=null;if(d!==null)ke=d.getViewport(ve);else{let ue=u.getViewSubImage(f,ve);ke=ue.viewport,be===0&&(e.setRenderTargetTextures(v,ue.colorTexture,f.ignoreDepthValues?void 0:ue.depthStencilTexture),e.setRenderTarget(v))}let ie=M[be];ie===void 0&&(ie=new tn,ie.layers.enable(be),ie.viewport=new vt,M[be]=ie),ie.matrix.fromArray(ve.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ke.x,ke.y,ke.width,ke.height),be===0&&(b.matrix.copy(ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),J===!0&&b.cameras.push(ie)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let be=u.getDepthInformation(V[0]);be&&be.isValid&&be.texture&&x.init(e,be,s.renderState)}}for(let V=0;V<y.length;V++){let J=_[V],pe=y[V];J!==null&&pe!==void 0&&pe.update(J,q,l||o)}L&&L(O,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let ne=new vd;ne.setAnimationLoop(ee),this.setAnimationLoop=function(O){L=O},this.dispose=function(){}}},Hs=new Xt,j4=new tt;function J4(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Hs.copy(_),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),m.envMapRotation.value.setFromMatrix4(j4.makeRotationFromEuler(Hs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q4(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let C=y.program;n.updateUBOMapping(v,C);let A=e.render.frame;r[v.id]!==A&&(f(v),r[v.id]=A)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),C=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,S=_.length;A<S;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,b=w.length;M<b;M++){let I=w[M];if(d(I,A,M,C)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],k=0;for(let $=0;$<B.length;$++){let W=B[$],G=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,U+k,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,C){let A=v.value,S=y+"_"+_;if(C[S]===void 0)return typeof A=="number"||typeof A=="boolean"?C[S]=A:C[S]=A.clone(),!0;{let w=C[S];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return C[S]=A,!0}else if(w.equals(A)===!1)return w.copy(A),!0}return!1}function g(v){let y=v.uniforms,_=0,C=16;for(let S=0,w=y.length;S<w;S++){let M=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,I=M.length;b<I;b++){let U=M[b],B=Array.isArray(U.value)?U.value:[U.value];for(let k=0,$=B.length;k<$;k++){let W=B[k],G=x(W),H=_%C,de=H%G.boundary,z=H+de;_+=de,z!==0&&C-z<G.storage&&(_+=C-z),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=G.storage}}}let A=_%C;return A>0&&(_+=C-A),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var i0=class{constructor(e={}){let{canvas:t=im(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=gs,this.toneMappingExposure=1;let _=this,C=!1,A=0,S=0,w=null,M=-1,b=null,I=new vt,U=new vt,B=null,k=new Ve(0),$=0,W=t.width,G=t.height,H=1,de=null,z=null,L=new vt(0,0,W,G),ee=new vt(0,0,W,G),ne=!1,O=new Bo,q=!1,V=!1,J=new tt,pe=new tt,be=new N,ve=new vt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ue(){return w===null?H:1}let P=n;function Ue(E,Y){return t.getContext(E,Y)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Re,!1),P===null){let Y="webgl2";if(P=Ue(Y,E),P===null)throw Ue(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let D,X,j,xe,ge,R,T,K,ae,me,le,Be,Me,Le,et,Se,Oe,Ze,Q,oe,Te,we,De,F;function ye(){D=new mg(P),D.init(),we=new Y4(P,D),X=new lg(P,D,e,we),j=new W4(P,D),X.reverseDepthBuffer&&f&&j.buffers.depth.setReversed(!0),xe=new _g(P),ge=new P4,R=new q4(P,D,j,ge,X,we,xe),T=new ug(_),K=new pg(_),ae=new Tm(P),De=new ag(P,ae),me=new gg(P,ae,xe,De),le=new vg(P,me,ae,xe),Q=new yg(P,X,R),Se=new hg(ge),Be=new I4(_,T,K,D,X,De,Se),Me=new J4(_,ge),Le=new D4,et=new z4(D),Ze=new og(_,T,K,j,le,d,c),Oe=new H4(_,le,X),F=new Q4(P,xe,X,j),oe=new cg(P,D,xe),Te=new xg(P,D,xe),xe.programs=Be.programs,_.capabilities=X,_.extensions=D,_.properties=ge,_.renderLists=Le,_.shadowMap=Oe,_.state=j,_.info=xe}ye();let te=new Pl(_,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=D.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=D.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(W,G,!1))},this.getSize=function(E){return E.set(W,G)},this.setSize=function(E,Y,re=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,G=Y,t.width=Math.floor(E*H),t.height=Math.floor(Y*H),re===!0&&(t.style.width=E+"px",t.style.height=Y+"px"),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(W*H,G*H).floor()},this.setDrawingBufferSize=function(E,Y,re){W=E,G=Y,H=re,t.width=Math.floor(E*re),t.height=Math.floor(Y*re),this.setViewport(0,0,E,Y)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(L)},this.setViewport=function(E,Y,re,se){E.isVector4?L.set(E.x,E.y,E.z,E.w):L.set(E,Y,re,se),j.viewport(I.copy(L).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,Y,re,se){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,Y,re,se),j.scissor(U.copy(ee).multiplyScalar(H).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){j.setScissorTest(ne=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){z=E},this.getClearColor=function(E){return E.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(E=!0,Y=!0,re=!0){let se=0;if(E){let Z=!1;if(w!==null){let Ee=w.texture.format;Z=Ee===oh||Ee===rh||Ee===sh}if(Z){let Ee=w.texture.type,ze=Ee===Xi||Ee===qi||Ee===Fo||Ee===Fr||Ee===th||Ee===nh,We=Ze.getClearColor(),qe=Ze.getClearAlpha(),nt=We.r,ot=We.g,Ae=We.b;ze?(g[0]=nt,g[1]=ot,g[2]=Ae,g[3]=qe,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=nt,x[1]=ot,x[2]=Ae,x[3]=qe,P.clearBufferiv(P.COLOR,0,x))}else se|=P.COLOR_BUFFER_BIT}Y&&(se|=P.DEPTH_BUFFER_BIT),re&&(se|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Le.dispose(),et.dispose(),ge.dispose(),T.dispose(),K.dispose(),le.dispose(),De.dispose(),F.dispose(),Be.dispose(),te.dispose(),te.removeEventListener("sessionstart",fn),te.removeEventListener("sessionend",Qt),Gt.stop()};function fe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=xe.autoReset,Y=Oe.enabled,re=Oe.autoUpdate,se=Oe.needsUpdate,Z=Oe.type;ye(),xe.autoReset=E,Oe.enabled=Y,Oe.autoUpdate=re,Oe.needsUpdate=se,Oe.type=Z}function Re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){let Y=E.target;Y.removeEventListener("dispose",Ke),_t(Y)}function _t(E){gt(E),ge.remove(E)}function gt(E){let Y=ge.get(E).programs;Y!==void 0&&(Y.forEach(function(re){Be.releaseProgram(re)}),E.isShaderMaterial&&Be.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,re,se,Z,Ee){Y===null&&(Y=ke);let ze=Z.isMesh&&Z.matrixWorld.determinant()<0,We=li(E,Y,re,se,Z);j.setMaterial(se,ze);let qe=re.index,nt=1;if(se.wireframe===!0){if(qe=me.getWireframeAttribute(re),qe===void 0)return;nt=2}let ot=re.drawRange,Ae=re.attributes.position,$e=ot.start*nt,Xe=(ot.start+ot.count)*nt;Ee!==null&&($e=Math.max($e,Ee.start*nt),Xe=Math.min(Xe,(Ee.start+Ee.count)*nt)),qe!==null?($e=Math.max($e,0),Xe=Math.min(Xe,qe.count)):Ae!=null&&($e=Math.max($e,0),Xe=Math.min(Xe,Ae.count));let st=Xe-$e;if(st<0||st===1/0)return;De.setup(Z,se,We,re,qe);let Wt,yt=oe;if(qe!==null&&(Wt=ae.get(qe),yt=Te,yt.setIndex(Wt)),Z.isMesh)se.wireframe===!0?(j.setLineWidth(se.wireframeLinewidth*ue()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(Z.isLine){let Ye=se.linewidth;Ye===void 0&&(Ye=1),j.setLineWidth(Ye*ue()),Z.isLineSegments?yt.setMode(P.LINES):Z.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else Z.isPoints?yt.setMode(P.POINTS):Z.isSprite&&yt.setMode(P.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)yt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))yt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ye=Z._multiDrawStarts,On=Z._multiDrawCounts,ht=Z._multiDrawCount,dn=qe?ae.get(qe).bytesPerElement:1,xn=ge.get(se).currentProgram.getUniforms();for(let en=0;en<ht;en++)xn.setValue(P,"_gl_DrawID",en),yt.render(Ye[en]/dn,On[en])}else if(Z.isInstancedMesh)yt.renderInstances($e,st,Z.count);else if(re.isInstancedBufferGeometry){let Ye=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,On=Math.min(re.instanceCount,Ye);yt.renderInstances($e,st,On)}else yt.render($e,st)};function rt(E,Y,re){E.transparent===!0&&E.side===St&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,Rn(E,Y,re),E.side=bi,E.needsUpdate=!0,Rn(E,Y,re),E.side=St):Rn(E,Y,re)}this.compile=function(E,Y,re=null){re===null&&(re=E),p=et.get(re),p.init(Y),y.push(p),re.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),E!==re&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let se=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let ze=0;ze<Ee.length;ze++){let We=Ee[ze];rt(We,re,Z),se.add(We)}else rt(Ee,re,Z),se.add(Ee)}),y.pop(),p=null,se},this.compileAsync=function(E,Y,re=null){let se=this.compile(E,Y,re);return new Promise(Z=>{function Ee(){if(se.forEach(function(ze){ge.get(ze).currentProgram.isReady()&&se.delete(ze)}),se.size===0){Z(E);return}setTimeout(Ee,10)}D.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let pt=null;function Ot(E){pt&&pt(E)}function fn(){Gt.stop()}function Qt(){Gt.start()}let Gt=new vd;Gt.setAnimationLoop(Ot),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(E){pt=E,te.setAnimationLoop(E),E===null?Gt.stop():Gt.start()},te.addEventListener("sessionstart",fn),te.addEventListener("sessionend",Qt),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(Y),Y=te.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,Y,w),p=et.get(E,y.length),p.init(Y),y.push(p),pe.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O.setFromProjectionMatrix(pe),V=this.localClippingEnabled,q=Se.init(this.clippingPlanes,V),m=Le.get(E,v.length),m.init(),v.push(m),te.enabled===!0&&te.isPresenting===!0){let Ee=_.xr.getDepthSensingMesh();Ee!==null&&gn(Ee,Y,-1/0,_.sortObjects)}gn(E,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(de,z),ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ie&&Ze.addToRenderList(m,E),this.info.render.frame++,q===!0&&Se.beginShadows();let re=p.state.shadowsArray;Oe.render(re,E,Y),q===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,Z=m.transmissive;if(p.setupLights(),Y.isArrayCamera){let Ee=Y.cameras;if(Z.length>0)for(let ze=0,We=Ee.length;ze<We;ze++){let qe=Ee[ze];Un(se,Z,E,qe)}ie&&Ze.render(E);for(let ze=0,We=Ee.length;ze<We;ze++){let qe=Ee[ze];ci(m,E,qe,qe.viewport)}}else Z.length>0&&Un(se,Z,E,Y),ie&&Ze.render(E),ci(m,E,Y);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(_,E,Y),De.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],q===!0&&Se.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function gn(E,Y,re,se){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||O.intersectsSprite(E)){se&&ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let ze=le.update(E),We=E.material;We.visible&&m.push(E,ze,We,re,ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||O.intersectsObject(E))){let ze=le.update(E),We=E.material;if(se&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ve.copy(E.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),ve.copy(ze.boundingSphere.center)),ve.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(We)){let qe=ze.groups;for(let nt=0,ot=qe.length;nt<ot;nt++){let Ae=qe[nt],$e=We[Ae.materialIndex];$e&&$e.visible&&m.push(E,ze,$e,re,ve.z,Ae)}}else We.visible&&m.push(E,ze,We,re,ve.z,null)}}let Ee=E.children;for(let ze=0,We=Ee.length;ze<We;ze++)gn(Ee[ze],Y,re,se)}function ci(E,Y,re,se){let Z=E.opaque,Ee=E.transmissive,ze=E.transparent;p.setupLightsView(re),q===!0&&Se.setGlobalState(_.clippingPlanes,re),se&&j.viewport(I.copy(se)),Z.length>0&&Lt(Z,Y,re),Ee.length>0&&Lt(Ee,Y,re),ze.length>0&&Lt(ze,Y,re),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Un(E,Y,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new gi(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?er:Xi,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Ee=p.state.transmissionRenderTarget[se.id],ze=se.viewport||I;Ee.setSize(ze.z,ze.w);let We=_.getRenderTarget();_.setRenderTarget(Ee),_.getClearColor(k),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),ie&&Ze.render(re);let qe=_.toneMapping;_.toneMapping=gs;let nt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),q===!0&&Se.setGlobalState(_.clippingPlanes,se),Lt(E,re,se),R.updateMultisampleRenderTarget(Ee),R.updateRenderTargetMipmap(Ee),D.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Ae=0,$e=Y.length;Ae<$e;Ae++){let Xe=Y[Ae],st=Xe.object,Wt=Xe.geometry,yt=Xe.material,Ye=Xe.group;if(yt.side===St&&st.layers.test(se.layers)){let On=yt.side;yt.side=cn,yt.needsUpdate=!0,Fn(st,re,se,Wt,yt,Ye),yt.side=On,yt.needsUpdate=!0,ot=!0}}ot===!0&&(R.updateMultisampleRenderTarget(Ee),R.updateRenderTargetMipmap(Ee))}_.setRenderTarget(We),_.setClearColor(k,$),nt!==void 0&&(se.viewport=nt),_.toneMapping=qe}function Lt(E,Y,re){let se=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,Ee=E.length;Z<Ee;Z++){let ze=E[Z],We=ze.object,qe=ze.geometry,nt=se===null?ze.material:se,ot=ze.group;We.layers.test(re.layers)&&Fn(We,Y,re,qe,nt,ot)}}function Fn(E,Y,re,se,Z,Ee){E.onBeforeRender(_,Y,re,se,Z,Ee),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(_,Y,re,se,E,Ee),Z.transparent===!0&&Z.side===St&&Z.forceSinglePass===!1?(Z.side=cn,Z.needsUpdate=!0,_.renderBufferDirect(re,Y,se,Z,E,Ee),Z.side=bi,Z.needsUpdate=!0,_.renderBufferDirect(re,Y,se,Z,E,Ee),Z.side=St):_.renderBufferDirect(re,Y,se,Z,E,Ee),E.onAfterRender(_,Y,re,se,Z,Ee)}function Rn(E,Y,re){Y.isScene!==!0&&(Y=ke);let se=ge.get(E),Z=p.state.lights,Ee=p.state.shadowsArray,ze=Z.state.version,We=Be.getParameters(E,Z.state,Ee,Y,re),qe=Be.getProgramCacheKey(We),nt=se.programs;se.environment=E.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(E.isMeshStandardMaterial?K:T).get(E.envMap||se.environment),se.envMapRotation=se.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,nt===void 0&&(E.addEventListener("dispose",Ke),nt=new Map,se.programs=nt);let ot=nt.get(qe);if(ot!==void 0){if(se.currentProgram===ot&&se.lightsStateVersion===ze)return Zt(E,We),ot}else We.uniforms=Be.getUniforms(E),E.onBeforeCompile(We,_),ot=Be.acquireProgram(We,qe),nt.set(qe,ot),se.uniforms=We.uniforms;let Ae=se.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=Se.uniform),Zt(E,We),se.needsLights=hr(E),se.lightsStateVersion=ze,se.needsLights&&(Ae.ambientLightColor.value=Z.state.ambient,Ae.lightProbe.value=Z.state.probe,Ae.directionalLights.value=Z.state.directional,Ae.directionalLightShadows.value=Z.state.directionalShadow,Ae.spotLights.value=Z.state.spot,Ae.spotLightShadows.value=Z.state.spotShadow,Ae.rectAreaLights.value=Z.state.rectArea,Ae.ltc_1.value=Z.state.rectAreaLTC1,Ae.ltc_2.value=Z.state.rectAreaLTC2,Ae.pointLights.value=Z.state.point,Ae.pointLightShadows.value=Z.state.pointShadow,Ae.hemisphereLights.value=Z.state.hemi,Ae.directionalShadowMap.value=Z.state.directionalShadowMap,Ae.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ae.spotShadowMap.value=Z.state.spotShadowMap,Ae.spotLightMatrix.value=Z.state.spotLightMatrix,Ae.spotLightMap.value=Z.state.spotLightMap,Ae.pointShadowMap.value=Z.state.pointShadowMap,Ae.pointShadowMatrix.value=Z.state.pointShadowMatrix),se.currentProgram=ot,se.uniformsList=null,ot}function Li(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Lr.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function Zt(E,Y){let re=ge.get(E);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function li(E,Y,re,se,Z){Y.isScene!==!0&&(Y=ke),R.resetTextureUnits();let Ee=Y.fog,ze=se.isMeshStandardMaterial?Y.environment:null,We=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Mn,qe=(se.isMeshStandardMaterial?K:T).get(se.envMap||ze),nt=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ot=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ae=!!re.morphAttributes.position,$e=!!re.morphAttributes.normal,Xe=!!re.morphAttributes.color,st=gs;se.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(st=_.toneMapping);let Wt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,yt=Wt!==void 0?Wt.length:0,Ye=ge.get(se),On=p.state.lights;if(q===!0&&(V===!0||E!==b)){let Bt=E===b&&se.id===M;Se.setState(se,E,Bt)}let ht=!1;se.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==On.state.version||Ye.outputColorSpace!==We||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==qe||se.fog===!0&&Ye.fog!==Ee||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Se.numPlanes||Ye.numIntersection!==Se.numIntersection)||Ye.vertexAlphas!==nt||Ye.vertexTangents!==ot||Ye.morphTargets!==Ae||Ye.morphNormals!==$e||Ye.morphColors!==Xe||Ye.toneMapping!==st||Ye.morphTargetsCount!==yt)&&(ht=!0):(ht=!0,Ye.__version=se.version);let dn=Ye.currentProgram;ht===!0&&(dn=Rn(se,Y,Z));let xn=!1,en=!1,os=!1,Ct=dn.getUniforms(),Bn=Ye.uniforms;if(j.useProgram(dn.program)&&(xn=!0,en=!0,os=!0),se.id!==M&&(M=se.id,en=!0),xn||b!==E){j.buffers.depth.getReversed()?(J.copy(E.projectionMatrix),rm(J),om(J),Ct.setValue(P,"projectionMatrix",J)):Ct.setValue(P,"projectionMatrix",E.projectionMatrix),Ct.setValue(P,"viewMatrix",E.matrixWorldInverse);let Cn=Ct.map.cameraPosition;Cn!==void 0&&Cn.setValue(P,be.setFromMatrixPosition(E.matrixWorld)),X.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,en=!0,os=!0)}if(Z.isSkinnedMesh){Ct.setOptional(P,Z,"bindMatrix"),Ct.setOptional(P,Z,"bindMatrixInverse");let Bt=Z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Ct.setValue(P,"boneTexture",Bt.boneTexture,R))}Z.isBatchedMesh&&(Ct.setOptional(P,Z,"batchingTexture"),Ct.setValue(P,"batchingTexture",Z._matricesTexture,R),Ct.setOptional(P,Z,"batchingIdTexture"),Ct.setValue(P,"batchingIdTexture",Z._indirectTexture,R),Ct.setOptional(P,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ct.setValue(P,"batchingColorTexture",Z._colorsTexture,R));let hi=re.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&Q.update(Z,re,dn),(en||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,Ct.setValue(P,"receiveShadow",Z.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Bn.envMap.value=qe,Bn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(Bn.envMapIntensity.value=Y.environmentIntensity),en&&(Ct.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&yi(Bn,os),Ee&&se.fog===!0&&Me.refreshFogUniforms(Bn,Ee),Me.refreshMaterialUniforms(Bn,se,H,G,p.state.transmissionRenderTarget[E.id]),Lr.upload(P,Li(Ye),Bn,R)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Lr.upload(P,Li(Ye),Bn,R),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ct.setValue(P,"center",Z.center),Ct.setValue(P,"modelViewMatrix",Z.modelViewMatrix),Ct.setValue(P,"normalMatrix",Z.normalMatrix),Ct.setValue(P,"modelMatrix",Z.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Bt=se.uniformsGroups;for(let Cn=0,In=Bt.length;Cn<In;Cn++){let Iu=Bt[Cn];F.update(Iu,dn),F.bind(Iu,dn)}}return dn}function yi(E,Y){E.ambientLightColor.needsUpdate=Y,E.lightProbe.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function hr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,Y,re){ge.get(E.texture).__webglTexture=Y,ge.get(E.depthTexture).__webglTexture=re;let se=ge.get(E);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||D.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Y){let re=ge.get(E);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,re=0){w=E,A=Y,S=re;let se=!0,Z=null,Ee=!1,ze=!1;if(E){let qe=ge.get(E);if(qe.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(P.FRAMEBUFFER,null),se=!1;else if(qe.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(qe.__hasExternalTextures)R.rebindTextures(E,ge.get(E.texture).__webglTexture,ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(qe.__boundDepthTexture!==Ae){if(Ae!==null&&ge.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let nt=E.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ze=!0);let ot=ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ot[Y])?Z=ot[Y][re]:Z=ot[Y],Ee=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?Z=ge.get(E).__webglMultisampledFramebuffer:Array.isArray(ot)?Z=ot[re]:Z=ot,I.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else I.copy(L).multiplyScalar(H).floor(),U.copy(ee).multiplyScalar(H).floor(),B=ne;if(j.bindFramebuffer(P.FRAMEBUFFER,Z)&&se&&j.drawBuffers(E,Z),j.viewport(I),j.scissor(U),j.setScissorTest(B),Ee){let qe=ge.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Y,qe.__webglTexture,re)}else if(ze){let qe=ge.get(E.texture),nt=Y||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,qe.__webglTexture,re||0,nt)}M=-1},this.readRenderTargetPixels=function(E,Y,re,se,Z,Ee,ze){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){j.bindFramebuffer(P.FRAMEBUFFER,We);try{let qe=E.texture,nt=qe.format,ot=qe.type;if(!X.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-se&&re>=0&&re<=E.height-Z&&P.readPixels(Y,re,se,Z,we.convert(nt),we.convert(ot),Ee)}finally{let qe=w!==null?ge.get(w).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,Y,re,se,Z,Ee,ze){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(We=We[ze]),We){let qe=E.texture,nt=qe.format,ot=qe.type;if(!X.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=E.width-se&&re>=0&&re<=E.height-Z){j.bindFramebuffer(P.FRAMEBUFFER,We);let Ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.bufferData(P.PIXEL_PACK_BUFFER,Ee.byteLength,P.STREAM_READ),P.readPixels(Y,re,se,Z,we.convert(nt),we.convert(ot),0);let $e=w!==null?ge.get(w).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,$e);let Xe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sm(P,Xe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ee),P.deleteBuffer(Ae),P.deleteSync(Xe),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Y=null,re=0){E.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1]);let se=Math.pow(2,-re),Z=Math.floor(E.image.width*se),Ee=Math.floor(E.image.height*se),ze=Y!==null?Y.x:0,We=Y!==null?Y.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,re,0,0,ze,We,Z,Ee),j.unbindTexture()},this.copyTextureToTexture=function(E,Y,re=null,se=null,Z=0){E.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,E=arguments[1],Y=arguments[2],Z=arguments[3]||0,re=null);let Ee,ze,We,qe,nt,ot,Ae,$e,Xe,st=E.isCompressedTexture?E.mipmaps[Z]:E.image;re!==null?(Ee=re.max.x-re.min.x,ze=re.max.y-re.min.y,We=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,nt=re.min.y,ot=re.isBox3?re.min.z:0):(Ee=st.width,ze=st.height,We=st.depth||1,qe=0,nt=0,ot=0),se!==null?(Ae=se.x,$e=se.y,Xe=se.z):(Ae=0,$e=0,Xe=0);let Wt=we.convert(Y.format),yt=we.convert(Y.type),Ye;Y.isData3DTexture?(R.setTexture3D(Y,0),Ye=P.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(R.setTexture2DArray(Y,0),Ye=P.TEXTURE_2D_ARRAY):(R.setTexture2D(Y,0),Ye=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Y.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Y.unpackAlignment);let On=P.getParameter(P.UNPACK_ROW_LENGTH),ht=P.getParameter(P.UNPACK_IMAGE_HEIGHT),dn=P.getParameter(P.UNPACK_SKIP_PIXELS),xn=P.getParameter(P.UNPACK_SKIP_ROWS),en=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,st.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,st.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qe),P.pixelStorei(P.UNPACK_SKIP_ROWS,nt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ot);let os=E.isDataArrayTexture||E.isData3DTexture,Ct=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Bn=ge.get(E),hi=ge.get(Y),Bt=ge.get(Bn.__renderTarget),Cn=ge.get(hi.__renderTarget);j.bindFramebuffer(P.READ_FRAMEBUFFER,Bt.__webglFramebuffer),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let In=0;In<We;In++)os&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(E).__webglTexture,Z,ot+In),E.isDepthTexture?(Ct&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.get(Y).__webglTexture,Z,Xe+In),P.blitFramebuffer(qe,nt,Ee,ze,Ae,$e,Ee,ze,P.DEPTH_BUFFER_BIT,P.NEAREST)):Ct?P.copyTexSubImage3D(Ye,Z,Ae,$e,Xe+In,qe,nt,Ee,ze):P.copyTexSubImage2D(Ye,Z,Ae,$e,Xe+In,qe,nt,Ee,ze);j.bindFramebuffer(P.READ_FRAMEBUFFER,null),j.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ct?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ye,Z,Ae,$e,Xe,Ee,ze,We,Wt,yt,st.data):Y.isCompressedArrayTexture?P.compressedTexSubImage3D(Ye,Z,Ae,$e,Xe,Ee,ze,We,Wt,st.data):P.texSubImage3D(Ye,Z,Ae,$e,Xe,Ee,ze,We,Wt,yt,st):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Z,Ae,$e,Ee,ze,Wt,yt,st.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Z,Ae,$e,st.width,st.height,Wt,st.data):P.texSubImage2D(P.TEXTURE_2D,Z,Ae,$e,Ee,ze,Wt,yt,st);P.pixelStorei(P.UNPACK_ROW_LENGTH,On),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht),P.pixelStorei(P.UNPACK_SKIP_PIXELS,dn),P.pixelStorei(P.UNPACK_SKIP_ROWS,xn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,en),Z===0&&Y.generateMipmaps&&P.generateMipmap(Ye),j.unbindTexture()},this.copyTextureToTexture3D=function(E,Y,re=null,se=null,Z=0){return E.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,E=arguments[2],Y=arguments[3],Z=arguments[4]||0),Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Y,re,se,Z)},this.initRenderTarget=function(E){ge.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){A=0,S=0,w=null,j.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}},zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yr=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xt,this.environmentIntensity=1,this.environmentRotation=new Xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new N,Vo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ff=new N,Of=new vt,Bf=new vt,ex=new N,zf=new tt,Ua=new N,wc=new Vn,kf=new tt,Tc=new Vr,s0=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bu,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(s),e.ray.intersectsSphere(wc)!==!1&&(kf.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(kf),!(this.boundingBox!==null&&Tc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Tc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===C1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Of.fromBufferAttribute(s.attributes.skinIndex,e),Bf.fromBufferAttribute(s.attributes.skinWeight,e),Ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bf.getComponent(r);if(o!==0){let a=Of.getComponent(r);zf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ex.copy(Ff).applyMatrix4(zf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},r0=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,c,l=vn,h=vn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vf=new tt,tx=new tt,o0=class i{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:tx;Vf.multiplyMatrices(a,t[r]),Vf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new r0(t,e,e,$n,mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ho),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ys=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new tt,Hf=new tt,Fa=[],Gf=new jn,nx=new tt,bo=new ft,So=new Vn,Tn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,nx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Gf.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),So.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Hf.multiplyMatrices(n,Tr),bo.matrixWorld=Hf,bo.raycast(e,Fa);for(let o=0,a=Fa.length;o<a;o++){let c=Fa[o];c.instanceId=r,c.object=this,t.push(c)}Fa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new r0(new Float32Array(s*this.count),s,this.count,ih,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Zs=class extends Ln{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},a0=new N,c0=new N,Wf=new tt,wo=new Vr,Oa=new Vn,Ac=new N,Xf=new N,Zr=class extends wt{constructor(e=new xt,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)a0.fromBufferAttribute(t,s-1),c0.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=a0.distanceTo(c0);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;Wf.copy(s).invert(),wo.copy(e.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),y=Ba(this,e,wo,c,p,v);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Ba(this,e,wo,c,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Ba(this,e,wo,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Ba(this,e,wo,c,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(a0.fromBufferAttribute(o,s),c0.fromBufferAttribute(o,r),t.distanceSqToSegment(a0,c0,Ac,Xf)>n)return;Ac.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ac);if(!(c<e.near||c>e.far))return{distance:c,point:Xf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var qf=new N,Yf=new N,$r=class extends Zr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qf.fromBufferAttribute(t,s),Yf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo(Yf);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},l0=class extends Zr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Go=class extends Ln{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zf=new tt,Ll=new Vr,za=new Vn,ka=new N,h0=class extends wt{constructor(e=new xt,t=new Go){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Zf.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(Zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);ka.fromBufferAttribute(u,m),$f(ka,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ka.fromBufferAttribute(u,g),$f(ka,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $f(i,e,t,n,s,r,o){let a=Ll.distanceSqToPoint(i);if(a<t){let c=new N;Ll.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var An=class extends ln{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ie:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],o=[],a=new N,c=new tt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(an(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(an(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wo=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dl=class extends Wo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Va=new N,Ec=new hh,Rc=new hh,Cc=new hh,Si=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),l=Va);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ec.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Rc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Cc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Cc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ec.calc(c),Rc.calc(c),Cc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Kf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function ix(i,e){let t=1-i;return t*t*e}function sx(i,e){return 2*(1-i)*i*e}function rx(i,e){return i*i*e}function Lo(i,e,t,n){return ix(i,e)+sx(i,t)+rx(i,n)}function ox(i,e){let t=1-i;return t*t*t*e}function ax(i,e){let t=1-i;return 3*t*t*i*e}function cx(i,e){return 3*(1-i)*i*i*e}function lx(i,e){return i*i*i*e}function Do(i,e,t,n,s){return ox(i,e)+ax(i,t)+cx(i,n)+lx(i,s)}var u0=class extends Jn{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends Jn{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y),Do(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},f0=class extends Jn{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends Jn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},d0=class extends Jn{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},p0=class extends Jn{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(e,s.x,r.x,o.x),Lo(e,s.y,r.y,o.y),Lo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},m0=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Kf(a,c.x,l.x,h.x,u.x),Kf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},g0=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Si,CubicBezierCurve:u0,CubicBezierCurve3:Xo,EllipseCurve:Wo,LineCurve:f0,LineCurve3:Nl,QuadraticBezierCurve:d0,QuadraticBezierCurve3:p0,SplineCurve:m0}),Ul=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new g0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new g0[s.type]().fromJSON(s))}return this}},x0=class extends Ul{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new f0(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new d0(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new u0(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new m0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Wo(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var _0=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,h=new Ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function v(){let _=new N,C=new N,A=0,S=(t-e)/n;for(let w=0;w<=r;w++){let M=[],b=w/r,I=b*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,k=B*c+a,$=Math.sin(k),W=Math.cos(k);C.x=I*$,C.y=-b*n+m,C.z=I*W,u.push(C.x,C.y,C.z),_.set($,S,W).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-b),M.push(g++)}x.push(M)}for(let w=0;w<s;w++)for(let M=0;M<r;M++){let b=x[M][w],I=x[M+1][w],U=x[M+1][w+1],B=x[M][w+1];(e>0||M!==0)&&(h.push(b,I,B),A+=3),(t>0||M!==r-1)&&(h.push(I,U,B),A+=3)}l.addGroup(p,A,0),p+=A}function y(_){let C=g,A=new Ie,S=new N,w=0,M=_===!0?e:t,b=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let k=U/s*c+a,$=Math.cos(k),W=Math.sin(k);S.x=M*W,S.y=m*b,S.z=M*$,u.push(S.x,S.y,S.z),f.push(0,b,0),A.x=$*.5+.5,A.y=W*.5*b+.5,d.push(A.x,A.y),g++}for(let U=0;U<s;U++){let B=C+U,k=I+U;_===!0?h.push(k,k+1,B):h.push(k+1,k,B),w+=3}l.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new N,_=new N,C=new N;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],_),d(t[A+2],C),c(y,_,C,v)}function c(v,y,_,C){let A=C+1,S=[];for(let w=0;w<=A;w++){S[w]=[];let M=v.clone().lerp(_,w/A),b=y.clone().lerp(_,w/A),I=A-w;for(let U=0;U<=I;U++)U===0&&w===A?S[w][U]=M:S[w][U]=M.clone().lerp(b,U/I)}for(let w=0;w<A;w++)for(let M=0;M<2*(A-w)-1;M++){let b=Math.floor(M/2);M%2===0?(f(S[w][b+1]),f(S[w+1][b]),f(S[w][b])):(f(S[w][b+1]),f(S[w+1][b+1]),f(S[w+1][b]))}}function l(v){let y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new N;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],C=o[v+4],A=Math.max(y,_,C),S=Math.min(y,_,C);A>.9&&S<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let v=new N,y=new N,_=new N,C=new N,A=new Ie,S=new Ie,w=new Ie;for(let M=0,b=0;M<r.length;M+=9,b+=6){v.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),A.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),w.set(o[b+4],o[b+5]),C.copy(v).add(y).add(_).divideScalar(3);let I=m(C);x(A,b+0,v,I),x(S,b+2,y,I),x(w,b+4,_,I)}}function x(v,y,_,C){C<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var $s=class extends x0{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new x0().fromJSON(s))}return this}},hx={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Td(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=mx(i,e,r,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return qo(r,o,t,a,c,d,0),o}};function Td(i,e,t,n,s){let r,o;if(s===Ax(i,e,t,n)>0)for(r=e;r<t;r+=n)o=jf(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=jf(r,i[r],i[r+1],o);return o&&R0(o,o.next)&&(Zo(o),o=o.next),o}function Ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(R0(t,t.next)||zt(t.prev,t,t.next)===0)){if(Zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&vx(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?fx(i,n,s,r):ux(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Zo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=dx(Ks(i),e,t),qo(i,e,t,n,s,r,2)):o===2&&px(i,e,t,n,s,r):qo(Ks(i),e,t,n,s,r,1);break}}}function ux(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Rr(s,a,r,c,o,l,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(zt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=Ol(d,g,e,t,n),v=Ol(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Rr(a,h,c,u,l,f,y.x,y.y)&&zt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Rr(a,h,c,u,l,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Rr(a,h,c,u,l,f,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Rr(a,h,c,u,l,f,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dx(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!R0(s,r)&&Ad(s,n,n.next,r)&&Yo(s,r)&&Yo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Zo(n),Zo(n.next),n=i=r),n=n.next}while(n!==i);return Ks(n)}function px(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sx(o,a)){let c=Ed(o,a);o=Ks(o,o.next),c=Ks(c,c.next),qo(o,e,t,n,s,r,0),qo(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function mx(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Td(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(bx(l));for(s.sort(gx),r=0;r<s.length;r++)t=xx(s[r],t);return t}function gx(i,e){return i.x-e.x}function xx(i,e){let t=_x(i,e);if(!t)return e;let n=Ed(t,i);return Ks(n,n.next),Ks(t,t.next)}function _x(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Rr(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Yo(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&yx(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function yx(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function vx(i,e,t,n){let s=i;do s.z===0&&(s.z=Ol(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mx(s)}function Mx(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function Ol(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rr(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Sx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wx(i,e)&&(Yo(i,e)&&Yo(e,i)&&Tx(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||R0(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function R0(i,e){return i.x===e.x&&i.y===e.y}function Ad(i,e,t,n){let s=Ga(zt(i,e,t)),r=Ga(zt(i,e,n)),o=Ga(zt(t,n,i)),a=Ga(zt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ha(i,t,e)||r===0&&Ha(i,n,e)||o===0&&Ha(t,i,n)||a===0&&Ha(t,e,n))}function Ha(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function wx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ad(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Yo(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function Tx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ed(i,e){let t=new Bl(i.i,i.x,i.y),n=new Bl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function jf(i,e,t,n){let s=new Bl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ax(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var No=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Jf(e),Qf(n,e);let o=e.length;t.forEach(Jf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qf(n,t[c]);let a=hx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Jf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Kr=class i extends xt{constructor(e=new $s([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ex,y,_=!1,C,A,S,w;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,C=p.computeFrenetFrames(h,!1),A=new N,S=new N,w=new N),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(l),b=M.shape,I=M.holes;if(!No.isClockWise(b)){b=b.reverse();for(let ie=0,ue=I.length;ie<ue;ie++){let P=I[ie];No.isClockWise(P)&&(I[ie]=P.reverse())}}let B=No.triangulateShape(b,I),k=b;for(let ie=0,ue=I.length;ie<ue;ie++){let P=I[ie];b=b.concat(P)}function $(ie,ue,P){return ue||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ue,P)}let W=b.length,G=B.length;function H(ie,ue,P){let Ue,D,X,j=ie.x-ue.x,xe=ie.y-ue.y,ge=P.x-ie.x,R=P.y-ie.y,T=j*j+xe*xe,K=j*R-xe*ge;if(Math.abs(K)>Number.EPSILON){let ae=Math.sqrt(T),me=Math.sqrt(ge*ge+R*R),le=ue.x-xe/ae,Be=ue.y+j/ae,Me=P.x-R/me,Le=P.y+ge/me,et=((Me-le)*R-(Le-Be)*ge)/(j*R-xe*ge);Ue=le+j*et-ie.x,D=Be+xe*et-ie.y;let Se=Ue*Ue+D*D;if(Se<=2)return new Ie(Ue,D);X=Math.sqrt(Se/2)}else{let ae=!1;j>Number.EPSILON?ge>Number.EPSILON&&(ae=!0):j<-Number.EPSILON?ge<-Number.EPSILON&&(ae=!0):Math.sign(xe)===Math.sign(R)&&(ae=!0),ae?(Ue=-xe,D=j,X=Math.sqrt(T)):(Ue=j,D=xe,X=Math.sqrt(T/2))}return new Ie(Ue/X,D/X)}let de=[];for(let ie=0,ue=k.length,P=ue-1,Ue=ie+1;ie<ue;ie++,P++,Ue++)P===ue&&(P=0),Ue===ue&&(Ue=0),de[ie]=H(k[ie],k[P],k[Ue]);let z=[],L,ee=de.concat();for(let ie=0,ue=I.length;ie<ue;ie++){let P=I[ie];L=[];for(let Ue=0,D=P.length,X=D-1,j=Ue+1;Ue<D;Ue++,X++,j++)X===D&&(X=0),j===D&&(j=0),L[Ue]=H(P[Ue],P[X],P[j]);z.push(L),ee=ee.concat(L)}for(let ie=0;ie<m;ie++){let ue=ie/m,P=d*Math.cos(ue*Math.PI/2),Ue=g*Math.sin(ue*Math.PI/2)+x;for(let D=0,X=k.length;D<X;D++){let j=$(k[D],de[D],Ue);J(j.x,j.y,-P)}for(let D=0,X=I.length;D<X;D++){let j=I[D];L=z[D];for(let xe=0,ge=j.length;xe<ge;xe++){let R=$(j[xe],L[xe],Ue);J(R.x,R.y,-P)}}}let ne=g+x;for(let ie=0;ie<W;ie++){let ue=f?$(b[ie],ee[ie],ne):b[ie];_?(S.copy(C.normals[0]).multiplyScalar(ue.x),A.copy(C.binormals[0]).multiplyScalar(ue.y),w.copy(y[0]).add(S).add(A),J(w.x,w.y,w.z)):J(ue.x,ue.y,0)}for(let ie=1;ie<=h;ie++)for(let ue=0;ue<W;ue++){let P=f?$(b[ue],ee[ue],ne):b[ue];_?(S.copy(C.normals[ie]).multiplyScalar(P.x),A.copy(C.binormals[ie]).multiplyScalar(P.y),w.copy(y[ie]).add(S).add(A),J(w.x,w.y,w.z)):J(P.x,P.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let ue=ie/m,P=d*Math.cos(ue*Math.PI/2),Ue=g*Math.sin(ue*Math.PI/2)+x;for(let D=0,X=k.length;D<X;D++){let j=$(k[D],de[D],Ue);J(j.x,j.y,u+P)}for(let D=0,X=I.length;D<X;D++){let j=I[D];L=z[D];for(let xe=0,ge=j.length;xe<ge;xe++){let R=$(j[xe],L[xe],Ue);_?J(R.x,R.y+y[h-1].y,y[h-1].x+P):J(R.x,R.y,u+P)}}}O(),q();function O(){let ie=s.length/3;if(f){let ue=0,P=W*ue;for(let Ue=0;Ue<G;Ue++){let D=B[Ue];pe(D[2]+P,D[1]+P,D[0]+P)}ue=h+m*2,P=W*ue;for(let Ue=0;Ue<G;Ue++){let D=B[Ue];pe(D[0]+P,D[1]+P,D[2]+P)}}else{for(let ue=0;ue<G;ue++){let P=B[ue];pe(P[2],P[1],P[0])}for(let ue=0;ue<G;ue++){let P=B[ue];pe(P[0]+W*h,P[1]+W*h,P[2]+W*h)}}n.addGroup(ie,s.length/3-ie,0)}function q(){let ie=s.length/3,ue=0;V(k,ue),ue+=k.length;for(let P=0,Ue=I.length;P<Ue;P++){let D=I[P];V(D,ue),ue+=D.length}n.addGroup(ie,s.length/3-ie,1)}function V(ie,ue){let P=ie.length;for(;--P>=0;){let Ue=P,D=P-1;D<0&&(D=ie.length-1);for(let X=0,j=h+m*2;X<j;X++){let xe=W*X,ge=W*(X+1),R=ue+Ue+xe,T=ue+D+xe,K=ue+D+ge,ae=ue+Ue+ge;be(R,T,K,ae)}}}function J(ie,ue,P){c.push(ie),c.push(ue),c.push(P)}function pe(ie,ue,P){ve(ie),ve(ue),ve(P);let Ue=s.length/3,D=v.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);ke(D[0]),ke(D[1]),ke(D[2])}function be(ie,ue,P,Ue){ve(ie),ve(ue),ve(Ue),ve(ue),ve(P),ve(Ue);let D=s.length/3,X=v.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);ke(X[0]),ke(X[1]),ke(X[3]),ke(X[1]),ke(X[2]),ke(X[3])}function ve(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function ke(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new g0[s.type]().fromJSON(s)),new i(n,e.options)}},Ex={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ie(r,o),new Ie(a,c),new Ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ie(o,1-c),new Ie(l,1-u),new Ie(f,1-g),new Ie(x,1-p)]:[new Ie(a,1-c),new Ie(h,1-u),new Ie(d,1-g),new Ie(m,1-p)]}};function Rx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var js=class i extends Fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Hn=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let C=0;C<=t;C++){let A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],C=h[p+1][v],A=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,A),(p!==n-1||c<Math.PI)&&d.push(_,C,A)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _s=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var jr=class i extends xt{constructor(e=new p0(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new Ie,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),p()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],C=o.binormals[y];for(let A=0;A<=s;A++){let S=A/s*Math.PI*2,w=Math.sin(S),M=-Math.cos(S);c.x=M*_.x+w*C.x,c.y=M*_.y+w*C.y,c.z=M*_.z+w*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let C=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),S=(s+1)*y+_,w=(s+1)*(y-1)+_;g.push(C,A,w),g.push(A,S,w)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new g0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends Ln{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gn=class extends bt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Wn=class extends Ln{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xt,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Wa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ix(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Rd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ys=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends ys{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=e,a=2*t-n;break;case Vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ku:o=e,c=2*n-t;break;case Vu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+v*o[l+C]+y*o[c+C]+_*o[u+C];return r}},kl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Vl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case j0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return j0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Cx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===j0,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=zr;var vs=class extends Qn{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Br;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var y0=class extends Qn{};y0.prototype.ValueTypeName="color";var Yi=class extends Qn{};Yi.prototype.ValueTypeName="number";var Hl=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)lt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zi=class extends Qn{InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Qn{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Br;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Qn{};$i.prototype.ValueTypeName="vector";var v0=class{constructor(e="",t=-1,n=[],s=I1){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=Ix(c);c=ed(c,1,h),l=ed(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Yi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Rd(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Yi(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n($i,d+".position",f,"pos",s),n(Zi,d+".quaternion",f,"rot",s),n($i,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Px(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return y0;case"quaternion":return Zi;case"bool":case"boolean":return vs;case"string":return Ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Px(i.type);if(i.times===void 0){let t=[],n=[];Rd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ps={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Gl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Dx=new Gl,Ki=class{constructor(e){this.manager=e!==void 0?e:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Wl=class extends Error{constructor(e,t){super(e),this.response=t}},$o=class extends Ki{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Bi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let A=0,S=h.length;A<S;A++){let w=h[A];w.onProgress&&w.onProgress(C)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Wl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ps.add(e,l);let h=Bi[e];delete Bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Bi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Bi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xl=class extends Ki{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Oo("img");function c(){h(),ps.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Js=class extends Ki{constructor(e){super(e)}load(e,t,n,s){let r=new ln,o=new Xl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Jr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},M0=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ic=new tt,td=new N,nd=new N,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=class extends Ko{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=kr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},b0=class extends Jr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new tt,To=new N,Pc=new N,Yl=class extends Ko{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),n.position.copy(To),Pc.copy(n.position),Pc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pc),n.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}},bs=class extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zl=class extends Ko{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ss=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var S0=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ps.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ps.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(e,c),r.manager.itemStart(e)}};var uh="\\[\\]\\.:\\/",Nx=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",Ux="[^"+uh.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",fh),Ox=/(WCOD+)?/.source.replace("WCOD",Ux),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),kx=new RegExp("^"+Fx+Ox+Bx+zx+"$"),Vx=["material","materials","bones","map"],$l=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(e){let t=kx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=$l;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c6=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _e=(i=0,e=0,t=0)=>new N(i,e,t),{sin:ce,cos:He,PI:Pe,sqrt:l6}=Math,It=(i,e,t)=>i+(e-i)*t;function he(i,e=0,t=1){let n=ji.clamp((i-e)/(t-e),0,1);return n*n*n*(10+n*(-15+6*n))}function kt(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function it(i,e=0,t=0,n=0){let s=new Kt;return i.add(s),s.position.set(e,t,n),s}function ut(i,e,t,n=0,s=0,r=0){let o=new ft(e,t);return i.add(o),o.position.set(n,s,r),o}function Pt(i,e=.7,t=0){return new bt({color:i,roughness:e,metalness:t})}var Cd=new wn,Hx=new js(1,0),Gx=new qt(1,1,1,12),dh=new Wn;function eo(i,e,t,n,s=!1){if(!n.length)return;let r=new Tn(e,t,n.length),o=new wt;return n.forEach(([a,c,l,h,u,f,d,g=0,x=0,m=0],p)=>{o.position.set(c,l,h),o.scale.set(u,f,d),o.rotation.set(x,g,m,"YXZ"),o.updateMatrix(),r.setMatrixAt(p,o.matrix),r.setColorAt(p,new Ve(a))}),i.add(r),r.castShadow=s,r.receiveShadow=!0,r}function jt(i){let e=[],t=[],n=[],s=[];return{block:(...r)=>e.push(r),ball:(...r)=>t.push(r),cylinder:(...r)=>n.push(r),shine:(...r)=>s.push(r),finish(r=!1){eo(i,Cd,dh,e,r),eo(i,Hx,dh,t,r),eo(i,Gx,dh,n,r),eo(i,Cd,new Nt,s)}}}var ph=`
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
}`;function Id(i){let e={value:0},t=ut(i.scene,new Hn(1,32,18),new Ht({depthWrite:!1,side:cn,uniforms:{clock:e},vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform float clock;
    ${ph}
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
    }`}));return t.renderOrder=-20,{clock:e,sky:t}}function Pd(i){let e=i.roots.bay.root,t=i.props.aerial;t.anisotropy=Math.min(4,i.r.capabilities.getMaxAnisotropy());let n={clock:i.weather.clock,photo:{value:t},county:{value:i.props.route},groves:{value:i.props.farm}},s=`
    float bank(vec2 p,float t){
      vec2 offset=vec2(.068*t,.029*t);
      vec2 base=(p+offset)*.36;
      float broad=fbm(base+.31*noise(base*1.74));
      float detail=fbm(3.*base-vec2(.017*t,0.));
      return broad*.65+detail*.35;
    }
  `,r=ut(e,new Ft(150,150),new Ht({uniforms:n,vertexShader:`varying vec2 pos;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        pos=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`uniform sampler2D photo,county,groves;
      uniform float clock;
      varying vec2 pos;
      ${ph}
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
      }`}));r.rotation.x=-Pe/2;for(let[o,a,c]of[[.31,7.6,4],[.67,3.9,3],[1.05,3.55,3.1],[2.2,1,0],[5.25,.78,9]]){let l=ut(e,new Ft(120,120),new Ht({uniforms:{...n,scale:{value:a},seed:{value:c},level:{value:o}},transparent:!0,depthWrite:!1,side:St,vertexShader:`varying vec2 pos;
        void main(){
          vec4 world=modelMatrix*vec4(position,1.);
          pos=world.xz;
          gl_Position=projectionMatrix*viewMatrix*world;
        }`,fragmentShader:`varying vec2 pos; uniform float level,clock,scale,seed;
        ${ph}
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
        }`}),0,o,0);l.rotation.x=-Pe/2}i.bay=o=>{let a=i.weather.clock.value,c=i.cam,l=he(c.aspect,.64,1.67),h=3.95-2.18*l+.19*ce(a*.235),u=.74-1.25*l+.13*He(a*.29),f=Math.min(24.1,20.2/c.aspect/.65)+.21*ce(a*.47),[d,g]=[[3.88,-4.43],[3.13,-2.29],[2.29,-1.87],[3.25,1.61],[3,2.84]][i.zone],x=he(o,0,1.12),m=he(o,.54,4.65),p=_e(h,f+2.45*x,u);new Xo(p,_e(d,f+3,g),_e(-28.12,7.6,31.85),_e(-28.12,.18,31.85)).getPoint(m,c.position),c.rotation.set(-Pe/2,0,0)}}var Dn={x:1.01,cart:8.1,ground:-.407},to=1.12,yh=6.35,Ld=2.48,Dd=7.2,Nd=2.45,nr=10.8,ei=6.2,Wx=to,gh=to+yh,Ud=i=>-Pe*.5*he(i,Wx,gh),Jo=[{x:Dn.x,z:Dn.cart-.72-to}];for(let i=1;i<=512;i++){let e=Jo[i-1],t=yh/512,n=Ud(to+(i-.5)*t);Jo.push({x:e.x-ce(n)*t,z:e.z-He(n)*t})}var xh=Jo.at(-1),no=xh.z;function vh(i){if(i<=to)return{x:Dn.x,z:Dn.cart-.72-i,yaw:0};if(i>=gh)return{x:xh.x+i-gh,z:xh.z,yaw:-Pe/2};let e=(i-to)*512/yh,t=Math.min(511,Math.floor(e)),n=Jo[t],s=Jo[t+1];return{x:n.x+(s.x-n.x)*(e-t),z:n.z+(s.z-n.z)*(e-t),yaw:Ud(i)}}var _h=(i,e)=>{let t=Math.max(0,Math.min(1,i/e));return e*t**4*(2.5-3*t+t*t)+Math.max(0,i-e)};function Xx(i){return Ld*_h(i-.25,1.85)+(Dd-Ld)*_h(i-4.35,3.25)}function mh(i){let e=Math.min(ei,Math.max(0,i));return Dd*(e-_h(e-1.8,ei-1.8))}function Mh(i,e=0){let t=Xx(i)+mh(e),n=vh(t),s=he(e,.18,4.54);n.z-=4.4*s;let r=Math.min(ei,e+.001),o=4.4*(he(r,.18,4.54)-s);return o>0&&(n.yaw+=Math.atan2(o,mh(r)-mh(e))),{...n,distance:t}}var Fd={full:[[[-.165,.05205,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0512729,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0489631,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0451204,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0397449,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0328366,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0243955,-.139,.1667786,-.0637683,.2795993,.9433678],[-.165,.0144216,-.139,.1667786,-.0637683,.2795993,.9433678],[-.1649824,.0134537,-.1390241,.1659306,-.0636311,.2790734,.9436823],[-.1649575,.0131357,-.1390586,.1649858,-.0634766,.2784958,.9440289],[-.1649406,.0128883,-.1390889,.1639096,-.063269,.2779985,.9443768],[-.1649271,.0128366,-.1391184,.1627913,-.0630354,.2775767,.9447098],[-.1649153,.0127867,-.1391489,.1616346,-.0627792,.277216,.9450314],[-.1649049,.0127378,-.1391807,.1604252,-.0624984,.2769065,.9453468],[-.1648955,.0126889,-.1392143,.1591474,-.0621904,.2766381,.9456616],[-.1648869,.0126393,-.13925,.1577867,-.0618529,.2764031,.9459804],[-.1648789,.0125881,-.1392882,.1563282,-.0614831,.2761934,.9463079],[-.1648712,.0125345,-.1393292,.1547576,-.0610787,.2760009,.9466484],[-.1648635,.0124777,-.1393734,.1530581,-.060636,.2758187,.9470062],[-.1648584,.0124219,-.139421,.1512228,-.060137,.2757381,.9473562],[-.1648592,.0123739,-.1394722,.1492513,-.0595573,.2758962,.9476594],[-.1648646,.0123302,-.1395276,.1471232,-.0589014,.2762371,.9479339],[-.1648727,.0122871,-.1395875,.1448186,-.058175,.2766966,.9481995],[-.1648789,.0122373,-.13965,.1424036,-.057429,.2770861,.9484969],[-.1648767,.0121716,-.1397109,.1400129,-.056745,.2771433,.9488773],[-.1648665,.0120901,-.1397712,.1376172,-.0561116,.2768831,.9493413],[-.1648496,.0119958,-.1398312,.1351956,-.0555139,.2763536,.9498785],[-.1648364,.0119171,-.1398884,.132873,-.0549227,.2759577,.9503555],[-.1648293,.0118532,-.139943,.1306553,-.0543236,.2757995,.9507433],[-.164828,.0118023,-.1399961,.1284986,-.0537067,.2758667,.9510528],[-.1648314,.0117615,-.140049,.1263514,-.0530637,.2761256,.9513014],[-.1648361,.0117218,-.1401034,.1241336,-.0523923,.2764434,.9515382],[-.1648418,.0116813,-.1401604,.1218007,-.0516814,.276807,.9517729],[-.1648486,.0116397,-.1402209,.1193162,-.0509192,.2772261,.9520067],[-.1648569,.0115966,-.1402858,.1166423,-.0500934,.2777127,.9522399],[-.1648666,.0115511,-.140356,.1137365,-.049191,.2782745,.9524744],[-.1648733,.0114927,-.1404317,.1105874,-.0482336,.2787121,.9527663],[-.1648729,.0114128,-.1405125,.1071914,-.047242,.2788663,.9531589],[-.1648669,.0113212,-.1405992,.1035079,-.0461965,.2787903,.9536394],[-.1648553,.0112101,-.1406928,.0994799,-.0450792,.2784888,.9542095],[-.1648395,.0110792,-.1407946,.0950419,-.0438648,.2780066,.9548588],[-.1648201,.0109286,-.1409058,.0901233,-.0425282,.2773791,.9555784],[-.1647984,.0107593,-.1410267,.0846933,-.0410557,.2766464,.9563516],[-.1647771,.010582,-.1411526,.0789436,-.0394894,.2759244,.9571177],[-.1647567,.0104048,-.1412845,.0728293,-.0378154,.2752268,.9578707],[-.1647369,.0102305,-.141424,.066254,-.0360067,.2745541,.9586105],[-.164718,.0100524,-.1415727,.0591206,-.0340359,.2739088,.9593333],[-.164694,.0098497,-.1417298,.0514226,-.0319207,.2730042,.960107],[-.1646624,.0096127,-.1418958,.043096,-.0296514,.2716908,.9609618],[-.1646276,.0093515,-.1420712,.0340627,-.027192,.270178,.9618234],[-.1645938,.0090979,-.1422565,.0242487,-.0245117,.2686562,.9626188],[-.1645603,.0088222,-.1424532,.0135085,-.0215718,.2670897,.9633356],[-.1645268,.0085191,-.142662,.0016797,-.018329,.2654408,.9639515],[-.1644949,.0083382,-.1428634,-.0100362,-.0151135,.2637954,.964408],[-.1644671,.0084442,-.1430322,-.0198157,-.0124248,.2623304,.9646946],[-.1644431,.0085327,-.1431708,-.0277233,-.01025,.2610556,.9648712],[-.1644214,.0086065,-.1432783,-.0337946,-.0085751,.2598916,.9650083],[-.1644002,.0086447,-.1433558,-.0381493,-.0073633,.258738,.9651659],[-.1643799,.0086541,-.143406,-.0409671,-.0065655,.2576261,.9653535],[-.1643613,.0086376,-.1434315,-.0423999,-.0061404,.2565898,.9655704],[-.1643447,.0085986,-.1434345,-.0425754,-.0060542,.2556603,.9658098],[-.1643306,.0085414,-.1434158,-.0415228,-.0062987,.2548546,.966067],[-.1643192,.0084651,-.1433758,-.039234,-.0068754,.2541873,.9663345],[-.1643102,.0083708,-.1433168,-.0358245,-.0077516,.2536363,.966605],[-.1643025,.0082584,-.1432414,-.0314101,-.0088941,.2531476,.9668768],[-.1642945,.008129,-.1431551,-.0262807,-.0102227,.2526201,.9671546],[-.1642859,.0079949,-.1430593,-.0204982,-.0117204,.2520356,.9674299],[-.1642768,.0078539,-.142955,-.0140849,-.0133809,.251388,.9676914],[-.1642675,.0077029,-.1428457,-.0072474,-.0151505,.2507046,.967918],[-.1642563,.0076914,-.1427678,-.0023399,-.0164215,.2499193,.9681246],[-.1642429,.0076983,-.1427264,2583e-7,-.0170942,.2490305,.9683447],[-.1642281,.0076661,-.1427161,8886e-7,-.0172611,.2480779,.968586],[-.1642122,.0076014,-.1427319,-1389e-7,-.0170038,.2470846,.9688447],[-.1641957,.00751,-.1427689,-.0025405,-.0163961,.2460583,.969113],[-.164179,.0074126,-.1428095,-.0052048,-.015721,.2450144,.9693781],[-.1641636,.0073786,-.1428214,-.0060041,-.0155174,.2440182,.9696279],[-.164149,.0073356,-.142822,-.0060613,-.0155009,.2430469,.9698718],[-.1641345,.0072932,-.1428228,-.0061269,-.0154823,.2420845,.9701123],[-.1641203,.0072513,-.1428235,-.0061927,-.0154636,.2411347,.9703488],[-.1641065,.0072102,-.1428242,-.006257,-.0154454,.2402014,.9705801],[-.164093,.0071698,-.1428249,-.0063159,-.0154285,.2392873,.9708058],[-.16408,.0071303,-.1428255,-.0063747,-.0154117,.2383948,.9710252],[-.1640674,.007092,-.1428262,-.0064337,-.0153949,.237526,.9712379],[-.1640552,.0070547,-.1428268,-.0064927,-.0153781,.2366823,.9714437],[-.1640435,.0070186,-.1428274,-.0065515,-.0153614,.2358635,.9716427],[-.1640322,.0069834,-.1428279,-.0065961,-.0153483,.235071,.9718347],[-.1640213,.0069489,-.142828,-.006617,-.0153409,.2343038,.9720199],[-.1640109,.0069151,-.1428278,-.0066164,-.0153389,.2335614,.9721986],[-.1640009,.0068822,-.1428274,-.0065969,-.0153414,.2328432,.9723709],[-.1639912,.0068499,-.1428267,-.0065609,-.0153479,.2321476,.9725374],[-.1639834,.0068237,-.1428261,-.0065229,-.0153557,.2315857,.9726714],[-.1639783,.006806,-.1428255,-.0064905,-.0153625,.2312087,.9727613],[-.1639739,.0067909,-.1428249,-.0064559,-.01537,.2308913,.9728368],[-.1639698,.0067767,-.1428244,-.0064196,-.0153779,.2305934,.9729075],[-.1639659,.0067628,-.1428238,-.0063823,-.0153861,.2303024,.9729766],[-.163962,.0067491,-.1428232,-.0063439,-.0153947,.2300157,.9730445],[-.1639581,.0067355,-.1428226,-.0063043,-.0154035,.2297328,.9731115],[-.1639543,.006722,-.142822,-.006264,-.0154125,.2294524,.9731777],[-.1639505,.0067087,-.1428214,-.0062227,-.0154216,.2291744,.9732434],[-.1639468,.0066955,-.1428207,-.0061796,-.0154313,.2289019,.9733076],[-.1639433,.0066826,-.14282,-.0061342,-.0154414,.2286369,.97337],[-.1639398,.0066701,-.1428194,-.0060886,-.0154516,.2283798,.9734305],[-.1639365,.0066581,-.1428187,-.0060434,-.0154617,.2281326,.9734886],[-.1639333,.0066465,-.142818,-.0059989,-.0154718,.2278947,.9735444],[-.1639303,.0066352,-.1428174,-.005955,-.0154816,.2276653,.9735982],[-.1639273,.0066244,-.1428168,-.0059119,-.0154913,.227443,.9736503],[-.1639244,.0066138,-.1428162,-.0058698,-.0155009,.2272278,.9737006],[-.1639217,.0066036,-.1428156,-.0058287,-.0155101,.2270193,.9737493],[-.163919,.0065936,-.142815,-.0057886,-.0155191,.2268152,.973797],[-.1639163,.0065838,-.1428144,-.0057495,-.0155279,.2266162,.9738434],[-.1639138,.0065743,-.1428139,-.0057117,-.0155365,.2264217,.9738887],[-.1639113,.006565,-.1428133,-.0056747,-.0155448,.2262324,.9739328],[-.1639089,.0065559,-.1428128,-.0056388,-.0155529,.2260468,.973976]],[[-.052,.0713491,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.070572,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0682622,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0644195,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.059044,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0521357,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0436946,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0337206,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.052,.0222139,-.175,-.2719492,.1893932,-.2330993,.9142421],[-.0520604,.016685,-.1750689,-.2741593,.1884272,-.2318451,.9141005],[-.0521977,.0172979,-.1752258,-.2783409,.1865952,-.2294728,.9138112],[-.0523482,.0165326,-.1753956,-.2822907,.1848443,-.2271761,.9135292],[-.0525021,.0165735,-.1755378,-.2870314,.1825671,-.2237417,.9133576],[-.0526763,.0166108,-.1756854,-.2920461,.1800555,-.2197586,.9132335],[-.0528581,.0166817,-.1758343,-.2971098,.1774695,-.2155695,.9131047],[-.0530457,.0167533,-.1759893,-.3023402,.1747935,-.2112545,.9129125],[-.0532414,.0168263,-.1761524,-.3078001,.1719913,-.2067678,.9126474],[-.0534491,.0168875,-.1763133,-.3132098,.169096,-.2019573,.912425],[-.0536575,.0169842,-.1764744,-.318594,.1662007,-.1971271,.9121492],[-.0538665,.0170912,-.1766359,-.323943,.1633034,-.1922964,.9118197],[-.0540839,.0171781,-.1767914,-.329114,.1603644,-.1872419,.9115415],[-.0543113,.0172569,-.1769435,-.3342088,.1573516,-.1818996,.9112945],[-.054542,.0173397,-.1770919,-.3391851,.1543396,-.1764511,.9110422],[-.0547785,.0174302,-.1772391,-.3440862,.151276,-.1708931,.9107776],[-.0550239,.0175114,-.1773871,-.3490066,.1481232,-.16512,.9104885],[-.0552833,.0175807,-.1775369,-.3539869,.1448245,-.1590014,.9101855],[-.0555637,.0176266,-.1776847,-.3589585,.1413211,-.1523373,.9099288],[-.05587,.0176408,-.1778279,-.3638813,.1375644,-.1449787,.9097514],[-.0561968,.0176237,-.1779652,-.368687,.1336127,-.1370627,.9096326],[-.0565463,.017616,-.1780981,-.3734265,.1294237,-.1285283,.9095508],[-.0569242,.0175934,-.1782268,-.3781162,.1249257,-.1192327,.9095083],[-.0573238,.0175423,-.1783353,-.3823214,.1202414,-.109258,.9096346],[-.0577444,.0174659,-.1784241,-.3860505,.1153526,-.0986149,.9099088],[-.058191,.0173195,-.1784914,-.3892639,.1101823,-.087127,.9103529],[-.0586642,.0171612,-.1785265,-.3916676,.1047321,-.0747271,.9110673],[-.0591567,.0169754,-.1785406,-.3935177,.09902,-.0615805,.9118919],[-.0596619,.0168016,-.1785474,-.3951356,.0930966,-.047942,.9126349],[-.0601657,.0166702,-.1785533,-.3966551,.0871211,-.0341924,.9131842],[-.0606745,.016554,-.17856,-.3981328,.0810185,-.0201794,.9135202],[-.0611884,.0164765,-.178554,-.3991804,.074806,-.0059289,.9137965],[-.0617001,.0163781,-.1785211,-.3993776,.068572,.0083646,.9141802],[-.0622018,.0163144,-.178461,-.3987013,.0624097,.0225304,.9146774],[-.0626898,.0162293,-.1783753,-.3971794,.0563536,.0364173,.915285],[-.0631579,.0161197,-.1782657,-.3948455,.0504695,.0498489,.9160048],[-.0636055,.0159762,-.1781262,-.391514,.0447148,.0628814,.9169315],[-.0640028,.0160035,-.1779741,-.3876741,.0395485,.0744722,.9179317],[-.0643413,.0159605,-.1778158,-.3835097,.0350572,.0844087,.919003],[-.0646251,.0158682,-.1776538,-.3791208,.0312001,.0927855,.9201549],[-.0648588,.0157697,-.1774954,-.3747234,.027931,.0997383,.921333],[-.0650528,.0156471,-.1773458,-.3704916,.0251386,.1055645,.9224751],[-.0652043,.0155195,-.1772077,-.3665144,.0228652,.1101643,.9235844],[-.0653073,.0154004,-.1770833,-.3628681,.0211987,.1133335,.9246799],[-.0653683,.0152722,-.1769796,-.3597774,.0200919,.1152453,.9256755],[-.0653921,.0151514,-.1768988,-.3573264,.0195028,.1160242,.9265398],[-.0653812,.0150344,-.1768381,-.3554513,.019399,.1157263,.9273002],[-.0653372,.014913,-.1767955,-.3540992,.0197578,.1143863,.927976],[-.0652614,.0147852,-.1767693,-.3532258,.0205642,.1120232,.9285793],[-.0651546,.0146488,-.1767581,-.3527937,.0218105,.1086402,.929117],[-.0650235,.0144906,-.176751,-.3524612,.0233786,.1044441,.929686],[-.064877,.0142959,-.176735,-.35182,.0251217,.0997047,.9304035],[-.0647162,.0140793,-.1767184,-.3511257,.0270616,.0944313,.9311612],[-.0645425,.0138936,-.1767084,-.350616,.0292139,.0886395,.9318573],[-.0643548,.0137045,-.1767043,-.3502696,.0315925,.082283,.9324927],[-.0641527,.0135063,-.1767056,-.3500687,.0342094,.0753203,.933064],[-.063937,.0133087,-.1767169,-.3501745,.0370695,.0677595,.9334947],[-.0637096,.013123,-.1767428,-.3507603,.0401624,.0596523,.9337001],[-.0634742,.0129068,-.1767617,-.3510574,.0433913,.0511531,.9339483],[-.0632333,.0126933,-.1767721,-.3510061,.0467283,.042328,.9342481],[-.063024,.0125962,-.1767573,-.3500572,.0496116,.0346179,.9347729],[-.0628774,.0125778,-.176732,-.3488208,.0516199,.0292179,.9353105],[-.0627873,.0125269,-.1767007,-.3474653,.052837,.0259271,.9358439],[-.0627453,.0124501,-.1766647,-.3460237,.0533849,.0244285,.9363872],[-.0627425,.0123563,-.1766267,-.3445778,.0533862,.0244037,.9369208],[-.0627712,.0122507,-.1765878,-.3431579,.0529448,.0255828,.9374354],[-.0628246,.0121366,-.176549,-.3417757,.0521494,.0277284,.9379238],[-.0628967,.012016,-.1765105,-.3404286,.0510788,.0306271,.9383823],[-.0629801,.0118803,-.1764683,-.3389397,.0498301,.0340046,.938872],[-.0630702,.0118018,-.1764223,-.3372896,.0484638,.0376953,.9393967],[-.0631329,.0117852,-.176386,-.3359917,.0475043,.0402004,.9398068],[-.0631491,.0117612,-.1763677,-.3353071,.0472367,.0408399,.9400373],[-.063149,.0117398,-.1763581,-.3349172,.0472216,.0408575,.9401761],[-.063149,.0117249,-.1763514,-.334646,.0472103,.0408726,.9402727],[-.0631492,.0117124,-.1763457,-.3344148,.0471973,.0408952,.9403546],[-.0631491,.0117002,-.1763402,-.3341915,.0471886,.0409073,.9404339],[-.0631488,.0116882,-.1763349,-.3339777,.047184,.040908,.94051],[-.0631482,.0116765,-.17633,-.3337728,.0471844,.040899,.9405832],[-.0631474,.0116651,-.1763252,-.3335769,.0471873,.0408804,.9406533],[-.0631465,.011654,-.1763207,-.3333903,.0471931,.0408534,.9407203],[-.0631453,.0116433,-.1763165,-.3332123,.0472025,.0408187,.9407844],[-.063144,.0116328,-.1763124,-.3330422,.0472145,.0407768,.9408459],[-.0631426,.0116226,-.1763085,-.3328796,.0472285,.0407284,.9409048],[-.063141,.0116126,-.1763048,-.332724,.0472448,.040674,.9409614],[-.0631393,.0116029,-.1763013,-.3325744,.0472632,.040614,.941016],[-.0631375,.0115934,-.176298,-.332431,.0472836,.040549,.9410684],[-.0631356,.0115842,-.1762948,-.332294,.0473056,.0404793,.9411187],[-.0631333,.0115729,-.1762909,-.3321261,.0473322,.0403964,.9411802],[-.0631307,.0115597,-.1762862,-.3319282,.047362,.040302,.9412525],[-.063128,.0115461,-.1762815,-.3317258,.0473932,.0402028,.9413266],[-.0631252,.0115326,-.1762768,-.3315267,.0474253,.0401005,.9413994],[-.0631224,.0115194,-.1762723,-.3313324,.0474583,.039996,.9414706],[-.0631196,.0115065,-.1762679,-.3311441,.0474922,.0398899,.9415396],[-.0631168,.0114938,-.1762637,-.3309622,.0475261,.0397826,.9416065],[-.0631139,.0114817,-.1762596,-.3307879,.04756,.0396756,.9416705],[-.0631112,.01147,-.1762558,-.3306218,.0475938,.0395693,.9417316],[-.0631084,.0114587,-.1762521,-.3304632,.0476278,.0394641,.9417899],[-.0631057,.0114479,-.1762486,-.330312,.0476616,.0393599,.9418457],[-.063103,.0114375,-.1762453,-.3301673,.0476954,.0392568,.9418989],[-.0631003,.0114274,-.1762421,-.3300285,.0477291,.0391549,.9419501],[-.0630977,.0114176,-.1762391,-.3298951,.0477616,.0390539,.9419994],[-.0630952,.0114083,-.1762362,-.3297675,.0477937,.0389547,.9420466],[-.0630928,.0113992,-.1762334,-.3296448,.0478248,.0388578,.9420919],[-.0630903,.0113905,-.1762308,-.3295273,.0478557,.0387634,.9421353],[-.063088,.0113821,-.1762282,-.3294145,.0478852,.0386712,.9421771]],[[.065,.0692157,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0684386,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0661288,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0622861,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0569106,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0500023,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0415612,-.175,.2735633,-.1535794,-.3551524,.8805926],[.065,.0315873,-.175,.2735633,-.1535794,-.3551524,.8805926],[.0650002,.0232163,-.1749996,.2735697,-.1535778,-.3551573,.8805889],[.0650015,.0232666,-.1749991,.2735742,-.1535828,-.3551826,.8805764],[.0650029,.0232169,-.1750013,.2735279,-.1536079,-.3552006,.8805792],[.0650061,.0232131,-.1750072,.2734054,-.153672,-.3552416,.8805895],[.0650117,.0232096,-.175015,.273238,-.1537652,-.3553224,.8805926],[.0650184,.0232047,-.1750253,.2730218,-.1538831,-.3554159,.8806013],[.0650243,.0231957,-.1750385,.2727505,-.1540195,-.3554837,.8806342],[.0650297,.0231825,-.1750549,.2724215,-.1541767,-.3555308,.8806896],[.0650347,.0231654,-.1750745,.2720319,-.1543568,-.3555612,.8807661],[.0650396,.0231442,-.1750975,.2715779,-.1545626,-.3555789,.880863],[.0650452,.0231241,-.17512,.2711295,-.1547684,-.3556078,.8809533],[.0650515,.0231091,-.1751388,.2707486,-.1549512,-.3556671,.8810144],[.0650586,.0230978,-.175155,.270415,-.155118,-.3557488,.8810545],[.0650664,.0230891,-.1751695,.2701115,-.1552756,-.3558486,.8810795],[.0650748,.0230823,-.1751829,.2698267,-.1554285,-.3559639,.8810931],[.0650838,.023077,-.1751956,.2695527,-.1555799,-.356094,.8810978],[.0650936,.0230727,-.1752081,.2692831,-.1557324,-.3562376,.8810952],[.0651041,.0230692,-.1752204,.2690113,-.1558893,-.3563967,.8810862],[.0651157,.0230667,-.175233,.2687317,-.1560546,-.3565763,.8810697],[.0651287,.023065,-.1752461,.2684374,-.156232,-.3567814,.8810449],[.0651434,.0230642,-.1752598,.2681243,-.1564246,-.3570172,.8810105],[.06516,.0230644,-.1752744,.2677888,-.1566342,-.3572845,.8809668],[.0651783,.0230651,-.17529,.2674274,-.1568622,-.3575824,.8809152],[.0651984,.0230664,-.1753067,.267039,-.1571092,-.3579116,.8808554],[.0652204,.0230682,-.1753247,.2666206,-.1573765,-.3582722,.8807878],[.0652444,.0230705,-.1753439,.2661705,-.1576654,-.3586661,.880712],[.0652705,.0230733,-.1753644,.265688,-.1579765,-.3590948,.8806272],[.0652987,.023077,-.175386,.2651763,-.1583086,-.3595608,.8805317],[.0653292,.0230817,-.1754086,.2646385,-.1586611,-.3600663,.8804234],[.065362,.0230879,-.175432,.2640779,-.1590328,-.3606136,.8803008],[.0653973,.0230958,-.1754561,.2634954,-.1594239,-.3612052,.880162],[.0654352,.0231054,-.1754808,.2628922,-.1598343,-.3618432,.8800058],[.0654757,.0231193,-.175506,.2622686,-.1602644,-.362531,.8798306],[.0655192,.0231364,-.1755317,.2616249,-.1607147,-.3632711,.8796347],[.0655657,.0231561,-.1755581,.2609606,-.161186,-.3640667,.879417],[.0656155,.0231786,-.175585,.2602741,-.1616796,-.3649217,.8791754],[.065669,.0232038,-.1756127,.2595579,-.1622003,-.3658427,.8789083],[.0657266,.0232315,-.1756421,.2587989,-.1627555,-.3668347,.8786161],[.0657869,.0232574,-.1756751,.2579598,-.1633541,-.3678623,.8783221],[.0658503,.0232812,-.1757126,.2570243,-.1640051,-.3689315,.8780265],[.0659179,.0233035,-.175755,.2559809,-.1647177,-.3700626,.8777218],[.0659911,.0233251,-.1758028,.2548167,-.1655023,-.3712767,.8774002],[.0660706,.0233465,-.1758562,.2535225,-.1663659,-.3725886,.8770556],[.0661418,.0233622,-.1759065,.2523184,-.1671566,-.3737499,.8767583],[.0661982,.0233706,-.1759496,.2513026,-.1678087,-.3746569,.8765385],[.0662428,.0233728,-.1759875,.2504288,-.1683542,-.3753605,.8763828],[.0662787,.0233694,-.1760221,.2496471,-.1688264,-.3759097,.8762796],[.066308,.0233613,-.176055,.2489225,-.1692488,-.3763424,.8762185],[.0663325,.0233491,-.176087,.2482301,-.169639,-.3766869,.8761914],[.0663534,.0233331,-.1761189,.2475523,-.1700091,-.3769648,.876192],[.0663718,.0233142,-.1761511,.2468779,-.1703683,-.3771934,.8762141],[.0663883,.0232926,-.1761838,.2461997,-.1707219,-.3773849,.8762537],[.0664034,.0232703,-.1762171,.2455142,-.1710733,-.3775482,.8763071],[.0664176,.0232477,-.176251,.2448207,-.1714246,-.37769,.8763713],[.0664309,.0232239,-.1762854,.2441202,-.1717757,-.3778151,.8764441],[.0664436,.0231988,-.1763202,.2434141,-.1721268,-.3779263,.8765237],[.0664557,.023175,-.1763551,.2427057,-.1724766,-.3780259,.8766084],[.0664673,.0231514,-.1763901,.2419965,-.1728247,-.3781155,.8766972],[.0664784,.0231272,-.176425,.2412897,-.1731698,-.3781957,.8767893],[.066489,.0231026,-.1764597,.2405878,-.173511,-.3782666,.8768842],[.0664991,.0230777,-.1764941,.2398936,-.1738468,-.3783292,.8769809],[.0665092,.0230543,-.1765269,.2392277,-.17417,-.3783957,.87707],[.0665201,.0230361,-.1765557,.2386366,-.1744642,-.3784961,.8771292],[.0665315,.0230219,-.176581,.2381082,-.1747328,-.3786182,.8771666],[.0665431,.0230105,-.1766038,.2376282,-.1749809,-.3787519,.8771896],[.0665544,.023001,-.1766246,.2371862,-.1752121,-.3788904,.8772033],[.0665655,.0229927,-.1766439,.2367739,-.1754294,-.3790291,.8772113],[.0665763,.0229853,-.176662,.236385,-.1756353,-.3791659,.8772158],[.0665867,.0229784,-.1766792,.236015,-.1758319,-.3792998,.8772182],[.0665968,.0229719,-.1766957,.2356599,-.1760207,-.37943,.8772195],[.0666065,.0229657,-.1767116,.2353174,-.176203,-.3795561,.8772203],[.066616,.0229597,-.176727,.2349858,-.1763794,-.379678,.877221],[.0666251,.0229538,-.1767419,.2346634,-.1765507,-.3797959,.8772218],[.066634,.0229479,-.1767564,.2343498,-.1767171,-.3799095,.8772228],[.0666425,.0229422,-.1767706,.2340442,-.1768791,-.3800194,.8772242],[.0666509,.0229365,-.1767844,.2337468,-.1770368,-.3801259,.8772256],[.0666589,.022931,-.1767978,.233457,-.1771902,-.3802285,.8772274],[.0666667,.0229255,-.1768109,.2331747,-.1773395,-.3803276,.8772293],[.0666743,.0229201,-.1768237,.2328999,-.1774847,-.3804232,.8772315],[.0666816,.0229148,-.1768362,.2326323,-.177626,-.3805161,.8772336],[.0666888,.0229096,-.1768483,.2323718,-.1777635,-.3806062,.8772357],[.0666957,.0229046,-.1768601,.2321183,-.1778973,-.3806937,.8772377],[.0667024,.0228996,-.1768715,.2318714,-.1780274,-.3807787,.8772397],[.066709,.0228948,-.1768827,.2316306,-.1781542,-.380861,.8772419],[.0667154,.02289,-.1768936,.2313958,-.1782778,-.3809413,.8772438],[.0667216,.0228854,-.1769042,.2311672,-.1783983,-.3810191,.8772459],[.0667276,.0228808,-.1769146,.2309438,-.1785157,-.3810943,.8772482],[.0667335,.0228763,-.1769247,.2307258,-.1786304,-.3811677,.8772503],[.0667392,.0228719,-.1769346,.230513,-.1787423,-.3812393,.8772523],[.0667447,.0228676,-.1769443,.2303047,-.1788518,-.3813089,.8772544],[.0667502,.0228634,-.1769538,.2301008,-.1789589,-.3813769,.8772566],[.0667555,.0228592,-.1769631,.2299011,-.1790641,-.3814431,.8772587],[.0667608,.022855,-.1769722,.2297051,-.179167,-.3815077,.8772609],[.0667659,.0228509,-.1769812,.2295124,-.1792682,-.3815708,.8772632],[.0667709,.0228469,-.17699,.2293233,-.1793675,-.3816326,.8772655],[.0667758,.0228429,-.1769986,.2291374,-.1794649,-.3816929,.8772679],[.0667806,.022839,-.1770072,.2289546,-.1795609,-.3817523,.8772702],[.0667854,.0228351,-.1770155,.2287747,-.1796552,-.381811,.8772722],[.0667901,.0228313,-.1770237,.2285975,-.1797482,-.3818683,.8772744],[.0667947,.0228275,-.1770319,.2284225,-.1798401,-.3819247,.8772767],[.0667992,.0228238,-.1770399,.2282497,-.1799306,-.3819803,.8772788],[.0668036,.0228201,-.1770479,.2280795,-.1800199,-.3820353,.8772808],[.0668081,.0228164,-.1770557,.2279113,-.180108,-.3820894,.8772829],[.0668125,.0228128,-.1770634,.2277452,-.1801952,-.3821431,.8772848],[.0668168,.0228092,-.177071,.2275804,-.1802816,-.3821962,.8772866]]]};var Od={fruit:[[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211938,4e-6,.038893,223e-6,.232465,414e-6,.972605],[-.212475,-109e-6,.039035,.002753,.232469,.005123,.972586],[-.213864,-212e-6,.039402,.009291,.232513,.017293,.972395],[-.215379,193e-6,.039803,.016428,.232615,.030579,.971949],[-.215835,314e-6,.039924,.018576,.232656,.034579,.971767],[-.214955,79e-6,.039691,.014428,.23258,.026855,.972099],[-.213113,-243e-6,.039203,.005754,.232484,.010708,.972524],[-.211417,114e-6,.038755,-.002229,.232468,-.004148,.972593],[-.210522,302e-6,.038519,-.006442,.232488,-.01199,.972504],[-.210515,303e-6,.038517,-.006476,.232488,-.012053,.972503],[-.211083,184e-6,.038667,-.003804,.232473,-.00708,.97257],[-.211784,36e-6,.038852,-501e-6,.232465,-932e-6,.972604],[-.212281,-68e-6,.038983,.001835,.232467,.003415,.972597],[-.212438,-101e-6,.039025,.002576,.232469,.004794,.972589],[-.212312,-75e-6,.038992,.001982,.232467,.003688,.972595],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.212129,99e-6,.039622,.007472,.232475,571e-6,.972574],[-.212344,114e-6,.03998,.0113,.232495,.001782,.97253],[-.212515,69e-6,.039979,.011674,.23251,.003379,.972518],[-.212624,18e-6,.039869,.010891,.232514,.00465,.972521],[-.212662,6e-6,.039856,.010848,.232516,.005033,.972519],[-.212624,3e-5,.039928,.011439,.232517,.004519,.972515],[-.212515,57e-6,.039918,.011097,.232508,.003517,.972525],[-.212344,57e-6,.039695,.008636,.232489,.002418,.972558],[-.212129,35e-6,.039299,.004451,.232472,.001293,.972592],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211689,67e-6,.03888,-467e-6,.240522,-.001883,.970642],[-.211512,114e-6,.03888,-904e-6,.247859,-.003532,.968789],[-.21138,148e-6,.03888,-.001247,.253841,-.004751,.967233],[-.21131,167e-6,.03888,-.001441,.257954,-.005397,.966141],[-.21131,167e-6,.03888,-.001452,.259844,-.005394,.965634],[-.21138,148e-6,.03888,-.001274,.259351,-.004744,.965771],[-.211512,114e-6,.03888,-935e-6,.256515,-.003524,.966533],[-.211689,67e-6,.03888,-488e-6,.25158,-.001878,.967835],[-.211891,14e-6,.03888,-0,.244969,-0,.969531],[-.211891,14e-6,.03888,0,.244694,0,.9696],[-.211891,14e-6,.03888,0,.244182,0,.969729],[-.211891,14e-6,.03888,0,.243907,0,.969799],[-.212082,-36e-6,.03888,454e-6,.247197,.00178,.968964],[-.212244,-79e-6,.03888,849e-6,.25028,.003286,.968168],[-.212352,-107e-6,.03888,.001122,.252913,.00429,.967479],[-.21239,-117e-6,.03888,.001223,.254833,.004641,.966973],[-.212352,-107e-6,.03888,.001134,.255781,.004287,.966725],[-.212244,-79e-6,.03888,867e-6,.255529,.003281,.966795],[-.212082,-36e-6,.03888,466e-6,.253923,.001777,.967223],[-.211891,14e-6,.03888,-0,.250904,0,.968012],[-.211891,-104e-6,.03829,-.005498,.246259,.001397,.969188],[-.211891,-19e-5,.037859,-.009542,.238137,.00234,.971182],[-.211891,-221e-6,.037701,-.011036,.231718,.002629,.972717],[-.211891,-19e-5,.037859,-.009555,.232454,.002284,.972558],[-.211891,-104e-6,.03829,-.005517,.232461,.001319,.972589],[-.211891,14e-6,.03888,-0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,-0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211891,14e-6,.03888,0,.232465,0,.972605],[-.211886,.006687,.04165,0,.232465,0,.972605],[-.211839,.016843,.045435,0,.232465,0,.972605],[-.211691,.02885,.048912,0,.232465,0,.972605],[-.211387,.042696,.051454,-344e-6,.231979,-.001976,.972719],[-.210877,.058647,.052665,-.002433,.228929,-.014244,.973336],[-.210134,.076925,.052307,-.007046,.221542,-.043129,.974171],[-.209144,.097578,.050278,-.013787,.208622,-.09125,.973632],[-.207917,.120416,.046596,-.021215,.189502,-.158031,.968847],[-.206482,.144992,.041386,-.027309,.164266,-.240112,.956356],[-.204887,.170614,.034871,-.030142,.133999,-.331902,.933261],[-.203193,.19639,.027353,-.028547,.100798,-.426499,.898401],[-.201475,.221285,.019196,-.022494,.067393,-.516916,.853083],[-.199813,.244207,.01081,-.013052,.036512,-.597334,.801055],[-.198286,.264106,.002619,-.001976,.010252,-.663965,.747691],[-.196968,.280096,-.004956,.008857,-.01027,-.715273,.698714],[-.195916,.291584,-.011533,.017931,-.024905,-.751637,.658863],[-.195166,.29843,-.016801,.024381,-.03421,-.774735,.630889],[-.194717,.301108,-.02055,.028057,-.039162,-.787044,.615013],[-.194527,.300897,-.022709,.029478,-.041012,-.791647,.608888],[-.194496,.300098,-.02338,.029673,-.041264,-.792273,.608046],[-.19445,.300296,-.024085,.030694,-.042587,-.792225,.607966],[-.194349,.30053,-.02478,.031704,-.043901,-.792302,.607721],[-.19415,.300833,-.02544,.03266,-.045169,-.792614,.607171],[-.193816,.301231,-.02604,.033523,-.046358,-.793255,.606196],[-.193317,.301746,-.02656,.034259,-.047442,-.7943,.604701],[-.192627,.302392,-.026985,.034841,-.048399,-.795808,.602605],[-.191725,.303183,-.027304,.035255,-.049215,-.797821,.599847],[-.190593,.304125,-.027513,.035492,-.049886,-.800365,.596379],[-.189218,.305221,-.027613,.035554,-.050411,-.80345,.592167],[-.187588,.306469,-.027611,.035453,-.050803,-.807075,.58719],[-.185694,.307866,-.027519,.035207,-.051076,-.811222,.581439],[-.183531,.309403,-.027351,.034842,-.051254,-.815864,.574913],[-.181097,.31107,-.027127,.034385,-.051364,-.820963,.567625],[-.178394,.312854,-.026864,.033866,-.051436,-.826474,.559596],[-.175426,.314737,-.026583,.033316,-.0515,-.832344,.550855],[-.172203,.316703,-.0263,.032762,-.051587,-.838514,.541442],[-.168739,.318733,-.026033,.032226,-.051723,-.844925,.531402],[-.16505,.320807,-.025792,.031726,-.051931,-.851511,.520793],[-.161157,.322904,-.025585,.031273,-.052225,-.858212,.509674],[-.157086,.325004,-.025417,.030872,-.052612,-.864963,.498115],[-.152864,.327088,-.025288,.03052,-.053092,-.871705,.486189],[-.148523,.329136,-.025192,.030209,-.053653,-.878383,.473974],[-.144094,.331132,-.025121,.029928,-.054276,-.884944,.461554],[-.139614,.333059,-.025065,.029661,-.054933,-.891342,.449013],[-.135116,.334905,-.025012,.02939,-.055591,-.897535,.436437],[-.130636,.33666,-.024946,.029098,-.05621,-.903488,.423914],[-.12621,.338313,-.024855,.028771,-.056751,-.909173,.41153],[-.121869,.339861,-.024725,.028393,-.057174,-.914566,.399368],[-.117647,.341298,-.024546,.027956,-.057442,-.91965,.387509],[-.113573,.342625,-.02431,.027453,-.057525,-.924412,.376032],[-.109672,.343841,-.024011,.026882,-.057401,-.928845,.365005],[-.105968,.344949,-.023648,.026246,-.057058,-.932947,.354494],[-.102481,.345953,-.023223,.025549,-.056494,-.936716,.344557],[-.099227,.346858,-.022742,.024803,-.05572,-.940155,.335243],[-.096218,.347668,-.022214,.024017,-.054759,-.943272,.326593],[-.093464,.348391,-.021652,.023205,-.053644,-.946072,.318639],[-.09097,.349033,-.021071,.022382,-.052419,-.948567,.311402],[-.088737,.349601,-.020487,.021562,-.051132,-.950768,.304896],[-.086763,.3501,-.019919,.020759,-.049838,-.952686,.299122],[-.085046,.350539,-.019384,.019986,-.048594,-.954338,.294073],[-.083575,.350922,-.018899,.019255,-.047453,-.955737,.289732],[-.082341,.351257,-.01848,.018577,-.046466,-.956901,.286072],[-.081329,.351549,-.018138,.017959,-.045676,-.957847,.283057],[-.080522,.351805,-.017885,.017408,-.045118,-.958594,.280641],[-.079902,.35203,-.017726,.016927,-.044813,-.959162,.278771],[-.079447,.35223,-.017664,.016515,-.044773,-.959573,.277385],[-.079132,.352409,-.017695,.016172,-.044996,-.959848,.276417],[-.078933,.352574,-.017814,.015891,-.045467,-.96001,.275792],[-.078823,.352729,-.018011,.015665,-.04616,-.960083,.275436],[-.078776,.352879,-.018273,.015483,-.04704,-.96009,.275271],[-.078765,.35303,-.018584,.015333,-.048062,-.960056,.275221],[-.07877,.353184,-.018927,.015202,-.04918,-.960002,.27522],[-.08203,.36029,-.01498,.015409,-.049196,-.958907,.278997],[-.087974,.362145,-.009436,.016671,-.049275,-.951946,.301816],[-.096967,.353176,-.002808,.019599,-.049322,-.933976,.353373],[-.108977,.332263,.004714,.024414,-.048993,-.899099,.434309],[-.123421,.30062,.012791,.030988,-.047732,-.841257,.537631],[-.139339,.260877,.020966,.03883,-.044959,-.756846,.650888],[-.155591,.216413,.028733,.047148,-.040335,-.64749,.759544],[-.171033,.170795,.035611,.055032,-.033971,-.521,.851103],[-.184667,.127343,.041209,.061711,-.026476,-.389701,.91849],[-.195754,.088786,.045281,.066768,-.018778,-.266972,.961205],[-.203895,.057025,.047757,.070195,-.011837,-.163766,.983927],[-.209077,.032999,.048764,.072277,-.006373,-.08647,.993609],[-.211668,.016659,.048623,.073403,-.002715,-.036379,.996635],[-.212375,.007067,.047819,.07392,-767e-6,-.01021,.997212],[-.21213,.002638,.046941,.074089,-81e-6,-.00108,.997251],[-.211891,.001546,.046566,.074108,-0,-0,.99725],[-.211402,.00319,.045491,.063693,-299e-6,-.004688,.997958],[-.211242,.003619,.045137,.060274,-376e-6,-.006228,.998162],[-.211517,.002854,.045745,.066151,-237e-6,-.003581,.997803],[-.211977,.00177,.046755,.075942,63e-6,825e-6,.997112],[-.212115,.002062,.047059,.078891,17e-5,.002152,.996881],[-.211891,.001546,.046566,.074109,0,0,.99725]],opener:[[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.081,.006097,.133,-.372054,-.613642,-.589306,.37113],[-.08,.008131,.134,-.391435,-.602331,-.591549,.366122],[-.075857,.034323,.140359,-.384042,-.601775,-.57243,.403363],[-.083763,.068987,.135173,-.32515,-.576086,-.489671,.568],[-.104084,.10395,.117398,-.163099,-.469489,-.406764,.766499],[-.129403,.131035,.093899,.03864,-.324936,-.417519,.847704],[-.151902,.144596,.072155,.165823,-.238829,-.490531,.821488],[-.166954,.144726,.056873,.211925,-.213649,-.546349,.78163],[-.174137,.137763,.049004,.222379,-.209765,-.565902,.765703],[-.175891,.133597,.04688,.223246,-.209517,-.567783,.764124],[-.176202,.133656,.04688,.223467,-.209871,-.569326,.762813],[-.18006,.134379,.04688,.226057,-.214278,-.588214,.746316],[-.188347,.135933,.04688,.230662,-.223821,-.627422,.709254],[-.191891,.136597,.04688,.232222,-.22792,-.643592,.692759],[-.199486,.146804,.04783,.242575,-.250159,-.701168,.622046],[-.207344,.147757,.048812,.249711,-.271753,-.754132,.543212],[-.207891,.147597,.04888,.250063,-.273188,-.757556,.537536],[-.204801,.157435,.052618,.246709,-.265922,-.745991,.558496],[-.202154,.171395,.055309,.225977,-.22813,-.681594,.657511],[-.201465,.184971,.055088,.176498,-.159042,-.543216,.805276],[-.202679,.194948,.052338,.107719,-.084304,-.351155,.926272],[-.205196,.199253,.048152,.047738,-.032301,-.168101,.984083],[-.208195,.197891,.043765,.013335,-.008057,-.049944,.998631],[-.210763,.193407,.040317,.001328,-763e-6,-.005106,.999986],[-.211891,.190597,.03888,0,0,0,1],[-.211891,.169254,.03888,0,0,0,1],[-.211891,.13763,.03888,0,0,0,1],[-.211891,.133597,.03888,0,-0,-0,1],[-.211891,.128262,.03888,972e-6,-2e-6,-.001621,.999998],[-.211891,.118353,.03888,.002616,-11e-6,-.00436,.999987],[-.211891,.113017,.03888,.002546,-11e-6,-.004243,.999988],[-.211891,.10938,.03888,0,-0,-0,1],[-.211891,.105319,.03888,-.003147,-17e-6,.005245,.999981],[-.211891,.101116,.03888,-.004233,-3e-5,.007054,.999966],[-.211891,.097055,.03888,-.002546,-11e-6,.004243,.999988],[-.211891,.093417,.03888,-0,-0,0,1],[-.211891,.086537,.03888,972e-6,-2e-6,-.001621,.999998],[-.211891,.084597,.03888,0,-0,-0,1],[-.211891,.084583,.03888,0,.028477,-0,.999594],[-.211891,.084541,.03888,0,.177678,0,.984089],[-.211891,.084476,.03888,0,.446838,0,.894615],[-.211891,.084389,.03888,0,.734614,0,.678485],[-.211891,.084285,.03888,0,.925463,0,.378839],[-.211891,.084165,.03888,0,.994211,0,.10744],[-.211891,.084034,.03888,0,-.998195,0,.05999],[-.211891,.083893,.03888,0,-.992406,0,.123007],[-.211891,.083747,.03888,-0,-.991445,0,.130526],[-.211891,.083597,.03888,0,-.98789,0,.155157],[-.211891,.083448,.03888,0,-.979666,0,.200635],[-.211891,.083301,.03888,0,-.97437,0,.224951],[-.211891,.083161,.03888,0,-.965022,0,.262168],[-.211891,.083029,.03888,0,-.900333,0,.435202],[-.211891,.08291,.03888,0,-.724419,0,.689359],[-.211891,.082805,.03888,0,-.456254,0,.88985],[-.211891,.082719,.03888,0,-.20543,0,.978672],[-.211891,.082653,.03888,0,-.055597,0,.998453],[-.211891,.082612,.03888,0,-.004876,0,.999988],[-.211891,.082597,.03888,0,0,0,1],[-.211883,.082715,.0389,0,0,0,1],[-.21181,.083864,.039096,0,0,0,1],[-.211585,.087391,.039696,0,0,0,1],[-.211144,.094297,.040872,-.005158,-666e-6,-.002448,.999983],[-.210469,.104869,.042671,-.032656,-.003797,-.015637,.999337],[-.209596,.118551,.045,-.085254,-.007761,-.041492,.995465],[-.20861,.133997,.047629,-.152313,-.008775,-.075528,.985403],[-.207633,.149301,.050234,-.218249,-.005009,-.109992,.969662],[-.206799,.162367,.052458,-.269926,.001571,-.137561,.953003],[-.206219,.171449,.054004,-.301057,.00722,-.15435,.941004],[-.20594,.17582,.054748,-.313231,.009798,-.160945,.935889],[-.205891,.176597,.05488,-.314802,.010147,-.161797,.93521],[-.209203,.177462,.05764,-.351822,-.005704,-.164885,.921413],[-.219193,.175859,.065966,-.45924,-.051182,-.183848,.867571],[-.22717,.168049,.072613,-.538615,-.083292,-.208946,.811972],[-.229722,.164814,.07474,-.562492,-.092482,-.21872,.791967],[-.229891,.164597,.07488,-.56404,-.093068,-.219394,.790609],[-.227348,.170251,.078273,-.563942,-.094836,-.220375,.790197],[-.222569,.17465,.08286,-.563299,-.105636,-.226394,.787579],[-.215076,.17484,.088124,-.561552,-.130457,-.240418,.780922],[-.204673,.169947,.09395,-.557892,-.170463,-.263607,.768251],[-.191622,.160039,.100176,-.551222,-.223659,-.295681,.747465],[-.176544,.145787,.106562,-.540389,-.285704,-.33514,.716962],[-.160294,.12825,.112819,-.524588,-.350944,-.3795,.67648],[-.143841,.108699,.118639,-.5038,-.413629,-.425625,.627647],[-.128149,.088474,.123735,-.479049,-.469078,-.470223,.573906],[-.114086,.068855,.127873,-.452349,-.514441,-.510388,.519842],[-.102327,.050958,.130904,-.426294,-.548871,-.544036,.470147],[-.093295,.035652,.132784,-.403453,-.573121,-.570105,.428648],[-.087106,.023496,.133594,-.38574,-.588858,-.588506,.397632],[-.083544,.014706,.133543,-.373982,-.598033,-.599955,.377556],[-.082073,.009141,.132967,-.367764,-.602511,-.605782,.367096],[-.081876,.00634,.132299,-.36559,-.604018,-.607783,.363464],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.006857,.132,-.359773,-.608396,-.603808,.368557],[-.082,.00719,.132,-.357931,-.609767,-.602419,.370352],[-.082,.006599,.132,-.361091,-.607407,-.604804,.367261],[-.082,.006313,.132,-.366306,-.60345,-.608756,.362056],[-.082,.007411,.132,-.367864,-.602252,-.60994,.360474],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036],[-.082,.0056,.132,-.365334,-.604194,-.608018,.363036]],cap:[[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,-0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.211891,.133411,.03888,0,.232465,0,.972605],[-.212125,.13358,.039063,.004103,.233666,.006088,.972289],[-.214604,.135088,.040966,.042963,.245706,.062459,.966375],[-.220823,.138445,.045707,.133547,.278581,.185884,.93274],[-.227552,.141966,.050828,.22298,.316984,.299907,.871698],[-.229563,.142898,.052357,.247413,.328457,.330162,.849644],[-.238057,.170982,.060447,.394484,.326821,.396287,.761923],[-.246712,.188369,.068989,.528093,.314194,.448997,.648692],[-.255476,.194879,.078036,.643813,.291045,.486577,.513849],[-.264282,.190332,.087576,.737841,.25819,.507828,.361993],[-.273057,.174567,.097527,.807126,.216763,.512108,.19826],[-.281729,.147469,.107754,.849461,.168177,.49934,.028145],[-.290242,.108979,.118084,-.863543,-.114073,-.470014,.142681],[-.298556,.059103,.12833,-.849031,-.056265,-.425173,.308559],[-.306016,.023714,.134847,-.828954,-.060095,-.355665,.427464],[-.31181,.029206,.133197,-.833264,-.209431,-.249442,.446754],[-.317245,.026223,.130655,-.827895,-.335105,-.152436,.423153],[-.320535,.023822,.125099,-.871285,-.372445,-.099505,.303721],[-.32229,.019353,.118867,-.923444,-.34764,-.054689,.152994],[-.323506,.017649,.113176,-.940016,-.341047,-.006782,.003379],[-.323409,.017811,.108976,.9349,.336461,-.033919,.107692],[-.323243,.01775,.105789,.923281,.327375,-.064498,.190309],[-.32258,.017969,.103733,.917532,.304223,-.08692,.240892],[-.322212,.018125,.102868,.914563,.292652,-.096562,.261926],[-.322249,.018117,.102946,.914826,.293784,-.09569,.260052],[-.322622,.018058,.103693,.916921,.305176,-.087007,.241978],[-.323174,.017893,.104799,.919164,.321775,-.073966,.214772],[-.323363,.01777,.105948,.924183,.328016,-.062804,.185332],[-.32343,.017829,.106784,.927825,.330577,-.055165,.163757],[-.323529,.01785,.107957,.932134,.333782,-.044218,.13327],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211],[-.323563,.017834,.108383,.933396,.334986,-.040257,.122211]],plug:[[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,-0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211997,.084601,.038946,223e-6,.232465,414e-6,.972605],[-.21321,.084483,.039689,.002753,.232469,.005123,.972586],[-.216344,.08432,.041611,.009291,.232513,.017293,.972395],[-.219761,.084586,.043708,.016428,.232615,.030579,.971949],[-.220789,.084651,.044339,.018576,.232656,.034579,.971767],[-.218804,.084519,.04312,.014428,.232581,.026855,.972099],[-.214648,.08433,.040571,.005754,.232484,.010708,.972524],[-.210822,.084707,.038225,-.002229,.232468,-.004148,.972593],[-.208803,.084868,.036987,-.006442,.232488,-.01199,.972504],[-.208787,.084869,.036977,-.006476,.232488,-.012053,.972503],[-.210067,.08477,.037762,-.003804,.232473,-.00708,.97257],[-.211651,.084634,.038733,-501e-6,.232465,-932e-6,.972604],[-.21277,.084527,.03942,.001835,.232467,.003415,.972597],[-.213126,.084491,.039637,.002576,.232469,.004794,.972589],[-.212841,.08452,.039463,.001982,.232467,.003688,.972595],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211929,.084687,.040874,.007472,.232475,571e-6,.972574],[-.212193,.084689,.04191,.0113,.232495,.001782,.97253],[-.212612,.084641,.042033,.011674,.23251,.003379,.972518],[-.212961,.084592,.041844,.010891,.232514,.00465,.972521],[-.213064,.084579,.041839,.010848,.232516,.005033,.972519],[-.212918,.084602,.041988,.011439,.232517,.004519,.972515],[-.212657,.084631,.041882,.011097,.232508,.003517,.972525],[-.212402,.084641,.041212,.008636,.232489,.002418,.972558],[-.212167,.084629,.040083,.004451,.232472,.001293,.972592],[-.211891,.084611,.03888,0,.232465,0,.972605],[-.211399,.084664,.038727,-467e-6,.240522,-.001883,.970642],[-.21097,.084709,.038584,-904e-6,.247859,-.003532,.968789],[-.210656,.084742,.038472,-.001247,.253841,-.004751,.967233],[-.21049,.084759,.038409,-.001441,.257954,-.005397,.966141],[-.210492,.084759,.038406,-.001452,.259844,-.005394,.965634],[-.210661,.084742,.038464,-.001274,.259351,-.004744,.965771],[-.210976,.084709,.038574,-935e-6,.256515,-.003524,.966533],[-.211402,.084664,.03872,-488e-6,.25158,-.001878,.967835],[-.211891,.084611,.03888,-0,.244969,-0,.969531],[-.211891,.084611,.03888,0,.244693,0,.9696],[-.211891,.084611,.03888,0,.244182,0,.969729],[-.211891,.084611,.03888,0,.243907,0,.969799],[-.212355,.084561,.039029,454e-6,.247197,.00178,.968964],[-.212746,.084517,.039159,849e-6,.25028,.003286,.968168],[-.213006,.084487,.039247,.001122,.252913,.00429,.967479],[-.213096,.084476,.039281,.001223,.254833,.004641,.966973],[-.213004,.084487,.039251,.001134,.25578,.004287,.966725],[-.212743,.084517,.039164,867e-6,.255529,.003281,.966795],[-.212352,.084561,.039033,466e-6,.253922,.001777,.967223],[-.211891,.086397,.04128,-.021815,0,0,.999762],[-.211883,.086515,.0413,-.021815,0,0,.999762],[-.21181,.087664,.041496,-.021815,0,0,.999762],[-.211585,.091191,.042096,-.021815,0,0,.999762],[-.211128,.098122,.043232,-.026972,-613e-6,-.002462,.999633],[-.210365,.108816,.044819,-.054448,-.003455,-.015716,.998387],[-.209297,.122691,.046722,-.10695,-.006854,-.041651,.993368],[-.20802,.138301,.048782,-.173774,-.007125,-.075701,.981846],[-.206722,.153665,.050801,-.23935,-.002608,-.110076,.96467],[-.205621,.166703,.052552,-.290652,.004572,-.137494,.946887],[-.204876,.175733,.053807,-.321513,.010586,-.154156,.934213],[-.204533,.180077,.054437,-.333572,.013307,-.160693,.928833],[-.204475,.180851,.054554,-.335129,.013674,-.161537,.92812],[-.207779,.181675,.056989,-.371838,-.002106,-.16497,.913519],[-.21761,.179757,.064384,-.478057,-.047159,-.184921,.857346],[-.225325,.171495,.070396,-.556199,-.078714,-.210714,.800029],[-.239073,.188226,.070003,-.393051,-.054634,-.35073,.848242],[-.251846,.198363,.067485,-.210843,-.027907,-.473368,.854803],[-.262518,.202,.064669,-.018564,15e-5,-.572698,.819556],[-.270369,.198384,.063429,.174369,.028163,-.643967,.744385],[-.275228,.186064,.065319,.358567,.054769,-.683819,.633105],[-.277494,.163178,.071284,.525129,.078684,-.690446,.491257],[-.27806,.127812,.081481,.666065,.09876,-.663657,.325826],[-.278134,.078366,.095255,.774669,.114043,-.604875,.14489],[-.2662,.052193,.110317,-.831614,-.044409,.550187,.061159],[-.242968,.044398,.124904,-.817611,.107004,.491369,.280391],[-.223782,.021862,.139436,-.67948,.214878,.423718,.559104],[-.215345,.002598,.145619,-.534282,.285406,.335516,.721467],[-.209879,.002183,.149375,-.549001,.28518,.353491,.701651],[-.209118,.00217,.150059,-.545922,.281675,.357591,.70339],[-.209097,.002153,.150016,-.549639,.287746,.351254,.701227],[-.209126,.002163,.150027,-.547916,.284845,.35431,.702222],[-.209143,.002161,.150033,-.546643,.283095,.356111,.70301],[-.209151,.002161,.150016,-.547555,.284443,.354756,.702442],[-.209163,.002161,.150009,-.547382,.284225,.35502,.702531],[-.20918,.002161,.149995,-.547384,.284272,.355019,.702511],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462],[-.209185,.002161,.14999,-.547451,.284415,.354897,.702462]]};var rn=9.81,Sh=-.064,wi=-.136,Xn=.7615,qn=.136+.764*.86,wh=2.64,Zx=6.53+2.81+2.4+wh+.46,Yn=1.86,Qi=Yn+9.43,sr=i=>Zx+.8*(i?.extra||0),io=1.18,Th=[[-.088,-.04,-.27,.58,-.79],[.078,-.056,.61,2.22,.38],[.009,.078,-.66,4.38,-.32]];function Ti(i,e,t=0){let n=i.attributes.position,s=_e(0,1,0).applyQuaternion(e.clone().invert()),r=1/0;for(let o=0;o<n.count;o++)r=Math.min(r,s.x*n.getX(o)+s.y*(n.getY(o)-t)+s.z*n.getZ(o));return-r}var rr=Sh+.082,ir=.0125;function zd(i,e,t){let n=t+ir,s=Math.sqrt(2*(e-n)/rn);if(i<s)return{y:e-.5*rn*Math.max(0,i)**2,contact:0};let r=s*rn,o=.027,a=2*o/r,c=i-s;if(c<a)return{y:n-r*c*(1-.5*c/a),contact:1};let l=c-a,h=(o-ir)*Math.exp(-14*l)*(Math.cos(26*l)+14/26*Math.sin(26*l));return{y:t-h*(1-he(l,.26,.49)),contact:2}}var $x=new lt,bh=Od.fruit.at(-1),kd=new lt().fromArray(bh,3).normalize(),Vd=_e(0,.061,0),Bd=Vd.clone().applyQuaternion(kd).add(_e(.079+bh[0],0,.057+bh[2])),Kx=[[-.316,-.197,.34,-.34,-.16],[-.326,-.038,.22,.52,.29],[-.308,.117,.415,.14,.098]].map(([i,e,t,n,s])=>({x:i,z:e,q:new lt().setFromEuler(new Xt(t,n,s,"YXZ"))})),jx=1.37;function Jx(i,e,t,n){let s=Kx[e],r=t/jx,o=he(r,.04,.9),a=he(r,.14,.99),c=he(r,.035,.9),l=i.quaternion;l.copy(kd).slerp(s.q,c);let h=Math.max(0,t-1.12);l.multiply($x.setFromAxisAngle(_e(0,0,1),.068*ce(Pe*c)+.024*ce(23*h)*Math.exp(-9*h)));let u=Vd.clone().applyQuaternion(l);i.position.set(It(Bd.x,s.x,o)-u.x,Ti(n,l),It(Bd.z,s.z,a)-u.z)}var Qx=new lt;function C0(i,e,t,n,s=!1){if(s)return Jx(i,e,t,n);let r=Fd.full[e],o=Math.min(Math.max(0,t*80),r.length-1),a=Math.floor(o),c=r[a],l=r[a+1]||c,h=o-a;i.quaternion.fromArray(c,3).normalize().slerp(Qx.fromArray(l,3).normalize(),h);let u=i.position.set(It(c[0],l[0],h),It(c[1],l[1],h),It(c[2],l[2],h)),f=Ti(n,i.quaternion);u.y=t>.26?f:Math.max(f,u.y)}var Ji=6.58,so=1.57,or=io+2*so,I0=or+1.06,ws=I0-2.61,P0=[...Th,[-.149,.148,.68,1,-.73],[-.026,.216,-.52,2.14,.78],[.126,.18,-.71,-1.5,-.11],[.154,-.174,.61,.48,.62],[.006,-.195,.37,.72,-.71],[-.15,-.174,-.62,1,-.52]];function Ai(i){let e=[];for(let t=0;t<i;t+=3){let n=Math.min(3,i-t),s=(n-1)*3;e.push({start:3*t,extra:s,total:i*3,final:t+n===i,offset:s*so})}return e}function Hd(i){return(i===6?[5,3,4,7,8,6,2,0,1]:i===3?[5,3,4,1,0,2]:[2,0,1]).map((t,n)=>({id:t,time:io+(n-i)*so}))}function Gd(i){let t=8.1/(Ji-1.36),n=s=>{let r=Math.max(0,s/1.36);return t*1.36*r**4*(2.5+r*(-3+r))};return i<1.36?n(i):i>Ji-1.36?8.1-n(Ji-i):t*(i-.5*1.36)}var ro=-.464,ar=.325,Ts=.387,Ah=.458;function e5(i){let e=Math.ceil((i?.total||3)/9);return e===1?[[0,Ah]]:[[.259,-.018],[-.259,-.018],[.259,Ah],[-.259,Ah]].slice(4-e)}var ti=2.4,t5=[0,2,1,8,7,6,3,4,5],Qo=(i,e)=>e===6&&i>=3?i:t5.indexOf(i),oo=(i,e)=>Math.floor(Qo(i,e)/3),ea=i=>ti*(1+(i?.extra||0)/3);async function Wd(){let i=await fetch("assets/pack.bin");if(!i.ok)throw Error("Packing tracks unavailable");let e=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return n5(new Int16Array(e))}function n5(i){let[e,t,n,s,r]=i,o=i.subarray(5,5+r),a=[],c=r+5;for(let f=0;f<n+s*3;f++){let d=i[c++],g=i[c++],x=c+d*7;for(let m=0;m<g;m++){let p=Math.ceil(o[m]*.00432),v=x+m*3;i[v]=Math.max(-956+p,Math.min(956-p,i[v])),i[v+1]=Math.max(-472+p,i[v+1]),i[v+2]=Math.max(-868+p,Math.min(868-p,i[v+2]))}a.push({count:d,chips:g,fruit:c,xyz:x}),c=x+g*3}if(c!==i.length||t!==e*ti)throw Error("Invalid packing track");let l=(f,d,g=-1)=>{let x=g<0?0:n+(d/3-1)*s,m=g<0?t*d/3-1:s-1,p=Math.max(0,Math.min(m,(g<0?f:g)*e)),v=a[x+Math.floor(p)],y=a[x+Math.ceil(p)];return{a:v,b:y,u:p%1}},h=new lt;function u(f,d,{a:g,b:x,u:m}){let p=g.fruit+d*7,v=x.fruit+d*7,y=C=>(i[p+C]+m*(i[v+C]-i[p+C]))/3e4;f.position.set(y(0),y(1),y(2));let _=(C,A)=>C.set(i[A+3],i[A+4],i[A+5],i[A+6]).normalize();_(f.quaternion,p).slerp(_(h,v),m)}return{sample:l,fruit:u,radii:o,data:i}}function i5(i,e){let t=kt(3872),n=new Tn(new js(1,0),new bt({roughness:.335,metalness:.045,flatShading:!1,envMapIntensity:1.02}),e.radii.length);n.frustumCulled=!1,n.receiveShadow=!0,n.material.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <color_vertex>",`
     #include <color_vertex>
     vColor.xyz*=mix(vec3(.41,.6,.70),vec3(1.),smoothstep(-.118,.035,instanceMatrix[3].y));
   `)},n.instanceMatrix.setUsage(tr);let s=new wt;for(let o=0;o<e.radii.length;o++)s.scale.setScalar(e.radii[o]*108e-8),s.rotation.set(t()*6,t()*6,t()*6),s.updateMatrix(),n.setMatrixAt(o,s.matrix),n.setColorAt(o,new Ve([10008509,9154230,12309203,14149092,11653074][Math.floor(t()*5)]));n.count=0,i.add(n);let r=null;return o=>{if(!o){n.count=0,r=null;return}let{a,b:c,u:l}=o;if(r===a&&!l)return;r=l?null:a;let{data:h}=e,u=n.instanceMatrix.array;n.count=a.chips;for(let f=0;f<n.count;f++){let d=a.xyz+f*3,g=c.xyz+f*3;for(let x=0;x<3;x++)u[f*16+12+x]=(h[d+x]+(h[g+x]-h[d+x])*l)*25e-5}n.instanceMatrix.needsUpdate=!0}}function Xd(i,e,t,n){let s=document.createElement("canvas");s.width=1024,s.height=192;let r=s.getContext("2d");r.fillStyle="#15352c",r.fillRect(0,0,1024,192),r.strokeStyle="#d1b687",r.lineWidth=5,r.strokeRect(12,12,1e3,168),r.fillStyle="#fff0d5",r.textAlign="center",r.textBaseline="middle",r.font=e==="Source Coco"?"italic 140px Georgia,serif":"bold 71px Arial,sans-serif",r.fillText(e,512,103);let o=new An(s);o.anisotropy=4,o.colorSpace=Mt,ut(i,new Ft(t,t*192/1024),new bt({map:o,roughness:.46,metalness:.32}),0,.0235,n).rotation.x=-Pe/2}function qd(i,{box:e,rod:t,metal:n,steel:s,mat:r,shadow:o}){let a=new Kt,c=it(a),l=r(11846333,.76,.3),h=r(4412244,.86,.34);e(a,.502,.016,.458,.005,n,0,wi+.008,0),e(a,.478,.002,.434,8e-4,l,0,-.119,0);let u=Array.from({length:9},()=>o(a,.083,-.1176)),f=i5(a,i),d=new wt,g=x=>{f(x);for(let m=0;m<u.length;m++){let p=u[m];p.visible=!!x&&m<x.a.count,p.visible&&(i.fruit(d,m,x),p.position.x=d.position.x,p.position.z=d.position.z,p.material.opacity=.84*(1-he(d.position.y,-.049,.123)))}};for(let x of[-1,1]){e(a,.502,.317,.012,.004,l,0,.0355,x*.223),e(a,.012,.317,.434,.004,l,x*.245,.0355,0),t(a,[-.245,.19,x*.223],[.245,.19,x*.223],.0055,s),t(a,[x*.245,.19,-.221],[x*.245,.19,.221],.0055,s),e(a,.492,.019,.006,.002,h,0,-.102,x*.231),e(a,.008,.014,.422,.002,h,x*.253,-.102,0);for(let m of[-.156,.156])e(a,.046,.026,.058,.003,h,x*.232,-.123,m),e(a,.012,.037,.036,.002,s,x*.25,-.105,m),t(a,[x*.244,-.103,m],[x*.258,-.103,m],.007,n);for(let m of[-.162,.162])e(a,.036,.067,.006,.002,n,m,.16,.232*x),e(a,.022,.043,.005,.002,s,m,.155,.237*x),t(a,[m-.017,.171,x*.239],[m+.017,.171,x*.239],.004,h),e(c,.027,.023,.005,.002,s,m,-.009,.234*x);for(let m=-2;m<=2;m++)e(a,.007,.176,.005,.002,s,m*.055,.009,x*.231);for(let m of[-1,1])e(a,.019,.304,.018,.005,n,m*.241,.032,x*.222)}e(c,.506,.021,.462,.008,l,0,.0105,0),e(c,.487,.002,.442,.001,n,0,.022,0),Xd(c,"Source Coco",.241,.007);for(let x of[-1,1]){for(let m=0;m<3;m++)e(c,.408,.006,.014,.003,l,0,.024,x*(.132+m*.027));e(c,.042,.004,.149,.002,h,x*.19,.024,0);for(let m of[-.054,.054])t(c,[x*.19,.025,m],[x*.19,.044,m],.006,s);t(c,[x*.19,.044,-.054],[x*.19,.044,.054],.007,s)}return c.position.y=.196,{cold:a,lid:c,ice:g}}function Yd(i,e){let{box:t,metal:n,steel:s,rod:r,mat:o}=e,{cold:a,lid:c,ice:l}=i.carrier,h=i.truck,u=it(h);u.add(a);let f=[],d=it(h),g=it(u);g.visible=!1;let x=it(g);x.rotation.x=.705,t(x,.164,.006,.365,.003,s,0,-.003,-.182);for(let M of[-1,1])t(x,.005,.072,.37,.002,n,M*.081,.034,-.182),r(x,[M*.081,.068,.001],[M*.081,.068,-.367],.004,s);t(x,.16,.073,.005,.002,n,0,.035,-.365),r(x,[0,.027,-.365],[0,.027,-.704],.015,s);let m=new Tn(new js(1,0),o(12640747,.19,.21),420);x.add(m);let p=new wt,v=kt(114);for(let M=0;M<420;M++){let b=Math.floor(M/136);p.position.set((M%8-3.5)*.018+.005*(v()-.5),.01+b*.017+.008*v(),-.009-Math.floor(M%136/8)*.019+.006*(v()-.5)),m.setColorAt(M,new Ve().setScalar(.58+.42*v())),p.rotation.set(v()*6,v()*6,v()*6),p.scale.setScalar(.009+v()*.002),p.updateMatrix(),m.setMatrixAt(M,p.matrix)}i.scoop=(M,b)=>{let I=Math.floor(M/ti),U=M-I*ti;if(g.visible=M>=0&&M<b&&U>.07&&U<1.78,!g.visible)return;let B=he(U,.07,.51),k=he(U,1.27,1.78);g.position.set(-.15+.3*Math.min(1,Math.max(0,(U-.5)/.767)),.333+.69*(1-B+k),(I-1)*.114-.034-.53*(1-B+k)),x.rotation.x=.68*B+.091*he(U,.52,1.26)-.68*k,m.count=Math.floor(410*(1-he(U,.57,1.29))),m.position.z=U*1.13%.019,m.rotation.z=.024*ce(U*34)};let y=o(3426627,.68,.4);for(let M of[-1,1])t(d,.032,.022,.423,.004,y,M*.478,-.125,ro),t(d,.024,.048,.088,.005,s,M*.479,-.094,ro);let _=it(h,0,wi,ro),C=it(_,0,ar,-Ts/2);t(_,.918,.016,Ts,.005,n,0,.008,0);let A=it(_);for(let M of[-1,1]){t(_,.918,ar,.013,.004,n,0,ar/2,M*(Ts/2-.0065)),t(_,.017,ar,Ts-.026,.004,n,.45*M,ar/2,0),t(_,.91,.012,.006,.002,s,0,ar-.008,M*.195);for(let b of[-.317,.317])t(_,.04,.063,.008,.002,s,b,.293,M*.197),t(_,.023,.037,.006,.002,y,b,.291,M*.203);r(_,[M*.451,.162,-.063],[M*.451,.162,.063],.008,s);for(let b=0;b<3;b++)t(C,.77,.007,.012,.003,s,0,.025,Ts/2+M*(.107+b*.024));t(A,.008,.121,.343,.003,s,M*.217,.077,0),t(_,.019,.012,.347,.002,s,M*.423,.144,0)}t(C,.916,.022,Ts,.006,S(),0,.011,Ts/2);function S(){return o(10596266,.76,.27)}Xd(C,"TABLE   /   TOOLS",.315,Ts/2);let w="";return i.configureCargo=M=>{g.visible=!1;let b=e5(M),I=(M?.start||0)/9,[U,B]=b[I];if(u.position.set(U,0,B),w!==b.length)for(w=b.length;f.length<b.length-1;){let k=it(h);for(let $ of a.children)if(!$.isInstancedMesh&&!$.material?.transparent){let W=$.clone(!0);$===c&&(W.position.set(0,.196,0),W.rotation.set(0,0,0)),k.add(W)}f.push(k)}f.forEach((k,$)=>{k.visible=$<I,k.visible&&k.position.set(b[$][0],0,b[$][1])}),_.parent!==h&&h.add(_),_.position.set(0,wi,ro),_.rotation.set(0,0,0),C.rotation.x=0},i.packLid=(M,b=!1)=>{let I=he(M,.18,.78),U=he(M,0,.32),B=he(M,.68,.965),k=b?wi+.232:wi+ar+.03,$=k+(.463-k)*U-(.463-.196)*B,W=.0016*ce(Pe*he(M,.965,1));c.position.set(-u.position.x*(1-I),$+W,((b?-.585:-.49)-u.position.z)*(1-I)),c.rotation.set(.129*ce(Pe*I)+(b?Pe/2*(1-he(M,.24,.49)):0),.041*ce(Pe*I),-.061*ce(Pe*I))},i.packIce=l,i.gear={gear:_,cover:C,toolBed:A},u}var Rh=6.53,ta=2.81;function Zd(i,e,t,n,s,r,o,a,c,l=0){let h=he(r,0,1.07),u=he(r,.43,a-.51),f=he(r,a-.82,a),d=4*u*(1-u);i.position.lerpVectors(e,t,u),i.position.y=It(e.y,o,h)+(t.y-o)*f,i.position.z+=.039*d,i.position.x+=l*d,i.quaternion.slerpQuaternions(n,s,u),i.rotateZ(c*d)}function $d(i,e,t,n,s,r,o,a){let c=t-ta,l=t-oo(e,a)*ti;if(l<=0)return;let h=Qo(e,a),u=_e(n+r.x,s+qn,r.z-.72),f=i.position.clone(),d=i.quaternion.clone();if(o.fruit(i,h,o.sample(Math.max(oo(e,a)*ti,c),a)),i.position.add(u),l<ta){let g=i.position.clone(),x=i.quaternion.clone();Zd(i,f,g,d,x,l,.914+.014*(e%3),ta,.057,.026*(h%3-1))}}function na(i,e,t,n,s,r=0){let o=i.cam,a=e.reduce((f,d)=>f.add(d),_e()).multiplyScalar(1/e.length);a.y+=r;let c=_e(ce(t)*He(n),ce(n),He(t)*He(n)),l=_e(He(t),0,-ce(t)),h=Math.tan(o.fov*Math.PI/360),u=s/(2*h*Math.min(1,o.aspect));for(let f of e){let d=f.clone().sub(a);u=Math.max(u,d.dot(c)+.072+(Math.abs(d.dot(l))+.078)/(h*o.aspect*.86))}return o.position.copy(a).addScaledVector(c,u),o.lookAt(a),i.distance=u,a}var L0=[0,2,1],Eh=2.91;function Kd(i,e,t,n){if(t<0)return 0;let s=i.position.clone(),r=i.quaternion.clone(),o=t-Eh;C0(i,e,o,n);let a=i.position.clone().add(_e(0,.066,0).applyQuaternion(i.quaternion));a.y+=Xn,Zd(i,s,a,r,i.quaternion.clone(),t,1.186+.008*e,Eh,-.105);let c=he(t,.43,Eh-.51),l=c*Math.PI*.5,h=(e-1)*.172;return i.position.x+=h*(ce(l)-c),i.position.z+=h*(He(l)-(1-c)),he(o,-.46,.12)}var jd={"0":[[-.317943,.171283,-.93251],[-.735156,.139115,.66347],[-.253867,.850998,-.459732]],"1":[[-.786363,.610038,.097399],[.695953,.24445,.675199],[-.166899,.969589,-.179003]],"2":[[-.674751,.628051,-.387637],[-.057473,-.151515,.986783],[.626752,.763891,.153795]],"3":[[-.119776,.938159,-.324826],[.525566,-.100049,.844849],[.618823,.726427,-.298935]],"4":[[-.13096,.837507,-.530501],[-.009846,.183931,.98289],[.816075,.569508,-.098399]],"5":[[-.189319,.918138,.34811],[.339425,-.68933,.640011],[.856958,.507153,.091752]],"6":[[-.563003,.822877,-.076816],[.673493,.161624,.721308],[.091063,.95023,-.297945]],"7":[[.05141,.695176,-.716999],[.77282,.064027,.631388],[-.456643,.747003,.483181]],"8":[[.09871,.570014,-.815684],[.583151,.282851,.761531],[-.661132,.709975,.242568]],"9":[[.532019,.526171,-.6634],[.533319,-.103119,.839605],[-.111982,.975201,.190903]],"10":[[-.664614,.502548,-.552932],[-.114459,.36416,.924276],[.4371,.853954,-.282324]],"11":[[.01773,.783721,.62086],[.823828,-.436444,.361695],[.556328,.500238,-.663522]],"12":[[.039454,.713102,-.699949],[.724975,.22438,.651203],[-.610348,.647427,.456414]],"13":[[-.046297,.809281,-.585594],[.360486,.20253,.910512],[-.787312,.589518,.18058]],"14":[[-.69936,.577345,-.421389],[-.116578,.341266,.932709],[.664444,.724801,-.182148]],"15":[[-.005073,.83897,-.544155],[.700008,.005059,.714117],[-.571963,.602733,.556392]],"16":[[-.007385,.647187,-.762296],[.88687,.080767,.454905],[-.181064,.966601,.181379]],"17":[[-.347817,.83222,-.431779],[.039695,.259132,.965026],[.476434,.844025,-.246238]],"18":[[.334474,.596808,-.729347],[.676559,-.021624,.736071],[-.54376,.659386,.519168]],"19":[[.086418,.942095,-.32402],[.459989,-.005745,.887906],[-.738198,.553227,.386011]],"20":[[-.011832,.898919,-.437955],[.656274,-.086163,.749586],[-.594391,.5529,.583953]],"21":[[-.462161,.831988,-.306926],[.445048,.13635,.885065],[.619074,.667287,-.414096]],"22":[[.139046,.780288,-.609768],[.714164,-.025187,.699525],[-.539462,.617,.572968]],"23":[[-.117359,.989351,-.086091],[.739638,.079087,.668342],[-.514887,.705997,.486271]],"24":[[-.193165,.891299,-.410211],[.644382,.167867,.746052],[-.632668,.665036,.396811]],"25":[[.303147,.802241,.514306],[.679438,-.216377,.701103],[-.25128,.829129,.499404]],"26":[[-.36315,.896362,.254278],[.494097,-.387508,.778271],[.42409,.888876,.17334]],"27":[[.319121,.939766,.122484],[.661568,-.104245,.742604],[-.548129,.60858,.573746]],"28":[[.144913,.988921,.032165],[.68061,-.107607,.7247],[-.596738,.492455,.633555]],"29":[[.285708,.941591,.178263],[.688732,-.088804,.719557],[-.595763,.496275,.631489]],"30":[[-.0037,.858685,-.51249],[.540153,.029038,.841066],[-.719753,.533842,.443812]],"31":[[.006693,.680502,-.732716],[.778186,.056074,.625526],[-.42502,.780295,.458799]],"32":[[.121492,.753672,-.645924],[.569353,.036379,.821288],[-.580206,.725531,.370088]],"33":[[.011334,.839008,-.544001],[.65206,.017878,.757956],[-.642526,.543722,.539932]],"34":[[.005618,.588054,-.808802],[.778144,.150268,.609846],[-.440507,.822687,.35936]],"35":[[-.003313,.62412,-.781322],[.766313,.188759,.614113],[-.534397,.717868,.44619]],"36":[[.303511,.951109,-.057208],[.669289,-.123237,.73271],[-.57761,.533994,.617428]],"37":[[-.013473,.712094,-.701955],[.797755,-.022386,.602566],[-.26982,.880427,.389931]],"38":[[-.304164,.907015,-.291219],[.104901,.041149,.993631],[.541049,.835972,-.09174]],"39":[[-.005885,.648194,-.761452],[.718931,.142551,.680306],[-.617943,.579209,.531661]],"40":[[589e-6,.726277,-.687402],[.552344,.147211,.820515],[-.701699,.613484,.362294]]};var As=Object.fromEntries(Object.entries(jd).map(([i,[e,t,n]])=>{let s=_e(...t).normalize(),r=_e(...n).normalize(),o=s.clone().cross(r).normalize(),a=new lt().setFromRotationMatrix(new tt().makeBasis(s,r,o));return[i,{d:_e(...e).normalize(),X:s,Y:r,Z:o,rotation:a}]})),r5=new Set([1,7,13,37,16,34,23,25]),ao=i=>r5.has(i),Ih=i=>ao(i)?.019:.0185+.011*(.5+.5*Math.cos(i*19.35+1.08)),D0=(i,e)=>.067*i+Ih(e),ia=960,Jd=-.6,ep=i=>he(i,-.399,-.34)*(1-.72*he(i,-.269,-.223)+.72*he(i,-.215,-.166))*(1-he(i,-.012,.002)),tp=i=>ep(i)*(1-1.72*he(i,-.283,-.249)+1.72*he(i,-.197,-.161)+.08*ce(214*i));function np(i,e,t){let n=2*Math.PI*i,s=[],r=0,o=0;for(let a=0;a<=1.2*ia;a++){let c=Jd+a/ia;o+=(n*n*(t(c)-r)-2*e*n*o)/ia,r+=o/ia,s.push(r)}return a=>{let c=(a-Jd)*ia,l=Math.floor(c);return l<0||l+1>=s.length?0:s[l]+(s[l+1]-s[l])*(c-l)}}var o5=2e11*.024*.0015**3/12,Qd=np(16,.21,i=>1.19*.219**3/(3*o5)*tp(i)),a5=np(9.2,.34,i=>.0023*tp(i)),ip=i=>.003-.0022*he(i,-.39,-.272)-.004*he(i,-.2,.04),c5=ip(0),Ph=i=>ip(i)-c5-.003;function Lh(i){let e=Math.max(0,(.118-i)/.219);return e<1?.5*e*e*(3-e):1+1.5*(e-1)}var Ch=i=>.046+.031*he(i,-.39,-.261)-.029*he(i,-.263,-.188)+.055*he(i,-.191,.038),l5=i=>-.011*(i/.13)**2;function sp(i){let e=he(i,.025,.427),n=1-he(i,-.849,-.43)+e,s=Ch(i)*(1-n)+.51*n,r=(Ph(i)-l5(Ch(i)))*(1-n)+.029*n+.015*(1-he(i,-.49,-.397));return{x:s,y:r,z:-Qd(i)*Lh(-Ch(i)),bend:Qd(i),away:n}}function Dh(i,e,t,n){let{d:s,X:r,Y:o}=As[e],a=r.clone().multiplyScalar(a5(n)).addScaledVector(o,-.0015*ep(n));return a.addScaledVector(s,-a.dot(s)),s.clone().multiplyScalar(D0(t,e)).add(a).setLength(D0(t,e)).add(i)}function rp(i,e,t,n){let s=Dh(i,e,t,0).sub(i).normalize();return new lt().setFromUnitVectors(As[e].d,s).multiply(n)}function sa(i,e=!1){let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),o=n.getY(s),a=n.getZ(s),c=Math.hypot(r,a),l=Math.max(0,Math.min(1,(c-.014)/.006)),h=e?-.007*(c/.035)**2:4e-4+6e-4*l,u=e?h:h+.0015*l;n.setY(s,Math.max(u,o+h+(e?.004:.006)*l))}return t.computeVertexNormals(),t}function op(i,e,t){let n=kt(412);for(let s of[-1,1])for(let r=0;r<48;r++){let o=[],a=2*Pe*(r+.4*n())/48,c=.71+.05*n();for(let l=0;l<=27;l++){let h=l/27,u=i.getPointAt(c+.236*h),f=a+s*2.35*h,d=.093+.008*ce(h*Pe)+.0017*s*He(48*f)+.0014*n();o.push(u.add(_e(He(f)*d,0,ce(f)*d)))}t(e,o,.0013+.0017*n(),.0012,[9987118,12751180,7553568,9988406][r%4],32,.56,4)}}function ap(i,e,t){if(t<0)return 0;let n=3e3,s=.23,r=Math.sqrt(n/(.48+Math.max(0,i-e))),o=r*Math.sqrt(1-s*s);return e*9.81/n*(1-Math.exp(-s*r*t)*(He(o*t)+s*r/o*ce(o*t)))}function N0(i=0,e=new Ve(9016887)){let t=new bt({roughness:.71,side:St});return t.onBeforeCompile=n=>{n.uniforms.husk={value:e},n.uniforms.ripeness={value:[.27,.68,.19,.49,.91,.38,.56,.14,.77][i%9]},n.vertexShader=`varying vec3 bract;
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
   `)},t}function ra(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=cp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=cp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function cp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ut(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Nh(i,e){if(e===md)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===jo||e===T0){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===jo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var lp=[[-.09656,1.304004,-.060394,1],[.001746,1.22582,.066569,1],[.010345,1.244323,-.128304,1],[.106655,1.31604,-.078042,1],[-.138693,1.438663,-.110731,1],[.062598,1.339499,.04995,1],[-.050385,1.400177,.028335,1],[.08201,1.446368,-.021838,1],[-.055223,1.548287,-.022414,.7],[.219704,1.414224,-.134578,1.09],[.180935,1.270751,-.190799,1.08],[.32167,1.201682,-.110988,1.15],[.407984,1.349986,-.140579,1.11],[.444316,1.296299,-.294876,1],[.361904,1.201501,-.252385,1.02],[-.412527,1.235319,-.385833,1.02],[-.531828,1.256247,-.331093,1.02],[-.476079,1.368596,-.226551,1.02],[-.343371,1.304334,-.252974,1.02],[-.359479,1.468012,-.236699,1.02],[-.310454,1.492308,-.360401,1.02],[-.63648,1.457708,-.323063,1.02],[-.507803,1.56518,-.303239,1.02],[-.125748,1.650384,-.137794,.72],[-.164226,1.712277,-.075156,.72],[-.074626,1.715422,-.18427,.72],[-.167305,1.663966,-.259483,.72],[-.032069,1.772319,-.273617,.72],[-.123407,1.802089,-.135898,.72],[-.055864,1.831044,-.19504,.72],[.526733,1.529339,-.220991,1],[.666085,1.611532,-.225763,1],[.618373,1.419904,-.239434,1],[.757712,1.52383,-.327378,1],[.639659,1.239042,-.400058,1],[.708841,1.216829,-.292327,1],[.145263,1.496631,-.243959,.95],[-.049235,1.418586,-.205457,.95],[.058221,1.418925,-.305987,.95],[-.348806,1.268337,-.49289,.95],[.293377,1.361919,-.325489,.95]];var fp=lp.map(([i,e,t,n],s)=>[i,e,t,n*(1-.15*he(e,1.335,1.58))]),Uh=[1,0,2,3,4,5,6,7,8,10,11,14,13,12,9,40,37,38,18,15,16,17,21,19,20,22,39,34,35,32,30,33,31,23,26,24];var hp=_e(0,-.47,Math.sqrt(1-.47**2)),Fh=_e(0,1.352,-.06);function u5(i,e,t){let n=(1.75-t)/1200;return _e((i-572)*n,hp.z*(381-e)*n,.47*(381-e)*n).addScaledVector(hp,t).add(Fh)}function Oh(i){let e=_e(...fp[i]),t=As[i].d,n=Math.asin(t.z),s=Math.atan2(-t.x,t.y);return[e.x,e.y,e.z,n,(i*2.399+Pe)%(2*Pe)-Pe,s]}function ni(i,e,t,n,s,r=12,o=.06,a=7){let c=new Si(e),l=c.computeFrenetFrames(r,!1),h=[],u=[],f=[],d=new Ve(s);for(let x=0;x<=r;x++){let m=c.getPointAt(x/r),p=x/r,v=It(1,o,p)*(.98+.05*ce(p*17));for(let y=0;y<a;y++){let _=y*2*Pe/a;h.push(...m.clone().addScaledVector(l.normals[x],t*He(_)*v).addScaledVector(l.binormals[x],n*ce(_)*v).toArray());let C=(.52+.55*Math.sqrt(p))*(.74+.27*He(_*2)+.05*ce(y*7.6));if(u.push(...d.clone().multiplyScalar(C).toArray()),x>0){let A=(x-1)*a+y,S=(x-1)*a+(y+1)%a;f.push(A,S,A+a,A+a,S,S+a)}}}let g=new xt;return g.setAttribute("position",new je(h,3)),g.setAttribute("color",new je(u,3)),g.setIndex(f),g.computeVertexNormals(),i.push(g),c}function f5(i){let e=[],t=kt(6031),n=_e(.025,1.601,-.464),s=_e(.035,1.363,-.439),r=[[[555,474,-.26],[429,621,-.21],[323,835,-.13],[202,1161,-.08]],[[656,458,-.24],[728,617,-.19],[811,845,-.14],[934,1170,-.08]],[[694,432,-.32],[943,566,-.18],[1213,743,.02],[1412,994,.14]],[[383,513,-.54],[124,638,-.29],[-186,825,-.25],[-460,981,-.12]],[[506,328,-.39],[289,258,-.39],[105,266,-.32],[-183,307,-.21]],[[694,335,-.39],[928,94,-.17],[1087,-30,-.02],[1396,-177,.16]],[[670,284,-.31],[691,26,-.26],[654,-242,-.09],[558,-519,.09]],[[512,287,-.54],[283,89,-.44],[114,-69,-.41],[-20,-276,-.13]],[[737,402,-.45],[945,417,-.34],[1222,458,-.29],[1419,545,-.25]]];for(let[o,a]of r.entries()){let c=[o<4?s:n,...a.map(h=>u5(...h))],l=ni(e,c,.046,o<4?.022:.031,[14732098,14859569,14859057,10392888,8684590,11056437,13488461,7833386,9872420][o],36,.15,14);for(let h=0;h<40;h++){let u=o<2?.68+.31*h/40:.49+.5*h/40;if(o===4&&u<.45)continue;let f=l.getPoint(u);for(let d of[-1,1]){let g=(.22+.24*t())*d,x=o===0&&d===1||o===1&&d===-1,m=x?g*.34:o<2?g:g*.32,p=o===4?-Math.abs(g)*.5:x?-.32:o<2?-.085:g*.67,v=(o<2?.41:.54)*(.72+.55*t()),y=f.clone().add(_e(m,-v,p)),_=f.clone().add(_e(m*.67,-v*.16,p*.54));ni(e,[f,_,y],.017,.0038,[8293170,10198329,5076773,11117113][h%4],6,.03,4)}}}for(let o=0;o<34;o++){let a=o*2.4,c=He(a),l=ce(a),h=1.19+.32*t();if(l>.42)continue;let u=_e(.031+.139*c,h,-.47+.134*l),f=_e(.029+c*(.24+.23*t()),h+.17+.45*t(),-.48+l*.27),d=u.clone().lerp(f,.52).add(_e(.066*c,.075,.03*l));ni(e,[u,d,f],.047,.013,[8868910,5910554,11302468,5584158][o%4],10,.03,9);for(let g=0;g<5;g++){let x=d.clone().add(_e(.055*(t()-.5),.023*t(),.03*t()));ni(e,[u,x,x.clone().add(_e(.06*c,-.07-t()*.18,.025*l))],.0016,.001,11240020,6,.06,4)}}return e}var d5=[[[26,1610,-447],[39,1663.6,-338],[50,1684.2,-233],[46,1660.8,-139],[26,1582.4,-87],[13,1474,-62],[0,1359,-44],[-7,1231,-30],[-10,1094,-21]],[[56,1550,-463],[235,1570,-378],[345,1526,-236],[362,1441,-110],[340,1340,-38],[296,1197,-22],[274,1076,-18]],[[-25,1562,-462],[-225,1640,-474],[-376,1606,-433],[-451,1517,-366],[-461,1391,-314],[-438,1232,-268],[-420,1099,-229]],[[-23,1721,-456],[-95,1843,-391],[-161,1913,-285],[-216,1869,-201],[-235,1751,-151],[-224,1611,-142],[-212,1513,-140]],[[52,1597,-464],[317,1702,-411],[477,1694,-349],[572,1613,-335],[605,1487,-332],[604,1318,-298],[615,1081,-255]]];var dp=[[[5,1],[8,7,3],[4,6],[38,37,2,0]],[[36,9,12],[40,13],[10,14,11]],[[20,19,18],[39,15,16],[22,17,21]],[[26,23,24],[27,29,28,25]],[[30,31,33],[32,34,35]]],p5=dp.flatMap((i,e)=>i.map(t=>({i:e,ids:t}))),up=i=>p5.find(e=>e.ids.includes(i)).i;function m5(i,e,t,n,s){let r=n.clone().sub(t).normalize(),o=n.clone().sub(e.center).normalize(),a=r.clone().addScaledVector(o,-o.dot(r)).normalize(),c=_e().crossVectors(o,a).normalize(),l=.108+.106*s(),h=.042+.071*s(),u=6.28*s(),f=[],d=-1/0;for(let g=0;g<30;g++){let x=(g%2?1:-1)*Math.ceil(g/2)*.206,m=a.clone().applyAxisAngle(o,x).addScaledVector(o,.23).normalize(),p=[n.clone()];for(let y=1;y<=18;y++){let _=y/18,C=n.clone().addScaledVector(m,l*_);if(C.y-=h*_*_,C.addScaledVector(c,.0035*_*ce(u+19*_)+.0017*_*ce(42*_)),i.some(A=>C.distanceToSquared(A.center)<(.071*A.size+.005)**2||C.distanceToSquared(A.cut)<.012**2))break;p.push(C)}let v=p.length-1.2*Math.abs(x)+m.dot(r);if(v>d&&(f=p,d=v),g>4&&f.length===19)break}return f}function g5(i,e,t,n){if(e.length<3)return;let s=Math.max(1,Math.floor(.28*e.length)),r=e.slice(0,s+1);r.length===2&&r.splice(1,0,e[0].clone().lerp(e[1],.5)),ni(i,r,.0045,.0039,t%3?9741122:9929268,9,.58,7);let o=e.slice(s);if(!(o.length<3)){ni(i,o,.00255,.00229,t%3?8672304:10123069,18,.19,6);for(let a=2;a<e.length-1;a+=2){let c=e[a],l=e[a+1].clone().sub(e[a-1]).normalize(),h=l.clone().cross(_e(.3,1,.6)).normalize().multiplyScalar(a%4?1:-1),u=(.0037-.0019*a/e.length)*(.9+.26*n()),f=c.clone().addScaledVector(h,u*.62).addScaledVector(l,.0018),d=f.clone().addScaledVector(h,u*.82).addScaledVector(l,.0014);ni(i,[c,f,d],u,u*.84,a%4?11571281:6567708,4,.51,5)}}}function x5(i,e){let t=[],n=[],s=[],r=[],o=[];for(let c=0;c<=24;c++){let l=c/24,h=e[c],u=.003+.052*Math.pow(Math.sin(Math.PI*(.14+.86*l)),.76);for(let f=0;f<=14;f++){let d=f/7-1,g=h.clone().add(_e(u*d,.027+.035*(1-d*d)*Math.sin(Math.PI*l)+.018*l,-.005*d*d));if(f===0&&t.push(g),f===14&&n.push(g),s.push(...g.toArray()),r.push(...new Ve([11041094,12885101,11304786,8477496][f%4]).multiplyScalar(.56+.39*l).toArray()),c*f){let x=c*15+f;o.push(x-16,x-1,x,x-16,x,x-15)}}}let a=new xt;a.setAttribute("position",new je(s,3)),a.setAttribute("color",new je(r,3)),a.setIndex(o),a.computeVertexNormals(),i.push(a);for(let c of[t,n])ni(i,c,.004,.003,11698763,24,.15,6)}function _5(i,e,t){let n=[],s=kt(289);for(let[r,o]of d5.entries()){let _=function(S){if(y!==S){y=S;for(let w=0;w<m.count;w++)m.setY(w,v[w*3+1]+S*he(Math.floor(w/16),0,23));m.needsUpdate=!0}},a=new Si(o.map(S=>_e(...S).multiplyScalar(.001))).getSpacedPoints(60),c=[12037706,11837257,8683829,10330438,10981945][r],l=a[0],h=[l.clone().add(_e(0,-.118,-.008)),l.clone().add(_e(.004,-.044,.057)),a[10].clone().add(_e(.003,-.056,0)),a[15].clone().add(_e(.003,-.018,0))];ni(i,h,.071,.034,8421691,20,.13,14),x5(i,a);let u=[],f=[],d=[],g=[];ni(u,a,.026,.021,c,60,.048,16);let x=u[0],m=x.attributes.position,p=x.attributes.color;for(let S=0;S<m.count;S++){let w=Math.floor(S/16),M=w/60,b=a[w],I=1+.98*(1-he(M,0,.17));m.setX(S,b.x+(m.getX(S)-b.x)*I);let U=.95+.18*Math.sin(S*7*Math.PI/8);p.setXYZ(S,p.getX(S)*U,p.getY(S)*U*(1-.42*he(M,.65,1)),p.getZ(S)*U)}x.computeVertexNormals();let v=m.array.slice(),y=0,C=ut(t,x,new Wn({vertexColors:!0,side:St}));C.name="Arching peduncle "+r;for(let S of dp[r]){let w=a.slice(23,50);for(let M of S){let G=function(z,L){W.subVectors(L,z);let ee=1/Math.max(1e-9,W.lengthSq()),ne=0;for(let O of e){$.subVectors(O.center,z);let q=$.addScaledVector(W,-ji.clamp($.dot(W)*ee,0,1)).length();ne+=Math.max(0,.067*O.size+.006-q)*150}return ne},b=e[M],I=b.fork,U=1/0,B,k,$=_e(),W=_e();for(let z of w){let L=z.distanceTo(I)+.57*Math.abs(z.y-I.y-.04)+G(z,I);L<U&&(B=z,k=z.clone().lerp(I,.5),U=L)}if(U>.28)for(let z of w)for(let L=0;L<26;L++){let ee=L*2.4,ne=.036+.003*L,O=z.clone().lerp(I,.5).add(_e(He(ee)*ne,.025+.052*ce(L*1.8),ce(ee)*ne)),q=z.distanceTo(O)+O.distanceTo(I)+G(z,O)+G(O,I);q<U&&(B=z,k=O,U=q)}let H=ni(f,[B,k,I],.0071,.0062,c,12,.54,8).getSpacedPoints(8);w.push(...H.slice(2,7)),d.push(H);let de=m5(e,b,k,I,s);g5(f,de,M,s),g.push(de)}}let A=ut(t,ra(f),new Wn({vertexColors:!0,side:St}));A.name="Flowering laterals "+r,n.push({stalk:C,branch:A,path:a,segments:d,spikes:g,flex:_}),f.forEach(S=>S.dispose())}return n}function y5(){let i=[],e=[],t=[],n=[[1e-5,-.001,5845787],[.0021,-3e-4,7815977],[.0033,.001,14265975],[.0057,.0017,9462579],[.0061,-9e-4,6832929],[.0038,-.0048,7364910]];for(let[r,[o,a,c]]of n.entries())for(let l=0;l<20;l++){let h=l*Pe/10,u=o*(1+.073*ce(5*h));if(i.push(u*He(h),a+25e-5*He(h*5),u*ce(h)),e.push(...new Ve(c).multiplyScalar(1+.11*ce(9*h)).toArray()),r){let f=r*20+l,d=r*20+(l+1)%20;t.push(f-20,d-20,f,f,d-20,d)}}let s=new xt;return s.setAttribute("position",new je(i,3)),s.setAttribute("color",new je(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function v5(i){let e=Ih(i),t=i*2.39996,n=new qt(.003+45e-5*ce(t),.0046+5e-4*He(t),e,21,6),s=n.attributes.position,r=n.attributes.normal,o=[];for(let a=0;a<s.count;a++){let c=s.getX(a),l=s.getZ(a),h=s.getY(a)/e+.5,u=Math.atan2(l,c),f=ce(7*u+t+.4*h),d=1+.046*f+.025*He(4*u-t),g=(c*He(t)+l*ce(t))*.37+35e-5*ce(u*8+t);s.setXYZ(a,c*d+.0017*He(t)*ce(Pe*h),h*e+h**5*g,l*d+.0017*ce(t)*ce(Pe*h));let x=r.getY(a)>.9?new Ve(15783582):new Ve([9082424,7557930,9738053,7764006,9806650][i%5]);o.push(...x.multiplyScalar((.69+.35*h)*(1+.18*f)).toArray())}return n.setAttribute("color",new je(o,3)),n.computeVertexNormals(),n}function M5(i){let e=2.399*i+.31,t=.946+.052*He(e),n=.968+.032*ce(e*2.37),s=new Hn(1,40,32),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=Math.atan2(l,a),u=Math.sqrt(Math.max(0,1-c*c)),f=He(3*h+.21*c+e),d=.061*(1+.053*c+.067*f*u+.015*ce(2*h)+.005*ce(7*h+c))*(1-.215*he(-c,.38,1)),g=c*.067-.006*Math.exp(-u*u*30)*(c<0?1:0),x=.0023*u**2*ce(c*2+e);r.setXYZ(o,a*d*t+x,g*(c<0?n:1),l*d*(.958+.04*ce(e)))}return s.computeVertexNormals(),s}function b5(i){let e=Array.from({length:7},()=>new vt(0,0,0,0)),t=i*2.399,n=new Ve([8756791,11578439,9741624,8427314,12102467,10263596,9543736][i%7]);return new Ht({uniforms:{chill:{value:0},nearFruit:{value:e},tone:{value:n},seed:{value:t}},vertexShader:`varying vec3 vP,vW,vN;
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
    c*=1.-chill*.064;
    vec3 key=vec3(1.,.92,.66)*shade*(1.61*light*c+(.18+.13*chill)*gloss*(.65+patches+.44*fiber));
    vec3 fill=vec3(.41,.49,.45)*c*(.86+.28*N.y);
    vec3 result=(key+fill+vec3(.029,.049,.006)*pow(1.-max(dot(V,N),0.),3.))*oc;
    gl_FragColor=vec4(result,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})}function Bh(i,e){return e.map((t,n)=>({...t,fruit:Uh[i.start+n]}))}function pp(i,e,t,n){let s=f5(e);op(n,s,ni);let r=y5(),o=new Wn({side:St,vertexColors:!0}),a=sa(i.art.originalCap,!0),c=new bt({vertexColors:!0,roughness:.76}),l=Pt(8753465),h=Pt(13877124),u=fp.map(([y,_,C,A],S)=>{let[,,,w,M,b]=Oh(S),I=_e(y,_,C),U=up(S),B=new lt().setFromEuler(new Xt(w,M,b,"ZXY")),k=it(e,y,_,C),$=_e(0,D0(A,S)/A,0),W=$.clone().multiplyScalar(A).applyQuaternion(B).add(I),{d:G,Z:H}=As[S],de=H.clone().multiplyScalar(Math.sign(G.dot(H))),z=W.clone().addScaledVector(de,.009).addScaledVector(G,.003),L=t.rod(e,z.toArray(),W.toArray(),.004,l,.003),ee=ut(e,r,o),ne=ut(k,M5(S),b5(S)),O=ut(k,a,N0(S,ne.material.uniforms.tone.value),0,.067,0);O.scale.set(.665+.02*ce(S),.514+.025*He(S),.66+.021*He(S)),O.rotation.y=S*2.399;let q=ut(k,v5(S),c,0,.067,0);q.scale.setScalar(1/A);let V=t.rod(k,[0,.075,0],[0,.077,0],.0035,h);return k.scale.setScalar(A),{calyx:O,mass:1.25*A**3,release:rp(I,S,A,B),socket:W.clone(),pivot:k,n:S,center:I,size:A,rest:B,family:U,cut:W,local:$,fork:z,tie:L,slice:ee,stub:q,tip:V,length:z.distanceTo(W),surface:ne}}),f=_5(s,u,e),d=f.map((y,_)=>u.filter(C=>C.family===_).reduce((C,A)=>C+A.mass,0));function g(y,_,C){let A=d.slice(),S=d.map(()=>0),w=(M,b)=>{let I=u[M],U=I.family;S[U]+=ap(A[U],I.mass,b),A[U]-=I.mass};for(let M of Uh.slice(0,y.start))w(M,12);for(let M of _)M.time<=C&&w(M.fruit,C-M.time);return S}let x=ra(s);s.forEach(y=>y.dispose());let m=ut(e,x,new Wn({vertexColors:!0,side:St}));m.receiveShadow=!0;for(let y of u)y.neighbors=u.filter(_=>_!==y).sort((_,C)=>y.center.distanceToSquared(_.center)-y.center.distanceToSquared(C.center)).slice(0,7);let p=_e(0,1,0);function v(y,_,C,A,S){let w=Bh(y,_),M=g(y,w,A);f.forEach(({flex:B,branch:k},$)=>{B(M[$]),k.position.y=M[$]});let b=[],I=new Set(Uh.slice(0,y.start)),U=0;for(let B of u){let{pivot:k,n:$,local:W,tie:G,size:H,rest:de}=B,z=_e(0,M[B.family],0),L=B.center.clone().add(z),ee=B.fork.clone().add(z),ne=B.cut.clone().add(z),O=w.find(P=>P.fruit===$),q=I.has($),V=O?A-O.time:10,J=q||O&&Ph(V)<=-.003,{Z:pe,d:be}=As[$];k.visible=!q,J||U++;let ve=0;for(let P of w){if(up(P.fruit)!==B.family)continue;let Ue=.24*ne.distanceTo(u[P.fruit].cut),D=Math.max(0,A-P.time-Ue);ve+=.064*ce(14*D)*Math.exp(-3.25*D)}let ke=(.012*ce(1.73*S+B.family)+.005*ce(4.3*S+$*.3)+ve)*(O?1-he(V,-.61,-.413):1),ie=ne.clone().sub(ee).applyAxisAngle(_e(1,0,0),ke).add(ee);if((q||O&&V>=-.413)&&ie.copy(Dh(L,$,H,Math.min(0,V))),B.socket.copy(ie),J){let P=q?3:V,Ue=.0011*he(P,0,.07)+.0016*ce(38*P)*Math.exp(-9*P);ie.addScaledVector(be,Ue),ie.addScaledVector(pe,.0024*ce(23*P)*Math.exp(-6*P)+.001*he(P,0,.15))}if(!q&&J){let P=C[O.id];P.getWorldPosition(k.position),P.getWorldQuaternion(k.quaternion)}else k.quaternion.copy(de).premultiply(new lt().setFromUnitVectors(be,ie.clone().sub(L).normalize())),k.position.copy(ie).sub(W.clone().multiplyScalar(H).applyQuaternion(k.quaternion));let ue=ie.clone().sub(ee);G.position.lerpVectors(ee,ie,.5),G.scale.y=ue.length()/B.length,G.quaternion.setFromUnitVectors(p,ue.normalize()),B.slice.visible=J,B.slice.position.copy(ie),B.slice.quaternion.copy(G.quaternion),B.stub.visible=!J||!ao($),B.tip.visible=J&&ao($),O&&(b[O.id]=ie)}for(let B of u){let k=B.surface.material.uniforms.nearFruit.value;B.neighbors.forEach(($,W)=>{let G=$.pivot.position;k[W].set(G.x,G.y,G.z,$.pivot.visible?.062*$.size:0)})}return i.canvas.dataset.attached=String(U),{endpoints:b,events:w}}return{members:u,update:v,groups:f,displacement:g}}function gp({rod:i,steel:e,wood:t}){let n=new Kt,s=Pt(7832193,.47,.84),r=Pt(9542297,.32,.92),o=Pt(13226703,.28,.93),a=new $s;a.moveTo(-.14,-.013),a.bezierCurveTo(-.153,.013,-.012,.04,.115,.028),a.lineTo(.153,.019),a.lineTo(.154,-.031),a.lineTo(.128,-.026),a.lineTo(.118,-.01);let c=S=>.004-.011*(S/.13)**2;for(let S=0;S<46;S++){let w=.118-S*.0054;a.lineTo(w,c(w)),a.lineTo(w-.0046,c(w)-.004)}a.lineTo(-.137,-.021),a.closePath();let l=ut(n,new Kr(a,{depth:.0015,bevelEnabled:!1}),s);l.position.z=-75e-5;let h=[];for(let S=0;S<46;S++){let w=.118-S*.0054;h.push(w,c(w),79e-5,w-.0046,c(w)-.004,79e-5,w+.001,c(w)+.001,79e-5)}let u=new xt;u.setAttribute("position",new je(h,3)),u.computeVertexNormals(),o.side=St;let f=ut(n,u,o),d=_e(.8,-.6,0),g=_e(.138,.002,0),x=it(n),m=(S,w,M,b,I=M)=>i(x,g.clone().addScaledVector(d,S).toArray(),g.clone().addScaledVector(d,w).toArray(),M,b,I),p=ut(x,new qt(.017,.0146,1.847,20,24),t);p.position.copy(g).addScaledVector(d,.9765),p.quaternion.setFromUnitVectors(_e(0,1,0),d);let v=p.geometry.attributes.position,y=Float32Array.from({length:v.count},(S,w)=>v.getZ(w)),_=Float32Array.from({length:v.count},(S,w)=>{let M=Math.max(0,(v.getY(w)+.907)/1.83);return 16*M*M*(1-M)*(1-M)});v.setUsage(tr),m(-.011,.056,.02,r,.016),m(.048,.068,.017,e,.016),m(.003,.009,.0205,e);for(let[S,w]of[[.129,.011],[.147,-.003]])i(n,[S,w,-.017],[S,w,.017],.0044,e);let C=[l,f].map(({geometry:S})=>{let w=S.attributes.position,M=w.array.slice(),b=Float32Array.from({length:w.count},(I,U)=>Lh(w.getX(U)));return w.setUsage(tr),S.computeBoundingSphere(),S.boundingSphere.radius+=.014,{g:S,a:w,rest:M,weight:b}}),A=NaN;return n.userData.flex=S=>{if(S!==A){A=S;for(let w=0;w<v.count;w++)v.setZ(w,y[w]-.52*S*_[w]);v.needsUpdate=!0,p.geometry.computeVertexNormals();for(let{g:w,a:M,rest:b,weight:I}of C){for(let U=0;U<M.count;U++)M.setZ(U,b[3*U+2]+I[U]*S);M.needsUpdate=!0,w.computeVertexNormals()}}},n}function mp(i,e){let t=As[i.n],n=sp(e);return{p:i.socket.clone().addScaledVector(t.X,n.x).addScaledVector(t.Y,n.y).addScaledVector(t.Z,n.z),q:t.rotation,bend:n.bend}}function xp(i,e,t,n){let s=t.findIndex(u=>n-u.time<.427),r=s<0,o=r?t.length-1:s,a=t[o],c=n-a.time,l=e[a.fruit],h=mp(l,c);if(i.visible=!0,i.position.copy(h.p),i.quaternion.copy(h.q),o===0&&c<-.849)i.position.z+=.48*(1-he(c,-1.18,-.849));else if(o>0&&c<-.849){let u=t[o-1],f=he(n,u.time+.427,a.time-.849),d=mp(e[u.fruit],.427);i.position.lerpVectors(d.p,h.p,f),i.position.z+=.07*ce(Pe*f),i.quaternion.slerpQuaternions(d.q,h.q,f)}else r&&(i.position.z+=.48*he(c,.427,.77));i.userData.flex(h.bend)}function _p(i,e){let t=kt(e),n=[],s=[];function r(c,l,h,u){n.push(...c,...l,...h),s.push(...u,...u,...u)}let o=i?25:14;for(let c=0;c<o;c++){let x=function(y,_=0,C=0){let A=y*u*(1-.26*y*y*(1-l)),S=u*y*(f-d*y**1.52)-C,w=_+g*u*y*y;return[A*He(h)-w*ce(h),S,A*ce(h)+w*He(h)]},l=c/(o-1),h=c*2.39996+.16*t()+.96+(i&&c===0?-.52:0)+(i&&c===8?.43:0),u=(2.64-1.48*l**4)*(.94+.18*t()),f=.51+l*1.31+.18*t(),d=1.037-l*.43+t()*.15,g=.075*(t()-.5),m=i?65:14,p=new Ve([7505717,10132292,5863474,6325298,8688947,5271075][c%6]);c<2&&p.set(c===0?9398324:9862197);let v=new Ve(c<=2?11962182:10988884);for(let y=0;y<m;y++){let _=y/m,C=(y+1)/m,A=x(_,.047*(1-_)**2+.002),S=x(_,-.047*(1-_)**2-.002),w=x(C,.047*(1-C)**2+.002),M=x(C,-.047*(1-C)**2-.002),b=v.clone().multiplyScalar(.53+_*.4).toArray();if(r(A,S,w,b),r(S,M,w,b),i){let I=x(_,0,.031*(1-_)),U=x(C,0,.031*(1-C));r(A,I,w,b),r(I,U,w,b),r(I,S,U,b),r(U,S,M,b)}if(!(_<.126+.016*(c%3)))for(let I of[-1,1]){if(t()<.03)continue;let U=I*(.024+.49*ce(Pe*_)**.64)*(.81+.26*t()),B=_+(.024+.084*t()+.063*_)*(.93-.64*_*_),k=(.37+.63*t()+.28*(1-l))*Math.abs(U),$=(.57+.4*t())/m,W=p.clone().multiplyScalar((.54+.42*_)*(.76+.44*t())),G=x(B,U,k),H=x(_),de=x(_+$);if(!i){let O=x(It(_,B,.62),U*.64,k*.22);r(H,de,O,W.toArray()),r(H,O,G,W.multiplyScalar(.8).toArray());continue}let z=H,L=de,ee=x(_+$*.49,0,-.005),ne=t()*.12;for(let O of[.37,.72,1]){let q=It(_,B,O)+O*(1-O)*ne,V=k*O*O-.044*ce(O*Pe),J=$*(1-O*O),pe=x(q,U*O,V),be=x(q+J,U*O,V),ve=x(q+J*.46,U*O,V-.006*(1-O)),ke=W.clone().multiplyScalar(.63+.58*O).toArray(),ie=ke.map(ue=>ue*.61);r(z,ee,pe,ke),r(ee,ve,pe,ke),r(ee,L,ve,ie),r(L,be,ve,ie),z=pe,L=be,ee=ve}}}}let a=new xt;return a.setAttribute("position",new je(n,3)),a.setAttribute("color",new je(s,3)),a.computeVertexNormals(),a}var yp=new Wn({side:St,vertexColors:!0}),S5=_p(!1,45);function Es(i,e){let t=jt(i),n=[];for(let[s,r,o,a,c,l]of e){let h=a*.065*ce(l);t.cylinder(7491888,s+h/2,r+a/2,o,a*.024,a,a*.024,0,0,-h/a),t.cylinder(7431457,s+h,r+a-.11*c,o,.137*c,.41*c,.137*c),n.push([16777215,s+h,r+a,o,c,c,c,l])}return t.finish(),eo(i,S5,yp,n)}function vp(i,e){let{rod:t,mat:n}=e,s=i.roots.orchard.root,r=kt(701),o=Dn.ground,a=jt(s),c=[];a.block(6584641,-67,o-.08,0,192,.15,330),a.block(9992276,0,o-.01,0,2.45,.02,135);for(let L of[-.56,.56])a.block(11768682,L,o,.005,.29,.008,135);for(let L=0;L<850;L++){let ee=r()*5-2.5,ne=r()*30-12;a.ball(L%4?9528116:15716e3,ee,o+.005,ne,.01+r()*.03,.005,.02+r()*.07,r()*Pe)}for(let L=-8;L<=8;L++)for(let ee=-5;ee<=5;ee++){if(!ee&&(!L||L===2||L===3))continue;let ne=ee*5.15-1.21+(r()-.5)*.32,O=L*5-.72+(r()-.5)*.36;if(ee>0&&Math.abs(O-no)<3.7||ee>0&&ee<3&&L===2)continue;let q=3.55+r()*3;c.push([ne,o,O,q,1.1+r()*.54,r()*Pe*2]);for(let V=0;V<7;V++){let J=.45+r()*.58,pe=ne+r()*2-1,be=O+r()*4-2;Math.abs(pe)<1.05+J*.78&&be>-.7&&be<10.2||a.ball([4808487,6846757,2704412,4612909][V%4],pe,o+.24,be,J*.78,J*.69,J)}}for(let L=0;L<460;L++){let ee=(L%2?1:-1)*(1.23+r()*1.3),ne=r()*24-10;ee>0&&ne>no-2.1&&ne<8.8||a.ball(L%5?5466660:9350188,ee,o+.08,ne,.078,.15+r()*.32,.088,r()*6,r()*.87,r()*1.25)}for(let L=0;L<8;L++){let ee=-13-L*6;a.block(12239196,ee,o,42,5.9,.01,58);for(let ne=0;ne<5;ne++)a.block(5533737,ee-2+ne,o+.12,42,.72,.24,58)}for(let L of[-1,1]){for(let[ee,ne]of L<0?[[0,48]]:[[-12,24],[17,14]])a.block(8938038,1.97*L,.02,ee,.065,.075,ne),a.block(10844486,1.97*L,.4,ee,.065,.072,ne);for(let ee=-10;ee<=10;ee++)(L<0||ee<=0||ee>=5)&&a.block(8411958,1.97*L,.1,ee*2,.094,1.02,.094)}for(let L=0;L<5;L++)for(let ee of[-1,1])a.block(6371613,ee*1.86,1.24,11.2+L*1.25,.12,3.3,.12);for(let L of[-1,1])a.block(8869673,L*1.1,3.03,13.5,2.4,.15,6,0,0,-.32*L);for(let L=0;L<40;L++)a.block(9527597,0,2.64,10.5+L*.15,4.16,.08,.047);a.finish();let l=Es(s,c),h=new Si([_e(-1.21,o,-.72),_e(-.89,.23,-.655),_e(-.39,.85,-.59),_e(-.028,1.34,-.49),_e(.035,1.766,-.438)]),u=new jr(h,210,.08,32,!1),f=u.attributes.position,d=[];for(let L=0;L<f.count;L++){let ee=Math.floor(L/33)/210,ne=L%33*2*Pe/32,O=ee*37+ce(ee*14)*.22+.12*ce(ne*3+ee*67)+.03*ce(ne*5),q=Math.pow(.5+.5*He(O*Pe*2),3),V=.8+.13*r()+.07*ce(ne*4+O),J=_e().fromBufferAttribute(u.attributes.normal,L),pe=_e().fromBufferAttribute(f,L).addScaledVector(J,.009*q+.004*V);f.setXYZ(L,pe.x,pe.y,pe.z),d.push(...new Ve(10057802).multiplyScalar(V*(.74+.34*q)).toArray())}u.setAttribute("color",new je(d,3)),u.computeVertexNormals(),ut(s,u,new bt({vertexColors:!0,roughness:.92}));let g=ut(s,_p(!0,6),yp,.032,1.768,-.447);g.castShadow=!0;let x=pp(i,s,e,h);i.tree={...x,curve:h};let m=[],p=[],v=i.carrier.nuts.slice();for(let L=3;L<9;L++){let ee=it(i.carrier.tray);i.makeFruit(ee).position.y=-.066,v.push(ee)}let y=i.carrier;i.crop=v;let{tray:_,fruitGroup:C,tyre:A,pad:S}=y;S.configure(P0);let w=it(s);w.add(_,C);let M=e.shadow(s,.32,o+.009);M.scale.set(1.28,1.66,1);let b=e.shadow(s,.105,o+.01);b.scale.set(.57,1.4,1);let I=Dn.cart,U=Dn.x,B=v.map(()=>{let L=e.shadow(_,.104,rr+.0013);return L.scale.y=1.28,L}),k=(L,ee)=>Ti(L.surface.geometry,ee)*L.size,$=P0.map(L=>new lt().setFromEuler(new Xt(...L.slice(2),"ZXY"))),W=[],G=[],H=[];function de(L,ee){v.forEach((ne,O)=>{if(ne.visible=!1,B[O].visible=Number.isFinite(H[O]),!B[O].visible)return;let q=L-H[O],V=p[O],J=W[O],[pe,,be]=m[O],[ve,ke,ie,ue,P]=P0[O],Ue=0,D=zd(q,V,J),X=he(q,0,.55),j=Math.max(0,q-Math.sqrt(2*(V-J)/rn)),xe=.13*ce(j*29)*Math.exp(-9*j)*(1-he(j,.22,.47)),ge=Math.min(1,Math.max(0,q)/Math.sqrt(2*(V-J)/rn));ne.position.set(It(pe+Ue,ve,ge),D.y,It(be,ke,ge)),ne.quaternion.copy(G[O].release).slerp($[O],X),ne.rotateX(xe),ne.rotateZ(xe*He(O*2)),D.contact&&(ne.position.y+=k(G[O],ne.quaternion)+rr-ir-J),$d(ne,O,L-ws-Rh,U,o,i.tail.position,y.pack,3+i.lot.extra),S.press(O,ne.position.y-J);let R=B[O];R.position.x=ne.position.x+.024,R.position.z=ne.position.z+.012,R.material.opacity=1-he(ne.position.y,J,.154)})}let z=ut(s,new Ft(1880,1880),new Ht({uniforms:{tile:{value:i.props.farm},blend:{value:1}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform sampler2D tile; uniform float blend;
     void main(){vec3 c=pow(texture2D(tile,v).rgb,vec3(2.17))*1.42;
       gl_FragColor=vec4(c+vec3(.012,.024,.023),blend);}`}),0,12,0);z.rotation.x=-Pe/2,z.renderOrder=40,i.orchard=L=>{let ee=i.weather.clock.value,ne=L===0&&!i.cutting,O=L<0&&!i.cutting,q=i.lot??=Ai(1)[0],V=Hd(q.extra);H=[];let J=Bh(q,V);for(let{time:oe,id:Te,fruit:we}of J){H[Te]=oe;let De=x.members[we];p[Te]=De.center.y+x.displacement(q,J,oe)[De.family],G[Te]!==x.members[we]&&(G[Te]=x.members[we],m[Te]=Oh(we),W[Te]=rr-ir+k(G[Te],$[Te]))}(ne||O)&&(L=Math.min(L,-q.offset));let pe=L-ws,be=Gd((pe-2.61)*Ji/(6.5-2.61)),ve=be/I,ke=.0037*ce(Pe*ve)*ce(145*ve);w.position.set(0,0,be),M.position.z=be,b.position.z=be+.02,w.add(C,_),y.trough.scale.set(q.extra?1.28:1,1,q.extra?1.55:1),S.resize(q.extra>0),_.position.set(0,0,0);let ie=H.reduce((oe,Te)=>{let we=L-Te-.5;return oe+(we>0?.011*ce(30*we)*Math.exp(-10*we):0)},0);_.rotation.z=ie+ke,A.rotation.set(be/.127,Pe/2,0,"XYZ"),i.parkTruck(s,U,o+qn,I-.72),C.position.set(0,0,0),de(L,ee),S.update();let ue=pe-Rh-ta,P=ea(q),Ue=(ue-P)/wh,D=he(Ue,.17,1.1);i.packIce(ue>=0?y.pack.sample(ue,3+q.extra):null),i.packLid(Ue),i.scoop(ue,P),y.chill(ue);for(let oe of x.members)oe.surface.material.uniforms.chill.value=0;for(let{id:oe,fruit:Te}of J)x.members[Te].surface.material.uniforms.chill.value=he(ue-oo(oe,3+q.extra)*ti,.49,1.75);let X=Math.max(0,L-io);g.rotation.x=.016*ce(ee*2)+.006*ce(ee*5)+.042*ce(X*16)*Math.exp(-3*X),g.rotation.y=.024*ce(ee*.71),l.position.x=.013*ce(ee*1.5);let{endpoints:j,events:xe}=x.update(q,V,v,L,ee);i.loadManifest=xe.map(({id:oe,fruit:Te})=>({id:oe,member:x.members[Te]})),i.loadReady=pe>=sr(q)-.01;let ge=i.pruner;s.add(ge);let R=L+q.offset,T=he(R,0,q.offset+or+.02),K=q.start%2?-1:1,ae=xe.find(oe=>oe.fruit===0),me=ae?L-ae.time:0,le=ae?he(me,-1.37,-.5)-he(me,.24,1.19):0,Be=It(-.44-.16*ce(Pe*T)+K*.13*He(Pe*T),-1.24,le);!O&&!ne&&L<or+.77?xp(ge,x.members,xe,L):ge.visible=!1;let Me=i.cam;i.aperture=L>or+.3?.006:.008;let Le=Math.max(1,.535/Me.aspect),et=ne?i.focus:O?0:1,Se=(1.92-.24*et)*Math.max(1,.45/Me.aspect),Oe=.038*ce(ee*.53)*(O?he(L,-.42,0):1),Ze=.018*He(ee*.71),Q=Fh.clone().add(_e(.035,-.056+.019*et,-.036));if(Me.position.copy(Q).addScaledVector(_e(.70628687,-.258,.65902569).normalize(),Se).add(_e(Oe,Ze,0)),z.visible=O&&L<-1.35,i.scene.fog.density=O?.018-.013*he(-L,1,2.5):.018,O){let oe=1-he(L,-2.72,0),Te=he(oe,.48,.99);Me.position.add(_e(0,190.5*oe**5,2.16*oe+4.5*oe*oe)),Me.position.x=It(Me.position.x,Q.x,Te),Me.position.z=It(Me.position.z,Q.z+1e-5,Te),Q.add(_e(0,-.26*oe,0)),z.material.uniforms.blend.value=he(Me.position.y,29,124)}else if(!ne){let oe=he(R,0,.89),Te=j[V[0].id].clone();for(let F=1;F<V.length;F++){let ye=V[F];Te.lerp(j[ye.id],he(L,ye.time-1.33,ye.time-.49))}let we=.923*Le;Te.y-=.042,Q.lerp(Te,oe);let De=_e(we*ce(Be),-.309+.065*le+.026*ce(ee*1.17),we*He(Be)).add(Te);if(Me.position.lerp(De,oe),Me.position.z+=.166*ce(Pe*oe),L>or){let F=L-or,ye=he(F,0,.49),te=he(F,.318,.67),fe=v[V.at(-1).id].position.clone(),Ce=_e(0,.062,0),Re=fe.clone().lerp(Ce,te);Q.lerp(Re,he(F,0,.15));let Ke=_e(-.23,.994,1.08*Le),_t=_e(.18,1.179+(q.extra?.31:0),(1.046+(q.extra?.23:0))*Le);Me.position.lerp(Ke,ye).lerp(_t,te);let gt=he(F,.91,2.19),rt=ce(Pe*ve),pt=he(pe,6.19,9.27),Ot=he(pe,8.45,9.34),Qt=i.tail.getWorldPosition(_e()).add(_e(0,.055+.105*D+.046*he(ue,-.55,.45)*(1-D),0)),Gt=v.slice(0,3+q.extra).map(Zt=>Zt.position.clone().add(_e(0,0,be)).lerp(Qt,Ot));if(ue>0&&q.extra){let Zt=Math.floor(ue/ti)+1;if(Zt<=q.extra/3){let li=he(ue%ti,0,.58)*(1-he(ue%ti,1.04,2.14));Gt.length=0;for(let yi=0;yi<v.length;yi++)oo(yi,3+q.extra)===Zt&&Gt.push(Qt.clone().lerp(v[yi].position.clone().add(_e(0,0,be)),li))}}let gn=Me.position.clone(),ci=-.39*rt+.665*pt+.026*ce(ee*.85)-.38*pt*(1-D),Un=.44+.22*rt+.12*ce(Pe*pt)+.669*pt-.359*D,Lt=he(Ue,-.32,.11)*(1-he(Ue,.52,1.14));if(Lt){let Zt=i.truck.localToWorld(_e(i.tail.position.x*.48,.167,(i.tail.position.z-.49)*.5));Zt.lerp(y.lid.getWorldPosition(_e()),.35);for(let li of Gt)li.lerp(Zt,Lt)}let Fn=na(i,Gt,ci,Un-.17*Lt,.454+.061*rt+.32*pt+.05*D+.44*Lt),Rn=Me.position.clone();Me.position.copy(gn).lerp(Rn,gt),Q.lerp(Fn,gt),i.loadYaw=ci;let Li=Math.max(0,F-.5);Me.position.y+=.005*ce(Li*53)*Math.exp(-14*Li)}}Me.lookAt(Q),i.distance=Me.position.distanceTo(Q),O&&(i.aperture*=he(L,-2.2,-.2))}}function Mp(i,e,{box:t,mat:n,rod:s,tor:r,shadow:o,wood:a,steel:c},l,h,u,f){let g=it(e,u+1.82,0,f-.32),x=[0,1,2].map(()=>it(g)),[m,p,v]=x,y=n(11635806,.67,.38),_=n(15195332,0,.48),C=n(2173737,.28,.61),A=n(2368549,0,.9),S=n(8432790,0,.77),w=n(12552536,0,.83),M=new Nt({color:16773068}),b=new Nt({color:15400959}),I=o(g,.142,5e-4),U=n(12241861,.32,.19);t(m,1.46,.014,.74,.005,U,0,-.007,-.16),t(m,1.46,.023,.015,.004,c,0,-.014,.208),t(m,1.48,1,.025,.01,c,0,.14,-.53),t(m,1.46,.013,.73,.005,U,0,.361,-.17);for(let G=-16;G<=16;G++)t(m,.003,.64,.007,.001,U,G*.039,.08,-.515);for(let G=0;G<5;G++)t(m,.245,.007,.012,.003,C,0,.239+.013*G,-.495);for(let G of[-1,1]){t(m,.029,.96,.74,.01,c,G*.426,.12,-.175),t(m,.017,.349,.026,.005,b,G*.403,.172,-.185),s(m,[G*.211,0,-.314],[G*.211,.204,-.314],.053,_,.051),s(m,[G*.211,.204,-.314],[G*.211,.242,-.314],.051,_,.024),s(m,[G*.211,.242,-.314],[G*.211,.269,-.314],.024,y);for(let H=0;H<3;H++)s(m,[G*.23,H*.097,-.08],[G*.23,H*.097+.096,-.08],.055,c)}t(m,.72,.009,.014,.003,b,0,.34,-.425);let B=new bs(13302527,.32,.87);B.position.set(.1,.325,-.17),m.add(B);let k=kt(372);for(let G of[p,v]){let H=jt(G);H.block(16049087,0,1.1,-6,13,5,.08);for(let de=-22;de<23;de++){let z=.51+k()**3*2.1;H.block([9282715,14208694,12433059][(de+24)%3],.285*de,z/2,-5.6,.28,z,.21)}for(let de=-12;de<=12;de++)H.block(11307352,de*.26,1,-1.45,.019,2.06,.031),H.block(15654080,de*.26+.009,1,-1.428,.004,2,.01),de%3===0&&H.block(13676672,de*.26,1,-1.36,.057,2,.069);for(let de=0;de<6;de++)H.block(6969407,0,.04+.44*de,-1.45,6,.013,.02);H.finish(),Es(G,[[-.76,-.7,-2.42,2.28,.91,1],[.71,-.58,-2.5,2.11,1,3],[.11,-.7,-3.1,2.6,1.1,1]])}for(let G=-6;G<=6;G++)t(v,.125,.024,2.42,.001,a,G*.126,-.012,-.503);t(v,.58,.006,1.68,.003,S,.393,.003,-.52),s(v,[.103,.062,-.238],[.683,.062,-.238],.056,S);for(let G of[.015,.023,.031,.039,.047,.054])r(v,G,.0013,n(5272933),.102,.062,-.238).rotation.y=Pe/2;for(let G=0;G<2;G++)t(v,.185,.071,.109,.008,w,-.202,.0355+.071*G,-.065).rotation.y=.08-.17*G;for(let G=0;G<11;G++)t(v,.016,1.85,.06,.002,a,-.39-G*.024,.925,-.77);for(let G=-2;G<=2;G++)for(let H=-3;H<=1;H++)t(p,.378,.033,.378,.002,A,.38*G,-.0165,H*.38);let $=it(p,.338,0,-.515);$.rotation.y=.34,t($,.32,.084,1.24,.029,C,0,.377,0),t($,.175,.075,1.13,.008,c,0,.299,0);for(let G of[-1,1])t($,.081,.238,.079,.009,C,0,.152,.419*G),t($,.371,.046,.094,.01,c,0,.023,.419*G);for(let G=0;G<3;G++){let H=it(p,-.225-G*.094,.069,-.073-G*.275);H.rotation.y=.95,s(H,[-.127,0,0],[.127,0,0],.015,c);for(let de of[-1,1]){let z=new ft(new qt(.079,.079,.081,6),A);z.rotation.z=Pe/2,z.position.x=de*.114,H.add(z),s(H,[de*.153,0,0],[de*.156,0,0],.032,C)}}for(let G of x)G.traverse(H=>{H.isMesh&&(H.receiveShadow=!0)});g.visible=!1;let W=(G,H,de,z)=>{let L=he(G,.55,2.81),ne=.133*(he(G,0,.68)-he(G,2.52,3.49)),O=1.82*L,q=f-.32*L;if(l.position.set(u+O,ne,q),h.position.set(u+O,ne+z-.0129,q),g.position.z=f-.32-.96*(1-he(G,2.38,3.26)),g.visible=G>.55,x.forEach((ie,ue)=>ie.visible=ue===i.destination),!G)return;i.roots.arrival.root.visible=L<.76,de.material.opacity=1-he(ne,0,.045),I.material.opacity=L*(1-he(ne,0,.126));let V=ce(.67*H),J=he(G,0,1.1),pe=_e(l.position.x,ne+It(.086,.061,J),q),be=It(.776,.735,J)*Math.max(1,.54/i.cam.aspect),ve=.158-.071*J,ke=.009*V+.158*ce(Pe*L);i.cam.position.copy(pe).add(_e(be*ce(ke)*He(ve),be*ce(ve),be*He(ke)*He(ve))),i.cam.lookAt(pe),i.distance=be-.052,i.aperture=.009};return W.landing=g,W.reset=()=>{g.visible=!1,i.roots.arrival.root.visible=!0},W}var U0=Math.sqrt(88.72059/73.8249);function bp(i,e){let t=he(i,.58,2.04)-he(i,2.85,4.09),n=4*t*(1-t),s=Math.max(0,1-((i-4.12)/.03)**2);return{x:(.173+.014*e)*t-.036*n,y:t*(.418+.007*e)+82e-5*s,z:.06*t+.015*n,twist:.18*t+.045*n*(e-1),roll:.026*n+.71*(he(i,2.04,2.4)-he(i,2.58,2.85))}}var{PI:un,sin:Jt,cos:es,sqrt:oa}=Math,pn=(...i)=>new N(...i),Ei=(i,e,t)=>i+(e-i)*t,Ge=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*n*(10+n*(-15+6*n))},w5=i=>16*i*i*(1-i)*(1-i),cr=10.32,aa=cr+2.8,F0=aa+4.6,O0=F0+6.04,kh=3*O0,ts=kh+2.1;function B0(i){let e=Math.max(0,Math.min(i,ts)),t=Math.min(2,Math.floor(e/O0)),n=e-t*O0,s=n-cr,r=n-F0,o=e-kh,a=Ge(s,.92,2.09)*(1-Ge(n,aa+2.08,aa+2.81)),c=Ge(r,2.07,4.42),l=(t+c)/3,h=Ge(n,4.93,7.34)-.1*Ge(s,.86,2.09)-.9*Ge(r,1.78,4.34),u=e>=ts?"sealed":o>0?"seal":o===0?"full":r>=0?"strain":n>=aa?"taste":s>=0?"sample":n>=4.15?"collect":"open";return{n:t,a:n,b:s,u:r,e:o,phase:u,inCup:a,jarFill:l,inPitcher:h}}function wp(i,e,t){return Math.min(t?ts:kh,i+Math.max(0,e))}function T5(i,e){let t=e<0,n=t?.104*(Ge(i,0,.39)-Ge(i,2.5,2.79)):.308*(Ge(e,.1,.84)-Ge(e,5.18,6.01)),s=t?Ge(i,.39,.86)-Ge(i,2.09,2.5):Ge(e,1.1,1.78)-Ge(e,4.34,5.02),r=un*(1-Ge(e,.84,1.34)+Ge(e,4.7,5.18)),o=s*(.71+.32*(t?Ge(i,.86,2.09):Ge(e,1.78,4.34)));return{tilt:s,height:n,yaw:r,angle:o}}var zh=[[3,14],[4.5,16],[12,17.2],[32,19],[52,20.6],[62.5,21.8],[65.4,22.2],[66.5,23.2]];function Sp(i){let e=Math.max(3,Math.min(i*1e3,66.5));for(let t=1;t<zh.length;t++){let[n,s]=zh[t-1],[r,o]=zh[t];if(e<=r)return .001*U0*Ei(s,o,(e-n)/(r-n))}}function A5(){let i=new qt(1,1,1,48,14),e=i.attributes.position,t=e.clone();function n(s,r){let o=-Math.tan(r),a=.0033+.052*s;for(let c=0;c<e.count;c++){let l=t.getX(c),h=t.getZ(c),u=t.getY(c)+.5,f=a;for(let g=0;g<4;g++)f=ji.clamp(a+l*o*(Sp(f)-65e-5),.0033,.064);f=Ei(.0033,f,u);let d=Sp(f)-65e-5;e.setXYZ(c,l*d,f,h*d)}return e.needsUpdate=!0,i.computeVertexNormals(),a}return{geo:i,set:n}}function E5(i,e,t=Math.random){let n=t(),s=i%3,r=(e?-.16:-.333)+s*(e?.045:.078)+(t()-.5)*.012,o=(e?.19:.233)+n*(e?.049:.042),a=(e?.71:.89)+t()*.26,c=pn(t()-.5,t()-.5,t()-.5).normalize(),l=(8+t()*6)*(t()<.5?1:-1),h=new lt().setFromEuler(new Xt(e?un/2:t()<.47?un:0,t()*6.28,0,"YXZ")),u=(e?.21:.26)+.075*t();return(f,d)=>{if(d<=0)return;let g=f.position,x=f.quaternion,m=b=>Math.max(...f.children.filter(I=>I.visible).map(I=>Ti(I.geometry,b,-I.position.y))),p=(a+oa(a*a+2*rn*(g.y-m(h))))/rn,v=rn*p-a,y=Math.max(0,d-p),_=v*u,C=y;C>2*_/rn&&(C-=2*_/rn,_*=u);let A=Math.max(0,C*(_-.5*rn*C)),S=.07,w=(Math.min(d,p)+S*(1-Math.exp(-y/S)))/(p+S);g.x=Ei(g.x,r,w),g.z=Ei(g.z,o,w),x.premultiply(new lt().setFromAxisAngle(c,l*(Math.min(d,p)+.08*(1-Math.exp(-y/.08))))),x.slerp(h,Ge(d,p-.068,p+.168)),y>0&&x.multiply(new lt().setFromAxisAngle(c,.21*Jt(y*36)*Math.exp(-12*y)));let M=m(x);g.y=d<p?Math.max(M,g.y+d*(a-.5*rn*d)):M+A}}function Tp(i,e){let{group:t,add:n,mat:s,box:r,rod:o,tor:a,shadow:c,wood:l,steel:h,coir:u,setup:f}=e,d=f("bench",.72,.29,.14);function g(Q,oe,Te){let we=i.props[Q];we.traverse(De=>{De.isMesh&&Te(De)}),oe.add(we)}let x=i.foldingTable,m=t(i.roots.unfold.root,0,Xn,0),p=new bt({color:12576226,metalness:.45,roughness:.07,transparent:!0,opacity:.7,depthWrite:!1}),v=new bt({color:10931921,metalness:.62,roughness:.075,transparent:!0,opacity:.39,depthWrite:!0});v.onBeforeCompile=Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
   float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
   float strip=exp(-pow(abs(normal.x-.55)*21.,2.))+.68*exp(-pow(abs(normal.x+.66)*18.,2.));
   outgoingLight+=vec3(1.,.96,.8)*(strip*.96+rim*rim*.83);
   diffuseColor.a=clamp(.19+rim*.9+.39*strip,0.,1.);
   #include <opaque_fragment>`)};let y=1.39,_=1.39,C=.267,A=.055,S=.1675*_,w=t(d,C,0,A),M=t(w),b=t(d);M.scale.set(y,_,y),g("ball_jar",M,Q=>{if(/knurl|lid/.test(Q.name)){let oe=Q.clone();oe.material=h,oe.position.y-=.1546,b.add(oe),Q.visible=!1}else Q.name==="coco_water"?Q.visible=!1:(Q.material=v,Q.renderOrder=4)}),b.scale.set(y,1,y);let I=document.createElement("canvas");I.width=768,I.height=512;let U=I.getContext("2d");U.textAlign="center";for(let Q=0;Q<2;Q++)U.fillStyle=Q?"#ffffebed":"#102616ed",U.font="italic 285px serif",U.fillText("Ball",380,305-8*Q),U.font="500 36px sans-serif",U.fillText("W I D E   M O U T H",380,414-6*Q);let B=new An(I);B.colorSpace=Mt;let k=n(w,new qt(.06615,.06615,.094,48,1,!0,-.97,1.94),new Nt({map:B,transparent:!0,depthWrite:!1}),0,.11,0);k.renderOrder=5,k.material.polygonOffset=!0,k.material.polygonOffsetFactor=-1,k.material.polygonOffsetUnits=-3;let $=oa(.001892705892/(.18*32*Jt(un/32))),W=n(w,new qt($,$,1,64),new bt({color:14411977,transparent:!0,opacity:.66,metalness:.15,roughness:.18,depthWrite:!1})),G=a(w,$,.00135,p);G.rotation.x=un/2;let H=new Tn(new Hn(86e-5,7,5),p,62);w.add(H),H.frustumCulled=!1,H.renderOrder=3;let de=new Tn(new Hn(.0011,12,9),v,310),z=new wt;for(let Q=0;Q<310;Q++){let oe=Q*2.399+.39*Jt(7.113*Q);z.position.set(.06583*es(oe),.033+.134*(Q*.3271%1),.06583*Jt(oe)),z.scale.setScalar(.28+1.26*Jt(Q*2.17)**8),z.updateMatrix(),de.setMatrixAt(Q,z.matrix)}de.renderOrder=6,w.add(de);let L=(Q,oe,Te)=>{let we=c(d,Te,4e-4);return we.position.set(Q,4e-4,oe),we},ee=L(C+.012,A,.136),ne=t(d);for(let Q=0;Q<2;Q++)a(ne,.066,.002,h,0,Q*.003+.002,0).rotation.x=un/2;for(let Q of[-1,1])o(ne,[.064,.003,.009*Q],[.201,.017,.009*Q],.0021,h);n(ne,new _s(.009,.0021,8,24,un),h,.201,.017,0).rotation.set(un/2,0,-un/2),o(ne,[-.077,.002,0],[-.063,.002,0],.002,h);let O=[];for(let Q=-26;Q<=26;Q++){let oe=Q*.00243,Te=oa(.064**2-oe*oe);for(let we=0;we<26;we++)for(let De=0;De<2;De++)for(let F=we;F<=we+1;F++){let ye=Te*(F/13-1),te=.003-.026*(1-(oe*oe+ye*ye)/.064**2);O.push(De?oe:ye,te,De?ye:oe)}}let q=new xt;q.setAttribute("position",new je(O,3)),ne.add(new $r(q,new Zs({color:10920083,transparent:!0,opacity:.74})));let V=t(d),J=t(d,-.012,0,.191);g("pitcher",V,Q=>Q.material=h),g("tasting_cup",J,Q=>Q.material=h),i.props.tasting_cup.scale.set(U0,1,U0);let pe=A5(),be=n(J,pe.geo,p);be.frustumCulled=!1;let ve=n(V,new qt(.038,.038,1,44),p),ke=Array.from({length:ve.geometry.attributes.position.count},(Q,oe)=>ve.geometry.attributes.position.getY(oe)>0);ve.frustumCulled=!1;let ie=L(.099,A,.104),ue=L(-.012,.191,.047),P=t(d);g("furador_de_coco",P,Q=>Q.material=h);let Ue=s(14138505,0,.59),D=L(.104,.225,.102);D.rotation.order="YXZ",D.rotation.y=-.48,D.scale.y=.16;let X=[0,1,2].map(()=>{let Q=i.makeFruit(d,!1),oe=t(d);for(let we of["rosette","underside"])n(oe,i.art[we],we==="rosette"?i.bracts:u);let Te=t(d);return n(Te,new qt(.0093,.0074,.046,24),Ue,0,.023,0),{g:Q,cap:oe,plug:Te,capShade:L(0,0,.047),plugShade:L(0,0,.034),shadow:L(0,0,.119)}}),j=kt(3154);for(let Q of[!0,!1]){let oe=[0,1,2];for(let Te of X){let we=oe.splice(Math.floor(j()*oe.length),1)[0];Te[Q?"flick":"pop"]=E5(we,Q,j)}}let xe=pn(.079,0,.057),ge=new lt;function R(Q,oe,Te){let we=i.tracks[oe],De=ji.clamp(Te-44,0,we.length-1),F=Math.floor(De),ye=we[F],te=we[F+1]||ye;Q.position.set(...ye.slice(0,3)).lerp(pn(...te.slice(0,3)),De-F).add(xe),Q.quaternion.fromArray(ye,3).slerp(ge.fromArray(te,3),De-F)}function T(Q){return Q<.85?44:Q<4.85?44+116*(Q-.85)/4:Q<7.34?160+54*(Q-4.85)/2.49:Math.min(236,214+(Q-7.34)*27)}let K=J.position.clone();function ae(){let Te=new xt,we=new Ut(new Float32Array(385*3),3);we.setUsage(tr),Te.setAttribute("position",we);let De=[];for(let te=0;te<34;te++)for(let fe=0;fe<11;fe++){let Ce=te*11+fe,Re=te*11+(fe+1)%11;De.push(Ce,Re,Ce+11,Re,Re+11,Ce+11)}Te.setIndex(De);let F=n(d,Te,me);F.renderOrder=2,F.frustumCulled=!1;let ye=n(d,new Hn(1,12,9),me);return ye.renderOrder=2,(te,fe,Ce,Re,Ke,_t)=>{if(F.visible=ye.visible=!1,Ke<Ce||Ke>=Re)return;let gt=.19,rt=te.y-fe.y,pt=(oa(gt*gt+2*rn*Math.max(1e-4,rt))-gt)/rn,Ot=(fe.x-te.x)/pt,fn=(fe.z-te.z)/pt,Qt=Math.hypot(Ot,fn,gt),Gt=Math.min(Ke-Ce,pt),gn=Math.max(0,Ke-Re+pt),ci=Lt=>pn(te.x+Ot*Lt,te.y-gt*Lt-.5*rn*Lt*Lt,te.z+fn*Lt),Un=pn(-fn,0,Ot);if(Un.lengthSq()<1e-8&&Un.set(1,0,0),Un.normalize(),F.visible=Gt>gn+1e-4,!!F.visible){for(let Lt=0;Lt<=34;Lt++){let Fn=Ei(gn,Gt,Lt/34),Rn=ci(Fn),Li=Math.hypot(Ot,fn,gt+rn*Fn),Zt=pn(Ot,-gt-rn*Fn,fn).normalize().cross(Un),li=Ke-Fn,yi=(.16+.84*Ge(li,Ce,Ce+.122))*(1-.92*Ge(li,Re-pt-.24,Re-pt)),hr=_t*oa(Qt/Li)*yi*(1+.043*Jt(93*Fn-22*Ke)+.018*Jt(177*Fn-32*Ke));for(let E=0;E<11;E++){let Y=2*un*E/11,re=hr*es(Y),se=hr*Jt(Y);we.setXYZ(Lt*11+E,Rn.x+Un.x*re+Zt.x*se,Rn.y+Zt.y*se,Rn.z+Un.z*re+Zt.z*se)}}if(we.needsUpdate=!0,Te.computeVertexNormals(),gn>0){ye.visible=!0,ye.position.copy(ci(gn));let Lt=.00112*Jt(un*gn/pt)**.39;ye.scale.set(Lt,Lt*1.6,Lt)}}}}let me=s(11790824,.29,.073);me.transparent=!0,me.opacity=.82,me.depthWrite=!1,me.side=St,me.onBeforeCompile=Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
    float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.6);
    float glint=exp(-pow(abs(normal.x+.34)*7.5,2.))+.58*exp(-pow(abs(normal.x-.74)*10.,2.));
    outgoingLight=outgoingLight*.38+vec3(.85,.94,1.)*(.57*edge+.8*glint);
    diffuseColor.a=.48+.35*edge+.14*glint;
    #include <opaque_fragment>`)};let le=ae(),Be=ae(),Me=[0,1].map(()=>{let Q=a(w,1,.011,p);return Q.rotation.x=un/2,Q.renderOrder=3,Q}),Le=new Tn(new Hn(.00115,7,6),p,12);Le.frustumCulled=!1,Le.renderOrder=3,w.add(Le);function et(Q,oe,Te,we,De,F){let ye=we*Math.max(1,.54/i.cam.aspect);i.cam.position.set(Q+.011*Jt(F*.61),oe+ye*Jt(De)+.004*es(F*.95),Te+ye*es(De)),i.cam.lookAt(Q,oe,Te),i.distance=ye,i.aperture=.014}let Se=[];P.traverse(Q=>{Q.isMesh&&Se.push(Q)});function Oe(Q){R(P,"opener",Q);let oe=1-Ge(Q,46,53)+Ge(Q,121,135);if(P.position.x+=.071*oe,P.position.z+=.018*oe,oe>.97){let Te=0;for(let we of Se){let De=P.quaternion.clone().multiply(we.quaternion);Te=Math.max(Te,Ti(we.geometry,De)-we.position.clone().applyQuaternion(P.quaternion).y)}P.position.y=Te+Math.max(0,P.position.y-.0056)}D.material.opacity=1-Ge(P.position.y,0,.054)}i.stageService=(Q,oe=0,Te=0)=>{m.position.y=Xn+oe;let we=[[w,ee,C,A,6.65,.324,.083,.119],[V,ie,.087,A,7.19,.034,.07,.078],[J,ue,-.012,.191,7.73,-.306,.017,-.083],[P,D,.068,.207,8.27,-.328,.038,.051]];for(let[De,F,ye,te,fe,Ce,Re,Ke]of we){let _t=Q-fe,gt=Ge(_t,.33,.93),rt=Ge(_t,0,.485),pt=Ge(_t,.86,1.16),Ot=1-pt;if(De.parent!==m&&m.add(De,F),De.visible=Q>=0,F.visible=Ot<1,De===P)Oe(44);else if(De.position.set(ye,0,te),De.rotation.set(0,De===V?un:0,0),De===V&&(ve.visible=!1),De===J&&(be.visible=!1),De===w){W.visible=G.visible=H.visible=Le.visible=!1;for(let gn of Me)gn.visible=!1}let fn=i.gear.gear.position,Qt=De.position;Qt.x+=(fn.x+Ce-Qt.x)*(1-gt),Qt.z+=(fn.z+Ke-Qt.z)*(1-gt)+.085*Jt(un*gt);let Gt=fn.y+Re-Xn;Qt.y=Gt+(.31-Gt)*rt+(Qt.y-.31)*pt+Te,(De===w||De===V)&&De.rotateX(-un/2*(1-Ge(_t,.18,.49))),F.material.opacity=(1-Ge(Ot,0,.29))*(1-.95*Ge(Te,0,.124))}};let Ze=Mp(i,d,e,w,b,C,A);i.serviceProps={jar:w,pitcher:V,cup:J,lid:b,sieve:ne,nuts:X,tool:P,top:x,landing:Ze.landing},i.bench=(Q,oe=0)=>{if(x.parent!==d&&(d.add(x),x.position.set(0,-.0185,0),x.visible=!0,i.openTable()),m.children.length>0){d.add(...m.children.slice());for(let Ae of[w,V,J,P,ee,ie,ue,D])Ae.visible=!0;w.position.set(C,0,A),J.position.set(-.012,0,.191),ee.material.opacity=ue.material.opacity=1}let{n:Te,a:we,b:De,u:F,e:ye,jarFill:te,inCup:fe,inPitcher:Ce}=B0(Q);w.position.set(C,0,A),ee.material.opacity=1;let Re=Q+oe,Ke=-.133,_t,gt=T(we);Oe(gt);for(let[Ae,$e]of X.entries()){let{g:Xe,cap:st,plug:Wt,capShade:yt,plugShade:Ye,shadow:On}=$e,ht=i.rideCargo?.find(Bt=>Bt.id===L0[Ae])?.member??i.tree.members[Ae];if($e.identity!==ht.n){$e.identity=ht.n,$e.stem&&$e.stem.removeFromParent(),$e.stem=n(st,ht.stub.geometry,ht.stub.material,0,.004,0),$e.stem.visible=!ao(ht.n),st.children[0].material=ht.calyx.material,st.children[0].rotation.y=ht.calyx.rotation.y;let Bt=Xe.children[0];if(!Bt.userData.unique){let In=Bt.material;Bt.material=In.clone(),Bt.material.onBeforeCompile=In.onBeforeCompile,Bt.userData.unique=!0}let Cn=ht.surface.material.uniforms.tone.value;Bt.material.color.setRGB(.8+.72*Cn.r,.81+.61*Cn.g,.74+7.1*Cn.b)}let dn=Q-Ae*O0,xn=T(dn),en=dn<8.91?Ge(dn,0,.85):0,os=dn>=8.91,Ct=dn-8.91;if(C0(Xe,Ae,os?Ct:2,i.art.fruit,os),en>0){let Bt=Xe.position.clone(),Cn=Xe.quaternion.clone();if(R(Xe,"fruit",xn),Xe.position.lerp(Bt,1-en),Xe.quaternion.slerp(Cn,1-en),Xe.position.y+=.133*w5(en),Xe.position.y<.042){let In=Ti(i.art.fruit,Xe.quaternion);en===1&&xn<142?Xe.position.y=In:Xe.position.y=Math.max(In,Xe.position.y)}}Te===Ae&&(_t=Xe.localToWorld(pn(0,.133,0)));let Bn=pn(0,.048,0).applyQuaternion(Xe.quaternion).add(Xe.position);On.position.set(Bn.x+.004,42e-5,Bn.z+.002),Xe.visible=!0,On.visible=!0,On.material.opacity=1-Ge(Xe.position.y,.031,.136);let hi=xn>=102;Xe.userData.closed.visible=!hi,Xe.userData.bore.visible=Xe.userData.split.visible=hi,xn<=54?(st.position.copy(Xe.localToWorld(pn(0,.133,0))),st.quaternion.copy(Xe.quaternion)):(R(st,"cap",Math.min(59,xn)),st.position.y+=.008*Ge(xn,54,58),$e.pop(st,(xn-59)/30)),yt.position.set(st.position.x,5e-4,st.position.z),yt.material.opacity=1-Ge(st.position.y,.018,.089),Wt.visible=hi,Ye.visible=hi,hi&&(R(Wt,"plug",Math.min(117,xn)),$e.flick(Wt,(xn-117)/30),Ye.position.set(Wt.position.x+.008,4e-4,Wt.position.z-.016),Ye.material.opacity=1-Ge(Wt.position.y,.009,.056))}let rt=bp(we-aa,Te);J.position.set(K.x+rt.x,K.y+rt.y,K.z+rt.z),J.rotation.set(0,rt.twist,rt.roll,"YXZ"),ue.material.opacity=1-Ge(rt.y,0,.046),W.visible=G.visible=H.visible=te>0;let pt=.18*te,Ot=te>.01?.006*Ce*Jt(5.4*Q)*Jt(un*te):0;W.rotation.z=Ot,G.rotation.y=Ot,W.renderOrder=1,W.scale.y=pt,W.position.y=.011+pt*.5,G.position.y=.011+pt;for(let Ae=0;Ae<62;Ae++){let $e=(Ae*.489+Re*(.29+.12*es(Ae)))%1;z.position.set(.041*Jt(Ae*8)+.003*es(Re*3+Ae),.011+$e*pt,.035*es(17*Ae)),z.scale.setScalar((.45+.9*Jt(Ae)**2)*Jt(un*$e)),z.updateMatrix(),H.setMatrixAt(Ae,z.matrix)}H.instanceMatrix.needsUpdate=!0;let fn=Ge(F,2.03,2.29)-Ge(F,4.41,4.92);if(Me.forEach((Ae,$e)=>{let Xe=(F*2.65+$e*.5)%1;Ae.visible=fn>0,Ae.position.y=.0117+pt,Ae.scale.setScalar(.006+.036*Xe)}),Le.visible=fn>0,Le.visible){for(let Ae=0;Ae<12;Ae++){let $e=.41+.28*Jt(Ae*39)**2,Xe=(Q+Ae*.317)%($e*.42),st=Math.max(0,$e*Xe-4.905*Xe*Xe);z.position.set(Xe*.11*Jt(Ae*26),.011+pt+st,Xe*.11*es(Ae*26)),z.scale.set(1,1+$e*1.6,1).multiplyScalar(st>0?fn:0),z.updateMatrix(),Le.setMatrixAt(Ae,z.matrix)}Le.instanceMatrix.needsUpdate=!0}let Qt=Ge(Q,F0,F0+1.11)-Ge(ye,-.9,-.02);ne.visible=Qt>0,ne.position.set(C+.34*(1-Qt),S+.086*(1-Ge(Qt,.65,1)),A),ne.rotation.y=-.31*Qt;let Gt=.83*Ge(ye,.83,1.58)+.17*Ge(ye,1.55,1.88);b.position.set(C+.29*(1-Ge(ye,0,.69)),S-.0129+.012*(1-Gt)+.083*(1-Ge(ye,.5,.83)),A),b.rotation.y=-3*un*Gt,b.visible=ye>=0,w.rotation.y=-.015*Ge(ye,1.79,1.89)*(1-Ge(ye,1.89,2.1));let gn=F<0,{tilt:ci,height:Un,yaw:Lt,angle:Fn}=T5(De,F);V.rotation.set(0,Lt,-Fn,"YXZ");let Rn=pn(.061,.1445,0).applyQuaternion(V.quaternion),Li=gn?pn(.015,.157,.191):pn(C-.038,S+.12,A);V.position.set(.087,Un,A).lerp(Li.sub(Rn),ci),ie.material.opacity=1-Ge(V.position.y,0,.085),ve.scale.y=Math.max(.001,.11*Ce),ve.position.y=.005+ve.scale.y*.5,ve.visible=Ce>.001;let Zt=ve.geometry.attributes.position,li=-Math.tan(V.rotation.z),yi=Math.min(.134-.037*li,ve.scale.y);for(let Ae=0;Ae<Zt.count;Ae++){let $e=Zt.getX(Ae),Xe=Zt.getZ(Ae),st=Math.max(0,yi+$e*li+ci*.0018*Jt(11*Q+Xe*48));Zt.setY(Ae,ke[Ae]?st/ve.scale.y-.5:-.5)}Zt.needsUpdate=!0,ve.geometry.computeVertexNormals();let hr=fe>.001?pe.set(fe,J.rotation.z):.0033;be.visible=fe>.001,De<0?le(_t,pn(.087,ve.scale.y+.005,A),4.85,7.34,we,.00368):gn?le(V.position.clone().add(Rn),pn(-.012,hr,.191),.86,2.09,De,.003):le(V.position.clone().add(Rn),pn(C,S+.002,A),1.78,4.34,F,.0032),Be(pn(C,S-.021,A),pn(C,.011+pt,A),1.9,4.42,F,.0027);let E=Ge(we,0,1.22)-Ge(we,3.72,4.87),Y=Ge(we,8.05,8.97)-Ge(we,10.19,10.92),re=1-Ge(we,0,1.21)+Ge(we,7.51,8.98),se=Ge(gt,89,111)-Ge(gt,118,135),Z=[Ei(.008,Ke,E)-.205*Y,Ei(.176,.14,E)+.032*se-.102*Y,.055+.043*E-.089*Y,1.13-.62*E+.5*re+.19*(1-Ge(we,0,1.21))-.31*Y,.21+.35*E-.16*se+.63*Y],Ee=Ge(De,2.1,2.95),ze=[-.01-.002*Ee,.103-.046*Ee,.151+.04*Ee,.74-.26*Ee,.56-.44*Ee],We=Ge(F,4.4,6.04),qe=[C-.049*(1-We),.207-.044*We-.077*Ge(ye,0,2),A,1.25-.32*We-.154*Ge(ye,0,2),.16+.028*es(Re*.66)],nt=[.008,.176,.055,1.82,.21],ot=Z.map((Ae,$e)=>{let Xe=Ei(Ae,ze[$e],Ge(De,-.1,.57)),st=Ei(Xe,qe[$e],Ge(F,-.37,.64));return Te===2?st:Ei(st,nt[$e],Ge(F,5.06,6.04))});et(...ot,Re),ye>=2.1-1e-6?Ze(i.ending||0,Re,ee,S):Ze.reset()}}var Ap={destination:["M3 11l9-8 9 8v10h-7v-7h-4v7H3z","M2 10v4M5 6v12M8 8v8M16 8v8M19 6v12M22 10v4M8 12h8","M12 20Q2 19 2 9Q12 9 12 20Q22 19 22 9Q12 9 12 20ZM8 10L12 3L16 10"],less:["M4 12h16"],more:["M4 12h16M12 4v16"],method:["M12 22C3 20 5 7 8 7Q10 7 12 8Q16 6 18 8Q14 12 19 16Q17 21 15 21ZM12 6Q12 2 16 2Q16 5 12 6Z","M3 5H21V19H3ZM3 10H21M6 15H9"],plan:["M3 19h18M5 15l-1-9 5 5 3-8 3 8 5-5-1 9z","M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2"],time:["M2 17h20M5 20h14M6 14a6 6 0 0112 0M2 11h1M5 5l2 2M12 2v3M19 5l-2 2M21 11h1","M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1","M21 14A9 9 0 1110 3a8 8 0 0011 11Z"],yes:["M4 12h16M12 4v16"],no:["M12 21C3 20 4 13 7 9l5-6 5 6c4 5 3 11-5 12ZM9 16q1 2 3 2"]};function Ep(i,e,t){let[n,s]=i.split(" \xB7 ");return e==="zone"?`<span class="legend">${n}</span><i class="glint"></i>`:`<span class="fob"><svg viewBox="0 0 24 24"><path d="${Ap[e][t]||Ap[e][0]}"/></svg></span><span class="legend">${n}${s?"<b>"+s+"</b>":""}</span><i class="glint"></i>`}function Rp(i,e){let t=0,n=0,s=0,r=0,o=[],a=0,c=0,l=matchMedia("(prefers-reduced-motion: reduce)"),h=l.matches;l.addEventListener("change",()=>{h=l.matches,t=n=s=r=0,u()});function u(){o=[...i.querySelectorAll("button.tag")].map((g,x)=>({b:g,j:x,side:Math.sign(parseFloat(g.style.left)-50),depth:1+.19*(x%3)})),!c&&o.length&&(c=1,requestAnimationFrame(f))}function f(g){if(!o.length||!e.isConnected){c=0;return}if(g-a<30&&!h){requestAnimationFrame(f);return}a=g;let x=e.clientWidth,m=h?.35:g*.001;s+=(t-s)*.12,r+=(n-r)*.12;for(let{b:p,j:v,side:y,depth:_}of o){let C=p.matches(":hover,:focus-visible"),A=p.matches(":active"),S=Math.cos(m*1.18+2*v),w=Math.sin(m*1.25+v*2),M=(S*.003+s*.005)*x*_,b=(w*.009+r*.003)*x*_,I=C?0:-y*14+s*7+S*2,U=C?0:6-r*6+w*3,B=A?-9:C?22:4+7*_;p.style.transform=`translate(-50%,-50%) perspective(${x*1.7}px) translate3d(${M}px,${b}px,${B}px) rotateY(${I}deg) rotateX(${U}deg) rotateZ(${-y*2+S*.65}deg)`,p.style.setProperty("--spark",47+37*S+s*13+"%")}h?c=0:requestAnimationFrame(f)}new MutationObserver(u).observe(i,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-pressed"]}),new ResizeObserver(u).observe(e),document.fonts.ready.then(u);function d(g){let x=e.getBoundingClientRect();t=((g.clientX-x.left)/x.width-.5)*2,n=((g.clientY-x.top)/x.height-.5)*2}e.addEventListener("pointermove",d),e.addEventListener("pointerdown",d),e.addEventListener("pointerleave",()=>t=n=0)}function Cp(i,e,t){for(let n of[e,t])n.wrapS=n.wrapT=Wi,n.anisotropy=8;e.colorSpace=Mt,i.map=e,i.normalMap=i.roughnessMap=t,i.normalScale.set(.64,.64),i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_maps>",at.normal_fragment_maps.replace("mapN.xy *=","mapN.z=sqrt(max(.0001,1.-dot(mapN.xy,mapN.xy)));mapN.xy *=")).replace("#include <roughnessmap_fragment>","float roughnessFactor=roughness*(.68+.84*texture2D(roughnessMap,vRoughnessMapUv).b);")}}function Ip(i,e,t){let{position:n,uv:s}=i.geometry.attributes;for(let r=0;r<n.count;r++)s.setXY(r,.5+(n.getX(r)+.102*(e-3.5)+.3*n.getY(r))/.89,.5+(n.getZ(r)+.158*t+.5*n.getY(r))/.89)}function R5(i,e,t,n){i.customProgramCacheKey=()=>e,i.onBeforeCompile=s=>{let r=`varying vec3 surfaceP;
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
#include <opaque_fragment>`)}}function Pp(i){R5(i,`
  float band=mm.y+.031*sin(mm.x*.86)+.02*cos(mm.z*.53);
  float aa=1.-smoothstep(.15,.85,fwidth(band));
  float lines=aa*(pores(vec3(band*4.2,mm.xz*.024))-.5)+.39*(pores(vec3(band*.94,mm.xz*.012))-.5);
  diffuseColor.rgb*=.96+.24*lines;`,"roughnessFactor=.208+.128*lines;",`
   float softbox=exp(-pow(abs(normal.x-.32)*8.,2.))+.7*exp(-pow(abs(normal.x+.71)*13.,2.));
   outgoingLight+=vec3(.81,.89,.93)*softbox*(.21+lines*.05);
  `)}async function Lp(){let i=new URL("assets/rapier.mjs",document.baseURI),{default:e}=await import(i.href);return await e.init(),e}var Vh=_e(0,1,0);function C5(i,e=_e(1,1,1),t=_e()){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let r=0;r<n.count;r++)s[3*r]=n.getX(r)*e.x+t.x,s[3*r+1]=n.getY(r)*e.y+t.y,s[3*r+2]=n.getZ(r)*e.z+t.z;return s}function Dp(i,e){let t=new i.World({x:0,y:-9.81,z:0}),n=i.ColliderDesc,s=i.RigidBodyDesc;t.lengthUnit=.13,t.timestep=1/120,t.numSolverIterations=7,t.maxCcdSubsteps=5;let{tray:r,trough:o,nuts:a}=e.carrier,{curve:c,groups:l,members:h}=e.tree,u=e.serviceProps,f=[],d={},g=(z,L,ee)=>n.convexHull(C5(z,L,ee));function x(z,L,ee,ne=.54,O=.08){return d[z]=(d[z]||0)+1,t.createCollider(ee.setFriction(ne).setRestitution(O),L)}function m(z,L,ee=null){let ne=t.createRigidBody(s.kinematicPositionBased().setCcdEnabled(!0));ne.setEnabled(!1);let O={body:ne,node:z,mode:L,locate:ee,p:_e(),q:new lt,active:!1};return f.push(O),ne}function p(z,L,ee,ne,O){let q=ne.clone().sub(ee);if(q.length()<1e-4)return;let V=ee.clone().lerp(ne,.5);x(z,L,n.capsule(q.length()*.5,O).setTranslation(...V.toArray()).setRotation(new lt().setFromUnitVectors(Vh,q.normalize())))}let v=m(e.roots.orchard.root,"orchard");for(let z=0;z<16;z++){let L=c.getPointAt(z/16),ee=c.getPointAt((z+1)/16);p("trunk",v,L,ee,.089),z>10&&p("sheath",v,L,ee,.104)}for(let{branch:z,segments:L,spikes:ee,path:ne}of l){let O=m(z,"orchard");for(let q=0;q<60;q+=4)p("rachis",q<12?v:O,ne[q],ne[q+4],.024*(1-(q+2)/60)+.001);for(let q of ee)for(let V=1;V<q.length;V+=5)p("spike",O,q[V-1],q[Math.min(V+4,q.length-1)],V===1?.0038:.0019);for(let q of L)for(let V=1;V<q.length;V+=2)p("branch",O,q[V-1],q[Math.min(V+1,q.length-1)],.007)}for(let z of h){let L=m(z.pivot,"orchard"),ee=_e(1,1,1).multiplyScalar(z.size);x("husk",L,g(z.surface.geometry,ee)),x("calyx",L,g(z.calyx.geometry,z.calyx.scale.clone().multiplyScalar(z.size),z.calyx.position.clone().multiplyScalar(z.size))),p("pedicel",L,_e(0,.067*z.size,0),z.local.clone().multiplyScalar(z.size),.003),x("pedicel",m(z.tie,"orchard"),n.cylinder(z.length*.5,.0035))}let y=m(e.pruner,"orchard");for(let z of e.pruner.children)z.isMesh&&z.geometry.type!=="BufferGeometry"&&x("pruner",y,g(z.geometry.clone().applyQuaternion(z.quaternion),z.scale,z.position));for(let z of o.children.filter(L=>L.isMesh&&L.geometry.isBufferGeometry&&L.geometry.type==="BoxGeometry"))x("basin",m(z,"orchard"),g(z.geometry),.6,.1);x("cushion",m(r,"orchard"),n.cuboid(.16,.04,.185).setTranslation(0,-.022,0),.71,.05);let _=m(u.top,"bench unfold");x("table",_,n.cuboid(.407,.0185,.314),.56,.1);for(let[z,L,ee]of[["jar","ball_jar",u.jar],["pitcher","pitcher",u.pitcher],["cup","tasting_cup",u.cup],["opener","furador_de_coco",u.tool]]){let ne=m(ee,"bench unfold");e.props[L].traverse(O=>{if(!O.isMesh||z==="jar"&&O.name!=="jar_glass")return;let q=z==="jar"?_e(1.39,1.39,1.39):e.props[L].scale;x(z,ne,g(O.geometry.clone().applyQuaternion(O.quaternion),q,O.position),.46,.065)})}let C=m(u.lid,"bench");x("lid",C,n.cylinder(.00145,.0564).setTranslation(0,.01435,0));for(let z=0;z<32;z++){let L=z*Math.PI/16;x("lid",C,n.cuboid(.0057,.00645,94e-5).setRotation(new lt().setFromAxisAngle(Vh,L)).setTranslation(.05924*ce(L),.00645,.05924*Math.cos(L)))}x("sieve",m(u.sieve,"bench"),n.cylinder(.002,.068).setTranslation(0,.002,0));for(let{g:z,cap:L,plug:ee}of u.nuts)x("husk",m(z,"bench"),g(e.art.fruit)),x("calyx",m(L,"bench"),g(e.art.rosette)),x("plug",m(ee,"bench"),n.cylinder(.023,.0094).setTranslation(0,.023,0));let A=m(u.landing,"bench");x("destination",A,n.cuboid(.73,.014,.35).setTranslation(0,-.014,-.14));for(let z of a){let L=m(z,"drive arrival unfold");x("husk",L,g(e.art.fruit,void 0,_e(0,-.066,0))),x("calyx",L,g(e.art.rosette,void 0,_e(0,.067,0)))}let S=z=>f.find(L=>L.node===z).body.collider(0).shape,w=[u.cup,u.pitcher,u.jar].map(z=>({node:z,shell:S(z)})),M=S(u.tool),b=_e(),I=null;function U(z){let L=u.tool;for(let{node:ee,shell:ne}of w){if(ee.position.distanceTo(L.position)>.35)continue;if(!z&&I&&L.position.distanceToSquared(I)<.04){let q=L.position.clone().sub(I);if(q.lengthSq()>1e-8){let V=M.castShape(I,L.quaternion,q,ne,ee.position,ee.quaternion,b,3e-4,1,!1);V&&V.time_of_impact>0&&L.position.copy(I).addScaledVector(q,V.time_of_impact)}}let O=M.contactShape(L.position,L.quaternion,ne,ee.position,ee.quaternion,3e-4);O&&O.distance<0&&L.position.addScaledVector(O.normal1,O.distance-3e-4)}I=L.position.clone()}let B=u.nuts.map(({g:z,cap:L})=>({g:z,cap:L,hull:S(z),petal:S(L)}));function k(){for(let{g:z,cap:L,hull:ee,petal:ne}of B){if(z.position.distanceTo(L.position)>.176)continue;let O=Vh.clone().applyQuaternion(z.quaternion);if(!(O.dot(L.position.clone().sub(z.position))<.099))for(let q=0;q<4;q++){let V=ee.contactShape(z.position,z.quaternion,ne,L.position,L.quaternion,12e-5);if(!V||V.distance>=8e-5)break;L.position.addScaledVector(O,(12e-5-V.distance)/Math.max(.4,O.dot(V.normal1)))}}}let $=t.timestep,W=0,G="",H=0;function de(z,L,ee){let ne=z!==G||L<H||Math.abs(L-H)>.45;z==="bench"&&(k(),U(ne)),G=z,H=L;let q=z==="arrival"||z==="drive"||z==="unfold"||z==="orchard"&&L>8.6;if(!q&&z!=="orchard"&&z!=="bench")return;for(let J of f){let{node:pe,body:be,p:ve,q:ke,locate:ie}=J,ue=J.mode.includes(z)&&(pe.visible||ie&&z==="orchard")&&(!ie||q);ue!==J.active&&be.setEnabled(ue),ue&&(pe.getWorldPosition(ve),pe.getWorldQuaternion(ke),ie&&ie(ve,ke),(ne||!J.active)&&(be.setTranslation(ve,!0),be.setRotation(ke,!0))),J.active=ue}W+=Math.min(.083,Math.max(0,ee));let V=Math.max(ne?1:0,Math.floor(W/$));W=Math.max(0,W-V*$);for(let J=0;J<V;J++){for(let{body:pe,p:be,q:ve,active:ke}of f)if(ke){let ie=1/(V-J),ue=pe.translation(),P=pe.rotation();pe.setNextKinematicTranslation(_e(ue.x,ue.y,ue.z).lerp(be,ie)),pe.setNextKinematicRotation(new lt(P.x,P.y,P.z,P.w).slerp(ve,ie))}t.step()}}return{step:de,counts:d,world:t,paths:f}}function Np(i,{box:e,mat:t}){let n=t(13086075,0,.93);n.onBeforeCompile=v=>{v.vertexShader=`varying vec3 flax;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
flax=position;`),v.fragmentShader=`varying vec3 flax;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec2 thread=flax.xz*5350.;
    vec2 weave=sin(thread+.25*sin(thread.yx));
    diffuseColor.rgb*=.98+.05*weave.x+.052*weave.y+.03*sin(490.*flax.z);
  `)},e(i,.339,.049,.374,.011,n,0,Sh+.0245,0);let s=45,r=new Ft(.341,.375,s,s);r.rotateX(-Pe/2);let o=r.attributes.position,a=[],c=[];for(let v=0;v<o.count;v++){let y=o.getX(v),_=o.getZ(v),C=Math.max(Math.abs(y/.1705),Math.abs(_/.1875));a.push(rr-.038*C**12-.002*ce(137*y+17*_)*He(102*_)*C**2)}let l=ut(i,r,n);l.receiveShadow=!0;let h=[];for(let v=0;v<64;v++){let y=v*Pe/32,_=C=>Math.sign(C)*Math.abs(C)**.22;h.push(_e(.169*_(He(y)),rr-.028,.186*_(ce(y))))}let u=new Si(h,!0);ut(i,new jr(u,112,.0031,6,!0),t(12095316));let f=Array(9).fill(0),d=!0,g=Th,x=null,m=new Ut(new Float32Array(o.count*3).fill(1),3);n.vertexColors=!0,r.setAttribute("color",m);let p=i.children.find(v=>v.material===n&&v!==l);return p.material=t(13086075,0,.93),{configure(v){g=v},resize(v){if(x===v)return;x=v;let y=x?1.28:1,_=x?1.55:1;c.length=0;for(let C=0;C<o.count;C++){let A=o.getX(C)*y,S=o.getZ(C)*_;c.push(g.slice(0,x?9:3).map(([w,M])=>Math.exp(-((A-w)**2+(S-M)**2)/.0028)))}d=!0},press(v,y){let _=Math.min(.028,Math.max(0,ir-y));Math.abs(f[v]-_)>1e-5&&(d=!0),f[v]=_},update(){if(d){for(let v=0;v<o.count;v++){let y=c[v],_=0;for(let A=0;A<y.length;A++)_=Math.max(_,y[A]*f[A]);o.setY(v,a[v]-_);let C=Math.max(.12,1-_*78);m.setXYZ(v,C,C,C)}m.needsUpdate=o.needsUpdate=!0,r.computeVertexNormals(),d=!1}}}}function Up(i){if(!i.extensions.has("EXT_color_buffer_float"))return null;let t=new gi(1,1,{type:er,depthTexture:new qr(1,1,qi)}),n=new Ie,s={film:{value:t.texture},depthMap:{value:t.depthTexture},planes:{value:new Ie},focus:{value:1},aperture:{value:0},size:{value:n},time:{value:0}},r=new ft(new Ft(2,2),new Ht({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 coord;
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
    }`}));r.frustumCulled=!1;let o=new Gr;return function(c){i.getDrawingBufferSize(n),t.setSize(n.x,n.y),s.planes.value.set(c.cam.near,c.cam.far),s.focus.value=c.distance,s.aperture.value=c.aperture,s.time.value=c.weather.clock.value,i.setRenderTarget(t),i.render(c.scene,c.cam),i.setRenderTarget(null),i.render(r,o)}}function I5(i){let e=document.createElement("canvas");e.width=512,e.height=1024;let t=e.getContext("2d"),n=kt(145+i),s=["#467983","#649495","#788d9a","#508086"][i],r=t.createLinearGradient(0,0,115,1024);r.addColorStop(0,"#aacdd0"),r.addColorStop(.31,s),r.addColorStop(.79,"#385762"),r.addColorStop(1,"#c79f79"),t.fillStyle=r,t.fillRect(0,0,512,1024);for(let a=0;a<12;a++)t.fillStyle="rgba(24,49,55,.18)",t.fillRect(n()*512,280+n()*520,n()*87+28,755);for(let a=0;a<16;a++){let c=a*64;for(let l=0;l<8;l++){let h=l*64,u=n();t.fillStyle=u<.13?"rgba(255,216,153,.55)":u<.42?"rgba(33,60,66,.29)":"rgba(225,254,252,.09)",t.fillRect(h,c,64,64),n()<.38&&(t.fillStyle="rgba(244,237,217,.35)",t.fillRect(h,c,64,n()*31+9)),t.fillStyle="rgba(23,48,50,.8)",t.fillRect(h,c,4,64),t.fillStyle="rgba(223,255,247,.42)",t.fillRect(h+4,c,2,64)}t.fillStyle="#274955",t.fillRect(0,c,512,6),t.fillStyle="rgba(249,242,214,.71)",t.fillRect(0,c+59,512,5),i!==2&&(t.fillStyle="rgba(33,83,96,.57)",t.fillRect(0,c+40,512,19),t.fillStyle="#cae0d7",t.fillRect(0,c+39,512,2))}let o=new An(e);return o.colorSpace=Mt,o.anisotropy=4,new Nt({map:o})}function Fp(i,e){let t=it(i),n=jt(t),s=Pt(16775397,.31,.11),r=Pt(e?1455945:2380629,.24,.19),o=Pt(3168358,.165,.29);function a(h,u,f){let d=[],g=[];for(let[m,p,v,y]of[h,u])for(let _=0;_<32;_++){let C=_*Pe/16,A=He(C);d.push(p*ce(C)*(1+.28*A),m,A>0?y*A:v*A)}for(let m=0;m<32;m++){let p=(m+1)%32;g.push(m,p,m+32,m+32,p,p+32)}let x=new xt;x.setAttribute("position",new je(d,3)),x.setIndex(g),x.computeVertexNormals(),ut(t,x,f)}let c=[[-.31,1.16,4.43,4.3],[.21,1.36,5.17,4.65],[.28,1.387,5.28,4.69],[.89,1.49,5.72,4.78],[.96,1.502,5.8,4.8],[1.02,1.48,5.72,4.75],[1.08,0,0,0]];c.slice(1).forEach((h,u)=>a(c[u],h,[r,s,s,r,s,s][u]));let l=[[1.025,1.27,3.39,3.13],[1.35,1.237,2.87,2.87],[2.09,1.053,1.49,2.18],[2.18,1.16,1.63,2.34],[2.24,0,0,0]];l.slice(1).forEach((h,u)=>a(l[u],h,u===1?o:s));for(let h of[-1,1]){for(let u of[-.88,.83])n.block(15525847,h*(1.08+.14*u),1.717,u,.11,.78,.101,0,.24,h*.28);for(let u=-2;u<=2;u++)n.cylinder(13819863,h*1.39,1.26,u*.89,.022,.466,.022);n.block(16247501,h*1.39,1.49,0,.046,.038,3.68);for(let u=-1;u<=1;u++)n.ball(1451826,h*(1.436+u*.053),.63,u*.61,.069,.097,.157)}return n.cylinder(16248537,0,2.55,.46,.066,.78,.11),n.cylinder(15133409,0,2.96,.46,.319,.19,.319),n.cylinder(5269608,0,3.25,1.18,.012,2.15,.036),n.shine(16768941,0,4.33,1.18,.064,.09,.064),n.finish(),t}function Op(i,e){let t=kt(473),n=[0,1,2,3].map(I5),s=jt(i),r=it(i),o=jt(r),a=n.map(()=>[]),c=[];for(let u=-12;u<=12;u++){let f=(u+20)%10;if(f===5||f===9)continue;let d=6.3+1.52*ce(f*4.3),g=6.35+.97*He(1.71*f),x=-37-3.3*He(4.12*f),m=u*8.4,p=9.4+18*(.52+.46*He(f*7));a[f%4].push([x,p/2-1,m,d,p,g]);let v=f%2?16773079:13358282;o.block(v,x,p-.9,m,d+.56,.2,g+.56),o.block(8819608,x,p-.41,m,d*.62,.78,g*.49);for(let y=1;y<16;y+=f%4===2?4:2)o.block(v,x,p*y/16-1,m,d+.43,.118,g+.43);for(let y of[-1,1])o.block(v,x+d*.5+.066,p*.5-1,m+y*(g*.5-.28),.13,p,.25);o.block(3164235,x,.12,m,d+.85,2.24,g+.86),o.block(v,x,1.26,m,d+1.24,.19,g+1.05);for(let y=-2;y<=2;y++)o.block(v,x+d/2+.51,.25,m+y*g*.222,.18,2.1,.18);f%2&&c.push([-29.88,-.62,m+1.77,3.8+.51*He(f),.84,f])}for(let u=-7;u<8;u++){let f=4+t()**1.6*32;s.block(7508364,u*7.1,f*.5-.98,-86,6.3,f,6.47)}for(let[u,f]of a.entries()){let d=new Tn(new wn,n[u],f.length);f.forEach(([g,x,m,p,v,y],_)=>d.setMatrixAt(_,new tt().makeScale(p,v,y).setPosition(g,x,m))),r.add(d)}o.finish(),Es(r,c),s.block(11244141,-29,-.83,-12,.77,.45,153);for(let u=-18;u<=12;u++)s.cylinder(7886143,-28.14,-.44,4*u,.113,1.37,.14),s.cylinder(16772052,-28.14,.31,4*u,.129,.14,.129);s.finish();let l=ut(i,new Ft(89,195),new Ht({uniforms:{clock:e,shift:{value:0}},vertexShader:"varying vec2 p; void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p; uniform float clock,shift;
   void main(){
     vec2 v=p+vec2(0.,shift);
     float ripple=sin(v.x*9.+v.y*1.48+clock*1.66)+.5*sin(17.*v.x-3.1*v.y-clock*1.24);
     vec3 water=mix(vec3(.018,.22,.24),vec3(.074,.47,.45),.48+.22*ripple+.13*sin(v.y*.51+ripple));
     gl_FragColor=vec4(water+vec3(.97,.77,.48)*smoothstep(1.25,1.51,ripple),1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),-56,-1.004,-19);l.rotation.x=-Pe*.5;let h=[Fp(i,0),Fp(i,1)];return u=>{let f=e.value;r.position.z=(u*.31+42)%84-42,l.material.uniforms.shift.value=u,h.forEach((d,g)=>{d.position.set(-18.1-g*5.8,-1.004+.047*ce(f*1.37+g),(u*.63+32*g+35)%64-46),d.rotation.set(.018*He(1.83*f+g),g?Pe-.19:.16,.022*ce(f*1.47))})}}var ca=new N;function ii(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ca.copy(e),ca[n]=0,ca.normalize();let l=.5*o/(o+a),h=1-ca.angleTo(i)/c;return Math.sign(ca[t])===1?h*l:a/(o+a)+l+l*(1-h)}var co=class extends wn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,c=new N,l=new N(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new N,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=ii(g,c,"z","y",r,n),f[p+1]=1-ii(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-ii(g,c,"z","y",r,n),f[p+1]=1-ii(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-ii(g,c,"x","z",r,e),f[p+1]=ii(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-ii(g,c,"x","z",r,e),f[p+1]=1-ii(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-ii(g,c,"x","y",r,e),f[p+1]=1-ii(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=ii(g,c,"x","y",r,e),f[p+1]=1-ii(g,c,"y","x",r,t);break}}};var lo=.266,P5={width:1.475,rear:.865,nose:-2.53,height:1.745,wheelbase:1.9};function z0(i,e,t,n,s,r,o=0,a="#163c32",c=null){let l=document.createElement("canvas");l.width=768,l.height=144;let h=l.getContext("2d");c&&(h.fillStyle=c,h.fillRect(0,0,768,144)),h.font=e==="Source Coco"?"italic 135px Georgia":"bold italic 120px Arial",h.textAlign="center",h.fillStyle=a,h.fillText(e,384,117,735);let u=new An(l);u.colorSpace=Mt,u.anisotropy=4;let f=ut(i,new Ft(t,t*144/768),new bt({map:u,transparent:!0,depthWrite:!1,roughness:.56}),n,s,r);f.rotation.y=o}function Bp(i,e){let{metal:t,wood:n,steel:s}=e,r=it(i),o=it(r,0,-qn,0),a=Pt(16118239,.32,.22),c=Pt(1524535,.36,.32),l=Pt(1515295,.69),h=Pt(2178630,.17,.44),u=Pt(10924719,.35,.82),f=Pt(12525844,.31),d=Pt(16746546,.31),g=Pt(16772546,.18,.25),x=new Map;function m(S,w,M=0,b=0,I=0,U=0,B=0,k=0){w.index&&(w=w.toNonIndexed()),w.applyMatrix4(new tt().makeRotationFromEuler(new Xt(U,B,k))),w.translate(M,b,I),x.has(S)||x.set(S,[]),x.get(S).push(w)}function p(S,w,M,b,I,U,B,k=0,...$){m(S,k?new co(I,U,B,1,k):new wn(I,U,B),w,M,b,...$)}function v(S,w,M,b){let I=_e(...M).sub(_e(...w)),U=_e(...w).addScaledVector(I,.5),B=new qt(b,b,I.length(),10);B.applyQuaternion(new lt().setFromUnitVectors(_e(0,1,0),I.normalize())),m(S,B,U.x,U.y,U.z)}let y=qn+wi;p(c,0,y-.069,-.111,1.412,.054,1.888,.008),p(n,0,y-.021,-.111,.746,.042,1.886,.004);for(let S of[-1,1]){p(n,S*.572,y-.021,-.111,.216,.042,1.886,.004),p(t,S*.4185,y-.022,-.111,.086,.04,1.886,.004);for(let w=0;w<11;w++)p(l,S*.4185,y-.0014,-.94+w*.166,.022,.001,.068);p(c,S*.425,.443,-.822,.105,.211,2.975,.012),p(a,S*.708,y+.117,-.111,.05,.306,1.887,.008);for(let w of[y+.003,y+.209,y+.269])p(a,S*.729,w,-.111,.017,.026,1.88,.005);p(c,S*.708,y+.278,-.111,.059,.022,1.895,.005);for(let w of[-.965,-.46,.17,.733])p(u,S*.728,.585,w,.016,.064,.082,.003),v(s,[S*.735,.614,w-.054],[S*.735,.614,w+.054],.011),v(t,[S*.733,.862,w],[S*.743,.903,w],.006);z0(o,"Source Coco",.68,S*.735,.774,-.122,S*Pe/2),v(l,[-.625,lo,S===1?.228:-1.672],[.625,lo,S===1?.228:-1.672],.052),p(l,S*.61,.264,.541,.208,.308,.016,.007),p(s,S*.61,.386,.564,.194,.044,.025)}p(a,0,.775,.849,1.455,.296,.032,.008),p(c,0,.93,.849,1.457,.021,.033,.005),p(a,0,.475,.78,1.426,.19,.107,.014),p(u,0,.634,.852,1.391,.017,.02);for(let S of[-1,1]){p(l,S*.511,.471,.838,.329,.119,.019,.009);for(let w=-1;w<=1;w++)p([g,f,d][w+1],S*(.511+.101*w),.471,.85,.093,.091,.019,.009);p(s,S*.572,.88,.872,.161,.032,.019,.004);for(let w of[.19,.56])v(u,[S*w-.045,.61,.844],[S*w+.045,.61,.844],.014)}z0(o,"H ACTY",.325,.416,.746,.866),p(Pt(16762181),0,.461,.847,.31,.143,.016,.008),z0(o,"SC \u2022 064",.261,0,.463,.857),p(a,0,.97,-1.808,1.454,.325,1.411,.049),p(a,0,.611,-2.268,1.463,.434,.483,.041),p(a,0,.612,-1.233,1.45,.427,.24,.026),p(a,0,.369,-2.28,1.474,.117,.5,.03),p(l,0,.542,-2.511,.709,.241,.016,.01);for(let S=0;S<3;S++)p(a,0,.459+.079*S,-2.521,.722,.015,.012);for(let S of[-.173,0,.173])p(u,S,.541,-2.521,.009,.23,.014);p(a,0,.765,-2.502,.835,.148,.025,.019),p(s,0,.816,-2.514,.107,.096,.015,.012),z0(o,"H",.372,0,.816,-2.524,Pe),p(c,0,1.684,-1.722,1.475,.122,1.225,.058),p(h,0,1.355,-2.404,1.343,.631,.029,.014,.34),p(a,0,1.356,-1.14,1.416,.597,.057,.027),p(l,0,1.367,-1.108,1.159,.476,.026,.013),p(h,0,1.367,-1.092,1.108,.433,.014,.007);for(let S of[1.107,1.685])v(a,[-.67,S,-1.06],[.67,S,-1.06],.021);for(let S of[-1,1]){let w=new $s;w.moveTo(-.579,.385),w.lineTo(-.579,.847),w.lineTo(.579,.847),w.lineTo(.579,.385);for(let M=0;M<=24;M++){let b=.319+M*(Pe-.638)/24;w.lineTo(.371*He(b),.264+.371*ce(b))}w.closePath(),m(a,new Kr(w,{depth:.021,bevelEnabled:!1}),S*.71-.0105,0,-1.672,0,Pe/2);for(let M=0;M<12;M++){let b=I=>[S*.721,.264+.387*ce(.319+I*(Pe-.638)/12),-1.672-.387*He(.319+I*(Pe-.638)/12)];v(a,b(M),b(M+1),.014)}p(l,S*.547,.846,-2.504,.33,.199,.021,.01),p(g,S*.514,.848,-2.518,.242,.165,.024,.012),p(d,S*.674,.848,-2.519,.061,.165,.022,.01),p(l,S*.693,1.38,-1.731,.031,.562,1.095,.015),p(h,S*.711,1.381,-1.736,.012,.506,1.032,.006),p(a,S*.691,1.371,-1.181,.072,.581,.123,.023),p(a,S*.683,1.35,-2.39,.083,.63,.117,.03,.34),p(a,S*.67,1.379,-1.06,.041,.611,.041,.016),p(a,S*.223,1.398,-1.06,.029,.563,.029,.011),p(l,S*.727,1.003,-1.254,.026,.141,.056,.013),p(l,S*.73,.998,-1.166,.007,.364,.009),p(c,S*.728,.915,-1.731,.008,.022,1.118),v(l,[S*.707,1.114,-2.231],[S*.817,1.227,-2.227],.016),p(l,S*.821,1.297,-2.225,.135,.176,.079,.032),p(u,S*.821,1.297,-2.181,.115,.159,.011,.005),v(l,[S*.31-.238,1.098,-2.516],[S*.31+.219,1.125,-2.505],.009)}for(let[S,w]of x){let M=ut(o,ra(w),S);M.castShadow=M.receiveShadow=!0,w.forEach(b=>b.dispose())}let _=e.shadow(i,1.14,-qn+.006);_.scale.set(1.02,2.49,1),_.position.z=-.826;let C=[],A=Pt(1645855,.9);for(let S of[-1,1])for(let w of[.228,.228-P5.wheelbase]){let M=it(o,S*.632,lo,w),b=it(M),I=e.shadow(i,.263,-qn+.009);I.scale.set(.49,1.32,1),I.position.set(S*.632,-qn+.009,w);let U=(B,k,$,W,G=0,H=0)=>{ut(b,new qt(B,B,k,32),W,$*S,G,H).rotation.z=Pe/2};U(lo,.144,0,A),U(.164,.019,.075,u),U(.072,.024,.092,s);for(let B=0;B<10;B++)U(.018,.006,.085,l,.121*ce(B*Pe/5),.121*He(B*Pe/5));C.push({swivel:M,hub:b,front:w<0})}return C}function Hh(i,e,t,n){let s=it(i,e,-.89,t),r=jt(s);r.block(n,0,.35,0,1.67,.48,3.9),r.block(2441286,0,.81,-.21,1.48,.55,2.25),r.block(n,0,1.1,-.21,1.51,.084,2.26);for(let o of[-1,1]){r.shine(16740953,o*.57,.42,1.96,.42,.12,.036),r.shine(16772012,o*.57,.42,-1.96,.42,.12,.036);for(let a of[-1,1])r.cylinder(1384227,o*.769,.275,a*1.16,.27,.19,.27,0,0,Pe/2)}return r.finish(),s}function zp(i,e){let{box:t,metal:n,wood:s,rod:r,steel:o}=e,{cold:a,fruitGroup:c,chill:l,pack:h}=i.carrier,u=i.roots.drive.root,f=i.truck=it(u),d=i.roots.orchard.root,g=it(u,44,Dn.ground+.9,no);g.rotation.y=-Pe/2;let x=it(g),m=jt(d),p=[],v=[],y=[],_=new Ve(10056010),C=new Ve(6052177);for(let D=0;D<=138;D++){let X=vh(D*.235),j=he(D,37,122);for(let xe of[-1,1]){let ge=xe*(1.61+1.6*j);p.push(X.x+ge*He(X.yaw),Dn.ground+.0015,X.z-ge*ce(X.yaw)),v.push(..._.clone().lerp(C,he(D,65,105)).multiplyScalar(1+.019*ce(D*57+xe)).toArray()),D>24&&m.block(D<89?13084795:16309669,X.x+ge*He(X.yaw),Dn.ground+.003,X.z-ge*ce(X.yaw),.074,.01,.43,X.yaw)}}for(let D=0;D<276;D+=2)y.push(D,D+1,D+2,D+1,D+3,D+2);let A=new xt;A.setAttribute("position",new je(p,3)),A.setAttribute("color",new je(v,3)),A.setIndex(y),A.computeVertexNormals(),ut(d,A,new Wn({vertexColors:!0,side:St})).receiveShadow=!0;for(let D of[-1,1])for(let X=0;X<11;X++){let j=6.2+X*2.18,xe=no+D*3.61;m.block(8741441,j,.14,xe,.11,1.06,.11);for(let ge of[.05,.45])m.block(10648916,j+1.09,ge,xe,2.19,.092,.06)}m.finish();let S=kt(8113),w=jt(x),M=[],b=66;w.block(5132620,0,-.975,-54,22,.15,150);for(let D=-2;D<23;D++){let X=-D*6;w.block(16772285,1.82,-.895,X,.093,.011,3.3),w.block(16304262,-1.8,-.891,X,.095,.016,6.04);for(let j of[-1,1]){let xe=(D+11)%11,ge=6+21*(.5+.5*ce(xe*641.1+j*3)),R=[11761749,16177324,12234160,12175810,13214320][(xe+1+j)%5];if(w.block(13874832,j*(j<0?10.7:7.3),-.84,X,4.2,.29,5.998),j<0){w.block(5662567,-8.57,-.56,X,.32,.35,5.999),w.block(12306106,-8.57,-.034,X,.064,.091,5.999);for(let T=-2;T<2;T++)w.block(6647651,-8.57,-.26,X+T*1.2,.042,.56,.059);xe%2===0&&(w.cylinder(4281170,-9.43,1.44,X,.05,4.29,.05),w.shine(16772553,-9.43,3.61,X,.19,.32,.19)),xe%3!==1&&M.push([-9.41,-.7,X,3.33+1.15*He(xe*3.71),1.12,xe]);continue}w.block(R,j*12,ge/2-.71,X,6.2,ge,5.98),w.block(3367011,j*8.84,ge/2-.7,X,.18,ge*.89,5.18);for(let T=1;T<ge/2;T++){for(let K of[-1,0,1])w.block(1786955,j*8.71,2*T-.008,X+1.76*K,.086,1.37,1.63),w.block(7574680,j*8.64,2*T-.14,X+1.76*K,.06,1.02,.68);w.block(3494229,j*8.29,2*T-.282,X,.057,.67,5.64),w.block(15456442,j*8.29,2*T+.066,X,.061,.044,5.77),w.block(15586478,j*8.77,2*T-.7,X,.87,.18,5.96),w.block(6371618,j*8.85,2*T-.96,X,.43,.08,5.4)}w.block(14066792,j*8.39,2.1,X,1.3,.17,5.99),w.block(7813666,j*8.66,.65,X+.37,.81,2.76,.28);for(let T=-2;T<=2;T++)w.block(1588547,j*8.51,1,X+T*1.05,.06,2.28,.97),w.block(15387555,j*8.46,1,X+.52+T*1.05,.09,2.31,.078),T%2===0&&w.shine(16767647,j*8.419,1.79,X+T*1.05,.03,.026,.63);w.block(5599543,j*6.52,-.25,X,1.1,.92,5.8);for(let T=0;T<6;T++)w.ball(4350779,j*6.62,.16,X+T-2.5,.64,.45,.7);M.push([j*5.97,-.69,X,4.4+1.54*ce(xe*8+j),1.29,xe+j]),xe%2===0&&(w.cylinder(3355945,j*5.39,1.33,X+2,.052,4.15,.052),w.shine(16768416,j*5.39,3.55,X+2,.26,.41,.26))}}w.finish(),Es(x,M);let I=it(g),U=Op(I,i.weather.clock),B=[Hh(g,2.7,-27,13158067),Hh(g,3.5,-8,7680036),Hh(g,3.65,-36,15647895)],k=Bp(f,e),$=-.03,W=i.tail=Yd(i,e);i.parkTruck=(D,X,j,xe)=>{i.configureCargo(i.lot),f.parent!==D&&D.add(f),f.position.set(X,j,xe),f.rotation.set(0,0,0),a.parent!==W&&W.add(a),a.position.set(0,0,0)};let G=[];i.unloadTruck=()=>{for(let{member:D,node:X,id:j}of G)d.add(D.pivot),j<3?X.children[0].visible=!0:X.removeFromParent();G=[],i.loadReady=!1};function H(){G.length||(i.loadReady||i.orchard(sr(i.lot??{extra:0})+ws),f.updateWorldMatrix(!0,!0),W.add(c),c.position.set(0,0,0),G=i.loadManifest.map(({id:D,member:X})=>{let j=D<3?i.crop[D]:it(W);return j.position.copy(W.worldToLocal(X.pivot.getWorldPosition(_e()))),j.quaternion.copy(X.pivot.quaternion),D<3&&(j.visible=!0,j.children[0].visible=!1),j.add(X.pivot),X.pivot.position.set(0,0,0),X.pivot.quaternion.identity(),{id:D,node:j,member:X,rest:j.position.clone(),rotation:j.quaternion.clone()}}),i.rideCargo=G)}function de(D=-1){H(),c.parent!==W&&W.add(c),c.position.set(0,0,0);let X=G.length,j=h.sample(ea(i.lot),X,D),xe=h.sample(ea(i.lot),X);i.packIce(j),i.packLid(D>=0?0:1,D>=0),l(2);for(let{node:ge,id:R}of G){let T=Qo(R,X);D>=0&&T>=3?h.fruit(ge,T-3,j):h.fruit(ge,T,xe),ge.visible=!0}for(let{member:ge}of G){let R=ge.surface.material.uniforms.nearFruit.value;for(let K of R)K.w=0;let T=0;for(let K of G)if(K.member!==ge&&T<R.length){let ae=K.node.getWorldPosition(_e());R[T++].set(ae.x,ae.y,ae.z,.062*K.member.size)}}}let z=()=>i.carrier.nuts.map(D=>D.getWorldPosition(_e()));function L(D,X=0){H();let j=Mh(D,X),xe=D+X,ge=i.weather.clock.value,R=he(D,1.2,6.7),T=he(X,.24,ei),K=he(X,3.7,ei);d.visible=j.x<109,u.visible=!0;let ae=Math.max(0,j.x-44);x.position.z=-b*Math.floor(ae/b),I.position.z=-ae,U(ae),B.forEach((Q,oe)=>Q.position.z=-ae+(oe===0?-59+xe*12%75:-13-oe*12+5*ce(.51*xe+oe))),i.parkTruck(u,j.x,Dn.ground+qn,j.z),f.rotation.y=j.yaw;for(let{hub:Q,swivel:oe,front:Te}of k)Q.rotation.x=-j.distance/lo,oe.rotation.y=Te?-.56*ce(Pe*he(j.distance,.26,8.1)):0;let me=he(D,.03,.88)*(1-K);de();let le=he(D,.24,2.37)-he(D,4.02,6.79),Be=he(X,2.62,ei),Me=j.yaw+It(i.loadYaw??.665,1.073,R)+(.18+.69*ce(Pe*he(D,1.8,4.65)))*le+R*(1-T)*(.041*ce(ge*.77)+.047*ce(xe*.43))-3.35*he(X,ei-3.4,ei+1.36),Le=It(.75,.264,R)+.33*Be-.31*le*(1-R);i.cam.fov=36+13*R*(1-Be)+(41-10*R)*le,i.cam.updateProjectionMatrix();let Se=[W.getWorldPosition(_e()).add(_e(0,.151,0))],Oe=_e(-ce(j.yaw),0,-He(j.yaw));for(let Q of Se)Q.addScaledVector(Oe,(W.position.z+.87)*le);let Ze=me*(.0026*ce(xe*17)+.0012*ce(xe*37));na(i,Se,Me,Le,.824-.082*R+3.94*le+.14*Be,Ze),i.cam.rotateZ(me*(.0077*ce(xe*2.57)+.031*le+.015*ce(.76*ge))),i.aperture=It(.006,.00135,R)+.00145*Be,i.scene.fog.density=It(.018,.0071,R)+.0199*Be}i.drive=D=>L(D);let ee=i.roots.arrival.root,ne=jt(ee);ne.block(10652523,0,-.238,-1,24,.42,8.3);for(let D=-12;D<=12;D++)ne.block(7693911,D,-.025,-1,.009,.012,8.3),D>=-5&&D<=3&&ne.block(7693911,0,-.025,D,24,.012,.009);let O=Pt(2112573,.23,.49),q=Pt(13802343,.27,.52),V=Pt(15655118),J=[14793610,9549238,13005136,12361860,5718330],pe=it(ee,0,0,-4.4);for(let D of[-1,1]){t(pe,9,12,4,.019,V,D*6.4,5.95,-1.81),t(pe,1.94,3.94,.12,.012,O,D*.98,1.97,0),r(pe,[.13*D,1,.151],[.13*D,2.05,.151],.02,q);for(let X=0;X<6;X++)t(pe,.028,3.85,.045,.004,q,D*(.02+.38*X),1.91,.083);for(let X=0;X<3;X++){let j=D*(2.16+X*2.5);ne.cylinder(10778441,j,2,-3.31,.278,4,.278),ne.cylinder(16305801,j,.19,-3.31,.34,.4,.34);for(let xe=0;xe<16;xe++){let ge=2*Pe*xe/16;ne.cylinder(15581575,j+.282*He(ge),2,-3.31+.282*ce(ge),.021,4,.021)}ne.shine(16768929,j+.43*D,1.8,-4.13,.089,1.3,.072)}for(let X=0;X<6;X++)ne.block(4612198,D*4.89,4.9+X*1.63,-4.14,5.7,1.33,.112);for(let X=0;X<9;X++)ne.block(15913638,D*(2.3+.74*X),7.62,-4.08,.069,7.3,.158);for(let[X,j]of[[1.48,-3.08],[3,-2.6],[4.1,-2.34]]){ne.cylinder(12288336,X*D,.33,j,.311,.7,.311);for(let xe=0;xe<28;xe++){let ge=2.4*xe;ne.ball(xe%3?3229479:6979635,X*D+.201*He(ge),.91+S()*.28,j+.201*ce(ge),.114,.37+S()*.36,.053,ge,0,-.77*S())}}}t(pe,5.6,.32,2.8,.033,q,0,3.86,.77),t(pe,4.1,9,2,.03,V,0,8.34,-.89),ne.shine(16765834,0,3.684,-2.56,5.24,.022,.073);for(let D=0;D<9;D++)ne.shine(16771776,D*.59-2.36,3.674,-3.52,.12,.036,.12);for(let D=0;D<5;D++)ne.block(16307614,0,4.65+D*.35,-4.17,3.7,.037,.18);ne.block(6905680,0,-.045,6.3,68,.058,6.6);for(let D of[3.14,9.52])ne.block(14402721,0,.012,D,62,.104,.18);for(let D=-7;D<=7;D++){let X=3.6*D,j=12.4+.56*He(2.2*D);ne.block(4609367,X,5.02,j,3.595,10.1,1.7);for(let xe=0;xe<4;xe++)ne.block(14862755,X,2.85*xe+.11,j-.9,3.595,.22,1.14),ne.block(11568480,X-1.63,2.85*xe+1.47,j-.95,.19,2.82,.57),ne.block(8558741,X,2.85*xe+1.55,j-.89,3,2.56,.03),ne.block(5464413,X,2.85*xe+1.55,j-.94,.045,2.6,.06);ne.block(11437665,X,.22,10.27,3.52,.5,1.18);for(let xe=0;xe<12;xe++)ne.ball(xe%3?4940597:8623432,X+(xe-5.5)*.29,.61+S()*.27,10.25+S()*.17,.4,.49,.45,0,0,S())}ne.finish();for(let D of[-1,1])for(let[X,j,xe]of[[1.48,-3.08,.52],[3,-2.6,.54],[4.1,-2.34,.58],[2.16,-3.31,.74]])e.shadow(ee,xe,-.028).position.set(X*D,-.028,j);Es(ee,[[-3.42,0,-2.61,4.37,1.1,1],[3.51,0,-2.64,5,1.1,2],[6.1,0,-2,6,1.5,1],[-7.2,0,-2.53,4.4,1.1,1],[-6.8,0,5.73,6.2,1.41,2],[2.38,0,2.7,4.3,1.21,2],[-12,0,9.9,6.4,1.44,1]]);let be=jt(pe);for(let D of[-1,1]){for(let X=0;X<9;X++)be.block(12024904,D*(1.98+X*.087),1.87,.19,.041,3.72,.12);for(let X=0;X<5;X++)be.shine(16768674,D*(.4+.265*X),3.31-.13*X,.081,.045,.045,.01);be.shine(16638901,D*1.907,1.81,.197,.028,3.53,.023),be.block(12554581,D*.974,.148,.091,1.915,.211,.048),be.block(8940874,D*.973,3.01,.103,1.896,.065,.08),be.block(13149800,D*.972,3.65,.125,1.91,.072,.08)}be.finish();let ve=Array.from({length:5},()=>it(pe));ut(ve[0],new _s(1.96,.13,10,54,Pe),V,0,1.79,.18);for(let D=0;D<11;D++)t(ve[1],5.4,.053,.07,.004,o,0,4.19+.22*D,.29);for(let D=0;D<12;D++)t(ve[2],.33,.33,.28,.004,Pt([11877668,16032582,3493957][D%3]),.39*(D-5.5),4.65+.41*ce(D),.39).rotation.z=Pe/4;for(let D=0;D<4;D++)t(ve[3],4.8-D*.79,.27,.24,.01,q,0,4.23+D*.42,.44);for(let D=-9;D<10;D++)t(ve[4],.061,6.08,.22,.005,q,D*.23,7.03,.34);i.dressCurb=()=>{V.color.set(J[i.zone]),O.color.set([3758165,4354435,8601385,4610902,1848369][i.zone]),ve.forEach((D,X)=>D.visible=X===i.zone)};let ke=.88,ie=-.963,ue=$+qn,P=()=>{W.rotation.z=0,W.position.y=0};i.arrival=D=>{let X=i.approachAt??nr,j=Mh(X,ei);ee.position.set(j.x-ke-.48,Dn.ground-$,j.z-ie),L(X,D)};let Ue=[0,1,2].map(()=>e.shadow(i.roots.unfold.root,.119,Xn+65e-5));i.setTable=(D,X=0,j=0)=>{H(),P(),i.parkTruck(ee,ke+.48,ue,ie),f.rotation.y=-Pe/2,de(D-3.02),i.packLid(1-(D-.74)/1.67,!0),i.roots.unfold.root.add(c),c.position.y=X+j;for(let[Q,oe]of L0.entries()){let Te=i.carrier.nuts[oe];Te.position.applyQuaternion(f.quaternion).add(W.position.clone().applyQuaternion(f.quaternion)).add(f.position),Te.quaternion.premultiply(f.quaternion);let we=Kd(Te,Q,D-3.02,i.art.fruit),De=Ue[Q];De.position.x=Te.position.x+.018,De.position.z=Te.position.z+.009,De.visible=we>0,De.position.y=Xn+65e-5+X,De.material.opacity=we*(1-.95*he(j,0,.124))}let xe=he(D,3.06,6.47),ge=he(D,-Yn,-Yn+.78)*(1-he(D,.89,2.89)),R=W.getWorldPosition(_e()).add(_e(0,.151,0)),T=he(D,-Yn+.42,-Yn+1.42),K=_e(1.82*(1-T),.824+.605*he(D,-Yn,-Yn+.52)-1.259*he(D,-Yn+1.33,0)+.68*he(D,.45,1.27),ie*(1-T)),ae=z().map(Q=>Q.lerp(R,1-he(D,2,3.21)).lerp(K,ge)),me=1.073-Pe/2-3.35*he(3.4,0,4.76),le=he(D,-Yn,-.99),Be=It(me,-1.02,le)+.93*xe,Me=na(i,ae,Be,.594+.43*le-.55*xe+.115*ce(xe*Pe),.882+.52*ge-.279*xe),Le=he(D,7.2,9.43),et=_e(.008,Xn+.176,.055),Se=Math.max(0,D-9.43);et.x+=.004*ce(.81*Se),et.y+=.002*ce(1.13*Se),et.y+=X+j*.39;let Oe=.21-.066*i.turn.lift,Ze=(1.82+.109*i.turn.lift)*Math.max(1,.54/i.cam.aspect);i.cam.position.lerp(et.clone().add(_e(0,ce(Oe)*Ze,He(Oe)*Ze)),Le),Me.lerp(et,Le),i.cam.lookAt(Me),i.distance=i.cam.position.distanceTo(Me)},i.park=()=>{i.mode==="unfold"&&H(),P(),i.parkTruck(ee,ke+.48,ue,ie),f.rotation.y=-Pe/2,i.packLid(1)}}var ho=2*Pe/3;function L5(){let i,e,t,n,s;function r(c=0){t=c,i=c===2?ho:-c*ho,s=e=0,n=null}r();function o(c){if(t===c)return;t=c;let l=-c*ho-i,h=Math.atan2(ce(l),He(l));if(Math.abs(h)<1e-7&&!e)return r(c);let u=.64*(1-e),f=Math.abs(h)<1e-7?0:1.68*Math.sqrt(Math.abs(h)/ho);n={start:i,arc:h,from:e,up:u,sweep:f,end:u+f+.61},s=0}function a(c){if(!n)return;s+=c;let{start:l,arc:h,from:u,up:f,sweep:d,end:g}=n;if(s>=g)return r(t);let x=d?he(s,f,f+d):1;i=l+h*x,e=(f?u+(1-u)*he(s,0,f):1)*(1-he(s,f+d,g))}return{choose:o,advance:a,reset:r,get angle(){return i},get lift(){return e},get busy(){return!!n},get place(){return t}}}function D5(i,{box:e,rod:t,tor:n,mat:s,steel:r}){let o=it(i),a=jt(i),c=jt(o),l=2437422,h=11570007,u=s(1515294,.06,.55),f=s(13081175,.64,.34);a.block(2175278,0,1.76,-2.77,9.6,3.6,.1),a.block(3225143,0,-.035,-2.04,6,.025,2.2);for(let d=-10;d<=10;d++){let g=.425*d;a.block(4412752,g,1.44,-2.71,.412,2.82,.023),a.block(2503474,g,1.09,-2.68,.42,.011,.025),d%4===0&&a.shine(16768941,g+.201,1.4,-2.68,.016,2.8,.031)}for(let d of[-1,1]){for(let g=0;g<14;g++)a.block(g%3?8610375:9923398,d*(1.04+g*.058),1.51,-2.57,.037,3.02,.22);for(let g of[-1.49,-2.25]){let x=d*.541;c.block(l,x,1.085,g,.065,2.21,.065);for(let m=0;m<26;m++)c.cylinder(726549,x,.26+m*.069,g+.033,.009,.004,.009,0,Pe/2);c.block(h,x,2.11,g,.069,.025,.069)}c.block(l,d*.541,2.16,-1.87,.064,.07,.84),c.block(l,d*.541,.022,-1.78,.081,.085,1.28),c.block(l,d*.541,1.045,-1.406,.056,.032,.17);for(let g=0;g<2;g++){let x=d*(.69+g*.077);t(o,[x-.036,1.08,-1.39],[x+.036,1.08,-1.39],.222,u),t(o,[x-.038,1.08,-1.39],[x+.038,1.08,-1.39],.054,f);for(let m of[.16,.208])n(o,m,.004,f,x-d*.037,1.08,-1.39).rotation.y=Pe/2}for(let g of[.53,.85]){a.block(l,d*2.22,g,-1.91,2.21,.065,.41);for(let x=0;x<7;x++){let m=d*(1.34+x*.3);a.cylinder(12102816,m,g+.11,-1.91,.019,.34,.019,0,Pe/2);for(let p of[-1.78,-2.04])a.cylinder(1449242,m,g+.11,p,.095,.096,.095,0,Pe/2)}}for(let g of[1.32,3.17])a.block(l,d*g,.41,-1.91,.082,.86,.13)}c.block(l,0,2.16,-1.49,1.08,.061,.061),c.shine(16772546,0,2.12,-1.49,1.04,.01,.038),t(o,[-1.07,1.08,-1.39],[1.07,1.08,-1.39],.017,r);for(let d of[-1,1]){t(o,[d*.641,1.08,-1.39],[d*1.07,1.08,-1.39],.025,r);for(let g of[.17,.41,.825])c.cylinder(h,d*g,1.08,-1.39,.027,.016,.027,0,0,Pe/2)}e(o,.317,.767,.082,.035,u,.015,.772,-1.683).rotation.x=-.41,e(o,.331,.071,.372,.031,u,.015,.417,-1.303),c.block(l,.015,.17,-1.5,.083,.385,.09),c.block(l,.015,.023,-1.5,.63,.09,.1),t(o,[.015,.12,-1.52],[.015,.848,-1.794],.028,r),a.finish(),c.finish(),o.rotation.y=-.61,o.position.set(.45+1.58*ce(o.rotation.y),0,-1.44+1.58*He(o.rotation.y))}function N5(i,{box:e,rod:t,tor:n,mat:s}){let r=jt(i),o=12028510;r.block(14663059,0,1.74,-2.77,9.6,3.55,.1);for(let d=-28;d<=28;d++)r.block(d%3?13145698:o,.13*d,-.034,-2,.128,.026,2.42);for(let d of[-1,1]){for(let g=0;g<24;g++)r.block(g%2?11696715:13013592,d*(1.07+g*.061),1.48,-2.676,.038,3,.09);r.shine(16768671,d*1.025,1.48,-2.66,.019,3,.025)}let a=s(12289874,.58,.34),c=s(5472631,0,.8),l=s(12749139,0,.81),h=new Nt({color:16770996});n(i,.825,.018,h,0,1.41,-2.677),n(i,.793,.021,a,0,1.41,-2.662),ut(i,new _0(.788,96),s(11848382,.47,.22),0,1.41,-2.66);for(let d of[-1,1]){let g=d*.901,x=d>0?1.66:1.96;r.cylinder(5520679,g,(3.6+x)/2,-1.85,.006,3.6-x,.006),r.cylinder(10844231,g,x+.118,-1.85,.044,.054,.044),ut(i,new Hn(.124,24,16),h,g,x,-1.85)}let u=[c,s(13809554),s(9021848)];for(let d of[.02,.295,.57,.845,1.12])r.block(o,.493,d,-2.012,.697,.033,.694);for(let d of[.16,.826])r.block(9462078,d,.57,-2.012,.032,1.14,.694);for(let d=0;d<12;d++){let g=.284+d%3*.209,x=.133+Math.floor(d/3)*.275;t(i,[g,x,-2.311],[g,x,-1.635],.096,u[(d+Math.floor(d/3))%3]);for(let m of[.018,.043,.066,.089])n(i,m,.003,l,g,x,-1.632);r.cylinder(4799282,g,x,-1.632,.018,.004,.018,0,Pe/2)}for(let d=0;d<2;d++)e(i,.24,.082,.146,.012,l,.465,1.178+d*.083,-1.795).rotation.y=.14-d*.25;for(let d=-2;d<3;d++)e(i,.61,.006,1.76,.003,c,-.24+d*1.24,-.018,-1.643),t(i,[-.544+d*1.24,.043,-.869],[.064+d*1.24,.043,-.869],.063,c);let f=kt(159);t(i,[-.76,-.018,-1.92],[-.76,.475,-1.92],.16,s(12678984),.21);for(let d=0;d<23;d++){let g=f()*Pe*2,x=.25+f()*.84,m=-.76+.56*ce(g)*ce(x),p=-1.92+.56*He(g)*ce(x),v=1.49-.56*x+f()*.29;t(i,[-.76,.44,-1.92],[m,v,p],.006,c),r.ball(d%2?4350531:6587224,m,v,p,.095,.38,.035,g+.66,x)}r.finish()}function U5(i,e,t){let{mat:n,rod:s,box:r}=t,o=it(i,0,.049,-3.1);e?N5(o,t):D5(o,t);let a=e?9726014:2108718,c=e?14796453:5595742,l=n(e?12353867:13873013,.78,.28),h=it(i,.365,0,-3.18),u=jt(h);u.block(c,0,1.17,-.049,.036,2.39,.12),u.block(a,0,2.4,-.05,6.88,.15,.16),u.block(c,0,2.72,-.16,10.65,.53,.4),u.block(a,0,2.45,.285,4.82,.073,.72),u.shine(16767636,0,2.405,.55,4.7,.009,.023),u.block(12102039,0,-.02,-1.37,7.2,.075,2.8),u.block(13483174,0,-.005,.091,2.06,.047,.143),u.block(4406833,0,-.023,.49,1.52,.012,.62);for(let y=-17;y<=17;y++)u.block(7101764,y*.042,-.016,.49,.005,.003,.606);for(let y=0;y<4;y++)u.block(y%2?13546892:13876116,-.365,-.034,1.058+y*.392,4.29,.032,.384);for(let y of[-1,1]){let _=y>0?5.13:5.86;u.block(c,y*(3.34+_)*.5,1.232,-.085,_-3.34,2.53,.21)}let f=new bt({color:e?6395285:5866646,transparent:!0,opacity:.61,metalness:.56,roughness:.09,depthWrite:!1,envMapIntensity:1.32}),d=ut(h,new Ft(6.8,2.34),f,0,1.18,-.046);d.renderOrder=1;let g=kt(e?1546:422);for(let y of[-1,1]){let _=y*.126;u.block(a,y*.447,.091,-.035,.884,.16,.092),u.block(a,y*.028,1.18,-.024,.044,2.34,.067);for(let A of[.891,1.84,2.69,3.32])u.block(a,y*A,1.18,-.033,.071,2.34,.13),u.block(12099187,y*A,1.18,.035,.013,2.34,.008);s(h,[_,.458,.062],[_,1.199,.062],.019,l);for(let A of[.542,1.115])s(h,[_,A,-.046],[_,A,.062],.012,l);for(let A of[.215,1.1,2.09])u.block(12427395,.84*y,A,.012,.096,.15,.03);u.block(c,y*2.65,1.19,.02,.811,2.46,.335);for(let A=-4;A<5;A++)u.block(a,y*2.65+A*.088,1.18,.196,.019,2.39,.023);let C=y*1.422;r(h,1.015,.496,.47,.021,n(c),C,.22,.344),u.block(4667941,C,.469,.344,.98,.009,.435);for(let A=0;A<29;A++)u.ball(A%3?6387511:3558441,C+g()*.87-.435,.54+g()*.132,.33+g()*.23-.118,.111,.16,.099,0,.13,A*.91);for(let A=0;A<25;A++){let S=C+.35*(g()-.5),w=.47+g()*.52,M=g()*Pe*2,b=.18+g()*.83;u.ball([3103030,7442503,5467700][A%3],S+ce(M)*b*.37,.49+w*.49,.371+He(M)*.132,.062,w*.59,.021,M+.72,b)}}u.finish();let x=document.createElement("canvas");x.width=1536,x.height=272;let m=x.getContext("2d");m.fillStyle=e?"#274b40":"#152722",m.fillRect(0,0,x.width,x.height),m.strokeStyle="#c8a678",m.lineWidth=5,m.strokeRect(16,16,1504,240),m.fillStyle="#fff3d3",m.textBaseline="middle",m.textAlign="center",m.font=e?"142px Georgia,serif":"bold 134px Arial,sans-serif",m.fillText(e?"Y O G A   S T U D I O":"G Y M",768,146);let p=new An(x);p.colorSpace=Mt,p.anisotropy=4;let v=e?.607:.447;r(h,v+.009,v*.177+.009,.031,.003,l,-.492,.903,.029),ut(h,new Ft(v,v*.177),new Nt({map:p}),-.492,.903,.045)}function kp(i,e){let t=i.roots.arrival.root,n=it(t);n.add(...t.children.filter(o=>o!==n));let s=[it(n),it(n)];s[0].rotation.y=ho,s[1].rotation.y=-ho,s.forEach((o,a)=>U5(o,a===1,e));let r=i.turn=L5();i.placeScene=o=>{let a=o?r.angle:0;n.rotation.y=a,s.forEach(c=>c.visible=o&&He(a+c.rotation.y)>-.5+1e-6),o&&(i.truck.position.x+=6*he(1-He(a),0,.22))},i.placeScene(!1)}var k0=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $h(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ss.extractUrlBase(e);o=Ss.resolveURL(l,this.path)}else o=Ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new $o(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Xp){try{o[dt.KHR_BINARY_GLTF]=new hu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new xu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case dt.KHR_MATERIALS_UNLIT:o[u]=new Yh;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[u]=new uu(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[u]=new fu;break;case dt.KHR_MESH_QUANTIZATION:o[u]=new du;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function F5(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qh=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ve(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Mn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Qs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new bs(h),l.distance=u;break;case"spot":l=new b0(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ns(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Yh=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},$h=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(a,a)}return Promise.all(r)}},Kh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Jh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(a[0],a[1],a[2],Mn),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nu=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(a[0],a[1],a[2],Mn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}},iu=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ou=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},au=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cu=class{constructor(e){this.name=dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},lu=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==si.TRIANGLES&&l.mode!==si.TRIANGLE_STRIP&&l.mode!==si.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new tt,m=new N,p=new lt,v=new N(1,1,1),y=new Tn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(m,p,v));for(let _ in c)if(_==="_COLOR_0"){let C=c[_];y.instanceColor=new Ys(C.array,C.itemSize,C.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);wt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Xp="glTF",la=12,Vp={JSON:1313821514,BIN:5130562},hu=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-la,r=new DataView(e,la),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Vp.JSON){let l=new Uint8Array(e,la+o,a);this.content=n.decode(l)}else if(c===Vp.BIN){let l=la+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},uu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=mu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=mu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=uo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Mn,f)})})}},fu=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},du=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},V0=class extends ys{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,y=p-f+u;for(let _=0;_!==a;_++){let C=o[x+_+a],A=o[x+_+c]*h,S=o[g+_+a],w=o[g+_]*h;r[_]=v*C+y*A+m*S+p*w}return r}},O5=new lt,pu=class extends V0{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return O5.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hp={9728:vn,9729:Pn,9984:Ql,9985:Ro,9986:Ar,9987:Mi},Gp={33071:Vi,33648:Uo,10497:Wi},Gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B5={CUBICSPLINE:void 0,LINEAR:zr,STEP:Br},Wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z5(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ns(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function k5(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function V5(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H5(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xh(t.attributes):e=i.indices+":"+Xh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xh(i.targets[n]);return e}function Xh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G5(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W5=new tt,xu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new F5,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Js(this.options.manager):this.textureLoader=new S0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $o(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),ns(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Gh[s.type],a=uo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ut(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Gh[s.type],l=uo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new l(a,p*d,s.count*d/h),y=new ko(x,d/h),t.cache.add(v,y)),m=new Vo(y,c,f%d/h,g)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),m=new Ut(x,c,g);if(s.sparse!==void 0){let p=Gh.SCALAR,v=uo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,C=new v(o[1],y,s.sparse.count*p),A=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,w=C.length;S<w;S++){let M=C[S];if(m.setX(M,A[S*c]),c>=2&&m.setY(M,A[S*c+1]),c>=3&&m.setZ(M,A[S*c+2]),c>=4&&m.setW(M,A[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Hp[f.magFilter]||Pn,h.minFilter=Hp[f.minFilter]||Mi,h.wrapS=Gp[f.wrapS]||Wi,h.wrapT=Gp[f.wrapT]||Wi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==vn&&h.minFilter!==Pn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new ln(x);m.needsUpdate=!0,f(m)}),t.load(Ss.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ns(u,o),u.userData.mimeType=o.mimeType||G5(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Go,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zs,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[dt.KHR_MATERIALS_UNLIT]){let u=s[dt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Mn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=St);let h=r.alphaMode||Wh.OPAQUE;if(h===Wh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Nt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Nt){let u=r.emissiveFactor;a.emissive=new Ve().setRGB(u[0],u[1],u[2],Mn)}return r.emissiveTexture!==void 0&&o!==Nt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ns(u,r),t.associations.set(u,{materials:e}),r.extensions&&lr(s,u,r),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Wp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=H5(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Wp(new xt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?z5(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=l[d];if(m.mode===si.TRIANGLES||m.mode===si.TRIANGLE_STRIP||m.mode===si.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new s0(x,v):new ft(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===si.TRIANGLE_STRIP?p.geometry=Nh(p.geometry,T0):m.mode===si.TRIANGLE_FAN&&(p.geometry=Nh(p.geometry,jo));else if(m.mode===si.LINES)p=new $r(x,v);else if(m.mode===si.LINE_STRIP)p=new Zr(x,v);else if(m.mode===si.LINE_LOOP)p=new l0(x,v);else if(m.mode===si.POINTS)p=new h0(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&V5(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ns(p,r),m.extensions&&lr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];let f=new Kt;r.extensions&&lr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(ji.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Wr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ns(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new tt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new o0(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let v=0,y=f.length;v<y;v++){let _=f[v],C=d[v],A=g[v],S=x[v],w=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,C,A,S,w);if(M)for(let b=0;b<M.length;b++)p.push(M[b])}return new v0(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,W5)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Ho:l.length>1?h=new Kt:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ns(h,r),r.extensions&&lr(n,h,r),r.matrix!==void 0){let u=new tt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Kt;n.name&&(r.name=s.createUniqueName(n.name)),ns(r,n),n.extensions&&lr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Ln||f instanceof ln)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Rs[r.path]===Rs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Rs[r.path]){case Rs.weights:l=Yi;break;case Rs.rotation:l=Zi;break;case Rs.position:case Rs.scale:l=$i;break;default:n.itemSize===1?l=Yi:l=$i;break}let h=s.interpolation!==void 0?B5[s.interpolation]:zr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+Rs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Zi?pu:V0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X5(i,e,t){let n=e.attributes,s=new jn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=gu(uo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=gu(uo[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Wp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=mu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),ns(i,e),X5(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?k5(i,e.targets,t):i})}var H0=class extends Yr{constructor(){super();let e=new wn;e.deleteAttribute("uv");let t=new bt({side:cn}),n=new bt,s=new bs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ft(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new ft(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new ft(e,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new ft(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new ft(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ft(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new ft(e,fo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new ft(e,fo(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new ft(e,fo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new ft(e,fo(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new ft(e,fo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new ft(e,fo(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function fo(i){let e=new Nt;return e.color.setScalar(i),e}var is=Math.PI,ha=(...i)=>new N(...i),q5=()=>new lt,Y5=i=>i<=0?0:i>=1?1:i*i*i*(10+i*(-15+6*i)),ri=(i,e,t)=>Y5((i-e)/(t-e)),oi=(i,e=0,t=.6)=>new bt({color:i,metalness:e,roughness:t});function Cs(i,...e){let t=new Kt;return i.add(t),e.length&&t.position.set(...e),t}function Is(i,e,t,...n){let s=new ft(e,t);return i.add(s),n.length&&s.position.set(...n),s}function Ri(i,e,t,n,s,r,...o){return Is(i,new co(e,t,n,2,s),r,...o)}function En(i,e,t,n,s,r=n){let o=ha(...e),a=ha(...t),c=Is(i,new qt(r,n,o.distanceTo(a),24),s);return c.position.copy(o).lerp(a,.5),c.quaternion.setFromUnitVectors(ha(0,1,0),a.sub(o).normalize()),c}function _u(i,e,t,n,...s){return Is(i,new _s(e,t,10,64),n,...s)}function Z5(i){let e=document.createElement("canvas");e.width=e.height=768;let t=e.getContext("2d"),n=137,s=()=>(n=1664525*n+1013904223>>>0)/4294967296;t.fillStyle=i==="wood"?"#925631":i==="fruit"?"#759122":"#f6e1d4",t.fillRect(0,0,768,768);for(let o=0;o<3e4;o++){let a=s()*768,c=s()*768;t.fillStyle=s()>.48?"#542b13":"#fffccb",t.globalAlpha=s()*.22,i==="wood"&&t.fillRect(a,c,s()*166,1),i==="fruit"&&t.fillRect(a,c,s()*47,1),i==="skin"&&t.fillRect(a,c,2,2)}if(i==="fruit")for(let o=0;o<1700;o++){let a=s()*768,c=s()*768,l=.3+2.4*s()**5;t.fillStyle="#42210c",t.globalAlpha=s()*.85,t.beginPath(),t.ellipse(a,c,l*.86,l*1.05,s()*2,0,is*2),t.fill()}if(i==="fruit")for(let o=0;o<59;o++){let a=s()*768,c=s()*768;t.strokeStyle=o%2?"#461d0b":"#5d3517",t.globalAlpha=.14+s()*.51,t.lineWidth=.48+s()*1.63,t.beginPath(),t.moveTo(a,c);for(let l=1;l<16;l++)t.lineTo(a+l*s()*.44,c+l*(1+s()*.24));t.stroke()}let r=new An(e);return r.colorSpace=Mt,r}function po(i,e,t){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,10,64,64,64);r.addColorStop(0,"#160e0af2"),r.addColorStop(.43,"#26140390"),r.addColorStop(1,"#150f0800"),s.fillStyle=r,s.fillRect(0,0,128,128);let o=Is(i,new Ft(e*2,e*1.3),new Nt({map:new An(n),transparent:!0,depthWrite:!1}),0,t,0);return o.rotation.x=-is/2,o}var G0=class i{static async load(e,t){let n=Lp(),s=new k0,r=["film","pitcher","furador_de_coco","tasting_cup","ball_jar"],[o,a,c,l,h,u,f,...d]=await Promise.all([Wd(),fetch("assets/motion.json").then(p=>p.json()),...["miami-aerial","route","farm"].map(p=>new Js().loadAsync("assets/"+p+".jpg")),...["table","pores"].map(p=>new Js().loadAsync("assets/"+p+".webp")),...r.map(p=>s.loadAsync("assets/"+p+".glb"))]),g={};d[0].scene.traverse(p=>{p.isMesh&&(g[p.name]=p.geometry)}),g.originalCap=g.rosette,g.rosette=sa(g.rosette),g.underside=sa(g.underside);let x=Object.fromEntries(r.map((p,v)=>[p,d[v].scene])),m=new i(e,t,g,a,{...x,aerial:c,route:l,farm:h,walnut:u,grain:f,pack:o});return m.dynamics=Dp(await n,m),m}constructor(e,t,n,s,r){this.art=n,this.tracks=s,this.props=r,this.zone=0,this.focus=0,this.game=t,this.canvas=e,this.r=new i0({canvas:e,antialias:!1,powerPreference:"high-performance"});let o=this.r.getContext(),a=o.getExtension("WEBGL_debug_renderer_info");this.soft=!!(a&&/swiftshader|llvmpipe/i.test(o.getParameter(a.UNMASKED_RENDERER_WEBGL))),this.r.toneMapping=Jl,this.r.toneMappingExposure=.99,this.expose=Up(this.r),this.r.shadowMap.enabled=!this.soft,this.r.shadowMap.type=Kl,this.cam=new tn(36,.56,.01,300),this.scene=new Yr,this.weather=Id(this);let c=new Xr(this.r),l=new H0;this.scene.environment=c.fromScene(l,.028).texture,l.dispose(),c.dispose(),this.scene.environmentIntensity=.54;let h=new Qs(16770742,3.35),u=new Qs(16764551,2.41);this.sun=h,h.position.set(-3,4,-2),u.position.set(3,1,-4),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),h.shadow.bias=-36e-5,h.shadow.normalBias=.001,this.scene.add(h,h.target,u,new M0(16775663,13874589,1.25)),this.roots={};let f=oi(13027005,.97,.16),d=oi(12420162,.88,.28),g=oi(7960685,.77,.42),x=oi(16777215,.02,.41);Cp(x,r.walnut,r.grain),Pp(f);let m=oi(16777215,.015,.37);m.map=Z5("fruit"),m.bumpMap=m.map,m.bumpScale=32e-5,m.onBeforeCompile=V=>{V.vertexShader=`varying vec3 huskPos;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
huskPos=position;`),V.fragmentShader=`varying vec3 huskPos;
`+V.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
   `)};let p=(V,J,pe,be)=>{let ve=Cs(this.scene);return ve.visible=!1,this.roots[V]={root:ve,distance:J,height:pe,aim:be},ve};p("bay",1,1,0),p("orchard",1,1,0),p("drive",1,1,0),p("arrival",1,1,0),Pd(this);let v=this.pruner=gp({rod:En,wood:x,steel:f});this.bracts=N0();let y=new bt({vertexColors:!0,side:St,roughness:.87}),_=new bt({roughness:.73,side:St});_.onBeforeCompile=V=>{V.vertexShader=`varying vec3 cut;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cut=position;`),V.fragmentShader=`varying vec3 cut;
`+V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float a=atan(cut.z,cut.x), r=length(cut.xz)*1000.;
    float fibre=sin(43.*a+.22*r)+.65*sin(131.*a+.18*r)+.44*cos(351.*a+.09*r);
    float band=r+1.8*fibre+1.9*cos(9.*a)+1.2*sin(a*16.+r*.13);
    vec3 meat=mix(vec3(.56,.515,.364),vec3(.46,.57,.166),smoothstep(16.,31.,band));
    meat=mix(meat,vec3(.24,.34,.044),smoothstep(28.,42.,band));
    float scar=(1.-smoothstep(9.5,13.5,r+.77*fibre+.67*cos(11.*a)))*smoothstep(6.,10.,r)*(.5+.23*sin(7.*a));
    diffuseColor.rgb=mix(meat,vec3(.138,.052,.016),scar)*(.95+.066*fibre);
   `)},this.makeFruit=(V,J=!0)=>{let pe=Cs(V),be=Is(pe,n.fruit,m);be.castShadow=!0,be.receiveShadow=!0;let ve={};for(let ke of["fibres","husk","closed","bore","split"]){let ie=Is(pe,n[ke],["husk","fibres","closed"].includes(ke)?_:y);ie.visible=!["bore","split"].includes(ke),J&&(ie.visible=!1),ve[ke]=ie}if(J)for(let ke of["rosette","underside"])Is(pe,n[ke],ke==="rosette"?this.bracts:y,0,.133,0);return pe.userData=ve,pe};let C=new Kt,A=new Kt,S=[0,1,2].map(()=>{let V=Cs(C);return this.makeFruit(V).position.y=-.066,V}),w=_u(A,.101,.026,oi(3353377),0,-.28,.02);w.rotation.y=is/2,En(A,[-.09,-.28,.02],[.09,-.28,.02],.025,g);for(let V=0;V<12;V++){let J=V*is/6;En(w,[0,0,0],[.09*Math.cos(J),.09*Math.sin(J),0],.0035,g)}let M=Cs(A);Ri(M,.325,.022,.36,.011,g,0,-.075,0);for(let V of[-1,1])En(A,[V*.068,-.279,.02],[V*.107,-.085,-.101],.012,g),Ri(M,.013,.136,.48,.006,g,.188*V,-.008,0).rotation.z=-V*.38,Ri(M,.378,.121,.011,.005,g,0,-.011,.205*V).rotation.x=V*.44,En(M,[V*.216,.058,-.243],[V*.216,.058,.243],.007,f),En(M,[-.218,.058,V*.24],[.218,.058,V*.24],.007,f),En(A,[V*.072,-.28,.03],[V*.208,.07,-.71],.017,x),En(A,[V*.073,-.277,.03],[V*.13,-.078,.165],.012,g);let{cold:b,lid:I,ice:U}=qd(r.pack,{box:Ri,rod:En,metal:g,steel:f,mat:oi,shadow:po}),B=V=>{m.roughness=.47-.112*ri(V,.11,.92)};this.carrier={pack:r.pack,lid:I,ice:U,trough:M,pad:Np(M,{box:Ri,mat:oi}),tray:A,tyre:w,cold:b,nuts:S,fruitGroup:C,chill:B},vp(this,{rod:En,wood:x,mat:oi,shadow:po,skin:m});let k=p("unfold",3.5,.93,.42);zp(this,{box:Ri,metal:g,wood:x,rod:En,steel:f,shadow:po,mat:oi}),kp(this,{box:Ri,rod:En,tor:_u,mat:oi,steel:f});let $=Cs(k);this.foldingTable=$;let W=po(k,.582,-.0281);W.scale.set(1.23,1.16,1);let G=[],{gear:H,cover:de}=this.gear,z=[],L=[];for(let V of[-1,1]){let J=Cs($);z.push(J);for(let pe=0;pe<8;pe++)Ip(Ri(J,.099,.037,.31,.003,x,(pe-3.5)*.102,0,.158*V),pe,V);for(let pe of[-.28,.28])En(J,[pe-.025,0,0],[pe+.025,0,0],.013,d);for(let pe of[-.23,.23]){let be=Cs($,0,-.361,pe+V*.019);Ri(be,.048,.838,.036,.004,x),En(be,[0,0,-.027],[0,0,.027],.012,d),L.push([be,V]),G.push(po(k,.078,-.028))}}let ee=(Xn-.037-.03)/2,ne=.25,O=.79;for(let V=0;V<30;V++){let J=(ne+O)*.5;Ti(L[0][0].children[0].geometry,q5().setFromAxisAngle(ha(0,0,1),J))>ee+.03?ne=J:O=J}let q=(ne+O)/2;this.openTable=()=>{z[1].rotation.x=0,z[1].position.y=0,L.forEach(([V,J])=>{V.rotation.z=J*q,V.position.y=ee-.743,V.position.z=Math.sign(V.position.z)*.22+J*.019})},this.unfold=V=>{let J=V-Yn;$.parent!==k&&k.add($);let pe=ri(J,1.36,2.36),be=ri(J,2.34,3.01),ve=ri(J,.42,1.53),ke=this.turn.lift,ie=.126*ke,ue=.161*ke;this.aperture=.00135,this.setTable(J,ie,ue),k.add(H);let P=ha(0,wi,ro).applyQuaternion(this.truck.quaternion).add(this.truck.position),Ue=ri(V,.42,1.42),D=ri(J,1.34,2.24),X=1.231;H.position.set(P.x*(1-Ue)-1.17*D,P.y+(X-P.y)*ri(V,0,.52)-(X+.028)*ri(V,1.33,Yn),P.z*(1-Ue)+.075*Math.sin(is*Ue)),H.rotation.y=-is/2*(1-ri(V,.62,1.53)),de.rotation.x=-1.79*ri(J,0,.63),$.position.y=.234+.809*ve-.3*be+ie,$.position.z=.154*(1-pe),$.visible=J>=0,this.stageService(J,ie,ue),this.placeScene(!0),z[1].rotation.x=-is*(1-pe),z[1].position.y=.038*(1-pe),W.material.opacity=(.54+.38*be)*(1-.7*ke);let j=.419,xe=.024;L.forEach(([ge,R],T)=>{let K=ri(J,1.57,2.45);ge.rotation.z=R*(is/2+(q-is/2)*K),ge.position.y=-.051+(ee-.743+.051)*K,ge.position.z=Math.sign(ge.position.z)*(.048+.172*K)+R*.019,G[T].position.set(R*(j*Math.sin(q)-xe*Math.cos(q)),-.028,ge.position.z),G[T].material.opacity=be*(1-ke)})},Tp(this,{group:Cs,add:Is,mat:oi,box:Ri,rod:En,tor:_u,shadow:po,wood:x,steel:f,skin:m,setup:p,coir:y});for(let V of[A,b,$,H,v,this.roots.bench.root])V.traverse(J=>{!J.isMesh||J.material?.transparent||(J.castShadow=!0,J.receiveShadow=!0)});this.now=performance.now(),this.resize()}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;let n=this.soft?146e3:225e4;this.r.setPixelRatio(Math.min(2.5,devicePixelRatio,Math.sqrt(n/(e*t)))),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}prepare(e){let t=e==="bay",n=e==="orchard",s=e==="drive",r=e==="bench";this.roots.arrival.root.position.set(0,0,0),e==="orchard"&&this.unloadTruck(),this.scene.fog??=new zo(16771269,.018),this.mode=e;for(let[c,l]of Object.entries(this.roots))l.root.visible=c===e;if(!t&&!n&&!s){this.dressCurb();let c=this.roots.arrival.root;c.visible=!0,c.position.y=r?-Xn:0,e!=="arrival"&&this.park()}e==="bench"&&this.turn.reset(this.destination||0),this.placeScene(e==="bench"),this.cam.fov=36,this.cam.near=t?.007:n?.025:s||e==="arrival"?.125:r?.013:.045,this.cam.far=t?308:n?295:s?115:49,this.cam.updateProjectionMatrix(),this.scene.fog=new zo(16771269,t?.008:n?.018:s?.0071:.027);let o=t?16:n?2.5:r?.57:2.2,a=this.sun;Object.assign(a.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:.1,far:o*6+10}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=o*.00135,a.position.set(-o*1.3,o*2.1,-o*.92),a.intensity=t?3:3.28,r&&a.position.set(-1.04,1.35,.46),this.weather.sky.scale.setScalar(this.cam.far*.79)}show(e,t,n=0){this.time=t;let s=performance.now(),r=this.frameClock==null?(s-this.now)*.001:1/30;this.weather.clock.value=this.frameClock??this.weather.clock.value+Math.min(.15,r),this.now=s;let{height:o,distance:a,aim:c}=this.roots[e];if(this.cam.position.set(0,o,a*Math.max(1,.56/this.cam.aspect)),this.cam.lookAt(0,c,0),this.distance=a,this.aperture=e==="bay"?0:.0025,this[e](t,n),this.dynamics.step(e,t,r),e==="orchard"){let l=this.carrier.tray.parent.position.z;this.sun.target.position.set(0,.64,l),this.sun.position.set(-3.25,5.25,l-2.3)}else if(e==="drive"||e==="arrival"||e==="unfold"){let l=this.truck.position;if(this.sun.target.position.set(l.x,l.y,l.z),this.sun.position.copy(l).add(new N(-3.25,4.61,-2.3)),e==="unfold"){let h=ri(t,1,4);this.sun.target.position.multiplyScalar(1-h),this.sun.position.lerp(new N(-2.86,4.62,-2.024),h)}}else this.sun.target.position.set(0,0,0);this.weather.sky.position.copy(this.cam.position),this.expose?this.expose(this):this.r.render(this.scene,this.cam)}};var Et=i=>document.getElementById(i),At=Et("ask"),_i=Et("overlay"),mn=Et("game"),Ds=Et("models");Rp(_i,mn);var Ns=Du(Ds),pa=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Pi=["Morningside","Edgewater","Wynwood","Downtown","Brickell"],yu=["6\u20139 AM","12\u20133 PM","5\u20138 PM"],qp=["Elite Reserve","Single harvest"],$5=["Where in Miami shall we bring your harvest?","Shall we reserve four weekly harvests, or arrange a single delivery?","How many half gallons would you like at each delivery?","Where in Miami shall we meet you?","Which time of day suits you?","Whose name should we put on the delivery?","Would you like the fresh coconut meat as well?","Shall we reserve your harvest?","Your harvest begins.","Your selection is confirmed. No payment was taken."],wu='<span class="arrow">\u27F6</span>',K5=i=>'<svg viewBox="0 0 24 24"><path d="'+i+'"/></svg>',Ci=i=>"$"+(i/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),xo=i=>String(i).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ls=0,Qe=0,X0=0,mo=!1,Je,vu=[],Mu=0,Tu=["Home","Gym","Yoga studio"],ai=0,go=0,Au=()=>({destination:0,plan:0,qty:1,zone:1,time:0,name:"",phone:"",address:"",entrance:"",extra:!1,method:0,batch:""}),Vt="address",rs="review",ss=nr,j5={address:"Where shall <i>we meet?</i>",contact:"Who should <i>we text?</i>",entrance:"Where will you <i>enjoy it?</i>"};function Yp(){return Qe===5?{address:"What is the street address?",contact:"May we have your name and mobile for the arrival text?",entrance:"Is this for home, the gym, or your yoga studio?"}[Vt]:Qe===7?{review:"May we review your selection?",method:"Would you prefer Apple Pay or a card?",confirm:"Shall we complete your reservation?"}[rs]:$5[Qe]}var Ne=Au(),xi=0,q0=0,Eu=5e3,K0=()=>[29999,9999][Ne.plan]*Ne.qty,ua=()=>K0()+Eu*Number(Ne.extra),Ru=()=>Ne.qty===1?"1 jar":Ne.qty+" jars",W0=(i,e="next")=>'<button class="main" data-action="'+e+'">'+i+wu+"</button>",Ps=(i,e)=>"<small>"+i+"</small><h2>"+e+"</h2>";function Nn(i,e,t,n="",s=0){let r=document.createElement(n?"button":"div");r.className="tag",r.style.left=i+"%",r.style.top=e+"%",n?(r.type="button",r.dataset.action=n,r.dataset.i=s,r.innerHTML=Ep(t,n,s)):r.textContent=t,_i.append(r)}function Zp(i){if(!mo||!window.speechSynthesis)return;speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(i);e.lang="en-US",e.rate=.88,e.pitch=.95,e.voice=speechSynthesis.getVoices().find(t=>/Samantha|Ava|Serena|Aria/.test(t.name))||null,speechSynthesis.speak(e)}function $0(){for(let i of _i.querySelectorAll("button.tag")){let e=i.dataset.action;e==="destination"&&i.setAttribute("aria-pressed",String(+i.dataset.i===Ne.destination)),(e==="less"||e==="more")&&(i.disabled=e==="less"?Ne.qty===1:Ne.qty===12)}}function $p(){Et("left").innerHTML=K5(Qe===0?"M12 2 4 21l8-5 8 5Z":Qe===8?"M4 5v14M9 12l10-7v14Z":"M19 12H4m7-7-7 7 7 7"),Et("left").setAttribute("aria-label",Qe===0?"About Source Coco":Qe===8?"Previous choice":"Back"),Et("where").textContent=Qe===0?"Miami, FL":Qe<4?"Homestead":Pi[Ne.zone],Et("progress").innerHTML=Array.from({length:9},(i,e)=>'<b class="'+(e===Math.min(Qe,8)?"active":"")+'"></b>').join(""),Et("index").textContent=Qe===8?"Skip":Qe===9?"Receipt":"Journal"}var J5={open:"Opening",collect:"Collecting",sample:"Pouring the sample",taste:"Taste check",strain:"Straining into glass",full:"Ready to seal",seal:"Sealing",sealed:"Sealed"};function Q5(i){let e=Qe===9,t=xi;xi=wp(xi,i,e),t===xi&&(q0+=i);let{n,phase:s,jarFill:r}=B0(xi),o=Et("ritual"),a=n+"-"+s;if(o.dataset.key!==a&&(o.dataset.key=a,o.textContent=(["full","seal","sealed"].includes(s)?"64 fl oz":"Coconut "+(n+1)+" of 3")+" \xB7 "+J5[s]),e){s==="sealed"&&(go+=i,Je.destination=Ne.destination,Je.ending=go,o.textContent="64 fl oz \xB7 "+Tu[Ne.destination]);let l=go>=3.58;mn.classList.toggle("preparing",!l),l&&Et("confirmation")&&(Et("confirmation").hidden=!1)}let c=Et("models");c.dataset.phase=s,c.dataset.coconut=String(n+1),c.dataset.fill=r.toFixed(5),c.dataset.time=(xi+q0).toFixed(3),Je.mode!=="bench"&&(Je.zone=4,Je.destination=0,Je.prepare("bench")),Je.destination=Ne.destination,Ns.present("bench",xi,Ne,e,go)||Je.show("bench",xi,q0+go)}function fa(i){let e=++X0,t,n=0;function s(r){if(e===X0){if(document.hidden)t=void 0;else if(!t||r-t>=(Je.soft?65:16)){let o=t===void 0?0:Ns.delta(Math.min((r-t)*.001,.22));t=r,n+=o,i(n,o)}e===X0&&requestAnimationFrame(s)}}s(performance.now())}function bu(){let i=At.querySelector("form .main"),e=ai<Qi?"Setting the table\u2026":Je.turn.busy?["Returning home\u2026","Moving to the gym\u2026","Moving to the studio\u2026"][Ne.destination]:"";i.dataset.status!==e&&(i.dataset.status=e,i.disabled=!!e,e?i.textContent=e:i.innerHTML="Confirm handoff "+wu)}function e6(){Je.cutting=!1;let i=[6,7,9].includes(Qe);if(mn.dataset.decision=String(Qe),Et("ritual").hidden=!i,i||delete Et("ritual").dataset.key,Je.zone=Ne.zone,i)return Je.destination=Ne.destination,fa((t,n)=>Q5(n));if(Ns.hide(),Qe===5&&Vt==="entrance")return Ns.prime("open-0"),Je.turn.reset(ai>=Qi?Ne.destination:0),Je.turn.choose(Ne.destination),bu(),Je.prepare("unfold"),fa((t,n)=>{ai+=n,ai>=Qi&&(pa()?Je.turn.reset(Ne.destination):Je.turn.advance(Math.min(n,ai-Qi))),Je.show("unfold",ai),bu(),Ds.dataset.time=ai.toFixed(2)});let e=Qe===0?"bay":Qe<=4?"orchard":"drive";Je.prepare(e),fa((t,n)=>{Ds.dataset.time=t.toFixed(2),e==="drive"&&(ss+=n);let s=Qe===2?1:0;Je.focus+=(s-Je.focus)*(1-Math.exp(-n*4)),e==="drive"?Je.show(e,ss):(Je.lot=Qe===4?Ai(Ne.qty).at(-1):Ai(1)[0],Je.show(e,Qe===4?sr(Je.lot)+ws+t:0))})}function Kp(){if(_i.innerHTML="",At.className="",$p(),mn.className=Qe===0?"city":Qe===1?"plan":Qe===9?"finish":"steps",Qe===0)[[64,18],[69,32],[22,29],[61,46],[45,59]].forEach(([e,t],n)=>Nn(e,t,Pi[n],"zone",n)),At.innerHTML="<small>Private harvest &nbsp; \xB7 &nbsp; South Florida</small><h1>Where in <i>Miami?</i></h1><p>Choose your neighborhood to begin.</p>";else if(Qe===1)mn.className="spatial choose",Nn(27.5,60.5,"Elite Reserve \xB7 $299.99","plan",0),Nn(76,61,"Single \xB7 $99.99","plan",1),At.innerHTML=Ps("Your private harvest","Once or <i>weekly?</i>")+'<p>One 64 oz jar per delivery. Elite Reserve sets aside four weekly harvests for athletes and their families.</p><p class="fine">Morning priority \xB7 6\u20139 AM</p>';else if(Qe===2)Nn(20,17,"Fewer","less"),Nn(80,18,"More","more"),Nn(50,17.5,Ne.qty+" \xD7 64 fl oz"),At.innerHTML=Ps(qp[Ne.plan],"How many <i>jars?</i>")+W0("Reserve "+Ru()+" \xB7 "+Ci(K0()))+"<p>64 fl oz per jar "+(Ne.plan?"":"each week for 4 weeks")+"</p>";else if(Qe===4)Nn(23,17,"6\u20139 AM","time",0),Nn(77,19,"12\u20133 PM","time",1),Nn(21.7,68.5,"5\u20138 PM","time",2),At.innerHTML=Ps(Pi[Ne.zone]+" \xB7 On ice","What <i>time?</i>")+"<p>"+(Ne.plan?"Choose a delivery window.":"Your morning window has priority.")+"</p>";else if(Qe===5){At.className="delivery",Vt==="entrance"&&(Tu.forEach((t,n)=>Nn([18,48,79][n],n===1?20:17,t,"destination",n)),$0());let e={address:[["address","Street address \xB7 Building or unit","1200 Sample Ave"]],contact:[["name","Full name","Alex Rivera"],["phone","Mobile for arrival texts","305 555 0100"]],entrance:[["entrance","Handoff instructions \xB7 Optional","Main entrance"]]}[Vt].map(([t,n,s])=>`<label>${n}<input ${t==="entrance"?"":"required"} type="${t==="phone"?"tel":"text"}" data-key="${t}" maxlength="120" value="${xo(Ne[t])}" placeholder="${s}"></label>`).join("");At.innerHTML=Ps(Pi[Ne.zone]+" \xB7 "+yu[Ne.time],j5[Vt])+`<form novalidate autocomplete="off" class="actions"><div class="fields">${e}</div>
    <div class="warning" role="alert">Preview only \xB7 Use sample details</div>
    <button class="main">${Vt==="entrance"?"Confirm handoff":"Continue"} ${wu}</button></form>`}else Qe===6?(Nn(26,84,"Keep coconut meat \xB7 +"+Ci(Eu),"yes"),Nn(74,84,"Just the water","no"),At.innerHTML=Ps("One addition \xB7 8 oz","Fresh <i>coconut meat?</i>")):Qe===7?(At.className="payment",_i.insertAdjacentHTML("beforeend",'<div class="invoice">'+jp()+"</div>"),rs==="review"?At.innerHTML=Ps("Your selection","Review <i>your harvest.</i>")+W0("Continue \xB7 "+Ci(ua()),"review")+'<button class="alt" data-action="edit">Edit coconut meat</button>':rs==="method"?(Nn(27,81,"Apple Pay","method",0),Nn(75,81,"Card","method",1),At.innerHTML='<p class="fine">Choose a payment method for this preview.</p>'):At.innerHTML=Ps(Ne.method?"Card":"Apple Pay","Confirm <i>your order?</i>")+W0("Place demo order \xB7 "+Ci(ua()),"order")+'<p class="fine">No payment, SMS or reservation will be sent.</p>'):Qe===9&&(At.className="done",At.innerHTML='<div id="confirmation" hidden>'+Ps("Preview &nbsp; "+Ne.batch,"Sealed for <i>"+xo((Ne.name.split(" ")[0]||"you").slice(0,15))+".</i>")+"<p>"+Pi[Ne.zone]+" &nbsp; \xB7 &nbsp; "+yu[Ne.time]+" &nbsp; \xB7 &nbsp; "+Ci(ua())+'</p></div><div class="pending">Demo order confirmed \xB7 '+Ci(ua())+"</div>"+W0("View confirmation","receipt")+'<button class="alt" data-action="again">Order another</button>');$0(),Qe!==8&&e6()}function jp(){return`<div class="summary"><div><span>${Ne.qty} \xD7 ${qp[Ne.plan]}</span><span>${Ci(K0())}</span></div><div><span>${Pi[Ne.zone]} \xB7 ${Tu[Ne.destination]} \xB7 ${yu[Ne.time]}</span><span>Courier free</span></div>${Ne.extra?"<div><span>Coconut meat \xB7 8 oz</span><span>"+Ci(Eu)+"</span></div>":""}<div><span>Total</span><span>${Ci(ua())}</span></div></div>`}var da=Et("book"),t6=da.innerHTML;function Cu(i=!1){da.innerHTML=i?`<button id="dismiss">Close \xD7</button><small>Preview \xB7 ${Ne.batch}</small><h2>Delivery <i>details.</i></h2>${jp()}<p>${xo(Ne.name)} \xB7 ${xo(Ne.address)} \xB7 ${xo(Ne.entrance||"Main entrance")}<br>${Ne.method?"Card":"Apple Pay"} \xB7 ${Ru()} per delivery</p><p>In service, the courier would text ${xo(Ne.phone)} on arrival. Leave your rinsed jar for the next collection.</p>${Ne.plan?"":"<p>Reply by text to pause, skip a week or change your delivery time or address.</p>"}<p>Demo only. No order, charge or message was sent.</p><button class="main" data-action="again">Order another \u2192</button>`:t6,Et("dismiss").onclick=()=>da.close(),da.showModal()}function Jp(){if(pa()||!At.childNodes.length)return;let i=document.createElement("div");i.inert=!0,i.setAttribute("aria-hidden","true"),i.className=mn.className+" dismissing",i.dataset.decision=mn.dataset.decision||"";for(let e of[At,_i]){let t=e.cloneNode(!0);t.classList.add("old-"+e.id);let n=e.querySelectorAll("*"),s=t.querySelectorAll("*");for(let[r,o]of[e,...n].entries()){let a=getComputedStyle(o),c=r===0?t:s[r-1];for(let l of["font-size","line-height","bottom","padding","gap","display","opacity","width","height"])c.style.setProperty(l,a.getPropertyValue(l))}for(let r of[t,...t.querySelectorAll("*")])r.removeAttribute("id"),r.removeAttribute("data-action");i.append(t)}mn.append(i),i.animate([{opacity:1},{opacity:0,transform:"translateY(-7px)"}],{duration:210,easing:"ease-in-out"}).onfinish=()=>i.remove()}function Yt(i){Jp(),[6,7,9].includes(i)||Ns.hide(),i===0&&(Je.focus=0),i<6&&(xi=0,q0=0),i!==9&&(go=0,Je.ending=0),i<5&&(ai=0,Vt="address",ss=nr),i<7&&(rs="review"),X0++,Qe=i;for(let e of[At,_i])e.getAnimations().forEach(t=>t.cancel());Kp(),pa()||_i.querySelectorAll("button.tag").forEach((t,n)=>{let s={duration:430,delay:54*n,fill:"backwards",easing:"cubic-bezier(.2,.8,.2,1)"};t.animate([{opacity:0,scale:".78",translate:"0 10px"},{opacity:1,scale:"1",translate:"0 0"}],s)}),pa()||At.animate([{opacity:0,transform:"translateY(13px)"},{opacity:1,transform:"none"}],{duration:460,easing:"ease-out"}),Zp(Yp())}function Ii(i,e){Et("ritual").hidden=!0,Ls=i,Mu=Qe,vu=e,Qe=8,$p(),e1(0)}function Qp(){Ne.batch="#SC-MIA-"+crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4,"0").toUpperCase(),Yt(9)}var n6=[["bay",4.65,0,"Miami","Southbound"],["orchard",2.72,-2.72,"Homestead","The grove"]],Y0=()=>Ai(Ne.qty).flatMap(i=>[["orchard",i.offset+I0,-i.offset,"Homestead","The harvest",i],["orchard",Ji,I0,"Homestead","Through the grove"],["orchard",sr(i)-6.5,6.5+ws,"Homestead","On ice"]]);function Su(i=Nd){return ss=i,[["drive",i,0,Pi[Ne.zone],"From Homestead"]]}function i6(){let i=ss;ss=Math.max(nr,i);let e=Z0().slice(0,1);return i<ss&&e.unshift(["drive",ss-i,i,Pi[Ne.zone],"En route"]),Ii(5,e)}var Z0=()=>[["arrival",ei,0,Pi[Ne.zone],"At the entrance"],["unfold",Qi,0,Pi[Ne.zone],"Curbside"]];function e1(i){if(i>=vu.length)return Yt(Ls);let[e,t,n,s,r,o]=vu[i];o&&(Je.lot=o),Ls===1&&(Je.lot=Ai(1)[0]),Je.cutting=!!o,Jp(),delete mn.dataset.decision,mn.className="journey",At.className="",_i.innerHTML="",At.innerHTML="<small>"+r+"</small>",pa()||At.animate([{opacity:0},{opacity:1}],{duration:320}),Et("where").textContent=s,Je.zone=Ne.zone,e==="orchard"&&Ls===1&&(Je.focus=0),e==="arrival"&&(Je.approachAt=ss),Je.mode!==e&&Je.prepare(e),fa(a=>{if(a>=t)return e==="orchard"&&r==="On ice"&&Je.show(e,n+t),e1(i+1);if(e==="orchard"&&r==="On ice"){let l=a-2.84,h=Je.lot.extra+3,u=l<0?"Into the cooler":l>=.8*h?"Securing the lid":l%2.4<.49?"Into the cooler":"Pebble ice";At.firstChild?.textContent!==u&&(At.firstChild.textContent=u)}if(o){let h="Coconut "+(1+o.start+Math.max(0,Math.min(2+o.extra,Math.floor((a-io+so-.427)/so))))+" of "+o.total;At.firstChild?.textContent!==h&&(At.firstChild.textContent=h)}let c=e==="orchard"&&t===Ji?a*(6.5-2.61)/Ji:a;Ls===1&&Ns.present(e,n+c,Ne)||(Ls!==1&&Ns.hide(),Je.show(e,n+c))})}mn.addEventListener("input",i=>{i.target.dataset.key&&(Ne[i.target.dataset.key]=i.target.value)});mn.addEventListener("submit",i=>{i.preventDefault();let e={};Vt==="address"&&Ne.address.trim().length<4&&(e.address="Add the street address or building name."),Vt==="contact"&&(Ne.name.trim().length<2&&(e.name="Enter a name with at least two characters."),(Ne.phone.trim().length<7||Ne.phone.replace(/\D/g,"").length<3)&&(e.phone="Use seven characters with at least three digits."));let t=Object.keys(e)[0];if(t){At.querySelector(".warning").textContent=e[t],At.querySelector("[data-key="+t+"]").focus();return}if(Vt==="address")return Vt="contact",Yt(5);if(Vt==="contact")return Ne.name=Ne.name.trim(),Vt="entrance",ai=0,i6();if(ai>=Qi&&!Je.turn.busy)return Yt(6)});mn.addEventListener("click",i=>{let e=i.target.closest("button[data-action]");if(!e)return;let t=e.dataset.action,n=Number(e.dataset.i);if(t==="destination"){Ne.destination=n,Je.turn.choose(n),bu(),$0();return}if(t==="zone")return Ne.zone=n,Ns.prime("miami-"+n),Ii(1,n6);if(t==="plan")return Ne.plan=n,Ne.qty=1,Yt(2);if(t==="less"||t==="more"){Ne.qty=Math.min(12,Math.max(1,Ne.qty+(t==="less"?-1:1))),_i.querySelector("div.tag").textContent=Ne.qty+" \xD7 64 fl oz",At.querySelector(".main").firstChild.nodeValue="Reserve "+Ru()+" \xB7 "+Ci(K0()),$0(),i.detail===0&&e.disabled&&_i.querySelector("button:enabled")?.focus();return}if(t==="next"&&Qe===2)return Ii(4,Y0());if(t==="time")return Ne.time=n,Ii(5,Su());if(t==="yes"||t==="no")return Ne.extra=t==="yes",Yt(7);if(t==="review")return rs="method",Yt(7);if(t==="edit")return Yt(6);if(t==="method")return Ne.method=n,rs="confirm",Yt(7);if(t==="order")return Qp();if(t==="receipt")return Cu(!0);if(t==="again")return da.close(),Ne=Au(),Yt(0);Yt(Qe+1)});Et("left").onclick=()=>{if(Qe===0||Qe===9)return Cu(Qe===9);if(Qe===8)return Mu===5&&Ls===5&&(Vt="contact"),Yt(Mu);if(Qe===4)return Yt(2);if(Qe===6)return ai=Qi,Vt="entrance",Yt(5);if(Qe===5&&Vt!=="address")return Vt=Vt==="entrance"?"contact":"address",Yt(5);if(Qe===7&&rs!=="review")return rs=rs==="confirm"?"method":"review",Yt(7);Yt(Qe-1)};Et("index").onclick=()=>Qe===8?Yt(Ls):Cu(Qe===9);Et("sound").onclick=()=>{mo=!mo,Et("sound").setAttribute("aria-pressed",mo),Et("sound").setAttribute("aria-label",mo?"Mute voice":"Enable voice"),mo?Zp(Yp()):window.speechSynthesis?.cancel()};async function s6(){try{Je=await G0.load(Ds,mn),new ResizeObserver(()=>Je.resize()).observe(document.body),Et("loading").remove(),mn.hidden=!1,Je.resize();let i=new URLSearchParams(location.search).get("scene");if(i==="sample"){mn.hidden=!0,Je.zone=4,Je.lot=Ai(1)[0],Je.prepare("bench");let e=document.createElement("div");e.id="reviewBar",e.innerHTML='<button id="toggle" aria-label="Pause">\u2161</button><input aria-label="Preparation timeline" type="range" id="scrub" min="0" step=".01"><button id="again">Replay</button>',document.body.appendChild(e);let t=Et("scrub"),n=Et("toggle"),s=cr,r=!0,o=!0;t.max=ts;let a=c=>{r=c,n.textContent=c?"\u2161":"\u25B6",n.setAttribute("aria-label",c?"Pause":"Play")};return n.onclick=()=>{s>=ts&&(s=cr),a(!r)},Et("again").onclick=()=>{s=cr,a(!0)},t.oninput=()=>{a(!1),s=+t.value,o=!0},window.addEventListener("resize",()=>{o=!0}),fa((c,l)=>{if(!r&&!o)return;s=Math.min(ts,s+(r?l:0)),Je.show("bench",s);let h=B0(s);Ds.dataset.phase=h.phase,Ds.dataset.coconut=h.n+1,t.value=s,o=!1,s>=ts&&a(!1)})}if(["grove","harvest","packing","drive","curbside","taste","transfer","handoff","places","home","gym","yoga"].includes(i))return Ne={...Au(),zone:4,plan:1,address:"1200 Sample Ave",name:"Alex",phone:"305 555 0100"},i==="packing"?(Ne.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get("qty"))||3))),Je.lot=Ai(Ne.qty).at(-1),Ii(4,Y0().slice(-1))):i==="harvest"?(Ne.qty=Math.min(12,Math.max(1,Math.floor(Number(new URLSearchParams(location.search).get("qty"))||1))),Qe=2,Je.focus=1,Ii(4,Y0())):["home","gym","yoga"].includes(i)?(Ne.destination=["home","gym","yoga"].indexOf(i),xi=ts-2.34,Qp()):i==="places"?(Vt="entrance",ai=Qi,Yt(5)):i==="handoff"?(Vt="entrance",Ii(5,Z0().slice(0,1))):i==="transfer"?(Vt="entrance",Je.lot=Ai(1)[0],Ii(6,[...Y0().slice(-2),...Su(nr),...Z0()])):i==="taste"?(Vt="entrance",xi=cr,Yt(6)):i==="curbside"?(Vt="entrance",Ii(6,Z0())):i==="drive"?Ii(5,Su()):Yt(1);Kp()}catch(i){console.error(i),mn.hidden=!0;let e=document.createElement("section");e.id="failure",e.innerHTML="<h2>Source <i>Coco</i></h2><p>Open this journey in a browser with WebGL 2 enabled.</p><button>Try again</button>",e.querySelector("button").onclick=()=>location.reload(),Et("loading")?.remove(),document.body.append(e)}}Ds.addEventListener("webglcontextlost",i=>i.preventDefault());Ds.addEventListener("webglcontextrestored",()=>Je?.resize());s6();})();
