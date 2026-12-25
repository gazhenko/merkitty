(()=>{var ff=0,Wh=1,df=2;var Gr=1,pf=2,Ys=3,Vn=0,si=1,De=2,hs=0,$s=1,Xh=2,qh=3,Yh=4,Zs=5;var cs=100,mf=101,gf=102,xf=103,yf=104,vf=200,Js=201,_f=202,Mf=203,$h=204,us=205,bf=206,Sf=207,wf=208,Tf=209,Af=210,Ef=211,Cf=212,Rf=213,If=214,Ja=0,Ka=1,ja=2,Us=3,Qa=4,to=5,eo=6,io=7,Zh=0,Pf=1,Lf=2,rn=0,Jh=1,Kh=2,jh=3,Qh=4,tc=5,ec=6,ic=7,Fh="attached",Df="detached",nc=300,Mn=301,Gn=302,Hr=303,Wr=304,Fs=1e3,Qi=1001,no=1002,_e=1003,Ro=1004;var sc=1005;var Ve=1006,Nf=1007;var bn=1008;var je=1009,rc=1010,ac=1011,Ks=1012,Io=1013,Gi=1014,oi=1015,Hi=1016,Po=1017,Lo=1018,fs=1020,oc=35902,lc=35899,hc=1021,cc=1022,li=1023,en=1026,an=1027,js=1028,Do=1029,Hn=1030,No=1031;var Uo=1033,Xr=33776,qr=33777,Yr=33778,$r=33779,Fo=35840,ko=35841,Oo=35842,Bo=35843,zo=36196,Vo=37492,Go=37496,Ho=37488,Wo=37489,Zr=37490,Xo=37491,qo=37808,Yo=37809,$o=37810,Zo=37811,Jo=37812,Ko=37813,jo=37814,Qo=37815,tl=37816,el=37817,il=37818,nl=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,hl=36283,cl=36284,Jr=36285,ul=36286;var br=2300,so=2301,$a=2302,kh=2303,Oh=2400,Bh=2401,zh=2402;var Uf=3200;var uc=0,Ff=1,Sn="",pi="srgb",Sr="srgb-linear",wr="linear",oe="srgb";var Za=7680;var kf=519,Of=512,Bf=513,zf=514,fc=515,Vf=516,Gf=517,dc=518,pc=519,Hf=35044,Kr=35048;var mc="300 es",Ai=2e3,Tr=2001;function Up(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wf(){let s=Ar("canvas");return s.style.display="block",s}var Ru={},ks=null;function gc(...s){let t="THREE."+s.shift();ks?ks("log",t,...s):console.log(t,...s)}function Xf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Et(...s){s=Xf(s);let t="THREE."+s.shift();if(ks)ks("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Pt(...s){s=Xf(s);let t="THREE."+s.shift();if(ks)ks("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function tn(...s){let t=s.join(" ");t in Ru||(Ru[t]=!0,Et(...s))}function qf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yf={[Ja]:Ja,[ja]:eo,[Qa]:Qa,[Us]:to,[Ka]:Ka,[eo]:ja,[io]:io,[to]:Us},nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,_r=Math.PI/180,Os=180/Math.PI;function ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function xc(s,t){return(s%t+t)%t}function Op(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Bp(s,t,e){return s!==t?(e-s)/(t-s):0}function Mr(s,t,e){return(1-e)*s+e*t}function zp(s,t,e,i){return Mr(s,t,1-Math.exp(-e*i))}function Vp(s,t=1){return t-Math.abs(xc(s,t*2)-t)}function Gp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Hp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Wp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Xp(s,t){return s+Math.random()*(t-s)}function qp(s){return s*(.5-Math.random())}function Yp(s){s!==void 0&&(Iu=s);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(s){return s*_r}function Zp(s){return s*Os}function Jp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Kp(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function jr(s){return Math.pow(2,Math.floor(Math.log2(s)))}function jp(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+i)/2),c=a((t+i)/2),u=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),m=a((i-t)/2);switch(n){case"XYX":s.set(o*c,l*u,l*f,o*h);break;case"YZY":s.set(l*f,o*c,l*u,o*h);break;case"ZXZ":s.set(l*u,l*f,o*c,o*h);break;case"XZX":s.set(o*c,l*m,l*d,o*h);break;case"YXY":s.set(l*d,o*c,l*m,o*h);break;case"ZYZ":s.set(l*m,l*d,o*c,o*h);break;default:Et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function yc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Zf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Qr={DEG2RAD:_r,RAD2DEG:Os,generateUUID:ds,clamp:$t,euclideanModulo:xc,mapLinear:Op,inverseLerp:Bp,lerp:Mr,damp:zp,pingpong:Vp,smoothstep:Gp,smootherstep:Hp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:$p,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:jr,setQuaternionFromProperEuler:jp,normalize:Zf,denormalize:$f},wc=class wc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var Vt=wc,ai=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||l!==f||h!==d||c!==m){let p=l*f+h*d+c*m+u*y;p<0&&(f=-f,d=-d,m=-m,y=-y,p=-p);let x=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);x=Math.sin(x*v)/M,o=Math.sin(o*v)/M,l=l*x+f*o,h=h*x+d*o,c=c*x+m*o,u=u*x+y*o}else{l=l*x+f*o,h=h*x+d*o,c=c*x+m*o,u=u*x+y*o;let v=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=v,h*=v,c*=v,u*=v}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+c*u+l*d-h*f,t[e+1]=l*m+c*f+h*u-o*d,t[e+2]=h*m+c*d+o*f-l*u,t[e+3]=c*m-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u-f*d*m;break;case"YXZ":this._x=f*c*u+h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u+f*d*m;break;case"ZXY":this._x=f*c*u-h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u-f*d*m;break;case"ZYX":this._x=f*c*u-h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u+f*d*m;break;case"YZX":this._x=f*c*u+h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u-f*d*m;break;case"XZY":this._x=f*c*u-h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u+f*d*m;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-h)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var D=Tc,ch=new D,Pu=new ai,Ac=class Ac{constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],f=i[2],d=i[5],m=i[8],y=n[0],p=n[3],x=n[6],v=n[1],M=n[4],A=n[7],w=n[2],_=n[5],g=n[8];return r[0]=a*y+o*v+l*w,r[3]=a*p+o*M+l*_,r[6]=a*x+o*A+l*g,r[1]=h*y+c*v+u*w,r[4]=h*p+c*M+u*_,r[7]=h*x+c*A+u*g,r[2]=f*y+d*v+m*w,r[5]=f*p+d*M+m*_,r[8]=f*x+d*A+m*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,m=e*u+i*f+n*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=u*y,t[1]=(n*h-c*i)*y,t[2]=(o*i-n*a)*y,t[3]=f*y,t[4]=(c*e-n*l)*y,t[5]=(n*r-o*e)*y,t[6]=d*y,t[7]=(i*l-h*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var kt=Ac,uh=new kt,Lu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let s={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=Ns(n.r),n.g=Ns(n.g),n.b=Ns(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Sr]:{primaries:t,whitePoint:i,transfer:wr,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),s}var Qt=Qp();function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ns(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=Ar("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(fh(n[a].image)):r.push(fh(n[a]))}else r=fh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function fh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ro.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}var em=0,dh=new D,ni=class s extends nn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Qi,n=Qi,r=Ve,a=bn,o=li,l=je,h=s.DEFAULT_ANISOTROPY,c=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=ds(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dh).x}get height(){return this.source.getSize(dh).y}get depth(){return this.source.getSize(dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Et(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Et(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fs:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fs:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=nc;ni.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],m=l[9],y=l[2],p=l[6],x=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(h+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,A=(d+1)/2,w=(x+1)/2,_=(c+f)/4,g=(u+y)/4,S=(m+p)/4;return M>A&&M>w?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=_/i,r=g/i):A>w?A<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(A),i=_/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=g/r,n=S/r),this.set(i,n,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-y)/v,this.z=(f-c)/v,this.w=Math.acos((h+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var Zt=Ec,ao=class extends nn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ni({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends ao{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Er=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=_e,this.minFilter=_e,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=_e,this.minFilter=_e,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Co=class Co{constructor(t,e,i,n,r,a,o,l,h,c,u,f,d,m,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,c,u,f,d,m,y,p)}set(t,e,i,n,r,a,o,l,h,c,u,f,d,m,y,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=n,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=c,x[10]=u,x[14]=f,x[3]=d,x[7]=m,x[11]=y,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,d=a*u,m=o*c,y=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+m*h,e[5]=f-y*h,e[9]=-o*l,e[2]=y-f*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,m=h*c,y=h*u;e[0]=f+y*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=d*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,m=h*c,y=h*u;e[0]=f-y*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*c,e[9]=y-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,d=a*u,m=o*c,y=o*u;e[0]=l*c,e[4]=m*h-d,e[8]=f*h+y,e[1]=l*u,e[5]=y*h+f,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,m=o*l,y=o*h;e[0]=l*c,e[4]=y-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+m,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*h,m=o*l,y=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+y,e[5]=a*c,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*c,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,nm)}lookAt(t,e,i){let n=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Dn.crossVectors(i,fi),Dn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Dn.crossVectors(i,fi)),Dn.normalize(),Ma.crossVectors(fi,Dn),n[0]=Dn.x,n[4]=Ma.x,n[8]=fi.x,n[1]=Dn.y,n[5]=Ma.y,n[9]=fi.y,n[2]=Dn.z,n[6]=Ma.z,n[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],f=i[9],d=i[13],m=i[2],y=i[6],p=i[10],x=i[14],v=i[3],M=i[7],A=i[11],w=i[15],_=n[0],g=n[4],S=n[8],I=n[12],C=n[1],L=n[5],F=n[9],P=n[13],z=n[2],W=n[6],Z=n[10],V=n[14],K=n[3],H=n[7],j=n[11],mt=n[15];return r[0]=a*_+o*C+l*z+h*K,r[4]=a*g+o*L+l*W+h*H,r[8]=a*S+o*F+l*Z+h*j,r[12]=a*I+o*P+l*V+h*mt,r[1]=c*_+u*C+f*z+d*K,r[5]=c*g+u*L+f*W+d*H,r[9]=c*S+u*F+f*Z+d*j,r[13]=c*I+u*P+f*V+d*mt,r[2]=m*_+y*C+p*z+x*K,r[6]=m*g+y*L+p*W+x*H,r[10]=m*S+y*F+p*Z+x*j,r[14]=m*I+y*P+p*V+x*mt,r[3]=v*_+M*C+A*z+w*K,r[7]=v*g+M*L+A*W+w*H,r[11]=v*S+M*F+A*Z+w*j,r[15]=v*I+M*P+A*V+w*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],m=t[3],y=t[7],p=t[11],x=t[15],v=l*d-h*f,M=o*d-h*u,A=o*f-l*u,w=a*d-h*c,_=a*f-l*c,g=a*u-o*c;return e*(y*v-p*M+x*A)-i*(m*v-p*w+x*_)+n*(m*M-y*w+x*g)-r*(m*A-y*_+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+n*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],m=t[12],y=t[13],p=t[14],x=t[15],v=e*o-i*a,M=e*l-n*a,A=e*h-r*a,w=i*l-n*o,_=i*h-r*o,g=n*h-r*l,S=c*y-u*m,I=c*p-f*m,C=c*x-d*m,L=u*p-f*y,F=u*x-d*y,P=f*x-d*p,z=v*P-M*F+A*L+w*C-_*I+g*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*P-l*F+h*L)*W,t[1]=(n*F-i*P-r*L)*W,t[2]=(y*g-p*_+x*w)*W,t[3]=(f*_-u*g-d*w)*W,t[4]=(l*C-a*P-h*I)*W,t[5]=(e*P-n*C+r*I)*W,t[6]=(p*A-m*g-x*M)*W,t[7]=(c*g-f*A+d*M)*W,t[8]=(a*F-o*C+h*S)*W,t[9]=(i*C-e*F-r*S)*W,t[10]=(m*_-y*A+x*v)*W,t[11]=(u*A-c*_-d*v)*W,t[12]=(o*I-a*L-l*S)*W,t[13]=(e*L-i*I+n*S)*W,t[14]=(y*M-m*w-p*v)*W,t[15]=(c*w-u*M+f*v)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,m=r*u,y=a*c,p=a*u,x=o*u,v=l*h,M=l*c,A=l*u,w=i.x,_=i.y,g=i.z;return n[0]=(1-(y+x))*w,n[1]=(d+A)*w,n[2]=(m-M)*w,n[3]=0,n[4]=(d-A)*_,n[5]=(1-(f+x))*_,n[6]=(p+v)*_,n[7]=0,n[8]=(m+M)*g,n[9]=(p-v)*g,n[10]=(1-(f+y))*g,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ms.set(n[0],n[1],n[2]).length(),o=Ms.set(n[4],n[5],n[6]).length(),l=Ms.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ui.copy(this);let h=1/a,c=1/o,u=1/l;return Ui.elements[0]*=h,Ui.elements[1]*=h,Ui.elements[2]*=h,Ui.elements[4]*=c,Ui.elements[5]*=c,Ui.elements[6]*=c,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ai,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Ai)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Tr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ai,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Ai)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Tr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Co.prototype.isMatrix4=!0;var qt=Co,Ms=new D,Ui=new qt,im=new D(0,0,0),nm=new D(1,1,1),Dn=new D,Ma=new D,fi=new D,Nu=new qt,Uu=new ai,sn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,Fu=new D,bs=new ai,fn=new qt,ba=new D,fr=new D,rm=new D,am=new ai,ku=new D(1,0,0),Ou=new D(0,1,0),Bu=new D(0,0,1),zu={type:"added"},om={type:"removed"},Ss={type:"childadded",child:null},ph={type:"childremoved",child:null},mh=!0,gh=!0,zi=class s extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new sn,i=new ai,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qt},normalMatrix:{value:new kt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=mh,this.matrixWorldAutoUpdate=gh,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(Ou,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(Ou,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(fr,ba,this.up):fn.lookAt(ba,fr,this.up),this.quaternion.setFromRotationMatrix(fn),n&&(fn.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(fn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),ph.child=t,this.dispatchEvent(ph),ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gh=t}};zi.DEFAULT_UP=new D(0,1,0);var ze=class extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,i),x=this._getHandJoint(h,y);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,m=.005;h.inputState.pinching&&f>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ts={h:0,s:0,l:0};function xh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=xc(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=pi){function i(r){r!==void 0&&parseFloat(r)<1&&Et("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Et("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Et("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){let i=Jf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Et("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return Qt.workingToColorSpace(Ke.copy(this),t),Math.round($t(Ke.r*255,0,255))*65536+Math.round($t(Ke.g*255,0,255))*256+Math.round($t(Ke.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ke.copy(this),e);let i=Ke.r,n=Ke.g,r=Ke.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=pi){Qt.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,i=Ke.g,n=Ke.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ts),Fi.s===0&&(Fi.h=ts.h),ts.s===0&&(ts.h=Fi.h);let i=Mr(Fi.h,ts.h,e),n=Mr(Fi.s,ts.s,e),r=Mr(Fi.l,ts.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Nt;Nt.NAMES=Jf;var rs=class extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new D,dn=new D,yh=new D,pn=new D,ws=new D,Ts=new D,Vu=new D,vh=new D,_h=new D,Mh=new D,bh=new Zt,Sh=new Zt,wh=new Zt,Cr=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ki.subVectors(t,e),n.cross(ki);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ki.subVectors(n,e),dn.subVectors(i,e),yh.subVectors(t,e);let a=ki.dot(ki),o=ki.dot(dn),l=ki.dot(yh),h=dn.dot(dn),c=dn.dot(yh),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,m=(a*c-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(a,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Sh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(t,e,i,n){return ki.subVectors(i,e),dn.subVectors(t,e),ki.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),ki.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ws.subVectors(n,i),Ts.subVectors(r,i),vh.subVectors(t,i);let l=ws.dot(vh),h=Ts.dot(vh);if(l<=0&&h<=0)return e.copy(i);_h.subVectors(t,n);let c=ws.dot(_h),u=Ts.dot(_h);if(c>=0&&u<=c)return e.copy(n);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(ws,a);Mh.subVectors(t,r);let d=ws.dot(Mh),m=Ts.dot(Mh);if(m>=0&&d<=m)return e.copy(r);let y=d*h-l*m;if(y<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(i).addScaledVector(Ts,o);let p=c*m-d*u;if(p<=0&&u-c>=0&&d-m>=0)return Vu.subVectors(r,n),o=(u-c)/(u-c+(d-m)),e.copy(n).addScaledVector(Vu,o);let x=1/(p+y+f);return a=y*x,o=f*x,e.copy(i).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sa.copy(i.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),wa.subVectors(this.max,dr),As.subVectors(t.a,dr),Es.subVectors(t.b,dr),Cs.subVectors(t.c,dr),!Th(hm,As,Es,Cs,wa)))return!1;Nn.subVectors(Es,As),Un.subVectors(Cs,Es),es.subVectors(As,Cs);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-es.z,es.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,es.z,0,-es.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-es.y,es.x,0];return Th(e,As,Es,Cs,wa)?(Ta.crossVectors(Nn,Un),e=[Ta.x,Ta.y,Ta.z],Th(e,As,Es,Cs,wa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new D,new D,new D,new D,new D,new D,new D,new D],Oi=new D,Sa=new gi,As=new D,Es=new D,Cs=new D,Nn=new D,Un=new D,es=new D,dr=new D,wa=new D,Ta=new D,is=new D,hm=[1,0,0,0,1,0,0,0,1];function Th(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){is.fromArray(s,r);let o=n.x*Math.abs(is.x)+n.y*Math.abs(is.y)+n.z*Math.abs(is.z),l=t.dot(is),h=e.dot(is),c=i.dot(is);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Le=new D,Aa=new Vt,cm=0,re=class extends nn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}};var Rr=class extends re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ir=class extends re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends re{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=new gi,pr=new D,Ah=new D,Ei=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):um.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(pr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Ah)),this.expandByPoint(pr.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,Ti=new qt,Eh=new zi,Rs=new D,di=new gi,mr=new gi,Ki=new D,Ea=new D,Ca=new D,Re=class s extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Up(t)?Ir:Rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,di.min),Ca.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ea.addVectors(di.min,mr.min),Ca.addVectors(di.max,mr.max),di.expandByPoint(Ea),di.expandByPoint(Ca)):(di.expandByPoint(mr.min),di.expandByPoint(mr.max))}di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ki.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ki.fromBufferAttribute(o,h),l&&(Rs.fromBufferAttribute(t,h),Ki.add(Rs)),n=Math.max(n,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new re(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new D,l[I]=new D;let c=new D,u=new D,f=new D,d=new Vt,m=new Vt,y=new Vt,p=new D,x=new D;function v(I,C,L){h[I]=h[C]=h[L]=1,c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,L),d.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,L),u.sub(c),f.sub(c),m.sub(d),y.sub(d);let F=1/(m.x*y.y-y.x*m.y);isFinite(F)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(F),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(F),o[I].add(p),o[C].add(p),o[L].add(p),l[I].add(x),l[C].add(x),l[L].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,C=M.length;I<C;++I){let L=M[I],F=L.start,P=L.count;for(let z=F,W=Math.min(t.count,F+P);z<W;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let A=new D,w=new D,_=new D,g=new D;function S(I){_.fromBufferAttribute(n,I),g.copy(_);let C=o[I];A.copy(C),A.sub(_.multiplyScalar(_.dot(C))).normalize(),A.lengthSq()===0&&(Math.abs(g.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(g,A).normalize()),w.crossVectors(g,C);let F=w.dot(l[I])<0?-1:1;a.setXYZW(I,A.x,A.y,A.z,F)}for(let I=0,C=i.count;I<C;++I)h[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new D,r=new D,a=new D,o=new D,l=new D,h=new D,c=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*c;for(let x=0;x<c;x++)f[m++]=h[d++]}return new re(f,c,u)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ch=new D,dm=new D,pm=new kt,Bi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ch.subVectors(i,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ch),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),n=this.coplanarPoint(Ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,as=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=$s,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=us,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Et(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Et(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gn=new D,Rh=new D,Ra=new D,Ia=new D,Gs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Rh.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(Rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ra),o=Ia.dot(this.direction),l=-Ia.dot(Ra),h=Ia.lengthSq(),c=Math.abs(1-a*a),u,f,d,m;if(c>0)if(u=a*l-o,f=a*o-l,m=r*c,u>=0)if(f>=-m)if(f<=m){let y=1/c;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Rh).addScaledVector(Ra,f),d}intersectSphere(t,e){if(t.radius<0)return null;gn.subVectors(t.center,this.origin);let i=gn.dot(this.direction),n=gn.dot(gn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,n=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,n=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,y=e.y-a.y,p=e.z-a.z,x=i.x-a.x,v=i.y-a.y,M=i.z-a.z,A=Math.abs(l),w=Math.abs(h),_=Math.abs(c),g,S,I,C,L,F,P,z,W,Z,V,K;if(A>=w&&A>=_?(I=l,F=u,W=m,K=x,l>=0?(g=h,S=c,C=f,L=d,P=y,z=p,Z=v,V=M):(g=c,S=h,C=d,L=f,P=p,z=y,Z=M,V=v)):w>=_?(I=h,F=f,W=y,K=v,h>=0?(g=c,S=l,C=d,L=u,P=p,z=m,Z=M,V=x):(g=l,S=c,C=u,L=d,P=m,z=p,Z=x,V=M)):(I=c,F=d,W=p,K=M,c>=0?(g=l,S=h,C=u,L=f,P=m,z=y,Z=x,V=v):(g=h,S=l,C=f,L=u,P=y,z=m,Z=v,V=x)),I===0)return null;let H=g/I,j=S/I,mt=1/I,xt=C-H*F,zt=L-j*F,$=P-H*W,ht=z-j*W,yt=Z-H*K,Tt=V-j*K,ut=yt*ht-Tt*$,Ft=xt*Tt-zt*yt,Se=$*zt-ht*xt;if(n){if(ut<0||Ft<0||Se<0)return null}else if((ut<0||Ft<0||Se<0)&&(ut>0||Ft>0||Se>0))return null;let Rt=ut+Ft+Se;if(Rt===0)return null;let ne=mt*(ut*F+Ft*W+Se*K);return(Rt>0?ne<0:ne>0)?null:this.at(ne/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lo=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new qt,ns=new Gs,Pa=new Ei,Hu=new D,La=new D,Da=new D,Na=new D,Wu=new D,Xu=new D,qu=new D,Ua=new Vt,Fa=new Vt,ka=new Vt,Ih=new Zt,Oa=new Zt,Yu=new D,Ba=new D,te=class extends zi{constructor(t=new Re,e=new lo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Oa.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=l[h];u!==0&&(Ih.fromBufferAttribute(a[h],e),o?Oa.addScaledVector(Ih,u):Oa.addScaledVector(Ih.sub(i),u))}i.add(Oa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Pa.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Pa,Hu)===null||ns.origin.distanceToSquared(Hu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Gu),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let p=f[m],x=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let A=v,w=M;A<w;A+=3){let _=o.getX(A),g=o.getX(A+1),S=o.getX(A+2);n=za(this,x,t,i,h,c,u,_,g,S),n&&(n.faceIndex=Math.floor(A/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=m,x=y;p<x;p+=3){let v=o.getX(p),M=o.getX(p+1),A=o.getX(p+2);n=za(this,a,t,i,h,c,u,v,M,A),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let p=f[m],x=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let A=v,w=M;A<w;A+=3){let _=A,g=A+1,S=A+2;n=za(this,x,t,i,h,c,u,_,g,S),n&&(n.faceIndex=Math.floor(A/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=m,x=y;p<x;p+=3){let v=p,M=p+1,A=p+2;n=za(this,a,t,i,h,c,u,v,M,A),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function gm(s,t,e,i,n,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Vn,o),l===null)return null;Ba.copy(o),Ba.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Ba);return h<e.near||h>e.far?null:{distance:h,point:Ba.clone(),object:s}}function za(s,t,e,i,n,r,a,o,l,h){s.getVertexAttribute("position",o,La),s.getVertexAttribute("position",l,Da),s.getVertexAttribute("position",h,Na);let c=gm(s,t,e,i,La,Da,Na,Yu);if(c){let u=new D;Cr.getBarycoord(Yu,La,Da,Na,u),n&&(s.getVertexAttribute("uv",o,Ua),s.getVertexAttribute("uv",l,Fa),s.getVertexAttribute("uv",h,ka),c.uv=new Vt().addScaledVector(Ua,u.x).addScaledVector(Fa,u.y).addScaledVector(ka,u.z)),r&&(s.getVertexAttribute("uv1",o,Ua),s.getVertexAttribute("uv1",l,Fa),s.getVertexAttribute("uv1",h,ka),c.uv1=new Vt().addScaledVector(Ua,u.x).addScaledVector(Fa,u.y).addScaledVector(ka,u.z)),a&&(s.getVertexAttribute("normal",o,Wu),s.getVertexAttribute("normal",l,Xu),s.getVertexAttribute("normal",h,qu),c.normal=new D().addScaledVector(Wu,u.x).addScaledVector(Xu,u.y).addScaledVector(qu,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new D,materialIndex:0};Cr.getNormal(La,Da,Na,f.normal),c.face=f,c.barycoord=u}return c}var gr=new Zt,$u=new Zt,Zu=new Zt,Ju=new Zt,xr=new Zt,Va=new D,Ph=new Ei,Ku=new qt,Lh=new Gs,Pr=class extends te{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Va),this.boundingSphere.expandByPoint(Va)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ph.copy(this.boundingSphere),Ph.applyMatrix4(n),t.ray.intersectsSphere(Ph)!==!1&&(Ku.copy(n).invert(),Lh.copy(t.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&Lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Lh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(xr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,xr),i.x=xr.x,i.y=xr.y,i.z=xr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Zt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Df?this.bindMatrixInverse.copy(this.bindMatrix).invert():Et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;$u.fromBufferAttribute(n.attributes.skinIndex,t),Zu.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(gr.copy(e),e.set(0,0,0,0)):(gr.set(e.x,e.y,e.z,1),e.set(0,0,0)),gr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Zu.getComponent(r);if(a!==0){let o=$u.getComponent(r);Ju.copy(gr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Ju,a)}}return e.isVector4&&(e.w=gr.w),e.applyMatrix4(this.bindMatrixInverse)}},Hs=class extends zi{constructor(){super(),this.isBone=!0,this.type="Bone"}},yn=class extends ni{constructor(t=null,e=1,i=1,n,r,a,o,l,h=_e,c=_e,u,f){super(null,a,o,l,h,c,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ju=new qt,xm=new qt,Lr=class s{constructor(t=[],e=[]){this.uuid=ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:xm;ju.multiplyMatrices(o,e[r]),ju.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new yn(e,t,t,li,oi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(Et("Skeleton: No bone found with UUID:",r),a=new Hs),this.bones.push(a),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},Vi=class extends re{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new qt,Qu=new qt,Ga=[],tf=new gi,ym=new qt,yr=new te,vr=new Ei,vn=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),tf.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Is),vr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Is),Qu.multiplyMatrices(i,Is),yr.matrixWorld=Qu,yr.raycast(t,Ga);for(let a=0,o=Ga.length;a<o;a++){let l=Ga[a];l.instanceId=r,l.object=this,e.push(l)}Ga.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(n*this.count),n,this.count,js,oi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ss=new Ei,vm=new Vt(.5,.5),Ha=new D,os=class{constructor(t=new Bi,e=new Bi,i=new Bi,n=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],y=r[9],p=r[10],x=r[11],v=r[12],M=r[13],A=r[14],w=r[15];if(n[0].setComponents(h-a,d-c,x-m,w-v).normalize(),n[1].setComponents(h+a,d+c,x+m,w+v).normalize(),n[2].setComponents(h+o,d+u,x+y,w+M).normalize(),n[3].setComponents(h-o,d-u,x-y,w-M).normalize(),i)n[4].setComponents(l,f,p,A).normalize(),n[5].setComponents(h-l,d-f,x-p,w-A).normalize();else if(n[4].setComponents(h-l,d-f,x-p,w-A).normalize(),e===Ai)n[5].setComponents(h+l,d+f,x+p,w+A).normalize();else if(e===Tr)n[5].setComponents(l,f,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=vm.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ha.x=n.normal.x>0?t.max.x:t.min.x,Ha.y=n.normal.y>0?t.max.y:t.min.y,Ha.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new qt,ho=class s{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new os),i[n].setFromProjectionMatrix(ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new os),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Dr=class extends ni{constructor(t=[],e=Mn,i,n,r,a,o,l,h,c){super(t,e,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends ni{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends ni{constructor(t,e,i=Gi,n,r,a,o=_e,l=_e,h,c=en,u=1){if(c!==en&&c!==an)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends _n{constructor(t,e=Gi,i=Mn,n,r,a=_e,o=_e,l,h=en){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ws=class s extends Re{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(u,2));function m(y,p,x,v,M,A,w,_,g,S,I){let C=A/g,L=w/S,F=A/2,P=w/2,z=_/2,W=g+1,Z=S+1,V=0,K=0,H=new D;for(let j=0;j<Z;j++){let mt=j*L-P;for(let xt=0;xt<W;xt++){let zt=xt*C-F;H[y]=zt*v,H[p]=mt*M,H[x]=z,h.push(H.x,H.y,H.z),H[y]=0,H[p]=0,H[x]=_>0?1:-1,c.push(H.x,H.y,H.z),u.push(xt/g),u.push(1-j/S),V+=1}}for(let j=0;j<S;j++)for(let mt=0;mt<g;mt++){let xt=f+mt+W*j,zt=f+mt+W*(j+1),$=f+(mt+1)+W*(j+1),ht=f+(mt+1)+W*j;l.push(xt,zt,ht),l.push(zt,$,ht),K+=6}o.addGroup(d,K,I),d+=K,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var co=class s extends Re{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),h(i),c(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new D,A=new D,w=new D;for(let _=0;_<e.length;_+=3)d(e[_+0],M),d(e[_+1],A),d(e[_+2],w),l(M,A,w,v)}function l(v,M,A,w){let _=w+1,g=[];for(let S=0;S<=_;S++){g[S]=[];let I=v.clone().lerp(A,S/_),C=M.clone().lerp(A,S/_),L=_-S;for(let F=0;F<=L;F++)F===0&&S===_?g[S][F]=I:g[S][F]=I.clone().lerp(C,F/L)}for(let S=0;S<_;S++)for(let I=0;I<2*(_-S)-1;I++){let C=Math.floor(I/2);I%2===0?(f(g[S][C+1]),f(g[S+1][C]),f(g[S][C])):(f(g[S][C+1]),f(g[S+1][C+1]),f(g[S+1][C]))}}function h(v){let M=new D;for(let A=0;A<r.length;A+=3)M.x=r[A+0],M.y=r[A+1],M.z=r[A+2],M.normalize().multiplyScalar(v),r[A+0]=M.x,r[A+1]=M.y,r[A+2]=M.z}function c(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let A=p(v)/2/Math.PI+.5,w=x(v)/Math.PI+.5;a.push(A,1-w)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],A=a[v+2],w=a[v+4],_=Math.max(M,A,w),g=Math.min(M,A,w);_>.9&&g<.1&&(M<.2&&(a[v+0]+=1),A<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let A=v*3;M.x=t[A+0],M.y=t[A+1],M.z=t[A+2]}function m(){let v=new D,M=new D,A=new D,w=new D,_=new Vt,g=new Vt,S=new Vt;for(let I=0,C=0;I<r.length;I+=9,C+=6){v.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),A.set(r[I+6],r[I+7],r[I+8]),_.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),w.copy(v).add(M).add(A).divideScalar(3);let L=p(w);y(_,C+0,v,L),y(g,C+2,M,L),y(S,C+4,A,L)}}function y(v,M,A,w){w<0&&v.x===1&&(a[M]=v.x-1),A.x===0&&A.z===0&&(a[M]=w/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var uo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let c=i[n],f=i[n+1]-c,d=(a-c)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Vt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,n=[],r=[],a=[],o=new D,l=new qt;for(let d=0;d<=t;d++){let m=d/t;n[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($t(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(n[m],d*m)),a[m].crossVectors(n[m],r[m])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function vc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,n(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var nf=new D,sf=new D,Dh=new vc,Nh=new vc,Uh=new vc,kr=class extends uo{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%r]:(sf.subVectors(n[0],n[1]).add(n[0]),h=sf);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?c=n[(o+2)%r]:(nf.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(c),d);y<1e-4&&(y=1),m<1e-4&&(m=y),p<1e-4&&(p=y),Dh.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,m,y,p),Nh.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,m,y,p),Uh.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,m,y,p)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),Nh.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),Uh.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return i.set(Dh.calc(l),Nh.calc(l),Uh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Xs=class s extends co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ci=class s extends Re{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,f=e/l,d=[],m=[],y=[],p=[];for(let x=0;x<c;x++){let v=x*f-a;for(let M=0;M<h;M++){let A=M*u-r;m.push(A,-v,0),y.push(0,0,1),p.push(M/o),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let M=v+h*x,A=v+h*(x+1),w=v+1+h*(x+1),_=v+1+h*x;d.push(M,A,_),d.push(A,w,_)}this.setIndex(d),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Or=class s extends Re{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new D,f=new D,d=[],m=[],y=[],p=[];for(let x=0;x<=i;x++){let v=[],M=x/i,A=a+M*o,w=t*Math.cos(A),_=Math.sqrt(t*t-w*w),g=0;x===0&&a===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let I=S/e,C=n+I*r;u.x=-_*Math.cos(C),u.y=w,u.z=_*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(I+g,1-M),v.push(h++)}c.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let M=c[x][v+1],A=c[x][v],w=c[x+1][v],_=c[x+1][v+1];(x!==0||a>0)&&d.push(M,A,_),(x!==i-1||l<Math.PI)&&d.push(A,w,_)}this.setIndex(d),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(y,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class s extends Re{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],h=[],c=[],u=[],f=new D,d=new D,m=new D;for(let y=0;y<=i;y++){let p=a+y/i*o;for(let x=0;x<=n;x++){let v=x/n*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),h.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(d,f).normalize(),c.push(m.x,m.y,m.z),u.push(x/n),u.push(y/i)}}for(let y=1;y<=i;y++)for(let p=1;p<=n;p++){let x=(n+1)*y+p-1,v=(n+1)*(y-1)+p-1,M=(n+1)*(y-1)+p,A=(n+1)*y+p;l.push(x,v,A),l.push(v,M,A)}this.setIndex(l),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ps(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(rf(n))n.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(rf(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Qe(s){let t={};for(let e=0;e<s.length;e++){let i=ps(s[e]);for(let n in i)t[n]=i[n]}return t}function rf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _m(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _c(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Kf={clone:ps,merge:Qe},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ps(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var On=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends On{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,o=2*e-i;break;case zh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=t,l=2*i-e;break;case zh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(n-e),y=m*m,p=y*m,x=-f*p+2*f*y-f*m,v=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*m+1,M=(-1-d)*p+(1.5+d)*y+.5*m,A=d*p-d*y;for(let w=0;w!==o;++w)r[w]=x*a[c+w]+v*a[h+w]+M*a[l+w]+A*a[u+w];return r}},xo=class extends On{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},yo=class extends On{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends On{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(i-e)/(n-e),y=1-m;for(let p=0;p!==o;++p)r[p]=a[h+p]*y+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let y=a[h+m],p=a[l+m],x=d*f+m*2,v=u[x],M=u[x+1],A=t*f+m*2,w=c[A],_=c[A+1],g=wm(i,e,v,w,n);r[m]=jf(g,y,M,_,p)}return r}};function jf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Sm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function wm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=jf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Sm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Wa(t.settings)&&(i.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Et("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Wa(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Wa(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&kp(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Pt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===$a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let y=e[u+m];if(y!==e[f+m]||y!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Wa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function af(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function of(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=so;var Bn=class extends xi{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=br;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="color";var Mo=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}};Mo.prototype.ValueTypeName="number";var bo=class extends On{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)ai.slerpFlat(r,0,a,h-o,a,h,l);return r}},Br=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends xi{constructor(t,e,i){super(t,e,i)}};zn.prototype.ValueTypeName="string";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=br;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends xi{constructor(t,e,i,n){super(t,e,i,n)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],m=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new wo,To=class{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=new D,qa=new ai,ji=new D,zr=class extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,qa,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xa,qa,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,ji.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Fn=new D,lf=new Vt,hf=new Vt,qe=class extends zr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,lf,hf),e.subVectors(hf,lf)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ao=class extends zr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ls=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ls=-90,Ds=1,qs=class extends zi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new qe(Ls,Ds,t,e);n.layers=this.layers,this.add(n);let r=new qe(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new qe(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new qe(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new qe(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let h=new qe(Ls,Ds,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Eo=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Tm=new RegExp("["+Mc+"]","g"),bc="[^"+Mc+"]",Am="[^"+Mc.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",bc),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Pm=new RegExp("^"+Em+Cm+Rm+Im+"$"),Lm=["material","materials","bones","map"],Ya=["__proto__","constructor","prototype"],Vh=class{constructor(t,e,i){let n=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ya.includes(i)||Ya.includes(e.objectIndex)||Ya.includes(n)||Ya.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Vh;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U1=new Float32Array(1);var cf=new qt,Vr=class{constructor(t,e,i=0,n=1/0){this.ray=new Gs(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Pt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(t,e=!0,i=[]){return Gh(t,this,i,e),i.sort(uf),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Gh(t[n],this,i,e);return i.sort(uf),i}};function uf(s,t){return s.distance-t.distance}function Gh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Gh(r[a],t,e,!0)}}var Cc=class Cc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Cc.prototype.isMatrix2=!0;var Hh=Cc;function Sc(s,t,e,i){let n=Dm(i);switch(e){case hc:return s*t;case js:return s*t/n.components*n.byteLength;case Do:return s*t/n.components*n.byteLength;case Hn:return s*t*2/n.components*n.byteLength;case No:return s*t*2/n.components*n.byteLength;case cc:return s*t*3/n.components*n.byteLength;case li:return s*t*4/n.components*n.byteLength;case Uo:return s*t*4/n.components*n.byteLength;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ko:case Bo:return Math.max(s,16)*Math.max(t,8)/4;case Fo:case Oo:return Math.max(s,8)*Math.max(t,8)/2;case zo:case Vo:case Ho:case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Go:case Zr:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case al:case ol:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Jr:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(s){switch(s){case je:case rc:return{byteLength:1,components:1};case Ks:case ac:case Hi:return{byteLength:2,components:1};case Po:case Lo:return{byteLength:2,components:4};case Gi:case Io:case oi:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Md(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Um(s){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,c,u),l.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=s.HALF_FLOAT;else if(c instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,h,c){let u=h.array,f=h.updateRanges;if(s.bindBuffer(c,l),f.length===0)s.bufferSubData(c,0,u);else{f.sort(n);let d=0;for(let m=1;m<f.length;m++){let y=f[d],p=f[m];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,y=f.length;m<y;m++){let p=f[m];s.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,E0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,D0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,N0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,_g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Qg=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,ix=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nx=`#define PHONG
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
}`,sx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rx=`#define STANDARD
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
}`,ax=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ox=`#define TOON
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
}`,lx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,hx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,fx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,dx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Fm,alphahash_pars_fragment:km,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Vm,aomap_fragment:Gm,aomap_pars_fragment:Hm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:$m,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:i0,color_pars_vertex:n0,color_vertex:s0,common:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:c0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:E0,envmap_vertex:x0,fog_vertex:y0,fog_pars_vertex:v0,fog_fragment:_0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:R0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:N0,lights_fragment_maps:U0,lights_fragment_end:F0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:H0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:$0,morphcolor_vertex:Z0,morphnormal_vertex:J0,morphtarget_pars_vertex:K0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ig,normal_vertex:ng,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:hg,packing:cg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:yg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Sg,skinnormal_vertex:wg,specularmap_fragment:Tg,specularmap_pars_fragment:Ag,tonemapping_fragment:Eg,tonemapping_pars_fragment:Cg,transmission_fragment:Rg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ng,background_vert:Ug,background_frag:Fg,backgroundCube_vert:kg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:Vg,depth_frag:Gg,distance_vert:Hg,distance_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:$g,meshbasic_vert:Zg,meshbasic_frag:Jg,meshlambert_vert:Kg,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:ix,meshphong_vert:nx,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ax,meshtoon_vert:ox,meshtoon_frag:lx,points_vert:hx,points_frag:cx,shadow_vert:ux,shadow_frag:fx,sprite_vert:dx,sprite_frag:px},ia=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Dr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ws(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:hs});r.uniforms.tEquirect.value=e;let a=new te(n,r),o=e.minFilter;return e.minFilter===bn&&(e.minFilter=Ve),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new te(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Mn||t.mapping===Gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ml(s,t,e){return new ia(s,{minFilter:bn,generateMipmaps:t,type:Hi,colorSpace:Sr,depthBuffer:e})}function tr(s,t,e){return new Me({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:si,blending:hs,depthTest:!1,depthWrite:!1})}function td(s){return tr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ed(s){return tr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mx=256,id=256,gx=512,Pc=class{constructor(t){this._cubeMapGenerator=new pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(jr(6/r),16),mx),o=Math.min(2*a,id),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ml(a,!1,!1),i.texture.minFilter=Ve);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Mn||t.mapping===Gn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jr(n),id),gx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xx(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var pt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},ln={basic:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Qe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Qe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Qe([pt.points,pt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Qe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Qe([pt.common,pt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Qe([pt.sprite,pt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:Qe([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:Qe([pt.lights,pt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ln.physical={uniforms:Qe([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var fl={r:0,b:0,g:0},yx=new qt,bd=new kt;bd.set(-1,0,0,0,1,0,0,0,1);function vx(s,t,e,i,n,r){let a=new Nt(0),o=n===!0?0:1,l,h,c=null,u=0,f=null,d=new WeakMap,m=null;function y(w){let _=w.isScene===!0?w.background:null;if(_&&_.isTexture){let g=_.mapping;(g===Mn||g===Gn||g===Hr||g===Wr)&&w.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=p(w):_=t.get(_)}return _}function p(w){let _=w.background,g=d.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(w,g));let S=w.backgroundBlurriness;if(g.texture!==_||g.version!==_.pmremVersion||g.blurriness!==S){let I=_.image;if(!(I&&(_.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Pc(s)),g.renderTarget=m.fromTexture(_,S,g.renderTarget),g.texture!==_&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),_.addEventListener("dispose",g.onTextureDispose),g.texture=_),g.version=_.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(w){let _=!1,g=y(w);g===null?M(a,o):g&&g.isColor&&(M(g,1),_=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,_){let g=y(_);g&&g.isCubeTexture?(h===void 0&&(h=new te(new Ws(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:ps(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(_.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bd),h.material.toneMapped=Qt.getTransfer(g.colorSpace)!==oe,(c!==g||u!==g.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,c=g,u=g.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new te(new Ci(2,2),new Me({name:"BackgroundMaterial",uniforms:ps(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(g.colorSpace)!==oe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||u!==g.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,c=g,u=g.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,_){w.getRGB(fl,_c(s)),e.buffers.color.setClear(fl.r,fl.g,fl.b,_,r)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),o=_,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:x,addToRenderList:v,dispose:A}}function _x(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(L,F,P,z,W){let Z=!1,V=u(L,z,P,F);r!==V&&(r=V,h(r.object)),Z=d(L,z,P,W),Z&&m(L,z,P,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,A(L,F,P,z),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function h(L){return s.bindVertexArray(L)}function c(L){return s.deleteVertexArray(L)}function u(L,F,P,z){let W=z.wireframe===!0,Z=i[F.id];Z===void 0&&(Z={},i[F.id]=Z);let V=L.isInstancedMesh===!0?L.id:0,K=Z[V];K===void 0&&(K={},Z[V]=K);let H=K[P.id];H===void 0&&(H={},K[P.id]=H);let j=H[W];return j===void 0&&(j=f(l()),H[W]=j),j}function f(L){let F=[],P=[],z=[];for(let W=0;W<e;W++)F[W]=0,P[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:z,object:L,attributes:{},index:null}}function d(L,F,P,z){let W=r.attributes,Z=F.attributes,V=0,K=P.getAttributes();for(let H in K)if(K[H].location>=0){let mt=W[H],xt=Z[H];if(xt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(xt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(xt=L.instanceColor)),mt===void 0||mt.attribute!==xt||xt&&mt.data!==xt.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function m(L,F,P,z){let W={},Z=F.attributes,V=0,K=P.getAttributes();for(let H in K)if(K[H].location>=0){let mt=Z[H];mt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(mt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(mt=L.instanceColor));let xt={};xt.attribute=mt,mt&&mt.data&&(xt.data=mt.data),W[H]=xt,V++}r.attributes=W,r.attributesNum=V,r.index=z}function y(){let L=r.newAttributes;for(let F=0,P=L.length;F<P;F++)L[F]=0}function p(L){x(L,0)}function x(L,F){let P=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;P[L]=1,z[L]===0&&(s.enableVertexAttribArray(L),z[L]=1),W[L]!==F&&(s.vertexAttribDivisor(L,F),W[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let P=0,z=F.length;P<z;P++)F[P]!==L[P]&&(s.disableVertexAttribArray(P),F[P]=0)}function M(L,F,P,z,W,Z,V){V===!0?s.vertexAttribIPointer(L,F,P,W,Z):s.vertexAttribPointer(L,F,P,z,W,Z)}function A(L,F,P,z){y();let W=z.attributes,Z=P.getAttributes(),V=F.defaultAttributeValues;for(let K in Z){let H=Z[K];if(H.location>=0){let j=W[K];if(j===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let mt=j.normalized,xt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let $=zt.buffer,ht=zt.type,yt=zt.bytesPerElement,Tt=ht===s.INT||ht===s.UNSIGNED_INT||j.gpuType===Io;if(j.isInterleavedBufferAttribute){let ut=j.data,Ft=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Se=j.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Rt=0;Rt<H.locationSize;Rt++)x(H.location+Rt,ut.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)p(H.location+Rt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Rt=0;Rt<H.locationSize;Rt++)M(H.location+Rt,xt/H.locationSize,ht,mt,Ft*yt,(Se+xt/H.locationSize*Rt)*yt,Tt)}else{if(j.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)x(H.location+ut,j.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ut=0;ut<H.locationSize;ut++)M(H.location+ut,xt/H.locationSize,ht,mt,xt*yt,xt/H.locationSize*ut*yt,Tt)}}else if(V!==void 0){let mt=V[K];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(H.location,mt);break;case 3:s.vertexAttrib3fv(H.location,mt);break;case 4:s.vertexAttrib4fv(H.location,mt);break;default:s.vertexAttrib1fv(H.location,mt)}}}}v()}function w(){I();for(let L in i){let F=i[L];for(let P in F){let z=F[P];for(let W in z){let Z=z[W];for(let V in Z)c(Z[V].object),delete Z[V];delete z[W]}}delete i[L]}}function _(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let P in F){let z=F[P];for(let W in z){let Z=z[W];for(let V in Z)c(Z[V].object),delete Z[V];delete z[W]}}delete i[L.id]}function g(L){for(let F in i){let P=i[F];for(let z in P){let W=P[z];if(W[L.id]===void 0)continue;let Z=W[L.id];for(let V in Z)c(Z[V].object),delete Z[V];delete W[L.id]}}}function S(L){for(let F in i){let P=i[F],z=L.isInstancedMesh===!0?L.id:0,W=P[z];if(W!==void 0){for(let Z in W){let V=W[Z];for(let K in V)c(V[K].object),delete V[K];delete W[Z]}delete P[z],Object.keys(P).length===0&&delete i[F]}}}function I(){C(),a=!0,r!==n&&(r=n,h(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function Mx(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let f=0;for(let d=0;d<c;d++)f+=h[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(g){return!(g!==li&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==je&&g!==oi&&!S&&i.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Et("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:A,maxSamples:w,samples:_}}function Sx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Bi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,x=s.get(u);if(!n||m===null||m.length===0||r&&!p)r?c(null):h();else{let v=r?0:i,M=v*4,A=x.clippingState||null;l.value=A,A=c(m,f,M,d);for(let w=0;w!==M;++w)A[w]=e[w];x.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,d,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let x=d+y*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<x)&&(p=new Float32Array(x));for(let M=0,A=d;M!==y;++M,A+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var nd=256,wx=3,Tx=20,Sd=256,wd=16,Ax=3,Ex=new D,Cx=new Nt,gl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Ex}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Cx));let p=new qs(i,n,c);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=y,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nd,jr(t))}_fromTexture(t,e){t.mapping===Mn||t.mapping===Gn?this._setSize(t.image.length===0?nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ml(t,!1,!1),i=Math.log2(t)-wx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ml(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Ix());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Ax)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Px());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Rx(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ix(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Px(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Hr||d===Wr)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new ia(m.height);return y.fromEquirectangularTexture(s,f),t.set(f,y),f.addEventListener("dispose",h),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Hr||d===Wr,y=d===Mn||d===Gn;if(m||y){let p=e.get(f),x=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new gl(s)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return m&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new gl(s)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function o(f,d){return d===Hr?f.mapping=Mn:d===Wr&&(f.mapping=Gn),f}function l(f){let d=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&d++;return d===m}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Dx(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&tn("WebGLRenderer: "+i+" extension not supported."),n}}}function Nx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(m=>delete n[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete n[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function c(m){let y=m.attributes;for(let p in y)t.update(y[p],s.ARRAY_BUFFER)}function u(m){let y=m.index,p=m.attributes.position,x=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,M=p.count>=65535?Ir:Rr,A=new M(Math.ceil(v/3)*6,1),w=A.array;if(y!==null){let g=y.array;x=y.version;for(let S=0,I=0;S<v;S+=3){let C=g[S+0],L=g[S+1],F=g[S+2];w[I++]=C,w[I++]=L,w[I++]=L,w[I++]=F,w[I++]=F,w[I++]=C}}else{x=p.version;for(let g=0,S=0;g<v;g+=3){let I=g+0,C=g+1,L=g+2;w[S++]=I,w[S++]=C,w[S++]=C,w[S++]=L,w[S++]=L,w[S++]=I}}A.version=x;let _=r.get(m);_&&t.remove(_),r.set(m,A)}function f(m){let y=r.get(m);if(y){let p=m.index;p!==null&&y.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in n){let y=n[m].deref();y!==void 0&&l(y)}}return{get:h,update:c,getWireframeAttribute:f,dispose:d}}function Ux(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function h(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function c(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Fx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function kx(s,t,e){let i=new WeakMap,n=new Zt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=i.get(o);if(f===void 0||f.count!==u){let I=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),y===!0&&(M=3);let A=o.attributes.position.count*M,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let _=new Float32Array(A*w*4*u),g=new Er(_,A,w,u);g.type=oi,g.needsUpdate=!0;let S=M*4;for(let C=0;C<u;C++){let L=p[C],F=x[C],P=v[C],z=A*w*4*C;for(let W=0;W<L.count;W++){let Z=W*S;d===!0&&(n.fromBufferAttribute(L,W),_[z+Z+0]=n.x,_[z+Z+1]=n.y,_[z+Z+2]=n.z,_[z+Z+3]=0),m===!0&&(n.fromBufferAttribute(F,W),_[z+Z+4]=n.x,_[z+Z+5]=n.y,_[z+Z+6]=n.z,_[z+Z+7]=0),y===!0&&(n.fromBufferAttribute(P,W),_[z+Z+8]=n.x,_[z+Z+9]=n.y,_[z+Z+10]=n.z,_[z+Z+11]=P.itemSize===4?n.w:1)}}f={count:u,texture:g,size:new Vt(A,w)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<h.length;y++)d+=h[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ox(s,t,e,i,n){let r=new WeakMap;function a(h){let c=n.render.frame,u=h.geometry,f=t.get(h,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Bx={[Jh]:"LINEAR_TONE_MAPPING",[Kh]:"REINHARD_TONE_MAPPING",[jh]:"CINEON_TONE_MAPPING",[Qh]:"ACES_FILMIC_TONE_MAPPING",[ec]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function zx(s,t,e,i,n,r){let a=new mi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Re;c.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new te(c,u),d=new Ao(-1,1,1,-1,0,1),m=null,y=null,p=!1,x,v=null,M=[],A=!1,w=performance.now();this.setSize=function(_,g){a.setSize(_,g),o!==null&&o.setSize(_,g),l!==null&&l.setSize(_,g);for(let S=0;S<M.length;S++){let I=M[S];I.setSize&&I.setSize(_,g)}},this.setEffects=function(_){M=_,A=M.length>0&&M[0].isRenderPass===!0;let g=a.width,S=a.height;M.length>0&&o===null&&(o=new mi(g,S,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new mi(g,S,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&M.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new _n(g,S),r===!0&&(h.format=an,h.type=fs)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<M.length;C++){let L=M[C];L.setSize&&L.setSize(g,S),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(_,g){if(p||_.toneMapping===rn&&M.length===0)return!1;if(v=g,g!==null){let S=g.width,I=g.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return A===!1&&_.setRenderTarget(a),x=_.toneMapping,_.toneMapping=rn,!0},this.hasRenderPass=function(){return A},this.end=function(_){_.toneMapping=x,p=!0;let g=performance.now(),S=(g-w)/1e3;w=g;let I=a,C=o;for(let L=0;L<M.length;L++){let F=M[L];F.enabled!==!1&&(F.render(_,C,I,S),F.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(m!==_.outputColorSpace||y!==_.toneMapping){m=_.outputColorSpace,y=_.toneMapping,u.defines={},Qt.getTransfer(m)===oe&&(u.defines.SRGB_TRANSFER="");let L=Bx[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,_.setRenderTarget(v),_.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Td=new ni,Ad=new _n(1,1),Ed=new Ur(1),Cd=new Er,Rd=new oo,Id=new Dr,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),ld=new Float32Array(4);function er(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=sd[n];if(r===void 0&&(r=new Float32Array(n),sd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ke(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Oe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function yl(s,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Vx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2fv(this.addr,t),Oe(e,t)}}function Hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;s.uniform3fv(this.addr,t),Oe(e,t)}}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4fv(this.addr,t),Oe(e,t)}}function Xx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;ld.set(i),s.uniformMatrix2fv(this.addr,!1,ld),Oe(e,i)}}function qx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;od.set(i),s.uniformMatrix3fv(this.addr,!1,od),Oe(e,i)}}function Yx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ke(e,i))return;ad.set(i),s.uniformMatrix4fv(this.addr,!1,ad),Oe(e,i)}}function $x(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2iv(this.addr,t),Oe(e,t)}}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3iv(this.addr,t),Oe(e,t)}}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4iv(this.addr,t),Oe(e,t)}}function jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;s.uniform2uiv(this.addr,t),Oe(e,t)}}function ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;s.uniform3uiv(this.addr,t),Oe(e,t)}}function ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;s.uniform4uiv(this.addr,t),Oe(e,t)}}function vl(s){return s.version===0&&(s.compareFunction=pc,s.needsUpdate=!0),s}function iy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=vl(Ad):r=Td,e.setTexture2D(t||r,n)}function ny(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Rd,n)}function sy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vl(Ed):r=Id,e.setTextureCube(t||r,n)}function ry(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Cd,n)}function ay(s){switch(s){case 5126:return Vx;case 35664:return Gx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return jx;case 36294:return Qx;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(s,t){s.uniform1fv(this.addr,t)}function ly(s,t){let e=er(t,this.size,2);s.uniform2fv(this.addr,e)}function hy(s,t){let e=er(t,this.size,3);s.uniform3fv(this.addr,e)}function cy(s,t){let e=er(t,this.size,4);s.uniform4fv(this.addr,e)}function uy(s,t){let e=er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fy(s,t){let e=er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function dy(s,t){let e=er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function py(s,t){s.uniform1iv(this.addr,t)}function my(s,t){s.uniform2iv(this.addr,t)}function gy(s,t){s.uniform3iv(this.addr,t)}function xy(s,t){s.uniform4iv(this.addr,t)}function yy(s,t){s.uniform1uiv(this.addr,t)}function vy(s,t){s.uniform2uiv(this.addr,t)}function _y(s,t){s.uniform3uiv(this.addr,t)}function My(s,t){s.uniform4uiv(this.addr,t)}function by(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=vl(Ad):a=Td;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Sy(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Rd,r[a])}function wy(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=vl(Ed):a=Id;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Ty(s,t,e){let i=this.cache,n=t.length,r=yl(e,n);ke(i,r)||(s.uniform1iv(this.addr,r),Oe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function Ay(s){switch(s){case 5126:return oy;case 35664:return ly;case 35665:return hy;case 35666:return cy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return vy;case 36295:return _y;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}var Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ay(e.type)}},Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ay(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Rc=/(\w+)(\])?(\[|\.)?/g;function hd(s,t){s.seq.push(t),s.map[t.id]=t}function Ey(s,t,e){let i=s.name,n=i.length;for(Rc.lastIndex=0;;){let r=Rc.exec(i),a=Rc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){hd(e,h===void 0?new Lc(o,s,t):new Dc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Nc(o),hd(e,u)),e=u}}}var Qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ey(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function cd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Cy=37297,Ry=0;function Iy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ud=new kt;function Py(s){Qt._getMatrix(ud,Qt.workingColorSpace,s);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case wr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function fd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Iy(s.getShaderSource(t),o)}else return r}function Ly(s,t){let e=Py(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[Jh]:"Linear",[Kh]:"Reinhard",[jh]:"Cineon",[Qh]:"ACESFilmic",[ec]:"AgX",[ic]:"Neutral",[tc]:"Custom"};function Ny(s,t){let e=Dy[t];return e===void 0?(Et("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new D;function Uy(){Qt.getLuminanceCoefficients(dl);let s=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function ky(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Oy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ea(s){return s!==""}function dd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(By,zy)}function zy(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uc(e)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(s){return s.replace(Vy,Gy)}function Gy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function gd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Hy={[Gr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Wy(s){return Hy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[Gn]:"ENVMAP_MODE_REFRACTION"};function qy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Pf]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function $y(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[s.combine]||"ENVMAP_BLENDING_NONE"}function Zy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=qy(e),u=$y(e),f=Fy(e),d=ky(r),m=n.createProgram(),y,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ea).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(y=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rn?"#define TONE_MAPPING":"",e.toneMapping!==rn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==rn?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Uy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ea).join(`
`)),a=Uc(a),a=dd(a,e),a=pd(a,e),o=Uc(o),o=dd(o,e),o=pd(o,e),a=md(a),o=md(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=x+y+a,M=x+p+o,A=cd(n,n.VERTEX_SHADER,v),w=cd(n,n.FRAGMENT_SHADER,M);n.attachShader(m,A),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function _(C){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(m)||"",F=n.getShaderInfoLog(A)||"",P=n.getShaderInfoLog(w)||"",z=L.trim(),W=F.trim(),Z=P.trim(),V=!0,K=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,A,w);else{let H=fd(n,A,"vertex"),j=fd(n,w,"fragment");Pt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+H+`
`+j)}else z!==""?Et("WebGLProgram: Program Info Log:",z):(W===""||Z==="")&&(K=!1);K&&(C.diagnostics={runnable:V,programLog:z,vertexShader:{log:W,prefix:y},fragmentShader:{log:Z,prefix:p}})}n.deleteShader(A),n.deleteShader(w),g=new Qs(n,m),S=Oy(n,m)}let g;this.getUniforms=function(){return g===void 0&&_(this),g};let S;this.getAttributes=function(){return S===void 0&&_(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(m,Cy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=w,this}var Jy=0,Fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kc(t),e.set(t,i)),i}},kc=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function Ky(s){return s===Hn||s===Zr||s===Jr}function jy(s,t,e,i,n,r){let a=new zs,o=new Fc,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function m(g,S,I,C,L,F){let P=C.fog,z=L.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||W,Z),K=f[g.type],H=i.precision;g.precision!==null&&(H=i.getMaxPrecision(g.precision),H!==g.precision&&Et("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=j!==void 0?j.length:0,xt=0;z.morphAttributes.position!==void 0&&(xt=1),z.morphAttributes.normal!==void 0&&(xt=2),z.morphAttributes.color!==void 0&&(xt=3);let zt,$,ht,yt;if(K){let dt=ln[K];zt=dt.vertexShader,$=dt.fragmentShader}else{zt=g.vertexShader,$=g.fragmentShader;let dt=o.getVertexShaderStage(g),Xt=o.getFragmentShaderStage(g);o.update(g,dt,Xt),ht=dt.id,yt=Xt.id}let Tt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,Se=L.isBatchedMesh===!0,Rt=!!g.map,ne=!!g.matcap,le=!!V,Kt=le&&V.isPMREMTexture===!0,We=!!g.aoMap,we=!!g.lightMap,Mi=!!g.bumpMap&&g.wireframe===!1,me=!!g.normalMap,Li=!!g.displacementMap,Xe=!!g.emissiveMap,ui=!!g.metalnessMap,bi=!!g.roughnessMap,Si=g.anisotropy>0,U=g.clearcoat>0,wi=g.diffuseRoughness>0,ge=g.dispersion>0,xe=g.retroreflectivity>0,rt=g.iridescence>0,Ue=g.sheen>0,Lt=g.transmission>0,Ot=Si&&!!g.anisotropyMap,E=U&&!!g.clearcoatMap,b=U&&!!g.clearcoatNormalMap,k=U&&!!g.clearcoatRoughnessMap,Q=wi&&!!g.diffuseRoughnessMap,J=rt&&!!g.iridescenceMap,nt=rt&&!!g.iridescenceThicknessMap,at=Ue&&!!g.sheenColorMap,q=Ue&&!!g.sheenRoughnessMap,Y=!!g.specularMap,st=!!g.specularColorMap,vt=!!g.specularIntensityMap,R=Lt&&!!g.transmissionMap,X=Lt&&!!g.thicknessMap,tt=!!g.gradientMap,it=!!g.alphaMap,ct=g.alphaTest>0,ft=!!g.alphaHash,Dt=!!g.extensions,et=rn;g.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(et=s.toneMapping);let Ht=Kt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,wt={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:zt,fragmentShader:$,defines:g.defines,customVertexShaderID:ht,customFragmentShaderID:yt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Se,batchingColor:Se&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:ne,envMap:le,envMapMode:le&&V.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Ht.length-1:null,envMapSize:Kt?Ht[0].width:null,aoMap:We,lightMap:we,bumpMap:Mi,normalMap:me,displacementMap:Li,emissiveMap:Xe,normalMapObjectSpace:me&&g.normalMapType===Ff,normalMapTangentSpace:me&&g.normalMapType===uc,packedNormalMap:me&&g.normalMapType===uc&&Ky(g.normalMap.format),metalnessMap:ui,roughnessMap:bi,anisotropy:Si,anisotropyMap:Ot,clearcoat:U,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:wi,diffuseRoughnessMap:Q,dispersion:ge,retroreflection:xe,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:nt,sheen:Ue,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:vt,transmission:Lt,transmissionMap:R,thicknessMap:X,gradientMap:tt,opaque:g.transparent===!1&&g.blending===$s&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:ct,alphaHash:ft,combine:g.combine,mapUv:Rt&&d(g.map.channel),aoMapUv:We&&d(g.aoMap.channel),lightMapUv:we&&d(g.lightMap.channel),bumpMapUv:Mi&&d(g.bumpMap.channel),normalMapUv:me&&d(g.normalMap.channel),displacementMapUv:Li&&d(g.displacementMap.channel),emissiveMapUv:Xe&&d(g.emissiveMap.channel),metalnessMapUv:ui&&d(g.metalnessMap.channel),roughnessMapUv:bi&&d(g.roughnessMap.channel),anisotropyMapUv:Ot&&d(g.anisotropyMap.channel),clearcoatMapUv:E&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:at&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(g.sheenRoughnessMap.channel),specularMapUv:Y&&d(g.specularMap.channel),specularColorMapUv:st&&d(g.specularColorMap.channel),specularIntensityMapUv:vt&&d(g.specularIntensityMap.channel),transmissionMapUv:R&&d(g.transmissionMap.channel),thicknessMapUv:X&&d(g.thicknessMap.channel),alphaMapUv:it&&d(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(me||Si),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Rt||it),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&me===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:xt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Qt.getTransfer(g.map.colorSpace)===oe,decodeVideoTextureEmissive:Xe&&g.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(g.emissiveMap.colorSpace)===oe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===De,flipSided:g.side===si,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&g.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let S=f[g.type],I;if(S){let C=ln[S];I=Kf.clone(C.uniforms)}else I=g.uniforms;return I}function M(g,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new Zy(s,S,g,n),h.push(I),c.set(S,I)),I}function A(g){if(--g.usedTimes===0){let S=h.indexOf(g);h[S]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:v,acquireProgram:M,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:_}}function Qy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function tv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,y,p,x){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:x},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=a(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=p,v.group=x),t++,v}function l(f,d,m,y,p,x,v){v.reversedDepth===!0&&(p=-p);let M=o(f,d,m,y,p,x);m.transmission>0?i.push(M):m.transparent===!0?n.push(M):e.push(M)}function h(f,d,m,y,p,x){let v=o(f,d,m,y,p,x);m.transmission>0?i.unshift(v):m.transparent===!0?n.unshift(v):e.unshift(v)}function c(f,d){e.length>1&&e.sort(f||tv),i.length>1&&i.sort(d||xd),n.length>1&&n.sort(d||xd)}function u(){for(let f=t,d=s.length;f<d;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function ev(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new yd,s.set(i,[a])):n>=r.length?(a=new yd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function iv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var sv=0;function rv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function av(s){let t=new iv,e=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new D,r=new qt,a=new qt;function o(h){let c=0,u=0,f=0,d=0,m=0,y=0,p=0,x=0,v=0,M=0,A=0,w=0,_=0,g=0,S=0,I=0;h.sort(rv);for(let L=0,F=h.length;L<F;L++){let P=h[L],z=P.color,W=P.intensity,Z=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Hn?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=z.r*W,u+=z.g*W,f+=z.b*W;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=V;let mt=H.getViewportCount();for(let xt=0;xt<mt;xt++)i.sunShadowMatrix[y+xt]=H.getMatrix(xt),i.sunShadowCascade[y+xt]=H._cascadeData[xt];y+=mt,m++}i.sun[d]=K,d++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=K,p++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(z).multiplyScalar(W),K.distance=Z,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[v]=K;let H=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,H.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=H.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=V,g++}v++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(z).multiplyScalar(W),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=K,M++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[x]=j,i.pointShadowMap[x]=V,i.pointShadowMatrix[x]=P.shadow.matrix,_++}i.point[x]=K,x++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(W),K.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[A]=K,A++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==A||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==_||C.numSpotShadows!==g||C.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=M,i.point.length=x,i.hemi.length=A,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=p,C.pointLength=x,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=A,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=_,C.numSpotShadows=g,C.numSpotMaps=S,i.version=sv++)}function l(h,c){let u=0,f=0,d=0,m=0,y=0,p=0,x=c.matrixWorldInverse;for(let v=0,M=h.length;v<M;v++){let A=h[v];if(A.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(x),u++}else if(A.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(x),f++}else if(A.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(A.matrixWorld),n.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(x),m++}else if(A.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(A.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(x),d++}else if(A.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:o,setupView:l,state:i}}function vd(s){let t=new av(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function ov(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new vd(s),t.set(n,[o])):r>=a.length?(o=new vd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],uv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],_d=new qt,ta=new D,Ic=new D;function fv(s,t,e){let i=new os,n=new Vt,r=new Vt,a=new Zt,o=new po,l=new mo,h={},c=e.maxTextureSize,u={[Vn]:si,[si]:Vn,[De]:De},f=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Re;m.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new te(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let x=this.type;this.render=function(_,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;this.type===pf&&(Et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gr);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),F=s.state;F.setBlending(hs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=x!==this.type;P&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=_.length;z<W;z++){let Z=_[z],V=Z.shadow;if(V===void 0){Et("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let K=V.getFrameExtents();n.multiply(K),r.copy(V.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/K.x),n.x=r.x*K.x,V.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/K.y),n.y=r.y*K.y,V.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=H,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ys){if(Z.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new mi(n.x,n.y,{format:Hn,type:Hi,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new _n(n.x,n.y,oi),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=en,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=_e,V.map.depthTexture.magFilter=_e}else Z.isPointLight?(V.map=new ia(n.x),V.map.depthTexture=new Ur(n.x,Gi)):(V.map=new mi(n.x,n.y),V.map.depthTexture=new _n(n.x,n.y,Gi)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=en,this.type===Gr?(V.map.depthTexture.compareFunction=H?dc:fc,V.map.depthTexture.minFilter=Ve,V.map.depthTexture.magFilter=Ve):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=_e,V.map.depthTexture.magFilter=_e);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,S);let mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let xt=0;xt<j;xt++){let zt=V.getCamera(xt);if(Z.isPointLight){let $=V.camera,ht=V.matrix,yt=Z.distance||$.far;yt!==$.far&&($.far=yt,$.updateProjectionMatrix()),ta.setFromMatrixPosition(Z.matrixWorld),$.position.copy(ta),Ic.copy($.position),Ic.add(cv[xt]),$.up.copy(uv[xt]),$.lookAt(Ic),$.updateMatrixWorld(),ht.makeTranslation(-ta.x,-ta.y,-ta.z),_d.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V._frustum.setFromProjectionMatrix(_d,$.coordinateSystem,$.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,xt),s.clear();else{xt===0&&(s.setRenderTarget(V.map),s.clear());let $=V.getViewport(xt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}i=V.getFrustum(xt),A(g,S,zt,Z,mt,this.type)}V.isPointLightShadow!==!0&&this.type===Ys&&v(V,S),V.needsUpdate=!1}x=this.type,p.needsUpdate=!1,s.setRenderTarget(I,C,L)};function v(_,g){let S=t.update(y);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new mi(n.x,n.y,{format:Hn,type:Hi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(g,null,S,f,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(g,null,S,d,y,null)}function M(_,g,S,I){let C=null,L=S.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=C.uuid,P=g.uuid,z=h[F];z===void 0&&(z={},h[F]=z);let W=z[P];W===void 0&&(W=C.clone(),z[P]=W,g.addEventListener("dispose",w)),C=W}if(C.visible=g.visible,C.wireframe=g.wireframe,I===Ys?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=S}return C}function A(_,g,S,I,C,L){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&L===Ys)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,_.matrixWorld);let z=t.update(_),W=_.material;if(Array.isArray(W)){let Z=z.groups;for(let V=0,K=Z.length;V<K;V++){let H=Z[V],j=W[H.materialIndex];if(j&&j.visible){let mt=M(_,j,I,L);_.onBeforeShadow(s,_,g,S,z,mt,H),s.renderBufferDirect(S,null,z,mt,_,H),_.onAfterShadow(s,_,g,S,z,mt,H)}}}else if(W.visible){let Z=M(_,W,I,L);_.onBeforeShadow(s,_,g,S,z,Z,null),s.renderBufferDirect(S,null,z,Z,_,null),_.onAfterShadow(s,_,g,S,z,Z,null)}}let P=_.children;for(let z=0,W=P.length;z<W;z++)A(P[z],g,S,I,C,L)}function w(_){_.target.removeEventListener("dispose",w);for(let S in h){let I=h[S],C=_.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function dv(s,t){function e(){let R=!1,X=new Zt,tt=null,it=new Zt(0,0,0,0);return{setMask:function(ct){tt!==ct&&!R&&(s.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){R=ct},setClear:function(ct,ft,Dt,et,Ht){Ht===!0&&(ct*=et,ft*=et,Dt*=et),X.set(ct,ft,Dt,et),it.equals(X)===!1&&(s.clearColor(ct,ft,Dt,et),it.copy(X))},reset:function(){R=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let R=!1,X=!1,tt=null,it=null,ct=null;return{setReversed:function(ft){if(X!==ft){let Dt=t.get("EXT_clip_control");ft?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),X=ft;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ft){ft?ut(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(ft){tt!==ft&&!R&&(s.depthMask(ft),tt=ft)},setFunc:function(ft){if(X&&(ft=Yf[ft]),it!==ft){switch(ft){case Ja:s.depthFunc(s.NEVER);break;case Ka:s.depthFunc(s.ALWAYS);break;case ja:s.depthFunc(s.LESS);break;case Us:s.depthFunc(s.LEQUAL);break;case Qa:s.depthFunc(s.EQUAL);break;case to:s.depthFunc(s.GEQUAL);break;case eo:s.depthFunc(s.GREATER);break;case io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=ft}},setLocked:function(ft){R=ft},setClear:function(ft){ct!==ft&&(ct=ft,X&&(ft=1-ft),s.clearDepth(ft))},reset:function(){R=!1,tt=null,it=null,ct=null,X=!1}}}function n(){let R=!1,X=null,tt=null,it=null,ct=null,ft=null,Dt=null,et=null,Ht=null;return{setTest:function(wt){R||(wt?ut(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(wt){X!==wt&&!R&&(s.stencilMask(wt),X=wt)},setFunc:function(wt,dt,Xt){(tt!==wt||it!==dt||ct!==Xt)&&(s.stencilFunc(wt,dt,Xt),tt=wt,it=dt,ct=Xt)},setOp:function(wt,dt,Xt){(ft!==wt||Dt!==dt||et!==Xt)&&(s.stencilOp(wt,dt,Xt),ft=wt,Dt=dt,et=Xt)},setLocked:function(wt){R=wt},setClear:function(wt){Ht!==wt&&(s.clearStencil(wt),Ht=wt)},reset:function(){R=!1,X=null,tt=null,it=null,ct=null,ft=null,Dt=null,et=null,Ht=null}}}let r=new e,a=new i,o=new n,l={},h=new WeakMap,c={},u={},f={},d=new WeakMap,m=[],y=null,p=!1,x=null,v=null,M=null,A=null,w=null,_=null,g=null,S=new Nt(0,0,0),I=0,C=!1,L=null,F=null,P=null,z=null,W=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=K>=2);let j=null,mt={},xt=s.getParameter(s.SCISSOR_BOX),zt=s.getParameter(s.VIEWPORT),$=new Zt().fromArray(xt),ht=new Zt().fromArray(zt);function yt(R,X,tt,it){let ct=new Uint8Array(4),ft=s.createTexture();s.bindTexture(R,ft),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<tt;Dt++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(X+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ft}let Tt={};Tt[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Us),me(!1),Li(Wh),ut(s.CULL_FACE),we(hs);function ut(R){c[R]!==!0&&(s.enable(R),c[R]=!0)}function Ft(R){c[R]!==!1&&(s.disable(R),c[R]=!1)}function Se(R,X){return R===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===X&&f[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),f[s.DRAW_FRAMEBUFFER]=X,f[s.READ_FRAMEBUFFER]=X,!0):f[R]===X?!1:(s.bindFramebuffer(R,X),f[R]=X,!0)}function Rt(R){return R===s.FRAMEBUFFER&&(R=s.DRAW_FRAMEBUFFER),f[R]||null}function ne(R,X){let tt=m,it=!1;if(R){tt=d.get(X),tt===void 0&&(tt=[],d.set(X,tt));let ct=R.textures;if(tt.length!==ct.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let ft=0,Dt=ct.length;ft<Dt;ft++)tt[ft]=s.COLOR_ATTACHMENT0+ft;tt.length=ct.length,it=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,it=!0);it&&s.drawBuffers(tt)}function le(R){return y!==R?(s.useProgram(R),y=R,!0):!1}let Kt={[cs]:s.FUNC_ADD,[mf]:s.FUNC_SUBTRACT,[gf]:s.FUNC_REVERSE_SUBTRACT};Kt[xf]=s.MIN,Kt[yf]=s.MAX;let We={[vf]:s.ZERO,[Js]:s.ONE,[_f]:s.SRC_COLOR,[$h]:s.SRC_ALPHA,[Af]:s.SRC_ALPHA_SATURATE,[wf]:s.DST_COLOR,[bf]:s.DST_ALPHA,[Mf]:s.ONE_MINUS_SRC_COLOR,[us]:s.ONE_MINUS_SRC_ALPHA,[Tf]:s.ONE_MINUS_DST_COLOR,[Sf]:s.ONE_MINUS_DST_ALPHA,[Ef]:s.CONSTANT_COLOR,[Cf]:s.ONE_MINUS_CONSTANT_COLOR,[Rf]:s.CONSTANT_ALPHA,[If]:s.ONE_MINUS_CONSTANT_ALPHA};function we(R,X,tt,it,ct,ft,Dt,et,Ht,wt){if(R===hs){p===!0&&(Ft(s.BLEND),p=!1);return}if(p===!1&&(ut(s.BLEND),p=!0),R!==Zs){if(R!==x||wt!==C){if((v!==cs||w!==cs)&&(s.blendEquation(s.FUNC_ADD),v=cs,w=cs),wt)switch(R){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xh:s.blendFunc(s.ONE,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Pt("WebGLState: Invalid blending: ",R);break}else switch(R){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case qh:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",R);break}M=null,A=null,_=null,g=null,S.set(0,0,0),I=0,x=R,C=wt}return}ct=ct||X,ft=ft||tt,Dt=Dt||it,(X!==v||ct!==w)&&(s.blendEquationSeparate(Kt[X],Kt[ct]),v=X,w=ct),(tt!==M||it!==A||ft!==_||Dt!==g)&&(s.blendFuncSeparate(We[tt],We[it],We[ft],We[Dt]),M=tt,A=it,_=ft,g=Dt),(et.equals(S)===!1||Ht!==I)&&(s.blendColor(et.r,et.g,et.b,Ht),S.copy(et),I=Ht),x=R,C=!1}function Mi(R,X){R.side===De?Ft(s.CULL_FACE):ut(s.CULL_FACE);let tt=R.side===si;X&&(tt=!tt),me(tt),R.blending===$s&&R.transparent===!1?we(hs):we(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let it=R.stencilWrite;o.setTest(it),it&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ui(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function me(R){L!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),L=R)}function Li(R){R!==ff?(ut(s.CULL_FACE),R!==F&&(R===Wh?s.cullFace(s.BACK):R===df?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),F=R}function Xe(R){R!==P&&(V&&s.lineWidth(R),P=R)}function ui(R,X,tt){R?(ut(s.POLYGON_OFFSET_FILL),(z!==X||W!==tt)&&(z=X,W=tt,a.getReversed()&&(X=-X,tt=-tt),s.polygonOffset(X,tt))):Ft(s.POLYGON_OFFSET_FILL)}function bi(R){R?ut(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function Si(R){R===void 0&&(R=s.TEXTURE0+Z-1),j!==R&&(s.activeTexture(R),j=R)}function U(R,X,tt){tt===void 0&&(j===null?tt=s.TEXTURE0+Z-1:tt=j);let it=mt[tt];it===void 0&&(it={type:void 0,texture:void 0},mt[tt]=it),(it.type!==R||it.texture!==X)&&(j!==tt&&(s.activeTexture(tt),j=tt),s.bindTexture(R,X||Tt[R]),it.type=R,it.texture=X)}function wi(){let R=mt[j];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ge(){try{s.compressedTexImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function rt(){try{s.texSubImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function Ue(){try{s.texSubImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function E(){try{s.texStorage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function b(){try{s.texStorage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function k(){try{s.texImage2D(...arguments)}catch(R){Pt("WebGLState:",R)}}function Q(){try{s.texImage3D(...arguments)}catch(R){Pt("WebGLState:",R)}}function J(R){return u[R]!==void 0?u[R]:s.getParameter(R)}function nt(R,X){u[R]!==X&&(s.pixelStorei(R,X),u[R]=X)}function at(R){$.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function q(R){ht.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),ht.copy(R))}function Y(R,X){let tt=h.get(X);tt===void 0&&(tt=new WeakMap,h.set(X,tt));let it=tt.get(R);it===void 0&&(it=s.getUniformBlockIndex(X,R.name),s.uniformBlockBinding(X,it,it),tt.set(R,it))}function st(R,X,tt){let ct=h.get(X).get(R);l[ct]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},j=null,mt={},f={},l={},d=new WeakMap,m=[],y=null,p=!1,x=null,v=null,M=null,A=null,w=null,_=null,g=null,S=new Nt(0,0,0),I=0,C=!1,L=null,F=null,P=null,z=null,W=null,$.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ft,bindFramebuffer:Se,getBoundFramebuffer:Rt,drawBuffers:ne,useProgram:le,setBlending:we,setMaterial:Mi,setFlipSided:me,setCullFace:Li,setLineWidth:Xe,setPolygonOffset:ui,setScissorTest:bi,activeTexture:Si,bindTexture:U,unbindTexture:wi,compressedTexImage2D:ge,compressedTexImage3D:xe,texImage2D:k,texImage3D:Q,pixelStorei:nt,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:E,texStorage3D:b,texSubImage2D:rt,texSubImage3D:Ue,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ot,scissor:at,viewport:q,reset:vt}}function pv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Vt,c=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,y=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return p?new OffscreenCanvas(E,b):Ar("canvas")}function v(E,b,k){let Q=1,J=Ot(E);if((J.width>k||J.height>k)&&(Q=k/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let nt=Math.floor(Q*J.width),at=Math.floor(Q*J.height);f===void 0&&(f=x(nt,at));let q=b?x(nt,at):f;return q.width=nt,q.height=at,q.getContext("2d").drawImage(E,0,0,nt,at),Et("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+nt+"x"+at+")."),q}else return"data"in E&&Et("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function M(E){return E.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function A(E){s.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(E,b,k,Q,J,nt=!1){if(E!==null){if(s[E]!==void 0)return s[E];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let at;Q&&(at=t.get("EXT_texture_norm16"),at||Et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=b;if(b===s.RED&&(k===s.FLOAT&&(q=s.R32F),k===s.HALF_FLOAT&&(q=s.R16F),k===s.UNSIGNED_BYTE&&(q=s.R8),k===s.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),k===s.SHORT&&at&&(q=at.R16_SNORM_EXT)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.R8UI),k===s.UNSIGNED_SHORT&&(q=s.R16UI),k===s.UNSIGNED_INT&&(q=s.R32UI),k===s.BYTE&&(q=s.R8I),k===s.SHORT&&(q=s.R16I),k===s.INT&&(q=s.R32I)),b===s.RG&&(k===s.FLOAT&&(q=s.RG32F),k===s.HALF_FLOAT&&(q=s.RG16F),k===s.UNSIGNED_BYTE&&(q=s.RG8),k===s.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),k===s.SHORT&&at&&(q=at.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RG8UI),k===s.UNSIGNED_SHORT&&(q=s.RG16UI),k===s.UNSIGNED_INT&&(q=s.RG32UI),k===s.BYTE&&(q=s.RG8I),k===s.SHORT&&(q=s.RG16I),k===s.INT&&(q=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RGB8UI),k===s.UNSIGNED_SHORT&&(q=s.RGB16UI),k===s.UNSIGNED_INT&&(q=s.RGB32UI),k===s.BYTE&&(q=s.RGB8I),k===s.SHORT&&(q=s.RGB16I),k===s.INT&&(q=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),k===s.UNSIGNED_INT&&(q=s.RGBA32UI),k===s.BYTE&&(q=s.RGBA8I),k===s.SHORT&&(q=s.RGBA16I),k===s.INT&&(q=s.RGBA32I)),b===s.RGB&&(k===s.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),k===s.SHORT&&at&&(q=at.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),b===s.RGBA){let Y=nt?wr:Qt.getTransfer(J);k===s.FLOAT&&(q=s.RGBA32F),k===s.HALF_FLOAT&&(q=s.RGBA16F),k===s.UNSIGNED_BYTE&&(q=Y===oe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),k===s.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function g(E,b){let k;return E?b===null||b===Gi||b===fs?k=s.DEPTH24_STENCIL8:b===oi?k=s.DEPTH32F_STENCIL8:b===Ks&&(k=s.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gi||b===fs?k=s.DEPTH_COMPONENT24:b===oi?k=s.DEPTH_COMPONENT32F:b===Ks&&(k=s.DEPTH_COMPONENT16),k}function S(E,b){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==_e&&E.minFilter!==Ve?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function I(E){let b=new WeakRef(E);i.get(E).__ref=b,m.add(b),y.register(E,b,b)}function C(E){let b=i.get(E).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function L(E){P(E.target)}function F(E){z(E.target)}function P(E){E.removeEventListener("dispose",L),C(E),Z(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",F),C(E),K(E)}function W(){for(let E of m){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):P(b))}m.clear(),u.clear()}function Z(E){let b=i.get(E);if(b.__webglInit===void 0)return;let k=E.source,Q=d.get(k);if(Q){let J=Q[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(E),Object.keys(Q).length===0&&d.delete(k)}i.remove(E)}function V(E){let b=i.get(E);s.deleteTexture(b.__webglTexture);let k=E.source,Q=d.get(k);delete Q[b.__cacheKey],a.memory.textures--}function K(E){let b=i.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&P(k),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let nt=0;nt<b.__webglFramebuffer[J].length;nt++)s.deleteFramebuffer(b.__webglFramebuffer[J][nt]);else s.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)s.deleteFramebuffer(b.__webglFramebuffer[J]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Q=E.textures;for(let J=0,nt=Q.length;J<nt;J++){let at=i.get(Q[J]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(Q[J])}i.remove(E)}let H=0;function j(){H=0}function mt(){return H}function xt(E){H=E}function zt(){let E=H;return E>=n.maxTextures&&Et("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),H+=1,E}function $(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ht(E,b){let k=i.get(E);if(E.isVideoTexture&&Ue(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let Q=E.image;if(Q===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Et("WebGLRenderer: Texture marked for update but image is incomplete");else{we(k,E,b);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function yt(E,b){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){we(k,E,b);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function Tt(E,b){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){we(k,E,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function ut(E,b){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Mi(k,E,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let Ft={[Fs]:s.REPEAT,[Qi]:s.CLAMP_TO_EDGE,[no]:s.MIRRORED_REPEAT},Se={[_e]:s.NEAREST,[Ro]:s.NEAREST_MIPMAP_NEAREST,[sc]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[Nf]:s.LINEAR_MIPMAP_NEAREST,[bn]:s.LINEAR_MIPMAP_LINEAR},Rt={[Of]:s.NEVER,[pc]:s.ALWAYS,[Bf]:s.LESS,[fc]:s.LEQUAL,[zf]:s.EQUAL,[dc]:s.GEQUAL,[Vf]:s.GREATER,[Gf]:s.NOTEQUAL};function ne(E,b){let k=b.magFilter,Q=b.minFilter;if(b.type===oi&&b.format!==en&&b.format!==an&&t.has("OES_texture_float_linear")===!1&&((k!==_e||Q!==_e&&Q!==Ro)&&tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=_e,Q=Q!==_e&&Q!==Ve&&b.mipmaps.length>0?Ro:_e),s.texParameteri(E,s.TEXTURE_WRAP_S,Ft[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Ft[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Ft[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,Se[k]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,Se[Q]),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_e||b.minFilter!==sc&&b.minFilter!==bn||b.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function le(E,b){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",L),I(b));let Q=b.source,J=d.get(Q);J===void 0&&(J={},d.set(Q,J));let nt=$(b);if(nt!==E.__cacheKey){J[nt]===void 0&&(J[nt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[nt].usedTimes++;let at=J[E.__cacheKey];at!==void 0&&(J[E.__cacheKey].usedTimes--,at.usedTimes===0&&V(b)),E.__cacheKey=nt,E.__webglTexture=J[nt].texture}return k}function Kt(E,b,k){return Math.floor(Math.floor(E/k)/b)}function We(E,b,k,Q){let nt=E.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,k,Q,b.data);else{nt.sort((vt,R)=>vt.start-R.start);let at=0;for(let vt=1;vt<nt.length;vt++){let R=nt[at],X=nt[vt],tt=R.start+R.count,it=Kt(X.start,b.width,4),ct=Kt(R.start,b.width,4);X.start<=tt+1&&it===ct&&Kt(X.start+X.count-1,b.width,4)===it?R.count=Math.max(R.count,X.start+X.count-R.start):(++at,nt[at]=X)}nt.length=at+1;let q=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),st=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let vt=0,R=nt.length;vt<R;vt++){let X=nt[vt],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ct=tt%b.width,ft=Math.floor(tt/b.width),Dt=it,et=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(s.TEXTURE_2D,0,ct,ft,Dt,et,k,Q,b.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,st)}}function we(E,b,k){let Q=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=s.TEXTURE_3D);let J=le(E,b),nt=b.source;e.bindTexture(Q,E.__webglTexture,s.TEXTURE0+k);let at=i.get(nt);if(nt.version!==at.__version||J===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let et=Qt.getPrimaries(Qt.workingColorSpace),Ht=b.colorSpace===Sn?null:Qt.getPrimaries(b.colorSpace),wt=b.colorSpace===Sn||et===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Y=v(b.image,!1,n.maxTextureSize);Y=Lt(b,Y);let st=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),R=_(b.internalFormat,st,vt,b.normalized,b.colorSpace,b.isVideoTexture);ne(Q,b);let X,tt=b.mipmaps,it=b.isVideoTexture!==!0,ct=at.__version===void 0||J===!0,ft=nt.dataReady,Dt=S(b,Y);if(b.isDepthTexture)R=g(b.format===an,b.type),ct&&(it?e.texStorage2D(s.TEXTURE_2D,1,R,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,R,Y.width,Y.height,0,st,vt,null));else if(b.isDataTexture)if(tt.length>0){it&&ct&&e.texStorage2D(s.TEXTURE_2D,Dt,R,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)X=tt[et],it?ft&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,vt,X.data):e.texImage2D(s.TEXTURE_2D,et,R,X.width,X.height,0,st,vt,X.data);b.generateMipmaps=!1}else it?(ct&&e.texStorage2D(s.TEXTURE_2D,Dt,R,Y.width,Y.height),ft&&We(b,Y,st,vt)):e.texImage2D(s.TEXTURE_2D,0,R,Y.width,Y.height,0,st,vt,Y.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,R,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ht=tt.length;et<Ht;et++)if(X=tt[et],b.format!==li)if(st!==null)if(it){if(ft)if(b.layerUpdates.size>0){let wt=Sc(X.width,X.height,b.format,b.type);for(let dt of b.layerUpdates){let Xt=X.data.subarray(dt*wt/X.data.BYTES_PER_ELEMENT,(dt+1)*wt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,dt,X.width,X.height,1,st,Xt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,X.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,vt,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,R,X.width,X.height,Y.depth,0,st,vt,X.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{it&&ct&&e.texStorage2D(s.TEXTURE_2D,Dt,R,tt[0].width,tt[0].height);for(let et=0,Ht=tt.length;et<Ht;et++)X=tt[et],b.format!==li?st!==null?it?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(s.TEXTURE_2D,et,R,X.width,X.height,0,X.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ft&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,X.width,X.height,st,vt,X.data):e.texImage2D(s.TEXTURE_2D,et,R,X.width,X.height,0,st,vt,X.data)}else if(b.isDataArrayTexture)if(it){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,R,Y.width,Y.height,Y.depth),ft)if(b.layerUpdates.size>0){let et=Sc(Y.width,Y.height,b.format,b.type);for(let Ht of b.layerUpdates){let wt=Y.data.subarray(Ht*et/Y.data.BYTES_PER_ELEMENT,(Ht+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ht,Y.width,Y.height,1,st,vt,wt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,vt,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,st,vt,Y.data);else if(b.isData3DTexture)it?(ct&&e.texStorage3D(s.TEXTURE_3D,Dt,R,Y.width,Y.height,Y.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,vt,Y.data)):e.texImage3D(s.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,st,vt,Y.data);else if(b.isFramebufferTexture){if(ct)if(it)e.texStorage2D(s.TEXTURE_2D,Dt,R,Y.width,Y.height);else{let et=Y.width,Ht=Y.height;for(let wt=0;wt<Dt;wt++)e.texImage2D(s.TEXTURE_2D,wt,R,et,Ht,0,st,vt,null),et>>=1,Ht>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let et=s.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),u.add(b),et.onpaint=Xt=>{let Pe=Xt.changedElements;for(let Di of u)Pe.includes(Di.image)&&(Di.needsUpdate=!0)},et.requestPaint();return}let Ht;try{Ht=et.getElementImageDefaultSize(Y)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;et.requestPaint();return}let wt=Math.ceil(Ht.width),dt=Math.ceil(Ht.height);if(wt===0||dt===0)return;(ct||E.__width!==wt||E.__height!==dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,wt,dt,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=wt,E.__height=dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:wt,height:dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ct){let et=Ot(tt[0]);e.texStorage2D(s.TEXTURE_2D,Dt,R,et.width,et.height)}for(let et=0,Ht=tt.length;et<Ht;et++)X=tt[et],it?ft&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,st,vt,X):e.texImage2D(s.TEXTURE_2D,et,R,st,vt,X);b.generateMipmaps=!1}else if(it){if(ct){let et=Ot(Y);e.texStorage2D(s.TEXTURE_2D,Dt,R,et.width,et.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st,vt,Y)}else e.texImage2D(s.TEXTURE_2D,0,R,st,vt,Y);M(b)&&b.mipmapsAutoUpdate===!0&&A(Q),at.__version=nt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Mi(E,b,k){if(b.image.length!==6)return;let Q=le(E,b),J=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);let nt=i.get(J);if(J.version!==nt.__version||Q===!0){e.activeTexture(s.TEXTURE0+k);let at=Qt.getPrimaries(Qt.workingColorSpace),q=b.colorSpace===Sn?null:Qt.getPrimaries(b.colorSpace),Y=b.colorSpace===Sn||at===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=b.isCompressedTexture||b.image[0].isCompressedTexture,vt=b.image[0]&&b.image[0].isDataTexture,R=[];for(let dt=0;dt<6;dt++)!st&&!vt?R[dt]=v(b.image[dt],!0,n.maxCubemapSize):R[dt]=vt?b.image[dt].image:b.image[dt],R[dt]=Lt(b,R[dt]);let X=R[0],tt=r.convert(b.format,b.colorSpace),it=r.convert(b.type),ct=_(b.internalFormat,tt,it,b.normalized,b.colorSpace),ft=b.isVideoTexture!==!0,Dt=nt.__version===void 0||Q===!0,et=J.dataReady,Ht=S(b,X);ne(s.TEXTURE_CUBE_MAP,b);let wt;if(b.isDepthTexture){if(ct=g(b.format===an,b.type),Dt)if(ft)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let dt=0;dt<6;dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,X.width,X.height,0,tt,it,null)}else if(st){ft&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ct,X.width,X.height);for(let dt=0;dt<6;dt++){wt=R[dt].mipmaps;for(let Xt=0;Xt<wt.length;Xt++){let Pe=wt[Xt];b.format!==li?tt!==null?ft?et&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt,0,0,Pe.width,Pe.height,tt,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt,ct,Pe.width,Pe.height,0,Pe.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt,0,0,Pe.width,Pe.height,tt,it,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt,ct,Pe.width,Pe.height,0,tt,it,Pe.data)}}}else{if(wt=b.mipmaps,ft&&Dt){wt.length>0&&Ht++;let dt=Ot(R[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ct,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(vt){ft?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,R[dt].width,R[dt].height,tt,it,R[dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,R[dt].width,R[dt].height,0,tt,it,R[dt].data);for(let Xt=0;Xt<wt.length;Xt++){let Di=wt[Xt].image[dt].image;ft?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt+1,0,0,Di.width,Di.height,tt,it,Di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt+1,ct,Di.width,Di.height,0,tt,it,Di.data)}}else{ft?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,tt,it,R[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,ct,tt,it,R[dt]);for(let Xt=0;Xt<wt.length;Xt++){let Pe=wt[Xt];ft?et&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt+1,0,0,tt,it,Pe.image[dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Xt+1,ct,tt,it,Pe.image[dt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&A(s.TEXTURE_CUBE_MAP),nt.__version=J.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function me(E,b,k,Q,J,nt){let at=r.convert(k.format,k.colorSpace),q=r.convert(k.type),Y=_(k.internalFormat,at,q,k.normalized,k.colorSpace),st=i.get(b),vt=i.get(k);if(vt.__renderTarget=b,!st.__hasExternalTextures){let R=Math.max(1,b.width>>nt),X=Math.max(1,b.height>>nt);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,nt,Y,R,X,b.depth,0,at,q,null):e.texImage2D(J,nt,Y,R,X,0,at,q,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),rt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,J,vt.__webglTexture,0,xe(b)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,J,vt.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Li(E,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer){let Q=b.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,nt=g(b.stencilBuffer,J),at=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;rt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(b),nt,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(b),nt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,nt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,E)}else{let Q=b.textures;for(let J=0;J<Q.length;J++){let nt=Q[J],at=r.convert(nt.format,nt.colorSpace),q=r.convert(nt.type),Y=_(nt.internalFormat,at,q,nt.normalized,nt.colorSpace);rt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(b),Y,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(b),Y,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Y,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xe(E,b,k){let Q=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(b.depthTexture);J.__renderTarget=b;let nt=Q?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||nt.width!==b.width||nt.height!==b.height)&&(nt.width=b.width,nt.height=b.height,b.depthTexture.needsUpdate=!0),Q?ut(b.depthTexture,0):ht(b.depthTexture,0);let at=J.__webglTexture,q=xe(b),Y=Q?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,st=b.depthTexture.format===an?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===en)rt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else if(b.depthTexture.format===an)rt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,Y,at,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ui(E){let b=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=Q}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let Q=0;Q<6;Q++)Xe(b.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?Xe(b.__webglFramebuffer[0],E,0):Xe(b.__webglFramebuffer,E,0);else if(k){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=s.createRenderbuffer(),Li(b.__webglDepthbuffer[Q],E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,nt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Li(b.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function bi(E,b,k){let Q=i.get(E);b!==void 0&&me(Q.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&ui(E)}function Si(E){let b=E.texture,k=i.get(E),Q=i.get(b);E.addEventListener("dispose",F),I(E);let J=E.textures,nt=E.isWebGLCubeRenderTarget===!0,at=J.length>1;if(at||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=b.version,a.memory.textures++),nt){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let Y=0;Y<b.mipmaps.length;Y++)k.__webglFramebuffer[q][Y]=s.createFramebuffer()}else k.__webglFramebuffer[q]=s.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)k.__webglFramebuffer[q]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(at)for(let q=0,Y=J.length;q<Y;q++){let st=i.get(J[q]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&rt(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];k.__webglColorRenderbuffer[q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),vt=r.convert(Y.type),R=_(Y.internalFormat,st,vt,Y.normalized,Y.colorSpace,E.isXRRenderTarget===!0),X=xe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,R,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,k.__webglColorRenderbuffer[q])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Li(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),ne(s.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)me(k.__webglFramebuffer[q][Y],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else me(k.__webglFramebuffer[q],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(b)?A(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=J.length;q<Y;q++){let st=J[q],vt=i.get(st),R=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(R=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(R,vt.__webglTexture),ne(R,st),me(k.__webglFramebuffer,E,st,s.COLOR_ATTACHMENT0+q,R,0),M(st)&&A(R)}e.unbindTexture()}else{let q=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(q=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(q,Q.__webglTexture),ne(q,b),b.mipmaps.length>0)for(let Y=0;Y<b.mipmaps.length;Y++)me(k.__webglFramebuffer[Y],E,b,s.COLOR_ATTACHMENT0,q,Y);else me(k.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,q,0);M(b)?A(q):b.mipmaps.length>0&&s.texParameteri(q,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ui(E)}function U(E){let b=E.textures;for(let k=0,Q=b.length;k<Q;k++){let J=b[k];if(M(J)&&J.mipmapsAutoUpdate===!0){let nt=w(E),at=i.get(J).__webglTexture;e.bindTexture(nt,at),A(nt),e.unbindTexture()}}}let wi=[];function ge(E){if(E.samples>0){if(rt(E)===!1){let b=E.textures,k=E.width,Q=E.height,J=s.COLOR_BUFFER_BIT,nt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=i.get(E),q=b.length>1;if(q)for(let st=0;st<b.length;st++)e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<b.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=i.get(b[st]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,vt,0)}s.blitFramebuffer(0,0,k,Q,0,0,k,Q,J,s.NEAREST),l===!0&&(wi.length=0,wi.push(s.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&wi.push(nt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,wi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<b.length;st++){e.bindFramebuffer(s.FRAMEBUFFER,at.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let vt=i.get(b[st]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,at.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.TEXTURE_2D,vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function xe(E){return Math.min(n.maxSamples,E.samples)}function rt(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(E){let b=a.render.frame;c.get(E)!==b&&(c.set(E,b),E.update())}function Lt(E,b){let k=E.colorSpace,Q=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Sr&&k!==Sn&&(Qt.getTransfer(k)===oe?(Q!==li||J!==je)&&Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",k)),b}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=mt,this.setTextureUnits=xt,this.setTexture2D=ht,this.setTexture2DArray=yt,this.setTexture3D=Tt,this.setTextureCube=ut,this.rebindTextures=bi,this.setupRenderTarget=Si,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ui,this.setupFrameBufferTexture=me,this.useMultisampledRTT=rt,this.dispose=W}function mv(s,t){function e(i,n=Sn){let r,a=Qt.getTransfer(n);if(i===je)return s.UNSIGNED_BYTE;if(i===Po)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Lo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===lc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===rc)return s.BYTE;if(i===ac)return s.SHORT;if(i===Ks)return s.UNSIGNED_SHORT;if(i===Io)return s.INT;if(i===Gi)return s.UNSIGNED_INT;if(i===oi)return s.FLOAT;if(i===Hi)return s.HALF_FLOAT;if(i===hc)return s.ALPHA;if(i===cc)return s.RGB;if(i===li)return s.RGBA;if(i===en)return s.DEPTH_COMPONENT;if(i===an)return s.DEPTH_STENCIL;if(i===js)return s.RED;if(i===Do)return s.RED_INTEGER;if(i===Hn)return s.RG;if(i===No)return s.RG_INTEGER;if(i===Uo)return s.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===$r)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===ko||i===Oo||i===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Vo||i===Go||i===Ho||i===Wo||i===Zr||i===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zo||i===Vo)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Go)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ho)return r.COMPRESSED_R11_EAC;if(i===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zr)return r.COMPRESSED_RG11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qo||i===Yo||i===$o||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===il||i===nl||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ko)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===ol||i===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===al)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===cl||i===Jr||i===ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends nn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,m=null,y=typeof XRWebGLBinding<"u",p=new Oc,x={},v=e.getContextAttributes(),M=null,A=null,w=[],_=[],g=new Vt,S=null,I=null,C=new qe;C.viewport=new Zt;let L=new qe;L.viewport=new Zt;let F=[C,L],P=new Eo,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=w[$];return ht===void 0&&(ht=new Vs,w[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=w[$];return ht===void 0&&(ht=new Vs,w[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=w[$];return ht===void 0&&(ht=new Vs,w[$]=ht),ht.getHandSpace()};function Z($){let ht=_.indexOf($.inputSource);if(ht===-1)return;let yt=w[ht];yt!==void 0&&(yt.update($.inputSource,$.frame,h||a),yt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){n.removeEventListener("select",Z),n.removeEventListener("selectstart",Z),n.removeEventListener("selectend",Z),n.removeEventListener("squeeze",Z),n.removeEventListener("squeezestart",Z),n.removeEventListener("squeezeend",Z),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",K);for(let $=0;$<w.length;$++){let ht=_[$];ht!==null&&(_[$]=null,w[$].disconnect(ht))}z=null,W=null,p.reset();for(let $ in x)delete x[$];if(t.setRenderTarget(M),d=null,f=null,u=null,n=null,A=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",Z),n.addEventListener("selectstart",Z),n.addEventListener("selectend",Z),n.addEventListener("squeeze",Z),n.addEventListener("squeezestart",Z),n.addEventListener("squeezeend",Z),n.addEventListener("end",V),n.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Tt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?an:en,Tt=v.stencil?fs:Gi);let Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new mi(f.textureWidth,f.textureHeight,{format:li,type:je,depthTexture:new _n(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new mi(d.framebufferWidth,d.framebufferHeight,{format:li,type:je,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),zt.setContext(n),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K($){for(let ht=0;ht<$.removed.length;ht++){let yt=$.removed[ht],Tt=_.indexOf(yt);Tt>=0&&(_[Tt]=null,w[Tt].disconnect(yt))}for(let ht=0;ht<$.added.length;ht++){let yt=$.added[ht],Tt=_.indexOf(yt);if(Tt===-1){for(let Ft=0;Ft<w.length;Ft++)if(Ft>=_.length){_.push(yt),Tt=Ft;break}else if(_[Ft]===null){_[Ft]=yt,Tt=Ft;break}if(Tt===-1)break}let ut=w[Tt];ut&&ut.connect(yt)}}function H($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let ht=$.near,yt=$.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),P.near=L.near=C.near=ht,P.far=L.far=C.far=yt,(z!==P.near||W!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,W=P.far),P.layers.mask=$.layers.mask|6,C.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Tt=$.parent,ut=P.cameras;H(P,Tt);for(let Ft=0;Ft<ut.length;Ft++)H(ut[Ft],Tt);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),j($,P,Tt)};function j($,ht,yt){yt===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(yt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Os*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function($){return x[$]};let mt=null;function xt($,ht){if(c=ht.getViewerPose(h||a),m=ht,c!==null){let yt=c.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Tt=!1;yt.length!==P.cameras.length&&(P.cameras.length=0,Tt=!0);for(let Rt=0;Rt<yt.length;Rt++){let ne=yt[Rt],le=null;if(d!==null)le=d.getViewport(ne);else{let We=u.getViewSubImage(f,ne);le=We.viewport,Rt===0&&(t.setRenderTargetTextures(A,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(A))}let Kt=F[Rt];Kt===void 0&&(Kt=new qe,Kt.layers.enable(Rt),Kt.viewport=new Zt,F[Rt]=Kt),Kt.matrix.fromArray(ne.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ne.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(le.x,le.y,le.width,le.height),Rt===0&&(P.matrix.copy(Kt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Tt===!0&&P.cameras.push(Kt)}let ut=n.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let Rt=u.getDepthInformation(yt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,n.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let Rt=0;Rt<yt.length;Rt++){let ne=yt[Rt].camera;if(ne){let le=x[ne];le||(le=new Fr,x[ne]=le);let Kt=u.getCameraImage(ne);le.sourceTexture=Kt}}}}for(let yt=0;yt<w.length;yt++){let Tt=_[yt],ut=w[yt];Tt!==null&&ut!==void 0&&ut.update(Tt,ht,h||a)}mt&&mt($,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),m=null}let zt=new Md;zt.setAnimationLoop(xt),this.setAnimationLoop=function($){mt=$},this.dispose=function(){}}},yv=new qt,Pd=new kt;Pd.set(-1,0,0,0,1,0,0,0,1);function vv(s,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,_c(s)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function n(p,x,v,M,A){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),u(p,x)):x.isMeshPhongMaterial?(r(p,x),c(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),f(p,x),x.isMeshPhysicalMaterial&&d(p,x,A)):x.isMeshMatcapMaterial?(r(p,x),m(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),y(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?l(p,x,v,M):x.isSpriteMaterial?h(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===si&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===si&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let v=t.get(x),M=v.envMap,A=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(A)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pd),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,v,M){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*v,p.scale.value=M*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function u(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function f(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,v){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===si&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,x){x.matcap&&(p.matcap.value=x.matcap)}function y(p,x){let v=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _v(s,t,e,i){let n={},r={};function a(v,M){let A=M.program;i.uniformBlockBinding(v,A,n[v.id])}function o(v,M){let A=n[v.id];A===void 0&&(m(v),A=l(v),n[v.id]=A,v.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(v,w);let _=t.render.frame;r[v.id]!==_&&(h(v),r[v.id]=_)}function l(v){let M=s.createBuffer(),A=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function h(v){let M=n[v.id],A=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let _=0,g=A.length;_<g;_++){let S=A[_];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)c(S[I],_,I,w);else c(S,_,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(v,M,A,w){if(f(v,M,A,w)===!0){let _=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){let C=g[I],L=y(C,!0);u(C,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,v.__data)}}function u(v,M,A){typeof v=="number"||typeof v=="boolean"?M[A]=v:v.isMatrix3?(M[A]=v.elements[0],M[A+1]=v.elements[1],M[A+2]=v.elements[2],M[A+3]=0,M[A+4]=v.elements[3],M[A+5]=v.elements[4],M[A+6]=v.elements[5],M[A+7]=0,M[A+8]=v.elements[6],M[A+9]=v.elements[7],M[A+10]=v.elements[8],M[A+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-A),A):v.toArray(M,A)}function f(v,M,A,w){let _=v.value,g=M+"_"+A;if(Array.isArray(_)){w[g]===void 0&&(w[g]=[]);let S=w[g],I=!1;for(let C=0;C<_.length;C++)d(_[C],S,C)===!0&&(I=!0);return I}return d(_,w,g)}function d(v,M,A){if(M[A]===void 0)return typeof v=="number"||typeof v=="boolean"?M[A]=v:ArrayBuffer.isView(v)?M[A]=v.slice():M[A]=v.clone(),!0;{let w=M[A];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let M=v.uniforms,A=0,w=16;for(let g=0,S=M.length;g<S;g++){let I=Array.isArray(M[g])?M[g]:[M[g]];for(let C=0,L=I.length;C<L;C++){let F=I[C],P=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(M[g])||Array.isArray(F.value),W=A;for(let V=0,K=P.length;V<K;V++){let H=P[V],j=y(H,z),mt=A%w,xt=mt%j.boundary,zt=mt+xt;A+=xt,zt!==0&&w-zt<j.storage&&(A+=w-zt),V===0&&(W=A),A+=j.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((A-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let _=A%w;return _>0&&(A+=w-_),v.__size=A,v.__cache={},this}function y(v,M){let A={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(A.boundary=4,A.storage=4):v.isVector2?(A.boundary=8,A.storage=8):v.isVector3||v.isColor?(A.boundary=16,A.storage=12):v.isVector4?(A.boundary=16,A.storage=16):v.isMatrix3?(A.boundary=16,A.storage=48):v.isMatrix4?(A.boundary=16,A.storage=64):v.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(A.boundary=16,A.storage=v.byteLength):Et("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(v){let M=v.target;M.removeEventListener("dispose",p),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function x(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:x}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),on=null;function bv(){return on===null&&(on=new yn(Mv,16,16,Hn,Hi),on.name="DFG_LUT",on.minFilter=Ve,on.magFilter=Ve,on.wrapS=Qi,on.wrapT=Qi,on.generateMipmaps=!1,on.needsUpdate=!0),on}var xl=class{constructor(t={}){let{canvas:e=Wf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=je}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=d,p=new Set([Uo,No,Do]),x=new Set([je,Gi,Ks,fs,Po,Lo]),v=new Uint32Array(4),M=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,_=null,g=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,P=null,z=null,W=null;this._outputColorSpace=pi;let Z=0,V=0,K=null,H=-1,j=null,mt=new Zt,xt=new Zt,zt=null,$=new Nt(0),ht=0,yt=e.width,Tt=e.height,ut=1,Ft=null,Se=null,Rt=new Zt(0,0,yt,Tt),ne=new Zt(0,0,yt,Tt),le=!1,Kt=new os,We=new ho,we=!1,Mi=!1,me=new qt,Li=new D,Xe=new Zt,ui={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bi=!1;function Si(){return K===null?ut:1}let U=i;function wi(T,N){return e.getContext(T,N)}let ge,xe,rt,Ue,Lt,Ot,E,b,k,Q,J,nt,at,q,Y,st,vt,R,X,tt,it,ct,ft;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),U===null){let N="webgl2";if(U=wi(N,T),U===null)throw wi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt("WebGLRenderer: "+T.message),T}function Dt(){ge=new Dx(U),ge.init(),it=new mv(U,ge),xe=new bx(U,ge,t,it),rt=new dv(U,ge),xe.reversedDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),z=U.createFramebuffer(),W=U.createFramebuffer(),Ue=new Fx(U),Lt=new Qy,Ot=new pv(U,ge,rt,Lt,xe,it,Ue),E=new Lx(C),b=new Um(U),ct=new _x(U,b),k=new Nx(U,b,Ue,ct),Q=new Ox(U,k,b,ct,Ue),R=new kx(U,xe,Ot),Y=new Sx(Lt),J=new jy(C,E,ge,xe,ct,Y),nt=new vv(C,Lt),at=new ev,q=new ov(ge),vt=new vx(C,E,rt,Q,m,l),st=new fv(C,Q,xe),ft=new _v(U,Ue,xe,rt),X=new Mx(U,ge,Ue),tt=new Ux(U,ge,Ue),Ue.programs=J.programs,C.capabilities=xe,C.extensions=ge,C.properties=Lt,C.renderLists=at,C.shadowMap=st,C.state=rt,C.info=Ue}y!==je&&(I=new zx(y,e.width,e.height,o,n,r));let et=new Bc(C,U);this.xr=et,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=ge.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ge.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(T){T===void 0||T===ut||(ut=T,this.setSize(yt,Tt,!1))},this.getSize=function(T){return T.set(yt,Tt)},this.setSize=function(T,N,G=!0){if(et.isPresenting){Et("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,Tt=N,e.width=Math.floor(T*ut),e.height=Math.floor(N*ut),G===!0&&(e.style.width=T+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(yt*ut,Tt*ut).floor()},this.setDrawingBufferSize=function(T,N,G){yt=T,Tt=N,ut=G,e.width=Math.floor(T*G),e.height=Math.floor(N*G),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===je){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(mt)},this.getViewport=function(T){return T.copy(Rt)},this.setViewport=function(T,N,G,O){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,N,G,O),rt.viewport(mt.copy(Rt).multiplyScalar(Si()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,N,G,O){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,N,G,O),rt.scissor(xt.copy(ne).multiplyScalar(Si()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){rt.setScissorTest(le=T)},this.setOpaqueSort=function(T){Ft=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,G=!0){let O=0;if(T){let B=!1;if(K!==null){let ot=K.texture.format;B=p.has(ot)}if(B){let ot=K.texture.type,_t=x.has(ot),lt=vt.getClearColor(),gt=vt.getClearAlpha(),At=lt.r,Ut=lt.g,jt=lt.b;_t?(v[0]=At,v[1]=Ut,v[2]=jt,v[3]=gt,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=At,M[1]=Ut,M[2]=jt,M[3]=gt,U.clearBufferiv(U.COLOR,0,M))}else O|=U.COLOR_BUFFER_BIT}N&&(O|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&U.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),I!==null&&I.dispose(),vt.dispose(),at.dispose(),q.dispose(),Ot.dispose(),Lt.dispose(),E.dispose(),Q.dispose(),k.dispose(),ct.dispose(),ft.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",vu),et.removeEventListener("sessionend",_u),Kn.stop()};function Ht(T){T.preventDefault(),gc("WebGLRenderer: Context Lost."),L=!0}function wt(){gc("WebGLRenderer: Context Restored."),L=!1;let T=Ue.autoReset,N=st.enabled,G=st.autoUpdate,O=st.needsUpdate,B=st.type;Dt(),Ue.autoReset=T,st.enabled=N,st.autoUpdate=G,st.needsUpdate=O,st.type=B}function dt(T){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xt(T){let N=T.target;N.removeEventListener("dispose",Xt),Pe(N)}function Pe(T){Di(T),Lt.remove(T)}function Di(T){let N=Lt.get(T).programs;N!==void 0&&(N.forEach(function(G){J.releaseProgram(G)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,G,O,B,ot){N===null&&(N=ui);let _t=B.isMesh&&B.matrixWorld.determinantAffine()<0,lt=Lp(T,N,G,O,B);rt.setMaterial(O,_t);let gt=G.index,At=1;if(O.wireframe===!0){if(gt=k.getWireframeAttribute(G),gt===void 0)return;At=2}let Ut=G.drawRange,jt=G.attributes.position,St=Ut.start*At,Jt=(Ut.start+Ut.count)*At;ot!==null&&(St=Math.max(St,ot.start*At),Jt=Math.min(Jt,(ot.start+ot.count)*At)),gt!==null?(St=Math.max(St,0),Jt=Math.min(Jt,gt.count)):jt!=null&&(St=Math.max(St,0),Jt=Math.min(Jt,jt.count));let Te=Jt-St;if(Te<0||Te===1/0)return;ct.setup(B,O,lt,G,gt);let ue,he=X;if(gt!==null&&(ue=b.get(gt),he=tt,he.setIndex(ue)),B.isMesh)O.wireframe===!0?(rt.setLineWidth(O.wireframeLinewidth*Si()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(B.isLine){let $e=O.linewidth;$e===void 0&&($e=1),rt.setLineWidth($e*Si()),B.isLineSegments?he.setMode(U.LINES):B.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else B.isPoints?he.setMode(U.POINTS):B.isSprite&&he.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))he.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let $e=B._multiDrawStarts,Mt=B._multiDrawCounts,ii=B._multiDrawCount,se=gt?b.get(gt).bytesPerElement:1,jn=Lt.get(O).currentProgram.getUniforms();for(let Ze=0;Ze<ii;Ze++)jn.setValue(U,"_gl_DrawID",Ze),he.render($e[Ze]/se,Mt[Ze])}else if(B.isInstancedMesh)he.renderInstances(St,Te,B.count);else if(G.isInstancedBufferGeometry){let $e=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,$e);he.renderInstances(St,Te,Mt)}else he.render(St,Te)};function yu(T,N,G,O){F!==null&&T.isNodeMaterial&&F.setObject(O,T),we===!0&&Y.setState(T,G,!1),T.transparent===!0&&T.side===De&&T.forceSinglePass===!1?(T.side=si,T.needsUpdate=!0,ur(T,N,O),T.side=Vn,T.needsUpdate=!0,ur(T,N,O),T.side=De):ur(T,N,O)}this.compile=function(T,N,G=null){G===null&&(G=T),F!==null&&F.renderStart(T,N,G),_=q.get(G),_.init(N),S.push(_),G.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(_.pushLight(B),B.castShadow&&_.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(_.pushLight(B),B.castShadow&&_.pushShadow(B))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Mi=this.localClippingEnabled,we=Y.init(this.clippingPlanes,Mi),we===!0&&Y.setGlobalState(this.clippingPlanes,N),F!==null&&st.render(_.state.shadowsArray,G,N);let O=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){let lt=ot[_t];yu(lt,G,N,B),O.add(lt)}else yu(ot,G,N,B),O.add(ot)}),_=S.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(T,N,G=null){let O=this.compile(T,N,G);return new Promise(B=>{function ot(){if(O.forEach(function(_t){let gt=Lt.get(_t).currentProgram;(gt===void 0||gt.isReady())&&O.delete(_t)}),O.size===0){B(T);return}setTimeout(ot,10)}ge.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let lh=null;function Ip(T){lh&&lh(T)}function vu(){Kn.stop()}function _u(){Kn.start()}let Kn=new Md;Kn.setAnimationLoop(Ip),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(T){lh=T,et.setAnimationLoop(T),T===null?Kn.stop():Kn.start()},et.addEventListener("sessionstart",vu),et.addEventListener("sessionend",_u),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,N);let G=et.enabled===!0&&et.isPresenting===!0,O=I!==null&&(K===null||G)&&I.begin(C,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,N,K),_=q.get(T,S.length),_.init(N),_.state.textureUnits=Ot.getTextureUnits(),S.push(_),me.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?We.setFromArrayCamera(N):Kt.setFromProjectionMatrix(me,Ai,N.reversedDepth),Mi=this.localClippingEnabled,we=Y.init(this.clippingPlanes,Mi),w=at.get(T,g.length),w.init(),g.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let _t=C.xr.getDepthSensingMesh();_t!==null&&hh(_t,N,-1/0,C.sortObjects)}hh(T,N,0,C.sortObjects),w.finish(),F!==null&&F.updateLights(_.state.lightsArray),C.sortObjects===!0&&w.sort(Ft,Se),bi=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,bi&&vt.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&Y.beginShadows();let B=_.state.shadowsArray;if(st.render(B,T,N),we===!0&&Y.endShadows(),(O&&I.hasRenderPass())===!1){let _t=w.opaque,lt=w.transmissive;if(_.setupLights(),N.isArrayCamera){let gt=N.cameras;if(lt.length>0)for(let At=0,Ut=gt.length;At<Ut;At++){let jt=gt[At];bu(_t,lt,T,jt)}bi&&vt.render(T);for(let At=0,Ut=gt.length;At<Ut;At++){let jt=gt[At];Mu(w,T,jt,jt.viewport)}}else lt.length>0&&bu(_t,lt,T,N),bi&&vt.render(T),Mu(w,T,N)}K!==null&&V===0&&(Ot.updateMultisampleRenderTarget(K),Ot.updateRenderTargetMipmap(K)),O&&I.end(C),T.isScene===!0&&T.onAfterRender(C,T,N),ct.resetDefaultState(),H=-1,j=null,S.pop(),S.length>0?(_=S[S.length-1],Ot.setTextureUnits(_.state.textureUnits),we===!0&&Y.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,F!==null&&F.renderEnd()};function hh(T,N,G,O){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let _t=N.isArrayCamera?We:Kt;if(!T.frustumCulled||T.intersectsFrustum(_t)){O&&Xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(me);let lt=Q.update(T),gt=T.material;gt.visible&&w.push(T,lt,gt,G,Xe.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let _t=N.isArrayCamera?We:Kt;if(!T.frustumCulled||T.intersectsFrustum(_t)){let lt=Q.update(T),gt=T.material;if(O&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xe.copy(T.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Xe.copy(lt.boundingSphere.center)),Xe.applyMatrix4(T.matrixWorld).applyMatrix4(me)),Array.isArray(gt)){let At=lt.groups;for(let Ut=0,jt=At.length;Ut<jt;Ut++){let St=At[Ut],Jt=gt[St.materialIndex];Jt&&Jt.visible&&w.push(T,lt,Jt,G,Xe.z,St,N)}}else gt.visible&&w.push(T,lt,gt,G,Xe.z,null,N)}}}let ot=T.children;for(let _t=0,lt=ot.length;_t<lt;_t++)hh(ot[_t],N,G,O)}function Mu(T,N,G,O){let{opaque:B,transmissive:ot,transparent:_t}=T;_.setupLightsView(G),we===!0&&Y.setGlobalState(C.clippingPlanes,G),O&&rt.viewport(mt.copy(O)),B.length>0&&va(B,N,G),ot.length>0&&va(ot,N,G),_t.length>0&&va(_t,N,G),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function bu(T,N,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[O.id]===void 0){let St=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[O.id]=new mi(1,1,{generateMipmaps:!0,type:St?Hi:je,minFilter:bn,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ot=_.state.transmissionRenderTarget[O.id],_t=O.viewport||mt;ot.setSize(_t.z*C.transmissionResolutionScale,_t.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),gt=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(ot),C.getClearColor($),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),bi&&vt.render(G);let Ut=C.toneMapping;C.toneMapping=rn;let jt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),_.setupLightsView(O),we===!0&&Y.setGlobalState(C.clippingPlanes,O),va(T,G,O),Ot.updateMultisampleRenderTarget(ot),Ot.updateRenderTargetMipmap(ot),ge.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Jt=0,Te=N.length;Jt<Te;Jt++){let ue=N[Jt],{object:he,geometry:$e,material:Mt,group:ii}=ue;if(Mt.side===De&&he.layers.test(O.layers)){let se=Mt.side;Mt.side=si,Mt.needsUpdate=!0,Su(he,G,O,$e,Mt,ii),Mt.side=se,Mt.needsUpdate=!0,St=!0}}St===!0&&(Ot.updateMultisampleRenderTarget(ot),Ot.updateRenderTargetMipmap(ot))}C.setRenderTarget(lt,gt,At),C.setClearColor($,ht),jt!==void 0&&(O.viewport=jt),C.toneMapping=Ut}function va(T,N,G){let O=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ot=T.length;B<ot;B++){let _t=T[B],{object:lt,geometry:gt,group:At}=_t,Ut=_t.material;Ut.allowOverride===!0&&O!==null&&(Ut=O),lt.layers.test(G.layers)&&Su(lt,N,G,gt,Ut,At)}}function Su(T,N,G,O,B,ot){F!==null&&B.isNodeMaterial&&F.setObject(T,B),T.onBeforeRender(C,N,G,O,B,ot),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(C,N,G,O,T,ot),B.transparent===!0&&B.side===De&&B.forceSinglePass===!1?(B.side=si,B.needsUpdate=!0,C.renderBufferDirect(G,N,O,B,T,ot),B.side=Vn,B.needsUpdate=!0,C.renderBufferDirect(G,N,O,B,T,ot),B.side=De):C.renderBufferDirect(G,N,O,B,T,ot),T.onAfterRender(C,N,G,O,B,ot)}function wu(T){let N=0;for(let G of T)G.texture!==null&&N++;return N}function ur(T,N,G){N.isScene!==!0&&(N=ui);let O=Lt.get(T),B=_.state.lights,ot=_.state.shadowsArray,_t=B.state.version,lt=J.getParameters(T,B.state,ot,N,G,_.state.lightProbeGridArray),gt=J.getProgramCacheKey(lt),At=O.programs;O.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,O.fog=N.fog;let Ut=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;O.envMap=E.get(T.envMap||O.environment,Ut),O.envMapRotation=O.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,At===void 0&&(T.addEventListener("dispose",Xt),At=new Map,O.programs=At,O.programVariants=new Map);let jt=At.get(gt);if(jt!==void 0){if(O.currentProgram===jt&&O.lightsStateVersion===_t)return Au(T,lt),jt}else lt.uniforms=J.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,G,lt),T.onBeforeCompile(lt,C),jt=J.acquireProgram(lt,gt),At.set(gt,jt),O.uniforms=lt.uniforms;let St=O.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=Y.uniform),Au(T,lt),O.needsLights=Np(T),O.lightsStateVersion=_t,O.needsLights&&(St.ambientLightColor.value=B.state.ambient,St.sunLights.value=B.state.sun,St.sunLightShadows.value=B.state.sunShadow,St.directionalLights.value=B.state.directional,St.directionalLightShadows.value=B.state.directionalShadow,St.spotLights.value=B.state.spot,St.spotLightShadows.value=B.state.spotShadow,St.rectAreaLights.value=B.state.rectArea,St.ltc_1.value=B.state.rectAreaLTC1,St.ltc_2.value=B.state.rectAreaLTC2,St.pointLights.value=B.state.point,St.pointLightShadows.value=B.state.pointShadow,St.hemisphereLights.value=B.state.hemi,St.sunShadowMatrix.value=B.state.sunShadowMatrix,St.sunShadowCascade.value=B.state.sunShadowCascade,St.directionalShadowMatrix.value=B.state.directionalShadowMatrix,St.spotLightMatrix.value=B.state.spotLightMatrix,St.spotLightMap.value=B.state.spotLightMap,St.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=wu(_.state.lightProbeGridArray),O.currentProgram=jt,O.uniformsList=null,jt}function Pp(T,N,G,O,B){let ot=Lt.get(T),_t=ot.currentProgram.id+","+O+","+B,lt=ot.programVariants.get(_t);return lt===void 0?(lt=ur(T,N,G),ot.programVariants.set(_t,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=O,ot.toneMapping=B),lt}function Tu(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Qs.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Au(T,N){let G=Lt.get(T);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Lp(T,N,G,O,B){N.isScene!==!0&&(N=ui),Ot.resetTextureUnits();let ot=N.fog,_t=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?N.environment:null,lt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Qt.workingColorSpace,gt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,At=E.get(O.envMap||_t,gt),Ut=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,jt=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!G.morphAttributes.position,Jt=!!G.morphAttributes.normal,Te=!!G.morphAttributes.color,ue=rn;O.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ue=C.toneMapping);let he=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$e=he!==void 0?he.length:0,Mt=Lt.get(O),ii=_.state.lights;if(we===!0&&(Mi===!0||T!==j)){let fe=T===j&&O.id===H;Y.setState(O,T,fe)}let se=!1,jn=!1;O.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==ii.state.version||B.isBatchedMesh&&Mt.batching===!1||!B.isBatchedMesh&&Mt.batching===!0||B.isBatchedMesh&&Mt.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Mt.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Mt.instancing===!1||!B.isInstancedMesh&&Mt.instancing===!0||B.isSkinnedMesh&&Mt.skinning===!1||!B.isSkinnedMesh&&Mt.skinning===!0||B.isInstancedMesh&&Mt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Mt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Mt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Mt.instancingMorph===!1&&B.morphTexture!==null||Mt.envMap!==At||O.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==Ut||Mt.vertexTangents!==jt||Mt.morphTargets!==St||Mt.morphNormals!==Jt||Mt.morphColors!==Te||Mt.morphTargetsCount!==$e||Mt.numLightProbeGrids!==wu(_.state.lightProbeGridArray)?se=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==ue)&&(jn=!0):(se=!0,Mt.__version=O.version);let Ze=Mt.currentProgram;(se===!0||jn===!0)&&(Ze=jn===!0?Pp(O,N,B,lt,ue):ur(O,N,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Ze,Mt));let _a=!1,Ln=!1,Qn=!1,ie=Ze.getUniforms(),Be=Mt.uniforms;if(rt.useProgram(Ze.program)&&(_a=!0,Ln=!0,Qn=!0),O.id!==H&&(H=O.id,Ln=!0),_a||j!==T){rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ie.setValue(U,"projectionMatrix",T.projectionMatrix),ie.setValue(U,"viewMatrix",T.matrixWorldInverse);let Fe=ie.map.cameraPosition;Fe!==void 0&&Fe.setValue(U,Li.setFromMatrixPosition(T.matrixWorld)),xe.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ie.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),j!==T&&(j=T,Ln=!0,Qn=!0)}if(Mt.needsLights&&(ii.state.sunShadowMap.length>0&&ie.setValue(U,"sunShadowMap",ii.state.sunShadowMap,Ot),ii.state.directionalShadowMap.length>0&&ie.setValue(U,"directionalShadowMap",ii.state.directionalShadowMap,Ot),ii.state.spotShadowMap.length>0&&ie.setValue(U,"spotShadowMap",ii.state.spotShadowMap,Ot),ii.state.pointShadowMap.length>0&&ie.setValue(U,"pointShadowMap",ii.state.pointShadowMap,Ot)),B.isSkinnedMesh){ie.setOptional(U,B,"bindMatrix"),ie.setOptional(U,B,"bindMatrixInverse");let fe=B.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ie.setValue(U,"boneTexture",fe.boneTexture,Ot))}B.isBatchedMesh&&(ie.setOptional(U,B,"batchingTexture"),ie.setValue(U,"batchingTexture",B._matricesTexture,Ot),ie.setOptional(U,B,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",B._indirectTexture,Ot),ie.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",B._colorsTexture,Ot));let Ni=G.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&R.update(B,G,Ze),(Ln||Mt.receiveShadow!==B.receiveShadow)&&(Mt.receiveShadow=B.receiveShadow,ie.setValue(U,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&N.environment!==null&&(Be.envMapIntensity.value=N.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=bv()),Ln){if(ie.setValue(U,"toneMappingExposure",C.toneMappingExposure),Mt.needsLights&&Dp(Be,Qn),ot&&O.fog===!0&&nt.refreshFogUniforms(Be,ot),nt.refreshMaterialUniforms(Be,O,ut,Tt,_.state.transmissionRenderTarget[T.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let fe=A,Fe=0;for(let Ji of _.state.lightProbeGridArray)Ji.texture!==null&&(fe.textures[Fe]=Ji.texture,fe.min[Fe]=Ji.boundingBox.min,fe.max[Fe]=Ji.boundingBox.max,fe.resolution[Fe]=Ji.resolution,fe.intensity[Fe]=Ji.intensity,Fe++);for(let Ji in fe)fe[Ji].length=Fe;Be.probesSH.value=fe.textures,Be.probesMin.value=fe.min,Be.probesMax.value=fe.max,Be.probesResolution.value=fe.resolution,Be.probesIntensity.value=fe.intensity}Qs.upload(U,Tu(Mt),Be,Ot)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Qs.upload(U,Tu(Mt),Be,Ot),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ie.setValue(U,"center",B.center),ie.setValue(U,"modelViewMatrix",B.modelViewMatrix),ie.setValue(U,"normalMatrix",B.normalMatrix),ie.setValue(U,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let fe=O.uniformsGroups;for(let Fe=0,Ji=fe.length;Fe<Ji;Fe++){let Cu=fe[Fe];ft.update(Cu,Ze),ft.bind(Cu,Ze)}}return Ze}function Dp(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Np(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,N,G){let O=Lt.get(T);O.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Lt.get(T.texture).__webglTexture=N,Lt.get(T.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let G=Lt.get(T);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,G=0){K=T,Z=N,V=G;let O=null,B=!1,ot=!1;if(T){let lt=Lt.get(T);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(U.FRAMEBUFFER,lt.__webglFramebuffer),mt.copy(T.viewport),xt.copy(T.scissor),zt=T.scissorTest,rt.viewport(mt),rt.scissor(xt),rt.setScissorTest(zt),H=-1;return}else if(lt.__webglFramebuffer===void 0)Ot.setupRenderTarget(T);else if(lt.__hasExternalTextures)Ot.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(lt.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(T)}}let gt=T.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ot=!0);let At=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(At[N])?O=At[N][G]:O=At[N],B=!0):T.samples>0&&Ot.useMultisampledRTT(T)===!1?O=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(At)?O=At[G]:O=At,mt.copy(T.viewport),xt.copy(T.scissor),zt=T.scissorTest}else mt.copy(Rt).multiplyScalar(ut).round(),xt.copy(ne).multiplyScalar(ut).round(),zt=le;if(G!==0&&(O=P),rt.bindFramebuffer(U.FRAMEBUFFER,O)&&rt.drawBuffers(T,O),rt.viewport(mt),rt.scissor(xt),rt.setScissorTest(zt),B){let lt=Lt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,lt.__webglTexture,G)}else if(ot){let lt=N;for(let gt=0;gt<T.textures.length;gt++){let At=Lt.get(T.textures[gt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+gt,At.__webglTexture,G,lt)}}else if(T!==null&&G!==0){let lt=Lt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,lt.__webglTexture,G)}H=-1};function Eu(T){let N=Lt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=xe.textureFormatReadable(T.format),N.__typeReadable=xe.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,G,O,B,ot,_t,lt=0){if(!(T&&T.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t]),Array.isArray(gt)&&(gt=gt[0]),gt){let At=rt.getBoundFramebuffer(U.READ_FRAMEBUFFER);rt.bindFramebuffer(U.READ_FRAMEBUFFER,gt);try{let Ut=T.textures[lt],jt=Ut.format,St=Ut.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);let Jt=Eu(Ut);if(Jt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-O&&G>=0&&G<=T.height-B&&U.readPixels(N,G,O,B,it.convert(jt),it.convert(St),ot)}finally{rt.bindFramebuffer(U.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(T,N,G,O,B,ot,_t,lt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t]),Array.isArray(gt)&&(gt=gt[0]),gt)if(N>=0&&N<=T.width-O&&G>=0&&G<=T.height-B){let At=rt.getBoundFramebuffer(U.READ_FRAMEBUFFER);rt.bindFramebuffer(U.READ_FRAMEBUFFER,gt);let Ut=T.textures[lt],jt=Ut.format,St=Ut.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+lt);let Jt=Eu(Ut);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),U.readPixels(N,G,O,B,it.convert(jt),it.convert(St),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(U.READ_FRAMEBUFFER,At);let ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qf(U,ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Te),U.deleteSync(ue),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,G=0){let O=Math.pow(2,-G),B=Math.floor(T.image.width*O),ot=Math.floor(T.image.height*O),_t=N!==null?N.x:0,lt=N!==null?N.y:0;Ot.setTexture2D(T,0),rt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,_t,lt,B,ot),rt.unbindTexture()},this.copyTextureToTexture=function(T,N,G=null,O=null,B=0,ot=0){let _t,lt,gt,At,Ut,jt,St,Jt,Te,ue=T.isCompressedTexture?T.mipmaps[ot]:T.image;if(G!==null)_t=G.max.x-G.min.x,lt=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,Ut=G.min.y,jt=G.isBox3?G.min.z:0;else{let ie=Math.pow(2,-B);_t=Math.floor(T.width*ie),lt=Math.floor(T.height*ie),T.isDataArrayTexture?gt=ue.depth:T.isData3DTexture?gt=Math.floor(ue.depth*ie):gt=1,At=0,Ut=0,jt=0}O!==null?(St=O.x,Jt=O.y,Te=O.z):(St=0,Jt=0,Te=0);let he=it.convert(N.format),$e=it.convert(N.type),Mt;N.isData3DTexture?(Ot.setTexture3D(N,0),Mt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ot.setTexture2DArray(N,0),Mt=U.TEXTURE_2D_ARRAY):(Ot.setTexture2D(N,0),Mt=U.TEXTURE_2D),rt.activeTexture(U.TEXTURE0),rt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),rt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),rt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let ii=rt.getParameter(U.UNPACK_ROW_LENGTH),se=rt.getParameter(U.UNPACK_IMAGE_HEIGHT),jn=rt.getParameter(U.UNPACK_SKIP_PIXELS),Ze=rt.getParameter(U.UNPACK_SKIP_ROWS),_a=rt.getParameter(U.UNPACK_SKIP_IMAGES);rt.pixelStorei(U.UNPACK_ROW_LENGTH,ue.width),rt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue.height),rt.pixelStorei(U.UNPACK_SKIP_PIXELS,At),rt.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),rt.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let Ln=T.isDataArrayTexture||T.isData3DTexture,Qn=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ie=Lt.get(T),Be=Lt.get(N),Ni=Lt.get(ie.__renderTarget),fe=Lt.get(Be.__renderTarget);rt.bindFramebuffer(U.READ_FRAMEBUFFER,Ni.__webglFramebuffer),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Fe=0;Fe<gt;Fe++)Ln&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,B,jt+Fe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,ot,Te+Fe)),U.blitFramebuffer(At,Ut,At+_t,Ut+lt,St,Jt,St+_t,Jt+lt,U.DEPTH_BUFFER_BIT,U.NEAREST);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||Lt.has(T)){let ie=Lt.get(T),Be=Lt.get(N);rt.bindFramebuffer(U.READ_FRAMEBUFFER,z),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Ni=0;Ni<gt;Ni++)Ln?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.__webglTexture,B,jt+Ni):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ie.__webglTexture,B),Qn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,ot,Te+Ni):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Be.__webglTexture,ot),B!==0?U.blitFramebuffer(At,Ut,At+_t,Ut+lt,St,Jt,St+_t,Jt+lt,U.COLOR_BUFFER_BIT,U.NEAREST):Qn?U.copyTexSubImage3D(Mt,ot,St,Jt,Te+Ni,At,Ut,_t,lt):U.copyTexSubImage2D(Mt,ot,St,Jt,At,Ut,_t,lt);rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qn?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Mt,ot,St,Jt,Te,_t,lt,gt,he,$e,ue.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Mt,ot,St,Jt,Te,ue.width,ue.height,gt,he,ue.data):U.texSubImage3D(Mt,ot,St,Jt,Te,_t,lt,gt,he,$e,ue):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,St,Jt,_t,lt,he,$e,ue.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,St,Jt,ue.width,ue.height,he,ue.data):U.texSubImage2D(U.TEXTURE_2D,ot,St,Jt,_t,lt,he,$e,ue);rt.pixelStorei(U.UNPACK_ROW_LENGTH,ii),rt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),rt.pixelStorei(U.UNPACK_SKIP_PIXELS,jn),rt.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),rt.pixelStorei(U.UNPACK_SKIP_IMAGES,_a),ot===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&Ot.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ot.setTextureCube(T,0):T.isData3DTexture?Ot.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ot.setTexture2DArray(T,0):Ot.setTexture2D(T,0),rt.unbindTexture()},this.resetState=function(){Z=0,V=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Gc=24,na=6,zc=5,Vc=6,Wn=s=>s*s,Ml=(s,t=0,e=1)=>Math.min(e,Math.max(t,s));function Sv(s=192){let t=new Uint8Array(s*s*4);for(let i=0,n=0;i<s;i++)for(let r=0;r<s;r++){let a=((r+.5)/s-.5)/.49,o=((i+.5)/s-.5)/.49,l=1/Math.sqrt(Math.max(1,a*a+o*o));a*=l,o*=l;let h=Math.sqrt(Math.max(0,1-a*a-o*o)),c=Ml(.2-.43*a+.6*o+.52*h),u=Ml(.08+.75*a+.3*o+.22*h)*.62+Math.max(0,-.95*o+.12*a)*.4,f=Wn((a+.29)/.2)+Wn((o-.48-.17*(a+.28))/.11),d=Wn((a-.58)/.1)+Wn((o-.3+.31*(a-.55))/.19),m=Wn((a-.13)/.3)+Wn((o-.86+.12*(a-.15))/.07),y=Wn((a+.47)/.055)+Wn((o-.24)/.06),p=.62*Math.exp(-f)+.09*Math.exp(-f/6)+.24*Math.exp(-d)+.4*Math.exp(-m)+.26*Math.exp(-y),x=(1-h)**2.6;for(let v of[c,u,p,x])t[n++]=Math.round(255*Math.sqrt(Ml(v)))}let e=new yn(t,s,s,li,je);return e.minFilter=e.magFilter=Ve,e.needsUpdate=!0,e}function wv(s=256){let t=new Uint8Array(s*s),e=Math.PI*2;for(let n=0,r=0;n<s;n++)for(let a=0;a<s;a++){let o=a/s*e-250,l=n/s*e-250,h=o,c=l,u=1;for(let f=0;f<5;f++){let d=2.3*(1-3.5/(f+1)),m=o+Math.cos(d-h)+Math.sin(d+c),y=l+Math.sin(d-c)+Math.cos(d+h);h=m,c=y,u+=1/Math.hypot(o/(Math.sin(h+d)/.005),l/(Math.cos(c+d)/.005))}u=1.17-(u/5)**1.4,t[r++]=Math.round(255*Ml(Math.abs(u)**8*1.15))}let i=new yn(t,s,s,js,je);return i.wrapS=i.wrapT=Fs,i.magFilter=Ve,i.minFilter=bn,i.generateMipmaps=!0,i.needsUpdate=!0,i}var Hc=s=>{let t=new Nt(s);return new D(t.r,t.g,t.b)},wn=(s,t,e)=>({value:new D(s,t,e)}),_l=(s,t)=>({value:Array.from({length:s},t)}),Bt={uTime:{value:0},uStudio:{value:null},uCaustic:{value:null},uAmbientTop:wn(.5,.6,.66),uAmbientLow:wn(.13,.24,.34),uKey:wn(.72,.68,.6),uFill:wn(.2,.28,.34),uRim:wn(.5,.8,.95),uFogTop:wn(.2,.7,.85),uFogDeep:wn(.02,.2,.42),uFog:{value:.035},uCut:{value:1},uRipple:{value:.8},uAir:wn(.75,.9,1),uLamp:_l(na,()=>new Zt(0,0,0,0)),uLampTint:_l(na,()=>new D),uSplash:_l(zc,()=>new Zt(0,-100,0,0)),uPush:{value:new Zt(0,99,0,0)},uShade:_l(Vc,()=>new Zt(0,0,1,0))};function Ld(){Bt.uStudio.value=Sv(),Bt.uCaustic.value=wv()}var sa=`
uniform vec4 uSplash[${zc}];
float wave(float x, float z) {
  float y = .085*sin(x*.82+uTime*1.25+z*.31)+.05*sin(x*1.73-uTime*1.7+z*.7)+.028*sin(x*3.1+uTime*2.3-z*1.1);
  for (int i = 0; i < ${zc}; i++) {
    float age = uTime-uSplash[i].y, d = abs(length(vec2(x-uSplash[i].x, z*.8)))-age*3.4;
    y += uSplash[i].z*exp(-age*1.5)*cos(d*3.2)*exp(-d*d*.55)*step(0., age);
  }
  return y;
}`;function Ye(s,t=0){let e=Bt.uTime.value,i=.085*Math.sin(s*.82+e*1.25+t*.31)+.05*Math.sin(s*1.73-e*1.7+t*.7)+.028*Math.sin(s*3.1+e*2.3-t*1.1);for(let n of Bt.uSplash.value){let r=e-n.y;if(r<0||r>5)continue;let a=Math.abs(Math.hypot(s-n.x,t*.8))-r*3.4;i+=n.z*Math.exp(-r*1.5)*Math.cos(a*3.2)*Math.exp(-a*a*.55)}return i}var bl=`
uniform vec3 uFogTop, uFogDeep, uAir;
uniform float uFog, uCut;
vec3 deep(float y) {
  float k = clamp(-y/15., 0., 1.);
  return mix(uFogTop, uFogDeep, 1.-pow(1.-k, 1.7));
}`,Tv=`
#include <common>
#include <skinning_pars_vertex>
uniform float uTime, uSway;
uniform vec4 uPaint[${Gc}], uPush;
uniform vec4 uLamp[${na}];
uniform vec3 uLampTint[${na}];
attribute vec4 key;            // paint, shade, softness
varying vec3 vNormal, vWorld, vLamp;
varying vec4 vPaint;
varying float vShade, vSea;
#ifdef TINT
  attribute vec3 tint;
#endif
#ifdef KITTY
  varying vec3 vRest;
  varying float vInk;
#endif
${sa}
void main() {
  #include <skinbase_vertex>
  vec3 transformed = position, objectNormal = normal;
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  mat4 place = modelMatrix;
  #ifdef USE_INSTANCING
    place = modelMatrix*instanceMatrix;
  #endif
  vec3 home = place[3].xyz;
  float soft = key.z/255.;
  if (uSway > 0.) {
    float phase = dot(home, vec3(1.7, .9, 2.3));
    transformed += uSway*soft*(.4+.6*soft)*vec3(sin(uTime*1.5+phase+position.y*1.9), .18*cos(uTime*1.9+phase), cos(uTime*1.2+phase*1.3+position.y*1.6));
  }
  vec4 world = place*vec4(transformed, 1.);
  if (uSway > 0.) {
    vec2 off = world.xy-uPush.xy;
    world.xz += vec2(off.x < 0. ? -1. : 1., -.7)*uPush.w*soft*exp(-dot(off, off)*.42-uPush.z*world.z*world.z);
  }
  vWorld = world.xyz;
  vSea = world.y-wave(world.x, world.z);
  vNormal = normalize(mat3(place)*objectNormal);
  int ink = int(key.x+.5);
  vPaint = uPaint[ink];
  #ifdef USE_INSTANCING_COLOR
    vPaint.rgb *= instanceColor;
  #endif
  #ifdef TINT
    vPaint = vec4(tint, 0.);
  #endif
  vShade = key.y/255.;
  vLamp = vec3(0.);
  for (int i = 0; i < ${na}; i++) {
    vec3 to = uLamp[i].xyz-vWorld;
    float near = max(0., 1.-dot(to, to)*uLamp[i].w);
    vLamp += uLampTint[i]*near*near*(.3+.7*max(0., dot(vNormal, normalize(to))));
  }
  #ifdef KITTY
    vRest = position; vInk = key.x;
  #endif
  gl_Position = projectionMatrix*viewMatrix*world;
}`,Av=`
#include <common>
uniform float uTime, uRipple, uFlash, uGloss, uFade;
uniform sampler2D uStudio, uCaustic;
uniform vec3 uAmbientTop, uAmbientLow, uKey, uFill, uRim, uFlashTint;
varying vec3 vNormal, vWorld, vLamp;
varying vec4 vPaint;
varying float vShade, vSea;
#ifdef SAND
  uniform vec4 uShade[${Vc}];
#endif
${bl}
vec3 rainbow(float h) {return .52+.48*cos(6.28318*(h+vec3(0., .67, .33)));}
#ifdef KITTY
  uniform vec4 uPaint[${Gc}];
  uniform float uBlink, uJoy, uTwinkle;
  varying vec3 vRest;
  varying float vInk;
#endif
void main() {
  vec3 N = normalize(vNormal), V = normalize(cameraPosition-vWorld);
  #ifdef DOUBLE
    if (!gl_FrontFacing) N = -N;
  #endif
  vec4 paint = vPaint;
  float gloss = uGloss;
  #ifdef KITTY
    // Eyelids: painted over the eyes with a curved lash line.
    if (uBlink > 0. && vInk > 3.5 && vInk < 6.5 && vRest.y < .4 && vRest.x > .7) {
      float side = abs(vRest.z)*172.4;
      float x = 222.-vRest.x*172.4, z = vRest.y*172.4+58.;
      float along = (x-48.8)*.399+(side-53.05)*.917, up = z-79.35;
      if (along*along/1444.+up*up/1406. < 1.03 && z > 40.) {
        float u = along/36.;
        float smile = mix(-15.+13.*u*u, 9.-17.*u*u, uJoy);
        float line = mix(40., smile, uBlink);
        float lid = smoothstep(-1.2, 1.2, up-line);
        lid = max(lid, smoothstep(.72, .95, uBlink));
        paint = mix(paint, uPaint[1], lid);
        paint = mix(paint, uPaint[4], smoothstep(4.4, 3., abs(up-line))*step(abs(u), 1.02));
      }
    }
  #endif
  vec3 base = paint.rgb;
  #ifdef SAND
    // Wind-blown ripples and grains, and soft shadows under everyone.
    float grain = texture2D(uCaustic, vWorld.xz*.73).r, slow = texture2D(uCaustic, vWorld.zx*.047+.3).r;
    float crest = sin(vWorld.z*4.1+vWorld.x*1.1+2.2*sin(vWorld.x*.41+vWorld.z*.23)+slow*5.);
    float close = smoothstep(24., 8., length(cameraPosition-vWorld)-6.);
    N = normalize(N+vec3(.05, 0., .2)*crest*close*N.y);
    base *= .95+.07*crest*close-.09*grain*close+.05*slow;
    float dark = 1.;
    for (int i = 0; i < ${Vc}; i++) {
      vec2 d = (vWorld.xz-uShade[i].xy)/uShade[i].z;
      dark *= 1.-uShade[i].w*exp(-dot(d, d)*2.2);
    }
    base *= dark;
  #endif
  float glow = paint.w;
  if (glow > 1.75) {            // magic paints
    float band = dot(vWorld, vec3(.09, .16, .05));
    if (glow > 2.75) {base = mix(vec3(1., .56, .08), vec3(1., .86, .42), .5+.5*sin(band*21.+N.x*4.)); gloss *= 1.9;}
    else base = pow(rainbow(band*1.5+N.y*.09-uTime*.16), vec3(1.6));
    glow = .16;
  }
  // The studio picture is addressed by the normal as the camera sees it.
  vec3 right = normalize(vec3(V.z, 0., -V.x)), top = cross(V, right);
  vec4 light = texture2D(uStudio, vec2(dot(right, N), dot(top, N))*.49+.5); light *= light;
  float under = smoothstep(.06, -.06, vSea);
  float depth = clamp(-vWorld.y/14., 0., 1.);
  float shade = vShade, dim = mix(1., .74, depth);
  vec3 sum = mix(uAmbientLow, uAmbientTop, .5+.5*N.y)*shade+(uKey*light.r+uFill*light.g)*mix(.45, 1., shade)*dim+vLamp;
  // Light ripples slide over everything that faces up.
  vec2 pool = vWorld.xz*.155+vec2(vWorld.y*.05, vWorld.y*.09);
  float net = min(texture2D(uCaustic, pool+uTime*vec2(.021, .013)).r, texture2D(uCaustic, pool*1.13+.4-uTime*vec2(.017, .019)).r);
  sum += uKey*net*uRipple*under*smoothstep(-.1, .75, N.y)*(1.-.62*depth)*2.6*shade;
  vec3 color = base*sum+light.b*gloss*(.35+.65*uKey)*shade*(.6+.4*dim)+uRim*light.a*.42*(.4+.6*shade);
  color = mix(color, base*1.25+vec3(.05), min(1., glow));
  color += base*max(0., glow-1.);
  #ifdef KITTY
    if (uTwinkle > 0. && vInk > 11.5 && vInk < 18.5) {
      vec3 cell = floor(vRest*19.), dice = fract(sin(vec3(dot(cell, vec3(12.9, 78.2, 37.7)), dot(cell, vec3(39.3, 11.1, 83.1)), dot(cell, vec3(73.1, 52.2, 9.7))))*43758.5);
      float spark = smoothstep(.4, .0, length(fract(vRest*19.)-.25-.5*dice))*step(.8, dice.x);
      color += uTwinkle*spark*pow(.5+.5*sin(uTime*2.6+dice.y*40.), 7.)*vec3(1.1, 1.15, 1.2);
    }
  #endif
  color = mix(color, uFlashTint, uFlash);
  float away = max(0., uCut-vWorld.z);
  float seen = cameraPosition.y+(vWorld.y-cameraPosition.y)*cameraPosition.z/(cameraPosition.z-vWorld.z);
  // What stands above the sea is still seen through water when we look from below.
  float wet = max(under, smoothstep(.25, -.25, seen));
  float haze = 1.-exp(-away*uFog*mix(.3, 1., wet)*(1.+.5*depth));
  color = mix(color, mix(uAir, deep(seen), wet), haze*(1.-.5*min(1., glow)));
  gl_FragColor = vec4(color, uFade);
  #include <colorspace_fragment>
}`;function Wc(s){let t=Array.from({length:Gc},()=>new Zt(1,0,1,0));return s.forEach((e,i)=>{let[n,r]=e.split("*"),a=Hc(n);t[i].set(a.x,a.y,a.z,r?+r:0)}),t}function hi(s,{kitty:t=!1,sway:e=0,gloss:i=1,fade:n=!1,side:r,sand:a=!1,tint:o=!1}={}){let l={...Bt,uPaint:{value:Wc(s)},uSway:{value:e},uGloss:{value:i},uFlash:{value:0},uFlashTint:wn(1,1,1),uFade:{value:1}},h={};a&&(h.SAND=""),o&&(h.TINT=""),r===De&&(h.DOUBLE=""),t&&(h.KITTY="",Object.assign(l,{uBlink:{value:0},uJoy:{value:0},uTwinkle:{value:.8}}));let c=new Me({vertexShader:Tv,fragmentShader:Av,uniforms:l,defines:h,transparent:n});return r!==void 0&&(c.side=r),c}var yi=Uint8Array,ir=Uint16Array,Ev=Int32Array,Dd=new yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Nd=new yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Cv=new yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ud=function(s,t){for(var e=new ir(31),i=0;i<31;++i)e[i]=t+=1<<s[i-1];for(var n=new Ev(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)n[r]=r-e[i]<<5|i;return{b:e,r:n}},Fd=Ud(Dd,2),kd=Fd.b,Rv=Fd.r;kd[28]=258,Rv[258]=28;var Od=Ud(Nd,0),Iv=Od.b,uS=Od.r,Yc=new ir(32768);for(ae=0;ae<32768;++ae)Tn=(ae&43690)>>1|(ae&21845)<<1,Tn=(Tn&52428)>>2|(Tn&13107)<<2,Tn=(Tn&61680)>>4|(Tn&3855)<<4,Yc[ae]=((Tn&65280)>>8|(Tn&255)<<8)>>1;var Tn,ae,ra=(function(s,t,e){for(var i=s.length,n=0,r=new ir(t);n<i;++n)s[n]&&++r[s[n]-1];var a=new ir(t);for(n=1;n<t;++n)a[n]=a[n-1]+r[n-1]<<1;var o;if(e){o=new ir(1<<t);var l=15-t;for(n=0;n<i;++n)if(s[n])for(var h=n<<4|s[n],c=t-s[n],u=a[s[n]-1]++<<c,f=u|(1<<c)-1;u<=f;++u)o[Yc[u]>>l]=h}else for(o=new ir(i),n=0;n<i;++n)s[n]&&(o[n]=Yc[a[s[n]-1]++]>>15-s[n]);return o}),aa=new yi(288);for(ae=0;ae<144;++ae)aa[ae]=8;var ae;for(ae=144;ae<256;++ae)aa[ae]=9;var ae;for(ae=256;ae<280;++ae)aa[ae]=7;var ae;for(ae=280;ae<288;++ae)aa[ae]=8;var ae,Bd=new yi(32);for(ae=0;ae<32;++ae)Bd[ae]=5;var ae;var Pv=ra(aa,9,1);var Lv=ra(Bd,5,1),Xc=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Wi=function(s,t,e){var i=t/8|0;return(s[i]|s[i+1]<<8)>>(t&7)&e},qc=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},Dv=function(s){return(s+7)/8|0},Nv=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new yi(s.subarray(t,e))};var Uv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Xi=function(s,t,e){var i=new Error(t||Uv[s]);if(i.code=s,Error.captureStackTrace&&Error.captureStackTrace(i,Xi),!e)throw i;return i},Fv=function(s,t,e,i){var n=s.length,r=i?i.length:0,a=n*8,o=!e,l=t.i,h=o||l!=2,c=t.f||0,u=t.p||0,f=t.b||0,d=t.l,m=t.d,y=t.m,p=t.n;if(!n||c&&!d)return o?new yi(0):e.subarray(0,t.b||0);o&&(e=new yi(n*3));var x=function(Rt){var ne=e.length;if(Rt>ne){var le=new yi(Math.max(ne*2,Rt));le.set(e),e=le}};do{if(!d){c=Wi(s,u,1);var v=Wi(s,u+1,3);if(u+=3,v)if(v==1)d=Pv,m=Lv,y=9,p=5;else if(v==2){var _=Wi(s,u,31)+257,g=Wi(s,u+10,15)+4,S=_+Wi(s,u+5,31)+1;u+=14;for(var I=new yi(S),C=new yi(19),L=0;L<g;++L)C[Cv[L]]=Wi(s,u+L*3,7);u+=g*3;for(var F=Xc(C),P=(1<<F)-1,z=ra(C,F,1),L=0;L<S;){var W=z[Wi(s,u,P)];u+=W&15;var M=W>>4;if(M<16)I[L++]=M;else{var Z=0,V=0;for(M==16?(V=3+Wi(s,u,3),u+=2,Z=I[L-1]):M==17?(V=3+Wi(s,u,7),u+=3):M==18&&(V=11+Wi(s,u,127),u+=7);V--;)I[L++]=Z}}var K=I.subarray(0,_),H=I.subarray(_);y=Xc(K),p=Xc(H),d=ra(K,y,1),m=ra(H,p,1)}else Xi(1);else{var M=Dv(u)+4,A=s[M-4]|s[M-3]<<8,w=M+A;if(w>n){l&&Xi(0);break}h&&x(f+A),e.set(s.subarray(M,Math.min(w,M+e.length-f)),f),t.b=f+=A,t.p=u=w*8,t.f=c;continue}if(u>a){l&&Xi(0);break}}h&&x(f+131072);for(var j=(1<<y)-1,mt=(1<<p)-1,xt=u;;xt=u){var Z=d[qc(s,u)&j],zt=Z>>4;if(u+=Z&15,u>a){l&&Xi(0);break}if(Z||Xi(2),zt<256)e[f++]=zt;else if(zt==256){xt=u,d=null;break}else{var $=zt-254;if(zt>264){var L=zt-257,ht=Dd[L];$=Wi(s,u,(1<<ht)-1)+kd[L],u+=ht}var yt=m[qc(s,u)&mt],Tt=yt>>4;yt||Xi(3),u+=yt&15;var H=Iv[Tt];if(Tt>3){var ht=Nd[Tt];H+=qc(s,u)&(1<<ht)-1,u+=ht}if(u>a){l&&Xi(0);break}h&&x(f+131072);var ut=f+$;if(f<H){var Ft=r-H,Se=Math.min(H,ut);for(Ft+f<0&&Xi(3);f<Se;++f)e[f]=i[Ft+f]}for(;f<ut;++f)e[f]=e[f-H]}}t.l=d,t.p=xt,t.b=f,t.f=c,d&&(c=1,t.m=y,t.d=m,t.n=p)}while(!c&&(h||f<e.length));return f!=e.length&&o?Nv(e,0,f):e.subarray(0,f)};var kv=new yi(0);var Ov=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&Xi(6,"invalid gzip data");var t=s[3],e=10;t&4&&(e+=(s[10]|s[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!s[e++]);return e+(t&2)},Bv=function(s){var t=s.length;return(s[t-4]|s[t-3]<<8|s[t-2]<<16|s[t-1]<<24)>>>0};function zd(s,t){var e=Ov(s),i=s.length-e-8,n=Bv(s);return(i<0||n>i*1032)&&Xi(6,"invalid gzip data"),Fv(s.subarray(e,-8),{i:2},t&&t.out||new yi(n),t&&t.dictionary)}var zv=typeof TextDecoder<"u"&&new TextDecoder,Vv=0;try{zv.decode(kv,{stream:!0}),Vv=1}catch{}var Sl=new Map;function Vd(s){let t=zd(new Uint8Array(s)),i=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),n=8+i,r=JSON.parse(new TextDecoder().decode(t.subarray(8,n))),a=t.slice(n).buffer;for(let o of r){let l=new Re,h=new Int16Array(a,o.p,o.vertices*3),c=new Float32Array(h.length);for(let u=0;u<h.length;u++)c[u]=h[u]*o.reach/32767;l.setAttribute("position",new re(c,3)),l.setAttribute("normal",new re(new Int8Array(a,o.n,o.vertices*4),4,!0)),l.setAttribute("key",new re(new Uint8Array(a,o.k,o.vertices*4),4)),o.j!==void 0&&(l.setAttribute("skinIndex",new re(new Uint8Array(a,o.j,o.vertices*4),4)),l.setAttribute("skinWeight",new re(new Uint8Array(a,o.w,o.vertices*4),4,!0))),l.setIndex(new re(o.wide?new Uint32Array(a,o.i,o.indices):new Uint16Array(a,o.i,o.indices),1)),l.computeBoundingBox(),l.computeBoundingSphere(),Sl.set(o.name,{geometry:l,paint:o.paint,bones:o.bones||[]})}}var nr=s=>Sl.get(s);function ce(s,{paint:t,sway:e=0,gloss:i=1,kitty:n=!1,fade:r=!1,side:a}={}){let o=Sl.get(s);if(!o)throw new Error(`No toy called ${s}`);let l=o.paint.map((u,f)=>t?.[f]??u),h=hi(l,{sway:e,gloss:i,kitty:n,fade:r,side:a}),c;if(o.geometry.attributes.skinIndex){c=new Pr(o.geometry,h);let u=o.bones.map(()=>new Hs),f=o.bones.map(d=>new D(...d.slice(2)));o.bones.forEach(([d,m],y)=>{u[y].name=d,u[y].position.copy(f[y]),m<0?c.add(u[y]):(u[y].position.sub(f[m]),u[m].add(u[y]))}),c.updateMatrixWorld(!0),c.bind(new Lr(u)),c.joint=Object.fromEntries(u.map(d=>[d.name,d])),c.rest=Object.fromEntries(u.map((d,m)=>[d.name,f[m]])),c.boundingSphere=new Ei(o.geometry.boundingSphere.center.clone(),o.geometry.boundingSphere.radius*1.4)}else c=new te(o.geometry,h),c.joint={},c.rest={};return c.name=s,c.look=h.uniforms,c.repaint=u=>Wc(o.paint.map((f,d)=>u?.[d]??f)).forEach((f,d)=>h.uniforms.uPaint.value[d].copy(f)),c}function Gd(s,t,{paint:e,sway:i=0,gloss:n=1}={}){let r=Sl.get(s),a=new vn(r.geometry,hi(r.paint.map((o,l)=>e?.[l]??o),{sway:i,gloss:n}),t);return a.look=a.material.uniforms,a.name=s,a}var Ne=[{id:"cove",name:"Cozy Cove",x0:-28,x1:28,depth:-9.2,fogTop:"#6fdcf5",fogDeep:"#1f6fca",fog:.036,hill:"#2f9ad8",ray:.5,skyTop:"#4fb0ff",skyLow:"#d9f5ff",sun:[.34,4.6,1],sunTint:"#fff6d0",cloud:.9,night:0,aurora:0,roof:0,top:"#93b3c6",low:"#3d6f96",light:"#fff1d2",power:.74,fill:"#5f93b0",rim:"#a4f0ff",ripple:.85,sand:"#ffe3ae",air:"#cdf0ff",mote:"#eafcff"},{id:"coral",name:"Coral Garden",x0:28,x1:88,depth:-10.8,fogTop:"#7fe0f2",fogDeep:"#3558c9",fog:.036,hill:"#7a7be8",ray:.45,skyTop:"#66b6ff",skyLow:"#ffe6f3",sun:[-.42,4.2,.9],sunTint:"#fff0d8",cloud:1,night:0,aurora:0,roof:0,top:"#a5aed0",low:"#4a5f9c",light:"#fff0dd",power:.74,fill:"#7a86c0",rim:"#ffd0f2",ripple:.8,sand:"#ffdcc6",air:"#ffe9f4",mote:"#fff0fa"},{id:"kelp",name:"Kelp Forest",x0:88,x1:148,depth:-11.6,fogTop:"#c9e685",fogDeep:"#15776f",fog:.042,hill:"#2f9a6a",ray:.75,skyTop:"#7cc6e8",skyLow:"#fff1bd",sun:[.3,2.7,1.2],sunTint:"#ffe08a",cloud:.6,night:0,aurora:0,roof:0,top:"#a7b483",low:"#3c6f5f",light:"#ffeeb4",power:.78,fill:"#6f9a78",rim:"#f2ffb0",ripple:.7,sand:"#ecdca0",air:"#fff3cf",mote:"#fff2a0"},{id:"ship",name:"Pirate Ship",x0:148,x1:210,depth:-11.4,fogTop:"#ff9d86",fogDeep:"#4b3596",fog:.036,hill:"#8a4aa6",ray:.55,skyTop:"#7a58c4",skyLow:"#ffc27d",sun:[-.3,1.5,1.7],sunTint:"#ffd98a",cloud:.8,night:0,aurora:0,roof:0,top:"#b395a8",low:"#604a90",light:"#ffd9ae",power:.76,fill:"#8d6aa8",rim:"#ffc79a",ripple:.55,sand:"#e8bda2",air:"#ffcfa0",mote:"#ffe0b8"},{id:"cave",name:"Glow Cave",x0:210,x1:272,depth:-11.6,fogTop:"#4a49b8",fogDeep:"#1b1650",fog:.05,hill:"#3a2f8e",ray:0,skyTop:"#23256a",skyLow:"#6a5fc0",sun:[-.3,9,.1],sunTint:"#c8b8ff",cloud:.1,night:0,aurora:0,roof:1,top:"#6a69b4",low:"#3a3484",light:"#b9b4ff",power:.46,fill:"#5a62c4",rim:"#9fe8ff",ripple:.12,sand:"#7f78c8",air:"#6a62b8",mote:"#9ff5ff"},{id:"snow",name:"Snowy Star Bay",x0:272,x1:334,depth:-11.4,fogTop:"#5b97e8",fogDeep:"#152366",fog:.034,hill:"#3558b8",ray:.28,skyTop:"#0d1548",skyLow:"#4b72c8",sun:[.36,4.8,.8],sunTint:"#eef4ff",cloud:.15,night:1,aurora:1,roof:0,top:"#8ea6e0",low:"#3f5298",light:"#dbe6ff",power:.66,fill:"#6f8bd6",rim:"#c4e4ff",ripple:.5,sand:"#d4e4ff",air:"#6f92dc",mote:"#e6f2ff"},{id:"castle",name:"Rainbow Castle",x0:334,x1:388,depth:-10.4,fogTop:"#ffb1dd",fogDeep:"#7358d8",fog:.026,hill:"#b07cf0",ray:.6,skyTop:"#a58bf5",skyLow:"#ffe3c8",sun:[.4,3.6,1.1],sunTint:"#fff3c0",cloud:1,night:.12,aurora:0,roof:0,top:"#c3add6",low:"#7a63b8",light:"#fff0e0",power:.76,fill:"#a088d8",rim:"#ffe0f8",ripple:.8,sand:"#ffd3ea",air:"#ffe0ee",mote:"#fff6c8"}],Gv=["fogTop","fogDeep","hill","skyTop","skyLow","sunTint","top","low","light","fill","rim","sand","air","mote"];for(let s of Ne){for(let t of Gv)s[t]=Hc(s[t]);s.light.multiplyScalar(s.power)}var sr={left:-23,right:383,top:13},$c=s=>Ne.find(t=>s<t.x1)||Ne[Ne.length-1],wl=s=>Ne.find(t=>t.id===s),Ct=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),bt=(s,t,e)=>s+(t-s)*e,ee=(s,t,e)=>{let i=Ct((e-s)/(t-s));return i*i*(3-2*i)};function oa(s,t=7){let e=Ne.indexOf($c(s)),i=Ne[e];return s<i.x0+t&&e>0?[Ne[e-1],i,.5+.5*ee(i.x0,i.x0+t,s)]:s>i.x1-t&&e<Ne.length-1?[i,Ne[e+1],.5*ee(i.x1-t,i.x1,s)]:[i,i,0]}var Hv=(s,t,e)=>{let[i,n,r]=oa(t,e);return bt(i[s],n[s],r)},Wv=[{x:187,z:-7,r:13,h:2.6},{x:361,z:-11,r:20,h:1.6},{x:302,z:-8,r:9,h:1.2}];function It(s,t=0){let e=Hv("depth",s,9)+.95*Math.sin(s*.105+.6)+.55*Math.sin(s*.213+2.1)+.2*Math.sin(s*.47+t*.35);t<-2&&(e+=.07*(-2-t)+.55*Math.sin(s*.19+t*.33)*ee(-3,-10,t)),t>1&&(e-=.16*(t-1)**1.5);for(let n of Wv){let r=((s-n.x)/n.r)**2+((t-n.z)/(n.r*.62))**2;r<4&&(e+=n.h*Math.exp(-r*1.6))}let i=ee(-9,-25,s+.35*(t+4));return i>0&&(e=bt(e,1.1+.05*(-23-s)-.02*Math.max(0,t),i**.8)),e}var hn={x0:210,x1:272},Zc=s=>ee(hn.x0+.5,hn.x0+6,s)*ee(hn.x1-.5,hn.x1-6,s);function qi(s){if(s<hn.x0-3||s>hn.x1+3)return 99;let t=-2.5+.6*Math.sin(s*.21+.4)+.35*Math.sin(s*.47+1);return bt(11,t,Zc(s)**.55)}var ye={uSkyTop:{value:new D},uSkyLow:{value:new D},uHill:{value:new D},uSun:{value:new D(.3,4,1)},uSunTint:{value:new D},uMoteTint:{value:new D},uRay:{value:.5},uCloud:{value:1},uNight:{value:0},uAurora:{value:0},uRoof:{value:0},uRainbow:{value:0},uParty:{value:0},uCam:{value:new Vt},uHalf:{value:new Vt(7,5)},uEye:{value:15}},la={...Bt,...ye},Tl={transparent:!0,depthWrite:!1,blending:Zs,blendSrc:Js,blendDst:us},Xv=`
float hash2(vec2 p) {   // whole-number arithmetic, so neighbouring cells always agree
  uvec2 q = uvec2(ivec2(floor(p)))*uvec2(1597334673U, 3812015801U);
  return float((q.x^q.y)*1597334673U)*2.3283064e-10;
}
float hash(float n) {return hash2(vec2(n, 7.));}
float bump(float x) {float i = floor(x), f = x-i; f = f*f*(3.-2.*f); return mix(hash(i), hash(i+1.), f);}
float noise(vec2 p) {
  vec2 i = floor(p), f = p-i; f = f*f*(3.-2.*f);
  return mix(mix(hash2(i), hash2(i+vec2(1., 0.)), f.x), mix(hash2(i+vec2(0., 1.)), hash2(i+vec2(1., 1.)), f.x), f.y);
}`;function Hd(){let s=new te(new Ci(2,2),new Me({uniforms:la,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 vAt;
      void main() {vAt = position.xy; gl_Position = vec4(position.xy, 1., 1.);}`,fragmentShader:`
      varying vec2 vAt;
      uniform float uTime, uRay, uCloud, uNight, uAurora, uRoof, uRainbow, uEye, uParty;
      uniform vec2 uCam, uHalf;
      uniform vec3 uSkyTop, uSkyLow, uHill, uSun, uSunTint;
      ${bl}
      ${sa}
      ${Xv}
      vec3 hue(float h) {return clamp(abs(fract(h+vec3(0., .667, .333))*6.-3.)-1., 0., 1.);}
      vec3 heaven(vec2 s) {
        float up = max(0., s.y);
        vec3 c = mix(uSkyLow, uSkyTop, pow(smoothstep(-.4, uHalf.y*1.55, up), .8));
        // Stars, then the northern lights.
        if (uNight > .01) {
          vec2 q = s*1.7+uCam*vec2(.035, .05), cell = floor(q), at = fract(q)-.5;
          float h = hash2(cell);
          vec2 o = .32*vec2(hash2(cell+7.)-.5, hash2(cell+13.)-.5)*2.;
          float tw = .55+.45*sin(uTime*(1.+3.*h)+h*40.);
          float r = length(at-o), size = .018+.05*pow(hash2(cell+3.), 6.);
          c += uNight*tw*step(.45, h)*(smoothstep(size*1.6, 0., r)+.22*smoothstep(size*7., 0., r)*step(.93, hash2(cell+5.)))*smoothstep(.1, 2., up);
        }
        if (uAurora > .01) {
          float x = s.x*.17+uCam.x*.012+uTime*.018;
          for (int i = 0; i < 2; i++) {
            float fi = float(i), bend = bump(x*2.1+fi*9.+uTime*.03)*2.4+fi*1.5;
            float band = up-1.1-bend, fall = exp(-max(0., band)*.52)*smoothstep(-.5, .25, band);
            float curtain = .35+.65*bump(x*15.+fi*31.+2.*sin(x*5.+uTime*.12));
            vec3 tint = mix(vec3(.16, 1., .55), mix(vec3(.2, .7, 1.), vec3(.85, .3, 1.), .5+.5*sin(x*3.+fi)), smoothstep(0., 3.2, band));
            c += uAurora*tint*fall*curtain*(.42-.1*fi);
          }
        }
        // Sun or moon with a soft glow.
        vec2 d = s-vec2(uSun.x*uHalf.x, uSun.y-uCam.y*.03); float r = length(d)/uSun.z;
        c += uSunTint*(.55*exp(-r*r*.16)+.3*exp(-r*.75))*(1.-.45*uNight);
        c = mix(c, uSunTint*mix(1.06, .96, uNight)+.05*smoothstep(.8, 0., r), smoothstep(.86, .82, r));
        // Puffy clouds.
        if (uCloud > .01) {
          vec2 q = vec2(s.x*.3+uCam.x*.022+uTime*.016, up*.62);
          float f = noise(q*1.3)*.55+noise(q*2.9+4.)*.28+noise(q*6.3+9.)*.17;
          float cover = smoothstep(.56, .62, f+.05*uCloud)*smoothstep(.5, 1.6, up)*smoothstep(9., 5., up)*smoothstep(.75, 1.9, r);
          float lit = noise(q*2.9+vec2(4., 4.35))*.6+.4*noise(q*6.3+vec2(9., 9.4));
          vec3 puff = mix(uSkyLow*.92+.1, vec3(1.)*mix(uSunTint, vec3(1.), .6), smoothstep(.75, .25, lit));
          c = mix(c, puff, cover*.86*min(1., uCloud));
        }
        if (uRainbow > .01) {
          vec2 a = s-vec2(-uCam.x*.02+7.4, -2.6); float ring = (length(a)-6.6)/2.5, step7 = ring*7.;
          float on = smoothstep(0., .5, uRainbow-(7.-step7))*smoothstep(0., .06, ring)*smoothstep(1., .94, ring);
          c = mix(c, hue(.98-ring*.8)*.9+.12, on*.62);
        }
        if (uParty > .01) c += uParty*.06*(.5+.5*sin(uTime*3.));
        // Islands on the horizon.
        float land = .24*bump(uCam.x*.02+s.x*.2+3.)+.5*pow(bump(uCam.x*.02+s.x*.11), 3.)-.12;
        c = mix(c, mix(uSkyLow, uHill, .34), smoothstep(land+.03, land-.01, up)*step(-.05, s.y)*(1.-uRoof));
        return c;
      }
      void main() {
        vec2 s = vAt*uHalf, pane = uCam+s*(uEye-uCut)/uEye;
        float sea = abs(pane.y) < 1.6 ? wave(pane.x, uCut) : 0.;
        vec3 color;
        if (pane.y > sea) color = heaven(s);
        else {
          float y = uCam.y+s.y;
          color = deep(y);
          // Three ranges of underwater hills, softer and paler with distance.
          for (int i = 0; i < 3; i++) {
            float fi = float(i), k = .16+.13*fi, X = uCam.x*k+s.x*(1.-.12*fi)+fi*37.;
            float h = 1.5*bump(X*.23)+.7*bump(X*.61+5.)+.5*pow(abs(sin(X*1.3+2.*bump(X*.4))), 3.)*bump(X*.27+9.);
            float top = (-10.6-uCam.y)*(.36+.17*fi)+h*(1.1-.12*fi)-.5*fi;
            float in_ = smoothstep(.05, -.05, s.y-top);
            vec3 hill = mix(color, uHill*mix(1., .42, smoothstep(0., -5., s.y-top)), .2+.13*fi);
            color = mix(color, hill+.05*uFogTop*smoothstep(-.55, 0., s.y-top), in_*(1.-uRoof));
          }
          // Sunbeams lean in from the surface.
          float a = s.x*.62+s.y*.3+uCam.x*.17;
          float beam = .6*pow(.5+.5*sin(a*1.7+2.*sin(a*.6+uTime*.09)+uTime*.13), 3.)+.4*pow(.5+.5*sin(a*4.3-uTime*.2+1.6*sin(a*1.3)), 4.);
          color += uRay*beam*.34*(uFogTop*.7+uSunTint*.3)*exp(min(0., y)*.17);
        }
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (hash2(gl_FragCoord.xy)-.5)/200.;
      }`}));return s.frustumCulled=!1,s.renderOrder=-100,s}function Wd(){let e=new Float32Array(4335),i=[];for(let a=0,o=0;a<=16;a++)for(let l=0;l<=84;l++)e[o++]=l/84*2-1,e[o++]=a/16,e[o++]=0;for(let a=0;a<16;a++)for(let o=0;o<84;o++){let l=a*85+o;i.push(l,l+1,l+84+1,l+1,l+84+2,l+84+1)}let n=new Re;n.setAttribute("position",new re(e,3)),n.setIndex(i);let r=new te(n,new Me({uniforms:la,...Tl,side:De,vertexShader:`
      uniform float uTime, uCut, uEye; uniform vec2 uCam, uHalf;
      varying vec3 vWorld, vSlope;
      ${sa}
      void main() {
        float z = uCut-(exp(position.y*5.6)-1.)*1.05;
        float x = uCam.x+position.x*uHalf.x*1.12*(uEye-z)/uEye;
        float calm = 1./(1.+max(0., uCut-z)*.05), y = wave(x, z);
        vSlope = vec3((wave(x+.12, z)-y)/.12, (wave(x, z+.12)-y)/.12, 0.)*calm;
        vWorld = vec3(x, y*calm, z);
        gl_Position = projectionMatrix*viewMatrix*vec4(vWorld, 1.);
      }`,fragmentShader:`
      uniform float uTime, uNight, uRoof; uniform vec3 uSkyTop, uSkyLow, uSun, uSunTint; uniform vec2 uHalf; uniform sampler2D uCaustic;
      varying vec3 vWorld, vSlope;
      ${bl}
      void main() {
        vec3 V = normalize(cameraPosition-vWorld); float far = length(cameraPosition-vWorld);
        float near = exp(-far*.03);
        vec2 small = vec2(sin(vWorld.x*5.1+vWorld.z*2.+uTime*2.1)+sin(vWorld.x*2.3-vWorld.z*4.3-uTime*1.6), sin(vWorld.z*6.1+uTime*1.9+vWorld.x))*.05*near;
        vec3 N = normalize(vec3(-vSlope.x-small.x, 1., -vSlope.y-small.y));
        vec4 c;
        if (cameraPosition.y > vWorld.y) {
          float mirror = .05+.95*pow(1.-abs(dot(V, N)), 4.);
          vec3 sea = mix(uFogTop, uFogDeep, .3+.2*near);
          vec3 color = mix(sea, mix(uSkyLow, uSkyTop, .25), clamp(mirror, 0., .82));
          vec3 sun = normalize(vec3(uSun.x*uHalf.x, uSun.y*.55, -15.));
          color = min(color, vec3(.86)); color += uSunTint*pow(max(0., dot(reflect(-V, N), sun)), 90.)*.5;
          color += .16*texture2D(uCaustic, vWorld.xz*.11+uTime*.015).r*near;
          color = mix(color, mix(uSkyLow, uFogTop, .25), smoothstep(40., 190., far));
          c = vec4(color, 1.)*mix(.8, 1., smoothstep(15., 34., far));
        } else {
          float net = texture2D(uCaustic, vWorld.xz*vec2(.1, .07)+uTime*vec2(.012, .02)).r+.6*texture2D(uCaustic, vWorld.xz*vec2(.17, .1)-uTime*vec2(.016, .01)).r;
          vec3 color = mix(uFogTop*1.12, uAir*1.05+.06, clamp(.2+.7*net+.8*abs(small.x), 0., 1.));
          c = vec4(color, 1.)*clamp((.3+.75*net)*exp(-(far-13.)*.062), 0., .92);
        }
        c *= 1.-uRoof;
        gl_FragColor = c;
        gl_FragColor.rgb /= max(.0001, c.a);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= c.a;
      }`}));return r.frustumCulled=!1,r.renderOrder=5,r}function Xd(){let t=[[.045,0],[.012,1],[-.035,.8],[-.075,.26],[-.9,.1],[-3.2,0]],e=[],i=[];for(let[a,o]of t)for(let l=0;l<=150;l++)e.push(l/150*2-1,a,o);for(let a=0;a<t.length-1;a++)for(let o=0;o<150;o++){let l=a*151+o;i.push(l,l+150+1,l+1,l+1,l+150+1,l+150+2)}let n=new Re;n.setAttribute("position",new re(new Float32Array(e),3)),n.setIndex(i);let r=new te(n,new Me({uniforms:la,...Tl,side:De,vertexShader:`
      uniform float uTime, uCut; uniform vec2 uCam, uHalf; varying float vA;
      ${sa}
      void main() {
        float x = uCam.x+position.x*uHalf.x*1.05; vA = position.z;
        gl_Position = projectionMatrix*viewMatrix*vec4(x, wave(x, uCut)+position.y, uCut, 1.);
      }`,fragmentShader:`
      varying float vA; uniform vec3 uAir; uniform float uRoof;
      void main() {
        float a = vA*.92*(1.-uRoof);
        gl_FragColor = vec4(mix(uAir, vec3(1.), .55), 1.);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb*a, a);
      }`}));return r.frustumCulled=!1,r.renderOrder=20,r}function qd(s=150){let t=new ls,e=new Ci(1,1);t.index=e.index,t.setAttribute("position",e.attributes.position);let i=new Float32Array(s*4);for(let r=0;r<i.length;r++)i[r]=Math.random();t.setAttribute("seed",new Vi(i,4)),t.instanceCount=s;let n=new te(t,new Me({uniforms:la,...Tl,vertexShader:`
      attribute vec4 seed; uniform float uTime, uNight, uRoof, uEye; uniform vec2 uCam, uHalf; varying vec2 vAt; varying float vA, vCold;
      void main() {
        float z = mix(-9., 4.5, seed.z);
        vec2 room = uHalf*1.15*(uEye-z)/uEye, p = (seed.xy*2.-1.)*room;
        // At night half of them are snowflakes, which live above the water.
        float flake = step(.5, uNight)*step(.45, seed.w);
        vec2 speed = mix(vec2(.1, .09*(seed.w-.3)), vec2(-.5, -1.-.8*seed.x), flake);
        p += speed*uTime+mix(.16, .4, flake)*vec2(sin(uTime*(.3+.5*flake)+seed.w*30.), cos(uTime*.4+seed.x*40.)*(1.-flake));
        vec2 w = uCam+mod(p-uCam+room, room*2.)-room;
        float wet = step(w.y, -.08);
        vA = mix(wet*(.25+.5*seed.w)*(.6+.4*sin(uTime*(.7+seed.w)+seed.x*50.)), (1.-wet)*.95, flake);
        vCold = flake;
        float size = mix(mix(.022, .07, seed.w*seed.w)*(1.+uRoof*1.6), .045+.07*seed.x, flake);
        vAt = position.xy*2.;
        gl_Position = projectionMatrix*viewMatrix*vec4(w+position.xy*size*2., z, 1.);
      }`,fragmentShader:`
      uniform vec3 uMoteTint; uniform float uRoof; varying vec2 vAt; varying float vA, vCold;
      void main() {
        float r = length(vAt), a = (uRoof > .5 ? exp(-r*r*5.)*1.25 : smoothstep(1., .35, r))*vA*step(r, 1.);
        gl_FragColor = vec4(uMoteTint, 1.);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb*a, a*(1.-.7*uRoof));
      }`}));return n.frustumCulled=!1,n.renderOrder=12,n}var qv=new Or(1,28,20);function Xn(){let s={...la,uWobble:{value:0},uTint:{value:new Zt(1,1,1,0)},uShow:{value:1}},t=new te(qv,new Me({uniforms:s,...Tl,vertexShader:`
      uniform float uTime, uWobble; varying vec3 vNormal, vWorld;
      void main() {
        vec3 p = position*(1.+(.018+.12*uWobble)*sin(uTime*5.+position.y*4.+position.x*3.)+.02*sin(uTime*3.1+position.z*5.));
        vec4 w = modelMatrix*vec4(p, 1.); vWorld = w.xyz; vNormal = normalize(mat3(modelMatrix)*normal);
        gl_Position = projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      uniform float uTime, uShow; uniform vec4 uTint; uniform sampler2D uStudio; varying vec3 vNormal, vWorld;
      void main() {
        vec3 N = normalize(vNormal), V = normalize(cameraPosition-vWorld);
        float edge = 1.-max(0., dot(N, V)), rim = pow(edge, 2.6);
        vec3 film = .55+.45*cos(6.283*(edge*1.4+N.y*.35+uTime*.07+vec3(0., .33, .67)));
        float shine = texture2D(uStudio, N.xy*.49+.5).b; shine *= shine;
        float a = clamp(.07+.62*rim+shine*1.5, 0., 1.);
        vec3 c = mix(vec3(1.), film, .55*rim+.25);
        c = mix(c, uTint.rgb, uTint.a);
        gl_FragColor = vec4(c*(.82+.3*shine), 1.);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb*a, a*.86)*uShow;
      }`}));return t.renderOrder=10,t.skin=s,t}var $d=35,Yv=Math.tan($d*Math.PI/360),Yd={fogTop:Bt.uFogTop,fogDeep:Bt.uFogDeep,hill:ye.uHill,skyTop:ye.uSkyTop,skyLow:ye.uSkyLow,sunTint:ye.uSunTint,top:Bt.uAmbientTop,low:Bt.uAmbientLow,light:Bt.uKey,fill:Bt.uFill,rim:Bt.uRim,air:Bt.uAir,mote:ye.uMoteTint},Al=class{constructor(t){this.renderer=new xl({canvas:t,antialias:!0,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor("#2a86c8"),this.renderer.sortObjects=!0,this.renderer.info.autoReset=!1,this.scene=new rs,this.camera=new qe($d,1,.6,420),this.x=0,this.y=-4,this.tall=9.6,this.shake=0,this.quality=1,this.scene.add(Hd(),Wd(),Xd(),qd()),this.mood(0)}resize(t,e,i){this.width=t,this.height=e,this.ratio=i,this.aspect=t/e,this.sharpen(),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix()}sharpen(t=this.quality){this.quality=t;let e=Math.sqrt(33e5/(this.width*this.height));this.renderer.setPixelRatio(Math.max(.75,Math.min(this.ratio,2,e)*t)),this.renderer.setSize(this.width,this.height,!1)}fit(t){return this.aspect>1?t:t*bt(1,1/this.aspect,.92)}place(t,e,i){this.x=t,this.y=e,this.tall=i;let n=i/2/Yv,r=ye.uHalf.value;r.set(i/2*this.aspect,i/2),ye.uCam.value.set(t,e),ye.uEye.value=n,this.halfW=r.x,this.halfH=r.y,this.eye=n,this.camera.position.set(t,e,n),this.camera.updateMatrixWorld()}mood(t){let[e,i,n]=oa(t);for(let r in Yd)Yd[r].value.lerpVectors(e[r],i[r],n);Bt.uFog.value=bt(e.fog,i.fog,n),Bt.uRipple.value=bt(e.ripple,i.ripple,n),ye.uRay.value=bt(e.ray,i.ray,n),ye.uCloud.value=bt(e.cloud,i.cloud,n),ye.uNight.value=bt(e.night,i.night,n),ye.uAurora.value=bt(e.aurora,i.aurora,n),ye.uRoof.value=bt(e.roof,i.roof,n),ye.uSun.value.set(bt(e.sun[0],i.sun[0],n),bt(e.sun[1],i.sun[1],n),bt(e.sun[2],i.sun[2],n)),this.roof=ye.uRoof.value,this.night=ye.uNight.value}toWorld(t,e,i){return i.x=this.x+(t/this.width*2-1)*this.halfW,i.y=this.y-(e/this.height*2-1)*this.halfH,i}toScreen(t,e,i=0){let n=this.eye/(this.eye-i);return{x:((t-this.x)*n/this.halfW*.5+.5)*this.width,y:(.5-(e-this.y)*n/this.halfH*.5)*this.height}}sees(t,e,i=1,n=0){let r=(this.eye-n)/this.eye;return Math.abs(t-this.x)<this.halfW*r+i&&Math.abs(e-this.y)<this.halfH*r+i}render(){this.renderer.info.reset(),this.renderer.render(this.scene,this.camera)}};function El(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return(i=0,n=1)=>i+(n-i)*e()}function Rl(s,t,e,i,n){let r=new Re;return r.setAttribute("position",new re(new Float32Array(s),3)),t&&r.setAttribute("normal",new re(new Float32Array(t),3)),r.setAttribute("key",new re(new Uint8Array(e),4)),n&&r.setAttribute("tint",new re(new Float32Array(n),3)),r.setIndex(i),t||r.computeVertexNormals(),r.computeBoundingSphere(),r}var $v=s=>{let[t,e,i]=oa(s,10);return t.sand.clone().lerp(e.sand,i)};function jd(s){let t=hi(["#ffffff"],{gloss:.12,sand:!0,tint:!0}),e=.7,i=42,n=[5.5,4,2.8,1.8,1,.3,-.4,-1.2,-2,-3,-4,-5.2,-6.6,-8.2,-10,-12,-14.5,-17.5,-21,-26,-32,-42];for(let r=-44;r<404;r+=i){let a=Math.round(i/e),o=[],l=[],h=[],c=[],u=[];for(let d of n)for(let m=0;m<=a;m++){let y=r+m*e,p=It(y,d),x=.15,v=new D(-(It(y+x,d)-It(y-x,d))/(2*x),1,-(It(y,d+x)-It(y,d-x))/(2*x)).normalize();o.push(y,p,d),l.push(v.x,v.y,v.z),h.push(0,255,0,0);let M=$v(y),A=p>-.15?1.06:1;c.push(M.x*A,M.y*A,M.z*A)}for(let d=0;d<n.length-1;d++)for(let m=0;m<a;m++){let y=d*(a+1)+m;u.push(y,y+1,y+a+1,y+1,y+a+2,y+a+1)}let f=new te(Rl(o,l,h,u,c),t);f.name="floor",s.add(f)}}function Qd(s){let t=hi(["#ffffff"],{gloss:.5,tint:!0,side:De}),e=new Nt("#4d3f96"),i=new Nt("#8f7fe0"),n=new Nt("#4fc4c0"),r=[],a=[],o=[],l=[],h=.5,c=hn.x0-4,u=Math.round((hn.x1-hn.x0+8)/h),f=30,d=(p,x)=>.5*Math.sin(p*.9+x*3.1)+.35*Math.sin(p*1.9-x*5.3+1)+.22*Math.sin(p*3.7+x*9+2);for(let p=0;p<=f;p++)for(let x=0;x<=u;x++){let v=c+x*h,M=p/f,A=Zc(v),w=Math.min(qi(v),12),_=It(v,-13)-1,g,S,I=34*(1-A);if(M<.3){let P=M/.3;g=Math.min(bt(_,w-1.6+I,P**.9),-.3),S=-14.5-2*Math.sin(P*Math.PI)-(1-A)*62}else if(M<.62){let P=(M-.3)/.32;g=w-1.6*(1-ee(0,.5,P))+I*(1-P),S=bt(-14.5,-.4,P)-(1-A)*62*(1-P)}else if(M<.74){let P=(M-.62)/.12*Math.PI/2;g=w+1.1*(1-Math.cos(P)),S=-.4+1.9*Math.sin(P)}else{let P=(M-.74)/.26;g=w+1.1+P*(14.5-w),S=1.5-.4*P}let C=d(v,M*6),L=M<.3?1.4:M<.62?.8:M<.8?.45:.6;M>.3&&M<.74?g-=C*L*.55:S+=C*L*.5,r.push(v+.2*Math.sin(M*14+v),g,S),a.push(0,Math.round(255*Ct(M<.62?.5+.45*M:.95)),0,0);let F=e.clone().lerp(i,Ct(.45+.5*C+(M>.62?.12:-.12)));M>.6&&M<.8&&F.lerp(n,.5*Ct(.3+C)),o.push(F.r,F.g,F.b)}let m=p=>r[p*3+1]>-.35;for(let p=0;p<f;p++)for(let x=0;x<u;x++){let v=p*(u+1)+x;p<f*.3&&m(v)&&m(v+1)||l.push(v,v+1,v+u+1,v+1,v+u+2,v+u+1)}let y=new te(Rl(r,null,a,l,o),t);return y.name="cave",s.add(y),y}function Zd(s,t,e,i,n=.35){let r=El(i),a=[],o=[],l=[],h=[],c=5;for(let u=0;u<s;u++){let f=r(0,6.28),d=r(0,.22)*t,m=Math.cos(f)*d*.6,y=Math.sin(f)*d*.6,p=t*r(.55,1),x=r(-.7,.7),v=r(.3,1)*n*p,M=e*r(.7,1.1),A=a.length/3;for(let w=0;w<=c;w++)for(let _ of[-1,1]){let g=w/c,S=M*(1-g**2.2)*(.75+.5*Math.sin(g*3));a.push(m+Math.cos(f)*v*g*g+Math.cos(x)*S*_,p*g-.08,y+Math.sin(f)*v*g*g+Math.sin(x)*S*_);let I=new D(-Math.sin(x)*.8+_*.35,.45,Math.cos(x)).normalize();o.push(I.x,I.y,I.z),l.push(g>.55?1:0,Math.round(110+145*g),Math.round(255*g),0)}for(let w=0;w<c;w++){let _=A+w*2;h.push(_,_+1,_+2,_+1,_+3,_+2)}}return Rl(a,o,l,h)}function Jc(s,t){let e=El(t),i=[],n=[],r=[],a=[],o=22,l=5,h=u=>[Math.sin(u*5+t)*.16*s*.12*u,Math.cos(u*4+t)*.1*s*.1*u];for(let u=0;u<=o;u++)for(let f=0;f<l;f++){let d=u/o,m=f/l*6.283,y=.1*(1.15-d*.8),[p,x]=h(d);i.push(p+Math.cos(m)*y,d*s-.3,x+Math.sin(m)*y),n.push(Math.cos(m),0,Math.sin(m)),r.push(2,Math.round(150+105*d),Math.round(255*d),0)}for(let u=0;u<o;u++)for(let f=0;f<l;f++){let d=u*l+f,m=u*l+(f+1)%l;a.push(d,d+l,m,m,d+l,m+l)}let c=Math.round(s*3.1);for(let u=0;u<c;u++){let f=.07+.93*(u+.3)/c,d=u*2.4+e(-.3,.3),m=bt(1.95,1.05,f)*e(.85,1.1),y=.34*e(.85,1.15),[p,x]=h(f),v=i.length/3,M=6,A=Math.cos(d),w=Math.sin(d)*.8;for(let _=0;_<=M;_++)for(let g of[-1,0,1]){let S=_/M,I=y*Math.sin(Math.PI*Math.min(1,S*.93+.07)**.7),C=.07*Math.sin(S*9+u)*g;i.push(p+A*m*S-w*I*g,f*s-.3+m*(.55*S-.62*S*S)+C+(g?0:-.03),x+w*m*S+A*I*g);let L=new D(-A*.2-w*g*.25,.9,-w*.2+A*g*.25+.3).normalize();n.push(L.x,L.y,L.z),r.push(g?0:1,Math.round(150+105*f*(.7+.3*S)),Math.round(255*Ct(f+.18*S)),0)}for(let _=0;_<M;_++)for(let g of[0,1]){let S=v+_*3+g;a.push(S,S+1,S+3,S+1,S+4,S+3)}}return Rl(i,n,r,a)}var Jd={grass:()=>Zd(9,.95,.06,5),ribbon:()=>Zd(8,2.3,.1,9,.22),kelp_a:()=>Jc(8.6,3),kelp_b:()=>Jc(6.2,8),kelp_c:()=>Jc(4.2,5)},LS=new D(0,1,0),Kd=new ai,DS=new qt,Zv=new D,Jv=new D,Kv=new sn,Cl=class{constructor(t){this.scene=t,this.kinds=new Map,this.cell=null,this.count=0}add(t,{x:e,y:i,z:n,size:r=1,turn:a=0,lean:o=0,paint:l,sway:h=0,shade:c=1,flip:u=!1}){let f=n<-4.6&&nr(t+".far")?t+".far":t,d=f+"|"+(l||"").toString()+"|"+h,m=this.kinds.get(d);m||this.kinds.set(d,m={name:f,paint:l,sway:h,list:[]});let y=Jd[t]?null:nr(t).geometry;m.list.push({x:e,y:i,z:n,size:r,turn:a,lean:o,shade:c,flip:u,r:(y?y.boundingSphere.radius+y.boundingSphere.center.length():9)*r})}build(){for(let t of this.kinds.values()){let e=Jd[t.name],i=Math.min(t.list.length,e?120:48),n=e?e():nr(t.name).geometry,r=e?[]:nr(t.name).paint,a=e?t.paint:r.map((l,h)=>t.paint?.[h]??l),o=new vn(n,hi(a,{sway:t.sway,gloss:e?.5:1,side:e?De:void 0}),i);o.frustumCulled=!1,o.count=0,o.name=t.name,o.setColorAt(0,new Nt(1,1,1)),t.mesh=o,t.room=i,this.scene.add(o);for(let l of t.list)Kd.setFromEuler(Kv.set(l.flip?Math.PI:0,l.turn,l.lean,"ZYX")),l.matrix=new qt().compose(Zv.set(l.x,l.y,l.z),Kd,Jv.setScalar(l.size))}}update(t){let e=`${Math.round(t.x/1.6)} ${Math.round(t.y/1.6)} ${Math.round(t.tall)}`;if(e===this.cell)return;this.cell=e,this.count=0;let i=new Nt;for(let n of this.kinds.values()){let r=0;for(let a of n.list)r<n.room&&t.sees(a.x,a.y,a.r+1.9,a.z)&&(n.mesh.setMatrixAt(r,a.matrix),n.mesh.setColorAt(r++,i.setScalar(a.shade)));n.mesh.count=r,n.mesh.visible=r>0,this.count+=r,n.mesh.instanceMatrix.needsUpdate=!0,n.mesh.instanceColor&&(n.mesh.instanceColor.needsUpdate=!0)}}},jv={cove:["#9aa7c9","#8fe0b0"],coral:["#a79bd6","#ffb7d2"],kelp:["#8aa287","#b6dc6c"],ship:["#8d78b4","#e79aa8"],snow:["#8fa5e0","#f4faff"],castle:["#c3a4ec","#ffd3ef"],cave:["#6a5cb8","#58c9c4"]},Qv={cove:[["coral_branch",1.1,.7,1.1,["#ff7f7a","#ffe0d0"]],["coral_tubes",.8,.6,1,["#ffb84d","#ffe6b0","#a8621d"]],["coral_brain",.7,.6,1],["coral_fan",.8,.7,1.1,["#ff8fc0","#ffd0e6"]],["anemone",.8,.7,1.1],["starfish",.5,.45,.7],["grass",7,.8,1.5,["#3fae78","#8fe08a"]],["ribbon",1.6,.7,1.1,["#2f9f86","#7fdc9a"]]],coral:[["coral_branch",1.6,.8,1.5],["coral_antler",1.5,.8,1.4],["coral_tubes",1.4,.8,1.5],["coral_brain",1.1,.7,1.4,["#ff9ecb","#c2558e"]],["coral_fan",1.5,.9,1.6],["coral_plate",1.4,.9,1.5],["anemone",1.2,.8,1.4],["grass",6,.8,1.5,["#7a5fd0","#ff9ad8"]],["ribbon",1.2,.7,1.1,["#c44f9e","#ff9fcf"]]],kelp:[["kelp_a",2.6,.85,1.12,["#5d9a3c","#a9cc58","#7a8a35"]],["kelp_b",2.4,.85,1.15,["#7fae3f","#cfe070","#8a8a35"]],["kelp_c",2,.8,1.2,["#4f9a55","#a6dc78","#5f7a35"]],["coral_tubes",.8,.7,1.1,["#ffb347","#ffe39a","#a85f1d"]],["coral_plate",.8,.8,1.2,["#f2a74e","#ffe7b0","#b46d2c"]],["anemone",.8,.8,1.2,["#e8894a","#ffe0a8","#ffb52e"]],["grass",9,.9,1.8,["#4d8f3c","#c3dc62"]]],ship:[["coral_branch",1.1,.7,1.3,["#ff7a8a","#ffd9c0"]],["coral_antler",1.1,.7,1.2,["#f08a5a","#ffe0b0"]],["coral_fan",1,.8,1.3,["#b06ae0","#f0b8ff"]],["coral_brain",.8,.7,1.1,["#f2a08a","#a8504e"]],["hoard",.5,.5,.85],["grass",6,.8,1.4,["#8a5aa8","#ff9f8f"]],["ribbon",1.4,.8,1.2,["#a24f8e","#ffa08a"]]],cave:[["crystals",2,.6,1.4],["crystals",1,.6,1.2,["#ff7ad0*.55","#ffc0ee*.9","#5a3f86"]],["crystals",1,.6,1.2,["#3fd6e8*.5","#b0fbff*.9","#3f4f86"]],["glowcap",2.6,.8,1.7],["glowcap",1.2,.8,1.4,["#dfe8ff*.12","#ff62b8*.4","#fff0b0*1.1","#ffc2e8*.7"]],["grass",7,.8,1.5,["#3a4fb0*.05","#5ff0e0*.55"]]],snow:[["crystals",1.6,.6,1.4,["#8fd0ff*.2","#e6f8ff*.45","#7f9ad8"]],["coral_branch",1.1,.7,1.2,["#6f9cf0","#e8f4ff"]],["coral_fan",.9,.8,1.3,["#8f8cf5","#dcdcff"]],["coral_plate",.8,.8,1.2,["#a8d0ff","#ffffff","#7a94d8"]],["anemone",.8,.7,1.1,["#7a9af0","#d8e8ff","#ff9fd8"]],["grass",6,.8,1.4,["#4a78c8","#c4e8ff"]],["ribbon",1.2,.7,1.1,["#3f6cc0","#9fd0ff"]]],castle:[["coral_branch",1.2,.8,1.3,["#ff7fc4","#fff0fa"]],["coral_antler",1,.7,1.2,["#ffb35c","#fff0c0"]],["coral_tubes",1,.7,1.2,["#7fc8ff","#e0f4ff","#3f6fae"]],["coral_fan",1.1,.8,1.3,["#c98bff","#f3dcff"]],["coral_brain",.8,.7,1.1,["#9ff0c8","#4fae88"]],["coral_plate",.8,.7,1.1,["#ffe27a","#fffbe0","#e8a83c"]],["anemone",1,.7,1.1],["grass",6,.8,1.5,["#b06ae8","#ffc0f0"]],["ribbon",1.2,.7,1.1,["#ff7fbf","#ffd6a8"]]]},Kc={grass:.22,ribbon:.3,kelp_a:.5,kelp_b:.45,kelp_c:.35,coral_fan:.09,anemone:.13,coral_branch:.03,coral_antler:.03,coral_tubes:.03,glowcap:.05};function tp(s,t){for(let n of Ne){let r=El(n.x0*7+91),a=n.x1-n.x0,o=[],l=(u,f,d)=>f>-2.4&&t.some(([m,y])=>Math.abs(u-m)<y+d*.6)||n.id==="cave"&&(u<n.x0+3||u>n.x1-3)&&f<-8?!1:o.every(([m,y,p])=>Math.hypot(u-m,(f-y)*1.25)>(d+p)*.62),h=(u,f,d,m)=>{for(let y=0;y<14;y++){let p=r(),x=m??(p<.5?r(-10.5,-3.6):p<.88?r(-3.4,-1.3):r(1.7,3)),v=r(n.x0,n.x1),M=u==="grass"||u==="ribbon",A=M?.3:f*(u.startsWith("kelp")?.7:1.15),w=x>1.4?f*.62:x<-5?f*1.35:f,_=It(v,x);if(_>-1.6||!l(v,x,A))continue;M||o.push([v,x,A]);let g=u==="coral_fan"?r(1.1,2):r(0,6.28);s.add(u,{x:v,y:_-(M?.02:.12*w),z:x,size:w,turn:u==="starfish"?1.57+r(-.3,.3):g,lean:M?0:r(-.1,.1),paint:d,sway:Kc[u]||0,shade:r(.9,1.06)});return}},c=jv[n.id];for(let u=0;u<a/6.5;u++)h(["rock_a","rock_b","rock_c"][u%3],r(.45,.95),c);for(let u=0;u<a/9;u++)h(["rock_b","rock_a"][u%2],r(1,1.9),c,r(-16,-9));for(let[u,f,d,m,y]of Qv[n.id])for(let p=0;p<f*a/10;p++)h(u,r(d,m),y)}let e=El(77),i=wl("cave");for(let n=0;n<74;n++){let r=e(i.x0+3.5,i.x1-3.5),a=n%3?e(-10,-1):e(-1,.6),o=e(.5,1.25)*(a>-1?.7:1.2),l=["#ff7ad0*.55","#ffc0ee*.9","#5a3f86"],h=["#3fd6e8*.5","#b0fbff*.9","#3f4f86"];s.add("crystals",{x:r,y:qi(r)+.35,z:a,size:o,turn:e(0,6.28),lean:e(-.16,.16),flip:!0,paint:[void 0,l,h][n%3],shade:e(.9,1.05)})}}var Ii=0,An=1,ms=2,Qc=3,ve=4,eu=5,t1=6,ha=7,e1=8,iu=9,gs=10,En=11,i1=12,nu=13,Il=128,rr=8,tu=2,Ri=Math.PI*2;function n1(s,t,e=t*.52,i=5,n=-Math.PI/2){s.beginPath();for(let r=0;r<i*2;r++){let a=n+r*Math.PI/i,o=r%2?e:t;s.lineTo(Math.cos(a)*o,Math.sin(a)*o)}s.closePath()}function s1(s,t){s.beginPath(),s.moveTo(0,t*.86),s.bezierCurveTo(-t*1.5,-t*.16,-t*.86,-t*1.12,0,-t*.42),s.bezierCurveTo(t*.86,-t*1.12,t*1.5,-t*.16,0,t*.86),s.closePath()}function r1(){let s=document.createElement("canvas");s.width=Il*rr,s.height=Il*tu;let t=s.getContext("2d"),e=(o,l)=>{t.save(),t.translate((o%rr+.5)*Il,(Math.floor(o/rr)+.5)*Il),t.fillStyle=t.strokeStyle="#fff",t.lineJoin=t.lineCap="round",l(),t.restore()},i=(o,l)=>{let h=t.createRadialGradient(0,0,0,0,0,o);for(let[c,u]of l)h.addColorStop(c,`rgba(255,255,255,${u})`);t.fillStyle=h,t.beginPath(),t.arc(0,0,o,0,Ri),t.fill()},n=(o,l)=>{o(),t.lineWidth=l,t.stroke(),t.fill()};e(Ii,()=>i(58,[[0,1],[.25,.85],[.6,.28],[1,0]])),e(An,()=>{i(54,[[0,.05],[.7,.1],[.9,.42],[.97,.85],[1,0]]),t.lineWidth=7,t.beginPath(),t.arc(0,0,38,3.6,4.7),t.stroke(),t.beginPath(),t.arc(17,-30,4.5,0,Ri),t.fillStyle="#fff",t.fill(),t.lineWidth=4,t.globalAlpha=.6,t.beginPath(),t.arc(0,0,40,.7,1.4),t.stroke()});let r=(o,l,h)=>{t.fillStyle=t.strokeStyle="rgb(214,214,214)",n(o,l),t.save(),t.scale(.84,.84),t.translate(-2,-4),t.fillStyle=t.strokeStyle="#fff",n(o,l),t.restore(),h?.()};e(ms,()=>r(()=>n1(t,44,24),16)),e(Qc,()=>r(()=>s1(t,42),10)),e(ve,()=>{i(60,[[0,.7],[.2,.3],[1,0]]),t.fillStyle="#fff",t.beginPath();for(let o=0;o<4;o++){let l=o*Math.PI/2;t.lineTo(Math.cos(l)*60,Math.sin(l)*60),t.quadraticCurveTo(Math.cos(l+.785)*7,Math.sin(l+.785)*7,Math.cos(l+1.571)*60,Math.sin(l+1.571)*60)}t.fill()}),e(eu,()=>{t.beginPath(),t.ellipse(-14,28,20,15,-.4,0,Ri),t.fill(),t.lineWidth=9,t.beginPath(),t.moveTo(3,24),t.lineTo(3,-40),t.quadraticCurveTo(12,-18,32,-12),t.stroke()}),e(t1,()=>{t.lineWidth=8;for(let o=0;o<6;o++)t.save(),t.rotate(o*Math.PI/3),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-48),t.moveTo(-13,-40),t.lineTo(0,-27),t.lineTo(13,-40),t.stroke(),t.restore()}),e(ha,()=>{t.beginPath(),t.roundRect?t.roundRect(-34,-22,68,44,8):t.rect(-34,-22,68,44),t.fill()}),e(e1,()=>{for(let o=0;o<5;o++){let l=o*Ri/5-1.57;t.beginPath(),t.arc(Math.cos(l)*27,Math.sin(l)*27,21,0,Ri),t.fill()}t.fillStyle="rgb(255,226,120)",t.beginPath(),t.arc(0,0,14,0,Ri),t.fill()}),e(iu,()=>{t.lineWidth=9,t.beginPath(),t.arc(0,0,52,0,Ri),t.stroke()}),e(gs,()=>{t.beginPath(),t.moveTo(0,-46),t.bezierCurveTo(8,-20,28,0,28,18),t.arc(0,18,28,0,Math.PI),t.bezierCurveTo(-28,0,-8,-20,0,-46),t.fill()}),e(En,()=>{for(let[o,l,h]of[[-18,6,30],[18,8,28],[0,-14,32],[2,18,28]])t.save(),t.translate(o,l),i(h*1.15,[[0,.9],[.6,.7],[1,0]]),t.restore()}),e(i1,()=>{t.beginPath(),t.ellipse(0,18,26,21,0,0,Ri),t.fill();for(let[o,l]of[[-31,-7],[-12,-26],[12,-26],[31,-7]])t.beginPath(),t.ellipse(o,l,10.5,13.5,o*.012,0,Ri),t.fill()}),e(nu,()=>{t.lineWidth=15,t.beginPath(),t.moveTo(-26,-30),t.lineTo(26,-30),t.lineTo(-26,30),t.lineTo(26,30),t.stroke()});let a=new Nr(s);return a.premultiplyAlpha=!0,a.anisotropy=2,a}var ip={transparent:!0,depthWrite:!1,blending:Zs,blendSrc:Js,blendDst:us},Wt=s=>{let t=parseInt(s.slice(1),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]},Yi=["#ff6fae","#ffd84a","#6fe3ff","#a98bff","#7cf0a4","#ff9f5a"].map(Wt),jc=[1,1,1],ep=s=>s[Math.random()*s.length|0],qn=(s,t)=>s+(t-s)*Math.random(),Pl=class{constructor(t,e=900){this.room=e,this.live=[];let i=new ls,n=new Ci(1,1);i.index=n.index,i.setAttribute("position",n.attributes.position),this.at=new Vi(new Float32Array(e*4),4),this.look=new Vi(new Float32Array(e*4),4),this.turn=new Vi(new Float32Array(e*4),4);for(let[r,a]of[["at",this.at],["look",this.look],["turn",this.turn]])a.setUsage(Kr),i.setAttribute(r,a);i.instanceCount=0,this.geometry=i,this.mesh=new te(i,new Me({uniforms:{uMap:{value:r1()}},...ip,vertexShader:`
        attribute vec4 at, look, turn; varying vec2 vUv; varying vec4 vLook; varying float vAdd;
        void main() {
          float c = cos(turn.x), s = sin(turn.x); vec2 p = position.xy*at.w*vec2(1., turn.w);
          vUv = (vec2(mod(turn.y, ${rr}.), ${tu-1}.-floor(turn.y/${rr}.))+(position.xy*.985+.5))/vec2(${rr}., ${tu}.);
          vLook = look; vAdd = turn.z;
          gl_Position = projectionMatrix*viewMatrix*vec4(at.xy+vec2(p.x*c-p.y*s, p.x*s+p.y*c), at.z, 1.);
        }`,fragmentShader:`
        uniform sampler2D uMap; varying vec2 vUv; varying vec4 vLook; varying float vAdd;
        void main() {vec4 t = texture2D(uMap, vUv)*vLook.a; gl_FragColor = vec4(t.rgb*vLook.rgb, t.a*(1.-vAdd));}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=30,t.add(this.mesh),this.calm=!1}put(t){this.live.length>=this.room&&this.live.shift(),this.live.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:.2,grow:0,life:1,age:0,cell:Ii,tint:jc,alpha:1,add:0,turn:0,spin:0,drag:0,fall:0,sway:0,fade:.35,flip:0,wet:0,...t})}burst(t,e,i,n,r={}){this.calm&&(n=Math.ceil(n*.6));for(let a=0;a<n;a++){let o=r.even?a/n*Ri+(r.from||0):qn(r.from??0,r.to??Ri),l=Array.isArray(r.speed)?qn(...r.speed):r.speed??2,h=r.around??0,c={...r,x:t+Math.cos(o)*h,y:e+Math.sin(o)*h,z:i+qn(-1,1)*(r.deep??.3),vx:Math.cos(o)*l+(r.vx||0),vy:Math.sin(o)*l+(r.vy||0),size:Array.isArray(r.size)?qn(...r.size):r.size??.2,life:Array.isArray(r.life)?qn(...r.life):r.life??1,tint:Array.isArray(r.tint?.[0])?ep(r.tint):r.tint||jc,cell:Array.isArray(r.cell)?ep(r.cell):r.cell??Ii,turn:r.turn??(r.upright?qn(-.4,.4):qn(0,Ri)),spin:(r.spin||0)*qn(-1,1)};this.put(c)}}bubbles(t,e,i,n,r={}){this.burst(t,e,i,n,{cell:An,speed:[.2,1.2],size:[.08,.26],life:[.8,2.2],drag:1.6,fall:-1.5,sway:.5,deep:.4,turn:0,wet:1,...r})}sparkle(t,e,i,n=8,r=Yi){this.burst(t,e,i,n,{cell:[ve,ve,ms],speed:[.6,2.6],size:[.16,.42],life:[.4,.9],drag:2.5,tint:r,add:.6,spin:2})}hearts(t,e,i,n=5){this.burst(t,e,i,n,{cell:Qc,from:.7,to:2.44,speed:[.8,2],size:[.22,.42],life:[.8,1.5],drag:1.3,fall:-.7,sway:.6,upright:!0,tint:[Wt("#ff5f98"),Wt("#ff8fc0"),Wt("#ff3f78")]})}confetti(t,e,i,n=60){this.burst(t,e,i,n,{cell:[ha,ha,ms,Qc],from:.5,to:2.64,speed:[4,11],size:[.14,.3],life:[1.6,3.2],drag:1.9,fall:2.6,sway:1.2,spin:7,flip:9,tint:Yi,deep:1.4})}ring(t,e,i,n=2,r=jc,a=.5){this.put({x:t,y:e,z:i,cell:iu,size:n*.25,grow:n*1.9,life:a,tint:r,alpha:.8,fade:1,add:.4})}splash(t,e,i){let n=Math.round(8+i*2.2);this.burst(t,e,.3,n,{cell:gs,from:.55,to:2.6,speed:[i*.35,i*.95],size:[.09,.26],life:[.5,1.1],fall:13,turn:0,tint:[[.93,.99,1],[.75,.93,1]],around:.3,deep:.8}),this.burst(t,e,.5,Math.round(5+i*.5),{cell:En,from:.2,to:2.94,speed:[.8,2.2],size:[.3,.7],life:[.35,.7],drag:3,alpha:.65,grow:.8,around:.4}),this.bubbles(t,e-.5,0,Math.round(5+i),{vy:-i*.25,around:.4}),this.ripple(t,0,Math.min(.34,.05+i*.026))}ripple(t,e,i){let n=Bt.uSplash.value;this.next=((this.next??-1)+1)%n.length,n[this.next].set(t,Bt.uTime.value,i,0)}update(t){let e=this.at.array,i=this.look.array,n=this.turn.array,r=0,a=0;for(let o of this.live){if(o.age+=t,o.age>=o.life)continue;let l=Math.exp(-o.drag*t);if(o.vx*=l,o.vy=o.vy*l-o.fall*t,o.vz*=l,o.x+=(o.vx+(o.sway?Math.sin(o.age*4+o.life*50)*o.sway:0))*t,o.y+=o.vy*t,o.z+=o.vz*t,o.turn+=o.spin*t,o.size+=o.grow*t,o.wet&&o.y>Ye(o.x)-.05)continue;this.live[r++]=o;let h=1-o.age/o.life,c=o.alpha*Math.min(1,h/o.fade)*Math.min(1,o.age*14+.3),u=a++*4;e[u]=o.x,e[u+1]=o.y,e[u+2]=o.z,e[u+3]=o.size*(o.cell===ve?Math.sin(Math.PI*Math.min(1,h*1.1)):1),i[u]=o.tint[0],i[u+1]=o.tint[1],i[u+2]=o.tint[2],i[u+3]=c,n[u]=o.turn,n[u+1]=o.cell,n[u+2]=o.add,n[u+3]=o.flip?Math.cos(o.age*o.flip+o.life*9):1}this.live.length=r,this.geometry.instanceCount=a,this.mesh.visible=a>0;for(let o of[this.at,this.look,this.turn])o.clearUpdateRanges(),o.addUpdateRange(0,a*4),o.needsUpdate=!0}},Ll=class{constructor(t,e=48){this.length=e,this.points=[],this.show=0;let i=new Re;this.position=new re(new Float32Array(e*2*3),3),this.info=new re(new Float32Array(e*2*3),3),this.position.setUsage(Kr),this.info.setUsage(Kr),i.setAttribute("position",this.position),i.setAttribute("info",this.info);let n=[];for(let r=0;r<e-1;r++){let a=r*2;n.push(a,a+1,a+2,a+1,a+3,a+2)}i.setIndex(n),this.geometry=i,this.mesh=new te(i,new Me({uniforms:{uTime:Bt.uTime},...ip,side:De,vertexShader:"attribute vec3 info; varying vec3 vInfo; void main() {vInfo = info; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.);}",fragmentShader:`
        varying vec3 vInfo; uniform float uTime;
        vec3 hue(float h) {return clamp(abs(fract(h+vec3(0., .667, .333))*6.-3.)-1., 0., 1.);}
        void main() {
          float v = vInfo.x, band = floor(v*7.)/7., edge = smoothstep(0., .06, v)*smoothstep(1., .94, v);
          vec3 c = mix(hue(.97-band*.92), vec3(1.), .2+.12*sin(vInfo.y*3.-uTime*9.));
          float a = vInfo.z*edge*.9; gl_FragColor = vec4(c*a, a*.8);
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1,t.add(this.mesh)}update(t,e,i,n,r,a=.62){let o=this.points;this.show+=(r-this.show)*(1-Math.exp(-t*(r>this.show?14:5))),(r>.01||o.length)&&o.unshift({x:e,y:i,z:n,a:this.show,age:0,s:(o[0]?.s||0)+(o[0]?Math.hypot(e-o[0].x,i-o[0].y):0)});for(let c of o)c.age+=t;for(;o.length>this.length||o.length&&o[o.length-1].age>.85;)o.pop();if(this.mesh.visible=o.length>2,!this.mesh.visible)return;let l=this.position.array,h=this.info.array;for(let c=0;c<this.length;c++){let u=o[Math.min(c,o.length-1)],f=o[Math.max(0,Math.min(c,o.length-1)-1)],d=o[Math.min(o.length-1,c+1)],m=f.x-d.x,y=f.y-d.y,p=Math.hypot(m,y)||1;m/=p,y/=p;let x=Math.min(1,u.age/.85),v=a*(1-x*.55)*.5*Math.min(1,.3+c*.12),M=Math.sin(u.s*2.2+u.age*7)*.09*x,A=c<o.length?u.a*(1-x)**.7:0;for(let w of[0,1]){let _=(c*2+w)*3,g=(w*2-1)*v+M;l[_]=u.x-y*g,l[_+1]=u.y+m*g,l[_+2]=u.z-.25,h[_]=m>=0?w:1-w,h[_+1]=u.s,h[_+2]=A}}this.position.needsUpdate=this.info.needsUpdate=!0}clear(){this.points.length=0,this.mesh.visible=!1}};var np=Math.PI/180,a1=7.6,sp=14.5,ar=15,su=1/172.4,ru=[222,0,58],o1=(s,t,e)=>[-(s-ru[0])*su,(e-ru[2])*su,(t-ru[1])*su],or=Qr.damp,Nl=["fur","face","tail","heart","inner","bow","belt","fins","eyes"],Yn={fur:"#13d5ce",face:"#fff5e8",tail:"#13d5ce",heart:"#228ed5",inner:"#ff84c1",bow:"#228ed5",belt:"#116bcd",fins:"#347cdf",eyes:"#197ec0"},rp=s=>s.split("*")[0],ap=s=>s.includes("*"),l1=(s,t,e,i=0)=>{let n=new Nt(rp(s)).lerp(new Nt(rp(t)),e);return i&&n.offsetHSL(i*.12,0,i),"#"+n.getHexString()};function h1(s){let t={...Yn,...s},i=t.tail===Yn.tail&&t.heart===Yn.heart?["#10c1d1","#13d5ce","#0cc5d1","#228ed5","#347cdf","#116bcd"]:ap(t.tail)?Array(6).fill(t.tail):[[0,-.045],[0,.03],[.07,-.01],[.6,0],[.82,.05],[1,-.05]].map(([r,a])=>l1(t.tail,t.heart,ap(t.heart)?r*.35:r,a)),n="#10121b";return[t.face,t.fur,t.inner,"#ff84c1",n,"#fffcf5",t.eyes,t.bow,n,t.belt,t.fins,n,...i,t.heart,t.inner]}var op=["face","fur","inner","inner","eyes","eyes","eyes","bow","bow","belt","fins","fins","tail","tail","tail","tail","tail","tail","heart","inner"],xs=[112,0,158],ca={crown:["head",xs,1.4],flowers:["head",[112,0,150],1.16],partyhat:["head",xs,1.3],unihorn:["head",[66,0,150],1.5],pirate:["head",xs,1.38],santa:["head",xs,1.3],antennae:["head",xs,1.12],strawberry:["head",xs,1.24],bobble:["head",xs,1.22],heartglasses:["head",[48,0,79],1],starglasses:["head",[48,0,79],1],roundglasses:["head",[48,0,79],1],wings:["body",[246,0,132],1.5],cape:["body",[200,0,43],1.04],scarf:["body",[194,0,43],1]},Dl=class{constructor(t,e={}){this.hooks=e,this.mesh=ce("kitty",{kitty:!0}),this.look=this.mesh.look,this.joint=this.mesh.joint,this.pose=new ze,this.pose.rotation.order="YZX",this.pose.add(this.mesh),t.add(this.pose),this.x=0,this.y=-4,this.z=0,this.vx=this.vy=0,this.facing=1,this.yaw=62*np,this.pitch=0,this.roll=0,this.phase=0,this.time=0,this.curl=.2,this.air=!1,this.flip=0,this.flipFor=0,this.flipTime=0,this.kind=0,this.dash=0,this.still=0,this.joy=0,this.blink=2,this.blinkAt=0,this.sink=0,this.waveFor=0,this.nextWave=6,this.purr=0,this.squash=0,this.squashV=0,this.bow=0,this.bowV=0,this.head=[0,0],this.gaze=null,this.path=[],this.worn={},this.limits=[sr.left,sr.right],this.rested=0,this.colors={...Yn},this.script=null,this.turnTo=null,this.size=1}paint(t){this.colors={...Yn,...t},this.mesh.repaint(h1(this.colors))}wear(t,e){let i=this.worn[t];if(i?.name===e||(i&&(i.mesh.removeFromParent(),i.mesh.material.dispose(),delete this.worn[t]),!e))return;let[n,r,a]=ca[e],o=o1(...r),l=this.mesh.rest[n],h=ce(e,{sway:e==="cape"?.16:e==="scarf"?.05:0});h.scale.setScalar(a),h.position.set(o[0]*(1-a)-l.x,o[1]*(1-a)-l.y,o[2]*(1-a)-l.z),this.joint[n].add(h),this.worn[t]={name:e,mesh:h}}cheer(t=1.4){this.joy=Math.max(this.joy,t)}bounce(t=1){this.squashV+=5*t}hello(){this.waveFor=1.7}toss(t,e,i,n,r,{flips:a=1,then:o}={}){let l={x:this.x,y:this.y,z:this.z},h=0;this.air=!0,this.dash=0,this.flipFor=a?r*.92:0,this.flipTime=0,this.kind=0,Math.abs(t-l.x)>.5&&(this.facing=Math.sign(t-l.x)),this.script=c=>{h+=c;let u=Math.min(1,h/r);return this.x=bt(l.x,t,u),this.y=bt(l.y,e,u)+n*4*u*(1-u),this.z=bt(l.z,i,ee(0,1,u)),u<1?!0:(this.script=null,this.vy=(e-l.y-4*n)/r,this.vx=(t-l.x)/r,o?.(),!!this.script)}}put(t,e){this.x=t,this.y=e,this.z=0,this.vx=this.vy=0,this.air=!1,this.flip=this.flipFor=0,this.dash=0,this.script=null,this.path.length=0,this.trail()}zoom(){this.dash=.85,this.bounce(.7)}knock(t,e){this.vx=t,this.vy=e,this.dash=0,this.bounce(1.2)}leap(t,e,i=5.5){let n=Ye(this.x),r=Ct(e+.3,n+1.1,n+i);this.vy=Math.sqrt(2*ar*Math.max(.8,r-this.y));let a=this.vy/ar;this.vx=Ct((t-this.x)/a*.98,-8.6,8.6),this.launch(r-n)}launch(t){this.air=!0,this.sink=0;let e=this.vy/ar+Math.sqrt(2*Math.max(.5,t)/ar);this.flipFor=0,this.flipTime=0,t>2.4?(this.flipFor=e*.82,this.kind=Math.random()<.72?0:1):t>1.5&&Math.random()<.3&&(this.flipFor=e*.8,this.kind=1),this.bounce(.8),this.hooks.leap?.(this.vy,t)}update(t,e){this.time+=t,this.dash=Math.max(0,this.dash-t),this.joy=Math.max(0,this.joy-t);let i=this.x,n=this.y;this.script?(this.script(t)===!1&&(this.script=null),t>0&&(this.vx=bt(this.vx,(this.x-i)/t,.4),this.vy=bt(this.vy,(this.y-n)/t,.4)),this.still=0):this.air?this.fly(t,e):this.swim(t,e),this.trail(),this.animate(t,e)}swim(t,e){let i=Ye(this.x),n=0,r=0,a=1.7;if(this.sink+=t,e){let l=e.x-this.x,h=Math.min(e.y,i+3)-this.y,c=Math.hypot(l,h)||1,u=ee(.2,2.5,c)*a1;n=l/c*u,r=h/c*u,a=4.8,Math.abs(l)>.45&&(this.facing=Math.sign(l))}if(this.dash>0){let l=this.facing,h=0;if(e){l=e.x-this.x,h=e.y-this.y;let c=Math.hypot(l,h);c>.8?(l/=c,h/=c):(l=this.facing,h=0)}n=l*sp,r=h*sp,a=9}let o=1-Math.exp(-a*t);if(this.vx+=(n-this.vx)*o,this.vy+=(r-this.vy)*o,this.x+=this.vx*t,this.y+=this.vy*t,this.y>i-1&&this.sink>.28&&e&&e.y>i+.7&&this.vy>-1)return this.leap(e.x,e.y,this.dash>0?7.4:5.5);if(this.y>i-.1){if(this.vy>6.5)return this.vy=Math.min(this.vy,11),this.launch(this.vy**2/2/ar);this.y+=(i-.1-this.y)*(1-Math.exp(-t*9)),this.vy>0&&(this.vy*=Math.exp(-t*12))}this.contain(t)}fly(t,e){if(this.vy-=ar*t,e&&Math.abs(e.x-this.x)>.6&&(this.vx+=(Ct((e.x-this.x)*2.2,-7.5,7.5)-this.vx)*(1-Math.exp(-1.5*t))),Math.abs(this.vx)>.8&&(this.facing=Math.sign(this.vx)),this.x+=this.vx*t,this.y+=this.vy*t,this.y>qi(this.x+this.facing*.8)-.9&&qi(this.x+this.facing*.8)<20&&(this.vx=-this.facing*2.2,this.x+=this.vx*t,this.vy=Math.min(this.vy,0)),this.contain(t),this.vy<0&&this.y<Ye(this.x)-.15){let i=-this.vy;this.air=!1,this.flipFor=0,this.sink=0,this.vy*=.62,this.vx*=.8,this.bounce(-.9),this.hooks.splash?.(i)}}contain(t){let[e,i]=this.limits;this.x<e&&(this.x=e,this.vx<0&&(this.hooks.wall?.(-1,-this.vx),this.vx*=-.25)),this.x>i&&(this.x=i,this.vx>0&&(this.hooks.wall?.(1,this.vx),this.vx*=-.25));let n=It(this.x)+.86,r=qi(this.x)-1;this.y<n&&(this.vy<-3&&(this.hooks.sand?.(-this.vy),this.bounce(-.5)),this.y=bt(this.y,n,1-Math.exp(-t*22)),this.y<n-.35&&(this.y=n-.35),this.vy<0&&(this.vy*=-.12)),!this.air&&this.y>r&&(this.y=Math.max(r,n),this.vy>0&&(this.vy>3&&this.hooks.roof?.(this.vy),this.vy*=-.15))}trail(){let t=this.path,e=t[0];e&&Math.hypot(e.x-this.x,e.y-this.y)<.1||(t.unshift({x:this.x,y:this.y,z:this.z,s:e?e.s+Math.min(2,Math.hypot(e.x-this.x,e.y-this.y)):0,air:this.air||this.y>0}),t.length>260&&(t.length=260))}behind(t,e){let i=this.path,n=i[0].s-t,r=0;for(;r<i.length-1&&i[r].s>n;)r++;let a=i[r],o=i[Math.max(0,r-1)],l=o.s>a.s?Ct((n-a.s)/(o.s-a.s)):0;return e.x=bt(a.x,o.x,l),e.y=bt(a.y,o.y,l),e.air=a.air,e}animate(t,e){let i=Math.hypot(this.vx,this.vy),n=this.time,r=this.joint,a=i>.7||e||this.air;this.still=a?0:this.still+t;let o=this.still>1.1,l=this.facing>0,h=o?60:this.dash>0?24:36;if(l||(h=180-h),this.turnTo!==null)this.yaw=or(this.yaw,this.turnTo,9,t);else{let F=h*np,P=Ct(F-this.yaw,-7.4*t,7.4*t);this.yaw+=Math.abs(F-this.yaw)>.4?P:(F-this.yaw)*(1-Math.exp(-7*t))}let c=this.turnTo!==null?0:Math.atan2(this.vy,Math.abs(this.vx)+(this.air?2.4:1.5))*ee(.4,3.4,i);this.pitch=or(this.pitch,c,this.air?8:6.5,t);let u=0,f=0;if(this.flipFor>0){this.flipTime+=t;let F=ee(0,1,this.flipTime/this.flipFor);this.kind?f=F*Math.PI*2:u=-F*Math.PI*2,this.flipTime>this.flipFor&&(this.flipFor=0)}this.phase+=t*(2.5+i*1.22+(this.air?5:0)),this.squashV+=(-150*this.squash-13*this.squashV)*t,this.squash=Ct(this.squash+this.squashV*t,-.26,.3);let d=this.squash+(this.dash>0?.1:0),m=this.air?0:Math.sin(n*1.75)*.085*(1-.7*Ct(i/4));this.pose.position.set(this.x,this.y+m,this.z),this.pose.scale.set((1+d)*this.size,(1-d*.6)*this.size,(1-d*.5)*this.size),this.pose.rotation.set(f+this.roll+Math.sin(this.phase*.5)*.05,-this.yaw,this.pitch+u+Math.sin(this.phase+1)*.045*(.5+i*.12),"YZX");let y=bt(.06,.15,Ct(i/7))*(this.dash>0?1.5:1)*(this.purr>0?1.7:1),p=F=>Math.sin(this.phase-F*.62)*y;this.curl=or(this.curl,this.air?.16:bt(.1,.5,Ct(i/8)),5,t);let x=(this.yaw-Math.PI/2)*.72,v=this.curl;r.t1.rotation.z=p(1)*.5,r.t2.rotation.z=p(2)*.8,r.t3.rotation.z=p(3),r.t4.rotation.set(0,x*.12,.46*v+p(4)*1.15),r.t5.rotation.set(0,x*.3,.58*v+p(5)*1.3),r.t6.rotation.set(0,x*.3,.4*v+p(6)*1.3),r.heart.rotation.set(0,x*.28,p(7)*1.5);let M=0,A=0;if(this.gaze&&this.turnTo===null){let F=this.gaze.x-this.x,P=this.gaze.y-this.y,z=Math.hypot(F,P)||1;A=Ct(P/z,-.8,.8)*.3,M=(Math.sign(F)===this.facing?-.1:.34)*this.facing}else o&&(M=Math.sin(n*.55)*.22,A=Math.sin(n*.83)*.08);this.head[0]=or(this.head[0],M,4,t),this.head[1]=or(this.head[1],A-(a?this.pitch*.12:0),4,t),r.head.rotation.set(o?Math.sin(n*.9)*.07:0,this.head[0],this.head[1]+Math.sin(this.phase-.6)*.035);let w=Ct((i-3)/5)*.55,_=(1-Ct(i/9))*.24+.05;if(r.pawL.rotation.set(0,0,w+Math.sin(this.phase*.9)*_),r.pawR.rotation.set(0,0,w+Math.sin(this.phase*.9+2.6)*_),this.nextWave-=o?t:0,this.nextWave<0&&(this.nextWave=7+Math.random()*8,this.hello(),this.hooks.idle?.()),this.waveFor>0){this.waveFor-=t;let F=Math.min(1,this.waveFor*4,(1.7-this.waveFor)*5),P=l?r.pawR:r.pawL;P.rotation.set((l?-1:1)*(.5+.32*Math.sin(n*13))*F,0,-1.15*F+P.rotation.z*(1-F))}let g=Math.sin(this.phase*.8)*.22;r.finL.rotation.set(-g*.6,g,0),r.finR.rotation.set(g*.6,-g,0);let S=Math.max(0,Math.sin(n*1.13+.4)-.94)*16*Math.sin(n*34),I=Ct(i/12)*.3;r.earL.rotation.set(S*.2,0,I),r.earR.rotation.set(-Math.max(0,Math.sin(n*.87+2)-.95)*18*Math.sin(n*31)*.2,0,I),this.bowV+=(-90*this.bow-7*this.bowV-this.vy*1.4+this.squashV*2)*t,this.bow=Ct(this.bow+this.bowV*t,-.5,.5),r.bow.rotation.set(this.bow*.5,0,this.bow);let C=this.worn.back?.mesh.joint;if(C?.wingL){let F=Math.sin(n*(this.air?26:6+i))*(this.air?.5:.28);C.wingL.rotation.x=.2+F,C.wingR.rotation.x=-.2-F}this.blink-=t,this.blink<0&&(this.blink=1.8+Math.random()*3.4,this.blinkAt=.17),this.blinkAt=Math.max(0,this.blinkAt-t),this.purr=Math.max(0,this.purr-t);let L=this.joy>0||this.purr>0?1:this.blinkAt>0?Math.sin(Math.PI*this.blinkAt/.17):0;this.look.uBlink.value=L>this.look.uBlink.value?Math.min(L,this.look.uBlink.value+t*14):Math.max(L,this.look.uBlink.value-t*11),this.look.uJoy.value=or(this.look.uJoy.value,this.joy>0||this.purr>0?1:0,20,t),Bt.uPush.value.set(this.x,this.y,.1,.28+.5*Ct(i/7))}};var Gt=Qr.damp,lp=Math.PI/180,hp=1/172.4,Ie={turtle:{area:"coral",toy:"turtle",voice:1.25,parent:{name:"Mama Tilly",size:2.1,paint:{0:"#5fc873",1:"#9a7bff",2:"#d9ccff",8:"#ffb3e0"},wear:["bobble",1.25,[-.06,-.02,0]],voice:.82},kids:[{id:"pip",name:"Pip"},{id:"dot",name:"Dot",paint:{0:"#a5e27a",1:"#5fb4ff",2:"#c2e4ff",8:"#fff3b0"}},{id:"coco",name:"Coco",paint:{0:"#74dba6",1:"#ffb93f",2:"#ffe6ab",8:"#ff8a66"}}]},seahorse:{area:"kelp",toy:"seahorse",voice:1.45,parent:{name:"Papa Sandy",size:2.1,paint:{0:"#ff8747",1:"#fff0c4",2:"#e0483c",5:"#8a3b12",8:"#ffc05a"},wear:["roundglasses",.98,[.115,-.05,0]],voice:.62},kids:[{id:"peanut",name:"Peanut"},{id:"twirl",name:"Twirl",paint:{0:"#ff98cd",1:"#fff0f7",2:"#a45cf5",5:"#8a3fc0",8:"#d39bff"}},{id:"minty",name:"Minty",paint:{0:"#62e0bd",1:"#effff8",2:"#2f9fe0",5:"#1f7fae",8:"#8fe8ff"}}]},octopus:{area:"ship",toy:"octopus",voice:1.35,parent:{name:"Captain Inky",size:2.15,paint:{0:"#4f74e0",1:"#d3e2ff",4:"#e79a1f",7:"#3655bd"},wear:["pirate",1.6,[0,-.01,0]],voice:.56},kids:[{id:"squiggle",name:"Squiggle"},{id:"wiggle",name:"Wiggle",paint:{0:"#ff8a8a",1:"#ffe3c8",4:"#b8373f",7:"#ea5f6b"}},{id:"giggle",name:"Giggle",paint:{0:"#58c9f2",1:"#e0f8ff",4:"#1f6fb8",7:"#359ed8"}}]},axolotl:{area:"cave",toy:"axolotl",voice:1.6,parent:{name:"Mama Lottie",size:2.1,paint:{0:"#ff8ab6",1:"#ffe3ee",2:"#dc3f8a",8:"#ff6fa8"},wear:["flowers",1.05,[.03,-.02,0]],voice:.95},kids:[{id:"poppy",name:"Poppy"},{id:"bean",name:"Bean",paint:{0:"#c9b2ff",1:"#f0e8ff",2:"#7a5cff",5:"#4a2fa8",8:"#b090ff"}},{id:"sunny",name:"Sunny",paint:{0:"#ffe188",1:"#fff8d8",2:"#ff973b",5:"#b8601d",8:"#ffc860"}}]},narwhal:{area:"snow",toy:"narwhal",voice:1.3,parent:{name:"Queen Nora",size:2.2,paint:{0:"#5f8bea",1:"#edf4ff",2:"#ffd84a",3:"#ffa92e",9:"#456fd0"},wear:["crown",1.5,[-.14,-.05,0]],voice:.74},kids:[{id:"twinkle",name:"Twinkle"},{id:"snowy",name:"Snowy",paint:{0:"#e9f2ff",1:"#ffffff",2:"#ffc0e6",3:"#ff8fcf",6:"#5a7fd8",9:"#c0d6fa"}},{id:"berry",name:"Berry",paint:{0:"#b79aff",1:"#f6f0ff",2:"#9ff0ff",3:"#4fd0f0",6:"#6a3fc8",9:"#9775ec"}}]}},Cn=Object.keys(Ie),Fl=Cn.flatMap(s=>Ie[s].kids.map((t,e)=>({...t,kind:s,i:e,voice:Ie[s].voice*(1+.1*(e-1))}))),lr=s=>Fl.find(t=>t.id===s),c1=(s,t)=>t?Array.from({length:12},(e,i)=>t[i]):void 0,u1=Array.from({length:8},(s,t)=>{let e=(t+.5)*Math.PI/4;return new D(Math.sin(e),0,Math.cos(e))}),cp={turtle(s,t,e){let i=Math.sin(t)*(.3+.42*e);s.finL.rotation.set(i,.16*Math.cos(t),0),s.finR.rotation.set(-i,-.16*Math.cos(t),0);let n=Math.sin(t*1.3+1)*.3;s.legL.rotation.set(n*.6,n,0),s.legR.rotation.set(-n*.6,n,0),s.head.rotation.set(0,Math.sin(t*.31)*.14,Math.sin(t-.7)*.07)},seahorse(s,t,e){s.t1.rotation.z=Math.sin(t*.7)*.09-.1*e,s.t2.rotation.z=Math.sin(t*.7-.7)*.13-.14*e,s.t3.rotation.z=Math.sin(t*.7-1.4)*.24,s.fan.rotation.y=Math.sin(t*3.4)*.4,s.head.rotation.set(0,Math.sin(t*.4)*.14,Math.sin(t*.7+1)*.09)},octopus(s,t,e){let i=Math.sin(t*.9),n=Math.max(0,i)**1.5;for(let r=0;r<8;r++)s["a"+r].quaternion.setFromAxisAngle(u1[r],.2-(.34+.3*e)*n+.12*Math.sin(t*.7+r*1.9))},axolotl(s,t,e){let i=.16+.2*e;s.t1.rotation.y=Math.sin(t)*i*.6,s.t1b.rotation.y=Math.sin(t-.5)*i,s.t2.rotation.y=Math.sin(t-1.2)*i*1.5,s.t2.rotation.z=Math.sin(t*.5)*.1;let n=Math.sin(t*.8)*.13;s.gillL.rotation.set(n,.2*e,0),s.gillR.rotation.set(-n,-.2*e,0),s.armL.rotation.z=Math.sin(t)*.4,s.armR.rotation.z=-Math.sin(t)*.4,s.legL.rotation.z=-Math.sin(t+.6)*.4,s.legR.rotation.z=Math.sin(t+.6)*.4,s.head.rotation.set(0,Math.sin(t*.36)*.14,Math.sin(t*.5)*.06)},narwhal(s,t,e){let i=.1+.16*e;s.t1.rotation.z=Math.sin(t)*i,s.t2.rotation.z=Math.sin(t-.8)*i*1.9;let n=Math.sin(t*.8)*.3;s.finL.rotation.set(n,.15,0),s.finR.rotation.set(-n,-.15,0)},whale(s,t,e){cp.narwhal(s,t,e)},crab(s,t,e){s.clawL.rotation.set(.12*Math.sin(t*1.7),0,.2*Math.sin(t)),s.clawR.rotation.set(-.12*Math.sin(t*1.7+1),0,.2*Math.sin(t+1.4)),s.legL.rotation.z=Math.sin(t*3)*.24*e,s.legR.rotation.z=-Math.sin(t*3)*.24*e,s.eyes.rotation.set(Math.sin(t*.8)*.08,0,0)},puffer(s,t){s.tail.rotation.y=Math.sin(t*1.6)*.42;let e=Math.sin(t*2.6)*.42;s.finL.rotation.y=e,s.finR.rotation.y=-e},sleeper(s,t){s.tail.rotation.y=Math.sin(t*.7)*.18;let e=Math.sin(t*.8)*.2;s.finL.rotation.y=e,s.finR.rotation.y=-e,s.cap.rotation.set(Math.sin(t*.6)*.06,0,Math.sin(t*.8)*.1),s.lamp.rotation.set(Math.sin(t*.7)*.12,0,Math.sin(t*.9)*.12)},penguin(s,t,e){let i=.25+Math.sin(t*2)*(.18+.4*e);s.finL.rotation.x=i,s.finR.rotation.x=-i},jelly(){}},f1={turtle:3.6,seahorse:3.4,octopus:3.6,axolotl:5,narwhal:4.2,whale:1.3,crab:4,puffer:4,sleeper:1.6,penguin:3,jelly:2.4},Pi=class{constructor(t,e,{size:i=1,paint:n,sway:r=0,fade:a}={}){this.kind=e,this.size=i,this.mesh=ce(e,{paint:c1(e,n),sway:r,fade:a}),this.joint=this.mesh.joint,this.pose=new ze,this.pose.rotation.order="YZX",this.pose.add(this.mesh),t.add(this.pose),this.x=this.y=this.z=0,this.yaw=90*lp,this.pitch=0,this.roll=0,this.t=Math.random()*20,this.v=0,this.facing=1,this.squash=0,this.squashV=0,this.spin=0,this.show=1,this.front=40,this.look=this.mesh.look,this.px=null,this.speed=0,this.vy=0,this.reach=(this.mesh.geometry.boundingSphere.radius+.3)*i}wear([t,e,i]){let[n,r,a]=ca[t],o=this.mesh.geometry.boundingBox,l=ce(t),h=this.joint.head||this.joint.body||this.joint[Object.keys(this.joint)[0]],c=this.mesh.rest[h.name],u={turtle:[.62,.44],seahorse:[.05,.82],octopus:[0,.48],axolotl:[.44,.36],narwhal:[.28,.36]}[this.kind]||[0,o.max.y],f=e/this.size,d=[-(r[0]-222)*hp,(t.endsWith("glasses")?21:100)*hp];t.endsWith("glasses")&&(u[0]=.2,u[1]=.53),l.scale.setScalar(f),l.position.set(u[0]+i[0]-d[0]*f-c.x,u[1]+i[1]-d[1]*f-c.y,i[2]-c.z),h.add(l)}hop(t=1){this.squashV+=5*t}glance(t){this.facing=t}animate(t,e){if(this.px===null&&(this.px=this.x,this.py=this.y),t>0){let f=(this.x-this.px)/t,d=(this.y-this.py)/t;this.speed=Gt(this.speed,Math.min(12,Math.hypot(f,d)),8,t),this.vy=Gt(this.vy,Ct(d,-9,9),9,t),Math.abs(f)>.5&&!this.stare&&(this.facing=Math.sign(f))}this.px=this.x,this.py=this.y,this.v=Ct(this.speed/5),this.t+=t*f1[this.kind]*(1+this.v*1.3);let i=this.kind==="seahorse"||this.kind==="octopus"||this.kind==="jelly"||this.kind==="penguin",n=this.speed<.5,r=n?62:this.front,a=(this.facing>0?r:180-r)*lp,o=i?0:Math.atan2(this.vy,2.4+Math.abs(this.speed))*.9,l=i?-this.v*.32:0;this.yaw=Gt(this.yaw,this.turnTo??a,7,t),this.pitch=Gt(this.pitch,o+l,8,t),this.squashV+=(-140*this.squash-11*this.squashV)*t,this.squash=Ct(this.squash+this.squashV*t,-.3,.35);let h=this.squash,c=this.size*this.show;if(this.pose.visible=this.show>.02&&(!e||e.sees(this.x,this.y,this.reach*1.3,this.z)),!this.pose.visible)return;let u=this.kind==="jelly"?Math.sin(this.t)*.07:0;this.pose.position.set(this.x,this.y,this.z),this.pose.scale.set(c*(1+h*.7+u),c*(1-h-u),c*(1+h*.7+u)),this.pose.rotation.set(this.roll+Math.sin(this.t*.4)*.05,-this.yaw,this.pitch+this.spin,"YZX"),cp[this.kind](this.joint,this.t,this.v)}remove(){this.pose.removeFromParent(),this.mesh.material.dispose()}},ua=class extends Pi{constructor(t,e){super(t,Ie[e.kind].toy,{paint:e.paint}),this.kid=e,this.state="lost",this.seat=0,this.spot={x:0,y:0},this.joy=0,this.seed=e.i*2.1+e.voice*7}follow(t,e,i,n){this.seat=Gt(this.seat||i,i,3,t);let r=e.behind(1.95+this.seat*1.22,this.spot),a=r.air?0:1,o=r.x+Math.sin(n*1.3+this.seed)*.16*a,l=r.y+Math.sin(n*1.9+this.seed*2)*.2*a,h=1-Math.exp(-(this.late>0?3.4:9)*t);this.late=Math.max(0,(this.late||0)-t),this.x+=(o-this.x)*h,this.y+=(l-this.y)*h,this.z=Gt(this.z,-.25+.35*Math.sin(this.seed),3,t),this.spin=r.air&&this.y>.4?this.spin-t*6*this.facing*this.facing:Gt(this.spin%(Math.PI*2),0,6,t)}play(t,e,i){let n=i*(.5+.07*this.kid.i)+this.seed*1.7,r=e.x+Math.cos(n)*(2.4+.2*this.kid.i),a=e.y+.5+Math.sin(n*1.7)*1.1,o=1-Math.exp(-3*t);this.x+=(r-this.x)*o,this.y+=(Math.max(a,It(r)+.7)-this.y)*o,this.z=Gt(this.z,Math.sin(n)*1.1-.5,3,t),this.spin=Gt(this.spin,0,5,t)}},Ul=class extends Pi{constructor(t,e,i,n){let r=Ie[e];super(t,r.toy,{size:r.parent.size,paint:r.parent.paint}),this.family=r,this.homeX=this.x=i,this.homeY=this.y=n,this.z=-1.3,this.wear(r.parent.wear),this.stare=!0,this.seed=i,this.name=r.parent.name}update(t,e,i){this.x=this.homeX+Math.sin(i*.5+this.seed)*.2,this.y=this.homeY+Math.sin(i*.9+this.seed)*.18,this.facing=e.x<this.x?-1:1}};function hr(s){let t=s.attributes.position.count,e=new Uint8Array(t*4);for(let i=0;i<t;i++)e[i*4+1]=255;return s.setAttribute("key",new re(e,4)),s}var be=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y),up=new qt,au=new ai,ou=new D,d1=new D,p1=new D(0,1,0),kl=class{constructor(t){this.game=t,this.list=[],this.run=0,this.since=9,this.mesh=new vn(hr(new Xs(1,3)),hi(["#fff6fb*.18"],{gloss:1.5}),110),this.mesh.frustumCulled=!1,this.mesh.setColorAt(0,new Nt(1,1,1)),this.tones=["#ffffff","#ffd9ec","#d9ecff","#fff0c9"].map(e=>new Nt(e)),t.scene.add(this.mesh)}add(t,e,i=!1){!i&&e<It(t)+.55&&(e=It(t)+.55);let n=qi(t)-.7;e>n&&(e=n);let r={x:t,y:e,x0:t,y0:e,vx:0,vy:0,gone:0,loose:i,age:0,tone:this.list.length%4};return this.list.push(r),r}arc(t,e,i,n,r,a){for(let o=0;o<a;o++){let l=a>1?o/(a-1):.5;this.add(bt(t,i,l),bt(e,n,l)+r*4*l*(1-l))}}loop(t,e,i,n){for(let r=0;r<n;r++)this.add(t+Math.cos(r/n*6.283)*i,e+Math.sin(r/n*6.283)*i)}heart(t,e,i,n=12){for(let r=0;r<n;r++){let a=r/n*6.283;this.add(t+i*Math.sin(a)**3,e+i*(.8125*Math.cos(a)-.3125*Math.cos(2*a)-.125*Math.cos(3*a)-.0625*Math.cos(4*a)))}}spill(t,e,i){for(let n=0;n<i;n++){let r=this.add(t,e,!0),a=.5+2.1*Math.random(),o=2.6+2.8*Math.random();r.vx=Math.cos(a)*o,r.vy=Math.sin(a)*o}}update(t){let{kitty:e,stage:i,time:n,sound:r,mode:a}=this.game,o=this.tones,l=a==="play",h=0;this.since+=t;for(let c=this.list.length-1;c>=0;c--){let u=this.list[c];if(u.age+=t,u.gone>0){u.gone-=t,u.gone<=0&&i.sees(u.x0,u.y0,3)?u.gone=4:u.gone<=0&&(u.x=u.x0,u.y=u.y0,u.vx=u.vy=0);continue}if(!i.sees(u.x,u.y,1)){u.loose&&u.age>12&&this.list.splice(c,1);continue}let f=be(u,e),d=l&&(!u.loose||u.age>.45);if(u.loose&&u.age<1.4&&(u.vx*=Math.exp(-2*t),u.vy=u.vy*Math.exp(-2*t)-(u.y>0?9:1.5)*t,u.x+=u.vx*t,u.y=Math.max(It(u.x)+.4,u.y+u.vy*t)),d&&(f<2.3||u.loose&&u.age>1.1||u.pull)){u.pull=!0;let p=6+9*Ct(1.6-f/3)+e.dash*8,x=Math.min(1,p*t/Math.max(.01,f));u.x+=(e.x-u.x)*x,u.y+=(e.y-u.y)*x}if(d&&f<.75){u.pull=!1,this.run=this.since<.9?this.run+1:0,this.since=0,r.pearl(this.run),this.game.gain(1,u.x,u.y),this.game.fx.burst(u.x,u.y,.5,4,{cell:ve,speed:[.5,1.6],size:[.18,.36],life:[.25,.5],tint:[Wt("#ffffff"),Wt("#ffd9f0")],add:.7}),u.loose?this.list.splice(c,1):u.gone=50;continue}if(h>=110)continue;let m=u.loose?0:Math.sin(n*2.1+u.x0*1.7)*.09,y=.155*(1+.05*Math.sin(n*3+u.x0))*Math.min(1,u.age*5+.2);this.mesh.setMatrixAt(h,up.makeScale(y,y,y).setPosition(u.x,u.y+m,0)),this.mesh.setColorAt(h++,o[u.tone])}this.mesh.count=h,this.mesh.visible=h>0,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},fa=class{constructor(t,e,i,n){Object.assign(this,{game:t,id:e,x:i,y:n,r:1.2}),this.mesh=ce("starfish"),this.mesh.scale.setScalar(.95),this.mesh.visible=!1,t.scene.add(this.mesh),this.age=0,this.held=!1,this.t=i}get done(){return this.game.save.stars.includes(this.id)}show(t,e){this.x=t,this.y=e,this.held=!1,this.age=0}update(t){let{kitty:e,fx:i,time:n}=this.game;this.age+=t;let r=!this.done&&!this.held&&this.game.stage.sees(this.x,this.y,2);if(this.mesh.visible=r,!r)return;let a=.95*Math.min(1,this.age*2.5),o=this.y+Math.sin(n*1.8+this.t)*.12;this.mesh.position.set(this.x,o,0),this.mesh.scale.setScalar(a*(1+.05*Math.sin(n*4))),this.mesh.rotation.set(0,-Math.PI/2+Math.sin(n*1.3+this.t)*.55,Math.sin(n*.9)*.12,"YXZ"),Math.random()<t*5&&i.burst(this.x,o,.4,1,{cell:ve,around:.8,speed:.2,size:[.2,.45],life:[.4,.8],tint:Wt("#fff2b0"),add:.8}),this.age>.5&&be(this,e)<1.35&&this.game.star(this.id,this.x,o)}},m1=hr(new kn(1.16,.13,12,40)),cn=class{constructor(t,e,i){this.game=t,this.id=e,this.x=i[2][0],this.reach=16,this.timer=0,this.rings=i.map(([n,r],a)=>{let o=new te(m1,hi(["#ffd24a*3"],{gloss:1.3})),l=i[Math.max(0,a-1)],h=i[Math.min(i.length-1,a+1)];return o.look=o.material.uniforms,t.scene.add(o),{x:n,y:r,m:o,got:!1,turn:Math.atan2(h[1]-l[1],h[0]-l[0]),pop:0,side:0}}),this.star=new fa(t,e,0,0),this.star.held=!0}update(t){let{kitty:e,stage:i,fx:n,sound:r,time:a}=this.game,o=this.star.done;this.star.update(t),this.rest>0&&(this.rest-=t)<=0&&this.rings.forEach(h=>h.got=!1);let l=this.rings.filter(h=>h.got).length;l&&l<this.rings.length&&(this.timer-=t,this.timer<0&&this.rings.forEach(h=>h.got=!1));for(let[h,c]of this.rings.entries()){c.pop=Math.max(0,c.pop-t*2.4);let u=i.sees(c.x,c.y,2);if(c.m.visible=u,!!u&&(c.m.position.set(c.x,c.y+Math.sin(a*1.5+h)*.08,0),c.m.rotation.set(0,Math.PI/2-.62+Math.sin(a*.9+h)*.1,0),c.m.rotation.order="ZYX",c.m.rotation.z=c.turn,c.m.scale.setScalar((o?.8:1)*(1+.4*Math.sin(c.pop*Math.PI))),c.m.look.uPaint.value[0].w=c.got?2:3,c.m.look.uFlash.value=c.pop*.5,!c.got&&be(c,e)<1.15)){c.got=!0,c.pop=1,this.timer=26;let f=this.rings.filter(d=>d.got).length;r.ring(f),n.sparkle(c.x,c.y,.3,12),n.ring(c.x,c.y,.2,2.2,Wt("#fff2b0")),f===this.rings.length?(!o&&this.star.held?(this.star.show(c.x+2.4*e.facing,Ct(c.y,-8,4)),r.chime(),n.confetti(c.x,c.y,.4,34)):(this.game.pearls.spill(c.x,c.y,6),r.chime()),this.rest=2.6):this.game.ui.pop(`${f}`,c.x,c.y+1.5)}}}},vi=class{constructor(t,e,i=3,n){this.game=t,this.x0=e,this.wide=i,this.a=new Pi(t.scene,"crab",{size:1.25,paint:n}),this.a.turnTo=1.5,this.x=e,this.t=Math.random()*9,this.jump=0,this.vy=0,this.cool=0,this.rest=0}poke(){if(this.cool>0)return!1;let{sound:t,fx:e,pearls:i,ui:n}=this.game;return this.cool=2.2,this.vy=6.4,this.a.hop(1),t.snip(),e.bubbles(this.x,this.y+.5,.3,6),n.pop(["Snip snap!","Clack clack!","Hee hee!"][Math.random()*3|0],this.x,this.y+1.4),i.spill(this.x,this.y+.6,2),!0}update(t){let{kitty:e,stage:i}=this.game;if(!i.sees(this.x0,It(this.x0),6)){this.a.pose.visible=!1;return}this.cool-=t,this.t+=t;let n=Math.floor(this.t/4)%3===2;!n&&this.jump<=0&&(this.x+=Math.cos(this.t*.8)*1.5*t),this.x=Ct(this.x,this.x0-this.wide,this.x0+this.wide),this.vy-=13*t,this.jump=Math.max(0,this.jump+this.vy*t),this.jump||(this.vy=Math.max(0,this.vy)),this.y=It(this.x,-.2)+.3,this.a.x=this.x,this.a.y=this.y+this.jump+(n?Math.abs(Math.sin(this.t*7))*.16:0),this.a.z=-.2,this.a.roll=0,this.a.spin=n?Math.sin(this.t*7)*.16:0,this.a.animate(t,i),be(e,{x:this.x,y:this.a.y+.3})<1.3&&Math.hypot(e.vx,e.vy)>1.4&&this.poke()}},$n=class{constructor(t,e,i){this.game=t,this.x0=e,this.y0=i,this.a=new Pi(t.scene,"puffer",{size:.92}),this.x=e,this.y=i,this.big=0,this.want=0,this.cool=0,this.t=e}poke(t){if(this.cool>0)return!1;let{kitty:e,sound:i,fx:n,ui:r}=this.game;if(this.cool=1.1,this.want=2.6,this.a.hop(2),i.boing(),n.ring(this.x,this.y,.3,2.4,Wt("#fff0a0")),n.bubbles(this.x,this.y,.3,8),r.pop("Boing!",this.x,this.y+1.6),t){let a=e.x-this.x,o=e.y-this.y,l=Math.hypot(a,o)||1;e.knock(a/l*9,o/l*7+1.4)}return!0}update(t){let{kitty:e,stage:i}=this.game;if(!i.sees(this.x0,this.y0,5)){this.a.pose.visible=!1;return}this.t+=t,this.cool-=t,this.want=Math.max(0,this.want-t),this.big=Gt(this.big,this.want>0?1:0,this.want>0?16:3,t),this.a.size=.92*(1+.55*this.big),this.x=this.x0+Math.sin(this.t*.45)*1.7,this.y=this.y0+Math.sin(this.t*.8)*.5,this.a.x=this.x,this.a.y=this.y,this.a.animate(t,i),be(e,this)<1.25+.35*this.big&&this.poke(!0)}},Rn=class{constructor(t,e,i,n,r){this.game=t,this.x0=e,this.y0=i,this.aim=r,this.a=new Pi(t.scene,"jelly",{size:1.05,paint:n,sway:.2}),this.x=e,this.y=i,this.t=e,this.cool=0,this.light={x:e,y:i,z:.5,r:5,tint:[1,.45,.85],power:.9}}poke(){return this.cool>0?!1:(this.cool=.35,this.a.hop(-2.4),this.game.sound.boing(1.3),this.game.fx.ring(this.x,this.y+.4,.3,2,Wt("#ffc8ee")),!0)}update(t){let{kitty:e,stage:i,fx:n}=this.game;if(!i.sees(this.x0,this.y0,5)){this.a.pose.visible=!1;return}this.t+=t,this.cool-=t,this.x=this.x0+Math.sin(this.t*.37)*.35,this.y=this.y0+Math.sin(this.t*.9)*.28,this.a.x=this.x,this.a.y=this.y,this.a.turnTo=1.35,this.a.animate(t,i),this.light.x=this.x,this.light.y=this.y;let r=this.game.input.aim,a=be(e,{x:this.x,y:this.y+.35}),o=this.stairs&&!this.stairs.done?3.4:1.2,l=!!r&&r.y<this.y-o&&Math.abs(r.x-this.x)<2.4&&e.y>this.y-1.4;if(this.a.z=Gt(this.a.z,l&&a<3?-1.8:0,9,t),a<1.35&&this.poke()&&!l){if(this.aim){let[h,c]=this.aim;e.vy=Math.sqrt(30*Math.max(1.4,c+1.5-e.y));let u=e.vy/15;e.vx=(h-e.x)/(u+.22),e.launch(c+2.4)}else e.vy=Math.max(9.5,Math.abs(e.vy)),e.y>Ye(e.x)-.6&&e.launch(4);n.sparkle(this.x,this.y+.6,.4,8,[Wt("#ffb8ea"),Wt("#ffffff")])}}},_i=class{constructor(t,e,i,n=1){this.game=t,this.x0=e,this.y0=i,this.r=1.75*n,this.mesh=ce("cloud"),this.scale=n,this.mesh.rotation.y=-Math.PI/2,t.scene.add(this.mesh),this.t=e,this.dip=0,this.dipV=0,this.cool=0,this.x=e,this.y=i,this.solid=!0}update(t){let{kitty:e,stage:i,sound:n,fx:r,time:a}=this.game;if(this.t+=t,this.cool-=t,this.x=this.x0+Math.sin(this.t*.2)*.7,this.dipV+=(-60*this.dip-6*this.dipV)*t,this.dip+=this.dipV*t,this.y=this.y0+Math.sin(this.t*.6)*.14+this.dip,this.mesh.visible=i.sees(this.x,this.y,3),!this.mesh.visible)return;this.mesh.position.set(this.x,this.y,-.35);let o=this.scale;if(this.mesh.scale.set(o*(1-this.dip*.35),o*(1+this.dip*.5),o*(1-this.dip*.35)),this.mesh.rotation.z=Math.sin(a*.7+this.x0)*.04,this.solid&&e.air&&e.vy<.5&&this.cool<0&&Math.abs(e.x-this.x)<1.9*o&&e.y>this.y&&e.y<this.y+1.5*o){let l=this.game.input.aim;if(l&&l.y<this.y-1.2){this.cool=.6,this.dipV=-4,n.poof(),r.burst(this.x,this.y,.4,9,{cell:11,from:.1,to:3.04,speed:[1,2.6],size:[.4,.8],life:[.4,.8],drag:2,alpha:.8});return}this.cool=.4,this.dipV=-5,e.vy=9.8,e.launch(e.y+3.2),n.poof(),r.burst(this.x,this.y+.6,.4,9,{cell:11,from:.1,to:3.04,speed:[1,2.6],size:[.4,.8],life:[.4,.8],drag:2,alpha:.8}),this.game.ui.pop("Boing!",e.x,e.y+1.3),this.onBounce?.()}}},Ge=class{constructor(t,e,i,n=3){this.game=t,this.x0=e,this.y0=i,this.n=n,this.skin=Xn(),this.skin.scale.setScalar(.85),t.scene.add(this.skin),this.inside=new te(hr(new Xs(.3,3)),hi(["#fff0f8*.2"],{gloss:1.6})),t.scene.add(this.inside),this.gone=0,this.t=e*3,this.x=e,this.y=i}poke(){if(this.gone>0)return!1;this.gone=40;let{sound:t,fx:e,pearls:i}=this.game;return t.pop(),e.bubbles(this.x,this.y,.2,12,{speed:[1,3]}),e.ring(this.x,this.y,.2,2),i.spill(this.x,this.y,this.n),!0}update(t){let{kitty:e,stage:i}=this.game;this.t+=t,this.gone-=t;let n=this.gone<=0&&i.sees(this.x0,this.y0,2);if(this.skin.visible=this.inside.visible=n,!n){this.gone<0&&(this.gone=0);return}this.x=this.x0+Math.sin(this.t*.5)*.5,this.y=this.y0+Math.sin(this.t*.9)*.35,this.skin.position.set(this.x,this.y,0),this.inside.position.set(this.x,this.y+Math.sin(this.t*2)*.08,0),be(e,this)<1.5&&this.poke()}},un=class{constructor(t,e,i){this.game=t,this.x=e,this.star=i,this.mesh=ce("clam"),this.mesh.scale.setScalar(1.15),this.pose=new ze,this.pose.add(this.mesh),this.pose.rotation.y=-1.15,this.y=It(e,-.4)-.12,this.pose.position.set(e,this.y,-.4),t.scene.add(this.pose),this.t=e,this.open=0,this.lid=this.mesh.joint.lid,this.low=this.lid.position.y-.045,this.cool=0,this.given=0,i&&(i.held=!0)}update(t){let{kitty:e,stage:i,sound:n,fx:r,pearls:a}=this.game;if(!i.sees(this.x,this.y+1,3)){this.pose.visible=!1,this.star?.update(t);return}this.pose.visible=!0,this.t+=t,this.cool-=t,this.given-=t;let o=this.t%5.2,l=o<3.4&&this.cool<0?1:0;l>.5&&this.open<.04&&t>0&&n.creak(.35),this.open=Gt(this.open,l,l?3.4:12,t),this.lid.rotation.z=this.open*.95,this.lid.position.y=this.low+.02*this.open,l&&this.open>.5&&Math.random()<t*7&&r.bubbles(this.x,this.y+.9,.2,1),this.open>.55&&be(e,{x:this.x,y:this.y+1.1})<1.55&&(this.star?.held&&!this.star.done?(this.star.show(this.x,this.y+2.3),n.chime(),this.cool=2.4):this.given<0&&(this.given=30,a.spill(this.x,this.y+1.1,4),n.pop(),this.cool=1.8,e.vy=3.2)),this.star?.update(t)}},ti=class{constructor(t,e,i,n,r=13,a=9){this.game=t,this.x0=e,this.y0=i,this.wide=a,this.mesh=Gd("fish",r,{paint:n}),this.mesh.frustumCulled=!1,t.scene.add(this.mesh),this.t=e,this.scare=0,this.fish=Array.from({length:r},(o,l)=>({ox:(Math.random()-.5)*3.6,oy:(Math.random()-.5)*2,oz:-1.6+Math.random()*2.1,x:e,y:i,vx:0,vy:0,s:.75+Math.random()*.4,p:Math.random()*9,i:l}))}update(t){let{kitty:e,stage:i,sound:n}=this.game,r=i.sees(this.x0,this.y0,this.wide+4);if(this.mesh.visible=r,!r||!t)return;this.t+=t,this.scare-=t;let a=this.x0+Math.sin(this.t*.21)*this.wide,o=this.y0+Math.sin(this.t*.34)*1.3,l=Math.hypot(e.vx,e.vy);for(let h of this.fish){let c=a+h.ox+Math.sin(this.t*.9+h.p)*.5,u=Math.min(-.5,o+h.oy+Math.sin(this.t*1.3+h.p)*.3),f=(c-h.x)*2.4,d=(u-h.y)*2.4,m=h.x-e.x,y=h.y-e.y,p=Math.hypot(m,y);if(p<2.3){let x=(2.3-p)*(8+l*2.4);f+=m/(p+.1)*x,d+=y/(p+.1)*x,p<1.5&&this.scare<0&&l>3&&(this.scare=2.5,n.flutter())}h.vx=(h.vx+f*t)*Math.exp(-1.9*t),h.vy=(h.vy+d*t)*Math.exp(-1.9*t),h.x+=h.vx*t,h.y=Math.max(It(h.x)+.4,h.y+h.vy*t),h.face=Gt(h.face??0,h.vx<0?Math.PI-.3:.3,9,t),au.setFromAxisAngle(p1,-h.face+Math.sin(this.t*13+h.p)*.16),this.mesh.setMatrixAt(h.i,up.compose(ou.set(h.x,h.y,h.oz),au,d1.setScalar(h.s)))}this.mesh.instanceMatrix.needsUpdate=!0}},Ol=class{constructor(t,e){this.game=t,this.x=e,this.y=0,this.vx=this.vy=0,this.mesh=ce("beachball"),this.mesh.scale.setScalar(1.25),t.scene.add(this.mesh),this.turn=0,this.r=.8,this.cool=0,this.home=e,this.count=0}update(t){let{kitty:e,stage:i,sound:n,fx:r,ui:a}=this.game,o=Ye(this.x);this.cool-=t;let l=Ct((o-this.y)/this.r*.5+.5);this.vy+=(-13+l*34)*t;let h=Math.exp(-t*bt(.25,2.6,l));this.vx*=h,this.vy*=h;let c=this.y;this.x+=this.vx*t,this.y+=this.vy*t,this.turn-=this.vx*t/this.r,c>o+.2&&this.y<=o+.2&&this.vy<-3&&(r.splash(this.x,0,-this.vy*.6),n.splash(.35),this.count=0),this.x<-19&&(this.x=-19,this.vx=Math.abs(this.vx)*.7+.4),this.x>25.5&&(this.x=25.5,this.vx=-Math.abs(this.vx)*.7),this.y<It(this.x)+this.r&&(this.y=It(this.x)+this.r,this.vy=Math.abs(this.vy)*.5);let u=be(e,this);if(u<this.r+.78&&this.cool<0){this.cool=.22;let f=(this.x-e.x)/(u||1),d=(this.y-e.y)/(u||1),m=Math.hypot(e.vx,e.vy);this.vx=f*(4+m*.7)+e.vx*.35,this.vy=d*(4+m*.55)+3.4,e.vx-=f*2,e.vy-=d*2,e.bounce(.6),n.bonk(),r.sparkle(this.x-f*.7,this.y-d*.7,.6,5),this.count++,this.count>1&&a.pop(`${this.count}!`,this.x,this.y+1.3),this.count===5&&(this.game.pearls.spill(this.x,this.y,5),n.chime())}this.mesh.visible=i.sees(this.x,this.y,1.5),this.mesh.position.set(this.x,this.y,0),this.mesh.rotation.set(.45,.3,this.turn,"XYZ")}};function lu(s,t=0){return s.quaternion.setFromAxisAngle(ou.set(1,0,0),-t).multiply(au.setFromAxisAngle(ou.set(1,1,1).normalize(),Math.PI*2/3)),s}var g1=["#ff6b81","#ff9f4a","#ffd84a","#7ee08a","#4fd6d2","#5fa8ff","#9a7bff","#ff8fd0"],Bl=class{constructor(t,e,i){this.game=t,this.x=e,this.star=i,i&&(i.held=!0),this.played=new Set,this.shells=g1.map((n,r)=>{let a=e+r*1.72,o=ce("scallop",{paint:[n,"#ffffff","#fff6ee"]}),l=It(a,-.15);return o.scale.setScalar(1.12),o.position.set(a,l,-.15),lu(o,.5),t.scene.add(o),{x:a,y:l,m:o,i:r,hop:0,v:0,cool:0,color:Wt(n)}})}play(t){if(t.cool>0)return!1;t.cool=.42,t.v=3.4;let{sound:e,fx:i,ui:n}=this.game;return e.note(t.i),i.put({x:t.x,y:t.y+1,z:.4,cell:eu,size:.55,life:1.2,vy:1.6,sway:1,tint:t.color,turn:0}),i.sparkle(t.x,t.y+.7,.3,5,[t.color]),this.played.add(t.i),this.played.size===8&&this.star&&!this.star.done&&this.star.held&&(this.star.show(this.x+6,this.shells[3].y+4),e.chime(),n.pop("Beautiful music!",this.x+6,this.shells[3].y+5.6)),!0}poke(t,e){let i=this.shells.find(n=>Math.hypot(n.x-t,n.y+.5-e)<.95);return i?this.play(i):!1}update(t){let{kitty:e,stage:i}=this.game;this.star?.update(t);for(let n of this.shells)n.cool-=t,n.v-=16*t,n.hop=Math.max(0,n.hop+n.v*t),n.hop||(n.v=Math.max(0,n.v)),n.m.visible=i.sees(n.x,n.y,1.5),n.m.visible&&(n.m.position.y=n.y+.05+n.hop,n.m.look.uFlash.value=Ct(n.cool)*.5,n.m.look.uFlashTint.value.set(...n.color),Math.abs(e.x-n.x)<.8&&e.y<n.y+1.75?(n.on||this.play(n),n.on=!0):n.on=!1)}},da=class{constructor(t,e,i,n=-2.2){this.game=t,this.a=new Pi(t.scene,"penguin",{size:1.05}),this.x0=e,this.y0=i,this.a.z=n,this.t=e*1.7,this.jump=0,this.vy=0}update(t){let{kitty:e,stage:i,sound:n}=this.game;this.t+=t;let r=this.a;if(!i.sees(this.x0,this.y0,3,r.z)){r.pose.visible=!1;return}let a=Math.abs(e.x-this.x0)<5&&e.y>-4;this.vy-=14*t,this.jump=Math.max(0,this.jump+this.vy*t),this.jump||(this.vy=0,a&&Math.sin(this.t*3)>.96&&(this.vy=3.6,r.hop(.6),Math.random()<.3&&n.squeak())),r.x=this.x0,r.y=this.y0+this.jump,r.turnTo=e.x<this.x0?2:1.15,r.roll=Math.sin(this.t*2)*.06,r.animate(t,i),a&&(r.v=1)}};var hu=s=>s[Math.random()*s.length|0],ri=class{constructor(t,e,i,n){this.game=t,this.kid=lr(e),this.baby=t.babies[e],this.x=i,this.y=n,this.t=Math.random()*5,this.call=2,this.cool=0,this.baby.x=i,this.baby.y=n,this.baby.z=0,this.baby.show=1}get done(){return this.baby.state!=="lost"}spot(){return this}cry(t,e,i=9){this.call-=t;let n=this.baby;this.call<0&&Math.abs(this.game.kitty.x-n.x)<i&&this.game.stage.sees(n.x,n.y,0)&&(this.call=4.5+Math.random()*2,this.game.ui.pop(hu(e),n.x,n.y+1.2,"small"),this.game.sound.babble(this.kid.voice,3),n.hop(.7))}win(t=0){this.won||this.done||(this.won=!0,this.game.after(t,()=>this.game.found(this.baby),!0))}update(){}},ma=class extends ri{constructor(t,e,i,n){super(t,e,i,n),this.x0=i,this.y0=n,this.skin=Xn(),this.skin.scale.setScalar(1.22),t.scene.add(this.skin),this.shake=0}update(t){if(this.done){this.skin.visible=!1;return}let{kitty:e,stage:i,sound:n,fx:r}=this.game,a=this.baby;this.t+=t,this.x=this.x0+Math.sin(this.t*.5)*.5,this.y=this.y0+Math.sin(this.t*.9)*.3,this.skin.visible=i.sees(this.x,this.y,2),this.skin.position.set(this.x,this.y,0),this.skin.skin.uWobble.value=this.shake=Gt(this.shake,0,3,t),a.x=this.x,a.y=this.y-.05,a.size=.92,a.spin=Math.sin(this.t*.7)*.5,a.animate(t,i),this.cry(t,["Help!","Over here!","Eep!"]),be(e,this)<1.85&&!this.won&&(this.skin.visible=!1,n.pop(1.3),r.bubbles(this.x,this.y,.2,18,{speed:[1,4]}),r.ring(this.x,this.y,.2,2.8),a.size=1,a.spin=0,this.win())}},ga=class extends ri{constructor(t,e,i,n){let r=It(i,-.4)-.06;super(t,e,i,r+1),this.base=r,this.locked=n,this.mesh=ce("chest"),this.mesh.scale.setScalar(1.35),this.pose=new ze,this.pose.add(this.mesh),this.pose.rotation.y=-1.12,this.pose.position.set(i,r,-.4),t.scene.add(this.pose),this.lid=this.mesh.joint.lid,this.lid.position.y-=.036,this.open=0,this.openV=0,this.hits=0,this.jolt=0,this.opened=!1,this.told=0,this.rise=0,this.done&&(this.opened=!0,this.open=1.85)}spot(){return this.locked&&!this.game.hasKey&&!this.opened?this.locked:this}bump(){let{kitty:t,sound:e,fx:i,ui:n,stage:r}=this.game,a=t.x-this.x||.1,o=Math.abs(a)+1;if(this.cool=.5,this.locked&&!this.game.hasKey){this.jolt=.5,e.rattle(),t.knock(Math.sign(a)*4.5,2.6),this.told<=0&&(this.told=7,n.pop("Locked!",this.x,this.base+2.8),this.game.tell("chest-locked"));return}if(this.locked){this.unlock();return}this.hits+=t.dash>0?2:1,this.jolt=1,t.knock(a/o*7,3.4),e.knock(this.hits),r.shake=.12,i.burst(this.x,this.base+1.2,.4,6,{cell:ve,speed:[1.5,3.4],size:[.2,.5],life:[.3,.6],tint:Wt("#ffe9a0"),add:.6}),this.hits>=3?this.burst():n.pop(["Bonk!","Bonk bonk!"][this.hits-1]||"Bonk!",this.x,this.base+2.8)}unlock(){this.opened=!0;let{game:t}=this,e=t.hasKey;t.hasKey=null,this.opened=!1,this.busy=!0,t.sound.magic(),e.fly(this.x+.55,this.base+1,.35,()=>{t.sound.unlock(),t.fx.sparkle(this.x+.5,this.base+1,.6,14),e.gone(),t.after(.45,()=>this.burst())})}burst(){this.opened=!0;let{sound:t,fx:e,pearls:i}=this.game;this.openV=9,t.open(),e.burst(this.x,this.base+1.4,.3,26,{cell:[ve,Ii],from:.5,to:2.6,speed:[2,6],size:[.16,.42],life:[.5,1.1],drag:1.6,tint:[Wt("#ffe27a"),Wt("#fff6d0")],add:.5}),i.spill(this.x,this.base+1.4,6),this.rise=.001,this.win(.85)}update(t){let{kitty:e,stage:i,fx:n}=this.game,r=this.baby;this.t+=t,this.cool-=t,this.told-=t,this.pose.visible=i.sees(this.x,this.base+1,3),this.jolt=Gt(this.jolt,0,5,t);let a=this.opened?0:Math.max(0,Math.sin(this.t*1.7)-.72)*.35*Math.sin(this.t*31),o=this.jolt*Math.sin(this.t*44)*.14;if(this.pose.rotation.z=a+o,this.pose.scale.set(1+this.jolt*.08,1-this.jolt*.12,1+this.jolt*.08),this.opened?(this.openV+=(90*(1.85-this.open)-7*this.openV)*t,this.open=Ct(this.open+this.openV*t,0,2.3)):this.open=Math.max(0,a*.9)+this.jolt*.16,this.lid.rotation.z=this.open,!this.done)if(this.rise>0){this.rise=Math.min(1,this.rise+t*1.4);let l=1-(1-this.rise)**3;r.show=ee(0,.5,this.rise),r.x=this.x,r.y=this.base+.7+l*2,r.z=bt(-.4,0,l),r.spin=(1-l)*6.28,r.animate(t,i)}else r.show=0,r.pose.visible=!1,r.x=this.x,r.y=this.base+1,this.cry(t,["Knock knock!","Let me out!","It is dark in here!"]);!this.opened&&!this.busy&&this.cool<0&&Math.abs(e.x-this.x)<1.75&&e.y<this.base+2.35&&this.bump(),this.opened&&Math.random()<t*1.5&&n.burst(this.x,this.base+1.2,0,1,{cell:ve,around:.5,speed:.3,size:[.2,.4],life:[.5,.9],tint:Wt("#ffe9a0"),add:.7,vy:.6})}},zl=class{constructor(t,e,i){this.game=t,this.x=e,this.y=i,this.z=0,this.mesh=ce("key"),this.mesh.scale.setScalar(.95),t.scene.add(this.mesh),this.skin=Xn(),t.scene.add(this.skin),this.free=!1,this.t=0,this.flight=null,this.over=!1}gone(){this.over=!0,this.mesh.visible=!1}fly(t,e,i,n){this.flight={x0:this.x,y0:this.y,z0:this.z,x:t,y:e,z:i,u:0,then:n}}update(t){if(this.over){this.mesh.visible=this.skin.visible=!1;return}let{kitty:e,stage:i,fx:n,sound:r}=this.game;if(this.t+=t,this.flight){let o=this.flight;o.u=Math.min(1,o.u+t*1.5);let l=ee(0,1,o.u);this.x=bt(o.x0,o.x,l),this.y=bt(o.y0,o.y,l)+Math.sin(l*3.14)*1.2,this.z=bt(o.z0,o.z,l),o.u>=1&&(this.flight=null,o.then())}else if(this.free){let o=1-Math.exp(-7*t);this.x+=(e.x-e.facing*.4-this.x)*o,this.y+=(e.y+1.75-this.y)*o,this.z=Gt(this.z,.1,4,t)}else be(e,this)<1.6&&(this.free=!0,this.game.hasKey=this,r.key(),n.sparkle(this.x,this.y,.4,18,[Wt("#ffe27a"),Wt("#ffffff")]),n.bubbles(this.x,this.y,.3,12),this.game.ui.pop("The golden key!",this.x,this.y+1.6),this.game.tell("key-found"));this.mesh.visible=i.sees(this.x,this.y,1.5,this.z),this.skin.visible=!this.free&&this.mesh.visible;let a=this.y+(this.free?0:Math.sin(this.t*1.6)*.15);this.mesh.position.set(this.x,a,this.z),this.mesh.rotation.set(0,-Math.PI/2+Math.sin(this.t*1.8)*.7,this.free?Math.sin(this.t*3)*.15:.25,"YXZ"),this.skin.position.set(this.x,a,0),this.skin.scale.setScalar(1.05),Math.random()<t*4&&n.burst(this.x,a,.3,1,{cell:ve,around:.5,speed:.2,size:[.2,.42],life:[.4,.8],tint:Wt("#ffe27a"),add:.8})}},Vl=class extends ri{constructor(t,e,i){super(t,e,i[1],0),this.spots=i.map(r=>({x:r,y:It(r),seen:!1})),this.pick=Math.random()*3|0;let n=this.spots[this.pick];this.x=n.x,this.y=n.y+1.7,this.peek=0,this.next=2,this.up=0}update(t){if(this.done)return;let{kitty:e,stage:i,sound:n,fx:r,ui:a,pearls:o}=this.game,l=this.baby,h=this.spots[this.pick];this.t+=t,this.next-=t,this.next<0&&(this.next=3.4,this.peek=1.15,i.sees(h.x,h.y,1)&&(n.giggle(this.kid.voice),a.pop(hu(["Hee hee!","Tee hee!","Find me!"]),h.x,h.y+4.4,"small"))),this.peek-=t,this.up=Gt(this.up,this.peek>0?1:0,9,t),l.x=h.x,l.y=h.y+1.25+1.75*this.up,l.z=-.15,l.show=.55+.45*this.up,l.turnTo=1.5,l.animate(t,i);for(let c of this.spots){if(!(Math.abs(e.x-c.x)<1.15&&e.y<c.y+3.4)){c.on=!1;continue}if(!c.on){if(c.on=!0,n.rustle(),r.burst(c.x,c.y+1.6,.6,7,{cell:Ii,speed:[1,2.4],size:[.08,.16],life:[.4,.8],tint:[Wt("#cfe070"),Wt("#7fae3f")],fall:2}),c===h){l.turnTo=void 0,l.show=1,this.win();return}c.seen||(c.seen=!0,o.spill(c.x,c.y+1.8,3),a.pop("Nobody here!",c.x,c.y+4.2)),this.next=Math.min(this.next,.8)}}}},Gl=class extends ri{constructor(t,e,i){super(t,e,i[1],0),this.tubes=i.map((n,r)=>{let a=ce("coral_tubes",{paint:[["#ff8fb8","#ffe0ec","#a83f70"],["#ffc04f","#fff0c4","#a8651d"],["#6fd0e8","#e0faff","#2f7f9f"],["#b08cff","#eee4ff","#5a34a8"]][r%4]}),o=It(n)-.1,l=1.55+.22*(r%2);return a.scale.setScalar(l),a.position.set(n,o,0),t.scene.add(a),{x:n,y:o,top:o+72*.02*l,m:a,puff:0}}),this.now=1,this.up=0,this.want=1,this.ducks=0,this.wait=0,this.move(1)}move(t){this.now=t,this.x=this.tubes[t].x,this.y=this.tubes[t].top+.8}update(t){let{kitty:e,stage:i,sound:n,fx:r,ui:a}=this.game,o=this.baby;this.t+=t;for(let h of this.tubes){h.m.visible=i.sees(h.x,h.y+1.4,2.4),h.puff=Gt(h.puff,0,6,t);let c=h.m.scale.x;h.m.scale.y=c*(1+h.puff*.16*Math.sin(this.t*26))}if(this.done)return;let l=this.tubes[this.now];if(this.want&&this.up>.7&&this.ducks<3&&be(e,this)<2.9&&(this.want=0,this.ducks++,this.wait=.75,l.puff=1,n.duck(),n.giggle(this.kid.voice),r.bubbles(l.x,l.top,.2,9)),!this.want&&(this.wait-=t,this.wait<0)){let h=-1,c=0;this.tubes.forEach((u,f)=>{let d=Math.abs(u.x-e.x)+Math.random()*3;f!==this.now&&d>h&&(h=d,c=f)}),this.move(c),this.want=1,this.tubes[c].puff=1,n.pop(.8),i.sees(this.x,this.y,0)&&a.pop(this.ducks<3?"Peekaboo!":"Hee hee! You win!",this.x,this.y+1.5)}this.up=Gt(this.up,this.want,this.want?11:16,t),o.x=l.x,o.y=l.top-1.05+1.7*this.up,o.z=0,o.show=Ct(this.up*2.4),o.spin=this.ducks>=3?Math.sin(this.t*9)*.14:0,o.turnTo=e.x<o.x?2:1.1,o.animate(t,i),this.cry(t,["Yoo-hoo!","Catch me!"]),this.ducks>=3&&this.up>.8&&be(e,o)<1.75&&(o.turnTo=void 0,o.spin=0,this.win())}},x1=hr(new kn(1.35,.12,10,36)),Hl=class extends ri{constructor(t,e,i){super(t,e,i[i.length-1][0],i[i.length-1][1]),this.curve=new kr(i.map(([o,l])=>new D(o,l,0)),!1,"centripetal"),this.long=this.curve.getLength(),this.p=new D,this.q=new D,this.riding=!1,this.rest=0;let[n,r]=i;this.x1=this.x,this.y1=this.y,this.start={x:n[0],y:n[1]},this.hoops=[];let a=Math.round(this.long/3.3);for(let o=0;o<=a;o++){let l=o/a,h=new te(x1,hi([o===0?"#fff0a0*1":"#a6f4ff*.8"],{gloss:1.4}));this.curve.getPointAt(l,this.p),this.curve.getTangentAt(l,this.q),h.position.copy(this.p),h.rotation.order="ZYX",h.rotation.set(0,Math.PI/2-.5,Math.atan2(this.q.y,this.q.x)),h.scale.setScalar(o?.82:1),t.scene.add(h),this.hoops.push({m:h,u:l,x:this.p.x,y:this.p.y,look:h.material.uniforms,lit:0,i:o})}}spot(){return this.start}ride(){let{kitty:t,sound:e,fx:i,ui:n,pearls:r}=this.game;this.riding=!0;let a=0,o=t.x,l=t.y;e.whoosh(1.6),n.pop("Wheeee!",t.x,t.y+1.6),t.cheer(3.4);let h=0;t.dash=0,t.script=c=>{a+=c*(7+8*ee(0,7,a));let u=Math.min(1,a/this.long);this.curve.getPointAt(u,this.p);let f=ee(0,2,a);t.x=bt(o,this.p.x,f),t.y=bt(l,this.p.y,f),this.curve.getTangentAt(u,this.q),Math.abs(this.q.x)>.2&&(t.facing=Math.sign(this.q.x)),t.dash=.05;for(let d of this.hoops)Math.abs(d.u-u)<.012&&d.lit<.1&&(d.lit=1,e.ring(1+h++%8),i.sparkle(d.x,d.y,.3,6,[Wt("#c8f8ff"),Wt("#ffffff")]));return u<1?!0:(this.riding=!1,this.rest=1.2,t.vx=this.q.x*9,t.vy=this.q.y*9,this.done?r.spill(t.x,t.y,4):this.win(.12),!1)}}update(t){let{kitty:e,stage:i,fx:n}=this.game,r=this.baby;this.t+=t,this.rest-=t;for(let a of this.hoops)a.lit=Gt(a.lit,0,3,t),a.m.visible=i.sees(a.x,a.y,2),a.m.scale.setScalar((a.i?.82:1+.06*Math.sin(this.t*4))*(1+a.lit*.25)),a.look.uFlash.value=a.lit*.6;if(t&&i.sees(this.start.x+6,this.start.y+3,12)){for(let a=0;a<2;a++)if(Math.random()<t*26){let o=Math.random()*.96;this.curve.getPointAt(o,this.p),this.curve.getTangentAt(o,this.q),n.put({x:this.p.x+(Math.random()-.5)*1.3,y:this.p.y+(Math.random()-.5)*1.3,z:(Math.random()-.5)*1.4,vx:this.q.x*6,vy:this.q.y*6,cell:Math.random()<.5?An:ve,size:.1+Math.random()*.16,life:.6,alpha:.8,wet:1,tint:[.85,.98,1],add:.3})}}this.done||(r.x=this.x1,r.y=this.y1+Math.sin(this.t*2)*.2,r.animate(t,i),this.cry(t,["Wheee! Again!","Take the slide!"],16)),!this.riding&&this.rest<0&&!e.script&&be(e,this.start)<1.45&&this.ride()}},Wl=class extends ri{constructor(t,e,i,n){super(t,e,n.x,n.y),this.nest=n,this.cx=i,this.cy=It(i,0)-.08,this.mesh=ce("cannon"),this.mesh.scale.setScalar(1.5),this.pose=new ze,this.pose.add(this.mesh),this.pose.rotation.y=-.34,this.pose.position.set(i,this.cy,0),t.scene.add(this.pose),this.kick=0,this.busy=!1,this.rest=0,this.mouth={x:i+1.05,y:this.cy+2.35},this.puffAt=0}spot(){return{x:this.cx,y:this.cy+1.6}}fire(){let{game:t}=this,{kitty:e,sound:i,fx:n,stage:r,ui:a}=t;this.busy=!0;let o=0,l=e.x,h=e.y;i.whoosh(.7);let c=0;e.facing=1,e.script=u=>{o+=u;let f=ee(0,.45,o);if(e.x=bt(l,this.mouth.x,f),e.y=bt(h,this.mouth.y,f)+Math.sin(f*3.14)*1.1,o>.45){let m=ee(.45,.7,o);e.x=bt(this.mouth.x,this.cx,m),e.y=bt(this.mouth.y,this.cy+1.05,m),e.size=1-.72*m}if(o>.8+c*.42&&c<3&&(c++,i.fuse(c),a.pop(`${4-c}`,this.mouth.x,this.mouth.y+1.3),this.kick=.35),o<2.06)return!0;e.size=1,e.x=this.mouth.x,e.y=this.mouth.y,this.kick=1,r.shake=.5,i.boom(),n.burst(this.mouth.x,this.mouth.y,.3,16,{cell:En,from:.4,to:1.5,speed:[2,6],size:[.5,1.1],life:[.5,1.1],drag:2.4,grow:.8,alpha:.85}),n.confetti(this.mouth.x,this.mouth.y,.3,26),n.bubbles(this.mouth.x,this.mouth.y,.2,14,{speed:[2,5]}),e.cheer(2.4),a.pop("Boom!",this.mouth.x,this.mouth.y+1.6);let d=this.nest;return t.watch((this.cx+d.x)/2+1,d.y-3.4,14.5,2.3),this.done?e.toss(d.x+9,.2,0,9,2.1,{flips:1,then:()=>{this.busy=!1,this.rest=1.5}}):e.toss(d.x-.1,d.y+.35,d.z+.9,5.2,1.75,{flips:1,then:()=>{i.poof(),e.bounce(-1),this.win(.25);let m=0;e.script=y=>(m+=y,e.vx=e.vy=0,e.y=d.y+.35+Math.abs(Math.sin(m*7))*.25*Math.max(0,1-m),m<1.5||this.leave(),!0)}}),!0}}leave(){let{kitty:t,sound:e}=this.game;e.whoosh(1),t.toss(this.nest.x+5.4,.2,0,2.6,1.15,{flips:1,then:()=>{this.busy=!1,this.rest=1.5}})}update(t){let{kitty:e,stage:i,fx:n}=this.game,r=this.baby,a=this.nest;this.t+=t,this.rest-=t,this.kick=Gt(this.kick,0,4,t),this.pose.visible=i.sees(this.cx,this.cy+1,4);let o=this.mesh.joint;o.barrel.position.x=this.mesh.rest.barrel.x-this.kick*.3*Math.abs(Math.cos(this.t*9)),o.barrel.position.y=this.mesh.rest.barrel.y-this.kick*.16,o.barrel.rotation.z=this.kick*.12*Math.sin(this.t*30),this.pose.scale.set(1+this.kick*.06,1-this.kick*.08,1),this.done||(r.x=a.x+.15,r.y=a.y+.1+Math.abs(Math.sin(this.t*3))*.12,r.z=a.z,r.animate(t,i),this.cry(t,["Up here!","I am stuck!","So high!"],14)),!this.busy&&t&&Math.random()<t*3&&this.pose.visible&&n.burst(this.mouth.x,this.mouth.y,.2,1,{cell:ve,around:.4,speed:.4,size:[.2,.4],life:[.4,.8],tint:Wt("#ffe9a0"),add:.7}),!this.busy&&this.rest<0&&!e.script&&Math.hypot(e.x-this.mouth.x+.35,e.y-this.mouth.y+.35)<1.6&&this.fire()}},Xl=class extends ri{constructor(t,e,i){super(t,e,i[1],0),this.xs=i,this.pots=i.map((n,r)=>{let a=ce("pot");return a.scale.setScalar(1.42),t.scene.add(a),{m:a,slot:r,x:n,z:0,y:It(n)-.08,tip:0,hop:0,hopV:0}}),this.home=1,this.phase=this.done?"over":"idle",this.timer=0,this.swaps=0,this.fails=0,this.pair=null,this.up=1,this.armed=!1,this.y=this.pots[1].y+2.6}spot(){return{x:this.xs[1],y:this.pots[1].y+2.6}}update(t){let{kitty:e,stage:i,sound:n,ui:r,fx:a,pearls:o}=this.game,l=this.baby;this.t+=t,this.timer-=t;let h=Math.abs(e.x-this.xs[1])<7.5;if(this.phase==="idle"&&h&&(this.phase="show",this.timer=2.3,r.pop("Watch my pot!",this.xs[1],this.pots[1].y+4.6),n.babble(this.kid.voice,5)),this.phase==="show"&&(this.up=this.timer>.7?1:Gt(this.up,0,10,t),this.timer<0&&(this.phase="mix",this.swaps=[4,3,2][Math.min(2,this.fails)],this.pots[this.home].hopV=2.4,n.pop(.7))),this.phase==="mix")if(this.pair){let c=this.pair;c.u=Math.min(1,c.u+t/[.62,.74,.9][Math.min(2,this.fails)]);let u=ee(0,1,c.u);if(c.a.x=bt(c.xa,c.xc,u),c.c.x=bt(c.xc,c.xa,u),c.a.z=Math.sin(u*3.14)*1.3,c.c.z=-Math.sin(u*3.14)*1.3,c.u>=1){let f=c.a.slot;c.a.slot=c.c.slot,c.c.slot=f,c.a.z=c.c.z=0,this.pair=null}}else if(!this.swaps)this.phase="pick",this.armed=!1,this.timer=1.1,r.pop("Which one?",this.xs[1],this.pots[0].y+4.2),n.chime(.6);else{this.swaps--;let c=Math.random()*3|0,u=this.pots.find(d=>d.slot===c),f=this.pots.find(d=>d.slot===(c+1)%3);this.pair={a:u,c:f,u:0,xa:u.x,xc:f.x},n.slide()}if(this.phase==="pick"){let c=this.pots.find(f=>Math.abs(f.x-e.x)<1.15&&e.y<f.y+3.1);(!c||this.timer<0)&&(this.armed=!0),c&&this.fails>2&&(this.home=this.pots.indexOf(c));let u=this.pots[this.home];this.fails>1&&Math.sin(this.t*2.4)>.9&&(u.tip=.25*Math.sin(this.t*40)),c&&this.armed&&(e.vy=4.6,c.hopV=3,c===u?(this.phase="over",this.up=0,this.rise=!0,n.pop(1.2),a.confetti(c.x,c.y+2,.3,22),this.win(.55)):(this.phase="oops",this.timer=1.7,this.fails++,c.tip=1,n.duck(),o.spill(c.x,c.y+2,3),r.pop("Just pearls!",c.x,c.y+3.6),n.giggle(this.kid.voice)))}this.phase==="oops"&&(this.up=Gt(this.up,this.timer>.5?1:0,9,t),this.timer<0&&(this.phase="show",this.timer=1.5));for(let c of this.pots)c.hopV-=14*t,c.hop=Math.max(0,c.hop+c.hopV*t),c.hop||(c.hopV=Math.max(0,c.hopV)),c.tip=Gt(c.tip,0,3,t),c.y=It(c.x)-.08,c.m.visible=i.sees(c.x,c.y+1,2),c.m.position.set(c.x,c.y+c.hop,c.z),c.m.rotation.set(0,.5,c.tip*.4*Math.sin(this.t*12));if(!this.done){let c=this.pots[this.home];this.rise&&(this.up=Gt(this.up,1.5,5,t)),l.x=c.x,l.y=c.y+.95+this.up*1.35,l.z=c.z,l.show=Ct(this.up*2.2),l.show<.05&&(l.pose.visible=!1),l.animate(t,i),this.x=this.xs[1]}}},y1=Array.from({length:6},(s,t)=>{let e=t*Math.PI/3;return new D(Math.sin(e),0,Math.cos(e))}),ql=class{constructor(t,e,i,n,r=-.1){this.game=t,this.x=e,this.size=i,this.y=It(e,r)-.05,this.mesh=ce("bloom",{sway:.05,paint:n.paint}),this.mesh.scale.setScalar(i),this.mesh.position.set(e,this.y,r),t.scene.add(this.mesh),this.open=0,this.want=0,this.shake=0,this.head={x:e,y:this.y+1.05*i},this.light={x:e,y:this.y+1.1*i,z:r+.6,r:3+3.2*i,tint:n.light,power:0},t.lamps.push(this.light)}update(t,e){this.mesh.visible=this.game.stage.sees(this.x,this.y+1.2,3),this.open=Gt(this.open,this.want,3.2,t),this.shake=Gt(this.shake,0,3,t);let i=this.mesh.joint,n=bt(.98,-.12,this.open)+.03*Math.sin(e*2)+this.shake*.1*Math.sin(e*36);y1.forEach((r,a)=>i["p"+a].quaternion.setFromAxisAngle(r,-n)),this.light.power=this.open*1.35+.12,this.mesh.look.uPaint.value[4].w=.1+1.3*this.open}},fp=[{paint:[void 0,void 0,"#ffd0f4","#f074d8","#fff6b0"],light:[1,.5,.9]},{paint:[void 0,void 0,"#c8f6ff","#4fc8f0","#e8ffd0"],light:[.35,.9,1]},{paint:[void 0,void 0,"#fff2b8","#ffb648","#fff0a0"],light:[1,.8,.35]},{paint:[void 0,void 0,"#ffe2fb","#b57aff","#fff6c0"],light:[.95,.75,1]}],Yl=class extends ri{constructor(t,e,i,n){if(super(t,e,n,0),this.buds=i.map((r,a)=>new ql(t,r,1.45,fp[a])),this.bud=new ql(t,n,2.7,fp[3],-1.1),this.y=this.bud.head.y,this.rise=0,this.done)for(let r of[...this.buds,this.bud])r.want=r.open=1}spot(){return this.buds.filter(t=>!t.want).sort((t,e)=>Math.abs(t.x-this.game.kitty.x)-Math.abs(e.x-this.game.kitty.x))[0]?.head||this.bud.head}update(t){let{game:e}=this,{kitty:i,sound:n,fx:r,ui:a,stage:o}=e,l=this.baby;this.t+=t;for(let[h,c]of this.buds.entries())if(c.update(t,this.t+h),be(i,c.head)<1.95&&!c.want){c.want=1;let u=this.buds.filter(f=>f.want).length;n.note(u*2-2,1),n.magic(),r.burst(c.x,c.head.y+.3,.3,18,{cell:[ve,Ii],speed:[.8,3.4],size:[.12,.4],life:[.6,1.4],drag:1.7,tint:[c.light.tint,[1,1,1]],add:.7}),this.bud.shake=1,a.pop(u<3?`${u} of 3!`:"All three!",c.x,c.head.y+1.7),u===3&&(e.freeze(3),e.after(.9,()=>{e.watch(this.bud.x,this.bud.head.y-.4,9,2.6);for(let f of this.buds)for(let d=0;d<9;d++)e.after(d*.05,()=>r.put({x:f.x,y:f.head.y+.3,z:0,vx:(this.bud.x-f.x)/.8,vy:(this.bud.head.y-f.head.y)/.8,cell:ve,size:.4,life:.8,tint:f.light.tint,add:.7}))}),e.after(1.75,()=>{this.bud.want=1,n.chime(),r.sparkle(this.bud.x,this.bud.head.y+.6,.4,30),this.rise=.001}))}else be(i,c.head)<1.3&&c.want&&c.shake<.1&&(c.shake=.8,n.note(h*2,.6),r.sparkle(c.x,c.head.y+.4,.3,5,[c.light.tint]));if(this.bud.update(t,this.t),!this.done){if(!this.rise){l.show=0,l.pose.visible=!1,l.x=this.bud.x,l.y=this.bud.head.y,this.cry(t,["Zzz...","Too dark...","Light the flowers!"],7),Math.sin(this.t*.8)>.97&&(this.bud.shake=.6);return}this.rise=Math.min(1,this.rise+t*.8),l.show=ee(0,.6,this.rise),l.x=this.bud.x,l.y=this.bud.head.y+.2+this.rise*1.5,l.z=bt(-1.1,0,this.rise),l.animate(t,o),this.rise>=1&&this.win()}}},$l=class extends ri{constructor(t,e,i){super(t,e,...i[0]),this.points=i,this.to={x:i[0][0],y:i[0][1]},this.runs=0,this.tired=!1,this.cool2=0}update(t){if(this.done){this.halo.power=0;return}let{kitty:e,stage:i,sound:n,ui:r,fx:a}=this.game,o=this.baby;this.t+=t,this.cool2-=t;let l=this.to.x-o.x,h=this.to.y-o.y,c=Math.hypot(l,h),u=this.tired?1.1:Math.min(8.4,c*3.2);c>.1&&(o.x+=l/c*u*t,o.y+=h/c*u*t),this.x=o.x,this.y=o.y,this.halo.x=o.x,this.halo.y=o.y+.5;let f=be(e,o);if(!this.tired&&f<3.4&&this.cool2<0)if(this.cool2=.75,this.runs++,n.squeak(),a.bubbles(o.x,o.y,.2,7),o.hop(1.2),this.runs>4)this.tired=!0,this.to={x:o.x,y:o.y},r.pop("Phew... so tired!",o.x,o.y+1.4),n.babble(this.kid.voice,4);else{r.pop(hu(["Eek!","Too shy!","Hee hee!","Zoom!"]),o.x,o.y+1.3,"small");let d=this.points.map(([m,y])=>({x:m,y,k:Math.hypot(m-e.x,y-e.y)-Math.hypot(m-o.x,y-o.y)*.35+Math.random()*2})).sort((m,y)=>y.k-m.k)[0];this.to={x:d.x,y:d.y}}c<.4&&!this.tired&&(o.facing=e.x<o.x?-1:1),o.roll=this.tired?Math.sin(this.t*6)*.1:0,o.animate(t,i),this.cry(t,["Who is there?","I am shy!"],8),f<1.5&&(o.roll=0,this.win())}},Zl=class extends ri{constructor(t,e,i,n){super(t,e,n,It(n)+1),this.sx=i,this.sy=It(i)+3.35,this.big=new Pi(t.scene,"sleeper",{size:1.22}),this.big.x=i,this.big.y=this.sy,this.big.z=-2.1,this.big.turnTo=2.35,this.mode="sleep",this.timer=3.2,this.sorry=0,this.zed=0,this.light={x:i-2.4,y:this.sy+1,z:.3,r:8,tint:[.6,.85,1],power:1.1},t.lamps.push(this.light),this.told=!1,this.lamp=this.big.look.uPaint.value[8]}update(t){let{game:e}=this,{kitty:i,stage:n,sound:r,fx:a,ui:o}=e,l=this.baby,h=this.big;this.t+=t,this.timer-=t;let c=i.x>this.sx-7.5&&i.x<this.x+1.5,u=this.mode==="awake";if(h.y=this.sy+Math.sin(this.t*.7)*.12,h.squash+=u?0:Math.sin(this.t*1.5)*.0016,h.roll=Math.sin(this.t*.7)*.03,h.animate(t,n),this.done){this.halo.power=0,this.happy||(this.happy=!0,h.hop(1)),this.light.tint=[1,.9,.6],this.lamp.set(1,.8,.35,1.3);return}this.mode==="sleep"?(this.zed-=t,this.zed<0&&n.sees(this.sx,this.sy,1)&&(this.zed=.8,a.put({x:this.sx-1,y:this.sy+1.6,z:-.6,vx:-.35,vy:.9,cell:nu,size:.3,grow:.22,life:1.7,tint:[.85,.92,1],sway:.7,turn:.15})),this.timer>0&&this.timer<2.6&&!this.snored&&(this.snored=!0,(c||n.sees(this.sx,this.sy,0))&&r.snore()),this.timer<0&&(this.snored=!1,c&&this.sorry<3?(this.mode="stir",this.timer=.95,r.snort(),h.hop(.8),o.pop("Hmm?",this.sx-1.4,this.sy+2.4)):this.timer=3)):this.mode==="stir"&&this.timer<0?(this.mode="awake",this.calm=.55,this.timer=Math.max(1.1,1.9-.3*this.sorry),o.pop("Freeze!",i.x,i.y+1.7)):u&&(this.calm-=t,this.calm<0&&c&&Math.hypot(i.vx,i.vy)>2.4+this.sorry*.7?this.puff():this.timer<0&&(this.mode="sleep",this.timer=3.4+this.sorry*.5,c&&(o.pop("He sleeps again!",this.sx-1,this.sy+2.6),r.snore())));let f={sleep:[.45,.75,1],stir:[1,.82,.3],awake:[1,.42,.3],puff:[1,.42,.3]}[this.mode];this.lamp.x=Gt(this.lamp.x,f[0],10,t),this.lamp.y=Gt(this.lamp.y,f[1],10,t),this.lamp.z=Gt(this.lamp.z,f[2],10,t),this.light.tint=[this.lamp.x,this.lamp.y,this.lamp.z],c&&!this.told&&i.x<this.sx&&(this.told=!0,e.tell("tiptoe")),l.x=this.halo.x=this.x,l.y=this.y+Math.sin(this.t*1.2)*.12,this.halo.y=l.y+.6,l.animate(t,n),this.cry(t,["Shhh!","Tiptoe!"],11),be(i,l)<1.7&&this.win()}puff(){let{kitty:t,sound:e,fx:i,ui:n}=this.game;this.mode="puff",this.sorry++,e.yawn(),this.big.hop(2.2),n.pop("Whoops!",t.x,t.y+1.7);let r=this.sx-10,a=0,o=t.x,l=t.y;t.script=h=>{a+=h;let c=ee(0,1.25,a);return t.x=bt(o,r,c),t.y=Math.min(bt(l,-6.5,c)+Math.sin(c*6.28)*.8,qi(t.x)-1),t.facing=1,Math.random()<h*60&&i.bubbles(t.x+1,t.y,.2,2,{vx:-5}),a<1.25?!0:(this.mode="sleep",this.timer=3.6,!1)}}},Jl=class extends ri{constructor(t,e,i,n){super(t,e,n.x,n.y),this.berg=n,this.mesh=ce("berg_a");let r=this.mesh.geometry.boundingBox;this.mesh.scale.set(n.size,n.size,n.size*.5),this.mesh.position.set(n.x+1.4,n.y-.55-r.max.y*n.size,n.z-1.3),this.mesh.rotation.y=.5,t.scene.add(this.mesh),this.mesh.updateMatrixWorld(!0);{let a=this.mesh.geometry.attributes.position,o=new D,l=new D,h=0,c=-1e9;for(let u=0;u<2;u++)for(let f=0;f<a.count;f++)o.fromBufferAttribute(a,f).applyMatrix4(this.mesh.matrixWorld),u?o.y>c-.45&&(l.add(o),h++):c=Math.max(c,o.y);l.multiplyScalar(1/h),this.mesh.position.x+=n.x-l.x,this.mesh.position.z+=n.z-.2-l.z,this.mesh.position.y+=n.y-.62-l.y}this.jellies=i.map(([a,o],l)=>new Rn(t,a,o,[void 0,{0:"#8fd8ff*.2",1:"#c8efff*.25",5:"#e4f8ff*.3"},{0:"#c69bff*.2",1:"#e4d0ff*.25",5:"#f2e8ff*.3"}][l%3],i[l+1]||[n.x-.4,n.y+.3]));for(let a of this.jellies)t.lamps.push(a.light),a.stairs=this;this.busy=!1}spot(){return this.game.kitty.y>1.2?{x:this.berg.x,y:this.berg.y}:{x:this.jellies[0].x,y:this.jellies[0].y}}update(t){let{game:e}=this,{kitty:i,stage:n,sound:r,fx:a}=e,o=this.baby,l=this.berg;this.t+=t,this.mesh.visible=n.sees(l.x,l.y-6,10,-4);for(let h of this.jellies)h.update(t);this.done||(o.x=l.x+.35,o.y=l.y+.35+Math.abs(Math.sin(this.t*2.6))*.14,o.z=l.z,o.facing=-1,o.animate(t,n),this.cry(t,["Brrr!","Bounce up here!"],15)),!this.busy&&!this.done&&!i.script&&i.air&&Math.abs(i.x-l.x)<2.5&&i.y>l.y-.7&&(this.busy=!0,i.toss(l.x-.75,l.y+.45,l.z+.3,1,.6,{flips:0,then:()=>{r.poof(),this.win(.2);let h=0;i.script=c=>(h+=c,i.vx=i.vy=0,i.y=l.y+.45+Math.abs(Math.sin(h*7))*.25*Math.max(0,1-h),h<1.5||(r.whoosh(1.3),e.ui.pop("Wheee!",i.x,i.y+1.5),i.toss(l.x-7.5,.1,0,1.6,1.15,{then:()=>{this.busy=!1}})),!0)}}))}},Kl=class extends ri{constructor(t,e,i){super(t,e,i,-.3),this.x0=i,this.mesh=ce("icecube",{fade:!0}),this.size=1.26,this.mesh.scale.setScalar(this.size),this.mesh.look.uFade.value=.52,this.mesh.renderOrder=6,t.scene.add(this.mesh),this.melt=0,this.vx=0,this.roll=0,this.wet=0,this.told=!1,this.crack=0,this.last=null,this.done&&(this.mesh.visible=!1)}update(t){if(this.done){this.mesh.visible=!1;return}let{game:e}=this,{kitty:i,stage:n,sound:r,fx:a,ui:o,input:l}=e,h=this.baby;this.t+=t,this.wet-=t,this.vx*=Math.exp(-1.4*t),this.x=Ct(this.x+this.vx*t,this.x0-2.5,this.x0+2.5);let c=this.size*(1-.3*this.melt),u=Ye(this.x)-.25+Math.sin(this.t*1.1)*.06;this.y=u;let f=0,d=l.aim;d&&this.last&&Math.hypot(d.x-this.x,d.y-u)<2&&(f=Math.min(1.4,Math.hypot(d.x-this.last.x,d.y-this.last.y))),this.last=d?{x:d.x,y:d.y}:null;let m=be(i,this),y=.62+1.05*c;if(m<y&&!i.script){let v=(i.x-this.x)/(m||1),M=(i.y-u)/(m||1);i.x=this.x+v*y,i.y=u+M*y;let A=i.vx*v+i.vy*M;A<0&&(i.vx-=v*A,i.vy-=M*A)}let p=m<y+.25;p&&!this.on?(this.vx+=Math.sign(this.x-i.x)*1.6,r.clink(),this.on=!0):p||(this.on=!1);let x=f*.034+(p?t*(.09+Math.hypot(i.vx,i.vy)*.02):0);this.melt=Math.min(1,this.melt+x),x&&this.wet<0&&(this.wet=.11,a.burst(this.x+(Math.random()-.5)*1.8,u+(Math.random()-.2)*1.4,.9,2,{cell:[gs,En],from:.8,to:2.4,speed:[.5,1.6],size:[.12,.3],life:[.4,.9],fall:1,turn:0,alpha:.75}),f>.05&&r.rub(this.melt)),this.melt>(this.crack+1)*.25&&(this.crack++,r.crack(),a.burst(this.x,u+.2,.9,8,{cell:ve,speed:[1,3],size:[.2,.4],life:[.3,.6]}),this.crack<4&&o.pop(["Crick!","Crack!","Almost!"][this.crack-1],this.x,u+2)),!this.told&&Math.abs(i.x-this.x)<5&&(this.told=!0,e.tell("ice")),this.mesh.visible=n.sees(this.x,u,2.5),this.mesh.position.set(this.x,u,0),this.mesh.scale.setScalar(c),this.mesh.rotation.set(0,.5+Math.sin(this.t*.3)*.2,Math.sin(this.t*.8)*.09+this.vx*.05),this.mesh.look.uFade.value=bt(.56,.3,this.melt),h.x=this.x,h.y=u-.05,h.size=.7,h.t-=t*v1,h.animate(t,n),h.x+=Math.sin(this.t*38)*.012,this.cry(t,["B-b-brrr!","So c-c-cold!"],8),this.melt>=1&&!this.won&&(this.mesh.visible=!1,h.size=1,r.smash(),a.burst(this.x,u,.4,26,{cell:[ve,gs,6],speed:[2,6],size:[.16,.42],life:[.5,1.1],fall:6,turn:0,tint:[Wt("#d6f3ff"),Wt("#ffffff")]}),this.win())}},v1=3,jl=class extends ri{constructor(t,e,i,n){super(t,e,n[0],n[1]+1.4),this.wx=i,this.big=new Pi(t.scene,"whale",{size:1.3}),this.big.x=i,this.big.z=-5.6,this.big.turnTo=2.62,this.cloud=new _i(t,n[0],n[1],1.15),this.cloud.solid=this.done,this.busy=!1,this.rest=0,this.jet=0,this.hole={x:i-.9,y:.4,z:-5},this.high=n[1]+1.6}spot(){return{x:this.wx,y:-.6}}tickle(){let{game:t}=this,{kitty:e,sound:i,fx:n,stage:r,ui:a}=t;this.busy=!0;let o=0,l=0,h=e.x,c=e.y;i.giggle(.5),this.big.hop(.7),e.facing=1,e.script=u=>{o+=u;let f=this.hole,d=ee(0,.55,o);if(o<2.05&&(e.x=bt(h,f.x,d),e.y=bt(c,f.y+1,d)+Math.sin(d*3.14)*1.2,e.z=bt(0,f.z,d),o>.55&&(e.y=f.y+1+Math.sin(o*20)*.03*(o-.5))),l===0&&o>.5&&(l=1,a.pop("That tickles!",this.wx-2.6,3.4),this.big.hop(1)),l===1&&o>1.15&&(l=2,a.pop("Ah... ah...",this.wx-2.6,3.4),i.inhale(),this.big.squashV=-3),l===2&&o>2.05&&(l=3,a.pop("CHOOO!",this.wx-2.6,3.8),this.big.hop(3),this.jet=2.3,r.shake=.4,i.spout(),e.cheer(2.4),e.bounce(1.5),t.watch(this.wx+.4,5.5,14,2.6)),o>2.05){let y=ee(2.05,3.15,o);e.y=bt(f.y+1,this.high+.9,y)+Math.sin(o*9)*.12*y,e.x=f.x+Math.sin(o*5)*.14*y}if(o<3.35)return!0;let m=this.cloud;return e.toss(m.x-.5,m.y+1.35,-.3,.9,.6,{flips:1,then:()=>{if(i.poof(),m.dipV=-4,e.bounce(-1),this.done){e.vy=6,e.z=0,e.script=null,e.launch(2),this.busy=!1,this.rest=2;return}this.win(.2);let y=0;e.script=p=>(y+=p,e.vx=e.vy=0,e.x=m.x-.5,e.y=m.y+1.35+Math.abs(Math.sin(y*7))*.3*Math.max(0,1-y),y<1.6||(i.whoosh(1),e.toss(m.x-6.5,.1,0,1.6,1.25,{then:()=>{this.busy=!1,this.rest=2,m.solid=!0}})),!0)}}),!0}}update(t){let{kitty:e,stage:i,fx:n}=this.game,r=this.baby,a=this.big;if(this.t+=t,this.rest-=t,this.jet-=t,a.y=Ye(this.wx)+.75+Math.sin(this.t*.8)*.14,this.hole.y=a.y+.5,a.animate(t,i),this.cloud.update(t),this.jet>0)for(let o=0;o<5;o++){let l=Math.min(this.high,this.high*ee(2.3,1.2,this.jet));n.put({x:this.hole.x+(Math.random()-.5)*.6,y:this.hole.y+Math.random()*l,z:this.hole.z-.2+Math.random()*.6,vx:(Math.random()-.5)*1.6,vy:6+Math.random()*4,cell:Math.random()<.6?gs:En,size:.2+Math.random()*.4,life:.45,fall:8,tint:[.86,.96,1],alpha:.85,turn:0})}else Math.random()<t*1.2&&i.sees(this.wx,0,3)&&n.burst(this.hole.x,this.hole.y+.2,this.hole.z-.2,3,{cell:gs,from:1.2,to:1.94,speed:[1.5,3],size:[.1,.2],life:[.4,.7],fall:7,turn:0});if(!this.done){let o=this.cloud;r.x=o.x+.55,r.y=o.y+1.3+Math.abs(Math.sin(this.t*2.4))*.12,r.z=-.35,r.facing=-1,r.animate(t,i),this.cry(t,["Look, a cloud!","How do I get down?"],15)}!this.busy&&this.rest<0&&!e.script&&Math.abs(e.x-this.wx)<3.4&&e.y<2&&e.y>a.y-4&&this.tickle()}},pa=["#ff4f6d","#ff9a3f","#ffe04a","#56d977","#46b8ff","#5a6cff","#c06bff"],Ql=class{constructor(t,e){this.game=t,this.orbs=e.map(([i,n],r)=>{let a=new te(hr(new kn(.5,.23,16,32)),hi([pa[r]+"*.85"],{gloss:1.6})),o=Xn();return o.scale.setScalar(1.05),t.scene.add(a,o),{x:i,y:n,m:a,skin:o,i:r,got:t.save.orbs.includes(r),tint:Wt(pa[r]),light:{x:i,y:n,z:.8,r:4,tint:Wt(pa[r]),power:.6}}}),this.t=0}get left(){return this.orbs.filter(t=>!t.got)}spot(){let t=this.game.kitty;return this.left.sort((e,i)=>be(e,t)-be(i,t))[0]}update(t){let{kitty:e,stage:i,sound:n,fx:r,ui:a,save:o}=this.game;this.t+=t;for(let l of this.orbs){let h=l.y+Math.sin(this.t*1.3+l.i)*.2,c=!l.got&&i.sees(l.x,h,2);if(l.m.visible=l.skin.visible=c,!!c&&(l.m.position.set(l.x,h,0),l.skin.position.copy(l.m.position),l.m.rotation.set(this.t,this.t*.7,0),Math.random()<t*6&&r.burst(l.x,h,.3,1,{cell:ve,around:.7,speed:.3,size:[.2,.5],life:[.4,.9],tint:l.tint,add:.7}),be(e,{x:l.x,y:h})<1.65)){l.got=!0,o.orbs.push(l.i),this.game.keep();let u=this.orbs.filter(f=>f.got).length;n.note(u-1,1),n.magic(),r.burst(l.x,h,.3,30,{cell:[ve,2,Ii],speed:[1,6],size:[.16,.5],life:[.6,1.4],drag:1.8,tint:[l.tint,[1,1,1]],add:.5}),r.ring(l.x,h,.2,3.4,l.tint,.7),a.pop(u<7?`${u} of 7!`:"The rainbow!",l.x,h+1.6),e.cheer(1.2),this.game.rainbow(u)}}}};var _1=new Ci(3.4,34,1,1),th=class{constructor(t,e,i){this.game=t,this.x=e,this.kind=i,this.open=!!t.save.gates.includes(e),this.lock=ce("lock"),this.pose=new ze,this.pose.rotation.order="YXZ",this.pose.add(this.lock),t.scene.add(this.pose),this.t=e,this.shake=0,this.gone=this.open?1:0,this.told=0,this.y=e===210?-6.6:-5.2,this.gems=[0,0,0],this.away=0,this.veil=new te(_1,new Me({transparent:!0,depthWrite:!1,uniforms:{uTime:Bt.uTime,uShow:{value:1},uKick:{value:0}},vertexShader:"varying vec2 vAt; varying vec3 vW; void main() {vAt = position.xy; vec4 w = modelMatrix*vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vAt; varying vec3 vW; uniform float uTime, uShow, uKick;
        void main() {float x = vAt.x/1.7+.16*sin(vW.y*.9+uTime*1.4)+.08*sin(vW.y*2.3-uTime*2.1); float body = smoothstep(1., .25, abs(x)); float edge = smoothstep(.16, 0., abs(abs(x)-.72));
          vec3 c = mix(vec3(1., .78, .93), vec3(.8, .92, 1.), .5+.5*sin(vW.y*.7-uTime)); float a = (.17*body+.3*edge+.3*uKick*body)*uShow; gl_FragColor = vec4(c, a);}`})),this.veil.position.set(e,0,.3),this.veil.renderOrder=9,t.scene.add(this.veil)}fill(t){this.gems=[0,1,2].map(e=>e<t?1:0),this.shake=.6}bump(t){this.shake=1,this.veil.material.uniforms.uKick.value=1;let{sound:e,fx:i,kitty:n}=this.game;t>1.5&&(e.wobble(),i.bubbles(this.x-1,n.y,.3,12,{speed:[1,3]}))}unlock(){if(this.open)return;this.open=!0;let{game:t}=this,{sound:e,fx:i}=t;t.save.gates.push(this.x),t.keep(),e.gate(),this.away=.001,t.after(1.05,()=>{i.confetti(this.x,this.y,.5,70),i.ring(this.x,this.y,.4,5,Wt("#fff2b0"),.8),i.hearts(this.x,this.y,.5,9),this.lock.visible=!1;for(let n=0;n<26;n++)i.bubbles(this.x,-10+n*.45,.2,2,{speed:[1,4]})})}update(t){let{stage:e,fx:i}=this.game,n=e.sees(this.x,e.y,4);this.t+=t,this.gone=Gt(this.gone,this.open&&this.away>1||this.open&&!this.away?1:0,2.4,t);let r=this.veil.material.uniforms;if(r.uShow.value=1-this.gone,r.uKick.value=Gt(r.uKick.value,0,4,t),this.veil.visible=n&&this.gone<.98,this.pose.visible=n&&(!this.open||this.away>0&&this.away<1.05),!n)return;if(this.away&&(this.away+=t),this.gone<.6&&t){for(let c=0;c<2;c++)if(Math.random()<t*22){let u=this.x+(Math.random()-.5)*2.5;i.put({x:u,y:It(u)+.2,z:.1+Math.random()*.7,vy:3+Math.random()*2,cell:An,size:.16+Math.random()**2*.55,life:3.6,sway:.5,alpha:.9,wet:1})}}this.shake=Gt(this.shake,0,3.4,t);let a=this.away?ee(0,1,this.away)*Math.PI*4:0,o=1+.35*ee(.5,1,this.away);this.pose.position.set(this.x,this.y+Math.sin(this.t*1.1)*.16+this.away*.9,.9),this.pose.scale.setScalar(.92*o),this.pose.rotation.set(0,-Math.PI/2+a+Math.sin(this.t*.8)*.16,Math.sin(this.t*30)*.09*this.shake);let l=this.lock.look.uPaint.value,h=[["#ff5f98","#ffd84a","#5fd0ff"],["#7cf0a4","#ff9f5a","#c78bff"]][this.x%2];for(let c=0;c<3;c++){let u=new Nt(this.gems[c]?h[c]:"#b9822a");l[3+c].set(u.r,u.g,u.b,this.gems[c]*.7)}}};function In(s,t,e,i,n,{size:r=1,turn:a=0,tilt:o=0,paint:l,sway:h=0}={}){let c=ce(t,{paint:l,sway:h});c.scale.setScalar(r),c.position.set(e,i,n),c.rotation.set(0,a,o,"ZYX"),s.scene.add(c),c.updateMatrixWorld(!0),c.matrixAutoUpdate=!1;let u=(c.geometry.boundingSphere.radius+c.geometry.boundingSphere.center.length())*r;return s.still.push({m:c,x:e,y:i,z:n,r:u}),c}var Pn={x:188,z:-7,size:1.15};function dp(s){let{scene:t,pearls:e,scatter:i}=s,n=[],r={},a=w=>(n.push(w),w),o=(w,_,g,S)=>new fa(s,`${w}-${_}`,g,S);s.lamps=[],s.still=[];let l=w=>(r[w.kid.id]=w,w),h=[],c=(w,_=1.5)=>h.push([w,_]);for(let[w,_,g,S]of[[-26.4,-3.4,1.05,.3],[-23.8,-6.6,1.3,2.2],[-28.6,-7,1.45,4],[-21,-10.5,1.15,5.1]])In(s,"palm",w,It(w,_)-.1,_,{size:g,turn:S,sway:.12});let u=In(s,"scallop",-4.5,It(-4.5,-3.1)+1.1,-3.1,{size:4.6,paint:["#ff9fc6","#ffe0ec","#fff6fb"]});lu(u,.16),u.updateMatrix(),u.updateMatrixWorld(!0),a(new Ol(s,-14)),a(new Bl(s,-2.4,o("cove","song",4,-5))),a(new vi(s,-13.5,2.5)),a(new vi(s,20.5,2.6,{0:"#ff9a4a",1:"#fff0c8",6:"#ffb15f"})),a(new un(s,15.5)),a(new ti(s,4,-5.2,["#ffb52e","#ffffff","#ff7a30"],12,11)),a(new _i(s,6,4.1)),a(o("cove","sky",6,7.9)),a(new Ge(s,18,-3.4)),a(new Ge(s,-17,-3)),a(new cn(s,"cove-ring",[[11.6,-5.2],[14.2,-2.6],[17.2,1.7],[20.2,-2.6],[22.8,-5.2]])),e.arc(-4.5,-4.8,3,-4.8,.7,7),e.arc(8,-6.6,12,-6.6,-.6,4),e.heart(24.6,-7.4+1.6,1.3,11),e.arc(-21,-1.6,-16,-5,0,5),e.arc(2.5,2.2,9.5,2.2,.6,5),c(4,8),c(-14,2),c(15.5,1.8),c(28,3),l(new ma(s,"pip",41.5,-5.4)),l(new ma(s,"dot",54.4,2.8)),l(new ga(s,"coco",69.5)),a(new un(s,35,o("coral","clam",35,-8))),a(new _i(s,63.5,4.3,1.05)),a(o("coral","sky",63.5,8.1)),a(new cn(s,"coral-ring",[[45.5,-9],[48.6,-6.8],[52,-5.4],[55.4,-6.8],[58.5,-9]])),a(new $n(s,62.5,-6.4)),a(new Rn(s,47.5,-3.2)),a(new ti(s,50,-7.2,["#ff6fae","#ffffff","#ffb0d6"],14)),a(new ti(s,74,-4,["#5fc8ff","#fff6c8","#3f8fe8"],11,6)),a(new vi(s,75.5,2)),a(new Ge(s,38,-2.6)),a(new Ge(s,66,-3)),a(new _i(s,46,5.2,.85)),e.arc(31,-6,36.5,-6,.9,6),e.arc(50.6,-1.2,58,-1.2,4,9),e.arc(62,-9,67,-9,.8,5),e.heart(75.5,-4.8,1.5,12),c(35,1.9),c(69.5,2.2),c(81,3),c(88,3);let f=[98,102.7,107.4];l(new Vl(s,"peanut",f)),l(new Gl(s,"twirl",[114,117.3,120.6,123.8])),l(new Hl(s,"minty",[[127,-8.7],[130,-9.3],[133.6,-8.2],[136,-4.9],[134.2,-2.1],[131,-2.6],[130.6,-5.2],[133.4,-6.5],[137,-5.4],[139.6,-3.1]]));for(let w of f)for(let _=0;_<9;_++){let g=_*2.4,S=.3+.32*Math.sqrt(_),I=w+Math.cos(g)*S*1.15,C=.1+Math.sin(g)*S,L=_%2?"kelp_c":"ribbon";i.add(L,{x:I,y:It(I,C)-.1,z:C,size:L==="ribbon"?1.5:.84+.05*(_%3),turn:g,paint:L==="ribbon"?["#7a9f2f","#d8ec6a"]:["#8fbf3f","#dcf07a","#8a8a35"],sway:Kc[L]*.8,shade:1})}a(new un(s,111,o("kelp","clam",111,-8))),a(new _i(s,125.5,4.3,1.05)),a(o("kelp","sky",125.5,8.1)),a(new cn(s,"kelp-ring",[[91.6,-7.4],[94.4,-4.6],[97.6,-2.8],[100.8,-4.6],[103.6,-7]])),a(new $n(s,117,-4.4)),a(new vi(s,136,2.4,{0:"#e8a03f",1:"#fff0c8",6:"#f4b85f"})),a(new ti(s,108,-5.4,["#ffe04a","#ffffff","#ffa52e"],14,10)),a(new ti(s,136,-7.5,["#7ce08a","#ffffff","#3fb06a"],10,6)),a(new Ge(s,93,-4)),a(new Ge(s,145,-4)),a(new _i(s,106,5,.9)),e.arc(90,-9.4,95,-9.4,.8,5),e.arc(108.5,-3,113,-3,1,5),e.arc(115,-.8,122.6,-.8,3.4,9),e.heart(144.6,-7.6,1.3,11);for(let w of f)c(w,1.7);for(let w of[114,117.3,120.6,123.8])c(w,1.6);c(111,1.9),c(127,1.6),c(142,3),c(148,3);let d=It(Pn.x,Pn.z)-.5,m={x:Pn.x+33*.052*Pn.size,y:d+260*.052*Pn.size+.35,z:Pn.z};In(s,"ship",Pn.x,d,Pn.z,{size:Pn.size,turn:.05}),In(s,"anchor",177.6,It(177.6,-3)-.9,-3,{size:1.05,turn:-1,tilt:.32});for(let[w,_,g]of[[180.5,-3.2,1.2],[201,-3.4,1.05],[193.6,-4.4,.9]])In(s,"hoard",w,It(w,_)-.05,_,{size:g,turn:w});l(new Xl(s,"wiggle",[157.6,161.2,164.8])),l(new Wl(s,"squiggle",171.4,m));let y=new zl(s,182.5,-8.3);a(y),l(new ga(s,"giggle",197,y)),r.giggle.done&&y.gone(),a(new un(s,151.6,o("ship","clam",151.6,-8))),a(new _i(s,177,4.4,1)),a(o("ship","sky",177,8.2)),a(new cn(s,"ship-ring",[[152,-3.4],[155,-6],[158.2,-4],[161.4,-6],[164.4,-3.4]])),a(new $n(s,176.5,-5)),a(new vi(s,187.5,2.2,{0:"#c86ad8",1:"#ffe6d0",6:"#dc8ae8"})),a(new vi(s,153.5,1.6)),a(new ti(s,168,-7.6,["#ff7a6a","#fff0d0","#ffb04a"],13,9)),a(new ti(s,192,-4.6,["#b38cff","#ffffff","#7a5cff"],11,7)),a(new Ge(s,167.6,-2.8)),a(new Ge(s,191,-3)),e.arc(149.6,-8.8,155,-8.8,.5,5),e.arc(167.6,-.8,174,-.8,3.4,8),e.arc(184,-5.6,192,-5.6,1.2,7),e.heart(201,-3.6,1.4,12);for(let w of[157.6,161.2,164.8])c(w,1.7);c(171.6,2.8),c(182.5,1.5),c(197,2.3),c(151.6,1.9),c(204.5,3),c(210,4),l(new Yl(s,"poppy",[218.8,223.6,233],228.2)),l(new $l(s,"bean",[[241.5,-9.2],[246,-5],[239,-5.2],[249,-9],[243.5,-6.8],[237.4,-9.4]])),l(new Zl(s,"sunny",257,263)),a(new un(s,215,o("cave","clam",215,-8))),a(o("cave","nook",250.6,-3.9)),a(new cn(s,"cave-ring",[[235,-9.6],[238,-7],[241.4,-5],[244.8,-7],[247.8,-9.6]]));for(let[w,_,g]of[[222,-4.4],[234.6,-4.4,{0:"#8fd8ff*.25",1:"#c8efff*.3",5:"#e4f8ff*.35"}],[252,-8.6,{0:"#c69bff*.25",1:"#e4d0ff*.3",5:"#f2e8ff*.35"}]]){let S=a(new Rn(s,w,_,g));s.lamps.push(S.light)}a(new ti(s,228,-6.2,["#5ff0e0*.5","#ffffff*.3","#3fa8ff*.4"],13,10)),a(new ti(s,250,-6,["#ff9af0*.5","#ffffff*.3","#b070ff*.4"],11,7)),a(new vi(s,242.5,2,{0:"#7a6bff",1:"#dcd6ff",6:"#9a8dff"})),a(new Ge(s,238.6,-8.8)),a(new Ge(s,266.5,-5)),e.arc(211.8,-6.4,217,-6.4,.8,5),e.arc(225.4,-4.6,231,-4.6,.7,5),e.loop(243.4,-6.9,1.7,9),e.arc(251.4,-5.2,260,-5.2,.9,8),e.heart(267.6,-5.6,1.2,11);for(let w of[218.8,223.6,233])c(w,1.8);c(228.2,2.6),c(215,1.9),c(257,3),c(263,2),c(267,3),c(272,3),l(new Kl(s,"snowy",281.5)),l(new Jl(s,"twinkle",[[288.6,.5],[292.6,3.2],[296.8,5.8]],{x:302.4,y:8,z:-6.3,size:1.5})),l(new jl(s,"berry",320.5,[325,7.4]));for(let[w,_,g,S,I,C]of[["berg_b",277,-.9,-8.5,1.15,.4],["berg_a",291.5,-1.9,-11,1.35,2.2],["berg_b",313,-1,-8,1.3,1.1],["berg_a",330.5,-1.5,-12,1.5,3.6]])In(s,w,_,g,S,{size:I,turn:C});let p=(w,_)=>s.still.find(g=>g.m.name===w).m.geometry.boundingBox.max.y*_;In(s,"snowman",313.6,-1+p("berg_b",1.3)-.35,-8,{size:1.3,turn:-1.2});for(let[w,_]of[[275.6,0],[277.4,.1],[279,0]])a(new da(s,w,-.9+p("berg_b",1.15)-.12+_,-8));a(new da(s,310.6,-1+p("berg_b",1.3)-.3,-7.6)),a(new un(s,276.4,o("snow","clam",276.4,-8)));let x=a(new Rn(s,310.6,.5,{0:"#8fd8ff*.2",1:"#c8efff*.25",5:"#e4f8ff*.3"},[310.8,5.6]));s.lamps.push(x.light),a(o("snow","sky",310.6,6.2)),a(new cn(s,"snow-ring",[[304,-4.4],[307,-7],[310.6,-8.4],[314.2,-7],[317,-4.4]])),a(new ti(s,294,-6.4,["#cfe8ff*.2","#ffffff","#8fb8ff"],13,9)),a(new ti(s,317,-7.4,["#ffb0e6*.2","#ffffff","#b08cff"],11,7)),a(new vi(s,297.6,2.2,{0:"#5fa8ff",1:"#eaf6ff",6:"#8fc4ff"})),a(new Ge(s,285.6,-5)),a(new Ge(s,300,-4.6)),a(new $n(s,290.5,-7.6)),e.arc(273.8,-6,279,-6,.8,5),e.arc(284.6,-1.6,288.2,-.8,.4,4),e.arc(288.8,2.6,300.6,9.6,.8,9),e.arc(293,-8.6,300,-8.6,.8,6),e.heart(330.8,-4.6,1.3,11),c(276.4,1.9),c(327.5,3),c(334,3),In(s,"castle",362,It(362,-13)-.6,-13,{size:1.02,turn:-Math.PI/2});for(let[w,_,g]of[[346,-9,1.3],[379,-9,1.5]])In(s,"palm",w,It(w,_)-.2,_,{size:g,turn:w,paint:["#ffe0c8","#ffb0d0","#ff8fc8","#ffd0ea","#c08cff"],sway:.12});s.orbs=new Ql(s,[[341.5,-7.6],[345.5,2.6],[350.5,-4.6],[356,-8.4],[360.5,3.2],[367.5,-5],[374.5,2.4]]),a(new un(s,371.4,o("castle","clam",371.4,-8))),a(new _i(s,378.6,4.3,1.05)),a(o("castle","sky",378.6,8.1)),a(new _i(s,352.6,4.7,.9)),a(new cn(s,"castle-ring",[[342.6,-4.4],[345.8,-7],[349.4,-8.2],[353,-6.6],[356,-4]])),a(new $n(s,364,-6.4)),a(new vi(s,351,2.4,{0:"#ff7fc0",1:"#fff0fa",6:"#ff9ad0"})),a(new vi(s,376,2)),a(new Rn(s,370.6,-3.6)),a(new ti(s,354,-5.4,["#ffd84a","#ffffff","#ff8fd0"],14,9)),a(new ti(s,372,-7,["#8fe0ff","#ffffff","#b08cff"],12,7)),a(new Ge(s,338,-3.6)),a(new Ge(s,358,-5.6)),a(new Ge(s,381,-4)),e.arc(336.6,-8,341,-8,.4,4),e.heart(347.4,-5.2,1.7,13),e.heart(379,-6.4,1.6,13),e.arc(357,1,364,1,2.9,7),c(371.4,1.9),c(341.5,1.5),c(356,1.5),s.lamps.push({x:266.4,y:It(267,-1.3)+3.4,z:1.2,r:7.5,tint:[1,.72,.88],power:1.05});for(let w of["bean","sunny"])s.lamps.push(r[w].halo={x:0,y:0,z:1.3,r:3.2,tint:[.85,.8,1],power:.75});let v={turtle:80.8,seahorse:141.8,octopus:204.4,axolotl:267,narwhal:327.6},M={},A=[new th(s,28,null)];for(let w of Cn){let _=v[w];M[w]=new Ul(t,w,_,It(_,-1.3)+(w==="seahorse"?2.6:w==="octopus"?1.7:1.9)),A.push(new th(s,Ne.find(g=>g.id===Ie[w].area).x1,w))}return{things:n,quests:r,keep_:h,parents:M,gates:A}}var mp="merkitty-save-v1",gp=()=>({v:1,pearls:0,stars:[],kids:{},gates:[],gifts:[],own:[],worn:{},colors:{},orbs:[],told:[],seen:[],party:!1,area:"cove",music:!0,sounds:!0,read:!1,left:!1});function xp(){let s=gp();try{let t=JSON.parse(localStorage.getItem(mp)||"null");if(t&&t.v===1)for(let e in s)t[e]!==void 0&&typeof t[e]==typeof s[e]&&Array.isArray(t[e])===Array.isArray(s[e])&&(s[e]=t[e])}catch{}return s}var pp=!1;function cu(s){try{localStorage.setItem(mp,JSON.stringify(s))}catch{pp||(pp=!0,console.info("Progress cannot be saved in this browser."))}}function yp(s){let t=gp();for(let e of["music","sounds","read","left"])t[e]=s[e];Object.assign(s,t),cu(s)}var{pow:nh,random:$i,min:eh,max:ih,PI:Sw,floor:_p}=Math,Zn=[0,2,4,5,7,9,11],M1=[0,2,3,5,7,8,10],b1=[0,2,4,6,7,9,11],ci=(s,t)=>s*nh(2,t/12),uu=(s,t)=>{let e=_p(t/7);return s[t-e*7]+12*e},fu=s=>s[$i()*s.length|0],Ae=(s,t)=>s+(t-s)*$i(),S1=[[2,1],[4,.5],[2,.5],[0,1],[-3,1],[-2,.5],[0,.5],[2,1],[1,.5],[0,.5],[-2,1],[-2,.5],[0,.5],[3,1],[2,.5],[1,.5],[0,1],[1,1],[-1,.5],[1,.5],[4,2],[2,1],[4,.5],[2,.5],[0,1],[-3,1],[-2,.5],[0,.5],[2,1],[5,.5],[4,.5],[2,1],[3,.5],[2,.5],[1,.5],[0,.5],[1,1],[-1,1],[0,3],[null,1]],w1=[[5,1],[3,.5],[5,.5],[7,1],[5,1],[4,1],[2,.5],[4,.5],[7,2],[3,.5],[5,.5],[4,.5],[3,.5],[2,1],[1,1],[4,1],[1,.5],[2,.5],[4,2],[5,1],[3,.5],[5,.5],[7,1],[8,1],[7,.5],[4,.5],[2,1],[4,2],[3,.5],[2,.5],[1,1],[4,.5],[3,.5],[1,1],[0,3],[null,1]],T1=[0,5,3,4,0,5,[3,4],0,3,0,1,4,3,0,[1,4],0],vp={lead:[...S1,...w1],chords:T1},A1={cove:{home:523.25,mode:Zn,bpm:102,swing:.1,lead:"steel",comp:"skank",bass:"bounce",drums:"shaker",pad:.5},coral:{home:587.33,mode:Zn,bpm:110,swing:0,lead:"marimba",comp:"arp",bass:"walk",drums:"light",pad:.5},kelp:{home:466.16,mode:Zn,bpm:86,swing:.14,lead:"flute",comp:"harp",bass:"long",drums:"soft",pad:.9},ship:{home:440,mode:M1,bpm:100,swing:.3,lead:"squeeze",comp:"oompah",bass:"bounce",drums:"stomp",pad:.3},cave:{home:622.25,mode:b1,bpm:70,swing:0,lead:"box",comp:"drops",bass:"long",drums:"",pad:1.3},snow:{home:554.37,mode:Zn,bpm:84,swing:0,lead:"box",comp:"arp",bass:"long",drums:"bells",pad:1.1},castle:{home:523.25,mode:Zn,bpm:116,swing:0,lead:"steel",comp:"arp",bass:"walk",drums:"light",pad:.8},party:{home:587.33,mode:Zn,bpm:126,swing:0,lead:"steel",comp:"skank",bass:"walk",drums:"dance",pad:.6}},sh=class{constructor(t={music:!0,sounds:!0}){this.on=t,this.ctx=null,this.song=null,this.want=null,this.wet=1,this.last={}}start(t){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume?.().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!t&&!e)return;try{t=this.ctx=t||new e({latencyHint:"interactive"})}catch{return}let i=(u,f)=>{let d=t.createGain();return d.gain.value=u,f&&d.connect(f),d},n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,n.attack.value=.004,n.release.value=.2;let r=t.createDynamicsCompressor();r.threshold.value=-4,r.knee.value=0,r.ratio.value=20,r.attack.value=.001,r.release.value=.08,n.connect(r),r.connect(t.destination),this.master=i(1.25,n),this.sfx=i(this.on.sounds?.9:0,this.master),this.tone_=t.createBiquadFilter(),this.tone_.type="lowpass",this.tone_.frequency.value=5200,this.tone_.Q.value=.3,this.tone_.connect(this.master),this.music=i(this.on.music?.37:0,this.tone_),this.band=i(1,this.music);let a=t.sampleRate*1.9|0,o=t.createBuffer(2,a,t.sampleRate);for(let u=0;u<2;u++){let f=o.getChannelData(u),d=0;for(let m=0;m<a;m++){let y=m/a;d+=($i()*2-1-d)*(.75-.6*y),f[m]=d*nh(1-y,3.2)*(m<200?m/200:1)}}let l=t.createConvolver();l.buffer=o,l.connect(i(.55,this.master)),this.hall=l,this.echo=i(.3,l),this.sfx.connect(i(.22,l)),this.band.connect(i(.2,l));let h=t.sampleRate*2|0;this.hiss=t.createBuffer(1,h,t.sampleRate);let c=this.hiss.getChannelData(0);for(let u=0;u<h;u++)c[u]=$i()*2-1;this.string=this.plucked(220),t.state!=="running"&&t.resume?.().catch(()=>{}),this.want&&this.play(this.want)}get now(){return this.ctx.currentTime}ready(t,e=0){if(!this.ctx||!this.on.sounds||this.muted)return!1;if(e){let i=this.now;if(i-(this.last[t]??-9)<e)return!1;this.last[t]=i}return!0}setMusic(t){this.on.music=t,this.ctx&&this.music.gain.setTargetAtTime(t?.37:0,this.now,.08)}setSounds(t){this.on.sounds=t,this.ctx&&this.sfx.gain.setTargetAtTime(t?.9:0,this.now,.02)}sleep(){this.ctx?.suspend?.().catch(()=>{})}wake(){this.ctx?.resume?.().catch(()=>{})}plucked(t){let{ctx:e}=this,i=e.sampleRate,n=i*1.8|0,r=e.createBuffer(1,n,i),a=r.getChannelData(0),o=Math.round(i/t),l=new Float32Array(o),h=0;for(let u=0;u<o;u++)h+=($i()*2-1-h)*.5,l[u]=h;for(let u=0;u<n;u++){let f=u%o,d=l[f],m=l[(f+1)%o];a[u]=d,l[f]=(d*.5+m*.5)*.9965}let c=0;for(let u of a)c=ih(c,Math.abs(u));for(let u=0;u<n;u++)a[u]*=.8/c*eh(1,u/40);return this.stringF=i/o,r}env(t,e,i,n,r,a){let o=t.gain;o.setValueAtTime(1e-4,e),o.linearRampToValueAtTime(a,e+i),o.setValueAtTime(a,e+i+n),o.exponentialRampToValueAtTime(1e-4,e+i+n+r)}tone(t,{at:e=0,to:i,bend:n=.1,type:r="sine",gain:a=.2,up:o=.005,hold:l=0,down:h=.2,bus:c=this.sfx,wob:u=0,rate:f=6,cut:d,mid:m}={}){let{ctx:y}=this,p=ih(this.now,0)+e,x=y.createOscillator(),v=y.createGain();x.type=r,x.frequency.setValueAtTime(t,p),m&&x.frequency.exponentialRampToValueAtTime(m,p+n*.5),i&&x.frequency.exponentialRampToValueAtTime(i,p+n),this.env(v,p,o,l,h,a);let M=p+o+l+h+.03;if(u){let A=y.createOscillator(),w=y.createGain();A.frequency.value=f,w.gain.value=u,A.connect(w),w.connect(x.frequency),A.start(p),A.stop(M)}if(d){let A=y.createBiquadFilter();A.type="lowpass",A.frequency.value=d,x.connect(A),A.connect(v)}else x.connect(v);return v.connect(c),x.start(p),x.stop(M),x}noise({at:t=0,f:e=1e3,to:i,bend:n,q:r=1,type:a="bandpass",gain:o=.2,up:l=.005,hold:h=0,down:c=.2,bus:u=this.sfx,shake:f=0,rate:d=20}={}){let{ctx:m}=this,y=this.now+t,p=m.createBufferSource(),x=m.createBiquadFilter(),v=m.createGain(),M=y+l+h+c+.03;if(p.buffer=this.hiss,p.loop=!0,x.type=a,x.Q.value=r,x.frequency.setValueAtTime(e,y),i&&x.frequency.exponentialRampToValueAtTime(i,y+(n??l+h+c)),this.env(v,y,l,h,c,o),p.connect(x),x.connect(v),f){let A=m.createGain(),w=m.createOscillator(),_=m.createGain();A.gain.value=1-f*.5,w.frequency.value=d,_.gain.value=f*.5,w.connect(_),_.connect(A.gain),v.connect(A),A.connect(u),w.start(y),w.stop(M)}else v.connect(u);p.start(y,$i()),p.stop(M)}bell(t,{at:e=0,gain:i=.16,down:n=.9,bus:r=this.sfx}={}){this.tone(t,{at:e,gain:i,down:n,bus:r});for(let[a,o,l]of[[2.76,.32,.4],[5.4,.14,.18]])t*a<14e3&&this.tone(t*a,{at:e,gain:i*o,down:n*l,bus:r})}wood(t,{at:e=0,gain:i=.3,down:n=.32,bus:r=this.sfx}={}){this.tone(t,{at:e,gain:i,down:n,up:.002,bus:r}),this.tone(t*3.93,{at:e,gain:i*.3,down:n*.22,up:.001,bus:r})}steel(t,{at:e=0,gain:i=.2,down:n=.55,bus:r=this.sfx}={}){this.tone(t,{at:e,gain:i,down:n,up:.006,bus:r}),this.tone(t*2.003,{at:e,gain:i*.5,down:n*.7,up:.01,bus:r}),this.tone(t*3.01,{at:e,gain:i*.18,down:n*.35,bus:r}),this.tone(t*1.5,{at:e,gain:i*.05,down:n*.3,bus:r})}pluck(t,{at:e=0,gain:i=.3,down:n=1,bus:r=this.sfx}={}){let{ctx:a}=this,o=this.now+e,l=a.createBufferSource(),h=a.createGain();l.buffer=this.string,l.playbackRate.value=t/this.stringF,h.gain.setValueAtTime(i,o),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(h),h.connect(r),l.start(o),l.stop(o+n+.02)}voice(t,{at:e=0,gain:i=.3,breath:n=.03}={}){let{ctx:r}=this,a=this.now+e,o=t[t.length-1].t,l=r.createOscillator(),h=r.createGain();l.type="sawtooth";let c=(y,p,x=1)=>{y.setValueAtTime(t[0][p]*x,a);for(let v of t.slice(1))y.linearRampToValueAtTime(v[p]*x,a+v.t)};c(l.frequency,"f");let u=r.createOscillator(),f=r.createGain();u.frequency.value=7,f.gain.value=t[0].f*.012,u.connect(f),f.connect(l.frequency);let d=r.createBufferSource(),m=r.createGain();d.buffer=this.hiss,d.loop=!0,m.gain.value=n,d.connect(m),[["a",1,5],["b",.75,9],["c",.32,11]].forEach(([y,p,x])=>{let v=r.createBiquadFilter(),M=r.createGain();v.type="bandpass",v.Q.value=x,c(v.frequency,y),M.gain.value=p,l.connect(v),m.connect(v),v.connect(M),M.connect(h)}),h.gain.setValueAtTime(1e-4,a);for(let y of t)h.gain.linearRampToValueAtTime(ih(1e-4,y.v*i),a+ih(.012,y.t));h.connect(this.sfx);for(let y of[l,u,d])y.start(a),y.stop(a+o+.03)}meow(t="hi",e=0){if(!this.ready("meow",.5))return;let i=Ae(.96,1.06),n=(r,a)=>this.voice(r.map(([o,l,h,c,u,f])=>({t:o,f:l*i,a:h,b:c,c:u,v:f})),{gain:a,at:e});if(t==="hi")n([[0,620,320,1500,2700,.15],[.07,760,420,2500,3300,.8],[.2,880,900,1900,3100,1],[.34,700,720,1200,2700,.6],[.5,520,420,850,2500,0]],.5);else if(t==="happy")n([[0,700,380,2300,3200,.3],[.08,980,620,2500,3400,1],[.17,860,900,2e3,3200,.8],[.24,1120,700,2500,3500,1],[.4,900,480,1500,2900,0]],.46);else if(t==="ask")n([[0,560,340,1700,2800,.2],[.1,640,520,2200,3100,.9],[.26,780,760,1700,3e3,.8],[.4,1050,520,2300,3300,0]],.46);else if(t==="wee")n([[0,720,380,2600,3300,.4],[.12,1080,400,2900,3600,1],[.5,1280,420,2900,3700,.8],[.75,980,420,2300,3300,0]],.36);else for(let r=0;r<7;r++)this.tone(540+r*38,{at:e+r*.036,type:"triangle",gain:.12,up:.006,down:.034,cut:2200})}purr(t=1.5){this.ready("purr",1.2)&&(this.noise({f:190,q:.8,gain:.75,up:.2,hold:t-.5,down:.3,shake:1,rate:25,type:"lowpass"}),this.tone(74,{type:"sawtooth",cut:260,gain:.16,up:.2,hold:t-.5,down:.3,wob:6,rate:25}))}babble(t=1,e=5){if(!this.ready("babble",.25))return;let i=[[700,1250],[420,2100],[480,950],[620,1750]],n=0;for(let r=0;r<eh(e,12);r++){let a=250*t*nh(2,Ae(-.2,.3)+(r===e-1?.18:0)),[o,l]=fu(i),h=Ae(.07,.11);this.voice([{t:0,f:a*.94,a:o,b:l,c:2700,v:.2},{t:.02,f:a,a:o,b:l,c:2700,v:1},{t:h,f:a*Ae(.92,1.1),a:o*.9,b:l,c:2700,v:0}],{at:n,gain:.3}),n+=h+Ae(.01,.04)}}giggle(t=1){if(this.ready("giggle",.4))for(let e=0;e<5;e++){let i=480*t*nh(2,-e*.07+e%2*.04);this.voice([{t:0,f:i*1.1,a:450,b:2200,c:3e3,v:.2},{t:.02,f:i,a:500,b:2200,c:3e3,v:1},{t:.075,f:i*.9,a:450,b:2e3,c:2900,v:0}],{at:e*.1,gain:.24,breath:.12})}}pearl(t){if(this.ready()){let e=[0,2,4,7,9][t%5]+12*eh(2,_p(t/5));this.bell(ci(1046.5,e),{gain:.23,down:.42})}}pop(t=1){this.ready("pop",.03)&&(this.tone(330*t,{to:980*t,bend:.06,gain:.52,down:.09}),this.noise({f:2600,q:.7,gain:.16,down:.03}))}bubble(){if(this.ready("bubble",.06)){let t=Ae(380,760);this.tone(t,{to:t*1.9,bend:.09,gain:.13,down:.1})}}splash(t=1){if(this.ready("splash",.1)){this.noise({f:1700,to:420,q:.5,gain:.4*eh(1.3,t+.2),down:.32+.32*t,type:"lowpass"}),this.noise({f:5200,to:2400,q:.6,gain:.1*t,down:.22+.2*t,at:.02});for(let e=0;e<5;e++){let i=Ae(300,700);this.tone(i,{at:.1+e*.06*Ae(.6,1.6),to:i*1.8,bend:.07,gain:.07,down:.08})}}}whoosh(t=1){this.ready("whoosh",.12)&&this.noise({f:420*t,to:1700*t,bend:.22,q:1.1,gain:.3,up:.09,hold:.06,down:.26})}dash(){if(this.ready()){this.noise({f:500,to:3200,bend:.35,q:.8,gain:.34,up:.05,hold:.12,down:.4});for(let t=0;t<7;t++)this.bell(ci(784,[0,2,4,7,9,12,14][t]),{at:t*.045,gain:.07,down:.3})}}boing(t=1){this.ready("boing",.08)&&this.tone(190*t,{to:470*t,bend:.16,gain:.34,down:.42,wob:46*t,rate:17,type:"triangle"})}wobble(){this.ready("wobble",.25)&&this.tone(300,{to:170,bend:.3,gain:.3,down:.42,wob:60,rate:13})}bonk(){this.ready("bonk",.05)&&(this.tone(300,{to:140,bend:.08,gain:.4,down:.16}),this.tone(620,{gain:.1,down:.05}))}poof(){this.ready("poof",.05)&&this.noise({f:900,to:240,q:.4,gain:.95,down:.3,type:"lowpass"})}knock(t=1){this.ready()&&(this.wood(170+t*46,{gain:.5,down:.16}),this.wood(230+t*60,{gain:.3,down:.12,at:.07}),this.noise({f:700,q:1,gain:.22,down:.06}))}rattle(){if(this.ready("rattle",.3))for(let t=0;t<6;t++)this.tone(Ae(1500,2700),{at:t*.055,type:"triangle",gain:.09,down:.05}),this.wood(240,{at:t*.055,gain:.16,down:.05})}creak(t=1){this.ready("creak",.4)&&this.tone(150,{mid:230,to:185,bend:.32,type:"sawtooth",cut:900,gain:.07*t,up:.05,hold:.15,down:.15,wob:22,rate:29})}snip(){if(this.ready())for(let t of[0,.13])this.tone(2300,{at:t,gain:.1,down:.03,type:"triangle"}),this.noise({at:t,f:4200,q:2,gain:.22,down:.035})}squeak(){this.ready("squeak",.15)&&this.tone(900,{mid:1650,to:1250,bend:.13,gain:.24,down:.15})}duck(){this.ready("duck",.1)&&this.tone(1150,{to:300,bend:.2,gain:.3,down:.22,wob:14,rate:12})}slide(){this.ready()&&this.noise({f:640,to:1500,q:1.8,gain:.4,up:.12,hold:.1,down:.22})}rustle(){if(this.ready("rustle",.25))for(let t=0;t<3;t++)this.noise({at:t*.09,f:Ae(2200,4200),q:.7,gain:.17,up:.03,down:.09})}flutter(){if(this.ready("flutter",.4))for(let t=0;t<7;t++)this.noise({at:t*.03,f:Ae(1800,3200),q:1.6,gain:.13,up:.01,down:.03})}clink(){this.ready("clink",.15)&&(this.bell(2093,{gain:.15,down:.3}),this.bell(2637,{gain:.1,down:.22,at:.03}))}crack(){if(this.ready())for(let t=0;t<4;t++)this.noise({at:t*Ae(.02,.05),f:Ae(2600,5200),q:1,gain:.3,down:.035}),this.tone(Ae(1400,2400),{at:t*.04,gain:.06,down:.05,type:"triangle"})}smash(){if(this.ready()){this.noise({f:5600,to:2600,q:.5,gain:.32,down:.45,type:"highpass"});for(let t=0;t<12;t++)this.bell(Ae(1500,4200),{at:$i()*.3,gain:.045,down:Ae(.15,.5)})}}rub(t){this.ready("rub",.07)&&(this.tone(Ae(900,1250)+t*700,{to:Ae(1250,1700)+t*700,bend:.06,gain:.12,down:.08}),this.noise({f:5200,q:.8,gain:.1,down:.06,up:.02}))}key(){if(this.ready())for(let t=0;t<8;t++)this.bell(ci(1318.5,[0,3,7,10,12,15,19,24][t]),{at:t*.055,gain:.08,down:.5})}unlock(){this.ready()&&(this.wood(520,{gain:.35,down:.07}),this.wood(760,{gain:.35,down:.09,at:.13}),this.bell(1568,{at:.2,gain:.12}))}open(){this.ready()&&(this.creak(1.4),this.chord([0,4,7,12,16],659.25,.06,.12,.12))}magic(){if(this.ready("magic",.1))for(let t=0;t<12;t++)this.bell(ci(1046.5,fu([0,4,7,11,12,16,19,23,24])),{at:t*.05+$i()*.02,gain:.07,down:.5})}chord(t,e,i=.07,n=0,r=.13,a=.8){t.forEach((o,l)=>this.bell(ci(e,o),{at:n+l*i,gain:r,down:a}))}chime(t=1){this.ready("chime",.2)&&this.chord([0,4,7,12],783.99*t)}note(t,e=.8){if(this.ready()){let i=ci(523.25,uu(Zn,t));this.wood(i,{gain:.34*e,down:.5}),this.bell(i*2,{gain:.08*e,down:.9})}}ring(t){if(this.ready()){let e=ci(659.25,uu(Zn,t-1));this.bell(e,{gain:.16,down:.8}),this.bell(e*1.5,{gain:.07,down:.6,at:.05})}}star(){if(this.ready()){this.chord([0,4,7,12,16,19,24],659.25,.065,0,.14,1.1);for(let t=0;t<8;t++)this.bell(Ae(2200,4200),{at:.45+t*.05,gain:.03,down:.4})}}found(){this.ready()&&[[0,0],[4,.1],[7,.2],[12,.32],[9,.46],[12,.58]].forEach(([t,e])=>{this.steel(ci(587.33,t),{at:e,gain:.17,down:.5}),this.bell(ci(1174.66,t),{at:e,gain:.06})})}home(){this.ready()&&[[7,0],[9,.12],[11,.24],[12,.36],[16,.52],[14,.68],[12,.82],[19,1]].forEach(([t,e])=>{this.steel(ci(523.25,t),{at:e,gain:.17,down:.6}),this.wood(ci(523.25,t-12),{at:e,gain:.16})})}gate(){if(this.ready()){for(let t=0;t<16;t++)this.bell(ci(392,[0,4,7,11,12,16,19,23,24,28,31,35,36,40,43,48][t]),{at:t*.075,gain:.09,down:1.1});this.noise({f:300,to:2600,bend:1.1,q:.6,gain:.2,up:.7,down:.6})}}fanfare(){this.ready()&&([[0,0,.1],[0,.15,.1],[0,.3,.1],[4,.45,.3],[2,.8,.12],[4,.95,.12],[7,1.15,.9]].forEach(([t,e,i])=>{for(let[n,r]of[[0,.13],[7,.08],[12,.1],[-12,.12]])this.tone(ci(523.25,t+n),{at:e,type:"sawtooth",cut:2600,gain:r,up:.02,hold:i,down:.16})}),this.chord([0,4,7,12,16,19,24],1046.5,.05,1.15,.1,1.4))}fuse(t){this.ready()&&(this.wood(520+t*130,{gain:.4,down:.12}),this.noise({f:5200,q:2,gain:.12,down:.26}))}boom(){this.ready()&&(this.tone(150,{to:34,bend:.5,gain:.9,down:.75}),this.noise({f:1500,to:120,q:.5,gain:.7,down:.7,type:"lowpass"}),this.noise({f:3200,q:.5,gain:.2,down:.12}))}snore(){this.ready("snore",1.5)&&(this.noise({f:260,to:420,q:2.2,gain:.55,up:.35,hold:.3,down:.2,shake:1,rate:24}),this.tone(74,{to:96,bend:.8,type:"sawtooth",cut:420,gain:.13,up:.3,hold:.3,down:.2,wob:8,rate:24}),this.tone(860,{at:1.15,to:560,bend:.7,gain:.07,up:.12,hold:.2,down:.4,wob:9}))}snort(){this.ready()&&(this.noise({f:330,to:620,q:2,gain:.6,up:.06,hold:.1,down:.14,shake:1,rate:31}),this.tone(420,{at:.34,to:640,bend:.18,gain:.13,down:.2,type:"triangle"}))}yawn(){this.ready()&&(this.voice([{t:0,f:190,a:420,b:900,c:2300,v:.2},{t:.35,f:330,a:800,b:1250,c:2500,v:1},{t:.9,f:240,a:760,b:1150,c:2400,v:.8},{t:1.4,f:130,a:420,b:800,c:2200,v:0}],{gain:.6,breath:.3}),this.noise({f:500,to:1500,q:.6,gain:.35,up:.3,hold:.3,down:.6}))}inhale(){this.ready()&&(this.noise({f:380,to:1500,q:1,gain:.3,up:.55,down:.12}),this.voice([{t:0,f:150,a:600,b:1e3,c:2300,v:.3},{t:.7,f:290,a:800,b:1300,c:2500,v:1},{t:.85,f:300,a:800,b:1300,c:2500,v:0}],{gain:.4,breath:.3}))}spout(){if(this.ready()){this.noise({f:700,to:2400,bend:.4,q:.4,gain:.6,up:.04,hold:.9,down:1.1}),this.tone(110,{to:48,bend:.4,gain:.6,down:.5});for(let t=0;t<14;t++){let e=Ae(300,900);this.tone(e,{at:.2+$i()*1.6,to:e*1.8,bend:.07,gain:.06,down:.08})}}}firework(){if(this.ready("firework",.1)){this.tone(620,{to:1900,bend:.4,gain:.05,up:.05,hold:.3,down:.08}),this.noise({at:.45,f:900,to:160,q:.4,gain:.85,down:.5,type:"lowpass"});for(let t=0;t<10;t++)this.noise({at:.55+$i()*.6,f:Ae(3e3,6500),q:2,gain:.08,down:.03})}}wave(){this.ready()&&(this.noise({f:240,to:1100,bend:1.6,q:.4,gain:.75,up:1.5,hold:.4,down:1.8,type:"lowpass"}),this.noise({at:1.1,f:1500,to:3200,q:.4,gain:.2,up:.7,down:1.4}))}click(){this.ready("click",.04)&&(this.tone(620,{to:880,bend:.04,gain:.36,down:.08}),this.tone(1240,{at:.03,gain:.12,down:.05}))}paint(){this.ready("paint",.05)&&(this.noise({f:1300,to:2400,q:1.4,gain:.26,up:.03,down:.12}),this.bell(Ae(1300,1900),{at:.05,gain:.13,down:.3}))}no(){this.ready("no",.3)&&(this.tone(330,{gain:.24,down:.12,type:"triangle"}),this.tone(262,{at:.13,gain:.24,down:.18,type:"triangle"}))}buy(){this.ready()&&(this.chord([0,5,9,12],1046.5,.05,0,.11,.5),this.pop(1.2))}type(){this.click()}play(t){if(this.want=t,!this.ctx||this.song?.name===t)return;let e=this.band.gain,i=this.now;e.cancelScheduledValues(i),e.setValueAtTime(e.value,i),this.song?(e.linearRampToValueAtTime(0,i+.9),this.next={name:t,at:i+1}):(e.setValueAtTime(1,i),this.begin(t,i+.1))}begin(t,e){let i=A1[t];this.song={name:t,...i,beat:60/i.bpm,bar:0,at:e},this.leadAt=0;let n=0;this.tune=vp.lead.map(([r,a])=>{let o={d:r,l:a,b:n};return n+=a,o}),this.turn=0}update(t=!0){if(!this.ctx||this.ctx.state!=="running")return;let e=this.now;if(this.wet!==t&&(this.wet=t,this.tone_.frequency.setTargetAtTime(t?4600:15e3,e,.12)),this.next&&e>this.next.at){this.begin(this.next.name,e+.1),this.next=null;let n=this.band.gain;n.cancelScheduledValues(e),n.setValueAtTime(0,e),n.linearRampToValueAtTime(1,e+.8)}let i=this.song;if(!(!i||this.next))for(i.at<e-.5&&(i.at=e+.1);i.at<e+.35;)this.on.music&&this.bar(i,i.at-e),i.at+=i.beat*4,i.bar=(i.bar+1)%16,i.bar||this.turn++}bar(t,e){let i=this.band,{beat:n,mode:r,home:a,bar:o}=t,l=vp.chords[o],h=Array.isArray(l)?l:[l,l],c=M=>M*2%2===1?M+t.swing*.5:M,u=M=>e+c(M)*n,f=(M,A=0)=>ci(a,uu(r,M)+12*A),d=.9;if(!(this.turn%3===2&&o<8)){for(let M of this.tune)if(M.b>=o*4&&M.b<o*4+4&&M.d!==null){let A=f(M.d),w=u(M.b-o*4),_=M.l*n;if(t.lead==="steel")this.steel(A,{at:w,gain:.15*d,down:.35+_*.6,bus:i});else if(t.lead==="marimba")this.wood(A,{at:w,gain:.24*d,down:.42,bus:i}),this.bell(A*2,{at:w,gain:.03,down:.4,bus:i});else if(t.lead==="box")this.bell(A,{at:w,gain:.13*d,down:1.3,bus:i});else if(t.lead==="flute")this.tone(A,{at:w,type:"triangle",cut:2600,gain:.15*d,up:.05,hold:_*.55,down:_*.4+.08,wob:A*.006,rate:5,bus:i}),this.noise({at:w,f:A*2,q:6,gain:.035,up:.03,hold:_*.4,down:.1,bus:i});else if(t.lead==="squeeze")for(let[g,S]of[[1,.06],[1.006,.05],[2,.024]])this.tone(A*g,{at:w,type:"sawtooth",cut:2300,gain:S*d,up:.03,hold:_*.6,down:.1,bus:i})}}let y=M=>[M,M+2,M+4];for(let M of[0,1]){let A=h[M],w=A>3?A-7:A,_=M*2;if(t.pad)for(let g of y(w))this.tone(f(g,-1),{at:e+_*n,type:"triangle",cut:900,gain:.034*t.pad,up:.35,hold:n*1.2,down:.9,bus:i});if(t.bass==="bounce"?(this.low(f(w,-3),u(_),.3,i),this.low(f(w+4,-3),u(_+1),.2,i),this.low(f(w,-3),u(_+1.5),.14,i)):t.bass==="walk"?[0,4,2,4].forEach((g,S)=>this.low(f(w+g,-3),u(_+S*.5),S?.17:.28,i)):this.low(f(w,-3),e+_*n,.24,i,n*1.7),t.comp==="skank")for(let g of[.5,1.5])y(w).forEach((S,I)=>this.pluck(f(S,-1),{at:u(_+g)+I*.012,gain:.1,down:.22,bus:i}));if(t.comp==="arp"&&[0,2,4,7].forEach((g,S)=>this.pluck(f(w+g,-1),{at:u(_+S*.5),gain:.12,down:.7,bus:i})),t.comp==="harp"&&[0,2,4,7,9,7,4,2].forEach((g,S)=>this.pluck(f(w+g,-1),{at:e+(_+S*.25)*n,gain:.085,down:1.2,bus:i})),t.comp==="oompah")for(let g of[1])y(w).forEach(S=>{this.tone(f(S,-1),{at:u(_+g),type:"sawtooth",cut:1400,gain:.034,up:.02,hold:.06,down:.12,bus:i}),this.pluck(f(S,-1),{at:u(_+g),gain:.07,down:.25,bus:i})});if(t.comp==="drops")for(let g of[0,.75,1.5])$i()<.7&&this.bell(f(w+fu([0,2,4,7,9]),1),{at:e+(_+g)*n,gain:.03,down:1.6,bus:i})}let p=(M,A=.05,w=7e3)=>this.noise({at:u(M),f:w,q:.8,type:"highpass",gain:A,down:.04,bus:i}),x=(M,A=.3)=>this.tone(120,{at:u(M),to:48,bend:.09,gain:A,down:.16,bus:i}),v=(M,A=.12)=>this.noise({at:u(M),f:1700,q:.8,gain:A,down:.1,bus:i});if(t.drums==="shaker")for(let M=0;M<8;M++)p(M/2,M%2?.05:.026);if(t.drums==="light"){x(0,.22),x(2,.22);for(let M=0;M<8;M++)p(M/2,M%2?.035:.02);v(1,.045),v(3,.045)}if(t.drums==="soft"&&(p(1,.03),p(3,.03),this.wood(740,{at:u(2.5),gain:.05,down:.05,bus:i})),t.drums==="stomp"&&(x(0,.36),x(2,.3),v(1,.1),v(3,.1),p(1.5,.03),p(3.5,.03)),t.drums==="bells")for(let M=0;M<4;M++)this.noise({at:u(M),f:8200,q:5,gain:.1,down:.1,bus:i}),this.noise({at:u(M+.5),f:8200,q:5,gain:.05,down:.07,bus:i});if(t.drums==="dance")for(let M=0;M<4;M++)x(M,.36),p(M+.5,.07),M%2&&v(M,.13)}low(t,e,i,n,r=.3){this.tone(t*(t<60?2:1),{at:e,type:"triangle",cut:700,gain:i,up:.01,hold:r*.3,down:r,bus:n})}};var du={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],KeyA:[-1,0],KeyD:[1,0],KeyW:[0,1],KeyS:[0,-1]},rh=class{constructor(t,e,i){this.stage=e,this.on=i,this.fingers=[],this.keys=new Set,this.aim=null,this.place={x:0,y:0},this.goal=null,this.last={time:-9e9,x:0,y:0,short:!1},t.addEventListener("pointerdown",a=>{if(a.button>0||(a.preventDefault(),i.touch?.(a),a.pointerType==="touch"&&this.fingers.length&&Math.max(a.width,a.height)>130))return;try{t.setPointerCapture(a.pointerId)}catch{}let o={id:a.pointerId,x:a.clientX,y:a.clientY,x0:a.clientX,y0:a.clientY,time:a.timeStamp,far:0};this.fingers=this.fingers.filter(l=>l.id!==o.id),this.fingers.push(o),this.goal=null,this.last.short&&a.timeStamp-this.last.time<340&&Math.hypot(o.x-this.last.x,o.y-this.last.y)<110&&(this.last.short=!1,o.second=!0,i.double?.(o.x,o.y))}),t.addEventListener("pointermove",a=>{let o=this.fingers.find(c=>c.id===a.pointerId);if(!o)return;let l=a.clientX-o.x,h=a.clientY-o.y;o.x=a.clientX,o.y=a.clientY,o.far=Math.max(o.far,Math.hypot(o.x-o.x0,o.y-o.y0)),o===this.finger&&i.drag?.(l,h)});let n=a=>{let o=this.fingers.find(h=>h.id===a.pointerId);if(!o||(this.fingers=this.fingers.filter(h=>h!==o),i.touch?.(a),a.type==="pointercancel"))return;let l=a.timeStamp-o.time<260&&o.far<22;l&&i.tap?.(o.x,o.y),this.last={time:a.timeStamp,x:o.x,y:o.y,short:l&&!o.second}};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),addEventListener("keydown",a=>{a.metaKey||a.ctrlKey||a.altKey||(du[a.code]&&(a.preventDefault(),this.keys.add(a.code)),a.repeat||i.key?.(a.code,a))}),addEventListener("keyup",a=>this.keys.delete(a.code)),addEventListener("blur",()=>this.drop());let r=a=>{a.target.closest?.(".pages")||a.preventDefault()};for(let a of["gesturestart","gesturechange","dblclick","contextmenu","selectstart","dragstart"])document.addEventListener(a,r,{passive:!1});document.addEventListener("touchmove",r,{passive:!1}),t.addEventListener("touchstart",a=>a.preventDefault(),{passive:!1}),document.addEventListener("touchstart",()=>{},{passive:!0})}get finger(){return this.fingers[this.fingers.length-1]}drop(){this.fingers=[],this.keys.clear(),this.aim=this.goal=null}send(t,e){this.goal={x:t,y:e,left:2.6}}update(t,e,i=0){if(!e){this.aim=this.goal=null;return}let n=this.finger;if(n){this.aim=this.stage.toWorld(n.x,n.y,this.place);return}let r=0,a=0;for(let l of this.keys)r+=du[l][0],a+=du[l][1];(r||a)&&(this.goal=null);let o=this.goal;o&&((o.left-=i)<0||Math.hypot(o.x-t.x,o.y-t.y)<.6&&Math.hypot(t.vx,t.vy)<1.2)&&(this.goal=null),this.aim=r||a?Object.assign(this.place,{x:t.x+Math.sign(r)*4,y:t.y+Math.sign(a)*4}):this.goal}};function Zi(s,t,e=!1){let i=null;s.addEventListener("pointerdown",n=>{n.button>0||(n.stopPropagation(),i=n.pointerId,e&&t(n))}),s.addEventListener("pointerup",n=>{if(n.pointerId!==i||(i=null,e))return;let r=s.getBoundingClientRect(),a=18;n.clientX>r.left-a&&n.clientX<r.right+a&&n.clientY>r.top-a&&n.clientY<r.bottom+a&&t(n)}),s.addEventListener("pointercancel",()=>{i=null}),s.addEventListener("click",n=>{n.detail===0&&t(n)})}var pe=(s,t=48)=>`<svg viewBox="0 0 ${t} ${t}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`,E1="M24 5.5l5.6 11.6 12.7 1.7-9.3 8.8 2.3 12.6L24 34l-11.3 6.2L15 27.6l-9.3-8.8 12.7-1.7z",C1="M24 41C10 31.500 5 24.500 5 17A10 10 0 0 1 24 12.500 10 10 0 0 1 43 17C43 24.500 38 31.500 24 41z",Ee={pearl:pe('<circle cx="24" cy="24" r="18" fill="#ffe3f1" stroke="#f3a6cd" stroke-width="3.500"/><path d="M12.500 27a12 12 0 0 0 11.500 9.500" stroke="#f8c4de" stroke-width="4"/><ellipse cx="18" cy="17" rx="6.500" ry="4.600" fill="#fff" transform="rotate(-32 18 17)"/>'),star:pe(`<path d="${E1}" fill="#ffd12f" stroke="#f39a1e" stroke-width="4"/><path d="M17 20.500l5-1 2-4.500" stroke="#fff3b8" stroke-width="3"/>`),heart:pe(`<path d="${C1}" fill="#ff5f98" stroke="#d93a7c" stroke-width="3"/><path d="M12.500 17a5 5 0 0 1 5-4.500" stroke="#ffc4dc" stroke-width="3.500"/>`),bow:pe('<path d="M21 24C13 13 6 11 4.500 14.500 3 18 3 30 4.500 33.500 6 37 13 35 21 24zM27 24c8-11 15-13 16.500-9.500S45 30 43.500 33.500 35 35 27 24z" fill="#ff7fb2" stroke="#d93a7c" stroke-width="3"/><path d="M10 20l4 3M38 20l-4 3" stroke="#ffd0e4" stroke-width="3"/><rect x="18.500" y="17.500" width="11" height="13" rx="5" fill="#ff5f98" stroke="#d93a7c" stroke-width="3"/>'),map:pe('<path d="M5 12l12-5 14 5 12-5v29l-12 5-14-5-12 5z" fill="#fff3cf" stroke="#c98a3a" stroke-width="3"/><path d="M17 7v29M31 12v29" stroke="#e4b872" stroke-width="2.500"/><path d="M9.500 30c4-6 7 1 11-4" stroke="#5fb4ff" stroke-width="3" stroke-dasharray="1 5"/><path d="M32 29c-5-6-6-8-6-10.500a6 6 0 0 1 12 0c0 2.500-1 4.500-6 10.500z" fill="#ff5f7e" stroke="#c2325c" stroke-width="2.500"/><circle cx="32" cy="18.500" r="1.800" fill="#fff"/>'),pause:pe('<rect x="11" y="8" width="9.500" height="32" rx="4" fill="#2f7fc4"/><rect x="27.500" y="8" width="9.500" height="32" rx="4" fill="#2f7fc4"/>'),close:pe('<path d="M12 12l24 24M36 12L12 36" stroke="currentColor" stroke-width="7.500"/>'),lock:pe('<path d="M15 22v-6a9 9 0 0 1 18 0v6" stroke="currentColor" stroke-width="5"/><rect x="9" y="21" width="30" height="22" rx="6" fill="currentColor"/><circle cx="24" cy="31" r="3.500" fill="#48638c"/>'),music:pe('<path d="M17 36V11l22-5v25" stroke="#8a5cf0" stroke-width="5"/><ellipse cx="11.500" cy="36.500" rx="6.500" ry="5.500" fill="#8a5cf0"/><ellipse cx="33.500" cy="31.500" rx="6.500" ry="5.500" fill="#8a5cf0"/>'),sounds:pe('<path d="M6 18h8l11-9v30l-11-9H6z" fill="#2fb3d8" stroke="#2fb3d8" stroke-width="3"/><path d="M31.500 17.500a9 9 0 0 1 0 13M37 11.500a17 17 0 0 1 0 25" stroke="#2fb3d8" stroke-width="4.500"/>'),read:pe('<path d="M24 13C19 8.500 11 8 5 9.500v27c6-1.500 14-1 19 3.500 5-4.500 13-5 19-3.500v-27C37 8 29 8.500 24 13z" fill="#fff" stroke="#ff8f45" stroke-width="3.500"/><path d="M24 13v26M11 17c3-.4 6 0 8 1M11 24c3-.4 6 0 8 1M37 17c-3-.4-6 0-8 1M37 24c-3-.4-6 0-8 1" stroke="#ff8f45" stroke-width="2.600"/>'),left:pe('<path d="M31 43H20c-3 0-5-1.500-7-4L5 28a3.800 3.800 0 0 1 6-4.500l5 5V9a4 4 0 0 1 8 0v12l1-.2a4 4 0 0 1 5 3 4 4 0 0 1 5 3.200 3.800 3.800 0 0 1 4 4v3c0 6-3 9-8 9z" fill="#ffe0c2" stroke="#d98a4a" stroke-width="3"/><path d="M43 10H32M36 5l-5 5 5 5" stroke="#d98a4a" stroke-width="3.500"/>'),play:pe('<path d="M14 8.500l25 15.500-25 15.500z" fill="#fff" stroke="#fff" stroke-width="5"/>'),camera:pe('<path d="M7 15h8l3-5h12l3 5h8a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V18a3 3 0 0 1 3-3z" fill="#6f7ff0" stroke="#4a55c8" stroke-width="3"/><circle cx="24" cy="26" r="8" fill="#fff" stroke="#4a55c8" stroke-width="3"/><circle cx="24" cy="26" r="3.500" fill="#6fd8ff"/>'),dice:pe('<rect x="7" y="7" width="34" height="34" rx="9" fill="#fff" stroke="#a06bf5" stroke-width="3.500"/><g fill="#a06bf5"><circle cx="16" cy="16" r="3.300"/><circle cx="32" cy="16" r="3.300"/><circle cx="24" cy="24" r="3.300"/><circle cx="16" cy="32" r="3.300"/><circle cx="32" cy="32" r="3.300"/></g>'),brush:pe('<path d="M41 6L22 26l-4-4L38 5a2.500 2.500 0 0 1 3 1z" fill="#ffc46b" stroke="#d98a2a" stroke-width="3"/><path d="M18 24c5 1 6 6 4 10-3 6-11 8-17 6 4-1 3-5 4-9 1-5 5-8 9-7z" fill="#ff5f98" stroke="#d93a7c" stroke-width="3"/>'),hat:pe('<path d="M24 6l12 31H12z" fill="#7fd8ff" stroke="#2f8fd0" stroke-width="3"/><path d="M19 19l8 4M16 27l14 7" stroke="#fff" stroke-width="3.500"/><circle cx="24" cy="6.500" r="4" fill="#ffd12f" stroke="#f39a1e" stroke-width="2.500"/><path d="M9 38h30" stroke="#ff5f98" stroke-width="6"/>'),glasses:pe('<circle cx="13" cy="26" r="9" fill="#ffc4dc" stroke="#d93a7c" stroke-width="4"/><circle cx="35" cy="26" r="9" fill="#ffc4dc" stroke="#d93a7c" stroke-width="4"/><path d="M21.500 23a4 4 0 0 1 5 0M9 24a4.500 4.500 0 0 1 3-3" stroke="#d93a7c" stroke-width="3.500"/>'),wings:pe('<path d="M23 24C17 8 6 5 4 9s2 15 17 17C12 27 8 35 11 38s10-3 12-14z" fill="#d9c4ff" stroke="#8a5cf0" stroke-width="3"/><path d="M25 24C31 8 42 5 44 9s-2 15-17 17c9 1 13 9 10 12s-10-3-12-14z" fill="#d9c4ff" stroke="#8a5cf0" stroke-width="3"/>'),trail:pe('<circle cx="35" cy="15" r="8.500" fill="#d6f4ff" stroke="#38a8dc" stroke-width="3"/><circle cx="19" cy="25" r="6" fill="#d6f4ff" stroke="#38a8dc" stroke-width="3"/><circle cx="8.500" cy="37" r="4" fill="#d6f4ff" stroke="#38a8dc" stroke-width="3"/><path d="M31 13a5 5 0 0 1 3-2.500" stroke="#fff" stroke-width="3"/>'),none:pe('<circle cx="24" cy="24" r="17" stroke="currentColor" stroke-width="5"/><path d="M12.500 35.500l23-23" stroke="currentColor" stroke-width="5"/>'),orb:pe('<circle cx="24" cy="24" r="13" stroke="currentColor" stroke-width="10"/>'),hand:pe('<path d="M22 8a6 6 0 0 1 12 0v19l2-.3a5.500 5.500 0 0 1 6.500 4 5.500 5.500 0 0 1 6.500 4.300A5 5 0 0 1 55 40v7c0 8-5 13.500-13 13.500H31c-5 0-8-2-11-6L9.500 40a5.200 5.200 0 0 1 8-6.500L22 38z" fill="#fff" stroke="#274067" stroke-width="3.500"/><path d="M35 34v6M43 36v5" stroke="#b9cbe0" stroke-width="3"/>',64),down:pe('<path d="M24 42L7 20h10V6h14v14h10z" fill="#ffd447" stroke="#fff" stroke-width="4"/>'),gift:pe('<rect x="7" y="20" width="34" height="22" rx="3" fill="#ff7fb2" stroke="#d93a7c" stroke-width="3"/><rect x="5" y="13" width="38" height="9" rx="3" fill="#ff9fc8" stroke="#d93a7c" stroke-width="3"/><path d="M24 13v29M24 13c-3-8-11-9-11-4s7 4 11 4zM24 13c3-8 11-9 11-4s-7 4-11 4z" stroke="#ffd12f" stroke-width="4"/>')};var ys=[{id:"santa",slot:"hat",name:"Santa hat",pearls:10},{id:"flowers",slot:"hat",name:"Flower crown",gift:"turtle"},{id:"partyhat",slot:"hat",name:"Party hat",pearls:20},{id:"strawberry",slot:"hat",name:"Strawberry",pearls:25},{id:"pirate",slot:"hat",name:"Pirate hat",gift:"octopus"},{id:"bobble",slot:"hat",name:"Bobble hat",pearls:20},{id:"antennae",slot:"hat",name:"Star boppers",pearls:30},{id:"unihorn",slot:"hat",name:"Unicorn horn",gift:"narwhal"},{id:"crown",slot:"hat",name:"Royal crown",gift:"castle"},{id:"roundglasses",slot:"face",name:"Round glasses",pearls:20},{id:"heartglasses",slot:"face",name:"Heart glasses",gift:"seahorse"},{id:"starglasses",slot:"face",name:"Star glasses",stars:6},{id:"scarf",slot:"back",name:"Cozy scarf",pearls:15},{id:"wings",slot:"back",name:"Fairy wings",gift:"axolotl"},{id:"cape",slot:"back",name:"Super cape",stars:10},{id:"hearts",slot:"trail",name:"Hearts",pearls:20,cell:3,tint:"#ff5f98"},{id:"stars",slot:"trail",name:"Stars",stars:3,cell:2,tint:"#ffc830"},{id:"blossoms",slot:"trail",name:"Flowers",pearls:30,cell:8,tint:"#ff9fd0"},{id:"notes",slot:"trail",name:"Music",pearls:30,cell:5,tint:"#8a6bff"},{id:"flakes",slot:"trail",name:"Snow",pearls:30,cell:6,tint:"#6fc4ff"},{id:"rainbow",slot:"trail",name:"Rainbow",gift:"castle"}],cr=s=>ys.find(t=>t.id===s),Mp={turtle:["flowers"],seahorse:["heartglasses"],octopus:["pirate"],axolotl:["wings"],narwhal:["unihorn"],castle:["crown","rainbow"]},ah=["#13d5ce","#228ed5","#3f5bd8","#a06bf5","#d99bff","#ff84c1","#ff4f7b","#ff8f45","#ffd545","#9be15a","#2fb36d","#fff5e8","#ffffff","#c08a5c","#8c95ab","#2b3050"],pu=[{color:"#ffcf4a*3",stars:12,name:"Gold"},{color:"#ffffff*2",stars:18,name:"Rainbow"}],mu=[["#ff84c1","#fff5e8","#ff4f7b","#ffd545","#ff4f7b","#ffd545","#a06bf5","#ffd545","#a06bf5"],["#d99bff","#ffffff","#ff84c1","#a06bf5","#ff84c1","#13d5ce","#a06bf5","#13d5ce","#a06bf5"],["#ff8f45","#fff5e8","#ff4f7b","#ffd545","#ff84c1","#ff4f7b","#ff4f7b","#ffd545","#2fb36d"],["#ffd545","#ffffff","#ff8f45","#ff4f7b","#ff84c1","#ff4f7b","#ff8f45","#ff4f7b","#228ed5"],["#9be15a","#fff5e8","#2fb36d","#ffd545","#ff84c1","#ff84c1","#2fb36d","#ffd545","#2fb36d"],["#3f5bd8","#fff5e8","#a06bf5","#ffd545","#ff84c1","#ffd545","#ffd545","#d99bff","#228ed5"],["#ffffff","#ffffff","#d99bff","#ff84c1","#ff84c1","#ff84c1","#a06bf5","#ff84c1","#a06bf5"],["#a06bf5","#fff5e8","#3f5bd8","#ff84c1","#ff84c1","#ff84c1","#ff84c1","#d99bff","#a06bf5"],["#c08a5c","#fff5e8","#ff84c1","#fff5e8","#ff84c1","#ff4f7b","#ff4f7b","#ffd545","#2fb36d"],["#8c95ab","#ffffff","#228ed5","#d99bff","#ff84c1","#ff4f7b","#3f5bd8","#13d5ce","#228ed5"],["#2b3050","#fff5e8","#3f5bd8","#ffd545","#d99bff","#ffd545","#ffd545","#a06bf5","#ffd545"],["#ff4f7b","#ffffff","#ff8f45","#ffffff","#ff84c1","#ffffff","#ffd545","#ffffff","#228ed5"],["#13d5ce","#fff5e8","#d99bff","#ff84c1","#ff84c1","#ff84c1","#a06bf5","#ff84c1","#a06bf5"],["#fff5e8","#ffffff","#ffd545","#ff8f45","#ff84c1","#228ed5","#228ed5","#ff8f45","#228ed5"]].map(([s,t,e,i,n,r,a,o,l])=>({fur:s,face:t,tail:e,heart:i,inner:n,bow:r,belt:a,fins:o,eyes:l})),bp={fur:"Fur",face:"Face",eyes:"Eyes",tail:"Tail",heart:"Heart",fins:"Fins",bow:"Bow",belt:"Belt",inner:"Ears"};var He=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstChild},vs=(s,t,e,i="round")=>`<button id="${s}" class="${i}" aria-label="${e}">${Ee[t]}</button>`,Sp=s=>s.pearls?`${Ee.pearl}${s.pearls}`:`${Ee.star}${s.stars}`,R1=s=>s.split("*")[0],wp=s=>s.includes("*2")?"conic-gradient(#ff5f7e, #ffb03a, #ffe84a, #62dd7f, #4fc0ff, #a77bff, #ff5f7e)":s.includes("*3")?"radial-gradient(circle at 35% 30%, #fff3b8, #ffcf3a 45%, #e39a1a)":R1(s),I1=[["colors","brush","Colors"],["hat","hat","Hats"],["face","glasses","Glasses"],["back","wings","Wings"],["trail","trail","Trails"]],P1={turtle:"turtles",seahorse:"seahorses",octopus:"octopuses",axolotl:"axolotls",narwhal:"narwhals",castle:"rainbow"},oh=class{constructor(t){this.game=t,this.pops=[],this.faces={},this.things={},this.views={},this.lines=[],this.tab="colors",this.part="fur",this.trying=null;let e=this.root=document.querySelector("#ui");e.innerHTML=`
      <div id="hud" class="away">
        <div id="counts"><div class="pill" id="pearls">${Ee.pearl}<span>0</span></div><div class="pill" id="stars">${Ee.star}<span>0</span></div></div>
        <div id="kids"></div>
        <div id="corner">${vs("b-dress","bow","Dress up")}${vs("b-map","map","Map")}${vs("b-pause","pause","Pause")}</div>
        <div id="here">${Ee.down}</div><div id="arrow"><i></i><div class="bubble"></div></div>
        <button id="zoom" aria-label="Zoom"><span class="ring"></span><span class="core">${Ee.heart}</span></button>
      </div>
      <div id="floats"></div>
      <div id="found" aria-live="polite"></div>
      <div id="banner"><b></b><span></span></div>
      <button id="talk" class="off" aria-live="polite"><span class="face"></span><span><span class="name"></span><span class="words"></span></span></button>
      <div id="hint">${Ee.hand}</div><div id="hint-text"></div>
      <button id="skip" class="big calm" hidden>Skip</button>
      <div id="title" hidden><h1 class="logo"><b>${[..."Merkitty"].map(l=>`<i>${l}</i>`).join("")}</b><span>Bubble Rescue</span></h1><button id="play" class="big">Play!</button></div>
      <section class="sheet" id="pause"><div class="box"><h2>Nap time</h2><button class="big" id="go-on">Keep playing</button>
        <div class="row">${[["music","music","Music"],["sounds","sounds","Sounds"],["read","read","Read to me"],["left","left","Left hand"]].map(([l,h,c])=>`<div class="switch" data-k="${l}">${vs("s-"+l,h,c)}<span>${c}</span></div>`).join("")}</div>
        <button id="over"><i></i><b>Start all over (hold)</b></button></div></section>
      <section class="sheet" id="map"><div class="box">${vs("map-close","close","Close","round close")}<h2>Where to?</h2><div id="route"></div></div></section>
      <section class="sheet" id="gift"><div class="box"><div class="shine"></div><h2></h2><p></p><button class="big" id="gift-ok">Put it on!</button></div></section>
      <button id="b-photo" class="round" aria-label="Take a photo">${Ee.camera}</button>
      <aside id="dress">${vs("dress-close","close","Done","round close")}<div class="sheet2"><div class="tabs">${I1.map(([l,h,c])=>`<button class="tab" data-tab="${l}">${Ee[h]}${c}</button>`).join("")}</div><div class="pages"></div><div class="foot"></div></div></aside>
      <section class="sheet" id="snap"><div class="box">${vs("snap-close","close","Close","round close")}<div class="polaroid"><img alt="Your photo of Merkitty"><b>Merkitty</b></div><button class="big" id="snap-keep">Keep it!</button></div></section>
      <div id="flash"></div><div id="wipe"></div>`;let i=this.$=l=>e.querySelector(l);this.hud=i("#hud"),this.floats=i("#floats"),this.talkBox=i("#talk"),this.arrowBox=i("#arrow"),this.hereBox=i("#here"),this.zoomBox=i("#zoom"),this.hintHand=i("#hint"),this.hintText=i("#hint-text"),this.panel=i("#dress");let n=(l,h,c)=>Zi(i(l),u=>{t.touch(),h(u)},c);n("#play",()=>t.play()),n("#zoom",()=>t.zoom(),!0),n("#b-dress",()=>t.dress()),n("#b-map",()=>t.map()),n("#b-pause",()=>t.pause()),n("#go-on",()=>t.resume()),n("#talk",()=>this.next()),n("#skip",()=>t.skip()),n("#map-close",()=>t.resume()),n("#gift-ok",()=>this.giftDone?.()),n("#dress-close",()=>t.undress()),n("#b-photo",()=>t.photo()),n("#snap-close",()=>this.sheet("snap",!1)),n("#snap-keep",()=>this.keepPhoto());for(let l of["music","sounds","read","left"])n("#s-"+l,()=>{t.toggle(l),this.switches()});e.querySelectorAll(".tab").forEach(l=>Zi(l,()=>{t.touch(),t.sound.click(),this.openTab(l.dataset.tab)}));let r=i("#over"),a=0,o=()=>{clearTimeout(a),r.classList.remove("press")};r.addEventListener("pointerdown",()=>{r.classList.add("press"),a=setTimeout(()=>{o(),t.startOver()},2400)});for(let l of["pointerup","pointercancel","pointerleave"])r.addEventListener(l,o)}setPictures(t,e){for(let i in t)this.faces[i]=t[i].toDataURL();this.things={...this.things,...e}}face(t,e=""){return`<span class="face ${e}" data-id="${t}"><img src="${this.faces[t]||""}" alt=""></span>`}thing(t){let e=document.createElement("canvas"),i=this.things[t];return e.width=e.height=i?.width||10,i&&e.getContext("2d").drawImage(i,0,0),e}show(t){this.hud.classList.toggle("away",!t),t||(this.arrow(null),this.hint(null))}count(t){let{save:e}=this.game;for(let[i,n]of[["pearls",e.pearls],["stars",e.stars.length]]){let r=this.$("#"+i),a=r.lastChild;a.textContent!==`${n}`&&(a.textContent=n,t&&(r.classList.remove("hop"),r.offsetWidth,r.classList.add("hop")))}}family(t,e){let i=this.$("#kids"),{save:n}=this.game;if(this.kind=t,i.hidden=!t,!!t){if(t==="castle"){i.innerHTML=pa.map((r,a)=>`<span class="orb" style="color:${n.orbs.includes(a)?r:"rgb(255 255 255 / .5)"}">${Ee.orb}</span>`).join("");return}i.innerHTML=Ie[t].kids.map(r=>this.face(r.id,`${["lost","follow","home"][n.kids[r.id]||0]} ${e===r.id?"new":""}`)).join("")}}found(t){let e=this.$("#found"),i=lr(t);this.$("#banner").classList.remove("on"),e.innerHTML=`${this.face(t)}<b>You found ${i.name}!</b>`,e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}banner(t,e=""){let i=this.$("#banner");i.firstChild.textContent=t,i.lastChild.textContent=e,i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}pop(t,e,i,n=""){this.pops.length>7&&this.pops.shift().el.remove();let r=He(`<div class="pop ${n}"><b></b></div>`);r.firstChild.textContent=t,this.floats.append(r);let a={el:r,x:e,y:i,left:1.25,wide:Math.min(150,t.length*9)};this.pops.push(a),this.placePop(a)}placePop(t){let{stage:e}=this.game,i=e.toScreen(t.x,t.y);t.el.style.transform=`translate(${Ct(i.x,20+t.wide,e.width-20-t.wide)}px, ${Ct(i.y,76,e.height-20)}px)`}talk(t,e,i,n){this.lines.push({who:t,name:e,words:i,then:n}),this.lines.length===1&&this.say()}say(){let t=this.lines[0],e=this.talkBox;if(!t){e.classList.add("off");return}e.querySelector(".face").innerHTML=`<img src="${this.faces[t.who]||""}" alt="">`,e.querySelector(".name").textContent=t.name,e.querySelector(".words").textContent=t.words;let{stage:i,kitty:n}=this.game;e.classList.toggle("high",i.toScreen(n.x,n.y).y>i.height*.6),e.classList.remove("off"),this.left=1.6+.06*t.words.length,this.game.speak(t.who,t.words)}next(){let t=this.lines.shift();t&&(t.then?.(),this.say())}hush(){this.lines.length=0,this.talkBox.classList.add("off"),this.game.quiet()}hint(t,e,i){this.hintText.classList.toggle("on-hint",!!t),t&&(this.hintText.textContent=t),this.hintHand.classList.toggle("on-hint",!!t&&e!==void 0),e!==void 0&&(this.hintHand.style.transform=`translate(${e}px, ${i}px)`)}arrow(t){let{stage:e}=this.game,i=this.arrowBox,n=this.hereBox;if(!t){i.style.opacity=n.style.opacity=0;return}let r=e.toScreen(t.x,t.y),a=e.width,o=e.height,l=62,h=118,c=r.x>34&&r.x<a-34&&r.y>70&&r.y<o-30;if(n.style.opacity=c&&t.near?1:0,i.style.opacity=c?0:1,c){n.style.transform=`translate(${r.x}px, ${r.y-(t.up||0)}px)`;return}let u=Ct(r.x,l,a-l),f=Ct(r.y,h,o-l);u>a-190!==this.game.save.left&&Math.abs(u-(this.game.save.left?0:a))<190&&(f=Math.min(f,o-210)),i.style.transform=`translate(${u}px, ${f}px)`,i.firstChild.style.transform=`rotate(${Math.atan2(r.y-f,r.x-u)}rad)`;let d=t.face||t.color;this.arrowFace!==d&&(this.arrowFace=d,i.lastChild.innerHTML=t.icon?Ee[t.icon]:`<img src="${this.faces[t.face]||""}" alt="">`,i.lastChild.style.color=t.color||"")}update(t){for(let i=this.pops.length-1;i>=0;i--){let n=this.pops[i];n.left-=t,n.left<0?(n.el.remove(),this.pops.splice(i,1)):this.placePop(n)}this.lines.length&&this.game.mode!=="pause"&&(this.left-=t)<0&&this.next();let e=Math.round(this.game.power*60)/60;e!==this.power&&(this.power=e,this.zoomBox.style.setProperty("--v",e),this.zoomBox.classList.toggle("low",e<.34),this.zoomBox.classList.toggle("ready",e>=.34))}sheet(t,e){this.$("#"+t).classList.toggle("on",e)}switches(){let{save:t}=this.game;for(let e of this.root.querySelectorAll(".switch"))e.classList.toggle("off",!t[e.dataset.k]);this.root.classList.toggle("left",t.left)}openPause(){this.switches(),this.sheet("pause",!0)}openMap(){let{save:t,stage:e}=this.game,i=e.aspect<1,n=i?[[20,11],[68,14],[80,38],[34,41],[20,66],[62,68],[70,91]]:[[9,70],[24,26],[40,70],[54,24],[67,70],[80,26],[92,70]],r=this.$("#route");r.innerHTML="";let a=n.map(([l,h])=>[l*10,h*(i?11.9:4.76)]),o=a.reduce((l,[h,c],u)=>u?`${l} S${(h+a[u-1][0])/2+(u%2?30:-30)} ${c} ${h} ${c}`:`M${h} ${c}`,"");r.append(He(`<svg viewBox="0 0 1000 ${i?1190:476}" fill="none"><path d="${o}" stroke="#8fd0f5" stroke-width="12" stroke-linecap="round" stroke-dasharray="1 26"/></svg>`)),Ne.forEach((l,h)=>{let c=h===0||t.gates.includes(l.x0),u=this.game.area===l,f=t.stars.filter(m=>m.startsWith(l.id+"-")).length,d=He(`<button class="spot ${c?"":"shut"} ${u?"here":""}" style="left:${n[h][0]}%;top:${n[h][1]}%"><span class="pic">${c?"":Ee.lock}</span><span class="label">${c?l.name:"???"}</span><span class="got">${c?[0,1,2].map(m=>`<span class="${m<f?"":"no"}">${Ee.star}</span>`).join(""):""}</span></button>`);this.views[l.id]&&d.querySelector(".pic").prepend(this.copy(this.views[l.id])),Zi(d,()=>{this.game.touch(),c?this.game.travel(l):this.game.sound.no()}),r.append(d)}),this.sheet("map",!0)}copy(t){let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e}openGift(t,e,i){let n=cr(t),r=this.$("#gift");r.querySelector(".shine").replaceChildren(this.thing(t)),r.querySelector("h2").textContent=n.name+"!",r.querySelector("p").textContent=e,this.sheet("gift",!0),this.giftDone=()=>{this.giftDone=null,this.sheet("gift",!1),i()}}wipe(t){let e=this.$("#wipe");this.wiping=!0,e.classList.add("on"),setTimeout(()=>{this.wiping=!1,t(),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.remove("on")))},360)}openDress(){this.trying=null,this.panel.classList.add("on"),this.$("#b-photo").classList.add("on"),this.openTab(this.tab)}closeDress(){this.trying=null,this.panel.classList.remove("on"),this.$("#b-photo").classList.remove("on")}openTab(t){this.trying&&(this.trying=null,this.game.dressed()),this.tab=t,this.root.querySelectorAll(".tab").forEach(e=>e.classList.toggle("on",e.dataset.tab===t)),this.page(),this.$(".pages").scrollTop=0}page(){let{game:t}=this,{save:e}=t,i=this.$(".pages"),n=this.$(".foot"),r=i.scrollTop;if(i.innerHTML=n.innerHTML="",this.tab==="colors"){let a=He('<div class="parts"></div>'),o=He('<div class="swatches"></div>'),l=this.trying?.color??e.colors[this.part]??Yn[this.part];for(let h of Nl){let c=He(`<button class="chip ${h===this.part?"on":""}"><i style="background:${wp(this.trying&&h===this.part?this.trying.color:e.colors[h]||Yn[h])}"></i>${bp[h]}</button>`);Zi(c,()=>{t.touch(),t.sound.click(),this.pickPart(h)}),a.append(c)}for(let h of[...ah,...pu.map(c=>c.color)]){let c=pu.find(d=>d.color===h),u=c&&e.stars.length<c.stars,f=He(`<button class="swatch ${l===h?"on":""}" aria-label="${c?.name||h}" style="background:${wp(h)}">${u?`<small>${Ee.star}${c.stars}</small>`:""}</button>`);Zi(f,()=>{t.touch(),this.trying=u?{color:h,need:c.stars,name:c.name}:null,u||(e.colors[this.part]=h,t.keep()),t.sound.paint(),t.dressed(),this.page()}),o.append(f)}if(i.append(a,o),this.trying)n.append(He(`<div class="need">${Ee.star}<span>Find ${this.trying.need} stars for ${this.trying.name.toLowerCase()} paint!</span></div>`));else{let h=He('<button class="big">Surprise me!</button>'),c=He('<button class="big calm">Original</button>');Zi(h,()=>{t.touch(),t.surprise(),this.page()}),Zi(c,()=>{t.touch(),e.colors={},t.keep(),t.sound.paint(),t.dressed(),this.page()}),n.append(h,c)}}else{let a=He('<div class="cards"></div>'),o=this.tab,l=this.trying?.id??e.worn[o]??null,h=He(`<button class="card ${l?"":"on"}"></button>`);o==="trail"?h.append(this.thing("bubbles")):h.append(He(`<span class="none">${Ee.none}</span>`)),h.append(o==="trail"?"Bubbles":"Nothing"),Zi(h,()=>{t.touch(),this.trying=null,delete e.worn[o],t.keep(),t.sound.pop(.8),t.dressed(),this.page()}),a.append(h);for(let u of ys.filter(f=>f.slot===o)){let f=e.own.includes(u.id),d=He(`<button class="card ${l===u.id?"on":""} ${f?"":"shut"}"></button>`);d.append(this.thing(u.id),u.name),f||d.append(He(`<span class="price ${this.can(u)?"can":""}">${u.gift?Ee.gift:Sp(u)}</span>`)),Zi(d,()=>{t.touch(),f?(this.trying=null,e.worn[o]=u.id,t.keep()):this.trying=u,t.sound.pop(1.2),t.dressed(!0),this.page()}),a.append(d)}i.append(a);let c=this.trying;if(!c)n.append(He('<div class="need"><span>Tap something to try it on!</span></div>'));else if(this.can(c)){let u=He(`<button class="big">Get it! <span class="price">${Sp(c)}</span></button>`);Zi(u,()=>{t.touch(),t.buy(c),this.trying=null,this.page()}),n.append(u)}else n.append(He(`<div class="need">${c.gift?Ee.gift:c.pearls?Ee.pearl:Ee.star}<span>${c.gift==="castle"?"Bring back the rainbow to get it!":c.gift?`A present from the ${P1[c.gift]}!`:c.pearls?`${c.pearls-e.pearls} more pearls!`:`${c.stars-e.stars.length} more stars!`}</span></div>`))}i.scrollTop=r}can(t){let{save:e}=this.game;return t.gift?!1:t.pearls?e.pearls>=t.pearls:e.stars.length>=t.stars}pickPart(t){this.trying&&(this.trying=null,this.game.dressed()),this.part=t,this.tab!=="colors"?this.openTab("colors"):this.page(),this.game.glint(t)}openPhoto(t){this.shot=t,this.$("#snap img").src=t.toDataURL("image/jpeg",.92);let e=this.$("#flash");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),this.$("#snap-keep").hidden=!1,this.$("#snap-keep").textContent="Keep it!",setTimeout(()=>{this.game.back&&this.sheet("snap",!0)},420)}keepPhoto(){let t=()=>{this.$("#snap-keep").textContent="Saved!",this.game.sound.chime()};this.shot.toBlob(async e=>{let i=new File([e],"Merkitty.png",{type:"image/png"});try{if(navigator.canShare?.({files:[i]})&&matchMedia("(pointer: coarse)").matches){await navigator.share({files:[i]}),t();return}}catch(r){if(r.name==="AbortError")return}let n=document.createElement("a");n.href=URL.createObjectURL(e),n.download="Merkitty.png",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),9e3),t()})}};var xa=class{constructor(t){this.stage=t,this.scene=new rs,this.camera=new qe(20,1,.1,120)}shoot(t,e=190){let{stage:i,scene:n,camera:r}=this,a=i.renderer,o=a.getPixelRatio(),l=a.domElement.width,h=a.domElement.height,c=Math.min(e,l,h),u=Math.floor(l/c),f=u*Math.floor(h/c),d=[],m=Bt.uFog.value,y=Bt.uRipple.value,p=Bt.uLampTint.value.map(v=>v.clone()),x=Bt.uCut.value;i.mood(0),Bt.uFog.value=0,Bt.uRipple.value=0,Bt.uLampTint.value.forEach(v=>v.set(0,0,0)),a.autoClear=!1;for(let v=0;v<t.length;v+=f){let M=t.slice(v,v+f),A=Math.ceil(M.length/u)*c,w=Math.min(u,M.length)*c,_=[];for(let C of["#000000","#ffffff"]){a.setScissorTest(!1),a.setViewport(0,0,l/o,h/o),a.setClearColor(C,1),a.clear(),M.forEach((P,z)=>{let W=z%u*c,Z=h-(Math.floor(z/u)+1)*c,V=P.size/2/Math.tan(Math.PI/18);a.setViewport(W/o,Z/o,c/o,c/o),a.setScissor(W/o,Z/o,c/o,c/o),a.setScissorTest(!0),n.add(P.object),r.position.set(P.center.x,P.center.y,P.center.z+V),r.updateMatrixWorld(),a.render(n,r),n.remove(P.object)});let L=document.createElement("canvas");L.width=w,L.height=A;let F=L.getContext("2d",{willReadFrequently:!0});F.drawImage(a.domElement,0,0,w,A,0,0,w,A),_.push(F.getImageData(0,0,w,A))}let[g,S]=_.map(C=>C.data),I=document.createElement("canvas");I.width=w,I.height=A;for(let C=0;C<g.length;C+=4){let L=Math.min(255,Math.max(0,255-Math.max(S[C]-g[C],S[C+1]-g[C+1],S[C+2]-g[C+2]))),F=L?255/L:0;for(let P=0;P<3;P++)g[C+P]=Math.min(255,g[C+P]*F);g[C+3]=L}I.getContext("2d").putImageData(_[0],0,0),M.forEach((C,L)=>{let F=document.createElement("canvas");F.width=F.height=c,F.getContext("2d").drawImage(I,L%u*c,Math.floor(L/u)*c,c,c,0,0,c,c),d.push(F)})}return a.setScissorTest(!1),a.setViewport(0,0,i.width,i.height),a.setClearColor("#2a86c8",1),a.autoClear=!0,Bt.uFog.value=m,Bt.uRipple.value=y,Bt.uLampTint.value.forEach((v,M)=>v.copy(p[M])),Bt.uCut.value=x,i.mood(i.x),d}static frame(t,e=1,i=0){t.updateMatrixWorld(!0);let n=new gi().setFromObject(t),r=n.getCenter(new D),a=n.getSize(new D),o=Math.max(a.x,a.y)*e;return r.y+=i*o,{object:t,center:r,size:o}}};var Tp={turtle:["head",.16,.07,1.2,.8],seahorse:["head",.06,.05,1,.78],octopus:["head",0,.04,1.3,1.08],axolotl:["head",.1,.08,1.2,.98],narwhal:["body",.3,.16,1.1,1.08]},Ap=9.6,Jn={x:-4.4,y:-6.1},ya=s=>s[Math.random()*s.length|0],L1={coral:["turtle","Oh, Merkitty! My babies floated away! Can you find all three?"],kelp:["seahorse","My babies love hide and seek. Now I cannot find them!"],ship:["octopus","Ahoy, Merkitty! My three little sailors are lost!"],cave:["axolotl","It is so dark in here. Please find my babies!"],snow:["narwhal","Brrr! My babies are lost in the snow!"]},Ep={turtle:["All my babies are home! This is for you!","It is made of sea flowers!"],seahorse:["You found them all! Here is a present!","Everything looks lovely now!"],octopus:["Shiver me tentacles! You found my crew!","Now you are a pirate, too!"],axolotl:["My little lights are home! Thank you!","Now you can flutter like a fairy!"],narwhal:["You did it! All fifteen babies are home!","It sparkles just like ours!"]},D1={"chest-locked":["giggle","Giggle","It is locked! Look for a golden key!"],"key-found":["kitty","Merkitty","Let us take the key to the treasure chest!"],tiptoe:["sunny","Sunny","Shhh! When he wakes up, let go and stay still!"],ice:["snowy","Snowy","Rub the ice with your finger!"]},gu=class{constructor(t){this.canvas=t,this.mode="load",this.save=xp(),this.time=0,this.timers=[],this.power=1,this.hold=0,this.hasKey=null,this.line=[],this.view=null,this.look=0,this.cam={x:0,y:-4,tall:Ap},this.dirty=!1,this.idle=0,this.stuck=0,this.party=0,this.cast=null,this.unsaved=0,this.sound=new sh({music:this.save.music,sounds:this.save.sounds}),this.gentle=matchMedia("(prefers-reduced-motion: reduce)").matches}async open(t){let e=()=>new Promise(f=>setTimeout(f)),i=await fetch(N1);if(!i.ok)throw new Error(`toys: ${i.status}`);let n=+i.headers.get("content-length")||3e6,r=i.body?.getReader(),a;if(r){let f=[],d=0;for(;;){let{done:y,value:p}=await r.read();if(y)break;f.push(p),d+=p.length,t(.06+.6*Math.min(1,d/n))}a=new Uint8Array(d);let m=0;for(let y of f)a.set(y,m),m+=y.length}else a=await i.arrayBuffer();await e(),Ld(),Vd(a),t(.74,"Waking up the fish..."),await e();let{canvas:o,save:l}=this,h=this.stage=new Al(o),c=this.scene=h.scene;this.resize(),this.fx=new Pl(c),this.fx.calm=this.gentle,this.ribbon=new Ll(c),this.input=new rh(o,h,{touch:f=>this.touch(f),tap:(f,d)=>this.tap(f,d),double:()=>{this.mode==="play"&&this.zoom()},drag:(f,d)=>this.drag(f,d),key:(f,d)=>this.key(f,d)}),this.ui=new oh(this);let u=this.kitty=new Dl(c,{leap:(f,d)=>this.leapt(f,d),splash:f=>this.landed(f),wall:(f,d)=>this.wall(f,d),sand:f=>this.sand(f),roof:()=>{this.sound.bonk(),this.fx.bubbles(u.x,u.y+.8,.2,6)},idle:()=>{this.mode!=="dress"&&this.sound.meow("prrt")}});u.paint(l.colors),this.babies={};for(let f of Fl){let d=this.babies[f.id]=new ua(c,f);d.state=["lost","follow","home"][l.kids[f.id]||0],d.state==="follow"&&this.line.push(d)}jd(c),Qd(c),this.pearls=new kl(this),this.scatter=new Cl(c),t(.8),await e(),Object.assign(this,dp(this)),tp(this.scatter,this.keepClear=this.keep_),this.scatter.build(),this.cake();for(let f of this.orbs.orbs)this.lamps.push(f.light);this.lamps.push(this.glow={x:0,y:0,z:1.9,r:5.5,tint:[1,.92,.86],power:0});for(let f of Cn){let d=this.homeOf(f),m=this.gateOf(f);d&&m.fill(d),m.shake=0;let y=this.parents[f];for(let p of Ie[f].kids){let x=this.babies[p.id];x.state==="home"&&(x.x=y.homeX,x.y=y.homeY,x.z=-1)}}ye.uRainbow.value=this.arc=l.orbs.length,this.limits(),t(.86,"Brushing Merkitty..."),await e(),this.pictures(),t(.93),await e(),this.postcards(),t(1),this.dressed(),this.ui.count(),this.ui.switches(),u.put(Jn.x,Jn.y),u.turnTo=1.12,this.mode="title",this.area=Ne[0],this.jump(),this.ui.$("#title").hidden=!1,this.last=performance.now(),this.tick=this.tick.bind(this),requestAnimationFrame(this.tick)}resize(){let t=innerWidth,e=innerHeight;!t||!e||(this.stage.resize(t,e,devicePixelRatio||1),this.dirty=!0,this.stage.place(this.cam.x,this.cam.y,this.cam.tall),this.scatter&&(this.scatter.cell=null))}pictures(){let{babies:t,parents:e,kitty:i}=this,n=this.booth=new xa(this.stage),r=[],a=[],o=(y,p,x)=>{let v=[p.x,p.y,p.z,p.show];p.x=p.z=0,p.y=40,p.show=1,p.px=null,p.turnTo=Tp[p.kind][3];for(let S=0;S<40;S++)p.animate(1/30,null);p.turnTo=void 0,p.pose.updateMatrixWorld(!0);let[M,A,w,,_]=Tp[p.kind],g=p.joint[M].localToWorld(new D(A,w+x,0));r.push({object:p.pose,center:g,size:_*p.size*(1+x*1.6)}),a.push([y,p,v])};for(let y in t)o(y,t[y],0);for(let y in e)o(y,e[y],.1);let l=n.shoot(r),h={};a.forEach(([y,p,x],v)=>{h[y]=l[v],[p.x,p.y,p.z,p.show]=x,p.px=null,this.scene.add(p.pose)});let c=ys.filter(y=>ca[y.id]).map(y=>y.id),u={key:1.1,lock:1.1,cake:1},f=[...c,...Object.keys(u)].map(y=>{let p=ce(y);return p.rotation.y=y==="cape"||y==="wings"?-2.2:-1.05,p.position.y=40,xa.frame(p,1.12)}),d=n.shoot(f),m={};c.forEach((y,p)=>{m[y]=d[p]}),Object.keys(u).forEach((y,p)=>{h[y]=d[c.length+p]}),f.forEach(y=>y.object.material.dispose()),m.bubbles=this.trailPicture(An,"#bfeaff");for(let y of ys)y.slot==="trail"&&(m[y.id]=y.cell?this.trailPicture(y.cell,y.tint):this.trailPicture(null));this.ui.setPictures(h,m),this.portrait()}portrait(){let t=this.kitty,e=[t.x,t.y,t.yaw,t.turnTo,t.still];t.x=0,t.y=40,t.turnTo=t.yaw=1.05,t.vx=t.vy=0;let i=Bt.uPush.value.clone();for(let a=0;a<20;a++)t.animate(1/30,null);Bt.uPush.value.copy(i),t.look.uBlink.value=0,t.pose.updateMatrixWorld(!0);let n=t.joint.head.getWorldPosition(new D);n.y+=.28,n.x+=.1;let[r]=this.booth.shoot([{object:t.pose,center:n,size:t.worn.hat?2.35:2}]);this.scene.add(t.pose),[t.x,t.y,t.yaw,t.turnTo,t.still]=e,this.ui.setPictures({kitty:r},{}),t.pose.position.set(t.x,t.y,0)}trailPicture(t,e){let i=document.createElement("canvas"),n=i.getContext("2d"),r=this.fx.mesh.material.uniforms.uMap.value.image;if(i.width=i.height=160,t===null){let a=n.createLinearGradient(0,40,0,120);return Yi.forEach((o,l)=>a.addColorStop(l/5,["#ff5f7e","#ffb03a","#ffe84a","#62dd7f","#4fc0ff","#a77bff"][l])),n.fillStyle=a,n.beginPath(),n.moveTo(10,60),n.bezierCurveTo(60,10,90,90,152,36),n.lineTo(152,100),n.bezierCurveTo(90,154,60,74,10,124),n.fill(),i}for(let[a,o,l]of[[58,70,92],[118,48,60],[112,112,66],[36,126,44]])n.drawImage(r,t%8*128,(t>>3)*128,128,128,a-l/2,o-l/2,l,l);return n.globalCompositeOperation="source-atop",n.globalAlpha=.82,n.fillStyle=e,n.fillRect(0,0,160,160),i}postcards(){let{stage:t,kitty:e}=this,i={cove:[2,-4],coral:[58,-6],kelp:[112,-6],ship:[186,-3.6],cave:[228,-7.4],snow:[312,-1.2],castle:[360,-3.4]};e.pose.visible=!1,e.x=-200,e.y=60;let{pop:n}=this.ui;this.ui.pop=()=>{};let r=[...this.things,...Object.values(this.quests),...this.gates];for(let a of Ne){let[o,l]=i[a.id];t.mood(o),t.place(o,l,t.fit(a.id==="castle"||a.id==="ship"?15:11));for(let f of r)f.update(1/60);this.cull(),this.lights(1/60),t.render();let h=document.createElement("canvas"),c=this.canvas,u=Math.min(c.width,c.height);h.width=h.height=220,h.getContext("2d").drawImage(c,(c.width-u)/2,(c.height-u)/2,u,u,0,0,220,220),this.ui.views[a.id]=h}e.pose.visible=!0,this.ui.pop=n,this.fx.live.length=0}touch(){this.sound.start(),this.idle=0}after(t,e,i=!1){this.timers.push({t,act:e,must:i})}keep(){cu(this.save),this.unsaved=0}watch(t,e,i,n){this.view={x:t,y:e,tall:i,t:0,long:n}}freeze(t){this.hold=Math.max(this.hold,t)}tell(t){let[e,i,n]=D1[t];this.ui.lines.some(r=>r.words===n)||this.ui.talk(e,i,n)}speak(t,e){let i=window.speechSynthesis;if(!this.save.read||!i)return;i.cancel();let n=new SpeechSynthesisUtterance(e);n.lang="en-US",n.rate=.95,n.pitch=t==="kitty"?1.5:1.15,i.speak(n)}quiet(){this.save.read&&window.speechSynthesis?.cancel()}toggle(t){let{save:e,sound:i}=this;e[t]=!e[t],t==="music"&&i.setMusic(e.music),t==="sounds"&&i.setSounds(e.sounds),t==="read"&&e.read&&this.speak("kitty","I will read to you!"),i.click(),this.keep()}get trail(){return this.save.worn.trail}homeOf(t){return Ie[t].kids.filter(e=>this.save.kids[e.id]===2).length}gateOf(t){return this.gates.find(e=>e.kind===t)}get frontier(){return this.gates.find(t=>!t.open)}get family(){let t=this.frontier;return t?t.kind:"castle"}limits(){let t=this.frontier;this.kitty.limits=[sr.left,t?t.x-1.9:sr.right]}gain(t){this.save.pearls+=t,this.unsaved+=t,this.power=Math.min(1,this.power+.04*t),this.ui.count(!0),this.unsaved>12&&this.keep()}star(t,e,i){let{save:n,ui:r,fx:a,sound:o,kitty:l}=this;if(n.stars.includes(t))return;n.stars.push(t),this.keep(),o.star(),a.confetti(e,i,.5,46),a.ring(e,i,.3,3.6,Wt("#ffe27a"),.7),a.burst(e,i,.4,14,{cell:ms,speed:[2,6],size:[.2,.5],life:[.6,1.2],drag:2,tint:[Wt("#ffd84a"),Wt("#fff3b8")],spin:4}),l.cheer(1.6),l.bounce(1),r.pop("A star!",e,i+1),r.count(!0);let h=n.stars.length,c=ys.find(u=>u.stars===h);c?(this.own(c.id),r.talk("kitty","Merkitty",`${h} stars! Now I can wear the ${c.name.toLowerCase()}!`)):h===12?r.talk("kitty","Merkitty","12 stars! Now I can have gold paint!"):h===18?r.talk("kitty","Merkitty","18 stars! Now I can have rainbow paint!"):h===21&&r.talk("kitty","Merkitty","Wow! I found every star in the sea!")}found(t){if(t.state!=="lost")return;let{save:e,ui:i,fx:n,sound:r,kitty:a}=this;t.state="follow",t.late=1.1,t.spin=t.roll=0,t.size=t.show=1,t.turnTo=void 0,t.seat=0,this.line.push(t),e.kids[t.kid.id]=1,this.keep(),this.stuck=0,r.found(),r.babble(t.kid.voice,5),n.hearts(t.x,t.y+.3,.4,9),n.sparkle(t.x,t.y,.4,16),t.hop(1.6),a.cheer(1.7),i.found(t.kid.id),t.kid.kind===this.family&&i.family(this.family,t.kid.id);let o=Ie[t.kid.kind];o.kids.filter(h=>!e.kids[h.id]).length||this.after(2.2,()=>i.talk(t.kid.kind,o.parent.name,"You found them all! Please bring them home to me!"))}homecoming(){let{kitty:t,save:e}=this;if(!(this.party||t.script))for(let i of Cn){let n=this.parents[i];if(Math.abs(t.x-n.x)>5.4||Math.abs(t.y-n.y)>8)continue;let r=this.line.filter(a=>a.kid.kind===i);r.length?this.bringHome(i,n,r):this.homeOf(i)===3&&!e.gifts.includes(i)&&!this.giving&&(this.giving=!0,this.after(.6,()=>this.give(i)))}}bringHome(t,e,i){let{save:n,ui:r,sound:a,fx:o,kitty:l}=this,h=Ie[t],c=this.gateOf(t);this.line=this.line.filter(d=>!i.includes(d)),a.home(),l.cheer(2.4),e.hop(1.4),this.stuck=0,i.forEach((d,m)=>{d.state="home",n.kids[d.kid.id]=2,d.hop(1.5),this.after(.25+m*.3,()=>{o.hearts(d.x,d.y,.4,7),a.giggle(d.kid.voice),c.fill(Math.min(3,this.homeOf(t)-i.length+m+1))})}),this.after(.7,()=>{o.hearts(e.x,e.y+1,.5,12),e.hop(1)}),this.keep(),t===this.family&&r.family(t,i[i.length-1].kid.id);let u=this.homeOf(t),f=i.map(d=>d.kid.name).join(" and ");r.hush(),this.watch(e.x-.6,e.y+.2,8.4,u===3?3.4:2.2),u<3?r.talk(t,h.parent.name,`${f} ${i.length>1?"are":"is"} home! Thank you! ${u===2?"One more":"Two more"} to find!`):(r.talk(t,h.parent.name,Ep[t][0]),this.giving=!0,o.confetti(e.x,e.y+1.6,.5,50),this.after(2.9,()=>this.give(t)))}own(t){this.save.own.includes(t)||this.save.own.push(t)}give(t){let{ui:e,save:i,sound:n,kitty:r,fx:a}=this,[o,l]=Mp[t],h=cr(o);this.giving=!0,e.hush(),n.fanfare(),this.mode="gift",e.show(!1),e.openGift(o,Ep[t]?.[1]||"A crown for the hero of the sea!",()=>{if(i.gifts.push(t),this.own(o),i.worn[h.slot]=o,l&&(this.own(l),i.worn[cr(l).slot]=l),this.keep(),this.dressed(!0),this.mode="play",e.show(!0),n.magic(),n.meow("happy"),a.sparkle(r.x+r.facing*.6,r.y+.6,.6,26),this.giving=!1,t==="castle")return this.finish();i.told.includes("dress")||this.after(5.2,()=>this.lesson="dress")})}openGate(t){!t||t.open||(Math.abs(this.kitty.x-t.x)<30&&(this.watch(t.x-1.2,t.y+.7,9.4,2.8),this.freeze(2.2)),this.after(.5,()=>{t.unlock(),this.sound.unlock()},!0),this.after(1.7,()=>{this.limits(),this.ui.family(this.area.id==="cove"&&this.family==="turtle"?null:this.family)},!0))}onward(t){if(this.busy){this.next=Math.max(this.next||0,.8);return}if(this.next=(this.next||0)-t,this.next>0)return;let{save:e}=this,i=this.frontier,n=r=>{this.next=3,r()};i?(i.kind?e.gifts.includes(i.kind):this.kitty.x>20)&&n(()=>this.openGate(i)):e.party?this.party&&!e.gifts.includes("castle")&&n(()=>this.give("castle")):e.orbs.length>6&&n(()=>this.finale())}leapt(t,e){let{kitty:i,fx:n,sound:r}=this;n.splash(i.x,0,t*.55),r.splash(.35),e>2.6&&(r.whoosh(1.2),Math.random()<.4&&r.meow("wee"))}landed(t){let{kitty:e,fx:i,sound:n}=this;i.splash(e.x,0,t),n.splash(Ct(t/10,.25,1.1)),t>9&&!this.gentle&&(this.stage.shake=Math.max(this.stage.shake,.1))}wall(t,e){let i=this.frontier;t<0||!i||this.mode==="play"&&(i.bump(e),e>1&&i.kind&&!(this.wallTold>0)&&(this.wallTold=9,this.ui.talk(i.kind,Ie[i.kind].parent.name,"This gate opens when all three babies are home!")))}sand(t){let{kitty:e}=this;t>4&&(this.fx.burst(e.x,It(e.x)+.15,.2,9,{cell:En,from:.2,to:2.94,speed:[.6,1.8],size:[.3,.6],life:[.5,1],drag:2,alpha:.4,tint:Wt("#fff0d0")}),this.sound.poof())}zoom(){if(!(this.mode!=="play"||this.kitty.script||this.hold>0)&&!(this.kitty.dash>.45)){if(this.power<.34){this.sound.no();return}this.power-=.34,this.kitty.zoom(),this.sound.dash(),this.fx.bubbles(this.kitty.x-this.kitty.facing,this.kitty.y,.1,14,{speed:[.6,3]}),Math.random()<.3&&this.sound.meow("wee")}}pet(t,e){let{kitty:i,sound:n,fx:r}=this;i.purr=1.5,i.bounce(.5),n.purr(1.5),Math.random()<.5&&n.meow("happy",.1),r.hearts(t??i.x+i.facing*.4,(e??i.y)+.5,.6,5)}tap(t,e){if(this.mode==="intro")return;let i=this.stage.toWorld(t,e,{x:0,y:0}),{kitty:n}=this;if(this.mode==="title"){Math.hypot(i.x-n.x,i.y-n.y)<1.6&&this.pet(i.x,i.y);return}if(this.mode==="dress"){this.tapPart(t,e);return}if(this.mode==="play"){if(Math.hypot(i.x-n.x,i.y-n.y)<1.25){this.pet(i.x,i.y);return}for(let r of this.things)if(r.poke){if(r.shells){if(r.poke(i.x,i.y))return}else if(Math.hypot(r.x-i.x,(r.y??0)-i.y)<1.4&&r.poke())return}for(let r in this.babies){let a=this.babies[r];if(a.state!=="lost"&&a.pose.visible&&Math.hypot(a.x-i.x,a.y-i.y)<.9){a.hop(1.6),this.sound.giggle(a.kid.voice),this.fx.hearts(a.x,a.y+.4,.3,4);return}}for(let r in this.parents){let a=this.parents[r];if(a.pose.visible&&Math.hypot(a.x-i.x,a.y-i.y)<1.9){a.hop(1.3),this.sound.babble(Ie[r].parent.voice,5),this.fx.hearts(a.x,a.y+1,-.4,4);return}}this.save.party&&i.y>2?this.firework(i.x,Math.min(i.y,11)):this.busy||this.input.send(i.x,i.y)}}drag(t){this.mode==="dress"?this.kitty.turnTo-=t*.012:this.mode==="title"&&(this.kitty.turnTo=Ct(this.kitty.turnTo-t*.008,.2,2.9))}stroke(t){let e=this.input.aim,i=this.kitty;e&&Math.hypot(e.x-i.x,e.y-i.y)<1.1?(this.rub=(this.rub||0)+Math.hypot(e.x-(this.rubX??e.x),e.y-(this.rubY??e.y)),this.rub>2.6&&(this.rub=0,this.pet(e.x,e.y))):this.rub=Math.max(0,(this.rub||0)-t*2),this.rubX=e?.x,this.rubY=e?.y}key(t,e){this.touch();let{mode:i}=this;e?.target?.closest?.("button")&&(t==="Enter"||t==="Space")||(t==="Space"?i==="title"?this.play():i==="intro"?this.skip():this.zoom():t==="Enter"&&i==="title"?this.play():t==="Escape"||t==="KeyP"?i==="play"?this.pause():i==="pause"||i==="map"?this.resume():i==="dress"&&this.undress():t==="KeyM"&&i==="play"&&this.map())}get busy(){return this.mode!=="play"||this.ui.wiping||!!this.kitty.script||this.hold>0||this.giving||!!this.cast}pause(){this.mode!=="play"||this.ui.wiping||(this.mode="pause",this.sound.click(),this.input.drop(),this.keep(),this.ui.openPause())}resume(){this.ui.wiping||(this.ui.sheet("pause",!1),this.ui.sheet("map",!1),!(this.mode!=="pause"&&this.mode!=="map")&&(this.mode="play",this.sound.click()))}map(){if(this.busy){this.mode==="play"&&this.sound.no();return}this.mode="map",this.sound.click(),this.input.drop(),this.ui.openMap()}travel(t){this.mode!=="map"||this.ui.wiping||(this.sound.whoosh(1.2),this.sound.bubble(),this.ui.hush(),this.ui.wipe(()=>{this.ui.sheet("map",!1),this.arrive(t),this.mode="play"}))}arrive(t){let{kitty:e}=this,i=t.id==="cove"?0:t.id==="castle"?339.5:t.x0+5.6,n=t.id==="cave"?-6.4:-4.4;this.timers=this.timers.filter(r=>r.must),this.view=null,this.hold=0,e.put(i,n),e.facing=1,e.turnTo=null,e.size=1,this.line.forEach((r,a)=>{r.x=i-1.8-a*1.1,r.y=n,r.px=null}),this.ribbon.clear(),this.enter(t),this.jump()}dress(){if(this.busy){this.mode==="play"&&this.sound.no();return}let{kitty:t,ui:e}=this;this.mode="dress",this.sound.click(),this.sound.whoosh(1.4),this.input.drop(),e.hush(),this.lesson==="dress"&&(this.lesson=null,this.save.told.push("dress")),e.wipe(()=>{this.back={x:t.x,y:t.y,facing:t.facing},e.show(!1),t.put(Jn.x,Jn.y),t.facing=1,t.turnTo=1.1,this.ribbon.clear();for(let i of this.line)i.pose.visible=!1;this.sound.play("cove"),this.jump(),e.openDress(),t.hello()})}undress(){if(this.mode!=="dress"||!this.back)return;let{kitty:t,ui:e,back:i}=this;this.sound.click(),this.sound.whoosh(1.2),e.closeDress(),e.sheet("snap",!1),this.back=null,this.keep(),e.wipe(()=>{this.dressed(),t.put(i.x,i.y),t.facing=i.facing,t.yaw=i.facing>0?.6:2.5,t.turnTo=null,this.portrait(),this.mode="play",e.show(!0),this.sound.play(this.song()),this.jump()})}dressed(t){let{kitty:e,save:i,ui:n}=this,r=n.trying,a={...i.colors};r?.color&&(a[n.part]=r.color),e.paint(a);for(let o of["hat","face","back"])e.wear(o,r?.slot===o?r.id:i.worn[o]);this.wearing=r?.slot==="trail"?r.id:i.worn.trail,t&&(e.bounce(.8),e.cheer(.9))}buy(t){let{save:e,sound:i,kitty:n,fx:r}=this;t.pearls&&(e.pearls-=t.pearls),this.own(t.id),e.worn[t.slot]=t.id,this.keep(),this.ui.count(),i.buy(),i.meow("happy",.15),n.cheer(1.6),r.confetti(n.x,n.y+1,.8,40),this.ui.trying=null,this.dressed()}surprise(){let{save:t,sound:e,fx:i,kitty:n}=this,r;do r=Math.random()*mu.length|0;while(r===this.outfit);this.outfit=r,t.colors={...mu[r],...Math.random()<.5?{bow:ya(ah.slice(0,11))}:{}},this.keep(),this.dressed(!0),e.magic(),i.sparkle(n.x,n.y,.8,26)}tapPart(t,e){let{stage:i,kitty:n}=this,r=new Vt(t/i.width*2-1,1-e/i.height*2),a=new Vr;n.pose.updateMatrixWorld(!0),a.setFromCamera(r,i.camera),n.mesh.computeBoundingSphere();let o=a.intersectObject(n.mesh,!1)[0];if(!o)return;let l=n.mesh.geometry.attributes.key.getX(o.face.a),h=op[Math.round(l)];Nl.includes(h)&&(this.sound.pop(1.3),this.ui.pickPart(h),this.fx.sparkle(o.point.x,o.point.y,o.point.z+.2,6),n.bounce(.4))}glint(t){this.kitty.turnTo={tail:.42,heart:.42,fins:.55,belt:.7,bow:1.75}[t]??1.1,this.fx.sparkle(this.kitty.x,this.kitty.y+.3,.9,5)}photo(){if(this.mode!=="dress")return;let{kitty:t,stage:e,sound:i}=this;i.click(),i.clink(),t.cheer(0),this.fx.sparkle(t.x,t.y+.6,.9,14);let n=[e.x,e.y,e.tall],r=this.canvas;e.place(t.x,t.y+.25,4.7*(e.aspect<1?1/e.aspect:1)),this.scatter.cell=null,this.cull(),e.render();let o=Math.min(r.width,r.height),l=document.createElement("canvas");l.width=l.height=Math.min(1200,o),l.getContext("2d").drawImage(r,(r.width-o)/2,(r.height-o)/2,o,o,0,0,l.width,l.height),e.place(...n),this.scatter.cell=null,this.cull(),e.render(),this.ui.openPhoto(l)}startOver(){yp(this.save),location.reload()}play(){this.mode==="title"&&(this.sound.pop(),this.sound.meow("hi",.1),this.sound.play("cove"),this.ui.$("#title").classList.add("away"),this.kitty.cheer(1),this.fx.bubbles(this.kitty.x,this.kitty.y,.4,30,{speed:[1,4]}),(navigator.standalone||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches)&&navigator.storage?.persist?.().catch(()=>{}),this.save.told.includes("intro")?(this.mode="gift",this.ui.wipe(()=>{this.mode="play",this.arrive(wl(this.save.area)),this.ui.show(!0)})):(this.mode="intro",this.after(.5,()=>this.intro())))}intro(){let{kitty:t,fx:e,sound:i,ui:n,scene:r,stage:a}=this,o=Cn.map((d,m)=>{let y=lr(Ie[d].kids[m%3].id),p=new ua(r,y);return p.home=m,p}),l=o.map(()=>{let d=Xn();return d.visible=!1,d.scale.setScalar(1.15),r.add(d),d}),h=0,c=0;t.turnTo=null,t.facing=1,n.$("#skip").hidden=!1;let u=()=>{for(let d of o)d.remove();for(let d of l)d.removeFromParent(),d.material.dispose();n.hint(null),n.$("#skip").hidden=!0,this.cast=null,this.mode="play",this.save.told.push("intro"),this.keep(),this.arrive(Ne[0]),n.show(!0),this.lesson="swim",t.hello()},f=[[0,()=>n.hint("Merkitty is playing with the sea babies.")],[3.2,()=>{i.wave(),n.hint("Uh-oh! Here comes a big wave!"),t.gaze={x:-20,y:0}}],[4.7,()=>{t.knock(-3,2.5),a.shake=this.gentle?0:.35,i.splash(1)}],[6.2,()=>n.hint("It washed all fifteen babies away!")],[7.2,()=>i.meow("ask")],[8.6,()=>{n.hint("Let us find them and bring them home!"),t.gaze=null,t.bounce(1.4),t.cheer(1.4),i.meow("happy"),e.hearts(t.x,t.y+.8,.5,8)}],[11.4,u]];this.cast={done:u,update:d=>{for(h+=d;c<f.length&&h>f[c][0];)f[c++][1]();if(this.cast&&(o.forEach((m,y)=>{let p=h*.9+y*1.2566,x=h-4.7-y*.1;x<0?(m.x=Jn.x+3.2+Math.cos(p)*3.4,m.y=-4.6+Math.sin(p)*1.6,m.z=Math.sin(p)*-.8,Math.random()<d*.5&&e.hearts(m.x,m.y+.5,.3,2)):(l[y].visible||(l[y].visible=!0,i.pop(.8+y*.1),n.pop(["Whoa!","Eep!","Help!","Oh no!","Wheee!"][y],m.x,m.y+1)),m.z=0,m.vx=(m.vx||0)+d*11,m.x+=Math.min(14,m.vx)*d,m.y+=Math.sin(h*3+y)*.8*d+.3*d,m.spin=Math.sin(h*4+y)*.8),m.animate(d,a),l[y].position.set(m.x,m.y,m.z),l[y].skin.uWobble.value=x>0?Math.exp(-x):0}),h>4.2&&h<6.6))for(let m=0;m<7;m++)e.put({x:a.x-a.halfW-1,y:a.y+(Math.random()*2-1)*a.halfH,z:Math.random()*2-1,vx:13+Math.random()*8,vy:Math.random()-.5,cell:Math.random()<.6?An:En,size:.15+Math.random()**2*.9,life:1.5,alpha:.8,sway:1,wet:1})}}}skip(){this.cast&&this.cast.done()}enter(t){let{save:e,ui:i}=this,n=!e.seen.includes(t.id);if(this.area=t,e.area=t.id,this.stuck=0,this.party&&this.scatterGuests(),this.sound.play(this.song()),t.id==="castle"&&e.party&&this.gather(),i.family(t.id==="cove"&&this.family==="turtle"||e.party?null:this.family),t.id==="cove"&&n){e.seen.push(t.id);return}let r=L1[t.id];if(i.banner(t.name,n&&r?`Find 3 baby ${{turtle:"turtles",seahorse:"seahorses",octopus:"octopuses",axolotl:"axolotls",narwhal:"narwhals"}[r[0]]}!`:n?"Catch the 7 rainbow rings!":""),!n){this.keep();return}e.seen.push(t.id),this.keep(),r?this.after(2.6,()=>i.talk(r[0],Ie[r[0]].parent.name,r[1])):t.id==="castle"&&this.after(2.6,()=>i.talk("kitty","Merkitty","Catch the seven rainbow rings to bring back the rainbow!"))}song(){return this.area.id==="castle"&&this.save.party?"party":this.area.id}rainbow(t){this.arc=t,this.ui.family("castle"),this.stuck=0,t===7&&(this.next=1)}finale(){let{ui:t,sound:e,kitty:i,save:n}=this;this.giving=!0,this.freeze(9),this.watch(i.x,3.4,13,5),e.fanfare(),t.banner("The rainbow is back!");for(let r=0;r<6;r++)this.after(.4+r*.6,()=>this.firework(i.x+(Math.random()-.5)*11,5+Math.random()*4));this.after(5,()=>t.wipe(()=>{n.party=!0,this.keep(),this.timers.length=0,this.view=null,this.hold=0,i.put(350.6,-4.6),i.facing=1,this.gather(),this.jump(),this.sound.play("party"),t.family(null),t.talk("narwhal","Queen Nora","You brought every baby home. Hooray for Merkitty!"),t.talk("turtle","Mama Tilly","Let us have a party! There is cake!"),this.after(7.5,()=>this.give("castle"))}))}finish(){let{ui:t,sound:e,kitty:i}=this;t.banner("You did it!","Thank you, Merkitty!"),e.fanfare(),this.giving=!1;for(let n=0;n<9;n++)this.after(.3+n*.45,()=>this.firework(i.x+(Math.random()-.5)*13,4.5+Math.random()*4.5));this.after(5,()=>t.talk("kitty","Merkitty","Tap the sky to make fireworks!"))}gather(){if(this.party)return;this.party=1;let t={turtle:344.6,seahorse:349.6,octopus:361.6,axolotl:367,narwhal:372.8};for(let e of Cn){let i=this.parents[e];i.away??=[i.homeX,i.homeY],i.homeX=i.x=t[e],i.homeY=i.y=It(t[e],-2.4)+(e==="seahorse"?2.7:2.1),i.px=null,i.z=-2.4;for(let n of Ie[e].kids){let r=this.babies[n.id];r.x=i.x,r.y=i.y,r.px=null}}ye.uParty.value=1}scatterGuests(){if(this.party){this.party=0;for(let t of Cn){let e=this.parents[t];[e.homeX,e.homeY]=e.away,e.x=e.homeX,e.y=e.homeY,e.z=-1.3,e.px=null;for(let i of Ie[t].kids){let n=this.babies[i.id];n.x=e.x,n.y=e.y,n.px=null}}ye.uParty.value=0}}cake(){let t=this.cakeToy=ce("cake"),e=356;t.scale.setScalar(1.5),t.position.set(e,It(e,-1.4)-.05,-1.4),t.rotation.y=-Math.PI/2,t.visible=!1,this.scene.add(t),this.yum=0,this.things.push({update:i=>{this.yum-=i;let n=!!this.party&&this.stage.sees(e,t.position.y+1,3);if(t.visible=n,!n)return;let r=this.kitty,a=1.5*(1+.03*Math.sin(this.time*6.6));t.scale.set(a,1.5*(1-.03*Math.sin(this.time*6.6)),a),Math.random()<i*6&&this.fx.burst(e,t.position.y+2.7,-1,1,{cell:ve,around:.7,speed:.4,size:[.2,.45],life:[.5,1],tint:Yi,add:.6}),this.yum<0&&Math.abs(r.x-e)<1.7&&r.y<t.position.y+3.4&&(this.yum=5,this.sound.chime(),this.sound.meow("happy",.1),r.cheer(1.6),r.vy=4,this.ui.pop("Yum!",e,t.position.y+3.6),this.fx.confetti(e,t.position.y+2.6,0,50),this.pearls.spill(e,t.position.y+2.6,6))}})}firework(t,e){let{fx:i,sound:n}=this,r=ya(Yi),a=ya(Yi),o=bt(.12,.85,this.stage.night);n.firework();let l=t+(Math.random()-.5)*2;i.put({x:l,y:.2,z:-2,vx:(t-l)/.45,vy:(e-.2)/.45,cell:Ii,size:.34,life:.45,tint:r,add:o,fade:1}),this.after(.45,()=>{i.burst(t,e,-2,34,{even:!0,cell:[Ii,ms],speed:[4.6,5.4],size:[.3,.46],life:[.9,1.3],drag:2.4,fall:1.4,tint:r,add:o,deep:.1}),i.burst(t,e,-2,22,{cell:[ms,Ii,ha],speed:[1,3.4],size:[.12,.3],life:[.8,1.5],drag:2,fall:1.6,tint:[r,a,[1,1,1]],add:o*.6}),i.burst(t,e,-2,14,{cell:ve,speed:[3,6],size:[.3,.6],life:[.5,.9],drag:2,add:.7}),i.ring(t,e,-2,4,a,.5)})}target(){if(this.giving||this.party||this.cast||this.hold>0)return null;let t=this.frontier,e=this.kitty,{save:i}=this;if(!t){if(i.party)return null;let h=this.orbs.spot();return h?{x:h.x,y:h.y,icon:"orb",color:`rgb(${h.tint.map(c=>Math.round(c*255)).join()})`,up:46}:null}if(!t.kind)return{x:26,y:-5.2,face:"lock",up:30};let n=this.parents[t.kind],r=Ie[t.kind].kids,a=r.filter(h=>!i.kids[h.id]);if(!a.length)return{x:n.x,y:n.y,face:t.kind,up:92};let o=null,l=1e9;for(let h of a){let c=this.quests[h.id].spot(),u=Math.abs(c.x-e.x);u<l&&(l=u,o={x:c.x,y:c.y,face:h.id,up:54})}return o}lessons(t){let{ui:e,stage:i,kitty:n,save:r}=this,a=i.width,o=i.height;this.lesson===void 0&&!r.gates.length&&this.area.id==="cove"&&(this.lesson=r.told.includes("swim")?r.told.includes("leap")?r.told.includes("zoom")?null:"zoom":"leap":"swim");let l=this.lesson;if(!l){this.hinting&&(this.hinting=!1,e.hint(null));return}this.hinting=!0;let h=f=>{r.told.push(l),this.lesson=f,this.sound.chime(),e.hint(null),this.pearls.spill(n.x+n.facing,n.y+1,3)},c=this.time*.55%1,u=ee(0,.7,c);if(l==="swim"){this.swum=(this.swum||0)+Math.hypot(n.vx,n.vy)*t;let f=i.toScreen(bt(-1,3.6,u),-4.7);e.hint("Touch and hold to swim!",f.x,f.y),this.swum>9&&h("leap")}else if(l==="leap"){let f=i.toScreen(Ct(n.x+2,1,9),2.9-.6*Math.sin(this.time*5));e.hint("Hold your finger in the sky to jump!",Ct(f.x,60,a-60),Ct(f.y,120,o-200)),n.air&&h("zoom")}else if(l==="zoom"){let f=e.zoomBox.getBoundingClientRect();e.hint("Tap the rainbow heart to zoom!",f.left+f.width*.42,f.top+f.height*.45-8*Math.sin(this.time*6)),n.dash>0?(r.told.push(l),this.lesson=null,this.sound.chime()):n.x>24&&(this.lesson=null)}else if(l==="dress"){let f=e.$("#b-dress").getBoundingClientRect();e.hint("Tap the bow to dress up!",f.left+f.width*.4,f.top+f.height*.6-8*Math.sin(this.time*6)),this.dressTime=(this.dressTime||0)+t,this.dressTime>14&&(this.lesson=null,this.dressTime=0)}}update(t){let{kitty:e,stage:i,fx:n,input:r,sound:a,ui:o,mode:l}=this,h=l==="play"&&!(this.hold>0)&&!this.giving;if(this.time+=t,Bt.uTime.value+=t,this.hold=Math.max(0,this.hold-t),this.wallTold=Math.max(0,(this.wallTold||0)-t),o.wiping){r.aim=null,n.update(t);return}for(let u=0;u<this.timers.length;u++)this.timers[u].t-=t;let c=this.timers.filter(u=>u.t<=0);if(c.length){this.timers=this.timers.filter(u=>u.t>0);for(let u of c)u.act()}r.update(e,h,t),e.update(t,r.aim),this.camera(t),this.wake(t),this.cast?.update(t),h&&this.stroke(t);for(let u of this.things)u.update(t);for(let u in this.quests)this.quests[u].update(t);for(let u of this.gates)u.update(t);this.orbs.update(t),this.pearls.update(t);for(let u in this.parents){let f=this.parents[u];f.update(t,e,this.time),this.party&&(f.y+=Math.abs(Math.sin(this.time*3.3+f.seed))*.3),f.animate(t,i)}for(let u in this.babies){let f=this.babies[u];f.state==="home"&&(f.play(t,this.parents[f.kid.kind],this.time),f.animate(t,i))}if(l!=="dress"&&this.line.forEach((u,f)=>{u.follow(t,e,f,this.time),u.animate(t,i);let d=u.y>Ye(u.x);u.up&&!d&&u.pose.visible&&(n.splash(u.x,0,2.6),a.bubble()),u.up=d}),l==="play"){this.homecoming();let u=$c(e.x);u!==this.area&&Math.abs(e.x-(u.x0>this.area.x0?u.x0:u.x1))>1.5&&this.enter(u),this.onward(t),this.power=Math.min(1,this.power+.06*t)}this.arc=this.arc||0,ye.uRainbow.value=Gt(ye.uRainbow.value,this.arc,1.6,t),n.update(t),this.lights(t),this.cull()}wake(t){let{kitty:e,fx:i}=this,n=Math.hypot(e.vx,e.vy),r={x:e.x-Math.cos(e.yaw)*1.15,y:e.y-Math.sin(e.pitch)*.9},a=this.wearing,o=a&&cr(a),l=e.y<Ye(e.x)-.2;this.ribbon.update(t,r.x,r.y,e.z,e.dash>0?1:a==="rainbow"&&n>2.4?.85:0,a==="rainbow"?.74:.62),l&&Math.random()<t*(.8+n*1.5)&&i.bubbles(r.x,r.y,0,1),l&&n<1&&Math.random()<t*.7&&i.bubbles(e.x+Math.cos(e.yaw)*1,e.y+.3,.5,2,{size:[.08,.16]}),o?.cell&&(n>1.6||this.mode==="dress")&&Math.random()<t*(6+n*1.6)&&i.burst(r.x,r.y,-.1,1,{cell:o.cell,speed:[.2,.9],size:[.24,.42],life:[.9,1.6],drag:1.4,fall:l?-.3:1.6,sway:.5,upright:!0,spin:1.2,tint:o.id==="flakes"?[[1,1,1],Wt("#cfeaff")]:o.id==="notes"?Yi:[Wt(o.tint),Wt("#ffffff")],add:.15})}jump(){this.cam.set=!0,this.camera(0)}camera(t){let{kitty:e,stage:i,cam:n,mode:r}=this,a,o,l;if(r==="title")l=i.fit(6.6),a=Jn.x+.1,o=Jn.y+.45;else if(r==="dress"&&this.back){let u=i.aspect>1,f=u?Math.min(.47,35*parseFloat(getComputedStyle(document.body).fontSize)/i.width):.56;l=u?Math.max(4.4,3.9/(i.aspect*(1-f))):Math.max(4.1/(1-f),3.5/i.aspect),a=e.x+(u?l*i.aspect*f/2:0),o=e.y+.28-(u?0:l*f/2)}else if(this.cast)l=i.fit(10),a=Jn.x+3.2,o=-4.4;else{this.look=Gt(this.look,Ct(e.vx*.36,-2.4,2.4),1.7,t||1),l=i.fit(Ap),a=e.x+this.look*Math.min(1,i.aspect),o=e.y+.35+Ct(e.vy*.1,-.7,.7);let u=l/2;if(o=Math.max(o,It(e.x)-1.25+u),e.air&&o>2&&(o=Math.max(e.y-1.2,2)),this.view){let f=this.view;f.t+=t;let d=ee(0,.7,f.t)*ee(f.long+.5,f.long-.2,f.t),m=i.fit(f.tall);a=bt(a,f.x,d),o=bt(o,Math.max(f.y,It(f.x)-1.6+m/2),d),l=bt(l,m,d),f.t>f.long+.5&&(this.view=null)}}if(r!=="dress"&&r!=="title"){let u=l/2*i.aspect;a=Ct(a,-26.5+u,387-u)}n.set?(n.set=!1,n.x=a,n.y=o,n.tall=l,this.look=0):t&&(n.x=Gt(n.x,a,5,t),n.y=Gt(n.y,o,4.4,t),n.tall=Gt(n.tall,l,3.4,t)),i.shake=Math.max(0,(i.shake||0)-t*.7);let h=this.gentle?0:i.shake**1.5*1.5,c=this.time*47;i.mood(n.x),i.place(n.x+Math.sin(c)*h,n.y+Math.sin(c*1.31+2)*h,n.tall)}lights(t){let{stage:e,kitty:i}=this,n=this.glow;n.x=i.x+.4*i.facing,n.y=i.y+.9,n.power=Gt(n.power,e.roof>.3?.62:0,3,t);for(let h of this.orbs.orbs)h.got&&(h.light.power=0);let r=this.lamps.filter(h=>h.power>.02&&Math.abs(h.x-e.x)<e.halfW+h.r+1).sort((h,c)=>Math.abs(h.x-e.x)-Math.abs(c.x-e.x));for(let h=0;h<6;h++){let c=r[h],u=Bt.uLamp.value[h],f=Bt.uLampTint.value[h];if(!c){f.set(0,0,0),u.w=1;continue}u.set(c.x,c.y,c.z,1/(c.r*c.r)),f.set(c.tint[0],c.tint[1],c.tint[2]).multiplyScalar(c.power)}let a=Bt.uShade.value,o=0,l=(h,c,u)=>{if(o>=6||!h.pose.visible)return;let f=Math.max(0,h.y-It(h.x,h.z));f>7||a[o++].set(h.x,h.z,c*(1+f*.16),u*(1-f/7))};l(i,1.25,.5);for(let h in this.parents)l(this.parents[h],1.5,.42);for(let h of this.line)l(h,.62,.4);if(this.party||o<5)for(let h in this.babies)this.babies[h].state!=="follow"&&l(this.babies[h],.62,.4);for(;o<6;)a[o++].w=0}cull(){let{stage:t}=this;for(let e of this.still)e.m.visible=t.sees(e.x,e.y,e.r,e.z);this.scatter.update(t)}guide(t){let{ui:e,kitty:i,mode:n,save:r}=this;if(e.update(t),n!=="play"){e.arrow(null);return}this.lessons(t),this.stuck+=t;let a=this.target();if(a){let o=Math.hypot(a.x-i.x,a.y-i.y);a.near=this.stuck>(r.gates.length>1?14:5)&&o>2,e.arrow(a)}else e.arrow(null);if(this.gazeAt=(this.gazeAt||0)-t,this.gazeAt<0){this.gazeAt=.3;let o=null,l=6.5;for(let h in this.quests){let c=this.quests[h],u=c.baby;if(c.done||!u.pose.visible)continue;let f=Math.hypot(u.x-i.x,u.y-i.y);f<l&&(l=f,o=u)}i.gaze=o}if(this.party&&(this.boom=(this.boom??3)-t,this.boom<0&&(this.boom=2.6+Math.random()*2.6,this.firework(i.x+(Math.random()-.5)*13,4.5+Math.random()*4))),this.sound.update(i.y<Ye(i.x)),this.chatter=(this.chatter??14)-t,this.chatter<0){this.chatter=12+Math.random()*14;let o=ya(this.line);o&&Math.random()<.7?(this.sound.babble(o.kid.voice,3),o.hop(.8)):this.sound.meow(ya(["hi","prrt","ask"]))}}tick(t){requestAnimationFrame(this.tick);let e=Math.min(.1,Math.max(0,(t-this.last)/1e3));if(this.last=t,this.asleep||!e)return;if(this.mode==="pause"||this.mode==="map")this.dirty&&(this.camera(0),this.cull(),this.stage.render());else{let n=e>.03333333333333333?2:1,r=Math.min(e/n,1/30);for(let a=0;a<n;a++)this.update(r);this.guide(e),this.mode==="title"&&this.sound.update(!0),this.stage.render(),this.tune(e)}this.dirty=!1}tune(t){let e=this.tuner??={all:[],wait:60,tries:0,before:0};if(e.off||e.wait-- >0||(e.all.push(t),e.all.length<80))return;let i=e.all.sort((r,a)=>r-a)[40]*1e3;e.all=[],e.wait=20;let{stage:n}=this;if(e.before&&i>e.before*.94){if(++e.tries>1){n.sharpen(e.from),e.off=!0,this.scatter.cell=null;return}}else e.before&&(e.tries=0);i>21&&n.quality>.56?(e.from=e.before&&e.tries?e.from:n.quality,e.before=i,n.sharpen(Math.max(.55,n.quality*.84)),e.wait=40):e.before=0}};window.swims=!0;var N1=document.querySelector("script[data-toys]")?.dataset.toys||"toys.bin",xu=document.querySelector("#load"),Cp=xu.querySelector("i"),Rp=document.querySelector("#load-text"),ei=new gu(document.querySelector("#sea"));ei.open((s,t)=>{Cp.style.width=`${Math.round(s*100)}%`,t&&(Rp.textContent=t)}).then(()=>{xu.classList.add("done"),setTimeout(()=>xu.remove(),700),document.body.dataset.ready="yes";let s=0,t=()=>{cancelAnimationFrame(s),s=requestAnimationFrame(()=>ei.resize())};addEventListener("resize",t),addEventListener("orientationchange",()=>setTimeout(t,250));let e=()=>{ei.asleep=!0,ei.mode==="play"&&ei.pause(),ei.input.drop(),ei.keep(),ei.sound.sleep()};document.addEventListener("visibilitychange",()=>{document.hidden?e():(ei.asleep=!1,ei.last=performance.now(),ei.dirty=!0,ei.sound.wake())}),addEventListener("pagehide",()=>ei.keep()),ei.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),ei.asleep=!0,ei.keep(),setTimeout(()=>location.reload(),600)})}).catch(s=>{console.error(s),Cp.parentNode.hidden=!0,Rp.textContent=window.WebGL2RenderingContext?navigator.onLine===!1?"No internet. Please try again soon!":"Oops! Please close this page and open it again.":"Merkitty needs a newer iPad (iPadOS 15 or later)."});"serviceWorker"in navigator&&location.protocol==="https:"&&addEventListener("load",()=>navigator.serviceWorker.register(document.querySelector("script[data-worker]").dataset.worker).catch(()=>{}));})();
