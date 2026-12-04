(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Am=0,vd=1,Rm=2;var xd=1,Cm=2,Ci=3,Zi=0,gn=1,Zn=2,mi=0,$i=1,an=2,yd=3,Md=4,Pm=5,xs=100,Im=101,Lm=102,Dm=103,Um=104,Fm=200,Nm=201,Om=202,Bm=203,kl=204,zl=205,km=206,zm=207,Hm=208,Vm=209,Gm=210,Wm=211,Xm=212,qm=213,Ym=214,pc=0,mc=1,gc=2,Ks=3,_c=4,vc=5,xc=6,yc=7,Sd=0,Zm=1,$m=2,Qi=0,Mc=1,Sc=2,bc=3,jr=4,Ec=5,Tc=6,wc=7;var bd=300,ir=301,sr=302,Ac=303,Rc=304,Uo=306,Hl=1e3,vs=1001,Vl=1002,Yn=1003,Jm=1004;var Fo=1005;var di=1006,Cc=1007;var Ts=1008;var gi=1009,Ed=1010,Td=1011,Qr=1012,Pc=1013,ws=1014,Pi=1015,$n=1016,Ic=1017,Lc=1018,ta=1020,wd=35902,Ad=35899,Rd=1021,Cd=1022,Jn=1023,Br=1026,ea=1027,Pd=1028,Dc=1029,Id=1030,Uc=1031;var Fc=1033,No=33776,Oo=33777,Bo=33778,ko=33779,Nc=35840,Oc=35841,Bc=35842,kc=35843,zc=36196,Hc=37492,Vc=37496,Gc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,$c=37814,Jc=37815,Kc=37816,jc=37817,Qc=37818,th=37819,eh=37820,nh=37821,ih=36492,sh=36494,rh=36495,ah=36283,oh=36284,lh=36285,ch=36286;var Qa=2300,Gl=2301,Bl=2302,ad=2400,od=2401,ld=2402;var Km=3200,jm=3201;var Ld=0,Qm=1,ts="",Ln="srgb",js="srgb-linear",to="linear",he="srgb";var $s=7680;var cd=519,tg=512,eg=513,ng=514,Dd=515,ig=516,sg=517,rg=518,ag=519,Wl=35044,hh=35048;var Ud="300 es",ui=2e3,eo=2001;var Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jp=1234567,$a=Math.PI/180,kr=180/Math.PI;function Ei(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function Fd(n,t){return(n%t+t)%t}function _v(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function vv(n,t,e){return n!==t?(e-n)/(t-n):0}function Ja(n,t,e){return(1-e)*n+e*t}function xv(n,t,e,i){return Ja(n,t,1-Math.exp(-e*i))}function yv(n,t=1){return t-Math.abs(Fd(n,t*2)-t)}function Mv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sv(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function bv(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ev(n,t){return n+Math.random()*(t-n)}function Tv(n){return n*(.5-Math.random())}function wv(n){n!==void 0&&(Jp=n);let t=Jp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Av(n){return n*$a}function Rv(n){return n*kr}function Cv(n){return(n&n-1)===0&&n!==0}function Pv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Iv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Lv(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var rr={DEG2RAD:$a,RAD2DEG:kr,generateUUID:Ei,clamp:jt,euclideanModulo:Fd,mapLinear:_v,inverseLerp:vv,lerp:Ja,damp:xv,pingpong:yv,smoothstep:Mv,smootherstep:Sv,randInt:bv,randFloat:Ev,randFloatSpread:Tv,seededRandom:wv,degToRad:Av,radToDeg:Rv,isPowerOfTwo:Cv,ceilPowerOfTwo:Pv,floorPowerOfTwo:Iv,setQuaternionFromProperEuler:Lv,normalize:pe,denormalize:hi},nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ki=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*_,T=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let C=Math.sqrt(S),A=Math.atan2(C,f*T);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let x=o*T;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Du.copy(this).projectOnVector(t),this.sub(Du)}reflect(t){return this.sub(Du.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Du=new R,Kp=new Ki,Yt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],m=s[3],f=s[6],T=s[1],S=s[4],x=s[7],C=s[2],A=s[5],I=s[8];return r[0]=a*_+o*T+l*C,r[3]=a*m+o*S+l*A,r[6]=a*f+o*x+l*I,r[1]=c*_+h*T+u*C,r[4]=c*m+h*S+u*A,r[7]=c*f+h*x+u*I,r[2]=d*_+p*T+g*C,r[5]=d*m+p*S+g*A,r[8]=d*f+p*x+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Uu.makeScale(t,e)),this}rotate(t){return this.premultiply(Uu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uu=new Yt;function Nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function og(){let n=no("canvas");return n.style.display="block",n}var jp={};function zr(n){n in jp||(jp[n]=!0,console.warn(n))}function lg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Qp=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tm=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dv(){let n={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[js]:{primaries:t,whitePoint:i,transfer:to,toXYZ:Qp,fromXYZ:tm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Qp,fromXYZ:tm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var ne=Dv();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,Xl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=no("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uv=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fu(s[a].image)):r.push(Fu(s[a]))}else r=Fu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fv=0,Nu=new R,Sn=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=vs,s=vs,r=di,a=Ts,o=Jn,l=gi,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=Ei(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nu).x}get height(){return this.source.getSize(Nu).y}get depth(){return this.source.getSize(Nu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hl:t.x=t.x-Math.floor(t.x);break;case vs:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hl:t.y=t.y-Math.floor(t.y);break;case vs:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=bd;Sn.DEFAULT_ANISOTROPY=1;var me=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(p+1)/2,C=(f+1)/2,A=(h+d)/4,I=(u+_)/4,U=(g+m)/4;return S>x&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=I/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=I/r,s=U/r),this.set(i,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-_)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Sn(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(t.matrixWorld),this.union(dl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(za),fl.subVectors(this.max,za),Sr.subVectors(t.a,za),br.subVectors(t.b,za),Er.subVectors(t.c,za),ds.subVectors(br,Sr),fs.subVectors(Er,br),Xs.subVectors(Sr,Er);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Xs.z,Xs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Xs.z,0,-Xs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Xs.y,Xs.x,0];return!Ou(e,Sr,br,Er,fl)||(e=[1,0,0,0,1,0,0,0,1],!Ou(e,Sr,br,Er,fl))?!1:(pl.crossVectors(ds,fs),e=[pl.x,pl.y,pl.z],Ou(e,Sr,br,Er,fl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new R,new R,new R,new R,new R,new R,new R,new R],oi=new R,dl=new ys,Sr=new R,br=new R,Er=new R,ds=new R,fs=new R,Xs=new R,za=new R,fl=new R,pl=new R,qs=new R;function Ou(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qs.fromArray(n,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=i.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Nv=new ys,Ha=new R,Bu=new R,Qs=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ha,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(Bu)),this.expandByPoint(Ha.copy(t.center).sub(Bu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vi=new R,ku=new R,ml=new R,ps=new R,zu=new R,gl=new R,Hu=new R,Vr=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ku.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),ps.copy(this.origin).sub(ku);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ml),o=ps.dot(this.direction),l=-ps.dot(ml),c=ps.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ku).addScaledVector(ml,d),p}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,i,s,r){zu.subVectors(e,t),gl.subVectors(i,t),Hu.crossVectors(zu,gl);let a=this.direction.dot(Hu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ps.subVectors(this.origin,t);let l=o*this.direction.dot(gl.crossVectors(ps,gl));if(l<0)return null;let c=o*this.direction.dot(zu.cross(ps));if(c<0||l+c>a)return null;let h=-o*ps.dot(Hu);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Se=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Tr.setFromMatrixColumn(t,0).length(),r=1/Tr.setFromMatrixColumn(t,1).length(),a=1/Tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ov,t,Bv)}lookAt(t,e,i){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ms.crossVectors(i,Pn),ms.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ms.crossVectors(i,Pn)),ms.normalize(),_l.crossVectors(Pn,ms),s[0]=ms.x,s[4]=_l.x,s[8]=Pn.x,s[1]=ms.y,s[5]=_l.y,s[9]=Pn.y,s[2]=ms.z,s[6]=_l.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],m=i[10],f=i[14],T=i[3],S=i[7],x=i[11],C=i[15],A=s[0],I=s[4],U=s[8],b=s[12],M=s[1],P=s[5],k=s[9],V=s[13],q=s[2],X=s[6],W=s[10],et=s[14],H=s[3],ht=s[7],mt=s[11],xt=s[15];return r[0]=a*A+o*M+l*q+c*H,r[4]=a*I+o*P+l*X+c*ht,r[8]=a*U+o*k+l*W+c*mt,r[12]=a*b+o*V+l*et+c*xt,r[1]=h*A+u*M+d*q+p*H,r[5]=h*I+u*P+d*X+p*ht,r[9]=h*U+u*k+d*W+p*mt,r[13]=h*b+u*V+d*et+p*xt,r[2]=g*A+_*M+m*q+f*H,r[6]=g*I+_*P+m*X+f*ht,r[10]=g*U+_*k+m*W+f*mt,r[14]=g*b+_*V+m*et+f*xt,r[3]=T*A+S*M+x*q+C*H,r[7]=T*I+S*P+x*X+C*ht,r[11]=T*U+S*k+x*W+C*mt,r[15]=T*b+S*V+x*et+C*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],T=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,C=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=e*T+i*S+s*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=T*I,t[1]=(_*d*r-u*m*r-_*s*p+i*m*p+u*s*f-i*d*f)*I,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*f+i*l*f)*I,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*I,t[4]=S*I,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*I,t[8]=x*I,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*f-e*u*f)*I,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*f+e*o*f)*I,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*I,t[12]=C*I,t[13]=(h*_*s-g*u*s+g*i*d-e*_*d-h*i*m+e*u*m)*I,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,T=l*c,S=l*h,x=l*u,C=i.x,A=i.y,I=i.z;return s[0]=(1-(_+f))*C,s[1]=(p+x)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+f))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+S)*I,s[9]=(m-T)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),o=Tr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);let c=1/r,h=1/a,u=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===ui)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===eo)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===ui)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===eo)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Tr=new R,li=new Se,Ov=new R(0,0,0),Bv=new R(1,1,1),ms=new R,_l=new R,Pn=new R,em=new Se,nm=new Ki,fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return em.makeRotationFromQuaternion(t),this.setFromRotationMatrix(em,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nm.setFromEuler(this),this.setFromQuaternion(nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kv=0,im=new R,wr=new Ki,Gi=new Se,vl=new R,Va=new R,zv=new R,Hv=new Ki,sm=new R(1,0,0),rm=new R(0,1,0),am=new R(0,0,1),om={type:"added"},Vv={type:"removed"},Ar={type:"childadded",child:null},Vu={type:"childremoved",child:null},hn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new fi,i=new Ki,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Yt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.multiply(wr),this}rotateOnWorldAxis(t,e){return wr.setFromAxisAngle(t,e),this.quaternion.premultiply(wr),this}rotateX(t){return this.rotateOnAxis(sm,t)}rotateY(t){return this.rotateOnAxis(rm,t)}rotateZ(t){return this.rotateOnAxis(am,t)}translateOnAxis(t,e){return im.copy(t).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sm,t)}translateY(t){return this.translateOnAxis(rm,t)}translateZ(t){return this.translateOnAxis(am,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?vl.copy(t):vl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Va,vl,this.up):Gi.lookAt(vl,Va,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(Gi),this.quaternion.premultiply(wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(om),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vv),Vu.child=t,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(om),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,zv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,Hv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new R(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new R,Wi=new R,Gu=new R,Xi=new R,Rr=new R,Cr=new R,lm=new R,Wu=new R,Xu=new R,qu=new R,Yu=new me,Zu=new me,$u=new me,qi=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ci.subVectors(s,e),Wi.subVectors(i,e),Gu.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Wi),l=ci.dot(Gu),c=Wi.dot(Wi),h=Wi.dot(Gu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Yu.setScalar(0),Zu.setScalar(0),$u.setScalar(0),Yu.fromBufferAttribute(t,e),Zu.fromBufferAttribute(t,i),$u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yu,r.x),a.addScaledVector(Zu,r.y),a.addScaledVector($u,r.z),a}static isFrontFacing(t,e,i,s){return ci.subVectors(i,e),Wi.subVectors(t,e),ci.cross(Wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ci.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Rr.subVectors(s,i),Cr.subVectors(r,i),Wu.subVectors(t,i);let l=Rr.dot(Wu),c=Cr.dot(Wu);if(l<=0&&c<=0)return e.copy(i);Xu.subVectors(t,s);let h=Rr.dot(Xu),u=Cr.dot(Xu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Rr,a);qu.subVectors(t,r);let p=Rr.dot(qu),g=Cr.dot(qu);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Cr,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return lm.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(lm,o);let f=1/(m+_+d);return a=_*f,o=d*f,e.copy(i).addScaledVector(Rr,a).addScaledVector(Cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},xl={h:0,s:0,l:0};function Ju(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Fd(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ju(a,r,t+1/3),this.g=Ju(a,r,t),this.b=Ju(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=cg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return ne.workingToColorSpace(ln.copy(this),t),Math.round(jt(ln.r*255,0,255))*65536+Math.round(jt(ln.g*255,0,255))*256+Math.round(jt(ln.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ln){ne.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(xl);let i=Ja(gs.h,xl.h,e),s=Ja(gs.s,xl.s,e),r=Ja(gs.l,xl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new zt;zt.NAMES=cg;var Gv=0,Ti=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=$i,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$s,this.stencilZFail=$s,this.stencilZPass=$s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==kl&&(i.blendSrc=this.blendSrc),this.blendDst!==zl&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wi=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new R,yl=new nt,Wv=0,en=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wl,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)yl.fromBufferAttribute(this,e),yl.applyMatrix3(t),this.setXY(e,yl.x,yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var so=class extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ro=class extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}},Xv=0,qn=new Se,Ku=new hn,Pr=new R,In=new ys,Ga=new ys,Qe=new R,Pe=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return Ku.lookAt(t),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(In.min,Ga.min),In.expandByPoint(Qe),Qe.addVectors(In.max,Ga.max),In.expandByPoint(Qe)):(In.expandByPoint(Ga.min),In.expandByPoint(Ga.max))}In.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(t,c),Qe.add(Pr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<i.count;U++)o[U]=new R,l[U]=new R;let c=new R,h=new R,u=new R,d=new nt,p=new nt,g=new nt,_=new R,m=new R;function f(U,b,M){c.fromBufferAttribute(i,U),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[U].add(_),o[b].add(_),o[M].add(_),l[U].add(m),l[b].add(m),l[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,b=T.length;U<b;++U){let M=T[U],P=M.start,k=M.count;for(let V=P,q=P+k;V<q;V+=3)f(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new R,x=new R,C=new R,A=new R;function I(U){C.fromBufferAttribute(s,U),A.copy(C);let b=o[U];S.copy(b),S.sub(C.multiplyScalar(C.dot(b))).normalize(),x.crossVectors(A,b);let P=x.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,P)}for(let U=0,b=T.length;U<b;++U){let M=T[U],P=M.start,k=M.count;for(let V=P,q=P+k;V<q;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new en(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cm=new Se,Ys=new Vr,Ml=new Qs,hm=new R,Sl=new R,bl=new R,El=new R,ju=new R,Tl=new R,um=new R,wl=new R,be=class extends hn{constructor(t=new Pe,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ju.fromBufferAttribute(u,t),a?Tl.addScaledVector(ju,h):Tl.addScaledVector(ju.sub(e),h))}e.add(Tl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(Ml.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Ml,hm)===null||Ys.origin.distanceToSquared(hm)>(t.far-t.near)**2))&&(cm.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(cm),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,C=S;x<C;x+=3){let A=o.getX(x),I=o.getX(x+1),U=o.getX(x+2);s=Al(this,f,t,i,c,h,u,A,I,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let T=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=Al(this,a,t,i,c,h,u,T,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=a[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=T,C=S;x<C;x+=3){let A=x,I=x+1,U=x+2;s=Al(this,f,t,i,c,h,u,A,I,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let T=m,S=m+1,x=m+2;s=Al(this,a,t,i,c,h,u,T,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qv(n,t,e,i,s,r,a,o){let l;if(t.side===gn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Zi,o),l===null)return null;wl.copy(o),wl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(wl);return c<e.near||c>e.far?null:{distance:c,point:wl.clone(),object:n}}function Al(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Sl),n.getVertexPosition(l,bl),n.getVertexPosition(c,El);let h=qv(n,t,e,i,Sl,bl,El,um);if(h){let u=new R;qi.getBarycoord(um,Sl,bl,El,u),s&&(h.uv=qi.getInterpolatedAttribute(s,o,l,c,u,new nt)),r&&(h.uv1=qi.getInterpolatedAttribute(r,o,l,c,u,new nt)),a&&(h.normal=qi.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};qi.getNormal(Sl,bl,El,d.normal),h.face=d,h.barycoord=u}return h}var pi=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(_,m,f,T,S,x,C,A,I,U,b){let M=x/I,P=C/U,k=x/2,V=C/2,q=A/2,X=I+1,W=U+1,et=0,H=0,ht=new R;for(let mt=0;mt<W;mt++){let xt=mt*P-V;for(let bt=0;bt<X;bt++){let $t=bt*M-k;ht[_]=$t*T,ht[m]=xt*S,ht[f]=q,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[m]=0,ht[f]=A>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(bt/I),u.push(1-mt/U),et+=1}}for(let mt=0;mt<U;mt++)for(let xt=0;xt<I;xt++){let bt=d+xt+X*mt,$t=d+xt+X*(mt+1),ae=d+(xt+1)+X*(mt+1),Kt=d+(xt+1)+X*mt;l.push(bt,$t,Kt),l.push($t,ae,Kt),H+=6}o.addGroup(p,H,b),p+=H,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Yv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Od(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var es={clone:ar,merge:un},Zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$v=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ve=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zv,this.fragmentShader=$v,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Yv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ao=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_s=new R,dm=new nt,fm=new nt,rn=class extends ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,dm,fm),e.subVectors(fm,dm)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($a*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ir=-90,Lr=1,Zl=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new rn(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let a=new rn(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new rn(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new rn(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new rn(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},oo=class extends Sn{constructor(t=[],e=ir,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:mi});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=di),new Zl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},tn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jv={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var lo=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new R,co=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),i=pe(i,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ai=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Wa=new R,Ur=new R,Fr=new R,Nr=new nt,Xa=new nt,hg=new Se,Rl=new R,qa=new R,Cl=new R,pm=new nt,Qu=new nt,mm=new nt,ji=class extends hn{constructor(t=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jl(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new co(i,3,0,!1)),Dr.setAttribute("uv",new co(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),hg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Fr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Pl(Rl.set(-.5,-.5,0),Fr,a,Ur,s,r),Pl(qa.set(.5,-.5,0),Fr,a,Ur,s,r),Pl(Cl.set(.5,.5,0),Fr,a,Ur,s,r),pm.set(0,0),Qu.set(1,0),mm.set(1,1);let o=t.ray.intersectTriangle(Rl,qa,Cl,!1,Wa);if(o===null&&(Pl(qa.set(-.5,.5,0),Fr,a,Ur,s,r),Qu.set(0,1),o=t.ray.intersectTriangle(Rl,Cl,qa,!1,Wa),o===null))return;let l=t.ray.origin.distanceTo(Wa);l<t.near||l>t.far||e.push({distance:l,point:Wa.clone(),uv:qi.getInterpolation(Wa,Rl,qa,Cl,pm,Qu,mm,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Pl(n,t,e,i,s,r){Nr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Xa.x=r*Nr.x-s*Nr.y,Xa.y=s*Nr.x+r*Nr.y):Xa.copy(Nr),n.copy(t),n.x+=Xa.x,n.y+=Xa.y,n.applyMatrix4(hg)}var td=new R,Kv=new R,jv=new Yt,bi=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=td.subVectors(i,e).cross(Kv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(td),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jv.getNormalMatrix(t),s=this.coplanarPoint(td).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new Qs,Qv=new nt(.5,.5),Il=new R,Xr=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],T=r[12],S=r[13],x=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,f-g,C-T).normalize(),s[1].setComponents(c+a,p+h,f+g,C+T).normalize(),s[2].setComponents(c+o,p+u,f+_,C+S).normalize(),s[3].setComponents(c-o,p-u,f-_,C-S).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,p-d,f-m,C-x).normalize();else if(s[4].setComponents(c-l,p-d,f-m,C-x).normalize(),e===ui)s[5].setComponents(c+l,p+d,f+m,C+x).normalize();else if(e===eo)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=Qv.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Il.x=s.normal.x>0?t.max.x:t.min.x,Il.y=s.normal.y>0?t.max.y:t.min.y,Il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tr=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gm=new Se,hd=new Vr,Ll=new Qs,Dl=new R,Ri=class extends hn{constructor(t=new Pe,e=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;gm.copy(s).invert(),hd.copy(t.ray).applyMatrix4(gm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,_=p;g<_;g++){let m=c.getX(g);Dl.fromBufferAttribute(u,m),_m(Dl,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p;g<_;g++)Dl.fromBufferAttribute(u,g),_m(Dl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _m(n,t,e,i,s,r,a){let o=hd.distanceSqToPoint(n);if(o<e){let l=new R;hd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ho=class extends Sn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},uo=class extends Sn{constructor(t,e,i=ws,s,r,a,o=Yn,l=Yn,c,h=Br,u=1){if(h!==Br&&h!==ea)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fo=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,s=[],r=[],a=[],o=new R,l=new Se;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qr=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends qr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ul=new R,ed=new Bd,nd=new Bd,id=new Bd,Yr=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ul.subVectors(s[0],s[1]).add(s[0]),c=Ul);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ed.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),nd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),id.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),id.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ed.calc(l),nd.calc(l),id.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vm(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function tx(n,t){let e=1-n;return e*e*t}function ex(n,t){return 2*(1-n)*n*t}function nx(n,t){return n*n*t}function Ka(n,t,e,i){return tx(n,t)+ex(n,e)+nx(n,i)}function ix(n,t){let e=1-n;return e*e*e*t}function sx(n,t){let e=1-n;return 3*e*e*n*t}function rx(n,t){return 3*(1-n)*n*n*t}function ax(n,t){return n*n*n*t}function ja(n,t,e,i,s){return ix(n,t)+sx(n,e)+rx(n,i)+ax(n,s)}var po=class extends Dn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ja(t,s.x,r.x,a.x,o.x),ja(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jl=class extends Dn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ja(t,s.x,r.x,a.x,o.x),ja(t,s.y,r.y,a.y,o.y),ja(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends Dn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Dn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},go=class extends Dn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(t,s.x,r.x,a.x),Ka(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends Dn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(t,s.x,r.x,a.x),Ka(t,s.y,r.y,a.y),Ka(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(vm(o,l.x,c.x,h.x,u.x),vm(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:Yr,CubicBezierCurve:po,CubicBezierCurve3:jl,EllipseCurve:qr,LineCurve:mo,LineCurve3:Ql,QuadraticBezierCurve:go,QuadraticBezierCurve3:_o,SplineCurve:vo}),ec=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new tc[s.type]().fromJSON(s))}return this}},xo=class extends ec{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new mo(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new go(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new po(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new qr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zr=class extends xo{constructor(t){super(t),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new xo().fromJSON(s))}return this}};function ox(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ug(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=dx(n,t,r,e)),n.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let p=n[d],g=n[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return yo(r,a,e,o,l,c,0),a}function ug(n,t,e,i,s){let r;if(s===bx(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=xm(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=xm(a/i|0,n[a],n[a+1],r);return r&&$r(r,r.next)&&(So(r),r=r.next),r}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&($r(e,e.next)||Ne(e.prev,e,e.next)===0)){if(So(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&_x(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?cx(n,i,s,r):lx(n)){t.push(l.i,n.i,c.i),So(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=hx(er(n),t),yo(n,t,e,i,s,r,2)):a===2&&ux(n,t,e,i,s,r):yo(er(n),t,e,i,s,r,1);break}}}function lx(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Za(s,o,r,l,a,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cx(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),f=ud(p,g,t,e,i),T=ud(_,m,t,e,i),S=n.prevZ,x=n.nextZ;for(;S&&S.z>=f&&x&&x.z<=T;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Za(o,h,l,u,c,d,S.x,S.y)&&Ne(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Za(o,h,l,u,c,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Za(o,h,l,u,c,d,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=T;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Za(o,h,l,u,c,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function hx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!$r(i,s)&&fg(i,e,e.next,s)&&Mo(i,s)&&Mo(s,i)&&(t.push(i.i,e.i,s.i),So(e),So(e.next),e=n=s),e=e.next}while(e!==n);return er(e)}function ux(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yx(a,o)){let l=pg(a,o);a=er(a,a.next),l=er(l,l.next),yo(a,t,e,i,s,r,0),yo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dx(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=ug(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(xx(c))}s.sort(fx);for(let r=0;r<s.length;r++)e=px(s[r],e);return e}function fx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function px(n,t){let e=mx(n,t);if(!e)return t;let i=pg(e,n);return er(i,i.next),er(e,e.next)}function mx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if($r(n,e))return e;do{if($r(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&dg(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Mo(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&gx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function gx(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function _x(n,t,e,i){let s=n;do s.z===0&&(s.z=ud(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function ud(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function dg(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Za(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&dg(n,t,e,i,s,r,a,o)}function yx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Mx(n,t)&&(Mo(n,t)&&Mo(t,n)&&Sx(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||$r(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $r(n,t){return n.x===t.x&&n.y===t.y}function fg(n,t,e,i){let s=Nl(Ne(n,t,e)),r=Nl(Ne(n,t,i)),a=Nl(Ne(e,i,n)),o=Nl(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Fl(n,e,t)||r===0&&Fl(n,i,t)||a===0&&Fl(e,n,i)||o===0&&Fl(e,t,i))}function Fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Nl(n){return n>0?1:n<0?-1:0}function Mx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Mo(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Sx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pg(n,t){let e=dd(n.i,n.x,n.y),i=dd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xm(n,t,e,i){let s=dd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function So(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function dd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bx(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var fd=class{static triangulate(t,e,i=2){return ox(t,e,i)}},Js=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ym(t),Mm(i,t);let a=t.length;e.forEach(ym);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Mm(i,e[l]);let o=fd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ym(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Mm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var bo=class n extends Pe{constructor(t=new Zr([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Ex,S,x=!1,C,A,I,U;f&&(S=f.getSpacedPoints(h),x=!0,d=!1,C=f.computeFrenetFrames(h,!1),A=new R,I=new R,U=new R),d||(m=0,p=0,g=0,_=0);let b=o.extractPoints(c),M=b.shape,P=b.holes;if(!Js.isClockWise(M)){M=M.reverse();for(let Q=0,J=P.length;Q<J;Q++){let $=P[Q];Js.isClockWise($)&&(P[Q]=$.reverse())}}function V(Q){let $=10000000000000001e-36,Z=Q[0];for(let ut=1;ut<=Q.length;ut++){let it=ut%Q.length,dt=Q[it],Xt=dt.x-Z.x,Wt=dt.y-Z.y,E=Xt*Xt+Wt*Wt,v=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(Z.x),Math.abs(Z.y)),N=$*v*v;if(E<=N){Q.splice(it,1),ut--;continue}Z=dt}}V(M),P.forEach(V);let q=P.length,X=M;for(let Q=0;Q<q;Q++){let J=P[Q];M=M.concat(J)}function W(Q,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(J,$)}let et=M.length;function H(Q,J,$){let Z,ut,it,dt=Q.x-J.x,Xt=Q.y-J.y,Wt=$.x-Q.x,E=$.y-Q.y,v=dt*dt+Xt*Xt,N=dt*E-Xt*Wt;if(Math.abs(N)>Number.EPSILON){let z=Math.sqrt(v),j=Math.sqrt(Wt*Wt+E*E),G=J.x-Xt/z,It=J.y+dt/z,ct=$.x-E/j,Rt=$.y+Wt/j,Ct=((ct-G)*E-(Rt-It)*Wt)/(dt*E-Xt*Wt);Z=G+dt*Ct-Q.x,ut=It+Xt*Ct-Q.y;let st=Z*Z+ut*ut;if(st<=2)return new nt(Z,ut);it=Math.sqrt(st/2)}else{let z=!1;dt>Number.EPSILON?Wt>Number.EPSILON&&(z=!0):dt<-Number.EPSILON?Wt<-Number.EPSILON&&(z=!0):Math.sign(Xt)===Math.sign(E)&&(z=!0),z?(Z=-Xt,ut=dt,it=Math.sqrt(v)):(Z=dt,ut=Xt,it=Math.sqrt(v/2))}return new nt(Z/it,ut/it)}let ht=[];for(let Q=0,J=X.length,$=J-1,Z=Q+1;Q<J;Q++,$++,Z++)$===J&&($=0),Z===J&&(Z=0),ht[Q]=H(X[Q],X[$],X[Z]);let mt=[],xt,bt=ht.concat();for(let Q=0,J=q;Q<J;Q++){let $=P[Q];xt=[];for(let Z=0,ut=$.length,it=ut-1,dt=Z+1;Z<ut;Z++,it++,dt++)it===ut&&(it=0),dt===ut&&(dt=0),xt[Z]=H($[Z],$[it],$[dt]);mt.push(xt),bt=bt.concat(xt)}let $t;if(m===0)$t=Js.triangulateShape(X,P);else{let Q=[],J=[];for(let $=0;$<m;$++){let Z=$/m,ut=p*Math.cos(Z*Math.PI/2),it=g*Math.sin(Z*Math.PI/2)+_;for(let dt=0,Xt=X.length;dt<Xt;dt++){let Wt=W(X[dt],ht[dt],it);Nt(Wt.x,Wt.y,-ut),Z===0&&Q.push(Wt)}for(let dt=0,Xt=q;dt<Xt;dt++){let Wt=P[dt];xt=mt[dt];let E=[];for(let v=0,N=Wt.length;v<N;v++){let z=W(Wt[v],xt[v],it);Nt(z.x,z.y,-ut),Z===0&&E.push(z)}Z===0&&J.push(E)}}$t=Js.triangulateShape(Q,J)}let ae=$t.length,Kt=g+_;for(let Q=0;Q<et;Q++){let J=d?W(M[Q],bt[Q],Kt):M[Q];x?(I.copy(C.normals[0]).multiplyScalar(J.x),A.copy(C.binormals[0]).multiplyScalar(J.y),U.copy(S[0]).add(I).add(A),Nt(U.x,U.y,U.z)):Nt(J.x,J.y,0)}for(let Q=1;Q<=h;Q++)for(let J=0;J<et;J++){let $=d?W(M[J],bt[J],Kt):M[J];x?(I.copy(C.normals[Q]).multiplyScalar($.x),A.copy(C.binormals[Q]).multiplyScalar($.y),U.copy(S[Q]).add(I).add(A),Nt(U.x,U.y,U.z)):Nt($.x,$.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let J=Q/m,$=p*Math.cos(J*Math.PI/2),Z=g*Math.sin(J*Math.PI/2)+_;for(let ut=0,it=X.length;ut<it;ut++){let dt=W(X[ut],ht[ut],Z);Nt(dt.x,dt.y,u+$)}for(let ut=0,it=P.length;ut<it;ut++){let dt=P[ut];xt=mt[ut];for(let Xt=0,Wt=dt.length;Xt<Wt;Xt++){let E=W(dt[Xt],xt[Xt],Z);x?Nt(E.x,E.y+S[h-1].y,S[h-1].x+$):Nt(E.x,E.y,u+$)}}}Y(),tt();function Y(){let Q=s.length/3;if(d){let J=0,$=et*J;for(let Z=0;Z<ae;Z++){let ut=$t[Z];At(ut[2]+$,ut[1]+$,ut[0]+$)}J=h+m*2,$=et*J;for(let Z=0;Z<ae;Z++){let ut=$t[Z];At(ut[0]+$,ut[1]+$,ut[2]+$)}}else{for(let J=0;J<ae;J++){let $=$t[J];At($[2],$[1],$[0])}for(let J=0;J<ae;J++){let $=$t[J];At($[0]+et*h,$[1]+et*h,$[2]+et*h)}}i.addGroup(Q,s.length/3-Q,0)}function tt(){let Q=s.length/3,J=0;St(X,J),J+=X.length;for(let $=0,Z=P.length;$<Z;$++){let ut=P[$];St(ut,J),J+=ut.length}i.addGroup(Q,s.length/3-Q,1)}function St(Q,J){let $=Q.length;for(;--$>=0;){let Z=$,ut=$-1;ut<0&&(ut=Q.length-1);for(let it=0,dt=h+m*2;it<dt;it++){let Xt=et*it,Wt=et*(it+1),E=J+Z+Xt,v=J+ut+Xt,N=J+ut+Wt,z=J+Z+Wt;Qt(E,v,N,z)}}}function Nt(Q,J,$){l.push(Q),l.push(J),l.push($)}function At(Q,J,$){ye(Q),ye(J),ye($);let Z=s.length/3,ut=T.generateTopUV(i,s,Z-3,Z-2,Z-1);w(ut[0]),w(ut[1]),w(ut[2])}function Qt(Q,J,$,Z){ye(Q),ye(J),ye(Z),ye(J),ye($),ye(Z);let ut=s.length/3,it=T.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);w(it[0]),w(it[1]),w(it[3]),w(it[1]),w(it[2]),w(it[3])}function ye(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function w(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Tx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new n(i,t.options)}},Ex={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(d,1-g),new nt(_,1-f)]:[new nt(o,1-l),new nt(h,1-u),new nt(p,1-g),new nt(m,1-f)]}};function Tx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ms=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let T=f*d-a;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-T,0),_.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let S=T+c*f,x=T+c*(f+1),C=T+1+c*(f+1),A=T+1+c*f;p.push(S,x,A),p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Eo=class n extends Pe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new R,g=new nt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let f=r+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let f=0;f<i;f++){let T=f+m,S=T,x=T+i+1,C=T+i+2,A=T+1;o.push(S,x,A),o.push(x,C,A)}}this.setIndex(o),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var To=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=i;f++){let T=[],S=f/i,x=0;f===0&&a===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-S),T.push(c++)}h.push(T)}for(let f=0;f<i;f++)for(let T=0;T<e;T++){let S=h[f][T+1],x=h[f][T],C=h[f+1][T],A=h[f+1][T+1];(f!==0||a>0)&&p.push(S,x,A),(f!==i-1||l<Math.PI)&&p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wo=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;a.push(_,m,T),a.push(m,f,T)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ao=class n extends Pe{constructor(t=new _o(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new nt,h=new R,u=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(p,2));function _(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),T(),f()}function m(S){h=t.getPointAt(S/e,h);let x=a.normals[S],C=a.binormals[S];for(let A=0;A<=s;A++){let I=A/s*Math.PI*2,U=Math.sin(I),b=-Math.cos(I);l.x=b*x.x+U*C.x,l.y=b*x.y+U*C.y,l.z=b*x.z+U*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){let C=(s+1)*(S-1)+(x-1),A=(s+1)*S+(x-1),I=(s+1)*S+x,U=(s+1)*(S-1)+x;g.push(C,A,U),g.push(A,I,U)}}function T(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)c.x=S/e,c.y=x/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ro=class extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ss=class extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ld,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nc=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ol(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case od:r=t,o=2*e-i;break;case ld:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case od:a=t,l=2*i-e;break;case ld:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,T=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let C=0;C!==o;++C)r[C]=f*a[h+C]+T*a[c+C]+S*a[l+C]+x*a[u+C];return r}},rc=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ac=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ol(e,this.TimeBufferType),this.values=Ol(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ol(t.times,Array),values:Ol(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Gl;var bs=class extends Un{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Qa;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="color";var lc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};lc.prototype.ValueTypeName="number";var cc=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ki.slerpFlat(r,0,a,c-o,a,c,l);return r}},Co=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Un{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Qa;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};hc.prototype.ValueTypeName="vector";var uc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},mg=new uc,dc=class{constructor(t){this.manager=t!==void 0?t:mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Io=class extends Po{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sd=new Se,Sm=new R,bm=new R,pd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Sm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sm),bm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bm),e.updateMatrixWorld(),sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Em=new Se,Ya=new R,rd=new R,md=class extends pd{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ya.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ya),rd.copy(i.position),rd.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(rd),i.updateMatrixWorld(),s.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Em.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Em,i.coordinateSystem,i.reversedDepth)}},Jr=class extends Po{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Kr=class extends ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Lo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var kd="\\[\\]\\.:\\/",Ax=new RegExp("["+kd+"]","g"),zd="[^"+kd+"]",Rx="[^"+kd.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",zd),Px=/(WCOD+)?/.source.replace("WCOD",Rx),Ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),Lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),Dx=new RegExp("^"+Cx+Px+Ix+Lx+"$"),Ux=["material","materials","bones","map"],gd=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(t){let e=Dx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=gd;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jE=new Float32Array(1);var Tm=new Se,Do=class{constructor(t,e,i=0,s=1/0){this.ray=new Vr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tm),this}intersectObject(t,e=!0,i=[]){return _d(t,this,i,e),i.sort(wm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_d(t[s],this,i,e);return i.sort(wm),i}};function wm(n,t){return n.distance-t.distance}function _d(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)_d(r[a],t,e,!0)}}function Hd(n,t,e,i){let s=Fx(i);switch(e){case Rd:return n*t;case Pd:return n*t/s.components*s.byteLength;case Dc:return n*t/s.components*s.byteLength;case Id:return n*t*2/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case Cd:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Fc:return n*t*4/s.components*s.byteLength;case No:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:case kc:return Math.max(n,16)*Math.max(t,8)/4;case Nc:case Bc:return Math.max(n,8)*Math.max(t,8)/2;case zc:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ih:case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ah:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case lh:case ch:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fx(n){switch(n){case gi:case Ed:return{byteLength:1,components:1};case Qr:case Td:case $n:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case ws:case Pc:case Pi:return{byteLength:4,components:1};case wd:case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kg(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ox(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,jx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ay=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ly=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cy=`vec3 transformedNormal = objectNormal;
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
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,py="gl_FragColor = linearToOutputTexel( gl_FragColor );",my=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ty=`#ifdef USE_GRADIENTMAP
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
}`,wy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cy=`uniform bool receiveShadow;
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
#endif`,Py=`#ifdef USE_ENVMAP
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
#endif`,Iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fy=`PhysicalMaterial material;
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
#endif`,Ny=`struct PhysicalMaterial {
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
}`,Oy=`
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yy=`#if defined( USE_POINTS_UV )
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
#endif`,Zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$y=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`#ifdef USE_MORPHTARGETS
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
#endif`,t2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,a2=`#ifdef USE_NORMALMAP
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
#endif`,o2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S2=`float getShadowMask() {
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
}`,b2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E2=`#ifdef USE_SKINNING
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
#endif`,T2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B2=`uniform sampler2D t2D;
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G2=`#include <common>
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
}`,W2=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,X2=`#define DISTANCE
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
}`,q2=`#define DISTANCE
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$2=`uniform float scale;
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
}`,J2=`uniform vec3 diffuse;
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
}`,K2=`#include <common>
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
}`,j2=`uniform vec3 diffuse;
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
}`,Q2=`#define LAMBERT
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
}`,tM=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,sM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,aM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,lM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,hM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Bx,alphahash_pars_fragment:kx,alphamap_fragment:zx,alphamap_pars_fragment:Hx,alphatest_fragment:Vx,alphatest_pars_fragment:Gx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:qx,batching_vertex:Yx,begin_vertex:Zx,beginnormal_vertex:$x,bsdfs:Jx,iridescence_fragment:Kx,bumpmap_pars_fragment:jx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:ty,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ny,color_fragment:iy,color_pars_fragment:sy,color_pars_vertex:ry,color_vertex:ay,common:oy,cube_uv_reflection_fragment:ly,defaultnormal_vertex:cy,displacementmap_pars_vertex:hy,displacementmap_vertex:uy,emissivemap_fragment:dy,emissivemap_pars_fragment:fy,colorspace_fragment:py,colorspace_pars_fragment:my,envmap_fragment:gy,envmap_common_pars_fragment:_y,envmap_pars_fragment:vy,envmap_pars_vertex:xy,envmap_physical_pars_fragment:Py,envmap_vertex:yy,fog_vertex:My,fog_pars_vertex:Sy,fog_fragment:by,fog_pars_fragment:Ey,gradientmap_pars_fragment:Ty,lightmap_pars_fragment:wy,lights_lambert_fragment:Ay,lights_lambert_pars_fragment:Ry,lights_pars_begin:Cy,lights_toon_fragment:Iy,lights_toon_pars_fragment:Ly,lights_phong_fragment:Dy,lights_phong_pars_fragment:Uy,lights_physical_fragment:Fy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Oy,lights_fragment_maps:By,lights_fragment_end:ky,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:Hy,logdepthbuf_pars_vertex:Vy,logdepthbuf_vertex:Gy,map_fragment:Wy,map_pars_fragment:Xy,map_particle_fragment:qy,map_particle_pars_fragment:Yy,metalnessmap_fragment:Zy,metalnessmap_pars_fragment:$y,morphinstance_vertex:Jy,morphcolor_vertex:Ky,morphnormal_vertex:jy,morphtarget_pars_vertex:Qy,morphtarget_vertex:t2,normal_fragment_begin:e2,normal_fragment_maps:n2,normal_pars_fragment:i2,normal_pars_vertex:s2,normal_vertex:r2,normalmap_pars_fragment:a2,clearcoat_normal_fragment_begin:o2,clearcoat_normal_fragment_maps:l2,clearcoat_pars_fragment:c2,iridescence_pars_fragment:h2,opaque_fragment:u2,packing:d2,premultiplied_alpha_fragment:f2,project_vertex:p2,dithering_fragment:m2,dithering_pars_fragment:g2,roughnessmap_fragment:_2,roughnessmap_pars_fragment:v2,shadowmap_pars_fragment:x2,shadowmap_pars_vertex:y2,shadowmap_vertex:M2,shadowmask_pars_fragment:S2,skinbase_vertex:b2,skinning_pars_vertex:E2,skinning_vertex:T2,skinnormal_vertex:w2,specularmap_fragment:A2,specularmap_pars_fragment:R2,tonemapping_fragment:C2,tonemapping_pars_fragment:P2,transmission_fragment:I2,transmission_pars_fragment:L2,uv_pars_fragment:D2,uv_pars_vertex:U2,uv_vertex:F2,worldpos_vertex:N2,background_vert:O2,background_frag:B2,backgroundCube_vert:k2,backgroundCube_frag:z2,cube_vert:H2,cube_frag:V2,depth_vert:G2,depth_frag:W2,distanceRGBA_vert:X2,distanceRGBA_frag:q2,equirect_vert:Y2,equirect_frag:Z2,linedashed_vert:$2,linedashed_frag:J2,meshbasic_vert:K2,meshbasic_frag:j2,meshlambert_vert:Q2,meshlambert_frag:tM,meshmatcap_vert:eM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:aM,meshphysical_vert:oM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:hM,points_vert:uM,points_frag:dM,shadow_vert:fM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Ii={basic:{uniforms:un([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:un([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:un([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:un([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:un([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:un([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:un([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:un([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:un([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:un([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:un([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:un([pt.common,pt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:un([pt.lights,pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Ii.physical={uniforms:un([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var uh={r:0,b:0,g:0},or=new fi,_M=new Se;function vM(n,t,e,i,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function _(S){let x=!1,C=g(S);C===null?f(o,l):C&&C.isColor&&(f(C,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,x){let C=g(x);C&&(C.isCubeTexture||C.mapping===Uo)?(h===void 0&&(h=new be(new pi(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:ar(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),or.copy(x.backgroundRotation),or.x*=-1,or.y*=-1,or.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(or)),h.material.toneMapped=ne.getTransfer(C.colorSpace)!==he,(u!==C||d!==C.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new be(new Ms(2,2),new ve({name:"BackgroundMaterial",uniforms:ar(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ne.getTransfer(C.colorSpace)!==he,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,x){S.getRGB(uh,Od(n)),i.buffers.color.setClear(uh.r,uh.g,uh.b,x,a)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,x=1){o.set(S),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:_,addToRenderList:m,dispose:T}}function xM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,P,k,V,q){let X=!1,W=u(V,k,P);r!==W&&(r=W,c(r.object)),X=p(M,V,k,q),X&&g(M,V,k,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(M,P,k,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,k){let V=k.wireframe===!0,q=i[M.id];q===void 0&&(q={},i[M.id]=q);let X=q[P.id];X===void 0&&(X={},q[P.id]=X);let W=X[V];return W===void 0&&(W=d(l()),X[V]=W),W}function d(M){let P=[],k=[],V=[];for(let q=0;q<e;q++)P[q]=0,k[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,P,k,V){let q=r.attributes,X=P.attributes,W=0,et=k.getAttributes();for(let H in et)if(et[H].location>=0){let mt=q[H],xt=X[H];if(xt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(xt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(xt=M.instanceColor)),mt===void 0||mt.attribute!==xt||xt&&mt.data!==xt.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(M,P,k,V){let q={},X=P.attributes,W=0,et=k.getAttributes();for(let H in et)if(et[H].location>=0){let mt=X[H];mt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor));let xt={};xt.attribute=mt,mt&&mt.data&&(xt.data=mt.data),q[H]=xt,W++}r.attributes=q,r.attributesNum=W,r.index=V}function _(){let M=r.newAttributes;for(let P=0,k=M.length;P<k;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){let k=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;k[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),q[M]!==P&&(n.vertexAttribDivisor(M,P),q[M]=P)}function T(){let M=r.newAttributes,P=r.enabledAttributes;for(let k=0,V=P.length;k<V;k++)P[k]!==M[k]&&(n.disableVertexAttribArray(k),P[k]=0)}function S(M,P,k,V,q,X,W){W===!0?n.vertexAttribIPointer(M,P,k,q,X):n.vertexAttribPointer(M,P,k,V,q,X)}function x(M,P,k,V){_();let q=V.attributes,X=k.getAttributes(),W=P.defaultAttributeValues;for(let et in X){let H=X[et];if(H.location>=0){let ht=q[et];if(ht===void 0&&(et==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),et==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor)),ht!==void 0){let mt=ht.normalized,xt=ht.itemSize,bt=t.get(ht);if(bt===void 0)continue;let $t=bt.buffer,ae=bt.type,Kt=bt.bytesPerElement,Y=ae===n.INT||ae===n.UNSIGNED_INT||ht.gpuType===Pc;if(ht.isInterleavedBufferAttribute){let tt=ht.data,St=tt.stride,Nt=ht.offset;if(tt.isInstancedInterleavedBuffer){for(let At=0;At<H.locationSize;At++)f(H.location+At,tt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let At=0;At<H.locationSize;At++)m(H.location+At);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let At=0;At<H.locationSize;At++)S(H.location+At,xt/H.locationSize,ae,mt,St*Kt,(Nt+xt/H.locationSize*At)*Kt,Y)}else{if(ht.isInstancedBufferAttribute){for(let tt=0;tt<H.locationSize;tt++)f(H.location+tt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let tt=0;tt<H.locationSize;tt++)m(H.location+tt);n.bindBuffer(n.ARRAY_BUFFER,$t);for(let tt=0;tt<H.locationSize;tt++)S(H.location+tt,xt/H.locationSize,ae,mt,xt*Kt,xt/H.locationSize*tt*Kt,Y)}}else if(W!==void 0){let mt=W[et];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(H.location,mt);break;case 3:n.vertexAttrib3fv(H.location,mt);break;case 4:n.vertexAttrib4fv(H.location,mt);break;default:n.vertexAttrib1fv(H.location,mt)}}}}T()}function C(){U();for(let M in i){let P=i[M];for(let k in P){let V=P[k];for(let q in V)h(V[q].object),delete V[q];delete P[k]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let k in P){let V=P[k];for(let q in V)h(V[q].object),delete V[q];delete P[k]}delete i[M.id]}function I(M){for(let P in i){let k=i[P];if(k[M.id]===void 0)continue;let V=k[M.id];for(let q in V)h(V[q].object),delete V[q];delete k[M.id]}}function U(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function yM(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function MM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Jn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let U=I===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==gi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Pi&&!U)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function SM(n){let t=this,e=null,i=0,s=!1,r=!1,a=new bi,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:i,S=T*4,x=f.clippingState||null;l.value=x,x=h(g,d,S,p);for(let C=0;C!==S;++C)x[C]=e[C];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,x=p;S!==_;++S,x+=4)a.copy(u[S]).applyMatrix4(T,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function bM(n){let t=new WeakMap;function e(a,o){return o===Ac?a.mapping=ir:o===Rc&&(a.mapping=sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ac||o===Rc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $l(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ia=4,gg=[.125,.215,.35,.446,.526,.582],hr=20,Vd=new Kr,_g=new zt,Gd=null,Wd=0,Xd=0,qd=!1,cr=(1+Math.sqrt(5))/2,na=1/cr,vg=[new R(-cr,na,0),new R(cr,na,0),new R(-na,0,cr),new R(na,0,cr),new R(0,cr,-na),new R(0,cr,na),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],EM=new R,ph=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=EM}=r;Gd=this._renderer.getRenderTarget(),Wd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gd,Wd,Xd),this._renderer.xr.enabled=qd,t.scissorTest=!1,dh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gd=this._renderer.getRenderTarget(),Wd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:$n,format:Jn,colorSpace:js,depthBuffer:!1},s=xg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xg(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=TM(r)),this._blurMaterial=wM(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Vd)}_sceneToCubeUV(t,e,i,s,r){let l=new rn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(_g),u.toneMapping=Qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new wi({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new be(new pi,_),f=!1,T=t.background;T?T.isColor&&(_.color.copy(T),t.background=null,f=!0):(_.color.copy(_g),f=!0);for(let S=0;S<6;S++){let x=S%3;x===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):x===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let C=this._cubeSize;dh(s,x*C,S>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=T}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;dh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Vd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vg[(s-r-1)%vg.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*hr-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):hr;m>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);let f=[],T=0;for(let I=0;I<hr;++I){let U=I/_,b=Math.exp(-U*U/2);f.push(b),I===0?T+=b:I<m&&(T+=2*b)}for(let I=0;I<f.length;I++)f[I]=f[I]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let x=this._sizeLods[s],C=3*x*(s>S-ia?s-S+ia:0),A=4*(this._cubeSize-x);dh(e,C,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Vd)}};function TM(n){let t=[],e=[],i=[],s=n,r=n-ia+1+gg.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-ia?l=gg[a-n+ia-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,T=new Float32Array(_*g*p),S=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,U=A>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];T.set(b,_*g*A),S.set(d,m*g*A);let M=[A,A,A,A,A,A];x.set(M,f*g*A)}let C=new Pe;C.setAttribute("position",new en(T,_)),C.setAttribute("uv",new en(S,m)),C.setAttribute("faceIndex",new en(x,f)),t.push(C),s>ia&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xg(n,t,e){let i=new cn(n,t,e);return i.texture.mapping=Uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function wM(n,t,e){let i=new Float32Array(hr),s=new R(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nf(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yg(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nf(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Mg(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function nf(){return`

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
	`}function AM(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ac||l===Rc,h=l===ir||l===sr;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ph(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ph(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function RM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function CM(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let T=p.array;_=p.version;for(let S=0,x=T.length;S<x;S+=3){let C=T[S+0],A=T[S+1],I=T[S+2];d.push(C,A,A,I,I,C)}}else if(g!==void 0){let T=g.array;_=g.version;for(let S=0,x=T.length/3-1;S<x;S+=3){let C=S+0,A=S+1,I=S+2;d.push(C,A,A,I,I,C)}}else return;let m=new(Nd(d)?ro:so)(d,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function PM(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*_[T];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function IM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function LM(n,t,e){let i=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=o.attributes.position.count*S,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*C*4*u),I=new io(A,x,C,u);I.type=Pi,I.needsUpdate=!0;let U=S*4;for(let M=0;M<u;M++){let P=m[M],k=f[M],V=T[M],q=x*C*4*M;for(let X=0;X<P.count;X++){let W=X*U;p===!0&&(s.fromBufferAttribute(P,X),A[q+W+0]=s.x,A[q+W+1]=s.y,A[q+W+2]=s.z,A[q+W+3]=0),g===!0&&(s.fromBufferAttribute(k,X),A[q+W+4]=s.x,A[q+W+5]=s.y,A[q+W+6]=s.z,A[q+W+7]=0),_===!0&&(s.fromBufferAttribute(V,X),A[q+W+8]=s.x,A[q+W+9]=s.y,A[q+W+10]=s.z,A[q+W+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new nt(x,C)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function DM(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var zg=new Sn,Sg=new uo(1,1),Hg=new io,Vg=new Yl,Gg=new oo,bg=[],Eg=[],Tg=new Float32Array(16),wg=new Float32Array(9),Ag=new Float32Array(4);function ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bg[s];if(r===void 0&&(r=new Float32Array(s),bg[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=Eg[t];e===void 0&&(e=new Int32Array(t),Eg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function UM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function FM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function OM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function BM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;Ag.set(i),n.uniformMatrix2fv(this.addr,!1,Ag),Je(e,i)}}function kM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;wg.set(i),n.uniformMatrix3fv(this.addr,!1,wg),Je(e,i)}}function zM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if($e(e,i))return;Tg.set(i),n.uniformMatrix4fv(this.addr,!1,Tg),Je(e,i)}}function HM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function VM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function GM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function WM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function XM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function YM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function $M(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sg.compareFunction=Dd,r=Sg):r=zg,e.setTexture2D(t||r,s)}function JM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vg,s)}function KM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gg,s)}function jM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Hg,s)}function QM(n){switch(n){case 5126:return UM;case 35664:return FM;case 35665:return NM;case 35666:return OM;case 35674:return BM;case 35675:return kM;case 35676:return zM;case 5124:case 35670:return HM;case 35667:case 35671:return VM;case 35668:case 35672:return GM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return $M;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return jM}}function tS(n,t){n.uniform1fv(this.addr,t)}function eS(n,t){let e=ra(t,this.size,2);n.uniform2fv(this.addr,e)}function nS(n,t){let e=ra(t,this.size,3);n.uniform3fv(this.addr,e)}function iS(n,t){let e=ra(t,this.size,4);n.uniform4fv(this.addr,e)}function sS(n,t){let e=ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function rS(n,t){let e=ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function aS(n,t){let e=ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function oS(n,t){n.uniform1iv(this.addr,t)}function lS(n,t){n.uniform2iv(this.addr,t)}function cS(n,t){n.uniform3iv(this.addr,t)}function hS(n,t){n.uniform4iv(this.addr,t)}function uS(n,t){n.uniform1uiv(this.addr,t)}function dS(n,t){n.uniform2uiv(this.addr,t)}function fS(n,t){n.uniform3uiv(this.addr,t)}function pS(n,t){n.uniform4uiv(this.addr,t)}function mS(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||zg,r[a])}function gS(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vg,r[a])}function _S(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Gg,r[a])}function vS(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hg,r[a])}function xS(n){switch(n){case 5126:return tS;case 35664:return eS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return aS;case 5124:case 35670:return oS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return hS;case 5125:return uS;case 36294:return dS;case 36295:return fS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}var Zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=QM(e.type)}},$d=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xS(e.type)}},Jd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function Rg(n,t){n.seq.push(t),n.map[t.id]=t}function yS(n,t,e){let i=n.name,s=i.length;for(Yd.lastIndex=0;;){let r=Yd.exec(i),a=Yd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rg(e,c===void 0?new Zd(o,n,t):new $d(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Jd(o),Rg(e,u)),e=u}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);yS(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Cg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var MS=37297,SS=0;function bS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Pg=new Yt;function ES(n){ne._getMatrix(Pg,ne.workingColorSpace,n);let t=`mat3( ${Pg.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case to:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ig(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bS(n.getShaderSource(t),o)}else return r}function TS(n,t){let e=ES(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wS(n,t){let e;switch(t){case Mc:e="Linear";break;case Sc:e="Reinhard";break;case bc:e="Cineon";break;case jr:e="ACESFilmic";break;case Tc:e="AgX";break;case wc:e="Neutral";break;case Ec:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fh=new R;function AS(){ne.getLuminanceCoefficients(fh);let n=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function CS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function PS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function zo(n){return n!==""}function Lg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var IS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kd(n){return n.replace(IS,DS)}var LS=new Map;function DS(n,t){let e=Jt[t];if(e===void 0){let i=LS.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Kd(e)}var US=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ug(n){return n.replace(US,FS)}function FS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function NS(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function OS(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function BS(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function kS(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sd:t="ENVMAP_BLENDING_MULTIPLY";break;case Zm:t="ENVMAP_BLENDING_MIX";break;case $m:t="ENVMAP_BLENDING_ADD";break}return t}function zS(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function HS(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=NS(e),c=OS(e),h=BS(e),u=kS(e),d=zS(e),p=RS(e),g=CS(r),_=s.createProgram(),m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(zo).join(`
`),f.length>0&&(f+=`
`)):(m=[Fg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),f=[Fg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Qi?wS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,TS("linearToOutputTexel",e.outputColorSpace),AS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zo).join(`
`)),a=Kd(a),a=Lg(a,e),a=Dg(a,e),o=Kd(o),o=Lg(o,e),o=Dg(o,e),a=Ug(a),o=Ug(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=T+m+a,x=T+f+o,C=Cg(s,s.VERTEX_SHADER,S),A=Cg(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(P){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(C)||"",q=s.getShaderInfoLog(A)||"",X=k.trim(),W=V.trim(),et=q.trim(),H=!0,ht=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,A);else{let mt=Ig(s,C,"vertex"),xt=Ig(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+mt+`
`+xt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||et==="")&&(ht=!1);ht&&(P.diagnostics={runnable:H,programLog:X,vertexShader:{log:W,prefix:m},fragmentShader:{log:et,prefix:f}})}s.deleteShader(C),s.deleteShader(A),U=new sa(s,_),b=PS(s,_)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,MS)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=SS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var VS=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qd(t),e.set(t,i)),i}},Qd=class{constructor(t){this.id=VS++,this.code=t,this.usedTimes=0}};function GS(n,t,e,i,s,r,a){let o=new Gr,l=new jd,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,k,V){let q=k.fog,X=V.geometry,W=b.isMeshStandardMaterial?k.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),H=et&&et.mapping===Uo?et.image.height:null,ht=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=mt!==void 0?mt.length:0,bt=0;X.morphAttributes.position!==void 0&&(bt=1),X.morphAttributes.normal!==void 0&&(bt=2),X.morphAttributes.color!==void 0&&(bt=3);let $t,ae,Kt,Y;if(ht){let ue=Ii[ht];$t=ue.vertexShader,ae=ue.fragmentShader}else $t=b.vertexShader,ae=b.fragmentShader,l.update(b),Kt=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let tt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Nt=V.isInstancedMesh===!0,At=V.isBatchedMesh===!0,Qt=!!b.map,ye=!!b.matcap,w=!!et,Q=!!b.aoMap,J=!!b.lightMap,$=!!b.bumpMap,Z=!!b.normalMap,ut=!!b.displacementMap,it=!!b.emissiveMap,dt=!!b.metalnessMap,Xt=!!b.roughnessMap,Wt=b.anisotropy>0,E=b.clearcoat>0,v=b.dispersion>0,N=b.iridescence>0,z=b.sheen>0,j=b.transmission>0,G=Wt&&!!b.anisotropyMap,It=E&&!!b.clearcoatMap,ct=E&&!!b.clearcoatNormalMap,Rt=E&&!!b.clearcoatRoughnessMap,Ct=N&&!!b.iridescenceMap,st=N&&!!b.iridescenceThicknessMap,vt=z&&!!b.sheenColorMap,Vt=z&&!!b.sheenRoughnessMap,Dt=!!b.specularMap,gt=!!b.specularColorMap,Zt=!!b.specularIntensityMap,L=j&&!!b.transmissionMap,lt=j&&!!b.thicknessMap,ft=!!b.gradientMap,Et=!!b.alphaMap,rt=b.alphaTest>0,K=!!b.alphaHash,Pt=!!b.extensions,qt=Qi;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let Me={shaderID:ht,shaderType:b.type,shaderName:b.name,vertexShader:$t,fragmentShader:ae,defines:b.defines,customVertexShaderID:Kt,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:At,batchingColor:At&&V._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&V.instanceColor!==null,instancingMorph:Nt&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:js,alphaToCoverage:!!b.alphaToCoverage,map:Qt,matcap:ye,envMap:w,envMapMode:w&&et.mapping,envMapCubeUVHeight:H,aoMap:Q,lightMap:J,bumpMap:$,normalMap:Z,displacementMap:d&&ut,emissiveMap:it,normalMapObjectSpace:Z&&b.normalMapType===Qm,normalMapTangentSpace:Z&&b.normalMapType===Ld,metalnessMap:dt,roughnessMap:Xt,anisotropy:Wt,anisotropyMap:G,clearcoat:E,clearcoatMap:It,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:v,iridescence:N,iridescenceMap:Ct,iridescenceThicknessMap:st,sheen:z,sheenColorMap:vt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:gt,specularIntensityMap:Zt,transmission:j,transmissionMap:L,thicknessMap:lt,gradientMap:ft,opaque:b.transparent===!1&&b.blending===$i&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:rt,alphaHash:K,combine:b.combine,mapUv:Qt&&_(b.map.channel),aoMapUv:Q&&_(b.aoMap.channel),lightMapUv:J&&_(b.lightMap.channel),bumpMapUv:$&&_(b.bumpMap.channel),normalMapUv:Z&&_(b.normalMap.channel),displacementMapUv:ut&&_(b.displacementMap.channel),emissiveMapUv:it&&_(b.emissiveMap.channel),metalnessMapUv:dt&&_(b.metalnessMap.channel),roughnessMapUv:Xt&&_(b.roughnessMap.channel),anisotropyMapUv:G&&_(b.anisotropyMap.channel),clearcoatMapUv:It&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Dt&&_(b.specularMap.channel),specularColorMapUv:gt&&_(b.specularColorMap.channel),specularIntensityMapUv:Zt&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:lt&&_(b.thicknessMap.channel),alphaMapUv:Et&&_(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Z||Wt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Qt||Et),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:Qt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:it&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zn,flipSided:b.side===gn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(T(M,b),S(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let M=g[b.type],P;if(M){let k=Ii[M];P=es.clone(k.uniforms)}else P=b.uniforms;return P}function C(b,M){let P;for(let k=0,V=h.length;k<V;k++){let q=h[k];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new HS(n,M,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:U}}function WS(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function XS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ng(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Og(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,g,_,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,_,m){let f=a(u,d,p,g,_,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||XS),i.length>1&&i.sort(d||Ng),s.length>1&&s.sort(d||Ng)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function qS(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Og,n.set(i,[a])):s>=r.length?(a=new Og,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function YS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new zt};break;case"SpotLight":e={position:new R,direction:new R,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function ZS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $S=0;function JS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function KS(n){let t=new YS,e=ZS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,r=new Se,a=new Se;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,T=0,S=0,x=0,C=0,A=0,I=0;c.sort(JS);for(let b=0,M=c.length;b<M;b++){let P=c[b],k=P.color,V=P.intensity,q=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);I++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let et=P.shadow,H=e.get(P);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(k).multiplyScalar(V),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[_]=W;let et=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,et.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=et.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=X,x++}_++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(k).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let et=P.shadow,H=e.get(P);H.shadowIntensity=et.intensity,H.shadowBias=et.bias,H.shadowNormalBias=et.normalBias,H.shadowRadius=et.radius,H.shadowMapSize=et.mapSize,H.shadowCameraNear=et.camera.near,H.shadowCameraFar=et.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[f]=W,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==T||U.numPointShadows!==S||U.numSpotShadows!==x||U.numSpotMaps!==C||U.numLightProbes!==I)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=x+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,U.directionalLength=p,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=T,U.numPointShadows=S,U.numSpotShadows=x,U.numSpotMaps=C,U.numLightProbes=I,i.version=$S++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){let S=c[f];if(S.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Bg(n){let t=new KS(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function jS(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bg(n),t.set(s,[o])):r>=a.length?(o=new Bg(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var QS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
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
}`;function eb(n,t,e){let i=new Xr,s=new nt,r=new nt,a=new me,o=new nc({depthPacking:jm}),l=new ic,c={},h=e.maxTextureSize,u={[Zi]:gn,[gn]:Zi,[Zn]:Zn},d=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:QS,fragmentShader:tb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new be(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let f=this.type;this.render=function(A,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(mi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=f!==Ci&&this.type===Ci,q=f===Ci&&this.type!==Ci;for(let X=0,W=A.length;X<W;X++){let et=A[X],H=et.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ht=H.getFrameExtents();if(s.multiply(ht),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,H.mapSize.y=r.y)),H.map===null||V===!0||q===!0){let xt=this.type!==Ci?{minFilter:Yn,magFilter:Yn}:{};H.map!==null&&H.map.dispose(),H.map=new cn(s.x,s.y,xt),H.map.texture.name=et.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let mt=H.getViewportCount();for(let xt=0;xt<mt;xt++){let bt=H.getViewport(xt);a.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),k.viewport(a),H.updateMatrices(et,xt),i=H.getFrustum(),x(I,U,H.camera,et,this.type)}H.isPointLightShadow!==!0&&this.type===Ci&&T(H,U),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,P)};function T(A,I){let U=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new cn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(I,null,U,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(I,null,U,p,_,null)}function S(A,I,U,b){let M=null,P=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=U.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let k=M.uuid,V=I.uuid,q=c[k];q===void 0&&(q={},c[k]=q);let X=q[V];X===void 0&&(X=M.clone(),q[V]=X,I.addEventListener("dispose",C)),M=X}if(M.visible=I.visible,M.wireframe=I.wireframe,b===Ci?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:u[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=n.properties.get(M);k.light=U}return M}function x(A,I,U,b,M){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Ci)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let V=t.update(A),q=A.material;if(Array.isArray(q)){let X=V.groups;for(let W=0,et=X.length;W<et;W++){let H=X[W],ht=q[H.materialIndex];if(ht&&ht.visible){let mt=S(A,ht,b,M);A.onBeforeShadow(n,A,I,U,V,mt,H),n.renderBufferDirect(U,null,V,mt,A,H),A.onAfterShadow(n,A,I,U,V,mt,H)}}}else if(q.visible){let X=S(A,q,b,M);A.onBeforeShadow(n,A,I,U,V,X,null),n.renderBufferDirect(U,null,V,X,A,null),A.onAfterShadow(n,A,I,U,V,X,null)}}let k=A.children;for(let V=0,q=k.length;V<q;V++)x(k[V],I,U,b,M)}function C(A){A.target.removeEventListener("dispose",C);for(let U in c){let b=c[U],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var nb={[pc]:mc,[gc]:xc,[_c]:yc,[Ks]:vc,[mc]:pc,[xc]:gc,[yc]:_c,[vc]:Ks};function ib(n,t){function e(){let L=!1,lt=new me,ft=null,Et=new me(0,0,0,0);return{setMask:function(rt){ft!==rt&&!L&&(n.colorMask(rt,rt,rt,rt),ft=rt)},setLocked:function(rt){L=rt},setClear:function(rt,K,Pt,qt,Me){Me===!0&&(rt*=qt,K*=qt,Pt*=qt),lt.set(rt,K,Pt,qt),Et.equals(lt)===!1&&(n.clearColor(rt,K,Pt,qt),Et.copy(lt))},reset:function(){L=!1,ft=null,Et.set(-1,0,0,0)}}}function i(){let L=!1,lt=!1,ft=null,Et=null,rt=null;return{setReversed:function(K){if(lt!==K){let Pt=t.get("EXT_clip_control");K?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),lt=K;let qt=rt;rt=null,this.setClear(qt)}},getReversed:function(){return lt},setTest:function(K){K?tt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(K){ft!==K&&!L&&(n.depthMask(K),ft=K)},setFunc:function(K){if(lt&&(K=nb[K]),Et!==K){switch(K){case pc:n.depthFunc(n.NEVER);break;case mc:n.depthFunc(n.ALWAYS);break;case gc:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case _c:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case xc:n.depthFunc(n.GREATER);break;case yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=K}},setLocked:function(K){L=K},setClear:function(K){rt!==K&&(lt&&(K=1-K),n.clearDepth(K),rt=K)},reset:function(){L=!1,ft=null,Et=null,rt=null,lt=!1}}}function s(){let L=!1,lt=null,ft=null,Et=null,rt=null,K=null,Pt=null,qt=null,Me=null;return{setTest:function(ue){L||(ue?tt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(ue){lt!==ue&&!L&&(n.stencilMask(ue),lt=ue)},setFunc:function(ue,zi,Si){(ft!==ue||Et!==zi||rt!==Si)&&(n.stencilFunc(ue,zi,Si),ft=ue,Et=zi,rt=Si)},setOp:function(ue,zi,Si){(K!==ue||Pt!==zi||qt!==Si)&&(n.stencilOp(ue,zi,Si),K=ue,Pt=zi,qt=Si)},setLocked:function(ue){L=ue},setClear:function(ue){Me!==ue&&(n.clearStencil(ue),Me=ue)},reset:function(){L=!1,lt=null,ft=null,Et=null,rt=null,K=null,Pt=null,qt=null,Me=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,S=null,x=null,C=null,A=null,I=new zt(0,0,0),U=0,b=!1,M=null,P=null,k=null,V=null,q=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=et>=1):H.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=et>=2);let ht=null,mt={},xt=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),$t=new me().fromArray(xt),ae=new me().fromArray(bt);function Kt(L,lt,ft,Et){let rt=new Uint8Array(4),K=n.createTexture();n.bindTexture(L,K),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<ft;Pt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(lt+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return K}let Y={};Y[n.TEXTURE_2D]=Kt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),a.setFunc(Ks),$(!1),Z(vd),tt(n.CULL_FACE),Q(mi);function tt(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function St(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Nt(L,lt){return u[L]!==lt?(n.bindFramebuffer(L,lt),u[L]=lt,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=lt),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function At(L,lt){let ft=p,Et=!1;if(L){ft=d.get(lt),ft===void 0&&(ft=[],d.set(lt,ft));let rt=L.textures;if(ft.length!==rt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Pt=rt.length;K<Pt;K++)ft[K]=n.COLOR_ATTACHMENT0+K;ft.length=rt.length,Et=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Et=!0);Et&&n.drawBuffers(ft)}function Qt(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let ye={[xs]:n.FUNC_ADD,[Im]:n.FUNC_SUBTRACT,[Lm]:n.FUNC_REVERSE_SUBTRACT};ye[Dm]=n.MIN,ye[Um]=n.MAX;let w={[Fm]:n.ZERO,[Nm]:n.ONE,[Om]:n.SRC_COLOR,[kl]:n.SRC_ALPHA,[Gm]:n.SRC_ALPHA_SATURATE,[Hm]:n.DST_COLOR,[km]:n.DST_ALPHA,[Bm]:n.ONE_MINUS_SRC_COLOR,[zl]:n.ONE_MINUS_SRC_ALPHA,[Vm]:n.ONE_MINUS_DST_COLOR,[zm]:n.ONE_MINUS_DST_ALPHA,[Wm]:n.CONSTANT_COLOR,[Xm]:n.ONE_MINUS_CONSTANT_COLOR,[qm]:n.CONSTANT_ALPHA,[Ym]:n.ONE_MINUS_CONSTANT_ALPHA};function Q(L,lt,ft,Et,rt,K,Pt,qt,Me,ue){if(L===mi){_===!0&&(St(n.BLEND),_=!1);return}if(_===!1&&(tt(n.BLEND),_=!0),L!==Pm){if(L!==m||ue!==b){if((f!==xs||x!==xs)&&(n.blendEquation(n.FUNC_ADD),f=xs,x=xs),ue)switch(L){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFunc(n.ONE,n.ONE);break;case yd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case an:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Md:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,S=null,C=null,A=null,I.set(0,0,0),U=0,m=L,b=ue}return}rt=rt||lt,K=K||ft,Pt=Pt||Et,(lt!==f||rt!==x)&&(n.blendEquationSeparate(ye[lt],ye[rt]),f=lt,x=rt),(ft!==T||Et!==S||K!==C||Pt!==A)&&(n.blendFuncSeparate(w[ft],w[Et],w[K],w[Pt]),T=ft,S=Et,C=K,A=Pt),(qt.equals(I)===!1||Me!==U)&&(n.blendColor(qt.r,qt.g,qt.b,Me),I.copy(qt),U=Me),m=L,b=!1}function J(L,lt){L.side===Zn?St(n.CULL_FACE):tt(n.CULL_FACE);let ft=L.side===gn;lt&&(ft=!ft),$(ft),L.blending===$i&&L.transparent===!1?Q(mi):Q(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Et=L.stencilWrite;o.setTest(Et),Et&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function Z(L){L!==Am?(tt(n.CULL_FACE),L!==P&&(L===vd?n.cullFace(n.BACK):L===Rm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),P=L}function ut(L){L!==k&&(W&&n.lineWidth(L),k=L)}function it(L,lt,ft){L?(tt(n.POLYGON_OFFSET_FILL),(V!==lt||q!==ft)&&(n.polygonOffset(lt,ft),V=lt,q=ft)):St(n.POLYGON_OFFSET_FILL)}function dt(L){L?tt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Xt(L){L===void 0&&(L=n.TEXTURE0+X-1),ht!==L&&(n.activeTexture(L),ht=L)}function Wt(L,lt,ft){ft===void 0&&(ht===null?ft=n.TEXTURE0+X-1:ft=ht);let Et=mt[ft];Et===void 0&&(Et={type:void 0,texture:void 0},mt[ft]=Et),(Et.type!==L||Et.texture!==lt)&&(ht!==ft&&(n.activeTexture(ft),ht=ft),n.bindTexture(L,lt||Y[L]),Et.type=L,Et.texture=lt)}function E(){let L=mt[ht];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function z(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Rt(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ct(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(L){$t.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),$t.copy(L))}function Vt(L){ae.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ae.copy(L))}function Dt(L,lt){let ft=c.get(lt);ft===void 0&&(ft=new WeakMap,c.set(lt,ft));let Et=ft.get(L);Et===void 0&&(Et=n.getUniformBlockIndex(lt,L.name),ft.set(L,Et))}function gt(L,lt){let Et=c.get(lt).get(L);l.get(lt)!==Et&&(n.uniformBlockBinding(lt,Et,L.__bindingPointIndex),l.set(lt,Et))}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ht=null,mt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,T=null,S=null,x=null,C=null,A=null,I=new zt(0,0,0),U=0,b=!1,M=null,P=null,k=null,V=null,q=null,$t.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:St,bindFramebuffer:Nt,drawBuffers:At,useProgram:Qt,setBlending:Q,setMaterial:J,setFlipSided:$,setCullFace:Z,setLineWidth:ut,setPolygonOffset:it,setScissorTest:dt,activeTexture:Xt,bindTexture:Wt,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:N,texImage2D:Ct,texImage3D:st,updateUBOMapping:Dt,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:z,texSubImage3D:j,compressedTexSubImage2D:G,compressedTexSubImage3D:It,scissor:vt,viewport:Vt,reset:Zt}}function sb(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):no("canvas")}function _(E,v,N){let z=1,j=Wt(E);if((j.width>N||j.height>N)&&(z=N/Math.max(j.width,j.height)),z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let G=Math.floor(z*j.width),It=Math.floor(z*j.height);u===void 0&&(u=g(G,It));let ct=v?g(G,It):u;return ct.width=G,ct.height=It,ct.getContext("2d").drawImage(E,0,0,G,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+G+"x"+It+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(E,v,N,z,j=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let G=v;if(v===n.RED&&(N===n.FLOAT&&(G=n.R32F),N===n.HALF_FLOAT&&(G=n.R16F),N===n.UNSIGNED_BYTE&&(G=n.R8)),v===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.R8UI),N===n.UNSIGNED_SHORT&&(G=n.R16UI),N===n.UNSIGNED_INT&&(G=n.R32UI),N===n.BYTE&&(G=n.R8I),N===n.SHORT&&(G=n.R16I),N===n.INT&&(G=n.R32I)),v===n.RG&&(N===n.FLOAT&&(G=n.RG32F),N===n.HALF_FLOAT&&(G=n.RG16F),N===n.UNSIGNED_BYTE&&(G=n.RG8)),v===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.RG8UI),N===n.UNSIGNED_SHORT&&(G=n.RG16UI),N===n.UNSIGNED_INT&&(G=n.RG32UI),N===n.BYTE&&(G=n.RG8I),N===n.SHORT&&(G=n.RG16I),N===n.INT&&(G=n.RG32I)),v===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.RGB8UI),N===n.UNSIGNED_SHORT&&(G=n.RGB16UI),N===n.UNSIGNED_INT&&(G=n.RGB32UI),N===n.BYTE&&(G=n.RGB8I),N===n.SHORT&&(G=n.RGB16I),N===n.INT&&(G=n.RGB32I)),v===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),N===n.UNSIGNED_INT&&(G=n.RGBA32UI),N===n.BYTE&&(G=n.RGBA8I),N===n.SHORT&&(G=n.RGBA16I),N===n.INT&&(G=n.RGBA32I)),v===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),v===n.RGBA){let It=j?to:ne.getTransfer(z);N===n.FLOAT&&(G=n.RGBA32F),N===n.HALF_FLOAT&&(G=n.RGBA16F),N===n.UNSIGNED_BYTE&&(G=It===he?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function x(E,v){let N;return E?v===null||v===ws||v===ta?N=n.DEPTH24_STENCIL8:v===Pi?N=n.DEPTH32F_STENCIL8:v===Qr&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ws||v===ta?N=n.DEPTH_COMPONENT24:v===Pi?N=n.DEPTH_COMPONENT32F:v===Qr&&(N=n.DEPTH_COMPONENT16),N}function C(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Yn&&E.minFilter!==di?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function A(E){let v=E.target;v.removeEventListener("dispose",A),U(v),v.isVideoTexture&&h.delete(v)}function I(E){let v=E.target;v.removeEventListener("dispose",I),M(v)}function U(E){let v=i.get(E);if(v.__webglInit===void 0)return;let N=E.source,z=d.get(N);if(z){let j=z[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(E),Object.keys(z).length===0&&d.delete(N)}i.remove(E)}function b(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let N=E.source,z=d.get(N);delete z[v.__cacheKey],a.memory.textures--}function M(E){let v=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let j=0;j<v.__webglFramebuffer[z].length;j++)n.deleteFramebuffer(v.__webglFramebuffer[z][j]);else n.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)n.deleteFramebuffer(v.__webglFramebuffer[z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let N=E.textures;for(let z=0,j=N.length;z<j;z++){let G=i.get(N[z]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),a.memory.textures--),i.remove(N[z])}i.remove(E)}let P=0;function k(){P=0}function V(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function q(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function X(E,v){let N=i.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let z=E.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,E,v);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+v)}function W(E,v){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Y(N,E,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+v)}function et(E,v){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Y(N,E,v);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+v)}function H(E,v){let N=i.get(E);if(E.version>0&&N.__version!==E.version){tt(N,E,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+v)}let ht={[Hl]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},mt={[Yn]:n.NEAREST,[Jm]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Cc]:n.LINEAR_MIPMAP_NEAREST,[Ts]:n.LINEAR_MIPMAP_LINEAR},xt={[tg]:n.NEVER,[ag]:n.ALWAYS,[eg]:n.LESS,[Dd]:n.LEQUAL,[ng]:n.EQUAL,[rg]:n.GEQUAL,[ig]:n.GREATER,[sg]:n.NOTEQUAL};function bt(E,v){if(v.type===Pi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===di||v.magFilter===Cc||v.magFilter===Fo||v.magFilter===Ts||v.minFilter===di||v.minFilter===Cc||v.minFilter===Fo||v.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,ht[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ht[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ht[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,mt[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,mt[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Yn||v.minFilter!==Fo&&v.minFilter!==Ts||v.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function $t(E,v){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",A));let z=v.source,j=d.get(z);j===void 0&&(j={},d.set(z,j));let G=q(v);if(G!==E.__cacheKey){j[G]===void 0&&(j[G]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),j[G].usedTimes++;let It=j[E.__cacheKey];It!==void 0&&(j[E.__cacheKey].usedTimes--,It.usedTimes===0&&b(v)),E.__cacheKey=G,E.__webglTexture=j[G].texture}return N}function ae(E,v,N){return Math.floor(Math.floor(E/N)/v)}function Kt(E,v,N,z){let G=E.updateRanges;if(G.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,N,z,v.data);else{G.sort((st,vt)=>st.start-vt.start);let It=0;for(let st=1;st<G.length;st++){let vt=G[It],Vt=G[st],Dt=vt.start+vt.count,gt=ae(Vt.start,v.width,4),Zt=ae(vt.start,v.width,4);Vt.start<=Dt+1&&gt===Zt&&ae(Vt.start+Vt.count-1,v.width,4)===gt?vt.count=Math.max(vt.count,Vt.start+Vt.count-vt.start):(++It,G[It]=Vt)}G.length=It+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let st=0,vt=G.length;st<vt;st++){let Vt=G[st],Dt=Math.floor(Vt.start/4),gt=Math.ceil(Vt.count/4),Zt=Dt%v.width,L=Math.floor(Dt/v.width),lt=gt,ft=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),e.texSubImage2D(n.TEXTURE_2D,0,Zt,L,lt,ft,N,z,v.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function Y(E,v,N){let z=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=n.TEXTURE_3D);let j=$t(E,v),G=v.source;e.bindTexture(z,E.__webglTexture,n.TEXTURE0+N);let It=i.get(G);if(G.version!==It.__version||j===!0){e.activeTexture(n.TEXTURE0+N);let ct=ne.getPrimaries(ne.workingColorSpace),Rt=v.colorSpace===ts?null:ne.getPrimaries(v.colorSpace),Ct=v.colorSpace===ts||ct===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let st=_(v.image,!1,s.maxTextureSize);st=Xt(v,st);let vt=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type),Dt=S(v.internalFormat,vt,Vt,v.colorSpace,v.isVideoTexture);bt(z,v);let gt,Zt=v.mipmaps,L=v.isVideoTexture!==!0,lt=It.__version===void 0||j===!0,ft=G.dataReady,Et=C(v,st);if(v.isDepthTexture)Dt=x(v.format===ea,v.type),lt&&(L?e.texStorage2D(n.TEXTURE_2D,1,Dt,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Dt,st.width,st.height,0,vt,Vt,null));else if(v.isDataTexture)if(Zt.length>0){L&&lt&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,Zt[0].width,Zt[0].height);for(let rt=0,K=Zt.length;rt<K;rt++)gt=Zt[rt],L?ft&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,vt,Vt,gt.data):e.texImage2D(n.TEXTURE_2D,rt,Dt,gt.width,gt.height,0,vt,Vt,gt.data);v.generateMipmaps=!1}else L?(lt&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,st.width,st.height),ft&&Kt(v,st,vt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Dt,st.width,st.height,0,vt,Vt,st.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Dt,Zt[0].width,Zt[0].height,st.depth);for(let rt=0,K=Zt.length;rt<K;rt++)if(gt=Zt[rt],v.format!==Jn)if(vt!==null)if(L){if(ft)if(v.layerUpdates.size>0){let Pt=Hd(gt.width,gt.height,v.format,v.type);for(let qt of v.layerUpdates){let Me=gt.data.subarray(qt*Pt/gt.data.BYTES_PER_ELEMENT,(qt+1)*Pt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,qt,gt.width,gt.height,1,vt,Me)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,st.depth,vt,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Dt,gt.width,gt.height,st.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,gt.width,gt.height,st.depth,vt,Vt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Dt,gt.width,gt.height,st.depth,0,vt,Vt,gt.data)}else{L&&lt&&e.texStorage2D(n.TEXTURE_2D,Et,Dt,Zt[0].width,Zt[0].height);for(let rt=0,K=Zt.length;rt<K;rt++)gt=Zt[rt],v.format!==Jn?vt!==null?L?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ft&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,gt.width,gt.height,vt,Vt,gt.data):e.texImage2D(n.TEXTURE_2D,rt,Dt,gt.width,gt.height,0,vt,Vt,gt.data)}else if(v.isDataArrayTexture)if(L){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Dt,st.width,st.height,st.depth),ft)if(v.layerUpdates.size>0){let rt=Hd(st.width,st.height,v.format,v.type);for(let K of v.layerUpdates){let Pt=st.data.subarray(K*rt/st.data.BYTES_PER_ELEMENT,(K+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,vt,Vt,Pt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Vt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,st.width,st.height,st.depth,0,vt,Vt,st.data);else if(v.isData3DTexture)L?(lt&&e.texStorage3D(n.TEXTURE_3D,Et,Dt,st.width,st.height,st.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Vt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,st.width,st.height,st.depth,0,vt,Vt,st.data);else if(v.isFramebufferTexture){if(lt)if(L)e.texStorage2D(n.TEXTURE_2D,Et,Dt,st.width,st.height);else{let rt=st.width,K=st.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Dt,rt,K,0,vt,Vt,null),rt>>=1,K>>=1}}else if(Zt.length>0){if(L&&lt){let rt=Wt(Zt[0]);e.texStorage2D(n.TEXTURE_2D,Et,Dt,rt.width,rt.height)}for(let rt=0,K=Zt.length;rt<K;rt++)gt=Zt[rt],L?ft&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,vt,Vt,gt):e.texImage2D(n.TEXTURE_2D,rt,Dt,vt,Vt,gt);v.generateMipmaps=!1}else if(L){if(lt){let rt=Wt(st);e.texStorage2D(n.TEXTURE_2D,Et,Dt,rt.width,rt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Vt,st)}else e.texImage2D(n.TEXTURE_2D,0,Dt,vt,Vt,st);m(v)&&f(z),It.__version=G.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function tt(E,v,N){if(v.image.length!==6)return;let z=$t(E,v),j=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+N);let G=i.get(j);if(j.version!==G.__version||z===!0){e.activeTexture(n.TEXTURE0+N);let It=ne.getPrimaries(ne.workingColorSpace),ct=v.colorSpace===ts?null:ne.getPrimaries(v.colorSpace),Rt=v.colorSpace===ts||It===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Ct=v.isCompressedTexture||v.image[0].isCompressedTexture,st=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!Ct&&!st?vt[K]=_(v.image[K],!0,s.maxCubemapSize):vt[K]=st?v.image[K].image:v.image[K],vt[K]=Xt(v,vt[K]);let Vt=vt[0],Dt=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),Zt=S(v.internalFormat,Dt,gt,v.colorSpace),L=v.isVideoTexture!==!0,lt=G.__version===void 0||z===!0,ft=j.dataReady,Et=C(v,Vt);bt(n.TEXTURE_CUBE_MAP,v);let rt;if(Ct){L&&lt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Zt,Vt.width,Vt.height);for(let K=0;K<6;K++){rt=vt[K].mipmaps;for(let Pt=0;Pt<rt.length;Pt++){let qt=rt[Pt];v.format!==Jn?Dt!==null?L?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt,0,0,qt.width,qt.height,Dt,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt,Zt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt,0,0,qt.width,qt.height,Dt,gt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt,Zt,qt.width,qt.height,0,Dt,gt,qt.data)}}}else{if(rt=v.mipmaps,L&&lt){rt.length>0&&Et++;let K=Wt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Zt,K.width,K.height)}for(let K=0;K<6;K++)if(st){L?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Dt,gt,vt[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Zt,vt[K].width,vt[K].height,0,Dt,gt,vt[K].data);for(let Pt=0;Pt<rt.length;Pt++){let Me=rt[Pt].image[K].image;L?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt+1,0,0,Me.width,Me.height,Dt,gt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt+1,Zt,Me.width,Me.height,0,Dt,gt,Me.data)}}else{L?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,gt,vt[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Zt,Dt,gt,vt[K]);for(let Pt=0;Pt<rt.length;Pt++){let qt=rt[Pt];L?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt+1,0,0,Dt,gt,qt.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt+1,Zt,Dt,gt,qt.image[K])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),G.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function St(E,v,N,z,j,G){let It=r.convert(N.format,N.colorSpace),ct=r.convert(N.type),Rt=S(N.internalFormat,It,ct,N.colorSpace),Ct=i.get(v),st=i.get(N);if(st.__renderTarget=v,!Ct.__hasExternalTextures){let vt=Math.max(1,v.width>>G),Vt=Math.max(1,v.height>>G);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,G,Rt,vt,Vt,v.depth,0,It,ct,null):e.texImage2D(j,G,Rt,vt,Vt,0,It,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),it(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,j,st.__webglTexture,0,ut(v)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,j,st.__webglTexture,G),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(E,v,N){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let z=v.depthTexture,j=z&&z.isDepthTexture?z.type:null,G=x(v.stencilBuffer,j),It=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=ut(v);it(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,G,v.width,v.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,G,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,G,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,E)}else{let z=v.textures;for(let j=0;j<z.length;j++){let G=z[j],It=r.convert(G.format,G.colorSpace),ct=r.convert(G.type),Rt=S(G.internalFormat,It,ct,G.colorSpace),Ct=ut(v);N&&it(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,Rt,v.width,v.height):it(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,Rt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(v.depthTexture);z.__renderTarget=v,(!z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);let j=z.__webglTexture,G=ut(v);if(v.depthTexture.format===Br)it(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(v.depthTexture.format===ea)it(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Qt(E){let v=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let z=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),z){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,z.removeEventListener("dispose",j)};z.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=z}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let z=E.texture.mipmaps;z&&z.length>0?At(v.__webglFramebuffer[0],E):At(v.__webglFramebuffer,E)}else if(N){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]===void 0)v.__webglDepthbuffer[z]=n.createRenderbuffer(),Nt(v.__webglDepthbuffer[z],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=v.__webglDepthbuffer[z];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,G)}}else{let z=E.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Nt(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,G)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(E,v,N){let z=i.get(E);v!==void 0&&St(z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Qt(E)}function w(E){let v=E.texture,N=i.get(E),z=i.get(v);E.addEventListener("dispose",I);let j=E.textures,G=E.isWebGLCubeRenderTarget===!0,It=j.length>1;if(It||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=v.version,a.memory.textures++),G){N.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<v.mipmaps.length;Rt++)N.__webglFramebuffer[ct][Rt]=n.createFramebuffer()}else N.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let ct=0;ct<v.mipmaps.length;ct++)N.__webglFramebuffer[ct]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(It)for(let ct=0,Rt=j.length;ct<Rt;ct++){let Ct=i.get(j[ct]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&it(E)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let Rt=j[ct];N.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ct]);let Ct=r.convert(Rt.format,Rt.colorSpace),st=r.convert(Rt.type),vt=S(Rt.internalFormat,Ct,st,Rt.colorSpace,E.isXRRenderTarget===!0),Vt=ut(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,vt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,N.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Nt(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),bt(n.TEXTURE_CUBE_MAP,v);for(let ct=0;ct<6;ct++)if(v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)St(N.__webglFramebuffer[ct][Rt],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else St(N.__webglFramebuffer[ct],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(v)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ct=0,Rt=j.length;ct<Rt;ct++){let Ct=j[ct],st=i.get(Ct),vt=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(vt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),bt(vt,Ct),St(N.__webglFramebuffer,E,Ct,n.COLOR_ATTACHMENT0+ct,vt,0),m(Ct)&&f(vt)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,z.__webglTexture),bt(ct,v),v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)St(N.__webglFramebuffer[Rt],E,v,n.COLOR_ATTACHMENT0,ct,Rt);else St(N.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,ct,0);m(v)&&f(ct),e.unbindTexture()}E.depthBuffer&&Qt(E)}function Q(E){let v=E.textures;for(let N=0,z=v.length;N<z;N++){let j=v[N];if(m(j)){let G=T(E),It=i.get(j).__webglTexture;e.bindTexture(G,It),f(G),e.unbindTexture()}}}let J=[],$=[];function Z(E){if(E.samples>0){if(it(E)===!1){let v=E.textures,N=E.width,z=E.height,j=n.COLOR_BUFFER_BIT,G=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(E),ct=v.length>1;if(ct)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Rt=E.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let st=i.get(v[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,N,z,0,0,N,z,j,n.NEAREST),l===!0&&(J.length=0,$.length=0,J.push(n.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(J.push(G),$.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let st=i.get(v[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ut(E){return Math.min(s.maxSamples,E.samples)}function it(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Xt(E,v){let N=E.colorSpace,z=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==js&&N!==ts&&(ne.getTransfer(N)===he?(z!==Jn||j!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),v}function Wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=H,this.rebindTextures=ye,this.setupRenderTarget=w,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=it}function rb(n,t){function e(i,s=ts){let r,a=ne.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ed)return n.BYTE;if(i===Td)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===ws)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===$n)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Cd)return n.RGB;if(i===Jn)return n.RGBA;if(i===Br)return n.DEPTH_COMPONENT;if(i===ea)return n.DEPTH_STENCIL;if(i===Pd)return n.RED;if(i===Dc)return n.RED_INTEGER;if(i===Id)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Fc)return n.RGBA_INTEGER;if(i===No||i===Oo||i===Bo||i===ko)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nc||i===Oc||i===Bc||i===kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Hc||i===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Hc)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Jc||i===Kc||i===jc||i===Qc||i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$c)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===sh||i===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ih)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===oh||i===lh||i===ch)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ob=`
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

}`,tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ve({vertexShader:ab,fragmentShader:ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new tf,f={},T=e.getContextAttributes(),S=null,x=null,C=[],A=[],I=new nt,U=null,b=new rn;b.viewport=new me;let M=new rn;M.viewport=new me;let P=[b,M],k=new fc,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=C[Y];return tt===void 0&&(tt=new Wr,C[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=C[Y];return tt===void 0&&(tt=new Wr,C[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=C[Y];return tt===void 0&&(tt=new Wr,C[Y]=tt),tt.getHandSpace()};function X(Y){let tt=A.indexOf(Y.inputSource);if(tt===-1)return;let St=C[tt];St!==void 0&&(St.update(Y.inputSource,Y.frame,c||a),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let Y=0;Y<C.length;Y++){let tt=A[Y];tt!==null&&(A[Y]=null,C[Y].disconnect(tt))}V=null,q=null,m.reset();for(let Y in f)delete f[Y];t.setRenderTarget(S),p=null,d=null,u=null,s=null,x=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),T.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Nt=null,At=null;T.depth&&(At=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=T.stencil?ea:Br,Nt=T.stencil?ta:ws);let Qt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new cn(d.textureWidth,d.textureHeight,{format:Jn,type:gi,depthTexture:new uo(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new cn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Y){for(let tt=0;tt<Y.removed.length;tt++){let St=Y.removed[tt],Nt=A.indexOf(St);Nt>=0&&(A[Nt]=null,C[Nt].disconnect(St))}for(let tt=0;tt<Y.added.length;tt++){let St=Y.added[tt],Nt=A.indexOf(St);if(Nt===-1){for(let Qt=0;Qt<C.length;Qt++)if(Qt>=A.length){A.push(St),Nt=Qt;break}else if(A[Qt]===null){A[Qt]=St,Nt=Qt;break}if(Nt===-1)break}let At=C[Nt];At&&At.connect(St)}}let H=new R,ht=new R;function mt(Y,tt,St){H.setFromMatrixPosition(tt.matrixWorld),ht.setFromMatrixPosition(St.matrixWorld);let Nt=H.distanceTo(ht),At=tt.projectionMatrix.elements,Qt=St.projectionMatrix.elements,ye=At[14]/(At[10]-1),w=At[14]/(At[10]+1),Q=(At[9]+1)/At[5],J=(At[9]-1)/At[5],$=(At[8]-1)/At[0],Z=(Qt[8]+1)/Qt[0],ut=ye*$,it=ye*Z,dt=Nt/(-$+Z),Xt=dt*-$;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Wt=ye+dt,E=w+dt,v=ut-Xt,N=it+(Nt-Xt),z=Q*w/E*Wt,j=J*w/E*Wt;Y.projectionMatrix.makePerspective(v,N,z,j,Wt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function xt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,St=Y.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=M.near=b.near=tt,k.far=M.far=b.far=St,(V!==k.near||q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,q=k.far),k.layers.mask=Y.layers.mask|6,b.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let Nt=Y.parent,At=k.cameras;xt(k,Nt);for(let Qt=0;Qt<At.length;Qt++)xt(At[Qt],Nt);At.length===2?mt(k,b,M):k.projectionMatrix.copy(b.projectionMatrix),bt(Y,k,Nt)};function bt(Y,tt,St){St===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=kr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return f[Y]};let $t=null;function ae(Y,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Nt=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Nt=!0);for(let w=0;w<St.length;w++){let Q=St[w],J=null;if(p!==null)J=p.getViewport(Q);else{let Z=u.getViewSubImage(d,Q);J=Z.viewport,w===0&&(t.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(x))}let $=P[w];$===void 0&&($=new rn,$.layers.enable(w),$.viewport=new me,P[w]=$),$.matrix.fromArray(Q.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Q.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),w===0&&(k.matrix.copy($.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Nt===!0&&k.cameras.push($)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let w=u.getDepthInformation(St[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let w=0;w<St.length;w++){let Q=St[w].camera;if(Q){let J=f[Q];J||(J=new fo,f[Q]=J);let $=u.getCameraImage(Q);J.sourceTexture=$}}}}for(let St=0;St<C.length;St++){let Nt=A[St],At=C[St];Nt!==null&&At!==void 0&&At.update(Nt,tt,c||a)}$t&&$t(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Kt=new kg;Kt.setAnimationLoop(ae),this.setAnimationLoop=function(Y){$t=Y},this.dispose=function(){}}},lr=new fi,lb=new Se;function cb(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Od(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,T,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===gn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===gn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let T=t.get(f),S=T.envMap,x=T.envMapRotation;S&&(m.envMap.value=S,lr.copy(x),lr.x*=-1,lr.y*=-1,lr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),m.envMapRotation.value.setFromMatrix4(lb.makeRotationFromEuler(lr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hb(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,S){let x=S.program;i.uniformBlockBinding(T,x)}function c(T,S){let x=s[T.id];x===void 0&&(g(T),x=h(T),s[T.id]=x,T.addEventListener("dispose",m));let C=S.program;i.updateUBOMapping(T,C);let A=t.render.frame;r[T.id]!==A&&(d(T),r[T.id]=A)}function h(T){let S=u();T.__bindingPointIndex=S;let x=n.createBuffer(),C=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,x),x}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let S=s[T.id],x=T.uniforms,C=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,I=x.length;A<I;A++){let U=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,M=U.length;b<M;b++){let P=U[b];if(p(P,A,b,C)===!0){let k=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],q=0;for(let X=0;X<V.length;X++){let W=V[X],et=_(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,k+q,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,S,x,C){let A=T.value,I=S+"_"+x;if(C[I]===void 0)return typeof A=="number"||typeof A=="boolean"?C[I]=A:C[I]=A.clone(),!0;{let U=C[I];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return C[I]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(T){let S=T.uniforms,x=0,C=16;for(let I=0,U=S.length;I<U;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let M=0,P=b.length;M<P;M++){let k=b[M],V=Array.isArray(k.value)?k.value:[k.value];for(let q=0,X=V.length;q<X;q++){let W=V[q],et=_(W),H=x%C,ht=H%et.boundary,mt=H+ht;x+=ht,mt!==0&&C-mt<et.storage&&(x+=C-mt),k.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=et.storage}}}let A=x%C;return A>0&&(x+=C-A),T.__size=x,T.__cache={},this}function _(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let T in s)n.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var mh=class{constructor(t={}){let{canvas:e=og(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,T=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=Ln;let A=0,I=0,U=null,b=-1,M=null,P=new me,k=new me,V=null,q=new zt(0),X=0,W=e.width,et=e.height,H=1,ht=null,mt=null,xt=new me(0,0,W,et),bt=new me(0,0,W,et),$t=!1,ae=new Xr,Kt=!1,Y=!1,tt=new Se,St=new R,Nt=new me,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ye(){return U===null?H:1}let w=i;function Q(y,D){return e.getContext(y,D)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",rt,!1),w===null){let D="webgl2";if(w=Q(D,y),w===null)throw Q(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let J,$,Z,ut,it,dt,Xt,Wt,E,v,N,z,j,G,It,ct,Rt,Ct,st,vt,Vt,Dt,gt,Zt;function L(){J=new RM(w),J.init(),Dt=new rb(w,J),$=new MM(w,J,t,Dt),Z=new ib(w,J),$.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ut=new IM(w),it=new WS,dt=new sb(w,J,Z,it,$,Dt,ut),Xt=new bM(x),Wt=new AM(x),E=new Ox(w),gt=new xM(w,E),v=new CM(w,E,ut,gt),N=new DM(w,v,E,ut),st=new LM(w,$,dt),ct=new SM(it),z=new GS(x,Xt,Wt,J,$,gt,ct),j=new cb(x,it),G=new qS,It=new jS(J),Ct=new vM(x,Xt,Wt,Z,N,p,l),Rt=new eb(x,N,$),Zt=new hb(w,ut,$,Z),vt=new yM(w,J,ut),Vt=new PM(w,J,ut),ut.programs=z.programs,x.capabilities=$,x.extensions=J,x.properties=it,x.renderLists=G,x.shadowMap=Rt,x.state=Z,x.info=ut}L();let lt=new ef(x,w);this.xr=lt,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let y=J.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=J.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(y){y!==void 0&&(H=y,this.setSize(W,et,!1))},this.getSize=function(y){return y.set(W,et)},this.setSize=function(y,D,O=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,et=D,e.width=Math.floor(y*H),e.height=Math.floor(D*H),O===!0&&(e.style.width=y+"px",e.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(W*H,et*H).floor()},this.setDrawingBufferSize=function(y,D,O){W=y,et=D,H=O,e.width=Math.floor(y*O),e.height=Math.floor(D*O),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(P)},this.getViewport=function(y){return y.copy(xt)},this.setViewport=function(y,D,O,B){y.isVector4?xt.set(y.x,y.y,y.z,y.w):xt.set(y,D,O,B),Z.viewport(P.copy(xt).multiplyScalar(H).round())},this.getScissor=function(y){return y.copy(bt)},this.setScissor=function(y,D,O,B){y.isVector4?bt.set(y.x,y.y,y.z,y.w):bt.set(y,D,O,B),Z.scissor(k.copy(bt).multiplyScalar(H).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(y){Z.setScissorTest($t=y)},this.setOpaqueSort=function(y){ht=y},this.setTransparentSort=function(y){mt=y},this.getClearColor=function(y){return y.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,O=!0){let B=0;if(y){let F=!1;if(U!==null){let at=U.texture.format;F=at===Fc||at===Uc||at===Dc}if(F){let at=U.texture.type,_t=at===gi||at===ws||at===Qr||at===ta||at===Ic||at===Lc,Tt=Ct.getClearColor(),Mt=Ct.getClearAlpha(),Ht=Tt.r,Gt=Tt.g,Bt=Tt.b;_t?(g[0]=Ht,g[1]=Gt,g[2]=Bt,g[3]=Mt,w.clearBufferuiv(w.COLOR,0,g)):(_[0]=Ht,_[1]=Gt,_[2]=Bt,_[3]=Mt,w.clearBufferiv(w.COLOR,0,_))}else B|=w.COLOR_BUFFER_BIT}D&&(B|=w.DEPTH_BUFFER_BIT),O&&(B|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Ct.dispose(),G.dispose(),It.dispose(),it.dispose(),Xt.dispose(),Wt.dispose(),N.dispose(),gt.dispose(),Zt.dispose(),z.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Si),lt.removeEventListener("sessionend",Wp),Gs.stop()};function ft(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let y=ut.autoReset,D=Rt.enabled,O=Rt.autoUpdate,B=Rt.needsUpdate,F=Rt.type;L(),ut.autoReset=y,Rt.enabled=D,Rt.autoUpdate=O,Rt.needsUpdate=B,Rt.type=F}function rt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function K(y){let D=y.target;D.removeEventListener("dispose",K),Pt(D)}function Pt(y){qt(y),it.remove(y)}function qt(y){let D=it.get(y).programs;D!==void 0&&(D.forEach(function(O){z.releaseProgram(O)}),y.isShaderMaterial&&z.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,O,B,F,at){D===null&&(D=At);let _t=F.isMesh&&F.matrixWorld.determinant()<0,Tt=uv(y,D,O,B,F);Z.setMaterial(B,_t);let Mt=O.index,Ht=1;if(B.wireframe===!0){if(Mt=v.getWireframeAttribute(O),Mt===void 0)return;Ht=2}let Gt=O.drawRange,Bt=O.attributes.position,te=Gt.start*Ht,ge=(Gt.start+Gt.count)*Ht;at!==null&&(te=Math.max(te,at.start*Ht),ge=Math.min(ge,(at.start+at.count)*Ht)),Mt!==null?(te=Math.max(te,0),ge=Math.min(ge,Mt.count)):Bt!=null&&(te=Math.max(te,0),ge=Math.min(ge,Bt.count));let Be=ge-te;if(Be<0||Be===1/0)return;gt.setup(F,B,Tt,O,Mt);let we,_e=vt;if(Mt!==null&&(we=E.get(Mt),_e=Vt,_e.setIndex(we)),F.isMesh)B.wireframe===!0?(Z.setLineWidth(B.wireframeLinewidth*ye()),_e.setMode(w.LINES)):_e.setMode(w.TRIANGLES);else if(F.isLine){let kt=B.linewidth;kt===void 0&&(kt=1),Z.setLineWidth(kt*ye()),F.isLineSegments?_e.setMode(w.LINES):F.isLineLoop?_e.setMode(w.LINE_LOOP):_e.setMode(w.LINE_STRIP)}else F.isPoints?_e.setMode(w.POINTS):F.isSprite&&_e.setMode(w.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))_e.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let kt=F._multiDrawStarts,Ue=F._multiDrawCounts,le=F._multiDrawCount,Rn=Mt?E.get(Mt).bytesPerElement:1,yr=it.get(B).currentProgram.getUniforms();for(let Cn=0;Cn<le;Cn++)yr.setValue(w,"_gl_DrawID",Cn),_e.render(kt[Cn]/Rn,Ue[Cn])}else if(F.isInstancedMesh)_e.renderInstances(te,Be,F.count);else if(O.isInstancedBufferGeometry){let kt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ue=Math.min(O.instanceCount,kt);_e.renderInstances(te,Be,Ue)}else _e.render(te,Be)};function Me(y,D,O){y.transparent===!0&&y.side===Zn&&y.forceSinglePass===!1?(y.side=gn,y.needsUpdate=!0,ul(y,D,O),y.side=Zi,y.needsUpdate=!0,ul(y,D,O),y.side=Zn):ul(y,D,O)}this.compile=function(y,D,O=null){O===null&&(O=y),f=It.get(O),f.init(D),S.push(f),O.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),y!==O&&y.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let B=new Set;return y.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let at=F.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){let Tt=at[_t];Me(Tt,O,F),B.add(Tt)}else Me(at,O,F),B.add(at)}),f=S.pop(),B},this.compileAsync=function(y,D,O=null){let B=this.compile(y,D,O);return new Promise(F=>{function at(){if(B.forEach(function(_t){it.get(_t).currentProgram.isReady()&&B.delete(_t)}),B.size===0){F(y);return}setTimeout(at,10)}J.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ue=null;function zi(y){ue&&ue(y)}function Si(){Gs.stop()}function Wp(){Gs.start()}let Gs=new kg;Gs.setAnimationLoop(zi),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(y){ue=y,lt.setAnimationLoop(y),y===null?Gs.stop():Gs.start()},lt.addEventListener("sessionstart",Si),lt.addEventListener("sessionend",Wp),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(D),D=lt.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,D,U),f=It.get(y,S.length),f.init(D),S.push(f),tt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),ae.setFromProjectionMatrix(tt,ui,D.reversedDepth),Y=this.localClippingEnabled,Kt=ct.init(this.clippingPlanes,Y),m=G.get(y,T.length),m.init(),T.push(m),lt.enabled===!0&&lt.isPresenting===!0){let at=x.xr.getDepthSensingMesh();at!==null&&Iu(at,D,-1/0,x.sortObjects)}Iu(y,D,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ht,mt),Qt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Qt&&Ct.addToRenderList(m,y),this.info.render.frame++,Kt===!0&&ct.beginShadows();let O=f.state.shadowsArray;Rt.render(O,y,D),Kt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=m.opaque,F=m.transmissive;if(f.setupLights(),D.isArrayCamera){let at=D.cameras;if(F.length>0)for(let _t=0,Tt=at.length;_t<Tt;_t++){let Mt=at[_t];qp(B,F,y,Mt)}Qt&&Ct.render(y);for(let _t=0,Tt=at.length;_t<Tt;_t++){let Mt=at[_t];Xp(m,y,Mt,Mt.viewport)}}else F.length>0&&qp(B,F,y,D),Qt&&Ct.render(y),Xp(m,y,D);U!==null&&I===0&&(dt.updateMultisampleRenderTarget(U),dt.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(x,y,D),gt.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],Kt===!0&&ct.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Iu(y,D,O,B){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ae.intersectsSprite(y)){B&&Nt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(tt);let _t=N.update(y),Tt=y.material;Tt.visible&&m.push(y,_t,Tt,O,Nt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ae.intersectsObject(y))){let _t=N.update(y),Tt=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Nt.copy(y.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(y.matrixWorld).applyMatrix4(tt)),Array.isArray(Tt)){let Mt=_t.groups;for(let Ht=0,Gt=Mt.length;Ht<Gt;Ht++){let Bt=Mt[Ht],te=Tt[Bt.materialIndex];te&&te.visible&&m.push(y,_t,te,O,Nt.z,Bt)}}else Tt.visible&&m.push(y,_t,Tt,O,Nt.z,null)}}let at=y.children;for(let _t=0,Tt=at.length;_t<Tt;_t++)Iu(at[_t],D,O,B)}function Xp(y,D,O,B){let F=y.opaque,at=y.transmissive,_t=y.transparent;f.setupLightsView(O),Kt===!0&&ct.setGlobalState(x.clippingPlanes,O),B&&Z.viewport(P.copy(B)),F.length>0&&hl(F,D,O),at.length>0&&hl(at,D,O),_t.length>0&&hl(_t,D,O),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function qp(y,D,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[B.id]===void 0&&(f.state.transmissionRenderTarget[B.id]=new cn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?$n:gi,minFilter:Ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let at=f.state.transmissionRenderTarget[B.id],_t=B.viewport||P;at.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);let Tt=x.getRenderTarget(),Mt=x.getActiveCubeFace(),Ht=x.getActiveMipmapLevel();x.setRenderTarget(at),x.getClearColor(q),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Qt&&Ct.render(O);let Gt=x.toneMapping;x.toneMapping=Qi;let Bt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),f.setupLightsView(B),Kt===!0&&ct.setGlobalState(x.clippingPlanes,B),hl(y,O,B),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),J.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ge=0,Be=D.length;ge<Be;ge++){let we=D[ge],_e=we.object,kt=we.geometry,Ue=we.material,le=we.group;if(Ue.side===Zn&&_e.layers.test(B.layers)){let Rn=Ue.side;Ue.side=gn,Ue.needsUpdate=!0,Yp(_e,O,B,kt,Ue,le),Ue.side=Rn,Ue.needsUpdate=!0,te=!0}}te===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}x.setRenderTarget(Tt,Mt,Ht),x.setClearColor(q,X),Bt!==void 0&&(B.viewport=Bt),x.toneMapping=Gt}function hl(y,D,O){let B=D.isScene===!0?D.overrideMaterial:null;for(let F=0,at=y.length;F<at;F++){let _t=y[F],Tt=_t.object,Mt=_t.geometry,Ht=_t.group,Gt=_t.material;Gt.allowOverride===!0&&B!==null&&(Gt=B),Tt.layers.test(O.layers)&&Yp(Tt,D,O,Mt,Gt,Ht)}}function Yp(y,D,O,B,F,at){y.onBeforeRender(x,D,O,B,F,at),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),F.onBeforeRender(x,D,O,B,y,at),F.transparent===!0&&F.side===Zn&&F.forceSinglePass===!1?(F.side=gn,F.needsUpdate=!0,x.renderBufferDirect(O,D,B,F,y,at),F.side=Zi,F.needsUpdate=!0,x.renderBufferDirect(O,D,B,F,y,at),F.side=Zn):x.renderBufferDirect(O,D,B,F,y,at),y.onAfterRender(x,D,O,B,F,at)}function ul(y,D,O){D.isScene!==!0&&(D=At);let B=it.get(y),F=f.state.lights,at=f.state.shadowsArray,_t=F.state.version,Tt=z.getParameters(y,F.state,at,D,O),Mt=z.getProgramCacheKey(Tt),Ht=B.programs;B.environment=y.isMeshStandardMaterial?D.environment:null,B.fog=D.fog,B.envMap=(y.isMeshStandardMaterial?Wt:Xt).get(y.envMap||B.environment),B.envMapRotation=B.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Ht===void 0&&(y.addEventListener("dispose",K),Ht=new Map,B.programs=Ht);let Gt=Ht.get(Mt);if(Gt!==void 0){if(B.currentProgram===Gt&&B.lightsStateVersion===_t)return $p(y,Tt),Gt}else Tt.uniforms=z.getUniforms(y),y.onBeforeCompile(Tt,x),Gt=z.acquireProgram(Tt,Mt),Ht.set(Mt,Gt),B.uniforms=Tt.uniforms;let Bt=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Bt.clippingPlanes=ct.uniform),$p(y,Tt),B.needsLights=fv(y),B.lightsStateVersion=_t,B.needsLights&&(Bt.ambientLightColor.value=F.state.ambient,Bt.lightProbe.value=F.state.probe,Bt.directionalLights.value=F.state.directional,Bt.directionalLightShadows.value=F.state.directionalShadow,Bt.spotLights.value=F.state.spot,Bt.spotLightShadows.value=F.state.spotShadow,Bt.rectAreaLights.value=F.state.rectArea,Bt.ltc_1.value=F.state.rectAreaLTC1,Bt.ltc_2.value=F.state.rectAreaLTC2,Bt.pointLights.value=F.state.point,Bt.pointLightShadows.value=F.state.pointShadow,Bt.hemisphereLights.value=F.state.hemi,Bt.directionalShadowMap.value=F.state.directionalShadowMap,Bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Bt.spotShadowMap.value=F.state.spotShadowMap,Bt.spotLightMatrix.value=F.state.spotLightMatrix,Bt.spotLightMap.value=F.state.spotLightMap,Bt.pointShadowMap.value=F.state.pointShadowMap,Bt.pointShadowMatrix.value=F.state.pointShadowMatrix),B.currentProgram=Gt,B.uniformsList=null,Gt}function Zp(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=sa.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function $p(y,D){let O=it.get(y);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function uv(y,D,O,B,F){D.isScene!==!0&&(D=At),dt.resetTextureUnits();let at=D.fog,_t=B.isMeshStandardMaterial?D.environment:null,Tt=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:js,Mt=(B.isMeshStandardMaterial?Wt:Xt).get(B.envMap||_t),Ht=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Gt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Bt=!!O.morphAttributes.position,te=!!O.morphAttributes.normal,ge=!!O.morphAttributes.color,Be=Qi;B.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Be=x.toneMapping);let we=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,_e=we!==void 0?we.length:0,kt=it.get(B),Ue=f.state.lights;if(Kt===!0&&(Y===!0||y!==M)){let pn=y===M&&B.id===b;ct.setState(B,y,pn)}let le=!1;B.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ue.state.version||kt.outputColorSpace!==Tt||F.isBatchedMesh&&kt.batching===!1||!F.isBatchedMesh&&kt.batching===!0||F.isBatchedMesh&&kt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&kt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&kt.instancing===!1||!F.isInstancedMesh&&kt.instancing===!0||F.isSkinnedMesh&&kt.skinning===!1||!F.isSkinnedMesh&&kt.skinning===!0||F.isInstancedMesh&&kt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&kt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&kt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&kt.instancingMorph===!1&&F.morphTexture!==null||kt.envMap!==Mt||B.fog===!0&&kt.fog!==at||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ct.numPlanes||kt.numIntersection!==ct.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Gt||kt.morphTargets!==Bt||kt.morphNormals!==te||kt.morphColors!==ge||kt.toneMapping!==Be||kt.morphTargetsCount!==_e)&&(le=!0):(le=!0,kt.__version=B.version);let Rn=kt.currentProgram;le===!0&&(Rn=ul(B,D,F));let yr=!1,Cn=!1,ka=!1,Fe=Rn.getUniforms(),Wn=kt.uniforms;if(Z.useProgram(Rn.program)&&(yr=!0,Cn=!0,ka=!0),B.id!==b&&(b=B.id,Cn=!0),yr||M!==y){Z.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Fe.setValue(w,"projectionMatrix",y.projectionMatrix),Fe.setValue(w,"viewMatrix",y.matrixWorldInverse);let Mn=Fe.map.cameraPosition;Mn!==void 0&&Mn.setValue(w,St.setFromMatrixPosition(y.matrixWorld)),$.logarithmicDepthBuffer&&Fe.setValue(w,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Fe.setValue(w,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Cn=!0,ka=!0)}if(F.isSkinnedMesh){Fe.setOptional(w,F,"bindMatrix"),Fe.setOptional(w,F,"bindMatrixInverse");let pn=F.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Fe.setValue(w,"boneTexture",pn.boneTexture,dt))}F.isBatchedMesh&&(Fe.setOptional(w,F,"batchingTexture"),Fe.setValue(w,"batchingTexture",F._matricesTexture,dt),Fe.setOptional(w,F,"batchingIdTexture"),Fe.setValue(w,"batchingIdTexture",F._indirectTexture,dt),Fe.setOptional(w,F,"batchingColorTexture"),F._colorsTexture!==null&&Fe.setValue(w,"batchingColorTexture",F._colorsTexture,dt));let Xn=O.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&st.update(F,O,Rn),(Cn||kt.receiveShadow!==F.receiveShadow)&&(kt.receiveShadow=F.receiveShadow,Fe.setValue(w,"receiveShadow",F.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(Wn.envMap.value=Mt,Wn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&D.environment!==null&&(Wn.envMapIntensity.value=D.environmentIntensity),Cn&&(Fe.setValue(w,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&dv(Wn,ka),at&&B.fog===!0&&j.refreshFogUniforms(Wn,at),j.refreshMaterialUniforms(Wn,B,H,et,f.state.transmissionRenderTarget[y.id]),sa.upload(w,Zp(kt),Wn,dt)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(sa.upload(w,Zp(kt),Wn,dt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Fe.setValue(w,"center",F.center),Fe.setValue(w,"modelViewMatrix",F.modelViewMatrix),Fe.setValue(w,"normalMatrix",F.normalMatrix),Fe.setValue(w,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let pn=B.uniformsGroups;for(let Mn=0,Lu=pn.length;Mn<Lu;Mn++){let Ws=pn[Mn];Zt.update(Ws,Rn),Zt.bind(Ws,Rn)}}return Rn}function dv(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function fv(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,D,O){let B=it.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),it.get(y.texture).__webglTexture=D,it.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let O=it.get(y);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};let pv=w.createFramebuffer();this.setRenderTarget=function(y,D=0,O=0){U=y,A=D,I=O;let B=!0,F=null,at=!1,_t=!1;if(y){let Mt=it.get(y);if(Mt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(w.FRAMEBUFFER,null),B=!1;else if(Mt.__webglFramebuffer===void 0)dt.setupRenderTarget(y);else if(Mt.__hasExternalTextures)dt.rebindTextures(y,it.get(y.texture).__webglTexture,it.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Bt=y.depthTexture;if(Mt.__boundDepthTexture!==Bt){if(Bt!==null&&it.has(Bt)&&(y.width!==Bt.image.width||y.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(y)}}let Ht=y.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(_t=!0);let Gt=it.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Gt[D])?F=Gt[D][O]:F=Gt[D],at=!0):y.samples>0&&dt.useMultisampledRTT(y)===!1?F=it.get(y).__webglMultisampledFramebuffer:Array.isArray(Gt)?F=Gt[O]:F=Gt,P.copy(y.viewport),k.copy(y.scissor),V=y.scissorTest}else P.copy(xt).multiplyScalar(H).floor(),k.copy(bt).multiplyScalar(H).floor(),V=$t;if(O!==0&&(F=pv),Z.bindFramebuffer(w.FRAMEBUFFER,F)&&B&&Z.drawBuffers(y,F),Z.viewport(P),Z.scissor(k),Z.setScissorTest(V),at){let Mt=it.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+D,Mt.__webglTexture,O)}else if(_t){let Mt=D;for(let Ht=0;Ht<y.textures.length;Ht++){let Gt=it.get(y.textures[Ht]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ht,Gt.__webglTexture,O,Mt)}}else if(y!==null&&O!==0){let Mt=it.get(y.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Mt.__webglTexture,O)}b=-1},this.readRenderTargetPixels=function(y,D,O,B,F,at,_t,Tt=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=it.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt){Z.bindFramebuffer(w.FRAMEBUFFER,Mt);try{let Ht=y.textures[Tt],Gt=Ht.format,Bt=Ht.type;if(!$.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-B&&O>=0&&O<=y.height-F&&(y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Tt),w.readPixels(D,O,B,F,Dt.convert(Gt),Dt.convert(Bt),at))}finally{let Ht=U!==null?it.get(U).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(y,D,O,B,F,at,_t,Tt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=it.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt)if(D>=0&&D<=y.width-B&&O>=0&&O<=y.height-F){Z.bindFramebuffer(w.FRAMEBUFFER,Mt);let Ht=y.textures[Tt],Gt=Ht.format,Bt=Ht.type;if(!$.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,te),w.bufferData(w.PIXEL_PACK_BUFFER,at.byteLength,w.STREAM_READ),y.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Tt),w.readPixels(D,O,B,F,Dt.convert(Gt),Dt.convert(Bt),0);let ge=U!==null?it.get(U).__webglFramebuffer:null;Z.bindFramebuffer(w.FRAMEBUFFER,ge);let Be=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await lg(w,Be,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,te),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,at),w.deleteBuffer(te),w.deleteSync(Be),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,O=0){let B=Math.pow(2,-O),F=Math.floor(y.image.width*B),at=Math.floor(y.image.height*B),_t=D!==null?D.x:0,Tt=D!==null?D.y:0;dt.setTexture2D(y,0),w.copyTexSubImage2D(w.TEXTURE_2D,O,0,0,_t,Tt,F,at),Z.unbindTexture()};let mv=w.createFramebuffer(),gv=w.createFramebuffer();this.copyTextureToTexture=function(y,D,O=null,B=null,F=0,at=null){at===null&&(F!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let _t,Tt,Mt,Ht,Gt,Bt,te,ge,Be,we=y.isCompressedTexture?y.mipmaps[at]:y.image;if(O!==null)_t=O.max.x-O.min.x,Tt=O.max.y-O.min.y,Mt=O.isBox3?O.max.z-O.min.z:1,Ht=O.min.x,Gt=O.min.y,Bt=O.isBox3?O.min.z:0;else{let Xn=Math.pow(2,-F);_t=Math.floor(we.width*Xn),Tt=Math.floor(we.height*Xn),y.isDataArrayTexture?Mt=we.depth:y.isData3DTexture?Mt=Math.floor(we.depth*Xn):Mt=1,Ht=0,Gt=0,Bt=0}B!==null?(te=B.x,ge=B.y,Be=B.z):(te=0,ge=0,Be=0);let _e=Dt.convert(D.format),kt=Dt.convert(D.type),Ue;D.isData3DTexture?(dt.setTexture3D(D,0),Ue=w.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(dt.setTexture2DArray(D,0),Ue=w.TEXTURE_2D_ARRAY):(dt.setTexture2D(D,0),Ue=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,D.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,D.unpackAlignment);let le=w.getParameter(w.UNPACK_ROW_LENGTH),Rn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),yr=w.getParameter(w.UNPACK_SKIP_PIXELS),Cn=w.getParameter(w.UNPACK_SKIP_ROWS),ka=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,we.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,we.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ht),w.pixelStorei(w.UNPACK_SKIP_ROWS,Gt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Bt);let Fe=y.isDataArrayTexture||y.isData3DTexture,Wn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Xn=it.get(y),pn=it.get(D),Mn=it.get(Xn.__renderTarget),Lu=it.get(pn.__renderTarget);Z.bindFramebuffer(w.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,Lu.__webglFramebuffer);for(let Ws=0;Ws<Mt;Ws++)Fe&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,it.get(y).__webglTexture,F,Bt+Ws),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,it.get(D).__webglTexture,at,Be+Ws)),w.blitFramebuffer(Ht,Gt,_t,Tt,te,ge,_t,Tt,w.DEPTH_BUFFER_BIT,w.NEAREST);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(F!==0||y.isRenderTargetTexture||it.has(y)){let Xn=it.get(y),pn=it.get(D);Z.bindFramebuffer(w.READ_FRAMEBUFFER,mv),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,gv);for(let Mn=0;Mn<Mt;Mn++)Fe?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Xn.__webglTexture,F,Bt+Mn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Xn.__webglTexture,F),Wn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pn.__webglTexture,at,Be+Mn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,pn.__webglTexture,at),F!==0?w.blitFramebuffer(Ht,Gt,_t,Tt,te,ge,_t,Tt,w.COLOR_BUFFER_BIT,w.NEAREST):Wn?w.copyTexSubImage3D(Ue,at,te,ge,Be+Mn,Ht,Gt,_t,Tt):w.copyTexSubImage2D(Ue,at,te,ge,Ht,Gt,_t,Tt);Z.bindFramebuffer(w.READ_FRAMEBUFFER,null),Z.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Wn?y.isDataTexture||y.isData3DTexture?w.texSubImage3D(Ue,at,te,ge,Be,_t,Tt,Mt,_e,kt,we.data):D.isCompressedArrayTexture?w.compressedTexSubImage3D(Ue,at,te,ge,Be,_t,Tt,Mt,_e,we.data):w.texSubImage3D(Ue,at,te,ge,Be,_t,Tt,Mt,_e,kt,we):y.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,at,te,ge,_t,Tt,_e,kt,we.data):y.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,at,te,ge,we.width,we.height,_e,we.data):w.texSubImage2D(w.TEXTURE_2D,at,te,ge,_t,Tt,_e,kt,we);w.pixelStorei(w.UNPACK_ROW_LENGTH,le),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Rn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,yr),w.pixelStorei(w.UNPACK_SKIP_ROWS,Cn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,ka),at===0&&D.generateMipmaps&&w.generateMipmap(Ue),Z.unbindTexture()},this.initRenderTarget=function(y){it.get(y).__webglFramebuffer===void 0&&dt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?dt.setTextureCube(y,0):y.isData3DTexture?dt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?dt.setTexture2DArray(y,0):dt.setTexture2D(y,0),Z.unbindTexture()},this.resetState=function(){A=0,I=0,U=null,Z.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var aa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},db=new Kr(-1,1,1,-1,0,1),sf=class extends Pe{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},fb=new sf,As=class{constructor(t){this._mesh=new be(fb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,db)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _h=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=es.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new As(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ho=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vh=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _h(aa),this.copyPass.material.blending=mi,this.clock=new Lo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ho!==void 0&&(a instanceof Ho?i=!0:a instanceof vh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yh=class extends Fn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Wg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var oa=class n extends Fn{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:$n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new cn(r,a,{type:$n});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new cn(r,a,{type:$n});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Wg;this.highPassUniforms=es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=es.clone(aa.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new zt,this._oldClearAlpha=1,this._basic=new wi,this._fsQuad=new As(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};oa.BlurDirectionX=new nt(1,0);oa.BlurDirectionY=new nt(0,1);var Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Mh=class extends Fn{constructor(){super(),this.uniforms=es.clone(Vo.uniforms),this.material=new Ro({name:Vo.name,uniforms:this.uniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader}),this._fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ec&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sh=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),bh=n=>{let t=Sh(n);return t*t*(3-2*t)},Eh=class{constructor(){this.started=null,this.duration=8.5}start(t,e=!1){return this.sample(t).active?!1:(this.started=t,this.fromDark=e,!0)}cancel(){this.started=null}sample(t){if(this.started===null)return{active:!1,progress:1,reveal:1.08,blend:0,star:1,flare:0,giftsReveal:1,giftFlash:0};let e=Math.max(0,t-this.started),i=Sh((e-.65)/6.6),s=e<this.duration;return{active:s,progress:i,reveal:-.06+i*1.14,blend:s?this.fromDark?1:bh(e/.55):0,star:bh((i-.93)/.07),flare:e>7.25&&s?Math.sin(Sh((e-7.25)/1.25)*Math.PI):0,giftsReveal:i<1?0:bh((e-7.25)/.72),giftFlash:e>7.25&&e<8.35?Math.sin(Sh((e-7.25)/1.1)*Math.PI):0}}},Th=class{constructor(){this.until=0,this.strength=0,this.duration=60,this.started=null}start(t){let e=t>=this.until;return e&&(this.started=t,this.strength=Math.max(this.strength,.22)),this.until=t+this.duration,e}stop(){this.until=0}update(t,e){let i=t<this.until,s=i?.22+.78*bh((t-this.started)/12):0;return this.strength+=(s-this.strength)*(1-Math.exp(-e*(i?.8:.7))),{active:i,strength:this.strength,remaining:Math.max(0,Math.ceil(this.until-t))}}};var Go=class{constructor(t,e,i=Math.random){this.capacity=t,this.rate=e,this.random=i,this.credit=0,this.cursor=0,this.positions=new Float32Array(t*3),this.opacity=new Float32Array(t),this.sizes=Float32Array.from({length:t},()=>.55+i()*.8),this.alive=new Uint8Array(t),this.age=new Float32Array(t),this.speed=new Float32Array(t),this.phase=Float32Array.from({length:t},()=>i()*Math.PI*2),this.count=0,this.landed=0,this.clear()}clear(){this.alive.fill(0),this.opacity.fill(0),this.credit=0,this.count=0;for(let t=0;t<this.capacity;t++)this.positions[t*3+1]=-1e4}emit(t,e,i,s){let r=0;for(;r<t&&this.count<this.capacity;){for(;this.alive[this.cursor];)this.cursor=(this.cursor+1)%this.capacity;let a=this.cursor,o=e(this.random);this.cursor=(this.cursor+1)%this.capacity,this.positions.set([o.x,o.y,o.z],a*3),this.age[a]=0,this.opacity[a]=.55*s,this.speed[a]=Math.max(.01,(o.y-i)/(22+this.random()*14)),this.alive[a]=1,this.count++,r++}return r}update(t,e,i,s){this.credit+=t*this.rate*e,this.credit-=this.emit(Math.floor(this.credit),i,s,e),this.count===this.capacity&&(this.credit=Math.min(this.credit,1));for(let r=0;r<this.capacity;r++){if(!this.alive[r])continue;let a=r*3;this.age[r]+=t,this.positions[a]+=Math.sin(this.phase[r]+this.age[r]*.16)*t*.025,this.positions[a+1]-=this.speed[r]*t,this.positions[a+1]<=s?(this.alive[r]=0,this.opacity[r]=0,this.positions[a+1]=-1e4,this.count--,this.landed++):this.opacity[r]=(.55+.45*Math.min(1,this.age[r]/1.2))*Math.min(1,(this.positions[a+1]-s)/.45)*e}}};var _i=[{title:"\u4E00\u4E2A\u6E29\u6696\u7684\u62E5\u62B1",message:`\u628A\u4ECA\u5929\u7684\u75B2\u60EB\uFF0C\u4EA4\u7ED9\u8FD9\u4E2A\u62E5\u62B1\u3002
\u613F\u4F60\u88AB\u6E29\u67D4\u4EE5\u5F85\uFF0C\u4E5F\u88AB\u575A\u5B9A\u5730\u9009\u62E9\u3002`,color:"#c98090"},{title:"\u4E00\u573A\u53EA\u5C5E\u4E8E\u4F60\u7684\u7EA6\u4F1A",message:`\u627E\u4E00\u4E2A\u6709\u665A\u98CE\u7684\u591C\u665A\uFF0C\u4E00\u8D77\u770B\u706F\u3001\u6563\u6B65\u3002
\u4E0D\u8D76\u65F6\u95F4\uFF0C\u53EA\u6162\u6162\u559C\u6B22\u8FD9\u4E00\u523B\u3002`,color:"#8ab8a5"},{title:"\u4E00\u9897\u6C38\u4E0D\u7184\u706D\u7684\u661F",message:`\u5982\u679C\u524D\u65B9\u5076\u5C14\u6709\u70B9\u6697\uFF0C
\u5C31\u628A\u8FD9\u9897\u661F\u653E\u8FDB\u53E3\u888B\uFF0C\u966A\u4F60\u8D70\u4E00\u6BB5\u3002`,color:"#e6c890"},{title:"\u4E00\u5C01\u5199\u7ED9\u4F60\u7684\u60C5\u4E66",message:`\u6D6A\u6F2B\u4E0D\u662F\u67D0\u4E00\u4E2A\u7279\u522B\u7684\u65E5\u5B50\uFF0C
\u662F\u5E73\u51E1\u7684\u6BCF\u4E00\u5929\uFF0C\u90FD\u60F3\u4E0E\u4F60\u5206\u4EAB\u3002`,color:"#c5a5d1"},{title:"\u4E00\u5F20\u51AC\u65E5\u5FC3\u613F\u5238",message:`\u70ED\u53EF\u53EF\u3001\u7B2C\u4E00\u573A\u96EA\u3001\u4E00\u6B21\u8BF4\u8D70\u5C31\u8D70\u7684\u65C5\u884C\u3002
\u4F60\u7684\u4E0B\u4E00\u4E2A\u5C0F\u5C0F\u5FC3\u613F\uFF0C\u503C\u5F97\u8BA4\u771F\u5B9E\u73B0\u3002`,color:"#a1d5dc"},{title:"\u6240\u6709\u7F8E\u597D\u7684\u660E\u5929",message:`\u613F\u65B0\u7684\u4E00\u5E74\uFF0C\u6709\u4EBA\u966A\u4F60\u770B\u843D\u65E5\uFF0C
\u6709\u4EBA\u542C\u4F60\u8BF4\u65E5\u5E38\uFF0C\u6709\u7231\u53EF\u671F\u5F85\u3002`,color:"#d9949e"},{title:"\u4E00\u676F\u6696\u51AC\u70ED\u53EF\u53EF",message:`\u628A\u53CC\u624B\u6367\u6696\uFF0C\u628A\u5FC3\u4E8B\u653E\u8F7B\u3002
\u613F\u8FD9\u4E2A\u51AC\u5929\uFF0C\u6709\u70ED\u53EF\u53EF\uFF0C\u4E5F\u6709\u6211\u3002`,color:"#d9b487"},{title:"\u4E00\u6B21\u5E76\u80A9\u770B\u96EA",message:`\u7B49\u96EA\u843D\u4E0B\uFF0C\u6211\u4EEC\u5C31\u6162\u6162\u8D70\u3002
\u8BA9\u80A9\u5934\u7684\u96EA\uFF0C\u8BB0\u4F4F\u9760\u8FD1\u5F7C\u6B64\u7684\u8FD9\u4E00\u523B\u3002`,color:"#b9dce6"},{title:"\u4E00\u5F20\u901A\u5F80\u8FDC\u65B9\u7684\u8F66\u7968",message:`\u628A\u60F3\u53BB\u7684\u5730\u65B9\u5199\u8FDB\u5FC3\u613F\u6E05\u5355\uFF0C
\u4E0B\u4E00\u7AD9\uFF0C\u613F\u6211\u4EEC\u4E00\u8D77\u62B5\u8FBE\u3002`,color:"#b3c9a4"},{title:"\u4E00\u4EFD\u65B0\u5E74\u7684\u597D\u8FD0",message:`\u613F\u6240\u6709\u8BA4\u771F\u8BB8\u4E0B\u7684\u613F\u671B\uFF0C
\u90FD\u5728\u65B0\u7684\u4E00\u5E74\uFF0C\u6084\u6084\u5F00\u82B1\u3002`,color:"#d4a3c5"}],Xg=[[90,1.8],[18,.65],[162,-.4],[54,-1.5],[126,-2.45],[-18,-2.5],[-54,1.3],[-90,.1],[-126,-1],[-162,-2.05]].map(([n,t])=>{let e=(t+2.65)/5.85,i=2.23*Math.pow(1-e,.85)+.18,s=n*Math.PI/180;return[Math.cos(s)*i,t,Math.sin(s)*i]});var wh=["gold","rose","ice"],Ah=class{constructor(t){this.onChange=t,this.name="gold",this.auto=!0,this.elapsed=0,this.interval=6}select(t){wh.includes(t)&&(this.name=t,this.auto=!1,this.elapsed=0,this.onChange(this))}toggle(){this.auto=!this.auto,this.elapsed=0,this.onChange(this)}next(){this.name=wh[(wh.indexOf(this.name)+1)%wh.length],this.elapsed=0,this.onChange(this)}update(t){this.auto&&(this.elapsed+=t)>=this.interval&&this.next()}},Rh=class{constructor(){this.idleSpeed=.095,this.direction=1,this.gain=2,this.radiansPerWidth=4.4,this.stop()}stop(){this.release(),this.velocity=this.direction*this.idleSpeed}release(){this.last=null,this.anchor=null,this.tracking=!1}move(t,e){let i={...t,t:e},s=this.last;if(!s||e-s.t>180||e<=s.t||Math.hypot(i.x-s.x,i.y-s.y)>.18)return this.release(),this.last=i,this.anchor=i,0;this.last=i;let r=i.x-s.x,a=i.y-s.y;if(!this.tracking){let l=i.x-this.anchor.x,c=i.y-this.anchor.y;if(e-this.anchor.t>600)return this.anchor=i,0;if(e-this.anchor.t<80||Math.abs(l)<.018||Math.abs(l)<Math.abs(c)*2)return 0;this.tracking=!0}let o=Math.abs(r)<.0015||Math.abs(r)<Math.abs(a)*1.5?0:r*this.radiansPerWidth*this.gain;return this.velocity=o/((e-s.t)/1e3),o&&(this.direction=Math.sign(o)),o}update(t,e){if(this.tracking&&this.last&&e-this.last.t<160)return 0;let i=this.direction*this.idleSpeed,s=Math.exp(-2.1*t),r=i*t+(this.velocity-i)*(1-s)/2.1;return this.velocity=i+(this.velocity-i)*s,r}};var ns=Math.PI*2,Ch={gold:{pine:"#2f9f74",light:"#f4ce80",accent:"#d77779",backdrop:"#164b3f"},rose:{pine:"#927180",light:"#ffb6c9",accent:"#e8b280",backdrop:"#753954"},ice:{pine:"#419caa",light:"#b5eaff",accent:"#ba9fdf",backdrop:"#215f85"}};function rf(n=1225){return()=>(n=n*1664525+1013904223>>>0,n/4294967296)}var nn=rf(),pb=()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(255,255,255,.8)"),e.addColorStop(.35,"rgba(255,255,255,.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new ho(n)},mb=`
  attribute vec3 aScatter; attribute float aSize; attribute float aPhase; attribute float aKind; attribute float aIgnite;
  uniform float uTime; uniform float uScatter; uniform float uPixel;
  uniform float uReveal; uniform float uCeremony;
  uniform vec3 uPine; uniform vec3 uLight; uniform vec3 uAccent;
  varying vec3 vColor; varying float vAlpha; varying float vKind;
  void main(){
    vec3 p = mix(position, aScatter, uScatter);
    p.x += sin(uTime*.5+aPhase)*.025;
    p.y += sin(uTime*.7+aPhase)*(.016+uScatter*.14);
    float pulse = .65+.35*sin(uTime*(1.0+aPhase*.07)+aPhase);
    vColor = aKind < .66 ? uPine*(.6+pulse*.55) : (aKind < .91 ? uLight*(1.0+pulse*.6) : uAccent*1.25);
    float lit=1.0-smoothstep(uReveal-.018,uReveal+.018,aIgnite);
    float leading=exp(-pow((aIgnite-uReveal)*47.0,2.0));
    vColor*=mix(1.0,.035+lit*.965+leading*1.5,uCeremony);
    vec4 mv = modelViewMatrix*vec4(p,1.0);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(aSize*uPixel*(405.0/-mv.z),1.0,32.0);
    vAlpha = (.66+pulse*.34)*mix(1.0,lit,uCeremony); vKind=aKind;
  }`,gb=`
  varying vec3 vColor; varying float vAlpha; varying float vKind;
  void main(){
    vec2 d=gl_PointCoord-.5; float r=length(d);
    if(r>.5) discard;
    float glow=exp(-r*r*25.0);
    float core=exp(-r*r*130.0);
    float rays= vKind>.97 ? pow(max(0.0,1.0-abs(d.x*d.y)*180.0),9.0)*max(0.0,.5-r)*.4 : 0.0;
    gl_FragColor=vec4(vColor*(glow+core*.9+rays),vAlpha*max(glow,rays));
  }`,Ph=class{constructor(t,e,i,s=()=>{}){this.host=t,this.onSelect=e,this.onHover=i,this.onEffects=s,this.effectTime=0,this.lastEffectUI=-1,this.lighting=new Eh,this.snowfall=new Th,this.giftsReveal=1,this.effectUniforms={uReveal:{value:1.08},uCeremony:{value:0}},this.mode="tree",this.yaw=-.2,this.pitch=.015,this.targetYaw=-.2,this.targetPitch=.015,this.handRotation=new Rh,this.onTick=()=>{},this.scatter=0,this.targetScatter=0,this.targetZoom=12.4,this.lastInteraction=0,this.hovered=null,this.frame=0,this.time=0,this.handActive=!1,this.paused=!1,this.reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches,this.renderer=new mh({antialias:!1,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(527891,0),this.renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.35:1.65)),this.renderer.toneMapping=jr,this.renderer.toneMappingExposure=1.15,t.appendChild(this.renderer.domElement),this.scene=new lo,this.camera=new rn(41,innerWidth/innerHeight,.1,100),this.camera.position.set(0,.5,this.targetZoom),this.camera.lookAt(0,.15,0),this.root=new tn,this.tree=new tn,this.root.add(this.tree),this.scene.add(this.root),this.texture=pb(),this.raycaster=new Do,this.pointer=new nt,this.scene.add(new Io(16771788,2574419,2.1));let r=new Jr(16766106,80,16,2);r.position.set(2,4,5),this.scene.add(r);let a=new Jr(13405606,42,12,2);a.position.set(-3,0,-1),this.scene.add(a),this.buildBackdrop(),this.buildParticles(),this.buildGarlands(),this.buildStar(),this.buildOrnaments(),this.buildGifts(),this.buildWorld(),this.composer=new xh(this.renderer),this.composer.addPass(new yh(this.scene,this.camera)),this.bloom=new oa(new nt(innerWidth,innerHeight),.6,.5,.65),this.composer.addPass(this.bloom),this.composer.addPass(new Mh),this.resize(),this.bindPointer(),this.setTheme("gold"),window.addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{this.paused=document.hidden,this.lastFrame=performance.now()}),this.renderer.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.paused=!0,this.onHover(null),document.getElementById("toast").textContent="\u663E\u5361\u4E0A\u4E0B\u6587\u5DF2\u6682\u505C\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u4EE5\u6062\u590D\u661F\u7A7A\u3002",document.getElementById("toast").classList.add("visible")}),this.lighting.start(0,!0),this.startSnow(),this.lastFrame=performance.now(),this.animate(this.lastFrame)}buildBackdrop(){this.backdropMaterial=new ve({depthWrite:!1,depthTest:!1,uniforms:{uTint:{value:new R(.012,.033,.027)}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,1.0,1.0);}",fragmentShader:`varying vec2 vUv;uniform vec3 uTint;void main(){
        float halo=exp(-length((vUv-vec2(.6,.53))*vec2(1.5,1.0))*4.0);
        float warm=exp(-length(vUv-vec2(.85,.15))*7.0);
        vec3 base=vec3(.006,.012,.018)+uTint*halo+vec3(.012,.006,.008)*warm;
        gl_FragColor=vec4(base,1.0);
      }`});let t=new be(new Ms(2,2),this.backdropMaterial);t.frustumCulled=!1,t.renderOrder=-1e3,this.scene.add(t)}buildParticles(){let t=innerWidth<760?8e3:13e3,e=[],i=[],s=[],r=[],a=[],o=[];for(let c=0;c<t;c++){let h=Math.pow(nn(),.92),u=nn()*ns,d=.76+.24*Math.pow((1-h)*8%1,.65),g=2.23*Math.pow(1-h,.85)*d*Math.sqrt(.15+nn()*.85);e.push(Math.cos(u)*g,h*5.85-2.65,Math.sin(u)*g),o.push(rr.clamp((Math.floor(h*4.7)+u/ns)/4.7,0,1));let _=Math.acos(2*nn()-1),m=nn()*ns,f=2.3+nn()*3.5;i.push(Math.cos(m)*Math.sin(_)*f,Math.cos(_)*f*.67+.2,Math.sin(m)*Math.sin(_)*f*.7),a.push(nn()),r.push(nn()*ns),s.push(.075+Math.pow(nn(),3)*.18)}let l=new Pe;for(let[c,h,u]of[["position",e,3],["aScatter",i,3],["aSize",s,1],["aPhase",r,1],["aKind",a,1],["aIgnite",o,1]])l.setAttribute(c,new ie(h,u));this.particleMaterial=new ve({vertexShader:mb,fragmentShader:gb,transparent:!0,depthWrite:!1,blending:an,uniforms:{...this.effectUniforms,uTime:{value:0},uScatter:{value:0},uPixel:{value:this.renderer.getPixelRatio()},uPine:{value:new zt},uLight:{value:new zt},uAccent:{value:new zt}}}),this.particles=new Ri(l,this.particleMaterial),this.particles.frustumCulled=!1,this.tree.add(this.particles)}buildGarlands(){this.garlands=new tn,this.tree.add(this.garlands),this.garlandMaterial=new ve({transparent:!0,depthWrite:!1,blending:an,uniforms:{...this.effectUniforms,uColor:{value:new zt(15252849)},uOpacity:{value:.55}},vertexShader:"varying float vAlong; void main(){vAlong=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying float vAlong;uniform vec3 uColor;uniform float uOpacity,uReveal,uCeremony;void main(){
        float lit=1.0-smoothstep(uReveal-.006,uReveal+.006,vAlong);
        float head=exp(-pow((vAlong-uReveal)*65.0,2.0));
        float brightness=mix(1.0,lit+head*3.0,uCeremony);
        gl_FragColor=vec4(uColor*brightness,uOpacity);
      }`}),this.fairyMaterial=new ve({transparent:!0,depthWrite:!1,blending:an,uniforms:{...this.effectUniforms,uColor:{value:new zt(16768926)},uOpacity:{value:1},uPixel:{value:this.renderer.getPixelRatio()}},vertexShader:"attribute float aAlong;uniform float uPixel;varying float vAlong;void main(){vAlong=aAlong;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(uPixel*70.0/-mv.z,1.0,25.0);}",fragmentShader:`varying float vAlong;uniform vec3 uColor;uniform float uOpacity,uReveal,uCeremony;void main(){
        float r=length(gl_PointCoord-.5);if(r>.5)discard;
        float lit=1.0-smoothstep(uReveal-.006,uReveal+.006,vAlong);
        float head=exp(-pow((vAlong-uReveal)*65.0,2.0));
        float strength=mix(1.0,lit+head*2.0,uCeremony);
        gl_FragColor=vec4(uColor*strength,exp(-r*r*25.0)*uOpacity);
      }`}),this.ceremonyHeads=[];for(let t=0;t<2;t++){let e=[],i=[],s=[];for(let l=0;l<=560;l++){let c=l/560,h=c*ns*4.7+t*Math.PI,u=2.23*Math.pow(1-c,.9)+.03,d=new R(Math.cos(h)*u,c*5.83-2.66,Math.sin(h)*u);e.push(d),l%3===0&&(i.push(...d.toArray()),s.push(c))}let r=new be(new Ao(new Yr(e),560,.006,3,!1),this.garlandMaterial),a=new Ri(new Pe().setAttribute("position",new ie(i,3)).setAttribute("aAlong",new ie(s,1)),this.fairyMaterial);this.garlands.add(r,a);let o=new ji(new Ai({map:this.texture,color:16772288,transparent:!0,depthWrite:!1,blending:an}));o.scale.set(.75,.75,1),o.visible=!1,this.tree.add(o),this.ceremonyHeads.push(o)}}buildStar(){let t=new Zr;for(let a=0;a<10;a++){let o=Math.PI/2+a*Math.PI/5,l=a%2?.15:.36;a?t.lineTo(Math.cos(o)*l,Math.sin(o)*l):t.moveTo(Math.cos(o)*l,Math.sin(o)*l)}t.closePath(),this.star=new tn,this.star.position.y=3.52;let e=new Ss({color:16767110,emissive:15311675,emissiveIntensity:.85,metalness:.65,roughness:.18,transparent:!0}),i=new bo(t,{depth:.09,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.03});i.center(),this.starMesh=new be(i,e),this.star.add(this.starMesh);let s=new ji(new Ai({map:this.texture,color:15186807,transparent:!0,opacity:.4,blending:an,depthWrite:!1}));s.scale.set(1.9,1.9,1),this.star.add(s),this.starHalo=s;let r=new tn;for(let a of[0,Math.PI/2]){let o=new ji(new Ai({map:this.texture,color:16768926,transparent:!0,opacity:.45,rotation:a,blending:an,depthWrite:!1}));o.scale.set(2.4,.04,1),r.add(o)}this.star.add(r),this.starRays=r,this.tree.add(this.star)}buildOrnaments(){this.ornaments=new tn,this.tree.add(this.ornaments);let t=[10696776,12687443,3899505].map(i=>new Ss({color:i,metalness:.68,roughness:.24,emissive:i,emissiveIntensity:.13,transparent:!0}));this.ornamentMaterials=t;let e=new To(1,18,12);for(let i=0;i<58;i++){let s=.04+nn()*.88,r=i*2.39996,a=2.13*Math.pow(1-s,.86),o=new be(e,t[i%3]);o.position.set(Math.cos(r)*a,s*5.85-2.63,Math.sin(r)*a),o.userData.height=s,o.scale.setScalar(.055+nn()*.075),this.ornaments.add(o)}}buildGifts(){this.gifts=[],this.giftGroup=new tn,this.tree.add(this.giftGroup);let t=[11163753,3570027,13148517,7624823,6920603,8863312,11106377,5736087,6849635,9525634],e=new Ss({color:15979673,metalness:.68,roughness:.28,emissive:13933128,emissiveIntensity:.18,transparent:!0});this.giftRibbonMaterial=e;for(let i=0;i<_i.length;i++){let s=new tn,r=.37+i%6*.02,a=r*.8,o=new Ss({color:t[i],metalness:.34,roughness:.27,emissive:t[i],emissiveIntensity:.22,transparent:!0}),l=new be(new pi(r,a,r),o),c=new be(new pi(r*1.08,.075,r*1.08),o);c.position.y=a/2;let h=new be(new pi(.065,a+.08,r+.012),e),u=new be(new pi(r+.012,a+.08,.065),e);s.add(l,c,h,u);for(let g of[-1,1]){let _=new be(new wo(.085,.017,6,22),e);_.scale.set(1.2,.65,1),_.position.set(g*.075,a/2+.085,0),_.rotation.z=g*-.4,s.add(_)}let d=new ji(new Ai({map:this.texture,color:16764038,blending:an,transparent:!0,opacity:.26,depthWrite:!1}));d.scale.set(1.25,1.25,1),s.add(d);let p=new tn;for(let g of[0,Math.PI/2]){let _=new ji(new Ai({map:this.texture,color:16770741,transparent:!0,opacity:0,rotation:g,blending:an,depthWrite:!1}));_.scale.set(1.3,.065,1),p.add(_)}s.add(p),s.position.fromArray(Xg[i]),s.rotation.set(.06,i*.58,-.05),s.userData.gift=i,this.giftGroup.add(s),this.gifts.push({group:s,box:l,glow:d,lid:c,twinkle:p,home:s.position.clone(),target:s.position.clone(),index:i,material:o})}}buildWorld(){this.floor=new tn,this.root.add(this.floor),this.floor.position.y=-2.92;for(let i=0;i<4;i++){let s=new be(new Eo(2.45+i*.35,2.458+i*.35,160),new wi({color:i%2?9409658:14269574,transparent:!0,opacity:.08+(3-i)*.025,side:Zn,depthWrite:!1}));s.rotation.x=-Math.PI/2,this.floor.add(s)}let t=new be(new Ms(11,11),new wi({map:this.texture,color:4417110,transparent:!0,opacity:.13,depthWrite:!1,blending:an}));t.rotation.x=-Math.PI/2,t.position.y=-.02,this.floor.add(t);let e=[];for(let i=0;i<900;i++)e.push((nn()-.5)*40,(nn()-.5)*23,-7-nn()*15);this.stars=new Ri(new Pe().setAttribute("position",new ie(e,3)),new tr({color:12047822,size:.032,sizeAttenuation:!0,transparent:!0,opacity:.6,map:this.texture,depthWrite:!1})),this.scene.add(this.stars),this.buildSnow(),this.buildAmbientSnow()}buildSnow(){this.maxSnow=innerWidth<760?650:1100,this.snowPool=new Go(this.maxSnow,innerWidth<760?24:38,nn),this.largeSnowPool=new Go(innerWidth<760?8:12,innerWidth<760?.18:.3,rf(2512)),this.largeSnowPool.sizes.forEach((t,e)=>this.largeSnowPool.sizes[e]=2.2+this.largeSnowPool.random()*.6),this.snowSpawnPoint=new R,this.snowPoints=this.createSnowLayer(this.snowPool,!1),this.largeSnowPoints=this.createSnowLayer(this.largeSnowPool,!0),this.snowMaterial=this.snowPoints.material}createSnowLayer(t,e){let i=new Pe().setAttribute("position",new en(t.positions,3).setUsage(hh)).setAttribute("aOpacity",new en(t.opacity,1).setUsage(hh)).setAttribute("aSize",new en(t.sizes,1)),s=new ve({transparent:!0,depthWrite:!1,blending:$i,uniforms:{uTime:{value:0},uPixel:{value:this.renderer.getPixelRatio()},uLarge:{value:e?1:0}},vertexShader:`attribute float aSize,aOpacity;uniform float uTime,uPixel,uLarge;varying float vAlpha,vShape,vSpin;
        void main(){
          if(aOpacity<.001){gl_Position=vec4(2.0,2.0,2.0,1.0);gl_PointSize=0.0;return;}
          vec4 mv=modelViewMatrix*vec4(position,1.0);gl_Position=projectionMatrix*mv;
          gl_PointSize=clamp(aSize*uPixel*45.0/-mv.z,1.0,mix(8.0,18.0,uLarge));
          vAlpha=aOpacity*(.24+min(aSize,1.35)*.21);vShape=step(1.15,aSize);vSpin=uTime*.035+aSize*5.0;
        }`,fragmentShader:`varying float vAlpha,vShape,vSpin;void main(){
        vec2 p=gl_PointCoord-.5;float r=length(p);if(r>.5)discard;
        float angle=atan(p.y,p.x)+vSpin;
        float core=exp(-r*r*48.0);
        float arms=pow(abs(cos(angle*3.0)),18.0)*(1.0-smoothstep(.20,.49,r));
        float soft=1.0-smoothstep(.06,.49,r);
        gl_FragColor=vec4(.88,.95,1.0,mix(soft,max(core,arms*.88),vShape)*vAlpha);
      }`}),r=new Ri(i,s);return r.frustumCulled=!1,r.renderOrder=e?11:10,this.scene.add(r),r}buildAmbientSnow(){let t=rf(12252026),e=[],i=[];for(let r=0;r<(innerWidth<760?360:640);r++)e.push((t()-.5)*21,(t()-.5)*15,(t()-.5)*15),i.push(.35+t());let s=new Pe().setAttribute("position",new ie(e,3)).setAttribute("aSize",new ie(i,1));this.ambientSnowTime=0,this.ambientSnowMaterial=new ve({transparent:!0,depthWrite:!1,blending:an,uniforms:{uTime:{value:0},uPixel:{value:this.renderer.getPixelRatio()}},vertexShader:`attribute float aSize;uniform float uTime,uPixel;varying float vAlpha;void main(){
        vec3 p=position;p.y=mod(p.y-uTime*(.13+aSize*.14)+7.5,15.0)-7.5;
        p.x+=sin(uTime*.23+p.y)*.25;vec4 mv=modelViewMatrix*vec4(p,1.0);
        gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*uPixel*17.0/-mv.z,1.0,6.0);vAlpha=.12+aSize*.22;
      }`,fragmentShader:"varying float vAlpha;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.8,.89,.88,(1.0-smoothstep(.0,.5,d))*vAlpha);}"}),this.ambientSnowPoints=new Ri(s,this.ambientSnowMaterial),this.ambientSnowPoints.frustumCulled=!1,this.scene.add(this.ambientSnowPoints)}spawnSnow(t,e=!1,i=!1){let s=e?6+t()*6:4+t()*16,r=i?.982+t()*.012:1.002;return this.snowSpawnPoint.set((t()*2-1)*(i?.94:1.08),r,.5).unproject(this.camera).sub(this.camera.position).normalize(),this.snowSpawnPoint.multiplyScalar(s/-this.snowSpawnPoint.z).add(this.camera.position)}updateSnow(t,e){let i=this.root.position.y+this.floor.position.y+.018;this.camera.updateMatrixWorld();for(let[s,r,a]of[[this.snowPool,this.snowPoints,!1],[this.largeSnowPool,this.largeSnowPoints,!0]])!e.active&&e.strength<.003?s.count&&s.clear():s.update(t*(this.reducedMotion?.65:1),e.strength,o=>this.spawnSnow(o,a),i),r.geometry.attributes.position.needsUpdate=!0,r.geometry.attributes.aOpacity.needsUpdate=!0,r.material.uniforms.uTime.value=this.effectTime}startLighting(){return this.lighting.start(this.effectTime)?(this.giftGroup.visible=!1,this.giftsReveal=0,this.hovered=null,this.onHover(null),this.lastInteraction=performance.now(),this.targetPitch=.015,!0):!1}startSnow(){if(this.snowfall.start(this.effectTime)&&this.snowPool.count===0){this.camera.updateMatrixWorld();let e=this.root.position.y+this.floor.position.y+.018;this.snowPool.emit(innerWidth<760?7:12,i=>this.spawnSnow(i,!1,!0),e,this.snowfall.strength),this.largeSnowPool.emit(1,i=>this.spawnSnow(i,!0,!0),e,this.snowfall.strength),this.updateSnow(0,this.snowfall.update(this.effectTime,0))}}stopSnow(){this.snowfall.stop()}updateEffects(t){this.effectTime+=t;let e=this.lighting.sample(this.effectTime),i=this.snowfall.update(this.effectTime,t);this.effectUniforms.uReveal.value=e.reveal,this.effectUniforms.uCeremony.value=e.blend;let s=1-e.blend*(1-e.star);return this.starMesh.material.opacity=s,this.starMesh.material.emissiveIntensity=.85*s+e.flare*1.8,this.starHalo.material.opacity=.4*s+e.flare*.4,this.starHalo.scale.setScalar(1.9+e.flare*.9),this.starRays.children.forEach(r=>r.material.opacity=.45*s+e.flare*.25),this.ceremonyHeads.forEach((r,a)=>{let o=rr.clamp(e.reveal,0,1),l=o*ns*4.7+a*Math.PI,c=2.23*Math.pow(1-o,.9)+.03;r.visible=e.active&&e.reveal>0&&e.reveal<1,r.position.set(Math.cos(l)*c,o*5.83-2.66,Math.sin(l)*c)}),this.giftsReveal=e.giftsReveal,this.giftGroup.visible=e.giftsReveal>0,this.giftRibbonMaterial.opacity=e.giftsReveal,this.giftRibbonMaterial.emissiveIntensity=.18+e.giftFlash*.2,this.updateSnow(t,i),this.ambientSnowTime+=t*(this.reducedMotion?.65:1),this.ambientSnowMaterial.uniforms.uTime.value=this.ambientSnowTime,this.effectTime-this.lastEffectUI>.1&&(this.lastEffectUI=this.effectTime,this.onEffects({lighting:e,snow:i})),e}setTheme(t,e=!this.themeName){this.themeName=t,this.themeTarget=Ch[t]||Ch.gold,e&&this.updateTheme(1),document.querySelector(".ambient-one").style.background=`radial-gradient(ellipse,${this.themeTarget.backdrop}55,transparent 65%)`}updateTheme(t){let e=this.themeName,i=Ch[e]||Ch.gold,s=(a,o)=>a.lerp(new zt(o),t);s(this.particleMaterial.uniforms.uPine.value,i.pine),s(this.particleMaterial.uniforms.uLight.value,i.light),s(this.particleMaterial.uniforms.uAccent.value,i.accent),s(this.fairyMaterial.uniforms.uColor.value,i.light),s(this.garlandMaterial.uniforms.uColor.value,i.light),s(this.starMesh.material.color,i.light),this.starMesh.material.emissive.copy(this.starMesh.material.color).multiplyScalar(.8);let r={gold:[.012,.033,.027],rose:[.044,.015,.036],ice:[.011,.034,.061]}[e]||[.012,.033,.027];this.backdropMaterial.uniforms.uTint.value.lerp(new R(...r),t)}setMode(t){this.stopHandRotation(),t!=="tree"&&this.lighting.cancel(),this.mode=t,this.targetScatter=t==="tree"?0:t==="nebula"?1:.72,this.lastInteraction=performance.now(),t==="gifts"&&(this.targetYaw=0,this.targetPitch=0),this.layoutGiftTargets()}layoutGiftTargets(){let t=this.mode,e,i,s;if(t==="gifts"&&innerWidth<760){let r=(document.querySelector(".scene-caption")?.getBoundingClientRect().bottom||130)+42,a=(document.querySelector(".palette")?.getBoundingClientRect().top||innerHeight-300)-36;i=(r+a)/2,s=Math.max(55,(a-r)/2),e=this.camera.clone(),e.position.z=this.targetZoom,e.updateMatrixWorld()}this.gifts.forEach((r,a)=>{if(t==="gifts"){let o=Math.PI/2-a*ns/this.gifts.length;if(e){let l=innerWidth/2+Math.cos(o)*(innerWidth/2-54),c=i-Math.sin(o)*s,h=new R(l/innerWidth*2-1,1-c/innerHeight*2,.5).unproject(e).sub(e.position).normalize();r.target.copy(h.multiplyScalar((2.4-e.position.z)/h.z).add(e.position).sub(this.root.position))}else r.target.set(Math.cos(o)*1.95,Math.sin(o)*2.35+.2,2.4)}else if(t==="nebula"){let o=a*ns/this.gifts.length;r.target.set(Math.cos(o)*3.1,Math.sin(o)*2.5,1.4)}else r.target.copy(r.home)})}resize(){let t=innerWidth,e=innerHeight;this.bloom.strength=t<760?.35:.6,this.bloom.radius=t<760?.25:.5,this.camera.aspect=t/e,this.camera.fov=t<760?48:41,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e),this.root.position.x=t>1100?1.18:t>760?.65:0,this.root.position.y=t<760?-.25:.05,this.targetZoom=t<760?15.6:12.4,this.mode==="gifts"&&this.layoutGiftTargets()}stopHandRotation(){this.handRotation.stop()}rotateHand(t,e=performance.now()){if(this.mode==="gifts"){this.stopHandRotation();return}if(t.pose!=="open"||!t.palmOpen||!t.palmFacing||t.palm.y<.4){this.handRotation.release();return}let i=this.handRotation.move(t.palm,e);this.yaw+=i,this.targetYaw=this.yaw,this.lastInteraction=performance.now()}bindPointer(){let t=new Map,e=!1,i=0,s=this.renderer.domElement,r=()=>{let[a,o]=[...t.values()];return a&&o?Math.hypot(a.x-o.x,a.y-o.y):0};s.addEventListener("pointerdown",a=>{this.stopHandRotation(),t.set(a.pointerId,{x:a.clientX,y:a.clientY}),this.pointerDown=!0,e=t.size>1,i=r(),s.setPointerCapture(a.pointerId),this.lastInteraction=performance.now()}),s.addEventListener("pointermove",a=>{let o=t.get(a.pointerId);if(o){let c=a.clientX-o.x,h=a.clientY-o.y;if(Math.abs(c)+Math.abs(h)>3&&(e=!0),t.set(a.pointerId,{x:a.clientX,y:a.clientY}),t.size>1){let u=r();u>0&&i>0&&(this.targetZoom=rr.clamp(this.targetZoom*i/u,innerWidth<760?12:10,19)),i=u,e=!0}else this.mode!=="gifts"&&(this.targetYaw+=c*.006,this.targetPitch=rr.clamp(this.targetPitch+h*.003,-.28,.28));this.lastInteraction=performance.now()}let l=this.pick(a.clientX,a.clientY,40);this.hovered=l,s.style.cursor=o?"grabbing":l!==null?"pointer":"grab",this.onHover(l,a.clientX,a.clientY)}),s.addEventListener("pointerup",a=>{if(t.has(a.pointerId)&&t.size===1&&!e){let o=this.pick(a.clientX,a.clientY,42);o!==null&&this.onSelect(o)}t.delete(a.pointerId),i=r(),this.pointerDown=t.size>0}),s.addEventListener("pointercancel",a=>{t.delete(a.pointerId),i=r(),e=!0,this.pointerDown=t.size>0}),s.addEventListener("pointerleave",()=>{this.hovered=null,this.onHover(null)}),s.addEventListener("wheel",a=>{a.preventDefault(),this.targetZoom=rr.clamp(this.targetZoom+a.deltaY*.007,innerWidth<760?12:10,19),this.lastInteraction=performance.now()},{passive:!1})}giftScreenPositions(){return this.tree.updateWorldMatrix(!0,!0),this.gifts.map(t=>{let e=t.group.getWorldPosition(new R),i=e.z;return e.project(this.camera),{index:t.index,x:(e.x+1)*innerWidth/2,y:(1-e.y)*innerHeight/2,z:i}})}pick(t,e,i=60){if(this.giftsReveal<.99||!this.giftGroup.visible)return null;let s=null,r=i;for(let a of this.giftScreenPositions()){if(this.mode==="tree"&&a.z<-.1)continue;let o=Math.hypot(t-a.x,e-a.y);o<r&&(s=a.index,r=o)}return s}celebrate(t){this.burst&&(this.root.remove(this.burst.points),this.burst.points.geometry.dispose(),this.burst.points.material.dispose());let e=[],i=[],s=this.gifts[t].group.getWorldPosition(new R);this.root.worldToLocal(s);for(let l=0;l<180;l++){e.push(s.x,s.y,s.z);let c=nn()*ns,h=.4+nn()*1.4;i.push(new R(Math.sin(c)**3*1.5*h,(13*Math.cos(c)-5*Math.cos(2*c)-2*Math.cos(3*c)-Math.cos(4*c))/16*h+.45,(nn()-.5)*1.6))}let r=new Pe().setAttribute("position",new ie(e,3)),a=new tr({map:this.texture,color:16764092,size:.13,transparent:!0,blending:an,depthWrite:!1}),o=new Ri(r,a);this.root.add(o),this.burst={points:o,velocities:i,origin:s,born:this.time}}animate(t){this.frame=requestAnimationFrame(a=>this.animate(a));let e=Math.min((t-this.lastFrame)/1e3,.05);if(this.lastFrame=t,this.paused)return;let i=this.updateEffects(e);this.onTick(e),this.updateTheme(1-Math.exp(-e*1.5)),this.time+=e*(this.reducedMotion?.25:1);let s=1-Math.exp(-e*4),r=this.mode==="gifts"||this.pointerDown||this.giftOpen?0:this.handRotation.update(e,t);if(this.yaw+=r,this.targetYaw+=r,this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.tree.rotation.set(this.pitch,this.yaw,0),this.scatter+=(this.targetScatter-this.scatter)*s*.65,this.particleMaterial.uniforms.uScatter.value=this.scatter,this.particleMaterial.uniforms.uTime.value=this.time,this.garlands.scale.setScalar(1+this.scatter*.35),this.garlandMaterial.uniforms.uOpacity.value=.55*(1-this.scatter),this.fairyMaterial.uniforms.uOpacity.value=1-this.scatter,this.garlands.visible=this.scatter<.9,this.ornaments.scale.setScalar(1+this.scatter*.5),this.ornaments.visible=this.scatter<.9,this.ornaments.children.forEach(a=>{a.visible=i.blend<1||a.userData.height<i.progress}),this.ornamentMaterials.forEach(a=>a.opacity=Math.max(0,1-this.scatter*1.3)*(1-i.blend*(1-i.progress))),this.star.position.y=3.52+Math.sin(this.time)*.035,this.star.scale.setScalar(1-this.scatter*.5),this.starMesh.rotation.y=Math.sin(this.time*.4)*.23-this.yaw,this.camera.position.z+=(this.targetZoom-this.camera.position.z)*s,this.gifts.forEach(a=>{a.group.position.lerp(a.target,s);let l=(this.mode==="gifts"?1.5:1)*(this.hovered===a.index?1.17:1)*(.78+.22*i.giftsReveal);a.group.scale.lerp(new R(l,l,l),s),a.material.opacity=i.giftsReveal,a.material.emissiveIntensity=.22+i.giftFlash*.65,a.group.rotation.y=Math.sin(this.time*.6+a.index)*.2+a.index*.4,a.glow.material.opacity=i.giftsReveal*(.22+Math.sin(this.time*1.6+a.index)*.06+(this.hovered===a.index?.32:0)+i.giftFlash*.65),a.twinkle.children.forEach(c=>c.material.opacity=i.giftFlash*.8)}),this.burst){let a=this.time-this.burst.born,o=this.burst.points.geometry.attributes.position;this.burst.velocities.forEach((l,c)=>o.setXYZ(c,this.burst.origin.x+l.x*a,this.burst.origin.y+l.y*a-a*a*.12,this.burst.origin.z+l.z*a)),o.needsUpdate=!0,this.burst.points.material.opacity=Math.max(0,1-a/3),a>3&&(this.root.remove(this.burst.points),this.burst.points.geometry.dispose(),this.burst.points.material.dispose(),this.burst=null)}this.composer.render()}};var ma=typeof self<"u"?self:{};function ur(){throw Error("Invalid UTF8")}function qg(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}var Ih,af,_b=typeof TextDecoder<"u",vb,xb=typeof TextEncoder<"u";function i_(n){if(xb)n=(vb||=new TextEncoder).encode(n);else{let e=0,i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){let r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}var Hf,Gh;t:{for(of=["CLOSURE_FLAGS"],Lh=ma,Dh=0;Dh<of.length;Dh++)if((Lh=Lh[of[Dh]])==null){Gh=null;break t}Gh=Lh}var of,Lh,Dh,Qo,Yg=Gh&&Gh[610401301];Hf=Yg!=null&&Yg;var Zg=ma.navigator;function vf(n){return!!Hf&&!!Qo&&Qo.brands.some((({brand:t})=>t&&t.indexOf(n)!=-1))}function ti(n){var t;return(t=ma.navigator)&&(t=t.userAgent)||(t=""),t.indexOf(n)!=-1}function Cs(){return!!Hf&&!!Qo&&Qo.brands.length>0}function lf(){return Cs()?vf("Chromium"):(ti("Chrome")||ti("CriOS"))&&!(!Cs()&&ti("Edge"))||ti("Silk")}function Jh(n){return Jh[" "](n),n}Qo=Zg&&Zg.userAgentData||null,Jh[" "]=function(){};var yb=!Cs()&&(ti("Trident")||ti("MSIE"));!ti("Android")||lf(),lf(),ti("Safari")&&(lf()||!Cs()&&ti("Coast")||!Cs()&&ti("Opera")||!Cs()&&ti("Edge")||(Cs()?vf("Microsoft Edge"):ti("Edg/"))||Cs()&&vf("Opera"));var s_={},Yo=null;function Mb(n){let t=n.length,e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);let i=new Uint8Array(e),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),u=Yo[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}r_();let l=0;for(;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function r_(){if(!Yo){Yo={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){let i=n.concat(t[e].split(""));s_[e]=i;for(let s=0;s<i.length;s++){let r=i[s];Yo[r]===void 0&&(Yo[r]=s)}}}}var a_=typeof Uint8Array<"u",o_=!yb&&typeof btoa=="function";function $g(n){if(!o_){var t;t===void 0&&(t=0),r_(),t=s_[t];var e=Array(Math.floor(n.length/3)),i=t[64]||"";let l=0,c=0;for(;l<n.length-2;l+=3){var s=n[l],r=n[l+1],a=n[l+2],o=t[s>>2];s=t[(3&s)<<4|r>>4],r=t[(15&r)<<2|a>>6],a=t[63&a],e[c++]=o+s+r+a}switch(o=0,a=i,n.length-l){case 2:a=t[(15&(o=n[l+1]))<<2]||i;case 1:n=n[l],e[c]=t[n>>2]+t[(3&n)<<4|o>>4]+a+i}return e.join("")}for(t="",e=0,i=n.length-10240;e<i;)t+=String.fromCharCode.apply(null,n.subarray(e,e+=10240));return t+=String.fromCharCode.apply(null,e?n.subarray(e):n),btoa(t)}var Jg=/[-_.]/g,Sb={"-":"+",_:"/",".":"="};function bb(n){return Sb[n]||""}function l_(n){if(!o_)return Mb(n);Jg.test(n)&&(n=n.replace(Jg,bb)),n=atob(n);let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function mr(n){return a_&&n!=null&&n instanceof Uint8Array}var ga={};function gr(){return Eb||=new os(null,ga)}function Vf(n){c_(ga);var t=n.g;return(t=t==null||mr(t)?t:typeof t=="string"?l_(t):null)==null?t:n.g=t}var os=class{h(){return new Uint8Array(Vf(this)||0)}constructor(n,t){if(c_(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}},Eb,Tb;function c_(n){if(n!==ga)throw Error("illegal external caller")}function h_(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function xf(n){return h_(n=Error(n),"warning"),n}function Gf(n){if(n!=null){var t=Tb??={},e=t[n]||0;e>=5||(t[n]=e+1,h_(n=Error(),"incident"),(function(i){ma.setTimeout((()=>{throw i}),0)})(n))}}var Kh=typeof Symbol=="function"&&typeof Symbol()=="symbol";function wa(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var wb=wa("jas",void 0,!0),Kg=wa(void 0,"0di"),Wo=wa(void 0,"1oa"),_a=wa(void 0,Symbol()),Ab=wa(void 0,"0actk"),u_=wa(void 0,"8utk"),Ft=Kh?wb:"Ea",d_={Ea:{value:0,configurable:!0,writable:!0,enumerable:!1}},f_=Object.defineProperties;function jh(n,t){Kh||Ft in n||f_(n,d_),n[Ft]|=t}function qe(n,t){Kh||Ft in n||f_(n,d_),n[Ft]=t}function Aa(n){return jh(n,34),n}function Rb(n,t){qe(t,-15615&(0|n))}function yf(n,t){qe(t,-15581&(34|n))}function Qh(){return typeof BigInt=="function"}function Tn(n){return Array.prototype.slice.call(n)}var Wf,al={};function tu(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)&&n.constructor===Object}function Xf(n,t){if(n!=null){if(typeof n=="string")n=n?new os(n,ga):gr();else if(n.constructor!==os)if(mr(n))n=n.length?new os(new Uint8Array(n),ga):gr();else{if(!t)throw Error();n=void 0}}return n}var jg=[];function Bs(n){if(2&n)throw Error()}qe(jg,55),Wf=Object.freeze(jg);var Wh=class{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){let t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}};function qf(n){return _a?n[_a]:void 0}var Cb=Object.freeze({});function eu(n){return n.Na=!0,n}var Pb=eu((n=>typeof n=="number")),Qg=eu((n=>typeof n=="string")),Ib=eu((n=>typeof n=="boolean")),nu=typeof ma.BigInt=="function"&&typeof ma.BigInt(0)=="bigint";function Is(n){var t=n;if(Qg(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(Pb(t)&&!Number.isSafeInteger(t))throw Error(String(t));return nu?BigInt(n):n=Ib(n)?n?"1":"0":Qg(n)?n.trim()||"0":String(n)}var Mf=eu((n=>nu?n>=Db&&n<=Fb:n[0]==="-"?t0(n,Lb):t0(n,Ub))),Lb=Number.MIN_SAFE_INTEGER.toString(),Db=nu?BigInt(Number.MIN_SAFE_INTEGER):void 0,Ub=Number.MAX_SAFE_INTEGER.toString(),Fb=nu?BigInt(Number.MAX_SAFE_INTEGER):void 0;function t0(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}var Nb=typeof Uint8Array.prototype.slice=="function",p_,xe=0,ze=0;function e0(n){let t=n>>>0;xe=t,ze=(n-t)/4294967296>>>0}function _r(n){if(n<0){e0(-n);let[t,e]=Jf(xe,ze);xe=t>>>0,ze=e>>>0}else e0(n)}function Yf(n){let t=p_||=new DataView(new ArrayBuffer(8));t.setFloat32(0,+n,!0),ze=0,xe=t.getUint32(0,!0)}function Zf(n,t){let e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:tl(n,t)}function $f(n,t){let e=2147483648&t;return e&&(t=~t>>>0,(n=1+~n>>>0)==0&&(t=t+1>>>0)),typeof(n=Zf(n,t))=="number"?e?-n:n:e?"-"+n:n}function tl(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else Qh()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+n0(e)+n0(n));return e}function n0(n){return n=String(n),"0000000".slice(n.length)+n}function m_(){var n=xe,t=ze;if(2147483648&t)if(Qh())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{let[e,i]=Jf(n,t);n="-"+tl(e,i)}else n=tl(n,t);return n}function iu(n){if(n.length<16)_r(Number(n));else if(Qh())n=BigInt(n),xe=Number(n&BigInt(4294967295))>>>0,ze=Number(n>>BigInt(32)&BigInt(4294967295));else{let t=+(n[0]==="-");ze=xe=0;let e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){let r=Number(n.slice(i,s));ze*=1e6,xe=1e6*xe+r,xe>=4294967296&&(ze+=Math.trunc(xe/4294967296),ze>>>=0,xe>>>=0)}if(t){let[i,s]=Jf(xe,ze);xe=i,ze=s}}}function Jf(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}var el=typeof BigInt=="function"?BigInt.asIntN:void 0,Ob=typeof BigInt=="function"?BigInt.asUintN:void 0,Ls=Number.isSafeInteger,su=Number.isFinite,va=Math.trunc,Bb=Is(0);function ks(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function g_(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}var kb=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function nl(n){switch(typeof n){case"bigint":return!0;case"number":return su(n);case"string":return kb.test(n);default:return!1}}function Ra(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return su(n)?0|n:void 0}function __(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return su(n)?n>>>0:void 0}function i0(n){if(n[0]==="-")return!1;let t=n.length;return t<20||t===20&&Number(n.substring(0,6))<184467}function v_(n){let t=n.length;return n[0]==="-"?t<20||t===20&&Number(n.substring(0,7))>-922337:t<19||t===19&&Number(n.substring(0,6))<922337}function x_(n){return v_(n)?n:(iu(n),m_())}function Kf(n){return n=va(n),Ls(n)||(_r(n),n=$f(xe,ze)),n}function y_(n){var t=va(Number(n));return Ls(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),x_(n))}function s0(n){var t=va(Number(n));return Ls(t)?Is(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),Qh()?Is(el(64,BigInt(n))):Is(x_(n)))}function r0(n){if(Ls(n))n=Is(Kf(n));else{if(n=va(n),Ls(n))n=String(n);else{let t=String(n);v_(t)?n=t:(_r(n),n=m_())}n=Is(n)}return n}function Sf(n){return n==null?n:typeof n=="bigint"?(Mf(n)?n=Number(n):(n=el(64,n),n=Mf(n)?Number(n):String(n)),n):nl(n)?typeof n=="number"?Kf(n):y_(n):void 0}function zb(n){if(n==null)return n;var t=typeof n;if(t==="bigint")return String(Ob(64,n));if(nl(n)){if(t==="string")return t=va(Number(n)),Ls(t)&&t>=0?n=String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),i0(n)||(iu(n),n=tl(xe,ze))),n;if(t==="number")return(n=va(n))>=0&&Ls(n)?n:(function(e){if(e<0){_r(e);var i=tl(xe,ze);return e=Number(i),Ls(e)?e:i}return i0(i=String(e))?i:(_r(e),Zf(xe,ze))})(n)}}function M_(n){if(typeof n!="string")throw Error();return n}function Ca(n){if(n!=null&&typeof n!="string")throw Error();return n}function xa(n){return n==null||typeof n=="string"?n:void 0}function jf(n,t,e,i){if(n!=null&&typeof n=="object"&&n.W===al)return n;if(!Array.isArray(n))return e?2&i?((n=t[Kg])||(Aa((n=new t).u),n=t[Kg]=n),t=n):t=new t:t=void 0,t;let s=e=0|n[Ft];return s===0&&(s|=32&i),s|=2&i,s!==e&&qe(n,s),new t(n)}function Hb(n,t,e){if(t)t:{if(!nl(t=n))throw xf("int64");switch(typeof t){case"string":t=s0(t);break t;case"bigint":t=Is(el(64,t));break t;default:t=r0(t)}}else n=typeof(t=n),t=t==null?t:n==="bigint"?Is(el(64,t)):nl(t)?n==="string"?s0(t):r0(t):void 0;return(n=t)==null?e?Bb:void 0:n}function Vb(n){return n}var Gb={},Wb=(function(){try{return Jh(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),$o=class{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}},Xb=Wb?(Object.setPrototypeOf($o.prototype,Map.prototype),Object.defineProperties($o.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),$o):class extends Map{constructor(){super()}};function a0(n){return n}function cf(n){if(2&n.M)throw Error("Cannot mutate an immutable Map")}var Ni=class extends Xb{constructor(n,t,e=a0,i=a0){super();let s=0|n[Ft];s|=64,qe(n,s),this.M=s,this.I=t,this.S=e,this.X=this.I?qb:i;for(let r=0;r<n.length;r++){let a=n[r],o=e(a[0],!1,!0),l=a[1];t?l===void 0&&(l=null):l=i(a[1],!1,!0,void 0,void 0,s),super.set(o,l)}}La(){var n=Kb;if(this.size!==0)return Array.from(super.entries(),(t=>(t[0]=n(t[0]),t[1]=n(t[1]),t)))}da(n=Yb){let t=[],e=super.entries();for(var i;!(i=e.next()).done;)(i=i.value)[0]=n(i[0]),i[1]=n(i[1]),t.push(i);return t}clear(){cf(this),super.clear()}delete(n){return cf(this),super.delete(this.S(n,!0,!1))}entries(){if(this.I){var n=super.keys();n=new Wh(n,Zb,this)}else n=super.entries();return n}values(){if(this.I){var n=super.keys();n=new Wh(n,Ni.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.I?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return cf(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.X(t,!0,!0,this.I,!1,this.M))}Ja(n){let t=this.S(n[0],!1,!0);n=n[1],n=this.I?n===void 0?null:n:this.X(n,!1,!0,void 0,!1,this.M),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);let t=super.get(n);if(t!==void 0){var e=this.I;return e?((e=this.X(t,!1,!0,e,this.pa,this.M))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function qb(n,t,e,i,s,r){return n=jf(n,i,e,r),s&&(n=ou(n)),n}function Yb(n){return n}function Zb(n){return[n,this.get(n)]}var $b,S_,b_,Jb;function o0(){return $b||=new Ni(Aa([]),void 0,void 0,void 0,Gb)}function bf(n,t,e,i,s){if(n!=null){if(Array.isArray(n)){let r=0|n[Ft];return n.length===0&&1&r?void 0:s&&2&r?n:ru(n,t,e,i!==void 0,s)}return t(n,i)}}function ru(n,t,e,i,s){let r=i||e?0|n[Ft]:0,a=i?!!(32&r):void 0,o=0,l=(i=Tn(n)).length;for(let g=0;g<l;g++){var c=i[g];if(g===l-1&&tu(c)){var h=t,u=e,d=a,p=s;let _;for(let m in c){let f=bf(c[m],h,u,d,p);f!=null&&((_??={})[m]=f)}c=_}else c=bf(i[g],t,e,a,s);i[g]=c,c!=null&&(o=g+1)}return o<l&&(i.length=o),e&&((n=qf(n))&&(i[_a]=Tn(n)),e(r,i)),i}function Kb(n){return bf(n,Qf,void 0,void 0,!1)}function Qf(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return Mf(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(mr(n))return mr(n)&&Gf(u_),$g(n);if(n.W===al)return E_(n);if(n instanceof os){let t=n.g;return t==null?"":typeof t=="string"?t:n.g=$g(t)}return n instanceof Ni?n.La():void 0}return n}function E_(n){var t=n.u;n=ru(t,Qf,void 0,void 0,!1);var e=0|t[Ft];if((t=n.length)&&!(512&e)){var i=n[t-1],s=!1;tu(i)?(t--,s=!0):i=void 0;var r=t-(e=512&e?0:-1),a=(S_??Vb)(r,e,n,i);if(i&&(n[t]=void 0),r<a&&i){for(var o in r=!0,i){let l=+o;l<=a?(n[s=l+e]=i[o],t=Math.max(s+1,t),s=!1,delete i[o]):r=!1}r&&(i=void 0)}for(r=t-1;t>0;r=t-1)if((o=n[r])==null)t--,s=!0;else{if(!((r-=e)>=a))break;(i??={})[r]=o,t--,s=!0}s&&(n.length=t),i&&n.push(i)}return n}function Ds(n,t,e){return n=T_(n,t[0],t[1],e?1:2),t!==b_&&e&&jh(n,8192),n}function T_(n,t,e,i){if(n==null){var s=96;e?(n=[e],s|=512):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(8192&(s=0|n[Ft])||!(64&s)||2&s||Gf(Ab),1024&s)throw Error("farr");if(64&s)return n;if(i===1||i===2||(s|=64),e&&(s|=512,e!==n[0]))throw Error("mid");t:{var r=(e=n).length;if(r){var a=r-1;if(tu(i=e[a])){if((a-=t=512&(s|=256)?0:-1)>=1024)throw Error("pvtlmt");for(var o in i)(r=+o)<a&&(e[r+t]=i[o],delete i[o]);s=-16760833&s|(1023&a)<<14;break t}}if(t){if((o=Math.max(t,r-(512&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return qe(n,s),n}function Ef(n,t,e=yf){if(n!=null){if(a_&&n instanceof Uint8Array)return t?n:new Uint8Array(n);if(Array.isArray(n)){var i=0|n[Ft];return 2&i?n:(t&&=i===0||!!(32&i)&&!(64&i||!(16&i)),t?(qe(n,34|i),4&i&&Object.freeze(n),n):ru(n,Ef,4&i?yf:e,!0,!0))}return n.W===al?n=2&(i=0|(e=n.u)[Ft])?n:new n.constructor(au(e,i,!0)):n instanceof Ni&&!(2&n.M)&&(e=Aa(n.da(Ef)),n=new Ni(e,n.I,n.S,n.X)),n}}function au(n,t,e){let i=e||2&t?yf:Rb,s=!!(32&t);return n=(function(r,a,o){let l=Tn(r);var c=l.length;let h=256&a?l[c-1]:void 0;for(c+=h?-1:0,a=512&a?1:0;a<c;a++)l[a]=o(l[a]);if(h){a=l[a]={};for(let u in h)a[u]=o(h[u])}return(r=qf(r))&&(l[_a]=Tn(r)),l})(n,t,(r=>Ef(r,s,i))),jh(n,32|(e?2:0)),n}function ou(n){let t=n.u,e=0|t[Ft];return 2&e?new n.constructor(au(t,e,!1)):n}function ya(n,t){return us(n=n.u,0|n[Ft],t)}function us(n,t,e){if(e===-1)return null;let i=e+(512&t?0:-1),s=n.length-1;return i>=s&&256&t?n[s][e]:i<=s?n[i]:void 0}function Ee(n,t,e){let i=n.u,s=0|i[Ft];return Bs(s),Oe(i,s,t,e),n}function Oe(n,t,e,i){let s=512&t?0:-1,r=e+s;var a=n.length-1;return r>=a&&256&t?(n[a][e]=i,t):r<=a?(n[r]=i,t):(i!==void 0&&(e>=(a=t>>14&1023||536870912)?i!=null&&(n[a+s]={[e]:i},qe(n,t|=256)):n[r]=i),t)}function Bh(n,t){let e=0|(n=n.u)[Ft],i=us(n,e,t),s=ks(i);return s!=null&&s!==i&&Oe(n,e,t,s),s}function w_(n){let t=0|(n=n.u)[Ft],e=us(n,t,1),i=Xf(e,!0);return i!=null&&i!==e&&Oe(n,t,1,i),i}function dr(){return Cb===void 0?2:4}function fr(n,t,e,i,s){let r=n.u,a=2&(n=0|r[Ft])?1:i;s=!!s;let o=0|(i=tp(r,n,t))[Ft];if(!(4&o)){4&o&&(i=Tn(i),o=ls(o,n),n=Oe(r,n,t,i));let l=0,c=0;for(;l<i.length;l++){let h=e(i[l]);h!=null&&(i[c++]=h)}c<l&&(i.length=c),o=ep(o,n),e=-2049&(20|o),o=e&=-4097,qe(i,o),2&o&&Object.freeze(i)}return a===1||a===4&&32&o?as(o)||(s=o,o|=2,o!==s&&qe(i,o),Object.freeze(i)):(a===2&&as(o)&&(i=Tn(i),o=ls(o,n),o=Us(o,n,s),qe(i,o),n=Oe(r,n,t,i)),as(o)||(t=o,o=Us(o,n,s),o!==t&&qe(i,o))),i}function tp(n,t,e){return n=us(n,t,e),Array.isArray(n)?n:Wf}function ep(n,t){return n===0&&(n=ls(n,t)),1|n}function as(n){return!!(2&n)&&!!(4&n)||!!(1024&n)}function A_(n){n=Tn(n);for(let t=0;t<n.length;t++){let e=n[t]=Tn(n[t]);Array.isArray(e[1])&&(e[1]=Aa(e[1]))}return n}function Tf(n,t,e,i){let s=0|(n=n.u)[Ft];Bs(s),Oe(n,s,t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function Pa(n,t,e,i){Bs(t);let s=tp(n,t,e),r=s!==Wf;if(64&t||!(8192&t)||!r){let a=r?0|s[Ft]:0,o=a;(!r||2&o||as(o)||4&o&&!(32&o))&&(s=Tn(s),o=ls(o,t),t=Oe(n,t,e,s)),o=-13&ep(o,t),o=Us(i?-17&o:16|o,t,!0),o!==a&&qe(s,o)}return s}function hf(n,t){var e=m1;return ip(np(n=n.u),n,0|n[Ft],e)===t?t:-1}function np(n){if(Kh)return n[Wo]??(n[Wo]=new Map);if(Wo in n)return n[Wo];let t=new Map;return Object.defineProperty(n,Wo,{value:t}),t}function R_(n,t,e,i){let s=np(n),r=ip(s,n,t,e);return r!==i&&(r&&(t=Oe(n,t,r)),s.set(e,i)),t}function ip(n,t,e,i){let s=n.get(i);if(s!=null)return s;s=0;for(let r=0;r<i.length;r++){let a=i[r];us(t,e,a)!=null&&(s!==0&&(e=Oe(t,e,s)),s=a)}return n.set(i,s),s}function sp(n,t,e){let i=0|n[Ft],s=us(n,i,e),r;if(s!=null&&s.W===al)return(t=ou(s))!==s&&Oe(n,i,e,t),t.u;if(Array.isArray(s)){let a=0|s[Ft];r=2&a?Ds(au(s,a,!1),t,!0):64&a?s:Ds(r,t,!0)}else r=Ds(void 0,t,!0);return r!==s&&Oe(n,i,e,r),r}function C_(n,t,e){let i=0|(n=n.u)[Ft],s=us(n,i,e);return(t=jf(s,t,!1,i))!==s&&t!=null&&Oe(n,i,e,t),t}function oe(n,t,e){if((t=C_(n,t,e))==null)return t;let i=0|(n=n.u)[Ft];if(!(2&i)){let s=ou(t);s!==t&&Oe(n,i,e,t=s)}return t}function P_(n,t,e,i,s,r,a){n=n.u;var o=!!(2&t);let l=o?1:s;r=!!r,a&&=!o;var c=0|(s=tp(n,t,i))[Ft];if(!(o=!!(4&c))){var h=s,u=t;let d=!!(2&(c=ep(c,t)));d&&(u|=2);let p=!d,g=!0,_=0,m=0;for(;_<h.length;_++){let f=jf(h[_],e,!1,u);if(f instanceof e){if(!d){let T=!!(2&(0|f.u[Ft]));p&&=!T,g&&=T}h[m++]=f}}m<_&&(h.length=m),c|=4,c=g?16|c:-17&c,qe(h,c=p?8|c:-9&c),d&&Object.freeze(h)}if(a&&!(8&c||!s.length&&(l===1||l===4&&32&c))){for(as(c)&&(s=Tn(s),c=ls(c,t),t=Oe(n,t,i,s)),e=s,a=c,h=0;h<e.length;h++)(c=e[h])!==(u=ou(c))&&(e[h]=u);a|=8,qe(e,a=e.length?-17&a:16|a),c=a}return l===1||l===4&&32&c?as(c)||(t=c,(c|=!s.length||16&c&&(!o||32&c)?2:1024)!==t&&qe(s,c),Object.freeze(s)):(l===2&&as(c)&&(qe(s=Tn(s),c=Us(c=ls(c,t),t,r)),t=Oe(n,t,i,s)),as(c)||(i=c,(c=Us(c,t,r))!==i&&qe(s,c))),s}function cs(n,t,e){let i=0|n.u[Ft];return P_(n,i,t,e,dr(),!1,!(2&i))}function Ot(n,t,e,i){return i==null&&(i=void 0),Ee(n,e,i)}function Jo(n,t,e,i){i==null&&(i=void 0);t:{let s=0|(n=n.u)[Ft];if(Bs(s),i==null){let r=np(n);if(ip(r,n,s,e)!==t)break t;r.set(e,0)}else s=R_(n,s,e,t);Oe(n,s,t,i)}}function ls(n,t){return-1025&(n=32|(2&t?2|n:-3&n))}function Us(n,t,e){return 32&t&&e||(n&=-33),n}function lu(n,t,e){Bs(0|n.u[Ft]),fr(n,t,xa,2,!0).push(M_(e))}function Xh(n,t,e,i){let s=0|n.u[Ft];Bs(s),n=P_(n,s,e,t,2,!0),i=i??new e,n.push(i),n[Ft]=2&(0|i.u[Ft])?-9&n[Ft]:-17&n[Ft]}function ei(n,t){return Ra(ya(n,t))}function ni(n,t){return xa(ya(n,t))}function Ve(n,t){return Bh(n,t)??0}function il(n,t,e){if(e!=null&&typeof e!="boolean")throw n=typeof e,Error(`Expected boolean but got ${n!="object"?n:e?Array.isArray(e)?"array":n:"null"}: ${e}`);Ee(n,t,e)}function Oi(n,t,e){if(e!=null){if(typeof e!="number"||!su(e))throw xf("int32");e|=0}Ee(n,t,e)}function Lt(n,t,e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);Ee(n,t,e)}function qh(n,t,e){{let a=n.u,o=0|a[Ft];if(Bs(o),e==null)Oe(a,o,t);else{var i=n=0|e[Ft],s=as(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=Tn(e),i=0,n=Us(n=ls(n,o),o,!0),r=!1),n|=21,s=0;s<e.length;s++){let l=e[s],c=M_(l);Object.is(l,c)||(r&&(e=Tn(e),i=0,n=Us(n=ls(n,o),o,!0),r=!1),e[s]=c)}n!==i&&(r&&(e=Tn(e),n=Us(n=ls(n,o),o,!0)),qe(e,n)),Oe(a,o,t,e)}}}function I_(n,t){return Error(`Invalid wire type: ${n} (at position ${t})`)}function rp(){return Error("Failed to read varint, encoding is invalid.")}function L_(n,t){return Error(`Tried to read past the end of the data ${t} > ${n}`)}function ap(n){if(typeof n=="string")return{buffer:l_(n),O:!1};if(Array.isArray(n))return{buffer:new Uint8Array(n),O:!1};if(n.constructor===Uint8Array)return{buffer:n,O:!1};if(n.constructor===ArrayBuffer)return{buffer:new Uint8Array(n),O:!1};if(n.constructor===os)return{buffer:Vf(n)||new Uint8Array(0),O:!0};if(n instanceof Uint8Array)return{buffer:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),O:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function op(n,t){let e,i=0,s=0,r=0,a=n.h,o=n.g;do e=a[o++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);for(r>32&&(s|=(127&e)>>4),r=3;r<32&&128&e;r+=7)e=a[o++],s|=(127&e)<<r;if(pr(n,o),e<128)return t(i>>>0,s>>>0);throw rp()}function lp(n){let t=0,e=n.g,i=e+10,s=n.h;for(;e<i;){let r=s[e++];if(t|=r,(128&r)==0)return pr(n,e),!!(127&t)}throw rp()}function Fs(n){let t=n.h,e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw rp();return pr(n,e),s}function hs(n){return Fs(n)>>>0}function wf(n){var t=n.h;let e=n.g,i=t[e],s=t[e+1],r=t[e+2];return t=t[e+3],pr(n,n.g+4),(i<<0|s<<8|r<<16|t<<24)>>>0}function Af(n){var t=wf(n);n=2*(t>>31)+1;let e=t>>>23&255;return t&=8388607,e==255?t?NaN:n*(1/0):e==0?1401298464324817e-60*n*t:n*Math.pow(2,e-150)*(t+8388608)}function jb(n){return Fs(n)}function uf(n,t,{aa:e=!1}={}){n.aa=e,t&&(t=ap(t),n.h=t.buffer,n.m=t.O,n.j=0,n.l=n.h.length,n.g=n.j)}function pr(n,t){if(n.g=t,t>n.l)throw L_(n.l,t)}function D_(n,t){if(t<0)throw Error(`Tried to read a negative byte length: ${t}`);let e=n.g,i=e+t;if(i>n.l)throw L_(t,n.l-e);return n.g=i,e}function U_(n,t){if(t==0)return gr();var e=D_(n,t);return n.aa&&n.m?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):Nb?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?gr():new os(e,ga)}Ni.prototype.toJSON=void 0;var l0=[];function F_(n){var t=n.g;if(t.g==t.l)return!1;n.l=n.g.g;var e=hs(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5))throw I_(e,n.l);if(t<1)throw Error(`Invalid field number: ${t} (at position ${n.l})`);return n.m=t,n.h=e,!0}function kh(n){switch(n.h){case 0:n.h!=0?kh(n):lp(n.g);break;case 1:pr(n=n.g,n.g+8);break;case 2:if(n.h!=2)kh(n);else{var t=hs(n.g);pr(n=n.g,n.g+t)}break;case 5:pr(n=n.g,n.g+4);break;case 3:for(t=n.m;;){if(!F_(n))throw Error("Unmatched start-group tag: stream EOF");if(n.h==4){if(n.m!=t)throw Error("Unmatched end-group tag");break}kh(n)}break;default:throw I_(n.h,n.l)}}function ol(n,t,e){let i=n.g.l,s=hs(n.g),r=n.g.g+s,a=r-i;if(a<=0&&(n.g.l=r,e(t,n,void 0,void 0,void 0),a=r-n.g.g),a)throw Error(`Message parsing ended unexpectedly. Expected to read ${s} bytes, instead read ${s-a} bytes, either the data ended unexpectedly or the message misreported its own length`);return n.g.g=r,n.g.l=i,t}function cp(n){var t=hs(n.g),e=D_(n=n.g,t);if(n=n.h,_b){var i,s=n;(i=af)||(i=af=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(o){if(Ih===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ih=!0}catch{Ih=!1}}throw!Ih&&(af=void 0),o}}else{t=(r=e)+t,e=[];let o,l=null;for(;r<t;){var a=n[r++];a<128?e.push(a):a<224?r>=t?ur():(o=n[r++],a<194||(192&o)!=128?(r--,ur()):e.push((31&a)<<6|63&o)):a<240?r>=t-1?ur():(o=n[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=n[r++]))!=128?(r--,ur()):e.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=t-2?ur():(o=n[r++],(192&o)!=128||o-144+(a<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,ur()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,e.push(55296+(a>>10&1023),56320+(1023&a)))):ur(),e.length>=8192&&(l=qg(l,e),e.length=0)}r=qg(l,e)}return r}function N_(n){let t=hs(n.g);return U_(n.g,t)}function cu(n,t,e){var i=hs(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var Uh=[];function vi(n,t,e){t.g?t.m(n,t.g,t.h,e):t.m(n,t.h,e)}var wt=class{constructor(n,t){this.u=T_(n,t)}toJSON(){try{var n=E_(this)}finally{S_=void 0}return n}l(){var n=DE;return n.g?n.l(this,n.g,n.h):n.l(this,n.h,n.defaultValue)}clone(){let n=this.u;return new this.constructor(au(n,0|n[Ft],!1))}O(){return!!(2&(0|this.u[Ft]))}};function c0(n){return n?/^\d+$/.test(n)?(iu(n),new Rf(xe,ze)):null:Qb||=new Rf(0,0)}wt.prototype.W=al,wt.prototype.toString=function(){return this.u.toString()};var Rf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},Qb;function h0(n){return n?/^-?\d+$/.test(n)?(iu(n),new Cf(xe,ze)):null:tE||=new Cf(0,0)}var Cf=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}},tE;function da(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function Ia(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function hu(n,t){if(t>=0)Ia(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function sl(n,t){n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Ma(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Hn(n,t,e){Ia(n.g,8*t+e)}function hp(n,t){return Hn(n,t,2),t=n.g.end(),Ma(n,t),t.push(n.h),t}function up(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function uu(n,t,e){Hn(n,t,2),Ia(n.g,e.length),Ma(n,n.g.end()),Ma(n,e)}function Yh(n,t,e,i){e!=null&&(t=hp(n,t),i(e,n),up(n,t))}function xi(){let n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var dp=xi(),O_=xi(),fp=xi(),pp=xi(),B_=xi(),k_=xi(),mp=xi(),z_=xi(),H_=xi(),La=class{constructor(n,t,e){this.g=n,this.h=t,n=dp,this.l=!!n&&e===n||!1}};function du(n,t){return new La(n,t,dp)}function V_(n,t,e,i,s){Yh(n,e,q_(t,i),s)}var eE=du((function(n,t,e,i,s){return n.h===2&&(ol(n,sp(t,i,e),s),!0)}),V_),nE=du((function(n,t,e,i,s){return n.h===2&&(ol(n,sp(t,i,e),s),!0)}),V_),fu=Symbol(),gp=Symbol(),u0=Symbol(),d0=Symbol(),G_,W_;function vr(n,t,e,i){var s=i[n];if(s)return s;(s={}).Ma=i,s.T=(function(u){switch(typeof u){case"boolean":return b_||=[0,void 0,!0];case"number":return u>0?void 0:u===0?Jb||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let a=1;r&&r.constructor===Object&&(s.ga=r,typeof(r=i[++a])=="function"&&(s.la=!0,G_??=r,W_??=i[a+1],r=i[a+=2]));let o={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof La?u=r:(u=eE,a--),u?.l){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let d=o[l];c?e(s,l,u,c,d):t(s,l,u,d)}}return i[n]=s}function X_(n){return Array.isArray(n)?n[0]instanceof La?n:[nE,n]:[n,void 0]}function q_(n,t){return n instanceof wt?n.u:Array.isArray(n)?Ds(n,t,!1):void 0}function _p(n,t,e,i){let s=e.g;n[t]=i?(r,a,o)=>s(r,a,o,i):s}function vp(n,t,e,i,s){let r=e.g,a,o;n[t]=(l,c,h)=>r(l,c,h,o||=vr(gp,_p,vp,i).T,a||=xp(i),s)}function xp(n){let t=n[u0];if(t!=null)return t;let e=vr(gp,_p,vp,n);return t=e.la?(i,s)=>G_(i,s,e):(i,s)=>{let r=0|i[Ft];for(;F_(s)&&s.h!=4;){var a=s.m,o=e[a];if(o==null){var l=e.ga;l&&(l=l[a])&&(l=iE(l))!=null&&(o=e[a]=l)}o!=null&&o(s,i,a)||(a=(o=s).l,kh(o),o.fa?o=void 0:(l=o.g.g-a,o.g.g=a,o=U_(o.g,l)),a=i,o&&((l=a[_a])?l.push(o):a[_a]=[o]))}return 8192&r&&Aa(i),!0},n[u0]=t}function iE(n){let t=(n=X_(n))[0].g;if(n=n[1]){let e=xp(n),i=vr(gp,_p,vp,n).T;return(s,r,a)=>t(s,r,a,i,e)}return t}function pu(n,t,e){n[t]=e.h}function mu(n,t,e,i){let s,r,a=e.h;n[t]=(o,l,c)=>a(o,l,c,r||=vr(fu,pu,mu,i).T,s||=Y_(i))}function Y_(n){let t=n[d0];if(!t){let e=vr(fu,pu,mu,n);t=(i,s)=>Z_(i,s,e),n[d0]=t}return t}function Z_(n,t,e){(function(i,s,r){let a=512&s?0:-1,o=i.length,l=o+((s=64&s?256&s:!!o&&tu(i[o-1]))?-1:0);for(let c=0;c<l;c++)r(c-a,i[c]);if(s){i=i[o-1];for(let c in i)!isNaN(c)&&r(+c,i[c])}})(n,0|n[Ft]|(e.T[1]?512:0),((i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.ga)&&(l=l[o])){var c=(l=X_(l))[0].h;if(l=l[1]){let h=Y_(l),u=vr(fu,pu,mu,l).T;l=a.la?W_(u,h):(d,p,g)=>c(d,p,g,u,h)}else l=c;return a[o]=l}})(e,i);r&&r(t,s,i)}})),(n=qf(n))&&(function(i,s){Ma(i,i.g.end());for(let r=0;r<s.length;r++)Ma(i,Vf(s[r])||new Uint8Array(0))})(t,n)}function Da(n,t){if(Array.isArray(t)){var e=0|t[Ft];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){let r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),qe(t,-6145&(5|e)),2&e&&Object.freeze(t),t}}function xn(n,t,e){return new La(n,t,e)}function Ua(n,t,e){return new La(n,t,e)}function yn(n,t,e){Oe(n,0|n[Ft],t,e)}var sE=du((function(n,t,e,i,s){return n.h===2&&(n=ol(n,Ds([void 0,void 0],i,!0),s),Bs(i=0|t[Ft]),(s=us(t,i,e))instanceof Ni?(2&s.M)!=0?((s=s.da()).push(n),Oe(t,i,e,s)):s.Ja(n):Array.isArray(s)?(2&(0|s[Ft])&&Oe(t,i,e,s=A_(s)),s.push(n)):Oe(t,i,e,[n]),!0)}),(function(n,t,e,i,s){if(t instanceof Ni)t.forEach(((r,a)=>{Yh(n,e,Ds([a,r],i,!1),s)}));else if(Array.isArray(t))for(let r=0;r<t.length;r++){let a=t[r];Array.isArray(a)&&Yh(n,e,Ds(a,i,!1),s)}}));function $_(n,t,e){if(t=(function(i){if(i==null)return i;let s=typeof i;if(s==="bigint")return String(el(64,i));if(nl(i)){if(s==="string")return y_(i);if(s==="number")return Kf(i)}})(t),t!=null&&(typeof t=="string"&&h0(t),t!=null))switch(Hn(n,e,0),typeof t){case"number":n=n.g,_r(t),da(n,xe,ze);break;case"bigint":e=BigInt.asUintN(64,t),e=new Cf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),da(n.g,e.h,e.g);break;default:e=h0(t),da(n.g,e.h,e.g)}}function J_(n,t,e){(t=Ra(t))!=null&&t!=null&&(Hn(n,e,0),hu(n.g,t))}function K_(n,t,e){(t=g_(t))!=null&&(Hn(n,e,0),n.g.g.push(t?1:0))}function j_(n,t,e){(t=xa(t))!=null&&uu(n,e,i_(t))}function Q_(n,t,e,i,s){Yh(n,e,q_(t,i),s)}function t1(n,t,e){t==null||typeof t=="string"||t instanceof os||(mr(t)?mr(t)&&Gf(u_):t=void 0),t!=null&&uu(n,e,ap(t).buffer)}function e1(n,t,e){return(n.h===5||n.h===2)&&(t=Pa(t,0|t[Ft],e,!1),n.h==2?cu(n,Af,t):t.push(Af(n.g)),!0)}var ss=xn((function(n,t,e){if(n.h!==1)return!1;var i=n.g;n=wf(i);let s=wf(i);i=2*(s>>31)+1;let r=s>>>20&2047;return n=4294967296*(1048575&s)+n,yn(t,e,r==2047?n?NaN:i*(1/0):r==0?5e-324*i*n:i*Math.pow(2,r-1075)*(n+4503599627370496)),!0}),(function(n,t,e){(t=ks(t))!=null&&(Hn(n,e,1),n=n.g,(e=p_||=new DataView(new ArrayBuffer(8))).setFloat64(0,+t,!0),xe=e.getUint32(0,!0),ze=e.getUint32(4,!0),sl(n,xe),sl(n,ze))}),xi()),Ye=xn((function(n,t,e){return n.h===5&&(yn(t,e,Af(n.g)),!0)}),(function(n,t,e){(t=ks(t))!=null&&(Hn(n,e,5),n=n.g,Yf(t),sl(n,xe))}),mp),rE=Ua(e1,(function(n,t,e){if((t=Da(ks,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&(Hn(i,s,5),i=i.g,Yf(r),sl(i,xe))}}),mp),yp=Ua(e1,(function(n,t,e){if((t=Da(ks,t))!=null&&t.length){Hn(n,e,2),Ia(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Yf(t[i]),sl(e,xe)}}),mp),Ns=xn((function(n,t,e){return n.h===0&&(yn(t,e,op(n.g,$f)),!0)}),$_,k_),df=xn((function(n,t,e){return n.h===0&&(yn(t,e,(n=op(n.g,$f))===0?void 0:n),!0)}),$_,k_),aE=xn((function(n,t,e){return n.h===0&&(yn(t,e,op(n.g,Zf)),!0)}),(function(n,t,e){if((t=zb(t))!=null&&(typeof t=="string"&&c0(t),t!=null))switch(Hn(n,e,0),typeof t){case"number":n=n.g,_r(t),da(n,xe,ze);break;case"bigint":e=BigInt.asUintN(64,t),e=new Rf(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),da(n.g,e.h,e.g);break;default:e=c0(t),da(n.g,e.h,e.g)}}),xi()),He=xn((function(n,t,e){return n.h===0&&(yn(t,e,Fs(n.g)),!0)}),J_,pp),gu=Ua((function(n,t,e){return(n.h===0||n.h===2)&&(t=Pa(t,0|t[Ft],e,!1),n.h==2?cu(n,Fs,t):t.push(Fs(n.g)),!0)}),(function(n,t,e){if((t=Da(Ra,t))!=null&&t.length){e=hp(n,e);for(let i=0;i<t.length;i++)hu(n.g,t[i]);up(n,e)}}),pp),ua=xn((function(n,t,e){return n.h===0&&(yn(t,e,(n=Fs(n.g))===0?void 0:n),!0)}),J_,pp),Le=xn((function(n,t,e){return n.h===0&&(yn(t,e,lp(n.g)),!0)}),K_,O_),fa=xn((function(n,t,e){return n.h===0&&(yn(t,e,(n=lp(n.g))===!1?void 0:n),!0)}),K_,O_),fn=Ua((function(n,t,e){return n.h===2&&(n=cp(n),Pa(t,0|t[Ft],e,!1).push(n),!0)}),(function(n,t,e){if((t=Da(xa,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&uu(i,s,i_(r))}}),fp),Ps=xn((function(n,t,e){return n.h===2&&(yn(t,e,(n=cp(n))===""?void 0:n),!0)}),j_,fp),fe=xn((function(n,t,e){return n.h===2&&(yn(t,e,cp(n)),!0)}),j_,fp),je=(function(n,t,e=dp){return new La(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Ds(void 0,i,!0),Pa(t,0|t[Ft],e,!0).push(i),ol(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t))for(let r=0;r<t.length;r++)Q_(n,t[r],e,i,s)})),de=du((function(n,t,e,i,s,r){return n.h===2&&(R_(t,0|t[Ft],r,e),ol(n,t=sp(t,i,e),s),!0)}),Q_),n1=xn((function(n,t,e){return n.h===2&&(yn(t,e,N_(n)),!0)}),t1,z_),oE=Ua((function(n,t,e){return(n.h===0||n.h===2)&&(t=Pa(t,0|t[Ft],e,!1),n.h==2?cu(n,hs,t):t.push(hs(n.g)),!0)}),(function(n,t,e){if((t=Da(__,t))!=null)for(let a=0;a<t.length;a++){var i=n,s=e,r=t[a];r!=null&&(Hn(i,s,0),Ia(i.g,r))}}),B_),lE=xn((function(n,t,e){return n.h===0&&(yn(t,e,(n=hs(n.g))===0?void 0:n),!0)}),(function(n,t,e){(t=__(t))!=null&&t!=null&&(Hn(n,e,0),Ia(n.g,t))}),B_),kn=xn((function(n,t,e){return n.h===0&&(yn(t,e,Fs(n.g)),!0)}),(function(n,t,e){(t=Ra(t))!=null&&(t=parseInt(t,10),Hn(n,e,0),hu(n.g,t))}),H_),Pf=class{constructor(t,e){this.h=t,this.g=e,this.l=oe,this.m=Ot,this.defaultValue=void 0}register(){Jh(this)}};function yi(n,t){return new Pf(n,t)}function zs(n,t){return(e,i)=>{if(Uh.length){let r=Uh.pop();r.o(i),uf(r.g,e,i),e=r}else e=new class{constructor(r,a){if(l0.length){let o=l0.pop();uf(o,r,a),r=o}else r=new class{constructor(o,l){this.h=null,this.m=!1,this.g=this.l=this.j=0,uf(this,o,l)}clear(){this.h=null,this.m=!1,this.g=this.l=this.j=0,this.aa=!1}}(r,a);this.g=r,this.l=this.g.g,this.h=this.m=-1,this.o(a)}o({fa:r=!1}={}){this.fa=r}}(e,i);try{let r=new n,a=r.u;xp(t)(a,e);var s=r}finally{e.g.clear(),e.m=-1,e.h=-1,Uh.length<100&&Uh.push(e)}return s}}function _u(n){return function(){let t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){let a=this.g;return this.g=[],a}}}};Z_(this.u,t,vr(fu,pu,mu,n)),Ma(t,t.g.end());let e=new Uint8Array(t.h),i=t.l,s=i.length,r=0;for(let a=0;a<s;a++){let o=i[a];e.set(o,r),r+=o.length}return t.l=[e],e}}var f0=class extends wt{constructor(n){super(n)}},p0=[0,Ps,xn((function(n,t,e){return n.h===2&&(yn(t,e,(n=N_(n))===gr()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof wt){let i=t.Oa;return void(i&&(t=i(t),t!=null&&uu(n,e,ap(t).buffer)))}if(Array.isArray(t))return}t1(n,t,e)}),z_)],ff,m0=globalThis.trustedTypes;function g0(n){ff===void 0&&(ff=(function(){let e=null;if(!m0)return e;try{let i=s=>s;e=m0.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})());var t=ff;return new class{constructor(e){this.g=e}toString(){return this.g+""}}(t?t.createScriptURL(n):n)}function cE(n,...t){if(t.length===0)return g0(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return g0(e)}var i1=[0,He,kn,Le,-1,gu,kn,-1],hE=class extends wt{constructor(n){super(n)}},s1=[0,Le,fe,Le,kn,-1,Ua((function(n,t,e){return(n.h===0||n.h===2)&&(t=Pa(t,0|t[Ft],e,!1),n.h==2?cu(n,jb,t):t.push(Fs(n.g)),!0)}),(function(n,t,e){if((t=Da(Ra,t))!=null&&t.length){e=hp(n,e);for(let i=0;i<t.length;i++)hu(n.g,t[i]);up(n,e)}}),H_),fe,-1,[0,Le,-1],kn,Le,-1],r1=[0,fe,-2],_0=class extends wt{constructor(n){super(n)}},a1=[0],o1=[0,He,Le,1,Le,-3],zn=class extends wt{constructor(n){super(n,2)}},Ze={};Ze[336783863]=[0,fe,Le,-1,He,[0,[1,2,3,4,5,6,7,8,9],de,a1,de,s1,de,r1,de,o1,de,i1,de,[0,fe,-2],de,[0,fe,kn],de,[0,kn,fe,-1],de,[0,kn,-1]],[0,fe],Le,[0,[1,3],[2,4],de,[0,gu],-1,de,[0,fn],-1,je,[0,fe,-1]],fe];var v0=[0,df,-1,fa,-3,df,gu,Ps,ua,df,-1,fa,ua,fa,-2,Ps];function Vn(n,t){Tf(n,2,Ca(t),"")}function Te(n,t){lu(n,3,t)}function se(n,t){lu(n,4,t)}var vn=class extends wt{constructor(n){super(n,500)}o(n){return Ot(this,0,7,n)}},Ko=[-1,{}],x0=[0,fe,1,Ko],y0=[0,fe,fn,Ko];function Gn(n,t){Xh(n,1,vn,t)}function Re(n,t){lu(n,10,t)}function ce(n,t){lu(n,15,t)}var An=class extends wt{constructor(n){super(n,500)}o(n){return Ot(this,0,1001,n)}},l1=[-500,je,[-500,Ps,-1,fn,-3,[-2,Ze,Le],je,p0,ua,-1,x0,y0,je,[0,Ps,fa],Ps,v0,ua,fn,987,fn],4,je,[-500,fe,-1,[-1,{}],998,fe],je,[-500,fe,fn,-1,[-2,{},Le],997,fn,-1],ua,je,[-500,fe,fn,Ko,998,fn],fn,ua,x0,y0,je,[0,Ps,-1,Ko],fn,-2,v0,Ps,-1,fa,[0,fa,lE],978,Ko,je,p0];An.prototype.g=_u(l1);var uE=zs(An,l1),dE=class extends wt{constructor(n){super(n)}},c1=class extends wt{constructor(n){super(n)}g(){return cs(this,dE,1)}},h1=[0,je,[0,He,Ye,fe,-1]],vu=zs(c1,h1),fE=class extends wt{constructor(n){super(n)}},pE=class extends wt{constructor(n){super(n)}},pf=class extends wt{constructor(n){super(n)}h(){return oe(this,fE,2)}g(){return cs(this,pE,5)}},u1=zs(class extends wt{constructor(n){super(n)}},[0,fn,gu,yp,[0,kn,[0,He,-3],[0,Ye,-3],[0,He,-1,[0,je,[0,He,-2]]],je,[0,Ye,-1,fe,Ye]],fe,-1,Ns,je,[0,He,Ye],fn,Ns]),d1=class extends wt{constructor(n){super(n)}},pa=zs(class extends wt{constructor(n){super(n)}},[0,je,[0,Ye,-4]]),f1=class extends wt{constructor(n){super(n)}},ll=zs(class extends wt{constructor(n){super(n)}},[0,je,[0,Ye,-4]]),mE=class extends wt{constructor(n){super(n)}},gE=[0,He,-1,yp,kn],p1=class extends wt{constructor(n){super(n)}};p1.prototype.g=_u([0,Ye,-4,Ns]);var _E=class extends wt{constructor(n){super(n)}},vE=zs(class extends wt{constructor(n){super(n)}},[0,je,[0,1,He,fe,h1],Ns]),M0=class extends wt{constructor(n){super(n)}},xE=class extends wt{constructor(n){super(n)}ma(){let n=w_(this);return n??gr()}},yE=class extends wt{constructor(n){super(n)}},m1=[1,2],ME=zs(class extends wt{constructor(n){super(n)}},[0,je,[0,m1,de,[0,yp],de,[0,n1],He,fe],Ns]),Mp=class extends wt{constructor(n){super(n)}},g1=[0,fe,He,Ye,fn,-1],S0=class extends wt{constructor(n){super(n)}},SE=[0,Le,-1],b0=class extends wt{constructor(n){super(n)}},zh=[1,2,3,4,5],Zh=class extends wt{constructor(n){super(n)}g(){return w_(this)!=null}h(){return ni(this,2)!=null}},De=class extends wt{constructor(n){super(n)}g(){return g_(ya(this,2))??!1}},_1=[0,n1,fe,[0,He,Ns,-1],[0,aE,Ns]],Ge=[0,_1,Le,[0,zh,de,o1,de,s1,de,i1,de,a1,de,r1],kn],xu=class extends wt{constructor(n){super(n)}},Sp=[0,Ge,Ye,-1,He],bE=yi(502141897,xu);Ze[502141897]=Sp;var EE=zs(class extends wt{constructor(n){super(n)}},[0,[0,kn,-1,rE,oE],gE]),v1=class extends wt{constructor(n){super(n)}},x1=class extends wt{constructor(n){super(n)}},bp=[0,Ge,Ye,[0,Ge],Le],y1=[0,Ge,Sp,bp,Ye,[0,[0,_1]]],TE=yi(508968150,x1);Ze[508968150]=y1,Ze[508968149]=bp;var M1=class extends wt{constructor(n){super(n)}},wE=yi(513916220,M1);Ze[513916220]=[0,Ge,y1,He];var la=class extends wt{constructor(n){super(n)}h(){return oe(this,Mp,2)}g(){Ee(this,2)}},S1=[0,Ge,g1];Ze[478825465]=S1;var AE=class extends wt{constructor(n){super(n)}},b1=class extends wt{constructor(n){super(n)}},Ep=class extends wt{constructor(n){super(n)}},Tp=class extends wt{constructor(n){super(n)}},E1=class extends wt{constructor(n){super(n)}},E0=[0,Ge,[0,Ge],S1,-1],T1=[0,Ge,Ye,He],wp=[0,Ge,Ye],w1=[0,Ge,T1,wp,Ye],RE=yi(479097054,E1);Ze[479097054]=[0,Ge,w1,E0],Ze[463370452]=E0,Ze[464864288]=T1;var CE=yi(462713202,Tp);Ze[462713202]=w1,Ze[474472470]=wp;var PE=class extends wt{constructor(n){super(n)}},A1=class extends wt{constructor(n){super(n)}},R1=class extends wt{constructor(n){super(n)}},C1=class extends wt{constructor(n){super(n)}},Ap=[0,Ge,Ye,-1,He],If=[0,Ge,Ye,Le];C1.prototype.g=_u([0,Ge,wp,[0,Ge],Sp,bp,Ap,If]);var P1=class extends wt{constructor(n){super(n)}},IE=yi(456383383,P1);Ze[456383383]=[0,Ge,g1];var I1=class extends wt{constructor(n){super(n)}},LE=yi(476348187,I1);Ze[476348187]=[0,Ge,SE];var L1=class extends wt{constructor(n){super(n)}},T0=class extends wt{constructor(n){super(n)}},D1=[0,kn,-1],DE=yi(458105876,class extends wt{constructor(n){super(n)}g(){var n=this.u;let t=0|n[Ft],e=2&t;return n=(function(i,s,r){var a=T0;let o=2&s,l=!1;if(r==null){if(o)return o0();r=[]}else if(r.constructor===Ni){if((2&r.M)==0||o)return r;r=r.da()}else Array.isArray(r)?l=!!(2&(0|r[Ft])):r=[];if(o){if(!r.length)return o0();l||(l=!0,Aa(r))}else l&&(l=!1,r=A_(r));return l||(64&(0|r[Ft])?r[Ft]&=-33:32&s&&jh(r,32)),Oe(i,s,2,a=new Ni(r,a,Hb,void 0)),a})(n,t,us(n,t,2)),!e&&T0&&(n.pa=!0),n}});Ze[458105876]=[0,D1,sE,[!0,Ns,[0,fe,-1,fn]]];var Rp=class extends wt{constructor(n){super(n)}},U1=yi(458105758,Rp);Ze[458105758]=[0,Ge,fe,D1];var F1=class extends wt{constructor(n){super(n)}},UE=yi(443442058,F1);Ze[443442058]=[0,Ge,fe,He,Ye,fn,-1,Le,Ye],Ze[514774813]=Ap;var N1=class extends wt{constructor(n){super(n)}},FE=yi(516587230,N1);function Lf(n,t){return t=t?t.clone():new Mp,n.displayNamesLocale!==void 0?Ee(t,1,Ca(n.displayNamesLocale)):n.displayNamesLocale===void 0&&Ee(t,1),n.maxResults!==void 0?Oi(t,2,n.maxResults):"maxResults"in n&&Ee(t,2),n.scoreThreshold!==void 0?Lt(t,3,n.scoreThreshold):"scoreThreshold"in n&&Ee(t,3),n.categoryAllowlist!==void 0?qh(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&Ee(t,4),n.categoryDenylist!==void 0?qh(t,5,n.categoryDenylist):"categoryDenylist"in n&&Ee(t,5),t}function Cp(n,t=-1,e=""){return{categories:n.map((i=>({index:ei(i,1)??0??-1,score:Ve(i,2)??0,categoryName:ni(i,3)??""??"",displayName:ni(i,4)??""??""}))),headIndex:t,headName:e}}function O1(n){var t=fr(n,3,ks,dr()),e=fr(n,2,Ra,dr()),i=fr(n,1,xa,dr()),s=fr(n,9,xa,dr());let r={categories:[],keypoints:[]};for(let a=0;a<t.length;a++)r.categories.push({score:t[a],index:e[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((t=oe(n,pf,4)?.h())&&(r.boundingBox={originX:ei(t,1)??0,originY:ei(t,2)??0,width:ei(t,3)??0,height:ei(t,4)??0,angle:0}),oe(n,pf,4)?.g().length)for(let a of oe(n,pf,4).g())r.keypoints.push({x:Bh(a,1)??0,y:Bh(a,2)??0,score:Bh(a,4)??0,label:ni(a,3)??""});return r}function yu(n){let t=[];for(let e of cs(n,f1,1))t.push({x:Ve(e,1)??0,y:Ve(e,2)??0,z:Ve(e,3)??0,visibility:Ve(e,4)??0});return t}function jo(n){let t=[];for(let e of cs(n,d1,1))t.push({x:Ve(e,1)??0,y:Ve(e,2)??0,z:Ve(e,3)??0,visibility:Ve(e,4)??0});return t}function w0(n){return Array.from(n,(t=>t>127?t-256:t))}function A0(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}var Fh;Ze[516587230]=[0,Ge,Ap,If,Ye],Ze[518928384]=If;var NE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function B1(){if(Fh===void 0)try{await WebAssembly.instantiate(NE),Fh=!0}catch{Fh=!1}return Fh}async function Xo(n,t=cE``){let e=await B1()?"wasm_internal":"wasm_nosimd_internal";return{wasmLoaderPath:`${t}/${n}_${e}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var ca=class{};function k1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function R0(n){if(typeof importScripts!="function"){let t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}importScripts(n.toString())}function z1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Ut(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function C0(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);let[i,s]=z1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function P0(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");let i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(let s of i)n.i._free(s);n.i._free(t)}function Li(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function Rs(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,a)=>{r?(e(i,a),i=[]):i.push(s)}}ca.forVisionTasks=function(n){return Xo("vision",n)},ca.forTextTasks=function(n){return Xo("text",n)},ca.forGenAiExperimentalTasks=function(n){return Xo("genai_experimental",n)},ca.forGenAiTasks=function(n){return Xo("genai",n)},ca.forAudioTasks=function(n){return Xo("audio",n)},ca.isSimdSupported=function(){return B1()};async function OE(n,t,e,i){return n=await(async(s,r,a,o,l)=>{if(r&&await R0(r),!self.ModuleFactory||a&&(await R0(a),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,o)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function mf(n,t){let e=oe(n.baseOptions,Zh,1)||new Zh;typeof t=="string"?(Ee(e,2,Ca(t)),Ee(e,1)):t instanceof Uint8Array&&(Ee(e,1,Xf(t,!1)),Ee(e,2)),Ot(n.baseOptions,0,1,e)}function I0(n){try{let t=n.G.length;if(t===1)throw Error(n.G[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.G.map((e=>e.message)).join(", "))}finally{n.G=[]}}function yt(n,t){n.B=Math.max(n.B,t)}function Mu(n,t){n.A=new vn,Vn(n.A,"PassThroughCalculator"),Te(n.A,"free_memory"),se(n.A,"free_memory_unused_out"),Re(t,"free_memory"),Gn(t,n.A)}function Sa(n,t){Te(n.A,t),se(n.A,t+"_unused_out")}function Su(n){n.g.addBoolToStream(!0,"free_memory",n.B)}var Df=class{constructor(n){this.g=n,this.G=[],this.B=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){if(t){let e=n.baseOptions||{};if(n.baseOptions?.modelAssetBuffer&&n.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!(oe(this.baseOptions,Zh,1)?.g()||oe(this.baseOptions,Zh,1)?.h()||n.baseOptions?.modelAssetBuffer||n.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(i,s){let r=oe(i.baseOptions,b0,3);if(!r){var a=r=new b0,o=new _0;Jo(a,4,zh,o)}"delegate"in s&&(s.delegate==="GPU"?(s=r,a=new hE,Jo(s,2,zh,a)):(s=r,a=new _0,Jo(s,4,zh,a))),Ot(i.baseOptions,0,3,r)})(this,e),e.modelAssetPath)return fetch(e.modelAssetPath.toString()).then((i=>{if(i.ok)return i.arrayBuffer();throw Error(`Failed to fetch model: ${e.modelAssetPath} (${i.status})`)})).then((i=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(i),!0,!1,!1),mf(this,"/model.dat"),this.m(),this.J()}));if(e.modelAssetBuffer instanceof Uint8Array)mf(this,e.modelAssetBuffer);else if(e.modelAssetBuffer)return(async function(i){let s=[];for(var r=0;;){let{done:a,value:o}=await i.read();if(a)break;s.push(o),r+=o.length}if(s.length===0)return new Uint8Array(0);if(s.length===1)return s[0];i=new Uint8Array(r),r=0;for(let a of s)i.set(a,r),r+=a.length;return i})(e.modelAssetBuffer).then((i=>{mf(this,i),this.m(),this.J()}))}return this.m(),this.J(),Promise.resolve()}J(){}ca(){let n;if(this.g.ca((t=>{n=uE(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.G.push(Error(i))})),this.g.Ha(),this.g.setGraph(n,t),this.A=void 0,I0(this)}finishProcessing(){this.g.finishProcessing(),I0(this)}close(){this.A=void 0,this.g.closeGraph()}};function _n(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}Df.prototype.close=Df.prototype.close;var Uf=class{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}};function L0(n,t,e){let i=n.g;if(e=_n(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function D0(n,t){let e=n.g,i=_n(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);let s=_n(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.P),e.vertexAttribPointer(n.P,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);let r=_n(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.J),e.vertexAttribPointer(n.J,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new Uf(e,i,s,r)}function Pp(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function cl(n,t,e,i){return Pp(n,t),n.h||(n.m(),n.C()),e?(n.s||(n.s=D0(n,!0)),e=n.s):(n.v||(n.v=D0(n,!1)),e=n.v),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function Os(n,t,e){return Pp(n,t),n=_n(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function bu(n,t,e){Pp(n,t),n.A||(n.A=_n(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.A),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function Ip(n){n.g?.bindFramebuffer(n.g.FRAMEBUFFER,null)}var Fa=class{G(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){let n=this.g;if(this.h=_n(n.createProgram(),"Failed to create WebGL program"),this.Z=L0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.Y=L0(this,this.G(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.P=n.getAttribLocation(this.h,"aVertex"),this.J=n.getAttribLocation(this.h,"aTex")}C(){}l(){}close(){if(this.h){let n=this.g;n.deleteProgram(this.h),n.deleteShader(this.Z),n.deleteShader(this.Y)}this.A&&this.g.deleteFramebuffer(this.A),this.v&&this.v.close(),this.s&&this.s.close()}},BE=class extends Fa{G(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.B=Os(this,n,n.LINEAR),n.activeTexture(n.TEXTURE2),this.j=Os(this,n,n.NEAREST)}m(){super.m();let n=this.g;this.L=_n(n.getUniformLocation(this.h,"backgroundTexture"),"Uniform location"),this.U=_n(n.getUniformLocation(this.h,"colorMappingTexture"),"Uniform location"),this.K=_n(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.K,0),n.uniform1i(this.L,1),n.uniform1i(this.U,2)}close(){this.B&&this.g.deleteTexture(this.B),this.j&&this.g.deleteTexture(this.j),super.close()}},kE=class extends Fa{G(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}C(){let n=this.g;n.activeTexture(n.TEXTURE1),this.j=Os(this,n),n.activeTexture(n.TEXTURE2),this.B=Os(this,n)}m(){super.m();let n=this.g;this.K=_n(n.getUniformLocation(this.h,"defaultTexture"),"Uniform location"),this.L=_n(n.getUniformLocation(this.h,"overlayTexture"),"Uniform location"),this.H=_n(n.getUniformLocation(this.h,"maskTexture"),"Uniform location")}l(){super.l();let n=this.g;n.uniform1i(this.H,0),n.uniform1i(this.K,1),n.uniform1i(this.L,2)}close(){this.j&&this.g.deleteTexture(this.j),this.B&&this.g.deleteTexture(this.B),super.close()}};function rs(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function Ff(n){var t=rs(n,1);if(!t){if(t=rs(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);let i=ba(n);var e=Lp(n);if(bu(e,i,H1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function H1(n){let t=rs(n,2);if(!t){let e=ba(n);t=G1(n);let i=Ff(n),s=V1(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),Nf(n)}return t}function ba(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=_n(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function V1(n){if(n=ba(n),!Nh)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))Nh=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Nh=n.R16F}return Nh}function Lp(n){return n.l||(n.l=new Fa),n.l}function G1(n){let t=ba(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=rs(n,2);return e||(e=Os(Lp(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Nf(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var Nh,Ke=class{constructor(n,t,e,i,s,r,a){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=a,this.j&&--U0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Da(){return!!rs(this,0)}ja(){return!!rs(this,1)}R(){return!!rs(this,2)}ia(){return(t=rs(n=this,0))||(t=Ff(n),t=new Uint8Array(t.map((e=>255*e))),n.g.push(t)),t;var n,t}ha(){return Ff(this)}N(){return H1(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{let i=ba(this),s=Lp(this);i.activeTexture(i.TEXTURE1),e=Os(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);let r=V1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),bu(s,i,e),cl(s,i,!1,(()=>{G1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Nf(this)})),Ip(s),Nf(this)}}n.push(e)}return new Ke(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&ba(this).deleteTexture(rs(this,2)),U0=-1}};Ke.prototype.close=Ke.prototype.close,Ke.prototype.clone=Ke.prototype.clone,Ke.prototype.getAsWebGLTexture=Ke.prototype.N,Ke.prototype.getAsFloat32Array=Ke.prototype.ha,Ke.prototype.getAsUint8Array=Ke.prototype.ia,Ke.prototype.hasWebGLTexture=Ke.prototype.R,Ke.prototype.hasFloat32Array=Ke.prototype.ja,Ke.prototype.hasUint8Array=Ke.prototype.Da;var U0=250,zE={color:"white",lineWidth:4,radius:6};function gf(n){return{...zE,fillColor:(n=n||{}).color,...n}}function is(n,t){return n instanceof Function?n(t):n}function F0(n,t,e){return Math.max(Math.min(t,e),Math.min(Math.max(t,e),n))}function qo(n){if(!n.l)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return n.l}function rl(n){if(!n.j)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return n.j}function N0(n,t,e){if(t.R())e(t.N());else{let i=t.ja()?t.ha():t.ia();n.m=n.m??new Fa;let s=rl(n);e((n=new Ke([i],t.m,!1,s.canvas,n.m,t.width,t.height)).N()),n.close()}}function O0(n,t,e,i){let s=(function(o){return o.g||(o.g=new BE),o.g})(n),r=rl(n),a=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e;cl(s,r,!0,(()=>{(function(l,c,h,u){let d=l.g;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.B),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.H&&(function(p,g){if(p!==g)return!1;p=p.entries(),g=g.entries();for(let[m,f]of p){p=m;let T=f;var _=g.next();if(_.done)return!1;let[S,x]=_.value;if(_=x,p!==S||T[0]!==_[0]||T[1]!==_[1]||T[2]!==_[2]||T[3]!==_[3])return!1}return!!g.next().done})(l.H,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.j);else{l.H=u;let p=Array(1024).fill(0);u.forEach(((g,_)=>{if(g.length!==4)throw Error(`Color at index ${_} is not a four-channel value.`);p[4*_]=g[0],p[4*_+1]=g[1],p[4*_+2]=g[2],p[4*_+3]=g[3]})),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.j),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(p))}})(s,t,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);let o=s.g;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)}))}function B0(n,t,e,i){let s=rl(n),r=(function(l){return l.h||(l.h=new kE),l.h})(n),a=Array.isArray(e)?new ImageData(new Uint8ClampedArray(e),1,1):e,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;cl(r,s,!0,(()=>{var l=r.g;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,t),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.j),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.B),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.g).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)}))}var bn=class{constructor(n,t){typeof CanvasRenderingContext2D<"u"&&n instanceof CanvasRenderingContext2D||n instanceof OffscreenCanvasRenderingContext2D?(this.l=n,this.j=t):this.j=n}wa(n,t){if(n){var e=qo(this);t=gf(t),e.save();var i=e.canvas,s=0;for(let r of n)e.fillStyle=is(t.fillColor,{index:s,from:r}),e.strokeStyle=is(t.color,{index:s,from:r}),e.lineWidth=is(t.lineWidth,{index:s,from:r}),(n=new Path2D).arc(r.x*i.width,r.y*i.height,is(t.radius,{index:s,from:r}),0,2*Math.PI),e.fill(n),e.stroke(n),++s;e.restore()}}va(n,t,e){if(n&&t){var i=qo(this);e=gf(e),i.save();var s=i.canvas,r=0;for(let a of t){i.beginPath(),t=n[a.start];let o=n[a.end];t&&o&&(i.strokeStyle=is(e.color,{index:r,from:t,to:o}),i.lineWidth=is(e.lineWidth,{index:r,from:t,to:o}),i.moveTo(t.x*s.width,t.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}sa(n,t){let e=qo(this);t=gf(t),e.save(),e.beginPath(),e.lineWidth=is(t.lineWidth,{}),e.strokeStyle=is(t.color,{}),e.fillStyle=is(t.fillColor,{}),e.moveTo(n.originX,n.originY),e.lineTo(n.originX+n.width,n.originY),e.lineTo(n.originX+n.width,n.originY+n.height),e.lineTo(n.originX,n.originY+n.height),e.lineTo(n.originX,n.originY),e.stroke(),e.fill(),e.restore()}ta(n,t,e=[0,0,0,255]){this.l?(function(i,s,r,a){let o=rl(i);N0(i,s,(l=>{O0(i,l,r,a),(l=qo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,e,t):O0(this,n.N(),e,t)}ua(n,t,e){this.l?(function(i,s,r,a){let o=rl(i);N0(i,s,(l=>{B0(i,l,r,a),(l=qo(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)}))})(this,n,t,e):B0(this,n.N(),t,e)}close(){this.g?.close(),this.g=void 0,this.h?.close(),this.h=void 0,this.m?.close(),this.m=void 0}};function Fi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof ImageData));case 1:return n.g.find((e=>typeof ImageBitmap<"u"&&e instanceof ImageBitmap));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function W1(n){var t=Fi(n,0);if(!t){t=Ea(n);let e=Eu(n),i=new Uint8Array(n.width*n.height*4);bu(e,t,Hh(n)),t.readPixels(0,0,n.width,n.height,t.RGBA,t.UNSIGNED_BYTE,i),Ip(e),t=new ImageData(new Uint8ClampedArray(i.buffer),n.width,n.height),n.g.push(t)}return t}function Hh(n){let t=Fi(n,2);if(!t){let e=Ea(n);t=Vh(n);let i=Fi(n,1)||W1(n);e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),Zo(n)}return t}function Ea(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=_n(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function Eu(n){return n.l||(n.l=new Fa),n.l}function Vh(n){let t=Ea(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Fi(n,2);return e||(e=Os(Eu(n),t),n.g.push(e),n.m=!0),t.bindTexture(t.TEXTURE_2D,e),e}function Zo(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}function k0(n){let t=Ea(n);return cl(Eu(n),t,!0,(()=>(function(e,i){let s=e.canvas;if(s.width===e.width&&s.height===e.height)return i();let r=s.width,a=s.height;return s.width=e.width,s.height=e.height,e=i(),s.width=r,s.height=a,e})(n,(()=>{if(t.bindFramebuffer(t.FRAMEBUFFER,null),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.TRIANGLE_FAN,0,4),!(n.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return n.canvas.transferToImageBitmap()}))))}bn.prototype.close=bn.prototype.close,bn.prototype.drawConfidenceMask=bn.prototype.ua,bn.prototype.drawCategoryMask=bn.prototype.ta,bn.prototype.drawBoundingBox=bn.prototype.sa,bn.prototype.drawConnectors=bn.prototype.va,bn.prototype.drawLandmarks=bn.prototype.wa,bn.lerp=function(n,t,e,i,s){return F0(i*(1-(n-t)/(e-t))+s*(1-(e-n)/(e-t)),i,s)},bn.clamp=F0;var sn=class{constructor(n,t,e,i,s,r,a){this.g=n,this.j=t,this.m=e,this.canvas=i,this.l=s,this.width=r,this.height=a,(this.j||this.m)&&--z0===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}Ca(){return!!Fi(this,0)}ka(){return!!Fi(this,1)}R(){return!!Fi(this,2)}Aa(){return W1(this)}za(){var n=Fi(this,1);return n||(Hh(this),Vh(this),n=k0(this),Zo(this),this.g.push(n),this.j=!0),n}N(){return Hh(this)}clone(){let n=[];for(let t of this.g){let e;if(t instanceof ImageData)e=new ImageData(t.data,this.width,this.height);else if(t instanceof WebGLTexture){let i=Ea(this),s=Eu(this);i.activeTexture(i.TEXTURE1),e=Os(s,i),i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),bu(s,i,e),cl(s,i,!1,(()=>{Vh(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Zo(this)})),Ip(s),Zo(this)}else{if(!(t instanceof ImageBitmap))throw Error(`Type is not supported: ${t}`);Hh(this),Vh(this),e=k0(this),Zo(this)}n.push(e)}return new sn(n,this.ka(),this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Fi(this,1).close(),this.m&&Ea(this).deleteTexture(Fi(this,2)),z0=-1}};sn.prototype.close=sn.prototype.close,sn.prototype.clone=sn.prototype.clone,sn.prototype.getAsWebGLTexture=sn.prototype.N,sn.prototype.getAsImageBitmap=sn.prototype.za,sn.prototype.getAsImageData=sn.prototype.Aa,sn.prototype.hasWebGLTexture=sn.prototype.R,sn.prototype.hasImageBitmap=sn.prototype.ka,sn.prototype.hasImageData=sn.prototype.Ca;var z0=250;function Mi(...n){return n.map((([t,e])=>({start:t,end:e})))}var HE=(function(n){return class extends n{Ha(){this.i._registerModelResourcesGraphService()}}})((H0=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:k1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){let t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){let e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Ut(this,i||"input_audio",(r=>{Ut(this,s=s||"audio_header",(a=>{this.i._configureAudio(r,a,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){Li(this,"__graph_config__",(t=>{n(t)})),Ut(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){let r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Ut(this,i,(a=>{this.i._addAudioToInputStream(this.g,t,e,a,s)}))}addGpuBufferToStream(n,t,e){Ut(this,t,(i=>{let[s,r]=C0(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Ut(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Ut(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Ut(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Ut(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Ut(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Ut(this,t,(i=>{Ut(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Ut(this,t,(i=>{P0(this,Object.keys(n),(s=>{P0(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Ut(this,e,(s=>{Ut(this,t,(r=>{let a=this.i._malloc(n.length);this.i.HEAPU8.set(n,a),this.i._addProtoToInputStream(a,n.length,r,s,i),this.i._free(a)}))}))}addEmptyPacketToStream(n,t){Ut(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Ut(this,t,(i=>{let s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Ut(this,t,(i=>{let s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Ut(this,t,(i=>{let s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Ut(this,t,(i=>{let s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Ut(this,t,(i=>{let s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Ut(this,t,(i=>{let s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of n)Ut(this,r,(a=>{this.i._addStringVectorEntry(s,a)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Ut(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Ut(this,t,(e=>{Ut(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Ut(this,e,(i=>{Ut(this,t,(s=>{let r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Ut(this,t,(e=>{let i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Ut(this,t,(e=>{let i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Ut(this,t,(e=>{let i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Ut(this,t,(e=>{let i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Ut(this,t,(e=>{let i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Ut(this,t,(e=>{let i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of n)Ut(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){Li(this,n,t),Ut(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){Li(this,n,t),Ut(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){Li(this,n,t),Ut(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){Li(this,n,t),Ut(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){Li(this,n,t),Ut(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){Li(this,n,t),Ut(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){Li(this,n,t),Ut(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){Rs(this,n,t),Ut(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Li(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Ut(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends H0{get ea(){return this.i}oa(n,t,e){Ut(this,t,(i=>{let[s,r]=C0(this,n,i);this.ea._addBoundTextureAsImageToStream(i,s,r,e)}))}V(n,t){Li(this,n,t),Ut(this,n,(e=>{this.ea._attachImageListener(e)}))}ba(n,t){Rs(this,n,t),Ut(this,n,(e=>{this.ea._attachImageVectorListener(e)}))}})),H0,ii=class extends HE{};async function ee(n,t,e){return(async function(i,s,r,a){return OE(i,s,r,a)})(n,e.canvas??(k1()?void 0:document.createElement("canvas")),t,e)}function X1(n,t,e,i){if(n.U){let r=new p1;if(e?.regionOfInterest){if(!n.na)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Lt(r,1,(s.left+s.right)/2),Lt(r,2,(s.top+s.bottom)/2),Lt(r,4,s.right-s.left),Lt(r,3,s.bottom-s.top)}else Lt(r,1,.5),Lt(r,2,.5),Lt(r,4,1),Lt(r,3,1);if(e?.rotationDegrees){if(e?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Lt(r,5,-Math.PI*e.rotationDegrees/180),e?.rotationDegrees%180!=0){let[a,o]=z1(t);e=Ve(r,3)*o/a,s=Ve(r,4)*a/o,Lt(r,4,e),Lt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.oa(t,n.Z,i??performance.now()),n.finishProcessing()}function si(n,t,e){if(n.baseOptions?.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");X1(n,t,e,n.B+1)}function Bi(n,t,e,i){if(!n.baseOptions?.g())throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");X1(n,t,e,i)}function Ta(n,t,e,i){var s=t.data;let r=t.width,a=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return n=new Ke([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var wn=class extends Df{constructor(n,t,e,i){super(n),this.g=n,this.Z=t,this.U=e,this.na=i,this.P=new Fa}l(n,t=!0){if("runningMode"in n&&il(this.baseOptions,2,!!n.runningMode&&n.runningMode!=="IMAGE"),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};wn.prototype.close=wn.prototype.close;var Kn=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ot(n=this.h=new xu,0,1,t=new De),Lt(this.h,2,.5),Lt(this.h,3,.3)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Lt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Lt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}D(n,t){return this.j={detections:[]},si(this,n,t),this.j}F(n,t,e){return this.j={detections:[]},Bi(this,n,e,t),this.j}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect_in"),ce(n,"detections");let t=new zn;vi(t,bE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect_in"),se(e,"DETECTIONS:detections"),e.o(t),Gn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=u1(r),this.j.detections.push(O1(i));yt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Kn.prototype.detectForVideo=Kn.prototype.F,Kn.prototype.detect=Kn.prototype.D,Kn.prototype.setOptions=Kn.prototype.o,Kn.createFromModelPath=async function(n,t){return ee(Kn,n,{baseOptions:{modelAssetPath:t}})},Kn.createFromModelBuffer=function(n,t){return ee(Kn,n,{baseOptions:{modelAssetBuffer:t}})},Kn.createFromOptions=function(n,t){return ee(Kn,n,t)};var Dp=Mi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Up=Mi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Fp=Mi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),q1=Mi([474,475],[475,476],[476,477],[477,474]),Np=Mi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Op=Mi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Y1=Mi([469,470],[470,471],[471,472],[472,469]),Bp=Mi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Z1=[...Dp,...Up,...Fp,...Np,...Op,...Bp],$1=Mi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function V0(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var ke=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ot(n=this.h=new x1,0,1,t=new De),this.v=new v1,Ot(this.h,0,3,this.v),this.s=new xu,Ot(this.h,0,2,this.s),Oi(this.s,4,1),Lt(this.s,2,.5),Lt(this.v,2,.5),Lt(this.h,4,.5)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numFaces"in n&&Oi(this.s,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Lt(this.s,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Lt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Lt(this.v,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}D(n,t){return V0(this),si(this,n,t),this.j}F(n,t,e){return V0(this),Bi(this,n,e,t),this.j}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect"),ce(n,"face_landmarks");let t=new zn;vi(t,TE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),se(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),Gn(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(let r of i)i=ll(r),this.j.faceLandmarks.push(yu(i));yt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{yt(this,i)})),this.outputFaceBlendshapes&&(ce(n,"blendshapes"),se(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=vu(r),this.j.faceBlendshapes.push(Cp(i.g()??[]));yt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{yt(this,i)}))),this.outputFacialTransformationMatrixes&&(ce(n,"face_geometry"),se(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=oe(EE(r),mE,2))&&this.j.facialTransformationMatrixes.push({rows:ei(i,1)??0??0,columns:ei(i,2)??0??0,data:fr(i,3,ks,dr()).slice()??[]});yt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{yt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};ke.prototype.detectForVideo=ke.prototype.F,ke.prototype.detect=ke.prototype.D,ke.prototype.setOptions=ke.prototype.o,ke.createFromModelPath=function(n,t){return ee(ke,n,{baseOptions:{modelAssetPath:t}})},ke.createFromModelBuffer=function(n,t){return ee(ke,n,{baseOptions:{modelAssetBuffer:t}})},ke.createFromOptions=function(n,t){return ee(ke,n,t)},ke.FACE_LANDMARKS_LIPS=Dp,ke.FACE_LANDMARKS_LEFT_EYE=Up,ke.FACE_LANDMARKS_LEFT_EYEBROW=Fp,ke.FACE_LANDMARKS_LEFT_IRIS=q1,ke.FACE_LANDMARKS_RIGHT_EYE=Np,ke.FACE_LANDMARKS_RIGHT_EYEBROW=Op,ke.FACE_LANDMARKS_RIGHT_IRIS=Y1,ke.FACE_LANDMARKS_FACE_OVAL=Bp,ke.FACE_LANDMARKS_CONTOURS=Z1,ke.FACE_LANDMARKS_TESSELATION=$1;var Di=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!0),Ot(n=this.j=new M1,0,1,t=new De)}get baseOptions(){return oe(this.j,De,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){return super.l(n)}Ka(n,t,e){let i=typeof t!="function"?t:{};if(this.h=typeof t=="function"?t:e,si(this,n,i??{}),!this.h)return this.s}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect"),ce(n,"stylized_image");let t=new zn;vi(t,wE,this.j);let e=new vn;Vn(e,"mediapipe.tasks.vision.face_stylizer.FaceStylizerGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),se(e,"STYLIZED_IMAGE:stylized_image"),e.o(t),Gn(n,e),this.g.V("stylized_image",((i,s)=>{var r=!this.h,a=i.data,o=i.width;let l=o*(i=i.height);if(a instanceof Uint8Array)if(a.length===3*l){let c=new Uint8ClampedArray(4*l);for(let h=0;h<l;++h)c[4*h]=a[3*h],c[4*h+1]=a[3*h+1],c[4*h+2]=a[3*h+2],c[4*h+3]=255;a=new ImageData(c,o,i)}else{if(a.length!==4*l)throw Error("Unsupported channel count: "+a.length/l);a=new ImageData(new Uint8ClampedArray(a.buffer,a.byteOffset,a.length),o,i)}else if(!(a instanceof WebGLTexture))throw Error(`Unsupported format: ${a.constructor.name}`);o=new sn([a],!1,!1,this.g.i.canvas,this.P,o,i),this.s=r=r?o.clone():o,this.h&&this.h(r),yt(this,s)})),this.g.attachEmptyPacketListener("stylized_image",(i=>{this.s=null,this.h&&this.h(null),yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Di.prototype.stylize=Di.prototype.Ka,Di.prototype.setOptions=Di.prototype.o,Di.createFromModelPath=function(n,t){return ee(Di,n,{baseOptions:{modelAssetPath:t}})},Di.createFromModelBuffer=function(n,t){return ee(Di,n,{baseOptions:{modelAssetBuffer:t}})},Di.createFromOptions=function(n,t){return ee(Di,n,t)};var kp=Mi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function G0(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function W0(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function X0(n,t=!0){let e=[];for(let s of n){var i=vu(s);n=[];for(let r of i.g())i=t&&ei(r,1)!=null?ei(r,1)??0:-1,n.push({score:Ve(r,2)??0,index:i,categoryName:ni(r,3)??""??"",displayName:ni(r,4)??""??""});e.push(n)}return e}var Nn=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.j=new E1,0,1,t=new De),this.s=new Tp,Ot(this.j,0,2,this.s),this.C=new Ep,Ot(this.s,0,3,this.C),this.v=new b1,Ot(this.s,0,2,this.v),this.h=new AE,Ot(this.j,0,3,this.h),Lt(this.v,2,.5),Lt(this.s,4,.5),Lt(this.C,2,.5)}get baseOptions(){return oe(this.j,De,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){if(Oi(this.v,3,n.numHands??1),"minHandDetectionConfidence"in n&&Lt(this.v,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Lt(this.s,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Lt(this.C,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new la,e=t,i=Lf(n.cannedGesturesClassifierOptions,oe(this.h,la,3)?.h());Ot(e,0,2,i),Ot(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&oe(this.h,la,3)?.g();return n.customGesturesClassifierOptions?(Ot(e=t=new la,0,2,i=Lf(n.customGesturesClassifierOptions,oe(this.h,la,4)?.h())),Ot(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&oe(this.h,la,4)?.g(),this.l(n)}Fa(n,t){return G0(this),si(this,n,t),W0(this)}Ga(n,t,e){return G0(this),Bi(this,n,e,t),W0(this)}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect"),ce(n,"hand_gestures"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");let t=new zn;vi(t,RE,this.j);let e=new vn;Vn(e,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),se(e,"HAND_GESTURES:hand_gestures"),se(e,"LANDMARKS:hand_landmarks"),se(e,"WORLD_LANDMARKS:world_hand_landmarks"),se(e,"HANDEDNESS:handedness"),e.o(t),Gn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i){i=ll(r);let a=[];for(let o of cs(i,f1,1))a.push({x:Ve(o,1)??0,y:Ve(o,2)??0,z:Ve(o,3)??0,visibility:Ve(o,4)??0});this.landmarks.push(a)}yt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{yt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i){i=pa(r);let a=[];for(let o of cs(i,d1,1))a.push({x:Ve(o,1)??0,y:Ve(o,2)??0,z:Ve(o,3)??0,visibility:Ve(o,4)??0});this.worldLandmarks.push(a)}yt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{yt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...X0(i,!1)),yt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{yt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...X0(i)),yt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function q0(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}Nn.prototype.recognizeForVideo=Nn.prototype.Ga,Nn.prototype.recognize=Nn.prototype.Fa,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=function(n,t){return ee(Nn,n,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(n,t){return ee(Nn,n,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(n,t){return ee(Nn,n,t)},Nn.HAND_CONNECTIONS=kp;var dn=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.h=new Tp,0,1,t=new De),this.s=new Ep,Ot(this.h,0,3,this.s),this.j=new b1,Ot(this.h,0,2,this.j),Oi(this.j,3,1),Lt(this.j,2,.5),Lt(this.s,2,.5),Lt(this.h,4,.5)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numHands"in n&&Oi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Lt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Lt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Lt(this.s,2,n.minHandPresenceConfidence??.5),this.l(n)}D(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],si(this,n,t),q0(this)}F(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Bi(this,n,e,t),q0(this)}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect"),ce(n,"hand_landmarks"),ce(n,"world_hand_landmarks"),ce(n,"handedness");let t=new zn;vi(t,CE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),se(e,"LANDMARKS:hand_landmarks"),se(e,"WORLD_LANDMARKS:world_hand_landmarks"),se(e,"HANDEDNESS:handedness"),e.o(t),Gn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(let r of i)i=ll(r),this.landmarks.push(yu(i));yt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{yt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(let r of i)i=pa(r),this.worldLandmarks.push(jo(i));yt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{yt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,a=r.push;let o=[];for(let l of i){i=vu(l);let c=[];for(let h of i.g())c.push({score:Ve(h,2)??0,index:ei(h,1)??0??-1,categoryName:ni(h,3)??""??"",displayName:ni(h,4)??""??""});o.push(c)}a.call(r,...o),yt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};dn.prototype.detectForVideo=dn.prototype.F,dn.prototype.detect=dn.prototype.D,dn.prototype.setOptions=dn.prototype.o,dn.createFromModelPath=function(n,t){return ee(dn,n,{baseOptions:{modelAssetPath:t}})},dn.createFromModelBuffer=function(n,t){return ee(dn,n,{baseOptions:{modelAssetBuffer:t}})},dn.createFromOptions=function(n,t){return ee(dn,n,t)},dn.HAND_CONNECTIONS=kp;var J1=Mi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Y0(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Z0(n){try{if(!n.C)return n.h;n.C(n.h)}finally{Su(n)}}function Oh(n,t){n=ll(n),t.push(yu(n))}var Ie=class extends wn{constructor(n,t){super(new ii(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ot(n=this.j=new C1,0,1,t=new De),this.K=new Ep,Ot(this.j,0,2,this.K),this.Y=new PE,Ot(this.j,0,3,this.Y),this.s=new xu,Ot(this.j,0,4,this.s),this.H=new v1,Ot(this.j,0,5,this.H),this.v=new A1,Ot(this.j,0,6,this.v),this.L=new R1,Ot(this.j,0,7,this.L),Lt(this.s,2,.5),Lt(this.s,3,.3),Lt(this.H,2,.5),Lt(this.v,2,.5),Lt(this.v,3,.3),Lt(this.L,2,.5),Lt(this.K,2,.5)}get baseOptions(){return oe(this.j,De,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Lt(this.s,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Lt(this.s,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Lt(this.H,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Lt(this.v,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Lt(this.v,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Lt(this.L,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Lt(this.K,2,n.minHandLandmarksConfidence??.5),this.l(n)}D(n,t,e){let i=typeof t!="function"?t:{};return this.C=typeof t=="function"?t:e,Y0(this),si(this,n,i),Z0(this)}F(n,t,e,i){let s=typeof e!="function"?e:{};return this.C=typeof e=="function"?e:i,Y0(this),Bi(this,n,s,t),Z0(this)}m(){var n=new An;Re(n,"input_frames_image"),ce(n,"pose_landmarks"),ce(n,"pose_world_landmarks"),ce(n,"face_landmarks"),ce(n,"left_hand_landmarks"),ce(n,"left_hand_world_landmarks"),ce(n,"right_hand_landmarks"),ce(n,"right_hand_world_landmarks");let t=new zn,e=new f0;Tf(e,1,Ca("type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),""),(function(s,r){if(r!=null)if(Array.isArray(r))Ee(s,2,ru(r,Qf,void 0,void 0,!1));else{if(!(typeof r=="string"||r instanceof os||mr(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Tf(s,2,Xf(r,!1),gr())}})(e,this.j.g());let i=new vn;Vn(i,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),Xh(i,8,f0,e),Te(i,"IMAGE:input_frames_image"),se(i,"POSE_LANDMARKS:pose_landmarks"),se(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),se(i,"FACE_LANDMARKS:face_landmarks"),se(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),se(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),se(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),se(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Gn(n,i),Mu(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Oh(s,this.h.poseLandmarks),yt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{yt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var a=this.h.poseWorldLandmarks;s=pa(s),a.push(jo(s)),yt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{yt(this,s)})),this.outputPoseSegmentationMasks&&(se(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Sa(this,"pose_segmentation_mask"),this.g.V("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Ta(this,s,!0,!this.C)],yt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],yt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Oh(s,this.h.faceLandmarks),yt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{yt(this,s)})),this.outputFaceBlendshapes&&(ce(n,"extra_blendshapes"),se(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var a=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=vu(s),a.push(Cp(s.g()??[]))),yt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{yt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Oh(s,this.h.leftHandLandmarks),yt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{yt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var a=this.h.leftHandWorldLandmarks;s=pa(s),a.push(jo(s)),yt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{yt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Oh(s,this.h.rightHandLandmarks),yt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{yt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var a=this.h.rightHandWorldLandmarks;s=pa(s),a.push(jo(s)),yt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{yt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ie.prototype.detectForVideo=Ie.prototype.F,Ie.prototype.detect=Ie.prototype.D,Ie.prototype.setOptions=Ie.prototype.o,Ie.createFromModelPath=function(n,t){return ee(Ie,n,{baseOptions:{modelAssetPath:t}})},Ie.createFromModelBuffer=function(n,t){return ee(Ie,n,{baseOptions:{modelAssetBuffer:t}})},Ie.createFromOptions=function(n,t){return ee(Ie,n,t)},Ie.HAND_CONNECTIONS=kp,Ie.POSE_CONNECTIONS=J1,Ie.FACE_LANDMARKS_LIPS=Dp,Ie.FACE_LANDMARKS_LEFT_EYE=Up,Ie.FACE_LANDMARKS_LEFT_EYEBROW=Fp,Ie.FACE_LANDMARKS_LEFT_IRIS=q1,Ie.FACE_LANDMARKS_RIGHT_EYE=Np,Ie.FACE_LANDMARKS_RIGHT_EYEBROW=Op,Ie.FACE_LANDMARKS_RIGHT_IRIS=Y1,Ie.FACE_LANDMARKS_FACE_OVAL=Bp,Ie.FACE_LANDMARKS_CONTOURS=Z1,Ie.FACE_LANDMARKS_TESSELATION=$1;var jn=class extends wn{constructor(n,t){super(new ii(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ot(n=this.h=new P1,0,1,t=new De)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return Ot(this.h,0,2,Lf(n,oe(this.h,Mp,2))),this.l(n)}qa(n,t){return this.j={classifications:[]},si(this,n,t),this.j}ra(n,t,e){return this.j={classifications:[]},Bi(this,n,e,t),this.j}m(){var n=new An;Re(n,"input_image"),Re(n,"norm_rect"),ce(n,"classifications");let t=new zn;vi(t,IE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Te(e,"IMAGE:input_image"),Te(e,"NORM_RECT:norm_rect"),se(e,"CLASSIFICATIONS:classifications"),e.o(t),Gn(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=(function(r){let a={classifications:cs(r,_E,1).map((o=>Cp(oe(o,c1,4)?.g()??[],ei(o,2)??0,ni(o,3)??"")))};return Sf(ya(r,2))!=null&&(a.timestampMs=Sf(ya(r,2))??0),a})(vE(i)),yt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};jn.prototype.classifyForVideo=jn.prototype.ra,jn.prototype.classify=jn.prototype.qa,jn.prototype.setOptions=jn.prototype.o,jn.createFromModelPath=function(n,t){return ee(jn,n,{baseOptions:{modelAssetPath:t}})},jn.createFromModelBuffer=function(n,t){return ee(jn,n,{baseOptions:{modelAssetBuffer:t}})},jn.createFromOptions=function(n,t){return ee(jn,n,t)};var On=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!0),this.h=new I1,this.embeddings={embeddings:[]},Ot(n=this.h,0,1,t=new De)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){var t=this.h,e=oe(this.h,S0,2);return e=e?e.clone():new S0,n.l2Normalize!==void 0?il(e,1,n.l2Normalize):"l2Normalize"in n&&Ee(e,1),n.quantize!==void 0?il(e,2,n.quantize):"quantize"in n&&Ee(e,2),Ot(t,0,2,e),this.l(n)}xa(n,t){return si(this,n,t),this.embeddings}ya(n,t,e){return Bi(this,n,e,t),this.embeddings}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect"),ce(n,"embeddings_out");let t=new zn;vi(t,LE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),se(e,"EMBEDDINGS:embeddings_out"),e.o(t),Gn(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=ME(i),this.embeddings=(function(r){return{embeddings:cs(r,yE,1).map((a=>{let o={headIndex:ei(a,3)??0??-1,headName:ni(a,4)??""??""};if(C_(a,M0,hf(a,1))!==void 0)a=fr(a=oe(a,M0,hf(a,1)),1,ks,dr()),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=oe(a,xE,hf(a,2))?.ma()?.h()??l}return o})),timestampMs:Sf(ya(r,2))??0}})(i),yt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};On.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=A0(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=A0(w0(n.quantizedEmbedding),w0(t.quantizedEmbedding))}return n},On.prototype.embedForVideo=On.prototype.ya,On.prototype.embed=On.prototype.xa,On.prototype.setOptions=On.prototype.o,On.createFromModelPath=function(n,t){return ee(On,n,{baseOptions:{modelAssetPath:t}})},On.createFromModelBuffer=function(n,t){return ee(On,n,{baseOptions:{modelAssetBuffer:t}})},On.createFromOptions=function(n,t){return ee(On,n,t)};var Of=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};function $0(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function J0(n){try{let t=new Of(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Su(n)}}Of.prototype.close=Of.prototype.close;var En=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!1),this.s=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Rp,this.v=new L1,Ot(this.h,0,3,this.v),Ot(n=this.h,0,1,t=new De)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?Ee(this.h,2,Ca(n.displayNamesLocale)):"displayNamesLocale"in n&&Ee(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}J(){(function(n){let t=cs(n.ca(),vn,1).filter((e=>(ni(e,1)??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.s=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(oe(t[0],zn,7)?.l()?.g()??new Map).forEach(((e,i)=>{n.s[Number(i)]=ni(e,1)??""}))})(this)}segment(n,t,e){let i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,$0(this),si(this,n,i),J0(this)}Ia(n,t,e,i){let s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,$0(this),Bi(this,n,s,t),J0(this)}Ba(){return this.s}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect");let t=new zn;vi(t,U1,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),e.o(t),Gn(n,e),Mu(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),se(e,"CONFIDENCE_MASKS:confidence_masks"),Sa(this,"confidence_masks"),this.g.ba("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ta(this,r,!0,!this.j))),yt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],yt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),se(e,"CATEGORY_MASK:category_mask"),Sa(this,"category_mask"),this.g.V("category_mask",((i,s)=>{this.categoryMask=Ta(this,i,!1,!this.j),yt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,yt(this,i)}))),ce(n,"quality_scores"),se(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,yt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};En.prototype.getLabels=En.prototype.Ba,En.prototype.segmentForVideo=En.prototype.Ia,En.prototype.segment=En.prototype.segment,En.prototype.setOptions=En.prototype.o,En.createFromModelPath=function(n,t){return ee(En,n,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(n,t){return ee(En,n,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(n,t){return ee(En,n,t)};var Bf=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){this.confidenceMasks?.forEach((n=>{n.close()})),this.categoryMask?.close()}};Bf.prototype.close=Bf.prototype.close;var VE=class extends wt{constructor(n){super(n)}},ha=[0,He,-2],$h=[0,ss,-3,Le,ss,-1],K0=[0,$h],j0=[0,$h,He,-1],_f=class extends wt{constructor(n){super(n)}},Q0=[0,ss,-1,Le],GE=class extends wt{constructor(n){super(n)}},t_=class extends wt{constructor(n){super(n)}},kf=[1,2,3,4,5,6,7,8,9,10,14,15],K1=class extends wt{constructor(n){super(n)}};K1.prototype.g=_u([0,je,[0,kf,de,$h,de,[0,$h,ha],de,K0,de,[0,K0,ha],de,Q0,de,[0,ss,-3,Le,kn],de,[0,ss,-3,Le],de,[0,fe,ss,-2,Le,He,Le,-1,2,ss,ha],de,j0,de,[0,j0,ha],ss,ha,fe,de,[0,ss,-3,Le,ha,-1],de,[0,je,Q0]],fe,[0,fe,He,-1,Le]]);var Ui=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Rp,this.s=new L1,Ot(this.h,0,3,this.s),Ot(n=this.h,0,1,t=new De)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){let s=typeof e!="function"?e:{};this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.B+1,i=new K1;let r=new t_;var a=new VE;if(Oi(a,1,255),Ot(r,0,12,a),t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var o=new _f;il(o,3,!0),Lt(o,1,t.keypoint.x),Lt(o,2,t.keypoint.y),Jo(r,5,kf,o)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");for(o of(a=new GE,t.scribble))il(t=new _f,3,!0),Lt(t,1,o.x),Lt(t,2,o.y),Xh(a,1,_f,t);Jo(r,15,kf,a)}Xh(i,1,t_,r),this.g.addProtoToStream(i.g(),"drishti.RenderData","roi_in",e),si(this,n,s);t:{try{let c=new Bf(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var l=c;break t}this.j(c)}finally{Su(this)}l=void 0}return l}m(){var n=new An;Re(n,"image_in"),Re(n,"roi_in"),Re(n,"norm_rect_in");let t=new zn;vi(t,U1,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraph"),Te(e,"IMAGE:image_in"),Te(e,"ROI:roi_in"),Te(e,"NORM_RECT:norm_rect_in"),e.o(t),Gn(n,e),Mu(this,n),this.outputConfidenceMasks&&(ce(n,"confidence_masks"),se(e,"CONFIDENCE_MASKS:confidence_masks"),Sa(this,"confidence_masks"),this.g.ba("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Ta(this,r,!0,!this.j))),yt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],yt(this,i)}))),this.outputCategoryMask&&(ce(n,"category_mask"),se(e,"CATEGORY_MASK:category_mask"),Sa(this,"category_mask"),this.g.V("category_mask",((i,s)=>{this.categoryMask=Ta(this,i,!1,!this.j),yt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,yt(this,i)}))),ce(n,"quality_scores"),se(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,yt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Ui.prototype.segment=Ui.prototype.segment,Ui.prototype.setOptions=Ui.prototype.o,Ui.createFromModelPath=function(n,t){return ee(Ui,n,{baseOptions:{modelAssetPath:t}})},Ui.createFromModelBuffer=function(n,t){return ee(Ui,n,{baseOptions:{modelAssetBuffer:t}})},Ui.createFromOptions=function(n,t){return ee(Ui,n,t)};var Qn=class extends wn{constructor(n,t){super(new ii(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ot(n=this.h=new F1,0,1,t=new De)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?Ee(this.h,2,Ca(n.displayNamesLocale)):"displayNamesLocale"in n&&Ee(this.h,2),n.maxResults!==void 0?Oi(this.h,3,n.maxResults):"maxResults"in n&&Ee(this.h,3),n.scoreThreshold!==void 0?Lt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&Ee(this.h,4),n.categoryAllowlist!==void 0?qh(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&Ee(this.h,5),n.categoryDenylist!==void 0?qh(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&Ee(this.h,6),this.l(n)}D(n,t){return this.j={detections:[]},si(this,n,t),this.j}F(n,t,e){return this.j={detections:[]},Bi(this,n,e,t),this.j}m(){var n=new An;Re(n,"input_frame_gpu"),Re(n,"norm_rect"),ce(n,"detections");let t=new zn;vi(t,UE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.ObjectDetectorGraph"),Te(e,"IMAGE:input_frame_gpu"),Te(e,"NORM_RECT:norm_rect"),se(e,"DETECTIONS:detections"),e.o(t),Gn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(let r of i)i=u1(r),this.j.detections.push(O1(i));yt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{yt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Qn.prototype.detectForVideo=Qn.prototype.F,Qn.prototype.detect=Qn.prototype.D,Qn.prototype.setOptions=Qn.prototype.o,Qn.createFromModelPath=async function(n,t){return ee(Qn,n,{baseOptions:{modelAssetPath:t}})},Qn.createFromModelBuffer=function(n,t){return ee(Qn,n,{baseOptions:{modelAssetBuffer:t}})},Qn.createFromOptions=function(n,t){return ee(Qn,n,t)};var zf=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){this.segmentationMasks?.forEach((n=>{n.close()}))}};function e_(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function n_(n){try{let t=new zf(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.s)return t;n.s(t)}finally{Su(n)}}zf.prototype.close=zf.prototype.close;var Bn=class extends wn{constructor(n,t){super(new ii(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ot(n=this.h=new N1,0,1,t=new De),this.v=new R1,Ot(this.h,0,3,this.v),this.j=new A1,Ot(this.h,0,2,this.j),Oi(this.j,4,1),Lt(this.j,2,.5),Lt(this.v,2,.5),Lt(this.h,4,.5)}get baseOptions(){return oe(this.h,De,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numPoses"in n&&Oi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Lt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Lt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Lt(this.v,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}D(n,t,e){let i=typeof t!="function"?t:{};return this.s=typeof t=="function"?t:e,e_(this),si(this,n,i),n_(this)}F(n,t,e,i){let s=typeof e!="function"?e:{};return this.s=typeof e=="function"?e:i,e_(this),Bi(this,n,s,t),n_(this)}m(){var n=new An;Re(n,"image_in"),Re(n,"norm_rect"),ce(n,"normalized_landmarks"),ce(n,"world_landmarks"),ce(n,"segmentation_masks");let t=new zn;vi(t,FE,this.h);let e=new vn;Vn(e,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Te(e,"IMAGE:image_in"),Te(e,"NORM_RECT:norm_rect"),se(e,"NORM_LANDMARKS:normalized_landmarks"),se(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),Gn(n,e),Mu(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(let r of i)i=ll(r),this.landmarks.push(yu(i));yt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],yt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(let r of i)i=pa(r),this.worldLandmarks.push(jo(i));yt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],yt(this,i)})),this.outputSegmentationMasks&&(se(e,"SEGMENTATION_MASK:segmentation_masks"),Sa(this,"segmentation_masks"),this.g.ba("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Ta(this,r,!0,!this.s))),yt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],yt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Bn.prototype.detectForVideo=Bn.prototype.F,Bn.prototype.detect=Bn.prototype.D,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=function(n,t){return ee(Bn,n,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(n,t){return ee(Bn,n,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(n,t){return ee(Bn,n,t)},Bn.POSE_CONNECTIONS=J1;var Na=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y);function j1(n,t=4/3,e=null){if(!n||n.length!==21||n.some(bt=>!Number.isFinite(bt.x)||!Number.isFinite(bt.y)))return null;let i=Math.max(Na(n[5],n[17]),.035),s=(bt,$t)=>({x:(bt.x-$t.x)*t,y:bt.y-$t.y,z:((bt.z||0)-($t.z||0))*t}),r=bt=>Math.hypot(bt.x,bt.y,bt.z),a=[8,12,16,20].map(bt=>r(s(n[bt],n[0]))>r(s(n[bt-2],n[0]))*1.17),o=[8,12,16,20].map((bt,$t)=>{let ae=s(n[bt-2],n[bt-3]),Kt=s(n[bt],n[bt-2]),Y=(ae.x*Kt.x+ae.y*Kt.y+ae.z*Kt.z)/Math.max(1e-4,r(ae)*r(Kt));return!a[$t]&&(Y<.45||r(s(n[bt],n[0]))<r(s(n[bt-2],n[0]))*.94)}),l=a.filter(Boolean).length,c=Na(n[4],n[8])/i,h=s(n[6],n[5]),u=s(n[8],n[6]),p=(h.x*u.x+h.y*u.y+h.z*u.z)/Math.max(1e-4,r(h)*r(u))>.55,g=s(n[8],n[5]),_=p&&-g.z>i*t*.25&&-g.z/Math.max(.001,r(g))>.45,m=s(n[3],n[2]),f=s(n[4],n[3]),T=r(s(n[5],n[17])),S=r(s(n[4],n[2]))>r(m)*1.35&&(m.x*f.x+m.y*f.y+m.z*f.z)/Math.max(1e-4,r(m)*r(f))>.25&&r(s(n[4],n[17]))>T*1.1&&r(s(n[4],n[5]))>T*.45,x=o[1]&&o[2]&&o[3]&&!S,C=s(n[4],n[2]),A=S&&o.every(Boolean)&&-C.y>T*.3&&-C.y/Math.max(.001,r(C))>.6,I=S&&a[3]&&!a[0]&&!a[1]&&!a[2],U=l===0&&!_&&!S,b=s(n[5],n[0]),M=s(n[17],n[0]),P={x:b.y*M.z-b.z*M.y,y:b.z*M.x-b.x*M.z,z:b.x*M.y-b.y*M.x},k=P.z/Math.max(1e-4,r(P)),V=typeof e=="string"?e:e?.categoryName,q=typeof e=="string"?1:e?.score||0,X=V==="Right"?-k:V==="Left"?k:null,W=Math.abs(k)>.55&&(X===null||X>.55),et=a[0]&&l===1&&c>.5,H=(n[8].x-n[5].x)*t,ht=n[5].y-n[8].y,mt=et&&p&&ht>i*.5&&ht/Math.max(.001,Math.hypot(H,ht))>.78,xt=mt&&x;return{pinchRatio:c,indexOnly:et,indexUpright:mt,lightingUpright:xt,thumbsUp:A,otherFingersFolded:x,indexForward:_&&!a[1]&&!a[2]&&!a[3]&&c>.5,indexPointing:et||_&&!a[1]&&!a[2]&&!a[3]&&c>.5,thumbExtended:S,fistClosed:U,fingersSpread:l===4&&S,palmFacing:W,palmOpen:l>=3&&c>.65,palmOrientation:X,handedness:V,handConfidence:q,spread:l===4&&Na(n[4],n[5])/i>.45&&W,indexTip:{x:1-n[8].x,y:n[8].y},palmWidth:i,palmScale:(Math.hypot((n[5].x-n[17].x)*t,n[5].y-n[17].y)+Math.hypot((n[0].x-n[9].x)*t,n[0].y-n[9].y))/2,aspect:t,tilt:Math.atan2(n[5].y-n[17].y,(n[17].x-n[5].x)*t),pose:A?"thumbsUp":I?"six":xt||_&&x?"point":U?"fist":c<.36?"pinch":_&&!a[1]&&!a[2]&&!a[3]?"point":l===0?"fist":a[0]&&a[1]&&!a[2]&&!a[3]?"peace":l>=3?"open":"point",pointer:{x:1-(n[4].x+n[8].x)/2,y:(n[4].y+n[8].y)/2},palm:{x:1-(n[0].x+n[9].x)/2,y:(n[0].y+n[9].y)/2}}}var WE=(n,t,e)=>Math.max(t,Math.min(e,n)),XE=n=>Math.atan2(Math.sin(n),Math.cos(n)),Tu=class{constructor(){this.mode="tree",this.lastLighting=-1/0,this.lastSnow=-1/0,this.lastDiscrete=-1/0,this.lightingLatched=!1,this.immersiveLatched=!1,this.lightingActive=!1,this.reset()}reset(){this.shake=[],this.pointHold=null,this.thumbHold=null,this.lightingReleaseSince=null,this.immersiveReleaseSince=null,this.lastSample=null,this.burst=null,this.closePinch=null,this.previousHand=null}setLightingActive(t){this.lightingActive=t,t&&(this.pointHold=null)}setMode(t){t!==this.mode&&(this.mode=t,this.reset())}setGiftOpen(t,e=null,i=0){this.reset(),this.giftOpen=t,t&&e?.pinchRatio<.36&&(this.closePinch={width:e.palmWidth,t:i})}update(t,e){if(!t)return this.lightingReleaseSince=null,this.immersiveReleaseSince=null,(this.lastSample===null||e-this.lastSample>180)&&this.reset(),{action:null,candidate:null,progress:0};if(this.lastSample!==null&&(e-this.lastSample>180||e<=this.lastSample)){let o=e-this.lastSample,l=this.previousHand,c=o>0&&o<=500&&l&&Na(t.palm,l.palm)<=.23&&(!t.handedness||!l.handedness||t.handedness===l.handedness),h=c&&t.lightingUpright&&l.lightingUpright?this.pointHold:null,u=c&&!t.lightingUpright&&!l.lightingUpright?this.lightingReleaseSince:null,d=c&&t.thumbsUp&&l.thumbsUp?this.thumbHold:null,p=c&&!t.thumbsUp&&!l.thumbsUp?this.immersiveReleaseSince:null;this.reset(),this.pointHold=h,this.lightingReleaseSince=u,this.thumbHold=d,this.immersiveReleaseSince=p}this.previousHand&&(Na(t.palm,this.previousHand.palm)>.23||t.handedness&&this.previousHand.handedness&&t.handedness!==this.previousHand.handedness)&&this.reset(),this.lastSample=e,this.previousHand=t,this.lightingActive&&t.lightingUpright&&(this.lightingLatched=!0),this.lightingLatched&&!this.lightingActive&&!t.lightingUpright?(this.lightingReleaseSince??=e,e-this.lightingReleaseSince>=200&&(this.lightingLatched=!1)):this.lightingReleaseSince=null,this.immersiveLatched&&!t.thumbsUp?(this.immersiveReleaseSince??=e,e-this.immersiveReleaseSince>=200&&(this.immersiveLatched=!1)):this.immersiveReleaseSince=null;let i={action:null,candidate:null,progress:0};if(this.giftOpen){t.pinchRatio<.36&&(this.closePinch={width:t.palmWidth,t:e});let o=this.closePinch;return o&&e-o.t>1300&&(this.closePinch=null),o&&t.pinchRatio>.75&&t.palmFacing&&t.palmWidth>o.width*1.15&&e-o.t>=65&&e-o.t<1300&&(this.closePinch=null,i.action="closeGift"),i.candidate="closeGift",i}if(e-this.lastDiscrete<1e3)return i;let s=this.updateThumbHold(t,e);if(s>=1)return this.immersiveLatched=!0,this.fire("immersive",e,i);if(s>0)return{...i,candidate:"immersive",progress:s};let r=this.updatePointHold(t,e);if(r>=1)return this.lastLighting=e,this.lightingLatched=!0,this.fire("lighting",e,i);if(r>0)return{...i,candidate:"lighting",progress:r};let a=this.updateBurst(t,e);if(a==="nebula")return this.fire("nebula",e,i);if(a==="opening")return{...i,candidate:"nebula",progress:.6};if(t.pose==="open"&&t.palm.y<.4&&e-this.lastSnow>6500){this.shake.push({x:t.palm.x*(t.aspect||4/3),y:t.palm.y,tilt:t.tilt||0,t:e}),this.shake=this.shake.filter(c=>e-c.t<=1600),i.candidate="snow";let o=WE((t.palmWidth||.2)*.22,.028,.075),l=Math.max(this.reversals("x",o),this.reversals("y",o),this.reversals("tilt",.25));if(i.progress=Math.min(l/3,1),l>=3&&e-this.shake[0].t>=480)return this.lastSnow=e,this.fire("snow",e,i)}else this.shake=[];return i}fire(t,e,i){return this.lastDiscrete=e,this.reset(),{...i,action:t}}updatePointHold(t,e){return!t.lightingUpright||!t.otherFingersFolded||this.lightingLatched||this.lightingActive?(this.pointHold=null,0):(this.pointHold??={since:e,samples:0},this.pointHold.samples++,Math.min(1,this.pointHold.samples/3,Math.max(.05,(e-this.pointHold.since)/450)))}updateThumbHold(t,e){return!t.thumbsUp||this.immersiveLatched?(this.thumbHold=null,0):(this.thumbHold??={since:e,samples:0},this.thumbHold.samples++,Math.min(1,this.thumbHold.samples/3,Math.max(.05,(e-this.thumbHold.since)/450)))}updateBurst(t,e){let i=t.palmScale||t.palmWidth;if(t.pose==="fist"){this.burst??={since:e,width:i,origin:t.palm};let l=this.burst;return l.ready=e-l.since>=100,l.lastFist=e,l.width=l.width*.8+i*.2,l.origin=t.palm,l.openSince=null,null}let s=this.burst;if(!s)return null;let r=e-s.lastFist;if(!s.ready||r>850||Na(t.palm,s.origin)>.2)return this.burst=null,null;let a=Number.isFinite(t.palmOrientation)?t.palmOrientation>.3:t.palmFacing;if((t.fingersSpread??t.spread)&&a){if(s.openSince??=e,s.openSince-s.lastFist>550)return this.burst=null,null;if(e-s.openSince>=65&&i/s.width>1.12&&i-s.width>.016)return"nebula"}else if(s.openSince=null,r>550)return this.burst=null,null;return"opening"}reversals(t,e){if(this.shake.length<7)return 0;let i=this.shake[0][t],s=0,r=0;for(let a of this.shake.slice(1)){let o=t==="tilt"?XE(a[t]-i):a[t]-i;s?o*s>0?i=a[t]:o*s<-e&&(r++,s*=-1,i=a[t]):Math.abs(o)>=e&&(s=Math.sign(o),i=a[t])}return r}},wu=class{constructor(){this.lastMusic=-1/0,this.reset()}reset(){this.candidate="",this.since=0,this.latched="",this.releasedAt=null,this.lastSample=null,this.lastHand=null}update(t,e,i="tree"){if(!t)return this.candidate="",this.releasedAt=null,this.lastSample=null,null;let s=t.pose;s==="six"&&(this.lastSample===null||e-this.lastSample>180||e<=this.lastSample||this.lastHand?.handedness&&t.handedness&&this.lastHand.handedness!==t.handedness)&&(this.candidate=""),this.lastSample=e,this.lastHand=t,this.latched&&((this.latched==="pinch"?t.pinchRatio>.55:s!==this.latched)?(this.releasedAt??=e,e-this.releasedAt>=140&&(this.latched="",this.releasedAt=null)):this.releasedAt=null),s!==this.candidate&&(this.candidate=s,this.since=e);let r=s==="pinch"?160:450;return["pinch","fist","peace","six"].includes(s)&&e-this.since>=r&&!this.latched?(this.latched=s,s==="peace"?e-this.lastMusic<1200?null:(this.lastMusic=e,"nextMusic"):s==="six"?i==="nebula"?"gifts":null:s):null}};function Hs(n,{signal:t,ms:e,name:i="TimeoutError",late:s}={}){return new Promise((r,a)=>{let o=!1,l,c=(u,d)=>{o||(o=!0,clearTimeout(l),t?.removeEventListener("abort",h),u(d))},h=()=>c(a,t.reason||new DOMException("Cancelled","AbortError"));e&&(l=setTimeout(()=>c(a,new DOMException("Operation timed out",i)),e)),t?.addEventListener("abort",h,{once:!0}),t?.aborted&&h(),Promise.resolve(n).then(u=>{if(o)try{s?.(u)}catch{}else c(r,u)},u=>c(a,u))})}var qE=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e},Q1=[["loader","vision_wasm_nosimd_internal.js","text/javascript"],["wasm","vision_wasm_nosimd_internal.wasm","application/wasm"],["model","hand_landmarker.task","application/octet-stream"]];async function YE(n,{signal:t,onProgress:e=()=>{},stallMs:i=2e4,totalMs:s=12e4}={}){if(!n.baseUrl)return Object.fromEntries(Q1.map(([d])=>[d,qE(n[d])]));let r=new URL(n.baseUrl,location.href),a=`noel-model:${r.href}:mediapipe-0.10.22-rc.20250304-v1`,o=new AbortController,l=()=>o.abort(t.reason);t?.addEventListener("abort",l,{once:!0}),t?.aborted&&l();let c=setTimeout(()=>o.abort(new DOMException("Download timed out","ModelDownloadTimeout")),s),h;try{h=await Hs(globalThis.caches?.open(a),{signal:o.signal})}catch{}let u=0;e("\u6B63\u5728\u51C6\u5907\u624B\u52BF\u8D44\u6E90\uFF0C\u9996\u6B21\u7EA6 17 MB\u2026");try{return Object.fromEntries(await Promise.all(Q1.map(async([d,p,g])=>{let _=new URL(p,r).href,m;try{m=await Hs(h?.match(_),{signal:o.signal})}catch{}if(m)return[d,new Uint8Array(await Hs(m.arrayBuffer(),{signal:o.signal}))];let f,T,S=()=>{clearTimeout(f),f=setTimeout(()=>o.abort(new DOMException("Download stalled","ModelDownloadTimeout")),i)},x=async()=>{let C=await fetch(_,{signal:o.signal});if(!C.ok)throw new Error(`Model asset ${p}: HTTP ${C.status}`);let A=[],I=0;if(C.body)for(T=C.body.getReader();;){let{done:M,value:P}=await T.read();if(M)break;A.push(P),I+=P.length,u+=P.length,S(),e(`\u6B63\u5728\u4E0B\u8F7D\u624B\u52BF\u8D44\u6E90 \xB7 ${(u/1048576).toFixed(1)} MB\uFF08\u9996\u6B21\u7EA6 17 MB\uFF09`)}else{let M=new Uint8Array(await C.arrayBuffer());A.push(M),I=M.length}if(o.signal.aborted)throw o.signal.reason;if(!I)throw new Error(`Empty model asset: ${p}`);let U=new Uint8Array(I),b=0;for(let M of A)U.set(M,b),b+=M.length;try{await h?.put(_,new Response(U,{headers:{"Content-Type":g}}))}catch{}return[d,U]};S();try{return await Hs(x(),{signal:o.signal})}finally{clearTimeout(f),o.signal.aborted&&T?.cancel().catch(()=>{})}})))}catch(d){throw o.abort(d),d}finally{clearTimeout(c),t?.removeEventListener("abort",l)}}async function tv(n,{create:t,signal:e,onProgress:i=()=>{},initMs:s=45e3,...r}){let a=await YE(n,{signal:e,onProgress:i,...r});if(e?.aborted)throw e.reason;i("\u8D44\u6E90\u5DF2\u5C31\u7EEA\uFF0C\u6B63\u5728\u521D\u59CB\u5316\u624B\u52BF\u8BC6\u522B\u2026");let o=URL.createObjectURL(new Blob([a.loader],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([a.wasm],{type:"application/wasm"})),c=document.createElement("canvas");c.width=320,c.height=240;let h;try{return h=Promise.resolve(t({wasmLoaderPath:o,wasmBinaryPath:l},{canvas:c,baseOptions:{modelAssetBuffer:a.model,delegate:"CPU"},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55})),await Hs(h,{signal:e,ms:s,name:"ModelInitTimeout",late:u=>u.close()})}finally{URL.revokeObjectURL(o),URL.revokeObjectURL(l)}}var Au=class{constructor({onHand:t,onAction:e,onState:i}){this.onHand=t,this.onAction=e,this.onState=i,this.video=document.getElementById("webcam"),this.canvas=document.getElementById("hand-overlay"),this.ctx=this.canvas.getContext("2d"),this.gate=new wu,this.motion=new Tu,this.running=!1,this.loading=!1,this.generation=0,this.stream=null,this.model=null,this.lastTime=-1,this.lastDetection=0,window.addEventListener("pagehide",()=>this.stop()),document.addEventListener("visibilitychange",()=>{document.hidden&&(this.running||this.loading)&&this.stop()})}async ensureModel(t=()=>{}){if(this.model)return this.model;if(this.modelPromise)return this.modelPromise;let e=new AbortController;this.modelAbort=e;let i=tv(window.__NOEL_ASSETS,{create:(s,r)=>dn.createFromOptions(s,r),signal:e.signal,onProgress:t,...this.modelTimeouts}).then(s=>(this.model=s,s));this.modelPromise=i;try{return await i}finally{this.modelPromise===i&&(this.modelPromise=null,this.modelAbort=null)}}async start(){if(this.running||this.loading)return;if(!navigator.mediaDevices?.getUserMedia){let r=/iPhone|iPad|iPod/.test(navigator.userAgent);this.onState("error",r?"\u8BF7\u5728 Safari \u4E2D\u6253\u5F00 HTTPS \u94FE\u63A5\uFF1BiOS \u7684\u6587\u4EF6\u9884\u89C8\u548C\u666E\u901A HTTP \u9875\u9762\u4E0D\u80FD\u5F00\u542F\u6444\u50CF\u5934\u3002":"\u6B64\u6D4F\u89C8\u5668\u4E0D\u80FD\u5728\u5F53\u524D\u9875\u9762\u5F00\u542F\u6444\u50CF\u5934\u3002\u8BF7\u7528 Chrome / Edge \u6253\u5F00 HTML\uFF0C\u6216\u4F7F\u7528\u684C\u9762\u7248\u3002");return}let t=++this.generation,e=new AbortController;this.startAbort=e;let i=()=>t===this.generation,s=r=>{i()&&this.onState("loading",r)};this.loading=!0,this.onState("loading","\u8BF7\u5141\u8BB8\u6444\u50CF\u5934\u6743\u9650\u2026");try{let r=await Hs(navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},facingMode:"user",frameRate:{ideal:24,max:30}},audio:!1}),{signal:e.signal,ms:6e4,name:"CameraPermissionTimeout",late:a=>a.getTracks().forEach(o=>o.stop())});if(t!==this.generation){r.getTracks().forEach(a=>a.stop());return}if(this.stream=r,this.video.srcObject=r,this.video.muted=!0,this.video.playsInline=!0,this.video.setAttribute("playsinline",""),this.video.setAttribute("webkit-playsinline",""),s("\u6444\u50CF\u5934\u5DF2\u8FDE\u63A5\uFF0C\u6B63\u5728\u542F\u52A8\u9884\u89C8\u2026"),await Hs(this.video.play(),{signal:e.signal,ms:15e3,name:"CameraPreviewTimeout"}),!i()||(await this.ensureModel(s),t!==this.generation))return;this.running=!0,this.loading=!1,this.lastTime=-1,this.gate.reset(),this.motion.reset(),this.onState("ready","\u5DE6\u53F3\u79FB\u638C\u65CB\u8F6C\uFF1B\u5176\u4F59\u624B\u6307\u63E1\u62E2\u3001\u98DF\u6307\u671D\u4E0A\u7A0D\u505C\u70B9\u706F\uFF0C\u661F\u4E91\u4E2D\u6BD4 6 \u627E\u793C\u7269\u3002"),this.stream.getVideoTracks()[0].addEventListener("ended",()=>{this.running&&(this.stop(),this.onState("error","\u6444\u50CF\u5934\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u65B0\u5F00\u542F\u3002"))}),this.loop(performance.now())}catch(r){if(t!==this.generation)return;this.stop();let o=/MicroMessenger|QQ\/|Weibo|FBAN|FBAV|Instagram|BytedanceWebview|musical_ly|aweme/i.test(navigator.userAgent)?" \u82E5\u4ECD\u65E0\u6CD5\u5F00\u542F\uFF0C\u8BF7\u70B9\u53F3\u4E0A\u89D2\u201C\u2026\u201D\u5E76\u5728 Safari \u6216\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00\u6B64\u9875\u9762\u3002":"",l=(r.name==="NotAllowedError"?"\u6444\u50CF\u5934\u6743\u9650\u672A\u5F00\u542F\u3002\u8BF7\u5728\u6D4F\u89C8\u5668\u6216\u7CFB\u7EDF\u9690\u79C1\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u6444\u50CF\u5934\uFF0C\u518D\u70B9\u4E00\u6B21\u5F00\u542F\u3002":r.name==="NotFoundError"?"\u6CA1\u6709\u627E\u5230\u6444\u50CF\u5934\u3002\u8FDE\u63A5\u6444\u50CF\u5934\u540E\u53EF\u91CD\u8BD5\uFF1B\u9F20\u6807\u64CD\u4F5C\u4ECD\u53EF\u4F7F\u7528\u3002":r.name==="NotReadableError"?"\u6444\u50CF\u5934\u53EF\u80FD\u88AB\u5176\u4ED6\u5E94\u7528\u5360\u7528\uFF0C\u8BF7\u5173\u95ED\u5360\u7528\u5B83\u7684\u5E94\u7528\u540E\u91CD\u8BD5\u3002":r.name==="ModelDownloadTimeout"?"\u624B\u52BF\u8D44\u6E90\u4E0B\u8F7D\u6682\u505C\u4E86\uFF0C\u8BF7\u5207\u6362\u7A33\u5B9A\u7F51\u7EDC\u540E\u91CD\u8BD5\uFF1B\u5DF2\u4E0B\u8F7D\u5B8C\u6210\u7684\u8D44\u6E90\u4F1A\u4FDD\u7559\u3002":r.name==="ModelInitTimeout"?"\u624B\u52BF\u8BC6\u522B\u521D\u59CB\u5316\u8D85\u65F6\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u540E\u91CD\u8BD5\u3002":r.name==="CameraPermissionTimeout"?"\u7B49\u5F85\u6444\u50CF\u5934\u6743\u9650\u8D85\u65F6\uFF0C\u8BF7\u518D\u6B21\u5F00\u542F\u5E76\u5141\u8BB8\u6743\u9650\u3002":r.name==="CameraPreviewTimeout"?"\u6D4F\u89C8\u5668\u672A\u80FD\u542F\u52A8\u6444\u50CF\u5934\u9884\u89C8\uFF0C\u8BF7\u91CD\u8BD5\u3002":"\u624B\u52BF\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\uFF0C\u6216\u4F7F\u7528\u6700\u65B0\u7248 Safari / Chrome / Edge\u3002")+o;console.error("Camera start failed:",r),this.onState("error",l)}}stop(){this.generation++,this.running=!1,this.loading=!1,cancelAnimationFrame(this.raf),this.startAbort?.abort(),this.modelAbort?.abort(),this.stream?.getTracks().forEach(t=>t.stop()),this.stream=null,this.video.pause(),this.video.srcObject=null,this.gate.reset(),this.motion.reset(),this.ctx.clearRect(0,0,320,240),this.onHand(null),this.onState("off","\u4F38\u51FA\u624B\uFF0C\u4E0E\u661F\u5149\u76F8\u9047\u3002")}loop(t){if(this.running&&(this.raf=requestAnimationFrame(e=>this.loop(e)),!(this.video.readyState<2||this.video.currentTime===this.lastTime||t-this.lastDetection<32))){this.lastTime=this.video.currentTime,this.lastDetection=t;try{let e=this.model.detectForVideo(this.video,t),i=e.landmarks[0],s=j1(i,this.video.videoWidth/this.video.videoHeight,e.handedness[0]?.[0]);this.draw(i),this.processHand(s,t)}catch(e){console.error("Hand detection failed:",e),this.stop(),this.onState("error","\u624B\u52BF\u8BC6\u522B\u6682\u505C\u4E86\uFF0C\u8BF7\u70B9\u51FB\u6444\u50CF\u5934\u6309\u94AE\u91CD\u65B0\u5F00\u542F\u3002")}}}processHand(t,e){this.lastHand=t,this.lastHandTime=e;let i=this.motion.update(t,e);this.onHand(t,i,e);let s=null;i.action||i.candidate==="nebula"||i.candidate==="lighting"||i.candidate==="immersive"||this.motion.giftOpen?(this.gate.reset(),this.poseBlockedUntil=e+600):e>=(this.poseBlockedUntil??-1/0)&&(s=this.gate.update(t,e,this.motion.mode)),s==="gifts"&&(this.motion.lastDiscrete=e,this.motion.reset());let r=i.action||(this.motion.giftOpen?null:s);return r&&this.onAction(r),{...i,action:r}}setGiftOpen(t){this.motion.setGiftOpen(t,this.lastHand,this.lastHandTime),this.gate.reset()}setMode(t){this.motion.setMode(t)}setLightingActive(t){this.motion.setLightingActive(t)}draw(t){let e=this.ctx;if(e.clearRect(0,0,320,240),!!t){e.strokeStyle="#e0c58a",e.lineWidth=1.5;for(let{start:i,end:s}of dn.HAND_CONNECTIONS)e.beginPath(),e.moveTo(t[i].x*320,t[i].y*240),e.lineTo(t[s].x*320,t[s].y*240),e.stroke();e.fillStyle="#fff0c6";for(let i of t)e.beginPath(),e.arc(i.x*320,i.y*240,2.1,0,Math.PI*2),e.fill()}}};var zp={merry:{title:"Merry Christmas",subtitle:"We Wish You a Merry Christmas",beat:.43,meter:3,melody:[[67,1],[72,1],[72,.5],[74,.5],[72,.5],[71,.5],[69,1],[69,1],[69,1],[74,1],[74,.5],[76,.5],[74,.5],[72,.5],[71,1],[67,1],[67,1],[76,1],[76,.5],[77,.5],[76,.5],[74,.5],[72,1],[69,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,2],[67,1],[72,1],[72,1],[72,1],[71,2],[71,1],[72,1],[71,1],[69,1],[67,2],[74,1],[76,1],[74,.5],[74,.5],[72,1],[79,1],[67,1],[67,.5],[67,.5],[69,1],[74,1],[71,1],[72,3]],chords:[[48,52,55],[53,57,60],[50,53,57],[55,59,62],[52,55,59],[53,57,60],[55,59,62],[48,52,55]]},newyear:{title:"\u65B0\u5E74\u597D",subtitle:"Happy New Year",beat:.48,meter:3,melody:[[60,.5],[60,.5],[60,1],[55,1],[64,.5],[64,.5],[64,1],[60,1],[60,.5],[64,.5],[67,1],[67,1],[65,.5],[64,.5],[62,2],[62,.5],[64,.5],[65,1],[65,1],[64,.5],[62,.5],[64,1],[60,1],[60,.5],[64,.5],[62,1],[55,1],[59,.5],[62,.5],[60,2]],chords:[[48,52,55],[48,52,55],[48,52,55],[55,59,62],[53,57,60],[48,52,55],[55,59,62],[48,52,55]]},tannenbaum:{title:"O Tannenbaum",subtitle:"\u539F\u7248\u5723\u8BDE\u97F3\u4E50\u76D2",beat:.55,meter:3,melody:[[67,1],[72,1.5],[72,.5],[72,1],[74,1],[76,1.5],[76,.5],[76,2],[76,1],[74,1],[76,1],[77,1],[71,1],[74,1],[72,2],[67,1],[72,1.5],[72,.5],[72,1],[74,1],[76,1.5],[76,.5],[76,2],[76,1],[74,1],[76,1],[77,1],[71,1],[74,1],[72,2],[79,1],[79,.5],[76,.5],[81,1.5],[79,.5],[79,1],[77,1],[77,2],[77,1],[77,.5],[74,.5],[79,1.5],[77,.5],[77,1],[76,1],[76,2],[67,1],[72,1.5],[72,.5],[72,1],[74,1],[76,1.5],[76,.5],[76,2],[76,1],[74,1],[76,1],[77,1],[71,1],[74,1],[72,3]],chords:[[48,52,55],[53,57,60],[55,59,62],[48,52,55]]}},Ru=class{constructor(){this.audio=document.getElementById("music-audio"),this.playing=!1,this.pending=!0,this.wanted=!0,this.trackId="merry",this.generation=0,this.onChange=()=>{},this.voices=new Set,this.buffers=new Map,this.engine="media",this.audio.addEventListener("playing",()=>{if(!this.wanted){this.audio.pause();return}this.stopBuffer(),this.engine="media",this.playing=!0,this.pending=!1,this.onChange()}),this.audio.addEventListener("pause",()=>{this.engine==="buffer"&&this.bufferSource||(this.playing=!1,this.pending=this.wanted,this.onChange())}),this.audio.addEventListener("error",()=>{this.playing=!1,this.pending=!1,this.onChange()})}get track(){return zp[this.trackId]}get playbackTime(){return this.engine==="buffer"&&this.bufferSource?this.ctx.currentTime-this.bufferStarted:this.audio.currentTime}async select(t){if(!zp[t])throw new Error("Unknown music track");return this.stop(),this.trackId=t,this.audio.src=window.__NOEL_ASSETS.music?.[t]||new URL(`music/${t}.mp3`,new URL(window.__NOEL_ASSETS.baseUrl,location.href)).href,this.audio.load(),this.play()}async next(){let t=Object.keys(zp);return this.select(t[(t.indexOf(this.trackId)+1)%t.length])}async toggle(){return this.playing?(this.stop(),!1):this.play()}async play(){if(this.playing&&(this.engine==="buffer"||!this.audio.paused))return!0;let t=++this.generation;this.wanted=!0,this.pending=!0,this.onChange();let e=this.audio.play().then(()=>t!==this.generation||!this.wanted?!1:(this.playing=!this.audio.paused,this.pending=!this.playing,this.onChange(),this.playing)).catch(async i=>{if(t!==this.generation)return!1;this.playing=!1,this.pending=i.name==="NotAllowedError",this.onChange();try{return await this.playBuffer(t)}catch{return t===this.generation&&this.onChange(),!1}});return Promise.race([e,new Promise(i=>setTimeout(()=>i(this.playing),400))])}ensureContext(){return this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.gain.value=.29,this.master.connect(this.ctx.destination)),this.ctx}async playBuffer(t){let e=this.ensureContext(),i=this.trackId,s=this.audio.currentSrc||this.audio.src;if(await e.resume(),t!==this.generation||!this.wanted||e.state!=="running")return!1;if(!this.buffers.has(i)){let a=await fetch(s);if(!a.ok)throw new Error("Audio unavailable");this.buffers.set(i,await e.decodeAudioData(await a.arrayBuffer()))}if(t!==this.generation||!this.wanted)return!1;this.stopBuffer(),this.engine="buffer";let r=e.createBufferSource();return r.buffer=this.buffers.get(i),r.loop=!0,r.connect(e.destination),r.start(),this.bufferSource=r,this.bufferStarted=e.currentTime,this.playing=!0,this.pending=!1,this.onChange(),!0}stopBuffer(){if(this.bufferSource){try{this.bufferSource.stop()}catch{}this.bufferSource.disconnect(),this.bufferSource=null}}note(t,e,i,s=.22){for(let[r,a]of[[1,1],[2,.21],[3,.035]]){let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sine",o.frequency.value=440*2**((t-69)/12)*r,l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(s*a,e+.012),l.gain.exponentialRampToValueAtTime(1e-4,e+i+1.1),o.connect(l),l.connect(this.master),this.voices.add(o),o.start(e),o.stop(e+i+1.15),o.onended=()=>{this.voices.delete(o),o.disconnect(),l.disconnect()}}}clearVoices(){for(let t of this.voices)try{t.stop()}catch{}this.voices.clear()}stop(){this.generation++,this.wanted=!1,this.playing=!1,this.pending=!1,this.stopBuffer(),this.audio.pause(),this.audio.currentTime=0,this.clearVoices(),this.onChange()}chime(){if(!this.playing)return;let t=this.generation;this.ensureContext(),this.ctx.resume().then(()=>{this.playing&&t===this.generation&&this.ctx.state==="running"&&[84,88,91,96].forEach((e,i)=>this.note(e,this.ctx.currentTime+i*.09,.7,.18))}).catch(()=>{})}};var ot=n=>document.getElementById(n),Ce=new Ru;Ce.play();var re,ai,ev,hv=-1,Vs=null,nv=0,ri=null,Cu,iv=!1,ZE={gold:"\u9999\u69DF\u661F\u591C",rose:"\u73AB\u7470\u4E4B\u7EA6",ice:"\u6781\u5149\u4E4B\u68EE"},Oa=new Ah(({name:n,auto:t})=>{re.setTheme(n),document.querySelectorAll("[data-theme]").forEach(e=>{e.classList.toggle("active",e.dataset.theme===n),e.setAttribute("aria-pressed",String(!t&&e.dataset.theme===n))}),ot("theme-auto").classList.toggle("active",t),ot("theme-auto").setAttribute("aria-pressed",String(t)),ot("theme-label").textContent=(t?"\u81EA\u52A8 \xB7 ":"")+ZE[n]}),Hp=new Set;function We(n,t=4200){ot("toast").textContent=n,ot("toast").classList.add("visible"),clearTimeout(ev),ev=setTimeout(()=>ot("toast").classList.remove("visible"),t)}function Pu(n){if(!(!re||n===null||n<0)){if(re.giftsReveal<.99){We("\u7B49\u661F\u5149\u5168\u90E8\u70B9\u4EAE\uFF0C\u793C\u7269\u5C31\u4F1A\u6765\u5230\u4F60\u8EAB\u8FB9\u3002");return}hv=n,Hp.add(n),ot("gift-title").textContent=_i[n].title,ot("gift-message").textContent=_i[n].message,ot("gift-counter").textContent=`GIFT ${String(n+1).padStart(2,"0")} / ${String(_i.length).padStart(2,"0")} \xB7 \u5DF2\u53D1\u73B0 ${Hp.size} \u4EFD\u5FC3\u610F`,ot("gift-title").style.color=_i[n].color,ot("gift-dialog").open||ot("gift-dialog").showModal(),clearTimeout(Cu),Cu=setTimeout(Gp,5e3),ai?.setGiftOpen(!0),re.stopHandRotation(),re.giftOpen=!0,ot("gift-tooltip").hidden=!0,re.celebrate(n),Ce.chime()}}function Gp(){clearTimeout(Cu),ot("gift-dialog").close()}function sv(){let n=_i.map((e,i)=>i).filter(e=>!Hp.has(e)),t=n.length?n:_i.map((e,i)=>i).filter(e=>e!==hv);Pu(t[Math.floor(Math.random()*t.length)])}function ki(n){if(!re)return;re.setMode(n),ai?.setMode(n),document.querySelectorAll("[data-mode]").forEach(e=>{let i=e.dataset.mode===n;e.classList.toggle("active",i),e.setAttribute("aria-pressed",String(i))});let t={tree:["01 / 03","THE WISHING TREE"],nebula:["02 / 03","A SKY FULL OF WISHES"],gifts:["03 / 03","SOMETHING JUST FOR YOU"]}[n];ot("scene-number").textContent=t[0],ot("scene-name").textContent=t[1],n==="gifts"&&We(`${_i.length} \u4EFD\u5FC3\u610F\u5DF2\u5C55\u5F00 \xB7 \u70B9\u51FB\u793C\u7269\uFF0C\u6216\u79FB\u52A8\u6307\u5C16\u540E\u634F\u5408\u62C6\u5F00`)}function $E(n,t,e){ot("gift-tooltip").hidden=n===null||ot("gift-dialog").open,n!==null&&(ot("gift-tooltip").textContent=`\u2727 \u7B2C ${n+1} \u4EFD\u5FC3\u610F \xB7 \u70B9\u51FB\u62C6\u5F00`,ot("gift-tooltip").style.left=`${t}px`,ot("gift-tooltip").style.top=`${e}px`)}function rv(n,t={candidate:null,progress:0},e=performance.now()){if(!re)return;if(re.handActive=!!n,!n){re.handRotation.release(),ot("hand-cursor").hidden=!0,ot("gesture-status").textContent="\u628A\u4E00\u53EA\u624B\u653E\u5165\u955C\u5934",Vs=null,ri=null,re.hovered=null;return}if(ot("gift-dialog").open){re.stopHandRotation(),ot("hand-cursor").hidden=!0,ot("gesture-status").textContent="\u634F\u5408\u7684\u6307\u5C16\u5F20\u5F00\u5E76\u524D\u63A8 \xB7 \u6536\u597D\u5FC3\u610F";return}let i=n.indexPointing||n.indexOnly?n.indexTip:n.pointer,s=Math.max(0,Math.min(1,(i.x-.1)/.8))*innerWidth,r=Math.max(0,Math.min(1,(i.y-.12)/.76))*innerHeight;ri?(ri.x+=(s-ri.x)*.4,ri.y+=(r-ri.y)*.4):ri={x:s,y:r};let a=ot("hand-cursor");a.hidden=ot("gift-dialog").open,a.style.left=`${ri.x}px`,a.style.top=`${ri.y}px`,a.classList.toggle("pinching",n.pose==="pinch"),a.classList.toggle("motion",!!t.candidate&&t.progress>.12),a.style.setProperty("--motion-progress",Math.round(t.progress*126)),a.querySelector("span").textContent=t.candidate==="snow"?"\u4E0A\u65B9\u6765\u56DE\u6296\u638C":t.candidate==="nebula"?"\u5F20\u5F00\u4E94\u6307\u5E76\u524D\u63A8":t.candidate==="lighting"?"\u98DF\u6307\u671D\u4E0A\uFF0C\u4FDD\u6301\u7247\u523B":"\u634F\u5408\u62C6\u5F00",n.thumbsUp&&(a.querySelector("span").textContent="\u6BD4\u8D5E \xB7 \u5207\u6362\u6C89\u6D78");let o=re.pick(ri.x,ri.y,78);o!==null?(Vs=o,nv=performance.now()):performance.now()-nv>350&&(Vs=null),re.hovered=Vs,a.classList.toggle("target",Vs!==null);let l={open:re.mode==="nebula"?"\u5DE6\u53F3\u79FB\u638C\u65CB\u8F6C \xB7 \u6BD4 6 \u5BFB\u627E\u793C\u7269":"\u4E2D\u4E0B\u65B9\u5DE6\u53F3\u79FB\u638C \xB7 2 \u500D\u65CB\u8F6C\uFF1B\u63E1\u62F3\u540E\u5F20\u5F00\u524D\u63A8\u6563\u5F00",point:"\u5176\u4F59\u624B\u6307\u63E1\u62E2\uFF0C\u98DF\u6307\u671D\u4E0A\u7A0D\u505C \xB7 \u70B9\u706F\u4EEA\u5F0F",pinch:"\u634F\u5408 \xB7 \u62C6\u5F00\u793C\u7269",peace:"\u6BD4\u8036 \xB7 \u5207\u6362\u97F3\u4E50",six:re.mode==="nebula"?"\u6BD4 6 \u7A0D\u505C \xB7 \u5BFB\u627E\u793C\u7269":"\u661F\u4E91\u6F2B\u6E38\u65F6\u6BD4 6 \xB7 \u5BFB\u627E\u793C\u7269",fist:"\u63E1\u62F3\u7A0D\u505C\u805A\u5408 \xB7 \u5FEB\u901F\u5F20\u5F00\u524D\u63A8\u6563\u5F00"};ot("gesture-status").textContent=t.candidate==="nebula"?"\u5FEB\u901F\u5F20\u5F00\u4E94\u6307\u5E76\u524D\u63A8 \xB7 \u661F\u4E91\u6563\u5F00":t.candidate==="lighting"?"\u5176\u4F59\u624B\u6307\u63E1\u62E2\uFF0C\u98DF\u6307\u671D\u4E0A\u4FDD\u6301\u7EA6\u534A\u79D2":l[n.pose],n.thumbsUp&&(ot("gesture-status").textContent="\u53EA\u4F38\u62C7\u6307\u671D\u4E0A\uFF0C\u4FDD\u6301\u7EA6\u534A\u79D2 \xB7 \u5207\u6362\u6C89\u6D78\u6A21\u5F0F"),!t.action&&!t.candidate&&e-ai.motion.lastDiscrete>=1e3?re.rotateHand(n,e):re.handRotation.release()}function av(n){if(ot("gift-dialog").open){n==="closeGift"&&(Gp(),We("\u8FD9\u4EFD\u5FC3\u610F\u5DF2\u6536\u597D \u2661"));return}if(re.stopHandRotation(),n==="immersive"){xr();return}if(n==="nextMusic"){Ce.next().then(()=>{Ba(),We(Ce.playing?`\u6B63\u5728\u64AD\u653E \xB7 ${Ce.track.title}`:"\u8F7B\u89E6\u9875\u9762\uFF0C\u8BA9\u97F3\u4E50\u63A5\u7740\u54CD\u8D77")}).catch(()=>We("\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\uFF0C\u8BF7\u70B9\u51FB\u97F3\u7B26\u6309\u94AE\u91CD\u8BD5\u3002"));return}if(n==="lighting"&&!ot("gift-dialog").open){Vp();return}if(n==="snow"&&!ot("gift-dialog").open){re.startSnow(),We("\u96EA\u82B1\u5DF2\u88AB\u4F60\u5524\u9192 \xB7 \u8BA9\u8FD9\u4E2A\u51AC\u5929\uFF0C\u6162\u6162\u843D\u5728\u8EAB\u8FB9");return}n==="fist"?ki("tree"):n==="nebula"?(ki("nebula"),We("\u638C\u5FC3\u8F7B\u63A8\uFF0C\u661F\u5149\u6563\u6210\u4E00\u7247\u6D6A\u6F2B\u661F\u4E91\u3002")):n==="gifts"&&re.mode==="nebula"?ki("gifts"):!ot("gift-dialog").open&&n==="pinch"&&(Vs!==null?Pu(Vs):We("\u5C06\u5149\u5708\u79FB\u5230\u793C\u7269\u4E0A\u518D\u634F\u5408\uFF1B\u300C\u5BFB\u627E\u793C\u7269\u300D\u6A21\u5F0F\u66F4\u5BB9\u6613\u9009\u4E2D",3200))}function JE(n,t){ot("camera-description").textContent=t,ot("camera-toggle").disabled=!1,ot("camera-toggle").querySelector("span").textContent=n==="loading"?"\u53D6\u6D88\u51C6\u5907":n==="ready"?"\u5173\u95ED\u6444\u50CF\u5934":n==="error"?"\u91CD\u8BD5\u6444\u50CF\u5934\u624B\u52BF":"\u5F00\u542F\u6444\u50CF\u5934\u624B\u52BF",ot("camera-preview").hidden=!(n==="ready"||n==="loading"&&ai?.stream),ot("camera-dot").classList.toggle("on",n==="ready"),n==="error"&&We(t,9e3),n==="ready"&&We("\u5DE6\u53F3\u79FB\u638C 2 \u500D\u65CB\u8F6C \xB7 \u53EA\u4F38\u98DF\u6307\u671D\u4E0A\u70B9\u706F \xB7 \u661F\u4E91\u4E2D\u6BD4 6 \u627E\u793C\u7269",6e3)}function Ba(){ot("music").classList.toggle("active",Ce.playing),ot("music").setAttribute("aria-label",Ce.playing?"\u6682\u505C\u97F3\u4E50\u76D2":"\u64AD\u653E\u97F3\u4E50\u76D2"),ot("music").setAttribute("aria-pressed",String(Ce.playing)),ot("music-track").value=Ce.trackId,ot("music-caption").textContent=Ce.playing?"NOW PLAYING \xB7 \u6B63\u5728\u64AD\u653E":Ce.pending?"\u8F7B\u89E6\u9875\u9762\uFF0C\u5F00\u542F\u97F3\u4E50":"MUSIC BOX \xB7 \u5DF2\u6682\u505C"}async function ov(){try{let n=await Ce.toggle();Ba(),We(n?`\u97F3\u4E50\u76D2 \xB7 ${Ce.track.title}`:Ce.pending?"\u8F7B\u89E6\u97F3\u7B26\uFF0C\u5F00\u542F\u97F3\u4E50":"\u97F3\u4E50\u76D2\u5DF2\u6682\u505C")}catch{We("\u5F53\u524D\u73AF\u5883\u65E0\u6CD5\u64AD\u653E\u97F3\u9891\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u97F3\u9891\u8BBE\u7F6E\u3002")}}function Vp(){ki("tree"),re.startLighting()?We("\u70B9\u706F\u4EEA\u5F0F\u5F00\u59CB \xB7 \u770B\u661F\u5149\u6CBF\u7740\u87BA\u65CB\uFF0C\u6500\u4E0A\u6811\u9876",3500):We("\u70B9\u706F\u4EEA\u5F0F\u6B63\u5728\u8FDB\u884C\uFF0C\u661F\u5149\u5F88\u5FEB\u5C31\u4F1A\u5230\u8FBE\u6811\u9876",3500)}function lv(){re.stopHandRotation(),re.snowfall.until>re.effectTime?(re.stopSnow(),We("\u96EA\u6162\u6162\u505C\u4E86\uFF0C\u661F\u5149\u8FD8\u5728\u3002")):(re.startSnow(),We("\u96EA\u4ECE\u5929\u7A7A\u6162\u6162\u843D\u4E0B \xB7 60 \u79D2\u51AC\u65E5\u9B54\u6CD5\uFF0C\u518D\u6B21\u70B9\u51FB\u53EF\u6536\u8D77"))}function KE({lighting:n,snow:t}){ai?.setLightingActive(n.active),ot("surprise").disabled=n.giftsReveal<.99,n.giftsReveal<.99&&(ot("gift-tooltip").hidden=!0),ot("lighting-button").disabled=n.active,ot("lighting-button").classList.toggle("active",n.active),ot("lighting-button").querySelector("span").textContent=n.active?`\u661F\u5149\u6500\u5347 ${Math.round(n.progress*100)}%`:"\u70B9\u706F\u4EEA\u5F0F",ot("snow-button").classList.toggle("active",t.active),ot("snow-button").setAttribute("aria-pressed",String(t.active)),ot("snow-button").querySelector("span").textContent=t.active?`\u6536\u8D77\u98D8\u96EA \xB7 ${t.remaining}s`:"\u6F2B\u5929\u98D8\u96EA",ot("ceremony-progress").hidden=!n.active,ot("ceremony-progress").querySelector("i").style.transform=`scaleX(${n.progress})`,ot("ceremony-progress").querySelector("span").textContent=n.progress<.01?"\u4E00\u573A\u70B9\u706F\u4EEA\u5F0F\uFF0C\u4E3A\u4F60\u5F00\u59CB":n.progress<1?"\u8BA9\u661F\u5149\uFF0C\u4E00\u5708\u4E00\u5708\u9760\u8FD1\u4F60":"\u706F\u5149\u5DF2\u70B9\u4EAE\uFF0C\u793C\u7269\u4E3A\u4F60\u800C\u6765"}function xr(){let n=document.body.classList.toggle("immersive");ot("show-ui").hidden=!n,ot("hide-ui").setAttribute("aria-pressed",String(n)),document.querySelectorAll(".interface").forEach(t=>t.inert=n),ot(n?"show-ui":"hide-ui").focus({preventScroll:!0})}async function cv(){try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():(xr(),We("\u5DF2\u5207\u6362\u6C89\u6D78\u6A21\u5F0F\uFF1B\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u540E\u53EF\u83B7\u5F97\u5B8C\u6574\u5C4F\u5E55\u4F53\u9A8C\u3002"))}catch{xr()}}try{re=new Ph(ot("scene"),Pu,$E,KE),re.onTick=e=>Oa.update(e),Ce.onChange=Ba;let n=document.createElement("p");if(n.className="gift-dismiss-hint",n.textContent="5 \u79D2\u540E\u81EA\u52A8\u6536\u597D \xB7 \u634F\u5408\u7684\u6307\u5C16\u5F20\u5F00\u5E76\u524D\u63A8\uFF0C\u4E5F\u53EF\u6536\u8D77",ot("gift-signature").after(n),document.querySelector('[data-mode="gifts"] small').textContent=String(_i.length),ai=new Au({onHand:rv,onAction:av,onState:JE}),document.querySelectorAll("[data-mode]").forEach(e=>e.addEventListener("click",()=>ki(e.dataset.mode))),document.querySelectorAll("[data-theme]").forEach(e=>e.addEventListener("click",()=>{re.stopHandRotation(),Oa.select(e.dataset.theme)})),ot("theme-auto").addEventListener("click",()=>Oa.toggle()),Oa.onChange(Oa),ot("surprise").addEventListener("click",sv),ot("another-gift").addEventListener("click",sv),ot("gift-close").addEventListener("click",Gp),ot("gift-dialog").addEventListener("close",()=>{ot("gift-dialog").open||(clearTimeout(Cu),re.giftOpen=!1,ai.setGiftOpen(!1),Vs=null,re.hovered=null,ri=null)}),ot("keep-gift").addEventListener("click",()=>{ot("gift-dialog").close(),We("\u8FD9\u4EFD\u5FC3\u610F\u5DF2\u6536\u597D \u2661 \u613F\u4F60\u7684\u51AC\u5929\u59CB\u7EC8\u6E29\u6696\u3002")}),ot("gift-dialog").addEventListener("click",e=>{if(e.target===ot("gift-dialog")){let i=e.target.getBoundingClientRect();(e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom)&&e.target.close()}}),ot("camera-toggle").addEventListener("click",()=>ai.running||ai.loading?ai.stop():ai.start()),ot("music").addEventListener("click",ov),ot("fullscreen").addEventListener("click",cv),ot("music-track").addEventListener("change",async e=>{try{await Ce.select(e.target.value),Ba(),We(Ce.playing?`\u6B63\u5728\u64AD\u653E \xB7 ${Ce.track.title}`:"\u8F7B\u89E6\u97F3\u7B26\uFF0C\u5F00\u542F\u97F3\u4E50")}catch{Ba(),We("\u97F3\u4E50\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\uFF0C\u8BF7\u70B9\u51FB\u97F3\u7B26\u6309\u94AE\u91CD\u8BD5\u3002")}}),ot("lighting-button").addEventListener("click",Vp),ot("snow-button").addEventListener("click",lv),ot("mobile-gesture-toggle").addEventListener("click",()=>{let e=document.body.classList.toggle("camera-panel-open");ot("mobile-gesture-toggle").setAttribute("aria-expanded",String(e))}),ot("install-ios").addEventListener("click",()=>We("\u5728 Safari \u70B9\u300C\u5206\u4EAB\u300D\u2192\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D\u2192\u300C\u6DFB\u52A0\u300D\uFF0C\u5373\u53EF\u50CF App \u4E00\u6837\u6253\u5F00\u3002",8500)),document.body.classList.contains("iphone-edition")){matchMedia("(pointer: coarse)").matches&&(document.querySelector(".footer>span").textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u8F7B\u70B9\u793C\u7269",ot("scene").setAttribute("aria-label","\u4E09\u7EF4\u661F\u613F\u5723\u8BDE\u6811\uFF1A\u5355\u6307\u65CB\u8F6C\uFF0C\u53CC\u6307\u7F29\u653E\uFF0C\u8F7B\u70B9\u793C\u7269"));let e=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;ot("install-ios").hidden=!e||navigator.standalone||matchMedia("(display-mode: standalone)").matches,"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}ot("hide-ui").addEventListener("click",xr),ot("show-ui").addEventListener("click",xr),ot("brand").addEventListener("click",e=>{e.preventDefault(),ki("tree")}),window.addEventListener("keydown",e=>{e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.matches("input,textarea,select")||ot("gift-dialog").open||(e.key.toLowerCase()==="h"&&xr(),e.key.toLowerCase()==="m"&&ov(),e.key.toLowerCase()==="f"&&cv(),e.key.toLowerCase()==="l"&&Vp(),e.key.toLowerCase()==="s"&&lv(),e.key==="1"&&ki("tree"),e.key==="2"&&ki("nebula"),e.key==="3"&&ki("gifts"),e.key==="Escape"&&document.body.classList.contains("immersive")&&xr())});let t=e=>{Ce.pending&&!e.target.closest("#music,#music-track")&&Ce.play()};window.addEventListener("pointerup",t),window.addEventListener("touchend",t,{passive:!0}),window.addEventListener("keydown",e=>{e.key.toLowerCase()!=="m"&&t(e)}),document.addEventListener("visibilitychange",()=>{document.hidden?(iv=Ce.playing||Ce.pending,Ce.stop(),re.stopHandRotation()):iv&&Ce.play()}),Ba(),location.hash==="#test"&&(window.__NOEL_TEST={scene:re,camera:ai,music:Ce,themes:Oa,setMode:ki,showGift:Pu,onHand:rv,onAction:av}),requestAnimationFrame(()=>{ot("loading").classList.add("finished"),setTimeout(()=>ot("loading").hidden=!0,900)})}catch(n){console.error("Scene could not start:",n),ot("loading").hidden=!0,ot("error-dialog").showModal()}})();
