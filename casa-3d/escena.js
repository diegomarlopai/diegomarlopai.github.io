(()=>{var zs="160";var Ha=1,zo=2,pn=3,Nn=0,gt=1,Mc=2;var jn=100;var Ns=204,Us=205;var Sc=0,ch=1,hh=2,In=0,uh=1,dh=2,ph=3,No=4,mh=5,fh=6;var Ec=300,Ai=301,Ri=302,Ds=303,Os=304,Ga=306,rr=1e3,fn=1001,Bs=1002,St=1003,Jo=1004;var Ja=1005;var jt=1006,gh=1007;var sa=1008;var Yn=1009;var Uo=1012,wc=1013,Cn=1014,Pn=1015,ar=1016,Tc=1017,Ac=1018,Zn=1020;var tn=1023;var Jn=1026,Ci=1027;var Rc=1029;var Cc=1031,Pc=1033,Ka=33776,$a=33777,Qa=33778,es=33779,Ko=35840,$o=35841,Qo=35842,el=35843,Lc=36196,tl=37492,nl=37496,il=37808,rl=37809,al=37810,sl=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,pl=37818,ml=37819,fl=37820,gl=37821,ts=36492,vl=36494,xl=36495;var _l=36284,yl=36285,bl=36286;var oa=2300,la=2301,ns=2302,Ml=2400,Sl=2401,El=2402;var Ic=3e3,Kn=3001;var nn="",Ke="srgb",xn="srgb-linear",Do="display-p3",ka="display-p3-linear",ca="linear",We="srgb",ha="rec709",ua="p3";var ii=7680;var Fs=35044;var wl="300 es",Hs=1035,Pi=2e3,da=2001,Un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var aa=Math.PI/180,Gs=180/Math.PI;function vn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(mt[255&r]+mt[r>>8&255]+mt[r>>16&255]+mt[r>>24&255]+"-"+mt[255&e]+mt[e>>8&255]+"-"+mt[e>>16&15|64]+mt[e>>24&255]+"-"+mt[63&t|128]+mt[t>>8&255]+"-"+mt[t>>16&255]+mt[t>>24&255]+mt[255&i]+mt[i>>8&255]+mt[i>>16&255]+mt[i>>24&255]).toLowerCase()}function ht(r,e,t){return Math.max(e,Math.min(t,r))}function vh(r,e){return(r%e+e)%e}function is(r,e,t){return(1-t)*r+t*e}function Tl(r){return(r&r-1)==0&&r!==0}function ks(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function gn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Fe(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var ue=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class r{constructor(e,t,i,n,a,s,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c)}set(e,t,i,n,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],g=n[0],m=n[3],S=n[6],x=n[1],v=n[4],P=n[7],w=n[2],E=n[5],A=n[8];return a[0]=s*g+o*x+l*w,a[3]=s*m+o*v+l*E,a[6]=s*S+o*P+l*A,a[1]=c*g+h*x+u*w,a[4]=c*m+h*v+u*E,a[7]=c*S+h*P+u*A,a[2]=d*g+p*x+f*w,a[5]=d*m+p*v+f*E,a[8]=d*S+p*P+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(n*c-h*i)*g,e[2]=(o*i-n*s)*g,e[3]=d*g,e[4]=(h*t-n*l)*g,e[5]=(n*a-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(s*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-n*c,n*l,-n*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rs.makeScale(e,t)),this}rotate(e){return this.premultiply(rs.makeRotation(-e)),this}translate(e,t){return this.premultiply(rs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rs=new Pe;function zc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function pa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function xh(){let r=pa("canvas");return r.style.display="block",r}var Al={};function Qi(r){r in Al||(Al[r]=!0,console.warn(r))}var Rl=new Pe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cl=new Pe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Tr={[xn]:{transfer:ca,primaries:ha,toReference:r=>r,fromReference:r=>r},[Ke]:{transfer:We,primaries:ha,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ka]:{transfer:ca,primaries:ua,toReference:r=>r.applyMatrix3(Cl),fromReference:r=>r.applyMatrix3(Rl)},[Do]:{transfer:We,primaries:ua,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Cl),fromReference:r=>r.applyMatrix3(Rl).convertLinearToSRGB()}},_h=new Set([xn,ka]),Oe={enabled:!0,_workingColorSpace:xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!_h.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Tr[e].toReference;return(0,Tr[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Tr[r].primaries},getTransfer:function(r){return r===nn?ca:Tr[r].transfer}};function wi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function as(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ri,ma=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ri===void 0&&(ri=pa("canvas")),ri.width=e.width,ri.height=e.height;let i=ri.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=255*wi(a[s]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*wi(t[i]/255)):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yh=0,fa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=vn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(ss(n[s].image)):a.push(ss(n[s]))}else a=ss(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function ss(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ma.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bh=0,Dt=class r extends Un{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,a=1006,s=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=vn(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Qi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Kn?Ke:nn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case Bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case Bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Qi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ke?Kn:Ic}set encoding(e){Qi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Kn?Ke:nn}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=Ec,Dt.DEFAULT_ANISOTROPY=1;var nt=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],S=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,P=(p+1)/2,w=(S+1)/2,E=(h+d)/4,A=(u+g)/4,U=(f+m)/4;return v>P&&v>w?v<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(v),n=E/i,a=A/i):P>w?P<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(P),i=E/n,a=U/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=A/a,n=U/a),this.set(i,n,a,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+S-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vs=class extends Un{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(Qi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Kn?Ke:nn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Dt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Vs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ga=class extends Dt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=St,this.minFilter=St,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends Dt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=St,this.minFilter=St,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=a[s+0],p=a[s+1],f=a[s+2],g=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,S=l*d+c*p+h*f+u*g,x=S>=0?1:-1,v=1-S*S;if(v>Number.EPSILON){let w=Math.sqrt(v),E=Math.atan2(w,S*x);m=Math.sin(m*E)/w,o=Math.sin(o*E)/w}let P=o*x;if(l=l*m+d*P,c=c*m+p*P,h=h*m+f*P,u=u*m+g*P,m===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=a[s],d=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(a/2),d=l(i/2),p=l(n/2),f=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-n)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+n*c-a*l,this._y=n*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-n*o,this._w=s*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+n*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=n,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(a),i*Math.cos(a),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*n-o*i),h=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=n+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return os.copy(this).projectOnVector(e),this.sub(os)}reflect(e){return this.sub(os.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},os=new N,Pl=new rn,Yt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,kt):kt.fromBufferAttribute(a,s),kt.applyMatrix4(e.matrixWorld),this.expandByPoint(kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ar.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ar.copy(i.boundingBox)),Ar.applyMatrix4(e.matrixWorld),this.union(Ar)}let n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,kt),kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vi),Rr.subVectors(this.max,Vi),ai.subVectors(e.a,Vi),si.subVectors(e.b,Vi),oi.subVectors(e.c,Vi),En.subVectors(si,ai),wn.subVectors(oi,si),Hn.subVectors(ai,oi);let t=[0,-En.z,En.y,0,-wn.z,wn.y,0,-Hn.z,Hn.y,En.z,0,-En.x,wn.z,0,-wn.x,Hn.z,0,-Hn.x,-En.y,En.x,0,-wn.y,wn.x,0,-Hn.y,Hn.x,0];return!!ls(t,ai,si,oi,Rr)&&(t=[1,0,0,0,1,0,0,0,1],!!ls(t,ai,si,oi,Rr)&&(Cr.crossVectors(En,wn),t=[Cr.x,Cr.y,Cr.z],ls(t,ai,si,oi,Rr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(kt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ln=[new N,new N,new N,new N,new N,new N,new N,new N],kt=new N,Ar=new Yt,ai=new N,si=new N,oi=new N,En=new N,wn=new N,Hn=new N,Vi=new N,Rr=new N,Cr=new N,Gn=new N;function ls(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){Gn.fromArray(r,a);let o=n.x*Math.abs(Gn.x)+n.y*Math.abs(Gn.y)+n.z*Math.abs(Gn.z),l=e.dot(Gn),c=t.dot(Gn),h=i.dot(Gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mh=new Yt,Wi=new N,cs=new N,Zt=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Mh.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);let t=Wi.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Wi,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(cs)),this.expandByPoint(Wi.copy(e.center).sub(cs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},cn=new N,hs=new N,Pr=new N,Tn=new N,us=new N,Lr=new N,ds=new N,Li=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cn.copy(this.origin).addScaledVector(this.direction,t),cn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){hs.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),Tn.copy(this.origin).sub(hs);let a=.5*e.distanceTo(t),s=-this.direction.dot(Pr),o=Tn.dot(this.direction),l=-Tn.dot(Pr),c=Tn.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*l-o,d=s*o-l,f=a*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(hs).addScaledVector(Pr,d),p}intersectSphere(e,t){cn.subVectors(e.center,this.origin);let i=cn.dot(this.direction),n=cn.dot(cn)-i*i,a=e.radius*e.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>n?null:((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,cn)!==null}intersectTriangle(e,t,i,n,a){us.subVectors(t,e),Lr.subVectors(i,e),ds.crossVectors(us,Lr);let s,o=this.direction.dot(ds);if(o>0){if(n)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Tn.subVectors(this.origin,e);let l=s*this.direction.dot(Lr.crossVectors(Tn,Lr));if(l<0)return null;let c=s*this.direction.dot(us.cross(Tn));if(c<0||l+c>o)return null;let h=-s*Tn.dot(ds);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class r{constructor(e,t,i,n,a,s,o,l,c,h,u,d,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c,h,u,d,p,f,g,m)}set(e,t,i,n,a,s,o,l,c,h,u,d,p,f,g,m){let S=this.elements;return S[0]=e,S[4]=t,S[8]=i,S[12]=n,S[1]=a,S[5]=s,S[9]=o,S[13]=l,S[2]=c,S[6]=h,S[10]=u,S[14]=d,S[3]=p,S[7]=f,S[11]=g,S[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/li.setFromMatrixColumn(e,0).length(),a=1/li.setFromMatrixColumn(e,1).length(),s=1/li.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-s*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=g-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=s*l,p=s*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sh,e,Eh)}lookAt(e,t,i){let n=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),An.crossVectors(i,Pt),An.lengthSq()===0&&(Math.abs(i.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),An.crossVectors(i,Pt)),An.normalize(),Ir.crossVectors(Pt,An),n[0]=An.x,n[4]=Ir.x,n[8]=Pt.x,n[1]=An.y,n[5]=Ir.y,n[9]=Pt.y,n[2]=An.z,n[6]=Ir.z,n[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],g=i[6],m=i[10],S=i[14],x=i[3],v=i[7],P=i[11],w=i[15],E=n[0],A=n[4],U=n[8],O=n[12],W=n[1],b=n[5],R=n[9],H=n[13],G=n[2],Z=n[6],X=n[10],J=n[14],Y=n[3],F=n[7],j=n[11],M=n[15];return a[0]=s*E+o*W+l*G+c*Y,a[4]=s*A+o*b+l*Z+c*F,a[8]=s*U+o*R+l*X+c*j,a[12]=s*O+o*H+l*J+c*M,a[1]=h*E+u*W+d*G+p*Y,a[5]=h*A+u*b+d*Z+p*F,a[9]=h*U+u*R+d*X+p*j,a[13]=h*O+u*H+d*J+p*M,a[2]=f*E+g*W+m*G+S*Y,a[6]=f*A+g*b+m*Z+S*F,a[10]=f*U+g*R+m*X+S*j,a[14]=f*O+g*H+m*J+S*M,a[3]=x*E+v*W+P*G+w*Y,a[7]=x*A+v*b+P*Z+w*F,a[11]=x*U+v*R+P*X+w*j,a[15]=x*O+v*H+P*J+w*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-n*c*u-a*o*d+i*c*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-n*s*p+n*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],S=e[15],x=u*m*c-g*d*c+g*l*p-o*m*p-u*l*S+o*d*S,v=f*d*c-h*m*c-f*l*p+s*m*p+h*l*S-s*d*S,P=h*g*c-f*u*c+f*o*p-s*g*p-h*o*S+s*u*S,w=f*u*l-h*g*l-f*o*d+s*g*d+h*o*m-s*u*m,E=t*x+i*v+n*P+a*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=x*A,e[1]=(g*d*a-u*m*a-g*n*p+i*m*p+u*n*S-i*d*S)*A,e[2]=(o*m*a-g*l*a+g*n*c-i*m*c-o*n*S+i*l*S)*A,e[3]=(u*l*a-o*d*a-u*n*c+i*d*c+o*n*p-i*l*p)*A,e[4]=v*A,e[5]=(h*m*a-f*d*a+f*n*p-t*m*p-h*n*S+t*d*S)*A,e[6]=(f*l*a-s*m*a-f*n*c+t*m*c+s*n*S-t*l*S)*A,e[7]=(s*d*a-h*l*a+h*n*c-t*d*c-s*n*p+t*l*p)*A,e[8]=P*A,e[9]=(f*u*a-h*g*a-f*i*p+t*g*p+h*i*S-t*u*S)*A,e[10]=(s*g*a-f*o*a+f*i*c-t*g*c-s*i*S+t*o*S)*A,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*A,e[12]=w*A,e[13]=(h*g*n-f*u*n+f*i*d-t*g*d-h*i*m+t*u*m)*A,e[14]=(f*o*n-s*g*n-f*i*l+t*g*l+s*i*m-t*o*m)*A,e[15]=(s*u*n-h*o*n+h*i*l-t*u*l-s*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,f=a*u,g=s*h,m=s*u,S=o*u,x=l*c,v=l*h,P=l*u,w=i.x,E=i.y,A=i.z;return n[0]=(1-(g+S))*w,n[1]=(p+P)*w,n[2]=(f-v)*w,n[3]=0,n[4]=(p-P)*E,n[5]=(1-(d+S))*E,n[6]=(m+x)*E,n[7]=0,n[8]=(f+v)*A,n[9]=(m-x)*A,n[10]=(1-(d+g))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,a=li.set(n[0],n[1],n[2]).length(),s=li.set(n[4],n[5],n[6]).length(),o=li.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),e.x=n[12],e.y=n[13],e.z=n[14],Vt.copy(this);let l=1/a,c=1/s,h=1/o;return Vt.elements[0]*=l,Vt.elements[1]*=l,Vt.elements[2]*=l,Vt.elements[4]*=c,Vt.elements[5]*=c,Vt.elements[6]*=c,Vt.elements[8]*=h,Vt.elements[9]*=h,Vt.elements[10]*=h,t.setFromRotationMatrix(Vt),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,n,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,f;if(o===Pi)p=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==da)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(s-a),d=(t+e)*c,p=(i+n)*h,f,g;if(o===Pi)f=(s+a)*u,g=-2*u;else{if(o!==da)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},li=new N,Vt=new we,Sh=new N(0,0,0),Eh=new N(1,1,1),An=new N,Ir=new N,Pt=new N,Ll=new we,Il=new rn,va=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ll,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Il.setFromEuler(this),this.setFromQuaternion(Il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};va.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},wh=0,zl=new N,ci=new rn,hn=new we,zr=new N,ji=new N,Th=new N,Ah=new rn,Nl=new N(1,0,0),Ul=new N(0,1,0),Dl=new N(0,0,1),Rh={type:"added"},Ch={type:"removed"},vt=class r extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new va,i=new rn,n=new N(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new we},normalMatrix:{value:new Pe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Dl,e)}translateOnAxis(e,t){return zl.copy(e).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Dl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zr.copy(e):zr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(ji,zr,this.up):hn.lookAt(zr,ji,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),ci.setFromRotationMatrix(hn),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Rh)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ch)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,e,Th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Ah,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++){let o=n[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};vt.DEFAULT_UP=new N(0,1,0),vt.DEFAULT_MATRIX_AUTO_UPDATE=!0,vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wt=new N,un=new N,ps=new N,dn=new N,hi=new N,ui=new N,Ol=new N,ms=new N,fs=new N,gs=new N,Nr=!1,Ln=class r{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Wt.subVectors(e,t),n.cross(Wt);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Wt.subVectors(n,t),un.subVectors(i,t),ps.subVectors(e,t);let s=Wt.dot(Wt),o=Wt.dot(un),l=Wt.dot(ps),c=un.dot(un),h=un.dot(ps),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,dn)!==null&&dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getUV(e,t,i,n,a,s,o,l){return Nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Nr=!0),this.getInterpolation(e,t,i,n,a,s,o,l)}static getInterpolation(e,t,i,n,a,s,o,l){return this.getBarycoord(e,t,i,n,dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,dn.x),l.addScaledVector(s,dn.y),l.addScaledVector(o,dn.z),l)}static isFrontFacing(e,t,i,n){return Wt.subVectors(i,t),un.subVectors(e,t),Wt.cross(un).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wt.subVectors(this.c,this.b),un.subVectors(this.a,this.b),.5*Wt.cross(un).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,a){return Nr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Nr=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}getInterpolation(e,t,i,n,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,s,o;hi.subVectors(n,i),ui.subVectors(a,i),ms.subVectors(e,i);let l=hi.dot(ms),c=ui.dot(ms);if(l<=0&&c<=0)return t.copy(i);fs.subVectors(e,n);let h=hi.dot(fs),u=ui.dot(fs);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(hi,s);gs.subVectors(e,a);let p=hi.dot(gs),f=ui.dot(gs);if(f>=0&&p<=f)return t.copy(a);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(ui,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Ol.subVectors(a,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(Ol,o);let S=1/(m+g+d);return s=g*S,o=d*S,t.copy(i).addScaledVector(hi,s).addScaledVector(ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function vs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Oe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Oe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Oe.workingColorSpace){if(e=vh(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=vs(s,a,e+1/3),this.g=vs(s,a,e),this.b=vs(s,a,e-1/3)}return Oe.toWorkingColorSpace(this,n),this}setStyle(e,t=Ke){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let i=Nc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return Oe.fromWorkingColorSpace(ft.copy(this),e),65536*Math.round(ht(255*ft.r,0,255))+256*Math.round(ht(255*ft.g,0,255))+Math.round(ht(255*ft.b,0,255))}getHexString(e=Ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.fromWorkingColorSpace(ft.copy(this),t);let i=ft.r,n=ft.g,a=ft.b,s=Math.max(i,n,a),o=Math.min(i,n,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(n-a)/u+(n<a?6:0);break;case n:l=(a-i)/u+2;break;case a:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(ft.copy(this),t),e.r=ft.r,e.g=ft.g,e.b=ft.b,e}getStyle(e=Ke){Oe.fromWorkingColorSpace(ft.copy(this),e);let t=ft.r,i=ft.g,n=ft.b;return e!==Ke?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Ur);let i=is(Rn.h,Ur.h,t),n=is(Rn.s,Ur.s,t),a=is(Rn.l,Ur.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ft=new Te;Te.NAMES=Nc;var Ph=0,Dn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=1,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ns,this.blendDst=Us,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ns&&(i.blendSrc=this.blendSrc),this.blendDst!==Us&&(i.blendDst=this.blendDst),this.blendEquation!==jn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ii&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ii&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ii&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$n=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Od=Lh();function Lh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var tt=new N,Dr=new ue,xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tt.fromBufferAttribute(this,t),tt.applyMatrix3(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tt.fromBufferAttribute(this,t),tt.applyMatrix4(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tt.fromBufferAttribute(this,t),tt.applyNormalMatrix(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tt.fromBufferAttribute(this,t),tt.transformDirection(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Fe(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),i=Fe(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),i=Fe(i,this.array),n=Fe(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=Fe(t,this.array),i=Fe(i,this.array),n=Fe(n,this.array),a=Fe(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fs&&(e.usage=this.usage),e}};var _a=class extends xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ya=class extends xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Me=class extends xt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Ih=0,Ut=new we,xs=new vt,di=new N,Lt=new Yt,Xi=new Yt,ct=new N,je=class r extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zc(e)?ya:_a)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Pe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ut.makeRotationFromQuaternion(e),this.applyMatrix4(Ut),this}rotateX(e){return Ut.makeRotationX(e),this.applyMatrix4(Ut),this}rotateY(e){return Ut.makeRotationY(e),this.applyMatrix4(Ut),this}rotateZ(e){return Ut.makeRotationZ(e),this.applyMatrix4(Ut),this}translate(e,t,i){return Ut.makeTranslation(e,t,i),this.applyMatrix4(Ut),this}scale(e,t,i){return Ut.makeScale(e,t,i),this.applyMatrix4(Ut),this}lookAt(e){return xs.lookAt(e),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Me(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];Lt.setFromBufferAttribute(a),this.morphTargetsRelative?(ct.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(ct),ct.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(ct)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let i=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(ct.addVectors(Lt.min,Xi.min),Lt.expandByPoint(ct),ct.addVectors(Lt.max,Xi.max),Lt.expandByPoint(ct)):(Lt.expandByPoint(Xi.min),Lt.expandByPoint(Xi.max))}Lt.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)ct.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(ct));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ct.fromBufferAttribute(o,c),l&&(di.fromBufferAttribute(e,c),ct.add(di)),n=Math.max(n,i.distanceToSquared(ct))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,a=t.normal.array,s=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let W=0;W<o;W++)c[W]=new N,h[W]=new N;let u=new N,d=new N,p=new N,f=new ue,g=new ue,m=new ue,S=new N,x=new N;function v(W,b,R){u.fromArray(n,3*W),d.fromArray(n,3*b),p.fromArray(n,3*R),f.fromArray(s,2*W),g.fromArray(s,2*b),m.fromArray(s,2*R),d.sub(u),p.sub(u),g.sub(f),m.sub(f);let H=1/(g.x*m.y-m.x*g.y);isFinite(H)&&(S.copy(d).multiplyScalar(m.y).addScaledVector(p,-g.y).multiplyScalar(H),x.copy(p).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(H),c[W].add(S),c[b].add(S),c[R].add(S),h[W].add(x),h[b].add(x),h[R].add(x))}let P=this.groups;P.length===0&&(P=[{start:0,count:i.length}]);for(let W=0,b=P.length;W<b;++W){let R=P[W],H=R.start;for(let G=H,Z=H+R.count;G<Z;G+=3)v(i[G+0],i[G+1],i[G+2])}let w=new N,E=new N,A=new N,U=new N;function O(W){A.fromArray(a,3*W),U.copy(A);let b=c[W];w.copy(b),w.sub(A.multiplyScalar(A.dot(b))).normalize(),E.crossVectors(U,b);let R=E.dot(h[W])<0?-1:1;l[4*W]=w.x,l[4*W+1]=w.y,l[4*W+2]=w.z,l[4*W+3]=R}for(let W=0,b=P.length;W<b;++W){let R=P[W],H=R.start;for(let G=H,Z=H+R.count;G<Z;G+=3)O(i[G+0]),O(i[G+1]),O(i[G+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new N,a=new N,s=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),a.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ct.fromBufferAttribute(e,t),ct.normalize(),e.setXYZ(t,ct.x,ct.y,ct.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let S=0;S<h;S++)d[f++]=c[p++]}return new xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bl=new we,kn=new Li,Or=new Zt,Fl=new N,pi=new N,mi=new N,fi=new N,_s=new N,Br=new N,Fr=new ue,Hr=new ue,Gr=new ue,Hl=new N,Gl=new N,kl=new N,kr=new N,Vr=new N,xe=class extends vt{constructor(e=new je,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(a&&o){Br.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(_s.fromBufferAttribute(u,e),s?Br.addScaledVector(_s,h):Br.addScaledVector(_s.sub(t),h))}t.add(Br)}return t}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(a),kn.copy(e.ray).recast(e.near),Or.containsPoint(kn.origin)===!1&&(kn.intersectSphere(Or,Fl)===null||kn.origin.distanceToSquared(Fl)>(e.far-e.near)**2))return;Bl.copy(a).invert(),kn.copy(e.ray).applyMatrix4(Bl),i.boundingBox!==null&&kn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,kn)}}_computeIntersections(e,t,i){let n,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,g=d.length;f<g;f++){let m=d[f],S=s[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)n=Wr(this,S,e,i,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)n=Wr(this,s,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(s))for(let f=0,g=d.length;f<g;f++){let m=d[f],S=s[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)n=Wr(this,S,e,i,c,h,u,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)n=Wr(this,s,e,i,c,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Wr(r,e,t,i,n,a,s,o,l,c){r.getVertexPosition(o,pi),r.getVertexPosition(l,mi),r.getVertexPosition(c,fi);let h=function(u,d,p,f,g,m,S,x){let v;if(v=d.side===gt?f.intersectTriangle(S,m,g,!0,x):f.intersectTriangle(g,m,S,d.side===Nn,x),v===null)return null;Vr.copy(x),Vr.applyMatrix4(u.matrixWorld);let P=p.ray.origin.distanceTo(Vr);return P<p.near||P>p.far?null:{distance:P,point:Vr.clone(),object:u}}(r,e,t,i,pi,mi,fi,kr);if(h){n&&(Fr.fromBufferAttribute(n,o),Hr.fromBufferAttribute(n,l),Gr.fromBufferAttribute(n,c),h.uv=Ln.getInterpolation(kr,pi,mi,fi,Fr,Hr,Gr,new ue)),a&&(Fr.fromBufferAttribute(a,o),Hr.fromBufferAttribute(a,l),Gr.fromBufferAttribute(a,c),h.uv1=Ln.getInterpolation(kr,pi,mi,fi,Fr,Hr,Gr,new ue),h.uv2=h.uv1),s&&(Hl.fromBufferAttribute(s,o),Gl.fromBufferAttribute(s,l),kl.fromBufferAttribute(s,c),h.normal=Ln.getInterpolation(kr,pi,mi,fi,Hl,Gl,kl,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Ln.getNormal(pi,mi,fi,u.normal),h.face=u}return h}var yn=class r extends je{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,S,x,v,P,w,E,A,U,O){let W=P/A,b=w/U,R=P/2,H=w/2,G=E/2,Z=A+1,X=U+1,J=0,Y=0,F=new N;for(let j=0;j<X;j++){let M=j*b-H;for(let I=0;I<Z;I++){let _=I*W-R;F[g]=_*x,F[m]=M*v,F[S]=G,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[S]=E>0?1:-1,h.push(F.x,F.y,F.z),u.push(I/A),u.push(1-j/U),J+=1}}for(let j=0;j<U;j++)for(let M=0;M<A;M++){let I=d+M+Z*j,_=d+M+Z*(j+1),y=d+(M+1)+Z*(j+1),C=d+(M+1)+Z*j;l.push(I,_,C),l.push(_,y,C),Y+=6}o.addGroup(p,Y,O),p+=Y,d+=J}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,n,s,2),f("x","z","y",1,-1,e,i,-t,n,s,3),f("x","y","z",1,-1,e,t,i,n,a,4),f("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ii(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Mt(r){let e={};for(let t=0;t<r.length;t++){let i=Ii(r[t]);for(let n in i)e[n]=i[n]}return e}function Uc(r){return r.getRenderTarget()===null?r.outputColorSpace:Oe.workingColorSpace}var zh={clone:Ii,merge:Mt},bn=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},sr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Et=class extends sr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Gs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*aa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Gs*Math.atan(Math.tan(.5*aa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*aa*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gi=-90,js=class extends vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Et(gi,1,e,t);n.layers=this.layers,this.add(n);let a=new Et(gi,1,e,t);a.layers=this.layers,this.add(a);let s=new Et(gi,1,e,t);s.layers=this.layers,this.add(s);let o=new Et(gi,1,e,t);o.layers=this.layers,this.add(o);let l=new Et(gi,1,e,t);l.layers=this.layers,this.add(l);let c=new Et(gi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==da)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,a),e.setRenderTarget(i,1,n),e.render(t,s),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ba=class extends Dt{constructor(e,t,i,n,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ai,i,n,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xs=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(Qi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Kn?Ke:nn),this.texture=new ba(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yn(5,5,5),a=new bn({name:"CubemapFromEquirect",uniforms:Ii(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gt,blending:0});a.uniforms.tEquirect.value=t;let s=new xe(n,a),o=t.minFilter;return t.minFilter===sa&&(t.minFilter=jt),new js(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,n){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}},ys=new N,Nh=new N,Uh=new Pe,mn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=ys.subVectors(i,t).cross(Nh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ys),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Uh.getNormalMatrix(e),n=this.coplanarPoint(ys).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vn=new Zt,jr=new N,zi=class{constructor(e=new mn,t=new mn,i=new mn,n=new mn,a=new mn,s=new mn){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],f=n[9],g=n[10],m=n[11],S=n[12],x=n[13],v=n[14],P=n[15];if(i[0].setComponents(l-a,d-c,m-p,P-S).normalize(),i[1].setComponents(l+a,d+c,m+p,P+S).normalize(),i[2].setComponents(l+s,d+h,m+f,P+x).normalize(),i[3].setComponents(l-s,d-h,m-f,P-x).normalize(),i[4].setComponents(l-o,d-u,m-g,P-v).normalize(),t===Pi)i[5].setComponents(l+o,d+u,m+g,P+v).normalize();else{if(t!==da)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(jr.x=n.normal.x>0?e.max.x:e.min.x,jr.y=n.normal.y>0?e.max.y:e.min.y,jr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dc(){let r=null,e=!1,t=null,i=null;function n(a,s){t(a,s),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Dh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);a&&(r.deleteBuffer(a.buffer),i.delete(n))},update:function(n,a){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);if(s===void 0)i.set(n,function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}(n,a));else if(s.version<n.version){if(s.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let g=d[p];t?r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}l.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(s.buffer,n,a),s.version=n.version}}}}var Ni=class r extends je{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let S=0;S<h;S++){let x=S*d-s;for(let v=0;v<c;v++){let P=v*u-a;f.push(P,-x,0),g.push(0,0,1),m.push(v/o),m.push(1-S/l)}}for(let S=0;S<l;S++)for(let x=0;x<o;x++){let v=x+c*S,P=x+c*(S+1),w=x+1+c*(S+1),E=x+1+c*S;p.push(v,P,E),p.push(P,w,E)}this.setIndex(p),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ae={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,lights_fragment_begin:`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sprite_frag:`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`},pe={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},en={basic:{uniforms:Mt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Mt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Mt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Mt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Mt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Mt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Mt([pe.points,pe.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Mt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Mt([pe.common,pe.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Mt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Mt([pe.sprite,pe.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Mt([pe.common,pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Mt([pe.lights,pe.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};en.physical={uniforms:Mt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Xr={r:0,b:0,g:0};function Oh(r,e,t,i,n,a,s){let o=new Te(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function f(g,m){g.getRGB(Xr,Uc(r)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,f(o,h)},render:function(g,m){let S=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?t:e).get(x)),x===null?f(o,h):x&&x.isColor&&(f(x,1),S=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ga)?(c===void 0&&(c=new xe(new yn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ii(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:gt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(x.colorSpace)!==We,u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new xe(new Ni(2,2),new bn({name:"BackgroundMaterial",uniforms:Ii(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(x.colorSpace)!==We,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function Bh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,o={},l=p(null),c=l,h=!1;function u(w){return i.isWebGL2?r.bindVertexArray(w):a.bindVertexArrayOES(w)}function d(w){return i.isWebGL2?r.deleteVertexArray(w):a.deleteVertexArrayOES(w)}function p(w){let E=[],A=[],U=[];for(let O=0;O<n;O++)E[O]=0,A[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:A,attributeDivisors:U,object:w,attributes:{},index:null}}function f(){let w=c.newAttributes;for(let E=0,A=w.length;E<A;E++)w[E]=0}function g(w){m(w,0)}function m(w,E){let A=c.newAttributes,U=c.enabledAttributes,O=c.attributeDivisors;A[w]=1,U[w]===0&&(r.enableVertexAttribArray(w),U[w]=1),O[w]!==E&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,E),O[w]=E)}function S(){let w=c.newAttributes,E=c.enabledAttributes;for(let A=0,U=E.length;A<U;A++)E[A]!==w[A]&&(r.disableVertexAttribArray(A),E[A]=0)}function x(w,E,A,U,O,W,b){b===!0?r.vertexAttribIPointer(w,E,A,O,W):r.vertexAttribPointer(w,E,A,U,O,W)}function v(){P(),h=!0,c!==l&&(c=l,u(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(w,E,A,U,O){let W=!1;if(s){let b=function(R,H,G){let Z=G.wireframe===!0,X=o[R.id];X===void 0&&(X={},o[R.id]=X);let J=X[H.id];J===void 0&&(J={},X[H.id]=J);let Y=J[Z];return Y===void 0&&(Y=p(i.isWebGL2?r.createVertexArray():a.createVertexArrayOES()),J[Z]=Y),Y}(U,A,E);c!==b&&(c=b,u(c.object)),W=function(R,H,G,Z){let X=c.attributes,J=H.attributes,Y=0,F=G.getAttributes();for(let j in F)if(F[j].location>=0){let M=X[j],I=J[j];if(I===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(I=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(I=R.instanceColor)),M===void 0||M.attribute!==I||I&&M.data!==I.data)return!0;Y++}return c.attributesNum!==Y||c.index!==Z}(w,U,A,O),W&&function(R,H,G,Z){let X={},J=H.attributes,Y=0,F=G.getAttributes();for(let j in F)if(F[j].location>=0){let M=J[j];M===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(M=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(M=R.instanceColor));let I={};I.attribute=M,M&&M.data&&(I.data=M.data),X[j]=I,Y++}c.attributes=X,c.attributesNum=Y,c.index=Z}(w,U,A,O)}else{let b=E.wireframe===!0;c.geometry===U.id&&c.program===A.id&&c.wireframe===b||(c.geometry=U.id,c.program=A.id,c.wireframe=b,W=!0)}O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,function(b,R,H,G){if(i.isWebGL2===!1&&(b.isInstancedMesh||G.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let Z=G.attributes,X=H.getAttributes(),J=R.defaultAttributeValues;for(let Y in X){let F=X[Y];if(F.location>=0){let j=Z[Y];if(j===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){let M=j.normalized,I=j.itemSize,_=t.get(j);if(_===void 0)continue;let y=_.buffer,C=_.type,k=_.bytesPerElement,L=i.isWebGL2===!0&&(C===r.INT||C===r.UNSIGNED_INT||j.gpuType===wc);if(j.isInterleavedBufferAttribute){let V=j.data,D=V.stride,B=j.offset;if(V.isInstancedInterleavedBuffer){for(let q=0;q<F.locationSize;q++)m(F.location+q,V.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<F.locationSize;q++)g(F.location+q);r.bindBuffer(r.ARRAY_BUFFER,y);for(let q=0;q<F.locationSize;q++)x(F.location+q,I/F.locationSize,C,M,D*k,(B+I/F.locationSize*q)*k,L)}else{if(j.isInstancedBufferAttribute){for(let V=0;V<F.locationSize;V++)m(F.location+V,j.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let V=0;V<F.locationSize;V++)g(F.location+V);r.bindBuffer(r.ARRAY_BUFFER,y);for(let V=0;V<F.locationSize;V++)x(F.location+V,I/F.locationSize,C,M,I*k,I/F.locationSize*V*k,L)}}else if(J!==void 0){let M=J[Y];if(M!==void 0)switch(M.length){case 2:r.vertexAttrib2fv(F.location,M);break;case 3:r.vertexAttrib3fv(F.location,M);break;case 4:r.vertexAttrib4fv(F.location,M);break;default:r.vertexAttrib1fv(F.location,M)}}}}S()}(w,E,A,U),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))},reset:v,resetDefaultState:P,dispose:function(){v();for(let w in o){let E=o[w];for(let A in E){let U=E[A];for(let O in U)d(U[O].object),delete U[O];delete E[A]}delete o[w]}},releaseStatesOfGeometry:function(w){if(o[w.id]===void 0)return;let E=o[w.id];for(let A in E){let U=E[A];for(let O in U)d(U[O].object),delete U[O];delete E[A]}delete o[w.id]},releaseStatesOfProgram:function(w){for(let E in o){let A=o[E];if(A[w.id]===void 0)continue;let U=A[w.id];for(let O in U)d(U[O].object),delete U[O];delete A[w.id]}},initAttributes:f,enableAttribute:g,disableUnusedAttributes:S}}function Fh(r,e,t,i){let n=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){r.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,a,1)}}}function Hh(r,e,t){let i;function n(P){if(P==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&r.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=n(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,v=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:S,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:x&&v,maxSamples:a?r.getParameter(r.MAX_SAMPLES):0}}function Gh(r){let e=this,t=null,i=0,n=!1,a=!1,s=new mn,o=new Pe,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=d;x!==f;++x,v+=4)s.copy(h[x]).applyMatrix4(S,o),s.normal.toArray(g,v),g[v+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||a&&!g)a?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}();else{let S=a?0:i,x=4*S,v=m.clippingState||null;l.value=v,v=c(p,u,x,d);for(let P=0;P!==x;++P)v[P]=t[P];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=S}}}function kh(r){let e=new WeakMap;function t(n,a){return a===Ds?n.mapping=Ai:a===Os&&(n.mapping=Ri),n}function i(n){let a=n.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(n){if(n&&n.isTexture){let a=n.mapping;if(a===Ds||a===Os){if(e.has(n))return t(e.get(n).texture,n.mapping);{let s=n.image;if(s&&s.height>0){let o=new Xs(s.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Ma=class extends sr{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,s=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vl=[.125,.215,.35,.446,.526,.582],qi=20,bs=new Ma,Wl=new Te,Ms=null,Ss=0,Es=0,Wn=(1+Math.sqrt(5))/2,vi=1/Wn,jl=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Wn,vi),new N(0,Wn,-vi),new N(vi,0,Wn),new N(-vi,0,Wn),new N(Wn,vi,0),new N(-Wn,vi,0)],Sa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Ms=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Es=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,n,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ms,Ss,Es),e.scissorTest=!1,qr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ai||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ms=this._renderer.getRenderTarget(),Ss=this._renderer.getActiveCubeFace(),Es=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ar,format:tn,colorSpace:xn,depthBuffer:!1},n=Xl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(s){let o=[],l=[],c=[],h=s,u=s-4+1+Vl.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>s-4?f=Vl[d-s+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,S=1+g,x=[m,m,S,m,S,S,m,m,S,S,m,S],v=6,P=6,w=3,E=2,A=1,U=new Float32Array(w*P*v),O=new Float32Array(E*P*v),W=new Float32Array(A*P*v);for(let R=0;R<v;R++){let H=R%3*2/3-1,G=R>2?0:-1,Z=[H,G,0,H+2/3,G,0,H+2/3,G+1,0,H,G,0,H+2/3,G+1,0,H,G+1,0];U.set(Z,w*P*R),O.set(x,E*P*R);let X=[R,R,R,R,R,R];W.set(X,A*P*R)}let b=new je;b.setAttribute("position",new xt(U,w)),b.setAttribute("uv",new xt(O,E)),b.setAttribute("faceIndex",new xt(W,A)),o.push(b),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(a)),this._blurMaterial=function(s,o,l){let c=new Float32Array(qi),h=new N(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(a,e,t)}return n}_compileMaterial(e){let t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,bs)}_sceneToCubeUV(e,t,i,n){let a=new Et(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Wl),l.toneMapping=In,l.autoClear=!1;let u=new $n({name:"PMREM.Background",side:gt,depthWrite:!1,depthTest:!1}),d=new xe(new yn,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Wl),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(a.up.set(0,s[g],0),a.lookAt(o[g],0,0)):m===1?(a.up.set(0,0,s[g]),a.lookAt(0,o[g],0)):(a.up.set(0,s[g],0),a.lookAt(0,0,o[g]));let S=this._cubeSize;qr(n,m*S,g>2?S:0,S,S),l.setRenderTarget(n),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Ai||e.mapping===Ri;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());let a=n?this._cubemapMaterial:this._equirectMaterial,s=new xe(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;qr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,bs)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=jl[(n-1)%jl.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,n,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,n,"latitudinal",a),this._halfBlur(s,e,i,i,n,"longitudinal",a)}_halfBlur(e,t,i,n,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new xe(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,f=a/p,g=isFinite(a)?1+Math.floor(3*f):qi;g>qi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],S=0;for(let P=0;P<qi;++P){let w=P/f,E=Math.exp(-w*w/2);m.push(E),P===0?S+=E:P<g&&(S+=2*E)}for(let P=0;P<m.length;P++)m[P]=m[P]/S;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let v=this._sizeLods[n];qr(t,3*v*(n>x-4?n-x+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,bs)}};function Xl(r,e,t){let i=new _n(r,e,t);return i.texture.mapping=Ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function ql(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yl(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Oo(){return`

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
	`}function Vh(r){let e=new WeakMap,t=null;function i(n){let a=n.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(n){if(n&&n.isTexture){let a=n.mapping,s=a===Ds||a===Os,o=a===Ai||a===Ri;if(s||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Sa(r)),l=s?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(s&&l&&l.height>0||o&&l&&function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u}(l)){t===null&&(t=new Sa(r));let c=s?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Wh(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function jh(r,e,t,i){let n={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete n[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,S=g.length;m<S;m+=3){let x=g[m+0],v=g[m+1],P=g[m+2];c.push(x,v,v,P,P,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,S=g.length/3-1;m<S;m+=3){let x=m+0,v=m+1,P=m+2;c.push(x,v,v,P,P,x)}}}let p=new(zc(c)?ya:_a)(c,1);p.version=d;let f=a.get(l);f&&e.remove(f),a.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",s),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Xh(r,e,t,i){let n=i.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(n)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,a,1)}}}function qh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Yh(r,e){return r[0]-e[0]}function Zh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function Jh(r,e,t){let i={},n=new Float32Array(8),a=new WeakMap,s=new nt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,f=a.get(c);if(f===void 0||f.count!==p){let H=function(){b.dispose(),a.delete(c),c.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let S=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,P=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],E=c.morphAttributes.color||[],A=0;S===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let U=c.attributes.position.count*A,O=1;U>e.maxTextureSize&&(O=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);let W=new Float32Array(U*O*4*p),b=new ga(W,U,O,p);b.type=Pn,b.needsUpdate=!0;let R=4*A;for(let G=0;G<p;G++){let Z=P[G],X=w[G],J=E[G],Y=U*O*4*G;for(let F=0;F<Z.count;F++){let j=F*R;S===!0&&(s.fromBufferAttribute(Z,F),W[Y+j+0]=s.x,W[Y+j+1]=s.y,W[Y+j+2]=s.z,W[Y+j+3]=0),x===!0&&(s.fromBufferAttribute(X,F),W[Y+j+4]=s.x,W[Y+j+5]=s.y,W[Y+j+6]=s.z,W[Y+j+7]=0),v===!0&&(s.fromBufferAttribute(J,F),W[Y+j+8]=s.x,W[Y+j+9]=s.y,W[Y+j+10]=s.z,W[Y+j+11]=J.itemSize===4?s.w:1)}}f={count:p,texture:b,size:new ue(U,O)},a.set(c,f),c.addEventListener("dispose",H)}let g=0;for(let S=0;S<u.length;S++)g+=u[S];let m=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=i[c.id];if(p===void 0||p.length!==d){p=[];for(let x=0;x<d;x++)p[x]=[x,0];i[c.id]=p}for(let x=0;x<d;x++){let v=p[x];v[0]=x,v[1]=u[x]}p.sort(Zh);for(let x=0;x<8;x++)x<d&&p[x][1]?(o[x][0]=p[x][0],o[x][1]=p[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Yh);let f=c.morphAttributes.position,g=c.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let v=o[x],P=v[0],w=v[1];P!==Number.MAX_SAFE_INTEGER&&w?(f&&c.getAttribute("morphTarget"+x)!==f[P]&&c.setAttribute("morphTarget"+x,f[P]),g&&c.getAttribute("morphNormal"+x)!==g[P]&&c.setAttribute("morphNormal"+x,g[P]),n[x]=w,m+=w):(f&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),g&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),n[x]=0)}let S=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",S),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function Kh(r,e,t,i){let n=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),n.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),n.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var Ea=class extends Dt{constructor(e,t,i,n,a,s,o,l,c,h){if((h=h!==void 0?h:Jn)!==Jn&&h!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Jn&&(i=Cn),i===void 0&&h===Ci&&(i=Zn),super(null,n,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:St,this.minFilter=l!==void 0?l:St,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oc=new Dt,Bc=new Ea(1,1);Bc.compareFunction=515;var Fc=new ga,Hc=new Ws,Gc=new ba,Zl=[],Jl=[],Kl=new Float32Array(16),$l=new Float32Array(9),Ql=new Float32Array(4);function Fi(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,a=Zl[n];if(a===void 0&&(a=new Float32Array(n),Zl[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function st(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ot(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Va(r,e){let t=Jl[e];t===void 0&&(t=new Int32Array(e),Jl[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function $h(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Qh(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(st(t,e))return;r.uniform2fv(this.addr,e),ot(t,e)}}function eu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(st(t,e))return;r.uniform3fv(this.addr,e),ot(t,e)}}function tu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(st(t,e))return;r.uniform4fv(this.addr,e),ot(t,e)}}function nu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(st(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ot(t,e)}else{if(st(t,i))return;Ql.set(i),r.uniformMatrix2fv(this.addr,!1,Ql),ot(t,i)}}function iu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(st(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ot(t,e)}else{if(st(t,i))return;$l.set(i),r.uniformMatrix3fv(this.addr,!1,$l),ot(t,i)}}function ru(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(st(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ot(t,e)}else{if(st(t,i))return;Kl.set(i),r.uniformMatrix4fv(this.addr,!1,Kl),ot(t,i)}}function au(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function su(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(st(t,e))return;r.uniform2iv(this.addr,e),ot(t,e)}}function ou(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(st(t,e))return;r.uniform3iv(this.addr,e),ot(t,e)}}function lu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(st(t,e))return;r.uniform4iv(this.addr,e),ot(t,e)}}function cu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(st(t,e))return;r.uniform2uiv(this.addr,e),ot(t,e)}}function uu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(st(t,e))return;r.uniform3uiv(this.addr,e),ot(t,e)}}function du(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(st(t,e))return;r.uniform4uiv(this.addr,e),ot(t,e)}}function pu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a=this.type===r.SAMPLER_2D_SHADOW?Bc:Oc;t.setTexture2D(e||a,n)}function mu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Hc,n)}function fu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Gc,n)}function gu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Fc,n)}function vu(r,e){r.uniform1fv(this.addr,e)}function xu(r,e){let t=Fi(e,this.size,2);r.uniform2fv(this.addr,t)}function _u(r,e){let t=Fi(e,this.size,3);r.uniform3fv(this.addr,t)}function yu(r,e){let t=Fi(e,this.size,4);r.uniform4fv(this.addr,t)}function bu(r,e){let t=Fi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Mu(r,e){let t=Fi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Su(r,e){let t=Fi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Eu(r,e){r.uniform1iv(this.addr,e)}function wu(r,e){r.uniform2iv(this.addr,e)}function Tu(r,e){r.uniform3iv(this.addr,e)}function Au(r,e){r.uniform4iv(this.addr,e)}function Ru(r,e){r.uniform1uiv(this.addr,e)}function Cu(r,e){r.uniform2uiv(this.addr,e)}function Pu(r,e){r.uniform3uiv(this.addr,e)}function Lu(r,e){r.uniform4uiv(this.addr,e)}function Iu(r,e,t){let i=this.cache,n=e.length,a=Va(t,n);st(i,a)||(r.uniform1iv(this.addr,a),ot(i,a));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||Oc,a[s])}function zu(r,e,t){let i=this.cache,n=e.length,a=Va(t,n);st(i,a)||(r.uniform1iv(this.addr,a),ot(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Hc,a[s])}function Nu(r,e,t){let i=this.cache,n=e.length,a=Va(t,n);st(i,a)||(r.uniform1iv(this.addr,a),ot(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Gc,a[s])}function Uu(r,e,t){let i=this.cache,n=e.length,a=Va(t,n);st(i,a)||(r.uniform1iv(this.addr,a),ot(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Fc,a[s])}var qs=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=function(n){switch(n){case 5126:return $h;case 35664:return Qh;case 35665:return eu;case 35666:return tu;case 35674:return nu;case 35675:return iu;case 35676:return ru;case 5124:case 35670:return au;case 35667:case 35671:return su;case 35668:case 35672:return ou;case 35669:case 35673:return lu;case 5125:return cu;case 36294:return hu;case 36295:return uu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return pu;case 35679:case 36299:case 36307:return mu;case 35680:case 36300:case 36308:case 36293:return fu;case 36289:case 36303:case 36311:case 36292:return gu}}(t.type)}},Ys=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(n){switch(n){case 5126:return vu;case 35664:return xu;case 35665:return _u;case 35666:return yu;case 35674:return bu;case 35675:return Mu;case 35676:return Su;case 5124:case 35670:return Eu;case 35667:case 35671:return wu;case 35668:case 35672:return Tu;case 35669:case 35673:return Au;case 5125:return Ru;case 36294:return Cu;case 36295:return Pu;case 36296:return Lu;case 35678:case 36198:case 36298:case 36306:case 35682:return Iu;case 35679:case 36299:case 36307:return zu;case 35680:case 36300:case 36308:case 36293:return Nu;case 36289:case 36303:case 36311:case 36292:return Uu}}(t.type)}},Zs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(e,t[o.id],i)}}},ws=/(\w+)(\])?(\[|\.)?/g;function ec(r,e){r.seq.push(e),r.map[e.id]=e}function Du(r,e,t){let i=r.name,n=i.length;for(ws.lastIndex=0;;){let a=ws.exec(i),s=ws.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===n){ec(t,c===void 0?new qs(o,r,e):new Ys(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Zs(o),ec(t,h)),t=h}}}var Ti=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let a=e.getActiveUniform(t,n);Du(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function tc(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Ou=37297,Bu=0;function nc(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(e),s)}return n}function Fu(r,e){let t=function(i){let n=Oe.getPrimaries(Oe.workingColorSpace),a=Oe.getPrimaries(i),s;switch(n===a?s="":n===ua&&a===ha?s="LinearDisplayP3ToLinearSRGB":n===ha&&a===ua&&(s="LinearSRGBToLinearDisplayP3"),i){case xn:case ka:return[s,"LinearTransferOETF"];case Ke:case Do:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}}(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Hu(r,e){let t;switch(e){case uh:t="Linear";break;case dh:t="Reinhard";break;case ph:t="OptimizedCineon";break;case No:t="ACESFilmic";break;case fh:t="AgX";break;case mh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function xi(r){return r!==""}function ic(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Js(r){return r.replace(Gu,Vu)}var ku=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Vu(r,e){let t=Ae[e];if(t===void 0){let i=ku.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Js(t)}var Wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ac(r){return r.replace(Wu,ju)}function ju(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function sc(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xu(r,e,t,i){let n=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=function(R){let H="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Ha?H="SHADOWMAP_TYPE_PCF":R.shadowMapType===zo?H="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===pn&&(H="SHADOWMAP_TYPE_VSM"),H}(t),c=function(R){let H="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case Ai:case Ri:H="ENVMAP_TYPE_CUBE";break;case Ga:H="ENVMAP_TYPE_CUBE_UV"}return H}(t),h=function(R){let H="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===Ri&&(H="ENVMAP_MODE_REFRACTION"),H}(t),u=function(R){let H="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Sc:H="ENVMAP_BLENDING_MULTIPLY";break;case ch:H="ENVMAP_BLENDING_MIX";break;case hh:H="ENVMAP_BLENDING_ADD"}return H}(t),d=function(R){let H=R.envMapCubeUVHeight;if(H===null)return null;let G=Math.log2(H)-2,Z=1/H;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:Z,maxMip:G}}(t),p=t.isWebGL2?"":function(R){return[R.extensionDerivatives||R.envMapCubeUVHeight||R.bumpMap||R.normalMapTangentSpace||R.clearcoatNormalMap||R.flatShading||R.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(R.extensionFragDepth||R.logarithmicDepthBuffer)&&R.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",R.extensionDrawBuffers&&R.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(R.extensionShaderTextureLOD||R.envMap||R.transmission)&&R.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(xi).join(`
`)}(t),f=function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(xi).join(`
`)}(t),g=function(R){let H=[];for(let G in R){let Z=R[G];Z!==!1&&H.push("#define "+G+" "+Z)}return H.join(`
`)}(a),m=n.createProgram(),S,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xi).join(`
`),S.length>0&&(S+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xi).join(`
`),x.length>0&&(x+=`
`)):(S=[sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xi).join(`
`),x=[p,sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Ae.tonemapping_pars_fragment:"",t.toneMapping!==In?Hu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Fu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xi).join(`
`)),s=Js(s),s=ic(s,t),s=rc(s,t),o=Js(o),o=ic(o,t),o=rc(o,t),s=ac(s),o=ac(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,S=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let P=v+S+s,w=v+x+o,E=tc(n,n.VERTEX_SHADER,P),A=tc(n,n.FRAGMENT_SHADER,w);function U(R){if(r.debug.checkShaderErrors){let H=n.getProgramInfoLog(m).trim(),G=n.getShaderInfoLog(E).trim(),Z=n.getShaderInfoLog(A).trim(),X=!0,J=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,E,A);else{let Y=nc(n,E,"vertex"),F=nc(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+Y+`
`+F)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):G!==""&&Z!==""||(J=!1);J&&(R.diagnostics={runnable:X,programLog:H,vertexShader:{log:G,prefix:S},fragmentShader:{log:Z,prefix:x}})}n.deleteShader(E),n.deleteShader(A),O=new Ti(n,m),W=function(H,G){let Z={},X=H.getProgramParameter(G,H.ACTIVE_ATTRIBUTES);for(let J=0;J<X;J++){let Y=H.getActiveAttrib(G,J),F=Y.name,j=1;Y.type===H.FLOAT_MAT2&&(j=2),Y.type===H.FLOAT_MAT3&&(j=3),Y.type===H.FLOAT_MAT4&&(j=4),Z[F]={type:Y.type,location:H.getAttribLocation(G,F),locationSize:j}}return Z}(n,m)}let O,W;n.attachShader(m,E),n.attachShader(m,A),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return O===void 0&&U(this),O},this.getAttributes=function(){return W===void 0&&U(this),W};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(m,Ou)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bu++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=A,this}var qu=0,Ks=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $s(e),t.set(e,i)),i}},$s=class{constructor(e){this.id=qu++,this.code=e,this.usedTimes=0}};function Yu(r,e,t,i,n,a,s){let o=new xa,l=new Ks,c=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,S,x,v,P){let w=v.fog,E=P.geometry,A=m.isMeshStandardMaterial?v.environment:null,U=(m.isMeshStandardMaterial?t:e).get(m.envMap||A),O=U&&U.mapping===Ga?U.image.height:null,W=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let b=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,R=b!==void 0?b.length:0,H,G,Z,X,J=0;if(E.morphAttributes.position!==void 0&&(J=1),E.morphAttributes.normal!==void 0&&(J=2),E.morphAttributes.color!==void 0&&(J=3),W){let Be=en[W];H=Be.vertexShader,G=Be.fragmentShader}else H=m.vertexShader,G=m.fragmentShader,l.update(m),Z=l.getVertexShaderID(m),X=l.getFragmentShaderID(m);let Y=r.getRenderTarget(),F=P.isInstancedMesh===!0,j=P.isBatchedMesh===!0,M=!!m.map,I=!!m.matcap,_=!!U,y=!!m.aoMap,C=!!m.lightMap,k=!!m.bumpMap,L=!!m.normalMap,V=!!m.displacementMap,D=!!m.emissiveMap,B=!!m.metalnessMap,q=!!m.roughnessMap,Q=m.anisotropy>0,ee=m.clearcoat>0,T=m.iridescence>0,ne=m.sheen>0,K=m.transmission>0,$=Q&&!!m.anisotropyMap,ae=ee&&!!m.clearcoatMap,oe=ee&&!!m.clearcoatNormalMap,le=ee&&!!m.clearcoatRoughnessMap,de=T&&!!m.iridescenceMap,me=T&&!!m.iridescenceThicknessMap,he=ne&&!!m.sheenColorMap,ge=ne&&!!m.sheenRoughnessMap,_e=!!m.specularMap,He=!!m.specularColorMap,ve=!!m.specularIntensityMap,Re=K&&!!m.transmissionMap,Se=K&&!!m.thicknessMap,ni=!!m.gradientMap,Sn=!!m.alphaMap,lt=m.alphaTest>0,Ge=!!m.alphaHash,Xe=!!m.extensions,it=!!E.attributes.uv1,te=!!E.attributes.uv2,et=!!E.attributes.uv3,rt=In;return m.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(rt=r.toneMapping)),{isWebGL2:h,shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:H,fragmentShader:G,defines:m.defines,customVertexShaderID:Z,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:j,instancing:F,instancingColor:F&&P.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:xn,map:M,matcap:I,envMap:_,envMapMode:_&&U.mapping,envMapCubeUVHeight:O,aoMap:y,lightMap:C,bumpMap:k,normalMap:L,displacementMap:d&&V,emissiveMap:D,normalMapObjectSpace:L&&m.normalMapType===1,normalMapTangentSpace:L&&m.normalMapType===0,metalnessMap:B,roughnessMap:q,anisotropy:Q,anisotropyMap:$,clearcoat:ee,clearcoatMap:ae,clearcoatNormalMap:oe,clearcoatRoughnessMap:le,iridescence:T,iridescenceMap:de,iridescenceThicknessMap:me,sheen:ne,sheenColorMap:he,sheenRoughnessMap:ge,specularMap:_e,specularColorMap:He,specularIntensityMap:ve,transmission:K,transmissionMap:Re,thicknessMap:Se,gradientMap:ni,opaque:m.transparent===!1&&m.blending===1,alphaMap:Sn,alphaTest:lt,alphaHash:Ge,combine:m.combine,mapUv:M&&g(m.map.channel),aoMapUv:y&&g(m.aoMap.channel),lightMapUv:C&&g(m.lightMap.channel),bumpMapUv:k&&g(m.bumpMap.channel),normalMapUv:L&&g(m.normalMap.channel),displacementMapUv:V&&g(m.displacementMap.channel),emissiveMapUv:D&&g(m.emissiveMap.channel),metalnessMapUv:B&&g(m.metalnessMap.channel),roughnessMapUv:q&&g(m.roughnessMap.channel),anisotropyMapUv:$&&g(m.anisotropyMap.channel),clearcoatMapUv:ae&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(m.sheenRoughnessMap.channel),specularMapUv:_e&&g(m.specularMap.channel),specularColorMapUv:He&&g(m.specularColorMap.channel),specularIntensityMapUv:ve&&g(m.specularIntensityMap.channel),transmissionMapUv:Re&&g(m.transmissionMap.channel),thicknessMapUv:Se&&g(m.thicknessMap.channel),alphaMapUv:Sn&&g(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(L||Q),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,vertexUv1s:it,vertexUv2s:te,vertexUv3s:et,pointsUvs:P.isPoints===!0&&!!E.attributes.uv&&(M||Sn),fog:!!w,useFog:m.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:P.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:rt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:M&&m.map.isVideoTexture===!0&&Oe.getTransfer(m.map.colorSpace)===We,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===gt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Xe&&m.extensions.derivatives===!0,extensionFragDepth:Xe&&m.extensions.fragDepth===!0,extensionDrawBuffers:Xe&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Xe&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Xe&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)S.push(x),S.push(m.defines[x]);return m.isRawShaderMaterial===!1&&(function(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}(S,m),function(x,v){o.disableAll(),v.isWebGL2&&o.enable(0),v.supportsVertexTextures&&o.enable(1),v.instancing&&o.enable(2),v.instancingColor&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.skinning&&o.enable(4),v.morphTargets&&o.enable(5),v.morphNormals&&o.enable(6),v.morphColors&&o.enable(7),v.premultipliedAlpha&&o.enable(8),v.shadowMapEnabled&&o.enable(9),v.useLegacyLights&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),x.push(o.mask)}(S,m),S.push(r.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()},getUniforms:function(m){let S=f[m.type],x;if(S){let v=en[S];x=zh.clone(v.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,S){let x;for(let v=0,P=c.length;v<P;v++){let w=c[v];if(w.cacheKey===S){x=w,++x.usedTimes;break}}return x===void 0&&(x=new Xu(r,S,m,a),c.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Zu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Ju(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function oc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function lc(){let r=[],e=0,t=[],i=[],n=[];function a(s,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},r[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=r.length;s<o;s++){let l=r[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Ju),i.length>1&&i.sort(o||oc),n.length>1&&n.sort(o||oc)}}}function Ku(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new lc,r.set(e,[n])):t>=i.length?(n=new lc,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function $u(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Te};break;case"SpotLight":t={position:new N,direction:new N,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new N,halfWidth:new N,halfHeight:new N}}return r[e.id]=t,t}}}var Qu=0;function ed(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function td(r,e){let t=new $u,i=function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let a=new N,s=new we,o=new we;return{setup:function(l,c){let h=0,u=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let p=0,f=0,g=0,m=0,S=0,x=0,v=0,P=0,w=0,E=0,A=0;l.sort(ed);let U=c===!0?Math.PI:1;for(let W=0,b=l.length;W<b;W++){let R=l[W],H=R.color,G=R.intensity,Z=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=H.r*G*U,u+=H.g*G*U,d+=H.b*G*U;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],G);A++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity*U),R.castShadow){let Y=R.shadow,F=i.get(R);F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=R.shadow.matrix,x++}n.directional[p]=J,p++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(H).multiplyScalar(G*U),J.distance=Z,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[g]=J;let Y=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Y.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[g]=Y.matrix,R.castShadow){let F=i.get(R);F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=X,P++}g++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(H).multiplyScalar(G),J.halfWidth.set(.5*R.width,0,0),J.halfHeight.set(0,.5*R.height,0),n.rectArea[m]=J,m++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity*U),J.distance=R.distance,J.decay=R.decay,R.castShadow){let Y=R.shadow,F=i.get(R);F.shadowBias=Y.bias,F.shadowNormalBias=Y.normalBias,F.shadowRadius=Y.radius,F.shadowMapSize=Y.mapSize,F.shadowCameraNear=Y.camera.near,F.shadowCameraFar=Y.camera.far,n.pointShadow[f]=F,n.pointShadowMap[f]=X,n.pointShadowMatrix[f]=R.shadow.matrix,v++}n.point[f]=J,f++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(G*U),J.groundColor.copy(R.groundColor).multiplyScalar(G*U),n.hemi[S]=J,S++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let O=n.hash;O.directionalLength===p&&O.pointLength===f&&O.spotLength===g&&O.rectAreaLength===m&&O.hemiLength===S&&O.numDirectionalShadows===x&&O.numPointShadows===v&&O.numSpotShadows===P&&O.numSpotMaps===w&&O.numLightProbes===A||(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=f,n.hemi.length=S,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=P,n.spotShadowMap.length=P,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=P+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,O.directionalLength=p,O.pointLength=f,O.spotLength=g,O.rectAreaLength=m,O.hemiLength=S,O.numDirectionalShadows=x,O.numPointShadows=v,O.numSpotShadows=P,O.numSpotMaps=w,O.numLightProbes=A,n.version=Qu++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,f=0,g=c.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){let x=l[m];if(x.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(g),h++}else if(x.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(x.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(.5*x.width,0,0),v.halfHeight.set(0,.5*x.height,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let v=n.hemi[f];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),f++}}},state:n}}function cc(r,e){let t=new td(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){n.push(a)}}}function nd(r,e){let t=new WeakMap;return{get:function(i,n=0){let a=t.get(i),s;return a===void 0?(s=new cc(r,e),t.set(i,[s])):n>=a.length?(s=new cc(r,e),a.push(s)):s=a[n],s},dispose:function(){t=new WeakMap}}}var Qs=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function id(r,e,t){let i=new zi,n=new ue,a=new ue,s=new nt,o=new Qs({depthPacking:3201}),l=new eo,c={},h=t.maxTextureSize,u={[Nn]:gt,[gt]:Nn,2:2},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new je;f.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let S=this.type;function x(E,A){let U=e.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _n(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,U,d,g,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,U,p,g,null)}function v(E,A,U,O){let W=null,b=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(b!==void 0)W=b;else if(W=U.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let R=W.uuid,H=A.uuid,G=c[R];G===void 0&&(G={},c[R]=G);let Z=G[H];Z===void 0&&(Z=W.clone(),G[H]=Z,A.addEventListener("dispose",w)),W=Z}return W.visible=A.visible,W.wireframe=A.wireframe,W.side=O===pn?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],W.alphaMap=A.alphaMap,W.alphaTest=A.alphaTest,W.map=A.map,W.clipShadows=A.clipShadows,W.clippingPlanes=A.clippingPlanes,W.clipIntersection=A.clipIntersection,W.displacementMap=A.displacementMap,W.displacementScale=A.displacementScale,W.displacementBias=A.displacementBias,W.wireframeLinewidth=A.wireframeLinewidth,W.linewidth=A.linewidth,U.isPointLight===!0&&W.isMeshDistanceMaterial===!0&&(r.properties.get(W).light=U),W}function P(E,A,U,O,W){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&W===pn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let R=e.update(E),H=E.material;if(Array.isArray(H)){let G=R.groups;for(let Z=0,X=G.length;Z<X;Z++){let J=G[Z],Y=H[J.materialIndex];if(Y&&Y.visible){let F=v(E,Y,O,W);E.onBeforeShadow(r,E,A,U,R,F,J),r.renderBufferDirect(U,null,R,F,E,J),E.onAfterShadow(r,E,A,U,R,F,J)}}}else if(H.visible){let G=v(E,H,O,W);E.onBeforeShadow(r,E,A,U,R,G,null),r.renderBufferDirect(U,null,R,G,E,null),E.onAfterShadow(r,E,A,U,R,G,null)}}let b=E.children;for(let R=0,H=b.length;R<H;R++)P(b[R],A,U,O,W)}function w(E){E.target.removeEventListener("dispose",w);for(let A in c){let U=c[A],O=E.target.uuid;O in U&&(U[O].dispose(),delete U[O])}}this.render=function(E,A,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let O=r.getRenderTarget(),W=r.getActiveCubeFace(),b=r.getActiveMipmapLevel(),R=r.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let H=S!==pn&&this.type===pn,G=S===pn&&this.type!==pn;for(let Z=0,X=E.length;Z<X;Z++){let J=E[Z],Y=J.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let F=Y.getFrameExtents();if(n.multiply(F),a.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/F.x),n.x=a.x*F.x,Y.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/F.y),n.y=a.y*F.y,Y.mapSize.y=a.y)),Y.map===null||H===!0||G===!0){let M=this.type!==pn?{minFilter:St,magFilter:St}:{};Y.map!==null&&Y.map.dispose(),Y.map=new _n(n.x,n.y,M),Y.map.texture.name=J.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let j=Y.getViewportCount();for(let M=0;M<j;M++){let I=Y.getViewport(M);s.set(a.x*I.x,a.y*I.y,a.x*I.z,a.y*I.w),R.viewport(s),Y.updateMatrices(J,M),i=Y.getFrustum(),P(A,U,Y.camera,J,this.type)}Y.isPointLightShadow!==!0&&this.type===pn&&x(Y,U),Y.needsUpdate=!1}S=this.type,m.needsUpdate=!1,r.setRenderTarget(O,W,b)}}function rd(r,e,t){let i=t.isWebGL2,n=new function(){let T=!1,ne=new nt,K=null,$=new nt(0,0,0,0);return{setMask:function(ae){K===ae||T||(r.colorMask(ae,ae,ae,ae),K=ae)},setLocked:function(ae){T=ae},setClear:function(ae,oe,le,de,me){me===!0&&(ae*=de,oe*=de,le*=de),ne.set(ae,oe,le,de),$.equals(ne)===!1&&(r.clearColor(ae,oe,le,de),$.copy(ne))},reset:function(){T=!1,K=null,$.set(-1,0,0,0)}}},a=new function(){let T=!1,ne=null,K=null,$=null;return{setTest:function(ae){ae?k(r.DEPTH_TEST):L(r.DEPTH_TEST)},setMask:function(ae){ne===ae||T||(r.depthMask(ae),ne=ae)},setFunc:function(ae){if(K!==ae){switch(ae){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}K=ae}},setLocked:function(ae){T=ae},setClear:function(ae){$!==ae&&(r.clearDepth(ae),$=ae)},reset:function(){T=!1,ne=null,K=null,$=null}}},s=new function(){let T=!1,ne=null,K=null,$=null,ae=null,oe=null,le=null,de=null,me=null;return{setTest:function(he){T||(he?k(r.STENCIL_TEST):L(r.STENCIL_TEST))},setMask:function(he){ne===he||T||(r.stencilMask(he),ne=he)},setFunc:function(he,ge,_e){K===he&&$===ge&&ae===_e||(r.stencilFunc(he,ge,_e),K=he,$=ge,ae=_e)},setOp:function(he,ge,_e){oe===he&&le===ge&&de===_e||(r.stencilOp(he,ge,_e),oe=he,le=ge,de=_e)},setLocked:function(he){T=he},setClear:function(he){me!==he&&(r.clearStencil(he),me=he)},reset:function(){T=!1,ne=null,K=null,$=null,ae=null,oe=null,le=null,de=null,me=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,S=null,x=null,v=null,P=null,w=null,E=new Te(0,0,0),A=0,U=!1,O=null,W=null,b=null,R=null,H=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,X=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(J)[1]),Z=X>=1):J.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Z=X>=2);let Y=null,F={},j=r.getParameter(r.SCISSOR_BOX),M=r.getParameter(r.VIEWPORT),I=new nt().fromArray(j),_=new nt().fromArray(M);function y(T,ne,K,$){let ae=new Uint8Array(4),oe=r.createTexture();r.bindTexture(T,oe),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let le=0;le<K;le++)!i||T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY?r.texImage2D(ne+le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ae):r.texImage3D(ne,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,ae);return oe}let C={};function k(T){c[T]!==!0&&(r.enable(T),c[T]=!0)}function L(T){c[T]!==!1&&(r.disable(T),c[T]=!1)}C[r.TEXTURE_2D]=y(r.TEXTURE_2D,r.TEXTURE_2D,1),C[r.TEXTURE_CUBE_MAP]=y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(C[r.TEXTURE_2D_ARRAY]=y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),C[r.TEXTURE_3D]=y(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),a.setClear(1),s.setClear(0),k(r.DEPTH_TEST),a.setFunc(3),q(!1),Q(1),k(r.CULL_FACE),B(0);let V={[jn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)V[103]=r.MIN,V[104]=r.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(V[103]=T.MIN_EXT,V[104]=T.MAX_EXT)}let D={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Ns]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[Us]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function B(T,ne,K,$,ae,oe,le,de,me,he){if(T!==0){if(f===!1&&(k(r.BLEND),f=!0),T===5)ae=ae||ne,oe=oe||K,le=le||$,ne===m&&ae===v||(r.blendEquationSeparate(V[ne],V[ae]),m=ne,v=ae),K===S&&$===x&&oe===P&&le===w||(r.blendFuncSeparate(D[K],D[$],D[oe],D[le]),S=K,x=$,P=oe,w=le),de.equals(E)!==!1&&me===A||(r.blendColor(de.r,de.g,de.b,me),E.copy(de),A=me),g=T,U=!1;else if(T!==g||he!==U){if(m===jn&&v===jn||(r.blendEquation(r.FUNC_ADD),m=jn,v=jn),he)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}S=null,x=null,P=null,w=null,E.set(0,0,0),A=0,g=T,U=he}}else f===!0&&(L(r.BLEND),f=!1)}function q(T){O!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),O=T)}function Q(T){T!==0?(k(r.CULL_FACE),T!==W&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):L(r.CULL_FACE),W=T}function ee(T,ne,K){T?(k(r.POLYGON_OFFSET_FILL),R===ne&&H===K||(r.polygonOffset(ne,K),R=ne,H=K)):L(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:a,stencil:s},enable:k,disable:L,bindFramebuffer:function(T,ne){return h[T]!==ne&&(r.bindFramebuffer(T,ne),h[T]=ne,i&&(T===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ne),T===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ne)),!0)},drawBuffers:function(T,ne){let K=d,$=!1;if(T)if(K=u.get(ne),K===void 0&&(K=[],u.set(ne,K)),T.isWebGLMultipleRenderTargets){let ae=T.texture;if(K.length!==ae.length||K[0]!==r.COLOR_ATTACHMENT0){for(let oe=0,le=ae.length;oe<le;oe++)K[oe]=r.COLOR_ATTACHMENT0+oe;K.length=ae.length,$=!0}}else K[0]!==r.COLOR_ATTACHMENT0&&(K[0]=r.COLOR_ATTACHMENT0,$=!0);else K[0]!==r.BACK&&(K[0]=r.BACK,$=!0);$&&(t.isWebGL2?r.drawBuffers(K):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(K))},useProgram:function(T){return p!==T&&(r.useProgram(T),p=T,!0)},setBlending:B,setMaterial:function(T,ne){T.side===2?L(r.CULL_FACE):k(r.CULL_FACE);let K=T.side===gt;ne&&(K=!K),q(K),T.blending===1&&T.transparent===!1?B(0):B(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),n.setMask(T.colorWrite);let $=T.stencilWrite;s.setTest($),$&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ee(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?k(r.SAMPLE_ALPHA_TO_COVERAGE):L(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:q,setCullFace:Q,setLineWidth:function(T){T!==b&&(Z&&r.lineWidth(T),b=T)},setPolygonOffset:ee,setScissorTest:function(T){T?k(r.SCISSOR_TEST):L(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+G-1),Y!==T&&(r.activeTexture(T),Y=T)},bindTexture:function(T,ne,K){K===void 0&&(K=Y===null?r.TEXTURE0+G-1:Y);let $=F[K];$===void 0&&($={type:void 0,texture:void 0},F[K]=$),$.type===T&&$.texture===ne||(Y!==K&&(r.activeTexture(K),Y=K),r.bindTexture(T,ne||C[T]),$.type=T,$.texture=ne)},unbindTexture:function(){let T=F[Y];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,ne){let K=l.get(ne);K===void 0&&(K=new WeakMap,l.set(ne,K));let $=K.get(T);$===void 0&&($=r.getUniformBlockIndex(ne,T.name),K.set(T,$))},uniformBlockBinding:function(T,ne){let K=l.get(ne).get(T);o.get(ne)!==K&&(r.uniformBlockBinding(ne,K,T.__bindingPointIndex),o.set(ne,K))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){I.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),I.copy(T))},viewport:function(T){_.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),_.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Y=null,F={},h={},u=new WeakMap,d=[],p=null,f=!1,g=null,m=null,S=null,x=null,v=null,P=null,w=null,E=new Te(0,0,0),A=0,U=!1,O=null,W=null,b=null,R=null,H=null,I.set(0,0,r.canvas.width,r.canvas.height),_.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),s.reset()}}}function ad(r,e,t,i,n,a,s){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(_,y){return p?new OffscreenCanvas(_,y):pa("canvas")}function g(_,y,C,k){let L=1;if((_.width>k||_.height>k)&&(L=k/Math.max(_.width,_.height)),L<1||y===!0){if(typeof HTMLImageElement!="undefined"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&_ instanceof ImageBitmap){let V=y?ks:Math.floor,D=V(L*_.width),B=V(L*_.height);u===void 0&&(u=f(D,B));let q=C?f(D,B):u;return q.width=D,q.height=B,q.getContext("2d").drawImage(_,0,0,D,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+D+"x"+B+")."),q}return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),_}return _}function m(_){return Tl(_.width)&&Tl(_.height)}function S(_,y){return _.generateMipmaps&&y&&_.minFilter!==St&&_.minFilter!==jt}function x(_){r.generateMipmap(_)}function v(_,y,C,k,L=!1){if(o===!1)return y;if(_!==null){if(r[_]!==void 0)return r[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let V=y;if(y===r.RED&&(C===r.FLOAT&&(V=r.R32F),C===r.HALF_FLOAT&&(V=r.R16F),C===r.UNSIGNED_BYTE&&(V=r.R8)),y===r.RED_INTEGER&&(C===r.UNSIGNED_BYTE&&(V=r.R8UI),C===r.UNSIGNED_SHORT&&(V=r.R16UI),C===r.UNSIGNED_INT&&(V=r.R32UI),C===r.BYTE&&(V=r.R8I),C===r.SHORT&&(V=r.R16I),C===r.INT&&(V=r.R32I)),y===r.RG&&(C===r.FLOAT&&(V=r.RG32F),C===r.HALF_FLOAT&&(V=r.RG16F),C===r.UNSIGNED_BYTE&&(V=r.RG8)),y===r.RGBA){let D=L?ca:Oe.getTransfer(k);C===r.FLOAT&&(V=r.RGBA32F),C===r.HALF_FLOAT&&(V=r.RGBA16F),C===r.UNSIGNED_BYTE&&(V=D===We?r.SRGB8_ALPHA8:r.RGBA8),C===r.UNSIGNED_SHORT_4_4_4_4&&(V=r.RGBA4),C===r.UNSIGNED_SHORT_5_5_5_1&&(V=r.RGB5_A1)}return V!==r.R16F&&V!==r.R32F&&V!==r.RG16F&&V!==r.RG32F&&V!==r.RGBA16F&&V!==r.RGBA32F||e.get("EXT_color_buffer_float"),V}function P(_,y,C){return S(_,C)===!0||_.isFramebufferTexture&&_.minFilter!==St&&_.minFilter!==jt?Math.log2(Math.max(y.width,y.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?y.mipmaps.length:1}function w(_){return _===St||_===Jo||_===Ja?r.NEAREST:r.LINEAR}function E(_){let y=_.target;y.removeEventListener("dispose",E),function(C){let k=i.get(C);if(k.__webglInit===void 0)return;let L=C.source,V=d.get(L);if(V){let D=V[k.__cacheKey];D.usedTimes--,D.usedTimes===0&&U(C),Object.keys(V).length===0&&d.delete(L)}i.remove(C)}(y),y.isVideoTexture&&h.delete(y)}function A(_){let y=_.target;y.removeEventListener("dispose",A),function(C){let k=C.texture,L=i.get(C),V=i.get(k);if(V.__webglTexture!==void 0&&(r.deleteTexture(V.__webglTexture),s.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(L.__webglFramebuffer[D]))for(let B=0;B<L.__webglFramebuffer[D].length;B++)r.deleteFramebuffer(L.__webglFramebuffer[D][B]);else r.deleteFramebuffer(L.__webglFramebuffer[D]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[D])}else{if(Array.isArray(L.__webglFramebuffer))for(let D=0;D<L.__webglFramebuffer.length;D++)r.deleteFramebuffer(L.__webglFramebuffer[D]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let D=0;D<L.__webglColorRenderbuffer.length;D++)L.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[D]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let D=0,B=k.length;D<B;D++){let q=i.get(k[D]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),s.memory.textures--),i.remove(k[D])}i.remove(k),i.remove(C)}(y)}function U(_){let y=i.get(_);r.deleteTexture(y.__webglTexture);let C=_.source;delete d.get(C)[y.__cacheKey],s.memory.textures--}let O=0;function W(_,y){let C=i.get(_);if(_.isVideoTexture&&function(k){let L=s.render.frame;h.get(k)!==L&&(h.set(k,L),k.update())}(_),_.isRenderTargetTexture===!1&&_.version>0&&C.__version!==_.version){let k=_.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void X(C,_,y);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,C.__webglTexture,r.TEXTURE0+y)}let b={[rr]:r.REPEAT,[fn]:r.CLAMP_TO_EDGE,[Bs]:r.MIRRORED_REPEAT},R={[St]:r.NEAREST,[Jo]:r.NEAREST_MIPMAP_NEAREST,[Ja]:r.NEAREST_MIPMAP_LINEAR,[jt]:r.LINEAR,[gh]:r.LINEAR_MIPMAP_NEAREST,[sa]:r.LINEAR_MIPMAP_LINEAR},H={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function G(_,y,C){if(C?(r.texParameteri(_,r.TEXTURE_WRAP_S,b[y.wrapS]),r.texParameteri(_,r.TEXTURE_WRAP_T,b[y.wrapT]),_!==r.TEXTURE_3D&&_!==r.TEXTURE_2D_ARRAY||r.texParameteri(_,r.TEXTURE_WRAP_R,b[y.wrapR]),r.texParameteri(_,r.TEXTURE_MAG_FILTER,R[y.magFilter]),r.texParameteri(_,r.TEXTURE_MIN_FILTER,R[y.minFilter])):(r.texParameteri(_,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(_,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),_!==r.TEXTURE_3D&&_!==r.TEXTURE_2D_ARRAY||r.texParameteri(_,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),y.wrapS===fn&&y.wrapT===fn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(_,r.TEXTURE_MAG_FILTER,w(y.magFilter)),r.texParameteri(_,r.TEXTURE_MIN_FILTER,w(y.minFilter)),y.minFilter!==St&&y.minFilter!==jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(r.texParameteri(_,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(_,r.TEXTURE_COMPARE_FUNC,H[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===St||y.minFilter!==Ja&&y.minFilter!==sa||y.type===Pn&&e.has("OES_texture_float_linear")===!1||o===!1&&y.type===ar&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(r.texParameterf(_,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function Z(_,y){let C=!1;_.__webglInit===void 0&&(_.__webglInit=!0,y.addEventListener("dispose",E));let k=y.source,L=d.get(k);L===void 0&&(L={},d.set(k,L));let V=function(D){let B=[];return B.push(D.wrapS),B.push(D.wrapT),B.push(D.wrapR||0),B.push(D.magFilter),B.push(D.minFilter),B.push(D.anisotropy),B.push(D.internalFormat),B.push(D.format),B.push(D.type),B.push(D.generateMipmaps),B.push(D.premultiplyAlpha),B.push(D.flipY),B.push(D.unpackAlignment),B.push(D.colorSpace),B.join()}(y);if(V!==_.__cacheKey){L[V]===void 0&&(L[V]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,C=!0),L[V].usedTimes++;let D=L[_.__cacheKey];D!==void 0&&(L[_.__cacheKey].usedTimes--,D.usedTimes===0&&U(y)),_.__cacheKey=V,_.__webglTexture=L[V].texture}return C}function X(_,y,C){let k=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=r.TEXTURE_3D);let L=Z(_,y),V=y.source;t.bindTexture(k,_.__webglTexture,r.TEXTURE0+C);let D=i.get(V);if(V.version!==D.__version||L===!0){t.activeTexture(r.TEXTURE0+C);let B=Oe.getPrimaries(Oe.workingColorSpace),q=y.colorSpace===nn?null:Oe.getPrimaries(y.colorSpace),Q=y.colorSpace===nn||B===q?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ee=function(ge){return!o&&(ge.wrapS!==fn||ge.wrapT!==fn||ge.minFilter!==St&&ge.minFilter!==jt)}(y)&&m(y.image)===!1,T=g(y.image,ee,!1,n.maxTextureSize);T=I(y,T);let ne=m(T)||o,K=a.convert(y.format,y.colorSpace),$,ae=a.convert(y.type),oe=v(y.internalFormat,K,ae,y.colorSpace,y.isVideoTexture);G(k,y,ne);let le=y.mipmaps,de=o&&y.isVideoTexture!==!0&&oe!==Lc,me=D.__version===void 0||L===!0,he=P(y,T,ne);if(y.isDepthTexture)oe=r.DEPTH_COMPONENT,o?oe=y.type===Pn?r.DEPTH_COMPONENT32F:y.type===Cn?r.DEPTH_COMPONENT24:y.type===Zn?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:y.type===Pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Jn&&oe===r.DEPTH_COMPONENT&&y.type!==Uo&&y.type!==Cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Cn,ae=a.convert(y.type)),y.format===Ci&&oe===r.DEPTH_COMPONENT&&(oe=r.DEPTH_STENCIL,y.type!==Zn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Zn,ae=a.convert(y.type))),me&&(de?t.texStorage2D(r.TEXTURE_2D,1,oe,T.width,T.height):t.texImage2D(r.TEXTURE_2D,0,oe,T.width,T.height,0,K,ae,null));else if(y.isDataTexture)if(le.length>0&&ne){de&&me&&t.texStorage2D(r.TEXTURE_2D,he,oe,le[0].width,le[0].height);for(let ge=0,_e=le.length;ge<_e;ge++)$=le[ge],de?t.texSubImage2D(r.TEXTURE_2D,ge,0,0,$.width,$.height,K,ae,$.data):t.texImage2D(r.TEXTURE_2D,ge,oe,$.width,$.height,0,K,ae,$.data);y.generateMipmaps=!1}else de?(me&&t.texStorage2D(r.TEXTURE_2D,he,oe,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,K,ae,T.data)):t.texImage2D(r.TEXTURE_2D,0,oe,T.width,T.height,0,K,ae,T.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){de&&me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,oe,le[0].width,le[0].height,T.depth);for(let ge=0,_e=le.length;ge<_e;ge++)$=le[ge],y.format!==tn?K!==null?de?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,$.width,$.height,T.depth,K,$.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ge,oe,$.width,$.height,T.depth,0,$.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,$.width,$.height,T.depth,K,ae,$.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ge,oe,$.width,$.height,T.depth,0,K,ae,$.data)}else{de&&me&&t.texStorage2D(r.TEXTURE_2D,he,oe,le[0].width,le[0].height);for(let ge=0,_e=le.length;ge<_e;ge++)$=le[ge],y.format!==tn?K!==null?de?t.compressedTexSubImage2D(r.TEXTURE_2D,ge,0,0,$.width,$.height,K,$.data):t.compressedTexImage2D(r.TEXTURE_2D,ge,oe,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?t.texSubImage2D(r.TEXTURE_2D,ge,0,0,$.width,$.height,K,ae,$.data):t.texImage2D(r.TEXTURE_2D,ge,oe,$.width,$.height,0,K,ae,$.data)}else if(y.isDataArrayTexture)de?(me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,oe,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,K,ae,T.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,oe,T.width,T.height,T.depth,0,K,ae,T.data);else if(y.isData3DTexture)de?(me&&t.texStorage3D(r.TEXTURE_3D,he,oe,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,K,ae,T.data)):t.texImage3D(r.TEXTURE_3D,0,oe,T.width,T.height,T.depth,0,K,ae,T.data);else if(y.isFramebufferTexture){if(me)if(de)t.texStorage2D(r.TEXTURE_2D,he,oe,T.width,T.height);else{let ge=T.width,_e=T.height;for(let He=0;He<he;He++)t.texImage2D(r.TEXTURE_2D,He,oe,ge,_e,0,K,ae,null),ge>>=1,_e>>=1}}else if(le.length>0&&ne){de&&me&&t.texStorage2D(r.TEXTURE_2D,he,oe,le[0].width,le[0].height);for(let ge=0,_e=le.length;ge<_e;ge++)$=le[ge],de?t.texSubImage2D(r.TEXTURE_2D,ge,0,0,K,ae,$):t.texImage2D(r.TEXTURE_2D,ge,oe,K,ae,$);y.generateMipmaps=!1}else de?(me&&t.texStorage2D(r.TEXTURE_2D,he,oe,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,ae,T)):t.texImage2D(r.TEXTURE_2D,0,oe,K,ae,T);S(y,ne)&&x(k),D.__version=V.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function J(_,y,C,k,L,V){let D=a.convert(C.format,C.colorSpace),B=a.convert(C.type),q=v(C.internalFormat,D,B,C.colorSpace);if(!i.get(y).__hasExternalTextures){let Q=Math.max(1,y.width>>V),ee=Math.max(1,y.height>>V);L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?t.texImage3D(L,V,q,Q,ee,y.depth,0,D,B,null):t.texImage2D(L,V,q,Q,ee,0,D,B,null)}t.bindFramebuffer(r.FRAMEBUFFER,_),M(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,L,i.get(C).__webglTexture,0,j(y)):(L===r.TEXTURE_2D||L>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,L,i.get(C).__webglTexture,V),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Y(_,y,C){if(r.bindRenderbuffer(r.RENDERBUFFER,_),y.depthBuffer&&!y.stencilBuffer){let k=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(C||M(y)){let L=y.depthTexture;L&&L.isDepthTexture&&(L.type===Pn?k=r.DEPTH_COMPONENT32F:L.type===Cn&&(k=r.DEPTH_COMPONENT24));let V=j(y);M(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,V,k,y.width,y.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,V,k,y.width,y.height)}else r.renderbufferStorage(r.RENDERBUFFER,k,y.width,y.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,_)}else if(y.depthBuffer&&y.stencilBuffer){let k=j(y);C&&M(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,r.DEPTH24_STENCIL8,y.width,y.height):M(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,r.DEPTH24_STENCIL8,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,_)}else{let k=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let L=0;L<k.length;L++){let V=k[L],D=a.convert(V.format,V.colorSpace),B=a.convert(V.type),q=v(V.internalFormat,D,B,V.colorSpace),Q=j(y);C&&M(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,q,y.width,y.height):M(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,q,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,q,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function F(_){let y=i.get(_),C=_.isWebGLCubeRenderTarget===!0;if(_.depthTexture&&!y.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,k),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(L.depthTexture).__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),W(L.depthTexture,0);let V=i.get(L.depthTexture).__webglTexture,D=j(L);if(L.depthTexture.format===Jn)M(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,V,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,V,0);else{if(L.depthTexture.format!==Ci)throw new Error("Unknown depthTexture format");M(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,V,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,V,0)}})(y.__webglFramebuffer,_)}else if(C){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]=r.createRenderbuffer(),Y(y.__webglDepthbuffer[k],_,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=r.createRenderbuffer(),Y(y.__webglDepthbuffer,_,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function j(_){return Math.min(n.maxSamples,_.samples)}function M(_){let y=i.get(_);return o&&_.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function I(_,y){let C=_.colorSpace,k=_.format,L=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||_.format===Hs||C!==xn&&C!==nn&&(Oe.getTransfer(C)===We?o===!1?e.has("EXT_sRGB")===!0&&k===tn?(_.format=Hs,_.minFilter=jt,_.generateMipmaps=!1):y=ma.sRGBToLinear(y):k===tn&&L===Yn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),y}this.allocateTextureUnit=function(){let _=O;return _>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+n.maxTextures),O+=1,_},this.resetTextureUnits=function(){O=0},this.setTexture2D=W,this.setTexture2DArray=function(_,y){let C=i.get(_);_.version>0&&C.__version!==_.version?X(C,_,y):t.bindTexture(r.TEXTURE_2D_ARRAY,C.__webglTexture,r.TEXTURE0+y)},this.setTexture3D=function(_,y){let C=i.get(_);_.version>0&&C.__version!==_.version?X(C,_,y):t.bindTexture(r.TEXTURE_3D,C.__webglTexture,r.TEXTURE0+y)},this.setTextureCube=function(_,y){let C=i.get(_);_.version>0&&C.__version!==_.version?function(k,L,V){if(L.image.length!==6)return;let D=Z(k,L),B=L.source;t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+V);let q=i.get(B);if(B.version!==q.__version||D===!0){t.activeTexture(r.TEXTURE0+V);let Q=Oe.getPrimaries(Oe.workingColorSpace),ee=L.colorSpace===nn?null:Oe.getPrimaries(L.colorSpace),T=L.colorSpace===nn||Q===ee?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let ne=L.isCompressedTexture||L.image[0].isCompressedTexture,K=L.image[0]&&L.image[0].isDataTexture,$=[];for(let ve=0;ve<6;ve++)$[ve]=ne||K?K?L.image[ve].image:L.image[ve]:g(L.image[ve],!1,!0,n.maxCubemapSize),$[ve]=I(L,$[ve]);let ae=$[0],oe=m(ae)||o,le=a.convert(L.format,L.colorSpace),de=a.convert(L.type),me=v(L.internalFormat,le,de,L.colorSpace),he=o&&L.isVideoTexture!==!0,ge=q.__version===void 0||D===!0,_e,He=P(L,ae,oe);if(G(r.TEXTURE_CUBE_MAP,L,oe),ne){he&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,He,me,ae.width,ae.height);for(let ve=0;ve<6;ve++){_e=$[ve].mipmaps;for(let Re=0;Re<_e.length;Re++){let Se=_e[Re];L.format!==tn?le!==null?he?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,0,0,Se.width,Se.height,le,Se.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,me,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,0,0,Se.width,Se.height,le,de,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re,me,Se.width,Se.height,0,le,de,Se.data)}}}else{_e=L.mipmaps,he&&ge&&(_e.length>0&&He++,t.texStorage2D(r.TEXTURE_CUBE_MAP,He,me,$[0].width,$[0].height));for(let ve=0;ve<6;ve++)if(K){he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$[ve].width,$[ve].height,le,de,$[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,$[ve].width,$[ve].height,0,le,de,$[ve].data);for(let Re=0;Re<_e.length;Re++){let Se=_e[Re].image[ve].image;he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,0,0,Se.width,Se.height,le,de,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,me,Se.width,Se.height,0,le,de,Se.data)}}else{he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,le,de,$[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,le,de,$[ve]);for(let Re=0;Re<_e.length;Re++){let Se=_e[Re];he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,0,0,le,de,Se.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Re+1,me,le,de,Se.image[ve])}}}S(L,oe)&&x(r.TEXTURE_CUBE_MAP),q.__version=B.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}(C,_,y):t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+y)},this.rebindTextures=function(_,y,C){let k=i.get(_);y!==void 0&&J(k.__webglFramebuffer,_,_.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),C!==void 0&&F(_)},this.setupRenderTarget=function(_){let y=_.texture,C=i.get(_),k=i.get(y);_.addEventListener("dispose",A),_.isWebGLMultipleRenderTargets!==!0&&(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=y.version,s.memory.textures++);let L=_.isWebGLCubeRenderTarget===!0,V=_.isWebGLMultipleRenderTargets===!0,D=m(_)||o;if(L){C.__webglFramebuffer=[];for(let B=0;B<6;B++)if(o&&y.mipmaps&&y.mipmaps.length>0){C.__webglFramebuffer[B]=[];for(let q=0;q<y.mipmaps.length;q++)C.__webglFramebuffer[B][q]=r.createFramebuffer()}else C.__webglFramebuffer[B]=r.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){C.__webglFramebuffer=[];for(let B=0;B<y.mipmaps.length;B++)C.__webglFramebuffer[B]=r.createFramebuffer()}else C.__webglFramebuffer=r.createFramebuffer();if(V)if(n.drawBuffers){let B=_.texture;for(let q=0,Q=B.length;q<Q;q++){let ee=i.get(B[q]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&_.samples>0&&M(_)===!1){let B=V?y:[y];C.__webglMultisampledFramebuffer=r.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let q=0;q<B.length;q++){let Q=B[q];C.__webglColorRenderbuffer[q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,C.__webglColorRenderbuffer[q]);let ee=a.convert(Q.format,Q.colorSpace),T=a.convert(Q.type),ne=v(Q.internalFormat,ee,T,Q.colorSpace,_.isXRRenderTarget===!0),K=j(_);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,ne,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+q,r.RENDERBUFFER,C.__webglColorRenderbuffer[q])}r.bindRenderbuffer(r.RENDERBUFFER,null),_.depthBuffer&&(C.__webglDepthRenderbuffer=r.createRenderbuffer(),Y(C.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(L){t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),G(r.TEXTURE_CUBE_MAP,y,D);for(let B=0;B<6;B++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let q=0;q<y.mipmaps.length;q++)J(C.__webglFramebuffer[B][q],_,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,q);else J(C.__webglFramebuffer[B],_,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);S(y,D)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(V){let B=_.texture;for(let q=0,Q=B.length;q<Q;q++){let ee=B[q],T=i.get(ee);t.bindTexture(r.TEXTURE_2D,T.__webglTexture),G(r.TEXTURE_2D,ee,D),J(C.__webglFramebuffer,_,ee,r.COLOR_ATTACHMENT0+q,r.TEXTURE_2D,0),S(ee,D)&&x(r.TEXTURE_2D)}t.unbindTexture()}else{let B=r.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(o?B=_.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(B,k.__webglTexture),G(B,y,D),o&&y.mipmaps&&y.mipmaps.length>0)for(let q=0;q<y.mipmaps.length;q++)J(C.__webglFramebuffer[q],_,y,r.COLOR_ATTACHMENT0,B,q);else J(C.__webglFramebuffer,_,y,r.COLOR_ATTACHMENT0,B,0);S(y,D)&&x(B),t.unbindTexture()}_.depthBuffer&&F(_)},this.updateRenderTargetMipmap=function(_){let y=m(_)||o,C=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let k=0,L=C.length;k<L;k++){let V=C[k];if(S(V,y)){let D=_.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,B=i.get(V).__webglTexture;t.bindTexture(D,B),x(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(_){if(o&&_.samples>0&&M(_)===!1){let y=_.isWebGLMultipleRenderTargets?_.texture:[_.texture],C=_.width,k=_.height,L=r.COLOR_BUFFER_BIT,V=[],D=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,B=i.get(_),q=_.isWebGLMultipleRenderTargets===!0;if(q)for(let Q=0;Q<y.length;Q++)t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let Q=0;Q<y.length;Q++){V.push(r.COLOR_ATTACHMENT0+Q),_.depthBuffer&&V.push(D);let ee=B.__ignoreDepthValues!==void 0&&B.__ignoreDepthValues;if(ee===!1&&(_.depthBuffer&&(L|=r.DEPTH_BUFFER_BIT),_.stencilBuffer&&(L|=r.STENCIL_BUFFER_BIT)),q&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,B.__webglColorRenderbuffer[Q]),ee===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[D]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[D])),q){let T=i.get(y[Q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,T,0)}r.blitFramebuffer(0,0,C,k,0,0,C,k,L,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,V)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),q)for(let Q=0;Q<y.length;Q++){t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);let ee=i.get(y[Q]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=J,this.useMultisampledRTT=M}function sd(r,e,t){let i=t.isWebGL2;return{convert:function(n,a=""){let s,o=Oe.getTransfer(a);if(n===Yn)return r.UNSIGNED_BYTE;if(n===Tc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===Uo)return r.UNSIGNED_SHORT;if(n===wc)return r.INT;if(n===Cn)return r.UNSIGNED_INT;if(n===Pn)return r.FLOAT;if(n===ar)return i?r.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===tn)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===Jn)return r.DEPTH_COMPONENT;if(n===Ci)return r.DEPTH_STENCIL;if(n===Hs)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===Rc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===Cc)return r.RG_INTEGER;if(n===Pc)return r.RGBA_INTEGER;if(n===Ka||n===$a||n===Qa||n===es)if(o===We){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(n===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(n===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===es)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Ko||n===$o||n===Qo||n===el){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(n===Ko)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Lc)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===tl||n===nl){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(n===tl)return o===We?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(n===il||n===rl||n===al||n===sl||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===pl||n===ml||n===fl||n===gl){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(n===il)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===We?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===ts||n===vl||n===xl){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(n===ts)return o===We?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===_l||n===yl||n===bl){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(n===ts)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Zn?i?r.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var to=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},od={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),S=this._getHandJoint(c,g);m!==null&&(S.matrix.fromArray(m.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=m.radius),S.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(od)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},no=class extends Un{constructor(e,t){super();let i=this,n=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=t.getContextAttributes(),m=null,S=null,x=[],v=[],P=new ue,w=null,E=new Et;E.layers.enable(1),E.viewport=new nt;let A=new Et;A.layers.enable(2),A.viewport=new nt;let U=[E,A],O=new to;O.layers.enable(1),O.layers.enable(2);let W=null,b=null;function R(j){let M=v.indexOf(j.inputSource);if(M===-1)return;let I=x[M];I!==void 0&&(I.update(j.inputSource,j.frame,c||s),I.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){n.removeEventListener("select",R),n.removeEventListener("selectstart",R),n.removeEventListener("selectend",R),n.removeEventListener("squeeze",R),n.removeEventListener("squeezestart",R),n.removeEventListener("squeezeend",R),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",G);for(let j=0;j<x.length;j++){let M=v[j];M!==null&&(v[j]=null,x[j].disconnect(M))}W=null,b=null,e.setRenderTarget(m),p=null,d=null,u=null,n=null,S=null,F.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function G(j){for(let M=0;M<j.removed.length;M++){let I=j.removed[M],_=v.indexOf(I);_>=0&&(v[_]=null,x[_].disconnect(I))}for(let M=0;M<j.added.length;M++){let I=j.added[M],_=v.indexOf(I);if(_===-1){for(let C=0;C<x.length;C++){if(C>=v.length){v.push(I),_=C;break}if(v[C]===null){v[C]=I,_=C;break}}if(_===-1)break}let y=x[_];y&&y.connect(I)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let M=x[j];return M===void 0&&(M=new er,x[j]=M),M.getTargetRaySpace()},this.getControllerGrip=function(j){let M=x[j];return M===void 0&&(M=new er,x[j]=M),M.getGripSpace()},this.getHand=function(j){let M=x[j];return M===void 0&&(M=new er,x[j]=M),M.getHandSpace()},this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(j){if(n=j,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",R),n.addEventListener("selectstart",R),n.addEventListener("selectend",R),n.addEventListener("squeeze",R),n.addEventListener("squeezestart",R),n.addEventListener("squeezeend",R),n.addEventListener("end",H),n.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let M={antialias:n.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,M),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new _n(p.framebufferWidth,p.framebufferHeight,{format:tn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let M=null,I=null,_=null;g.depth&&(_=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,M=g.stencil?Ci:Jn,I=g.stencil?Zn:Cn);let y={colorFormat:t.RGBA8,depthFormat:_,scaleFactor:a};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(y),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new _n(d.textureWidth,d.textureHeight,{format:tn,type:Yn,depthTexture:new Ea(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,M),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(S).__ignoreDepthValues=d.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(o),F.setContext(n),F.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let Z=new N,X=new N;function J(j,M){M===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(M.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(n===null)return;O.near=A.near=E.near=j.near,O.far=A.far=E.far=j.far,W===O.near&&b===O.far||(n.updateRenderState({depthNear:O.near,depthFar:O.far}),W=O.near,b=O.far);let M=j.parent,I=O.cameras;J(O,M);for(let _=0;_<I.length;_++)J(I[_],M);I.length===2?function(_,y,C){Z.setFromMatrixPosition(y.matrixWorld),X.setFromMatrixPosition(C.matrixWorld);let k=Z.distanceTo(X),L=y.projectionMatrix.elements,V=C.projectionMatrix.elements,D=L[14]/(L[10]-1),B=L[14]/(L[10]+1),q=(L[9]+1)/L[5],Q=(L[9]-1)/L[5],ee=(L[8]-1)/L[0],T=(V[8]+1)/V[0],ne=D*ee,K=D*T,$=k/(-ee+T),ae=$*-ee;y.matrixWorld.decompose(_.position,_.quaternion,_.scale),_.translateX(ae),_.translateZ($),_.matrixWorld.compose(_.position,_.quaternion,_.scale),_.matrixWorldInverse.copy(_.matrixWorld).invert();let oe=D+$,le=B+$,de=ne-ae,me=K+(k-ae),he=q*B/le*oe,ge=Q*B/le*oe;_.projectionMatrix.makePerspective(de,me,he,ge,oe,le),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}(O,E,A):O.projectionMatrix.copy(E.projectionMatrix),function(_,y,C){C===null?_.matrix.copy(y.matrixWorld):(_.matrix.copy(C.matrixWorld),_.matrix.invert(),_.matrix.multiply(y.matrixWorld)),_.matrix.decompose(_.position,_.quaternion,_.scale),_.updateMatrixWorld(!0),_.projectionMatrix.copy(y.projectionMatrix),_.projectionMatrixInverse.copy(y.projectionMatrixInverse),_.isPerspectiveCamera&&(_.fov=2*Gs*Math.atan(1/_.projectionMatrix.elements[5]),_.zoom=1)}(j,O,M)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)};let Y=null,F=new Dc;F.setAnimationLoop(function(j,M){if(h=M.getViewerPose(c||s),f=M,h!==null){let I=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let _=!1;I.length!==O.cameras.length&&(O.cameras.length=0,_=!0);for(let y=0;y<I.length;y++){let C=I[y],k=null;if(p!==null)k=p.getViewport(C);else{let V=u.getViewSubImage(d,C);k=V.viewport,y===0&&(e.setRenderTargetTextures(S,V.colorTexture,d.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(S))}let L=U[y];L===void 0&&(L=new Et,L.layers.enable(y),L.viewport=new nt,U[y]=L),L.matrix.fromArray(C.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(C.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(k.x,k.y,k.width,k.height),y===0&&(O.matrix.copy(L.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),_===!0&&O.cameras.push(L)}}for(let I=0;I<x.length;I++){let _=v[I],y=x[I];_!==null&&y!==void 0&&y.update(_,M,c||s)}Y&&Y(j,M),M.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:M}),f=null}),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}};function ld(r,e){function t(n,a){n.matrixAutoUpdate===!0&&n.updateMatrix(),a.value.copy(n.matrix)}function i(n,a){n.opacity.value=a.opacity,a.color&&n.diffuse.value.copy(a.color),a.emissive&&n.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(n.map.value=a.map,t(a.map,n.mapTransform)),a.alphaMap&&(n.alphaMap.value=a.alphaMap,t(a.alphaMap,n.alphaMapTransform)),a.bumpMap&&(n.bumpMap.value=a.bumpMap,t(a.bumpMap,n.bumpMapTransform),n.bumpScale.value=a.bumpScale,a.side===gt&&(n.bumpScale.value*=-1)),a.normalMap&&(n.normalMap.value=a.normalMap,t(a.normalMap,n.normalMapTransform),n.normalScale.value.copy(a.normalScale),a.side===gt&&n.normalScale.value.negate()),a.displacementMap&&(n.displacementMap.value=a.displacementMap,t(a.displacementMap,n.displacementMapTransform),n.displacementScale.value=a.displacementScale,n.displacementBias.value=a.displacementBias),a.emissiveMap&&(n.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,n.emissiveMapTransform)),a.specularMap&&(n.specularMap.value=a.specularMap,t(a.specularMap,n.specularMapTransform)),a.alphaTest>0&&(n.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(n.envMap.value=s,n.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=a.reflectivity,n.ior.value=a.ior,n.refractionRatio.value=a.refractionRatio),a.lightMap){n.lightMap.value=a.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,n.lightMapTransform)}a.aoMap&&(n.aoMap.value=a.aoMap,n.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,a){a.color.getRGB(n.fogColor.value,Uc(r)),a.isFog?(n.fogNear.value=a.near,n.fogFar.value=a.far):a.isFogExp2&&(n.fogDensity.value=a.density)},refreshMaterialUniforms:function(n,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(n,a):a.isMeshToonMaterial?(i(n,a),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(n,a)):a.isMeshPhongMaterial?(i(n,a),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(n,a)):a.isMeshStandardMaterial?(i(n,a),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(n,a),a.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===gt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(n,a,l)):a.isMeshMatcapMaterial?(i(n,a),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(n,a)):a.isMeshDepthMaterial?i(n,a):a.isMeshDistanceMaterial?(i(n,a),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(n,a)):a.isMeshNormalMaterial?i(n,a):a.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(n,a),a.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(n,a)):a.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(n,a,s,o):a.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(n,a):a.isShadowMaterial?(n.color.value.copy(a.color),n.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function cd(r,e,t,i){let n={},a={},s=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let S=f[m];if(typeof g=="number"||typeof g=="boolean"){if(S!==g)return f[m]=g,!0}else if(S.equals(g)===!1)return S.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&(function(m){let S=m.uniforms,x=0,v=16;for(let w=0,E=S.length;w<E;w++){let A=Array.isArray(S[w])?S[w]:[S[w]];for(let U=0,O=A.length;U<O;U++){let W=A[U],b=Array.isArray(W.value)?W.value:[W.value];for(let R=0,H=b.length;R<H;R++){let G=c(b[R]),Z=x%v;Z!==0&&v-Z<G.boundary&&(x+=v-Z),W.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=x,x+=G.storage}}}let P=x%v;P>0&&(x+=v-P),m.__size=x,m.__cache={}}(u),p=function(m){let S=function(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=S;let x=r.createBuffer(),v=m.__size,P=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,v,P),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,x),x}(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let g=e.render.frame;a[u.id]!==g&&(function(m){let S=n[m.id],x=m.uniforms,v=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let P=0,w=x.length;P<w;P++){let E=Array.isArray(x[P])?x[P]:[x[P]];for(let A=0,U=E.length;A<U;A++){let O=E[A];if(l(O,P,A,v)===!0){let W=O.__offset,b=Array.isArray(O.value)?O.value:[O.value],R=0;for(let H=0;H<b.length;H++){let G=b[H],Z=c(G);typeof G=="number"||typeof G=="boolean"?(O.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,W+R,O.__data)):G.isMatrix3?(O.__data[0]=G.elements[0],O.__data[1]=G.elements[1],O.__data[2]=G.elements[2],O.__data[3]=0,O.__data[4]=G.elements[3],O.__data[5]=G.elements[4],O.__data[6]=G.elements[5],O.__data[7]=0,O.__data[8]=G.elements[6],O.__data[9]=G.elements[7],O.__data[10]=G.elements[8],O.__data[11]=0):(G.toArray(O.__data,R),R+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,W,O.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(u),a[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);s=[],n={},a={}}}}var or=class{constructor(e={}){let{canvas:t=xh(),context:i=null,depth:n=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:s;let p=new Uint32Array(4),f=new Int32Array(4),g=null,m=null,S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this._useLegacyLights=!1,this.toneMapping=In,this.toneMappingExposure=1;let v=this,P=!1,w=0,E=0,A=null,U=-1,O=null,W=new nt,b=new nt,R=null,H=new Te(0),G=0,Z=t.width,X=t.height,J=1,Y=null,F=null,j=new nt(0,0,Z,X),M=new nt(0,0,Z,X),I=!1,_=new zi,y=!1,C=!1,k=null,L=new we,V=new ue,D=new N,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function q(){return A===null?J:1}let Q,ee,T,ne,K,$,ae,oe,le,de,me,he,ge,_e,He,ve,Re,Se,ni,Sn,lt,Ge,Xe,it,te=i;function et(z,ie){for(let re=0;re<z.length;re++){let ce=z[re],se=t.getContext(ce,ie);if(se!==null)return se}return null}try{let z={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zs}`),t.addEventListener("webglcontextlost",Bt,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",Ct,!1),te===null){let ie=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&ie.shift(),te=et(ie,z),te===null)throw et(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&te instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}function rt(){Q=new Wh(te),ee=new Hh(te,Q,e),Q.init(ee),Ge=new sd(te,Q,ee),T=new rd(te,Q,ee),ne=new qh(te),K=new Zu,$=new ad(te,Q,T,K,ee,Ge,ne),ae=new kh(v),oe=new Vh(v),le=new Dh(te,ee),Xe=new Bh(te,Q,le,ee),de=new jh(te,le,ne,Xe),me=new Kh(te,de,le,ne),ni=new Jh(te,ee,$),ve=new Gh(K),he=new Yu(v,ae,oe,Q,ee,Xe,ve),ge=new ld(v,K),_e=new Ku,He=new nd(Q,ee),Se=new Oh(v,ae,oe,T,me,d,l),Re=new id(v,me,ee),it=new cd(te,ne,ee,T),Sn=new Fh(te,Q,ne,ee),lt=new Xh(te,Q,ne,ee),ne.programs=he.programs,v.capabilities=ee,v.extensions=Q,v.properties=K,v.renderLists=_e,v.shadowMap=Re,v.state=T,v.info=ne}rt();let Be=new no(v,te);function Bt(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let z=ne.autoReset,ie=Re.enabled,re=Re.autoUpdate,ce=Re.needsUpdate,se=Re.type;rt(),ne.autoReset=z,Re.enabled=ie,Re.autoUpdate=re,Re.needsUpdate=ce,Re.type=se}function Ct(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Tt(z){let ie=z.target;ie.removeEventListener("dispose",Tt),function(re){(function(ce){let se=K.get(ce).programs;se!==void 0&&(se.forEach(function(fe){he.releaseProgram(fe)}),ce.isShaderMaterial&&he.releaseShaderCache(ce))})(re),K.remove(re)}(ie)}function ke(z,ie,re){z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=gt,z.needsUpdate=!0,Er(z,ie,re),z.side=Nn,z.needsUpdate=!0,Er(z,ie,re),z.side=2):Er(z,ie,re)}this.xr=Be,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let z=Q.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Q.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(z){z!==void 0&&(J=z,this.setSize(Z,X,!1))},this.getSize=function(z){return z.set(Z,X)},this.setSize=function(z,ie,re=!0){Be.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=z,X=ie,t.width=Math.floor(z*J),t.height=Math.floor(ie*J),re===!0&&(t.style.width=z+"px",t.style.height=ie+"px"),this.setViewport(0,0,z,ie))},this.getDrawingBufferSize=function(z){return z.set(Z*J,X*J).floor()},this.setDrawingBufferSize=function(z,ie,re){Z=z,X=ie,J=re,t.width=Math.floor(z*re),t.height=Math.floor(ie*re),this.setViewport(0,0,z,ie)},this.getCurrentViewport=function(z){return z.copy(W)},this.getViewport=function(z){return z.copy(j)},this.setViewport=function(z,ie,re,ce){z.isVector4?j.set(z.x,z.y,z.z,z.w):j.set(z,ie,re,ce),T.viewport(W.copy(j).multiplyScalar(J).floor())},this.getScissor=function(z){return z.copy(M)},this.setScissor=function(z,ie,re,ce){z.isVector4?M.set(z.x,z.y,z.z,z.w):M.set(z,ie,re,ce),T.scissor(b.copy(M).multiplyScalar(J).floor())},this.getScissorTest=function(){return I},this.setScissorTest=function(z){T.setScissorTest(I=z)},this.setOpaqueSort=function(z){Y=z},this.setTransparentSort=function(z){F=z},this.getClearColor=function(z){return z.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(z=!0,ie=!0,re=!0){let ce=0;if(z){let se=!1;if(A!==null){let fe=A.texture.format;se=fe===Pc||fe===Cc||fe===Rc}if(se){let fe=A.texture.type,ye=fe===Yn||fe===Cn||fe===Uo||fe===Zn||fe===Tc||fe===Ac,Ee=Se.getClearColor(),Ce=Se.getClearAlpha(),Le=Ee.r,Ie=Ee.g,ze=Ee.b;ye?(p[0]=Le,p[1]=Ie,p[2]=ze,p[3]=Ce,te.clearBufferuiv(te.COLOR,0,p)):(f[0]=Le,f[1]=Ie,f[2]=ze,f[3]=Ce,te.clearBufferiv(te.COLOR,0,f))}else ce|=te.COLOR_BUFFER_BIT}ie&&(ce|=te.DEPTH_BUFFER_BIT),re&&(ce|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Bt,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",Ct,!1),_e.dispose(),He.dispose(),K.dispose(),ae.dispose(),oe.dispose(),me.dispose(),Xe.dispose(),it.dispose(),he.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Ye),Be.removeEventListener("sessionend",dt),k&&(k.dispose(),k=null),Qe.stop()},this.renderBufferDirect=function(z,ie,re,ce,se,fe){ie===null&&(ie=B);let ye=se.isMesh&&se.matrixWorld.determinant()<0,Ee=function(at,zt,At,Ne,Ue){zt.isScene!==!0&&(zt=B),$.resetTextureUnits();let Gi=zt.fog,Xa=Ne.isMeshStandardMaterial?zt.environment:null,eh=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xn,wr=(Ne.isMeshStandardMaterial?oe:ae).get(Ne.envMap||Xa),th=Ne.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,nh=!!At.attributes.tangent&&(!!Ne.normalMap||Ne.anisotropy>0),ih=!!At.morphAttributes.position,rh=!!At.morphAttributes.normal,ah=!!At.morphAttributes.color,Xo=In;Ne.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(Xo=v.toneMapping));let qo=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,sh=qo!==void 0?qo.length:0,De=K.get(Ne),oh=m.state.lights;if(y===!0&&(C===!0||at!==O)){let Nt=at===O&&Ne.id===U;ve.setState(Ne,at,Nt)}let Ht=!1;Ne.version===De.__version?De.needsLights&&De.lightsStateVersion!==oh.state.version||De.outputColorSpace!==eh||Ue.isBatchedMesh&&De.batching===!1?Ht=!0:Ue.isBatchedMesh||De.batching!==!0?Ue.isInstancedMesh&&De.instancing===!1?Ht=!0:Ue.isInstancedMesh||De.instancing!==!0?Ue.isSkinnedMesh&&De.skinning===!1?Ht=!0:Ue.isSkinnedMesh||De.skinning!==!0?Ue.isInstancedMesh&&De.instancingColor===!0&&Ue.instanceColor===null||Ue.isInstancedMesh&&De.instancingColor===!1&&Ue.instanceColor!==null||De.envMap!==wr||Ne.fog===!0&&De.fog!==Gi?Ht=!0:De.numClippingPlanes===void 0||De.numClippingPlanes===ve.numPlanes&&De.numIntersection===ve.numIntersection?(De.vertexAlphas!==th||De.vertexTangents!==nh||De.morphTargets!==ih||De.morphNormals!==rh||De.morphColors!==ah||De.toneMapping!==Xo||ee.isWebGL2===!0&&De.morphTargetsCount!==sh)&&(Ht=!0):Ht=!0:Ht=!0:Ht=!0:Ht=!0:(Ht=!0,De.__version=Ne.version);let Bn=De.currentProgram;Ht===!0&&(Bn=Er(Ne,zt,Ue));let Yo=!1,ki=!1,qa=!1,pt=Bn.getUniforms(),Fn=De.uniforms;if(T.useProgram(Bn.program)&&(Yo=!0,ki=!0,qa=!0),Ne.id!==U&&(U=Ne.id,ki=!0),Yo||O!==at){pt.setValue(te,"projectionMatrix",at.projectionMatrix),pt.setValue(te,"viewMatrix",at.matrixWorldInverse);let Nt=pt.map.cameraPosition;Nt!==void 0&&Nt.setValue(te,D.setFromMatrixPosition(at.matrixWorld)),ee.logarithmicDepthBuffer&&pt.setValue(te,"logDepthBufFC",2/(Math.log(at.far+1)/Math.LN2)),(Ne.isMeshPhongMaterial||Ne.isMeshToonMaterial||Ne.isMeshLambertMaterial||Ne.isMeshBasicMaterial||Ne.isMeshStandardMaterial||Ne.isShaderMaterial)&&pt.setValue(te,"isOrthographic",at.isOrthographicCamera===!0),O!==at&&(O=at,ki=!0,qa=!0)}if(Ue.isSkinnedMesh){pt.setOptional(te,Ue,"bindMatrix"),pt.setOptional(te,Ue,"bindMatrixInverse");let Nt=Ue.skeleton;Nt&&(ee.floatVertexTextures?(Nt.boneTexture===null&&Nt.computeBoneTexture(),pt.setValue(te,"boneTexture",Nt.boneTexture,$)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ue.isBatchedMesh&&(pt.setOptional(te,Ue,"batchingTexture"),pt.setValue(te,"batchingTexture",Ue._matricesTexture,$));let Ya=At.morphAttributes;(Ya.position!==void 0||Ya.normal!==void 0||Ya.color!==void 0&&ee.isWebGL2===!0)&&ni.update(Ue,At,Bn),(ki||De.receiveShadow!==Ue.receiveShadow)&&(De.receiveShadow=Ue.receiveShadow,pt.setValue(te,"receiveShadow",Ue.receiveShadow)),Ne.isMeshGouraudMaterial&&Ne.envMap!==null&&(Fn.envMap.value=wr,Fn.flipEnvMap.value=wr.isCubeTexture&&wr.isRenderTargetTexture===!1?-1:1),ki&&(pt.setValue(te,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&(Gt=qa,(Qt=Fn).ambientLightColor.needsUpdate=Gt,Qt.lightProbe.needsUpdate=Gt,Qt.directionalLights.needsUpdate=Gt,Qt.directionalLightShadows.needsUpdate=Gt,Qt.pointLights.needsUpdate=Gt,Qt.pointLightShadows.needsUpdate=Gt,Qt.spotLights.needsUpdate=Gt,Qt.spotLightShadows.needsUpdate=Gt,Qt.rectAreaLights.needsUpdate=Gt,Qt.hemisphereLights.needsUpdate=Gt),Gi&&Ne.fog===!0&&ge.refreshFogUniforms(Fn,Gi),ge.refreshMaterialUniforms(Fn,Ne,J,X,k),Ti.upload(te,Wo(De),Fn,$));var Qt,Gt;if(Ne.isShaderMaterial&&Ne.uniformsNeedUpdate===!0&&(Ti.upload(te,Wo(De),Fn,$),Ne.uniformsNeedUpdate=!1),Ne.isSpriteMaterial&&pt.setValue(te,"center",Ue.center),pt.setValue(te,"modelViewMatrix",Ue.modelViewMatrix),pt.setValue(te,"normalMatrix",Ue.normalMatrix),pt.setValue(te,"modelMatrix",Ue.matrixWorld),Ne.isShaderMaterial||Ne.isRawShaderMaterial){let Nt=Ne.uniformsGroups;for(let Za=0,lh=Nt.length;Za<lh;Za++)if(ee.isWebGL2){let Zo=Nt[Za];it.update(Zo,Bn),it.bind(Zo,Bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bn}(z,ie,re,ce,se);T.setMaterial(ce,ye);let Ce=re.index,Le=1;if(ce.wireframe===!0){if(Ce=de.getWireframeAttribute(re),Ce===void 0)return;Le=2}let Ie=re.drawRange,ze=re.attributes.position,Ze=Ie.start*Le,Ft=(Ie.start+Ie.count)*Le;fe!==null&&(Ze=Math.max(Ze,fe.start*Le),Ft=Math.min(Ft,(fe.start+fe.count)*Le)),Ce!==null?(Ze=Math.max(Ze,0),Ft=Math.min(Ft,Ce.count)):ze!=null&&(Ze=Math.max(Ze,0),Ft=Math.min(Ft,ze.count));let on=Ft-Ze;if(on<0||on===1/0)return;let On;Xe.setup(se,ce,Ee,re,Ce);let Je=Sn;if(Ce!==null&&(On=le.get(Ce),Je=lt,Je.setIndex(On)),se.isMesh)ce.wireframe===!0?(T.setLineWidth(ce.wireframeLinewidth*q()),Je.setMode(te.LINES)):Je.setMode(te.TRIANGLES);else if(se.isLine){let at=ce.linewidth;at===void 0&&(at=1),T.setLineWidth(at*q()),se.isLineSegments?Je.setMode(te.LINES):se.isLineLoop?Je.setMode(te.LINE_LOOP):Je.setMode(te.LINE_STRIP)}else se.isPoints?Je.setMode(te.POINTS):se.isSprite&&Je.setMode(te.TRIANGLES);if(se.isBatchedMesh)Je.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else if(se.isInstancedMesh)Je.renderInstances(Ze,on,se.count);else if(re.isInstancedBufferGeometry){let at=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,zt=Math.min(re.instanceCount,at);Je.renderInstances(Ze,on,zt)}else Je.render(Ze,on)},this.compile=function(z,ie,re=null){re===null&&(re=z),m=He.get(re),m.init(),x.push(m),re.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(m.pushLight(se),se.castShadow&&m.pushShadow(se))}),z!==re&&z.traverseVisible(function(se){se.isLight&&se.layers.test(ie.layers)&&(m.pushLight(se),se.castShadow&&m.pushShadow(se))}),m.setupLights(v._useLegacyLights);let ce=new Set;return z.traverse(function(se){let fe=se.material;if(fe)if(Array.isArray(fe))for(let ye=0;ye<fe.length;ye++){let Ee=fe[ye];ke(Ee,re,se),ce.add(Ee)}else ke(fe,re,se),ce.add(fe)}),x.pop(),m=null,ce},this.compileAsync=function(z,ie,re=null){let ce=this.compile(z,ie,re);return new Promise(se=>{function fe(){ce.forEach(function(ye){K.get(ye).currentProgram.isReady()&&ce.delete(ye)}),ce.size!==0?setTimeout(fe,10):se(z)}Q.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ve=null;function Ye(){Qe.stop()}function dt(){Qe.start()}let Qe=new Dc;function _t(z,ie,re,ce){if(z.visible===!1)return;if(z.layers.test(ie.layers)){if(z.isGroup)re=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(ie);else if(z.isLight)m.pushLight(z),z.castShadow&&m.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||_.intersectsSprite(z)){ce&&D.setFromMatrixPosition(z.matrixWorld).applyMatrix4(L);let fe=me.update(z),ye=z.material;ye.visible&&g.push(z,fe,ye,re,D.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||_.intersectsObject(z))){let fe=me.update(z),ye=z.material;if(ce&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),D.copy(z.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),D.copy(fe.boundingSphere.center)),D.applyMatrix4(z.matrixWorld).applyMatrix4(L)),Array.isArray(ye)){let Ee=fe.groups;for(let Ce=0,Le=Ee.length;Ce<Le;Ce++){let Ie=Ee[Ce],ze=ye[Ie.materialIndex];ze&&ze.visible&&g.push(z,fe,ze,re,D.z,Ie)}}else ye.visible&&g.push(z,fe,ye,re,D.z,null)}}let se=z.children;for(let fe=0,ye=se.length;fe<ye;fe++)_t(se[fe],ie,re,ce)}function yt(z,ie,re,ce){let se=z.opaque,fe=z.transmissive,ye=z.transparent;m.setupLightsView(re),y===!0&&ve.setGlobalState(v.clippingPlanes,re),fe.length>0&&function(Ee,Ce,Le,Ie){if((Le.isScene===!0?Le.overrideMaterial:null)!==null)return;let Ze=ee.isWebGL2;k===null&&(k=new _n(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?ar:Yn,minFilter:sa,samples:Ze?4:0})),v.getDrawingBufferSize(V),Ze?k.setSize(V.x,V.y):k.setSize(ks(V.x),ks(V.y));let Ft=v.getRenderTarget();v.setRenderTarget(k),v.getClearColor(H),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear();let on=v.toneMapping;v.toneMapping=In,$t(Ee,Le,Ie),$.updateMultisampleRenderTarget(k),$.updateRenderTargetMipmap(k);let On=!1;for(let Je=0,at=Ce.length;Je<at;Je++){let zt=Ce[Je],At=zt.object,Ne=zt.geometry,Ue=zt.material,Gi=zt.group;if(Ue.side===2&&At.layers.test(Ie.layers)){let Xa=Ue.side;Ue.side=gt,Ue.needsUpdate=!0,Sr(At,Le,Ie,Ne,Ue,Gi),Ue.side=Xa,Ue.needsUpdate=!0,On=!0}}On===!0&&($.updateMultisampleRenderTarget(k),$.updateRenderTargetMipmap(k)),v.setRenderTarget(Ft),v.setClearColor(H,G),v.toneMapping=on}(se,fe,ie,re),ce&&T.viewport(W.copy(ce)),se.length>0&&$t(se,ie,re),fe.length>0&&$t(fe,ie,re),ye.length>0&&$t(ye,ie,re),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function $t(z,ie,re){let ce=ie.isScene===!0?ie.overrideMaterial:null;for(let se=0,fe=z.length;se<fe;se++){let ye=z[se],Ee=ye.object,Ce=ye.geometry,Le=ce===null?ye.material:ce,Ie=ye.group;Ee.layers.test(re.layers)&&Sr(Ee,ie,re,Ce,Le,Ie)}}function Sr(z,ie,re,ce,se,fe){z.onBeforeRender(v,ie,re,ce,se,fe),z.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),se.onBeforeRender(v,ie,re,ce,z,fe),se.transparent===!0&&se.side===2&&se.forceSinglePass===!1?(se.side=gt,se.needsUpdate=!0,v.renderBufferDirect(re,ie,ce,se,z,fe),se.side=Nn,se.needsUpdate=!0,v.renderBufferDirect(re,ie,ce,se,z,fe),se.side=2):v.renderBufferDirect(re,ie,ce,se,z,fe),z.onAfterRender(v,ie,re,ce,se,fe)}function Er(z,ie,re){ie.isScene!==!0&&(ie=B);let ce=K.get(z),se=m.state.lights,fe=m.state.shadowsArray,ye=se.state.version,Ee=he.getParameters(z,se.state,fe,ie,re),Ce=he.getProgramCacheKey(Ee),Le=ce.programs;ce.environment=z.isMeshStandardMaterial?ie.environment:null,ce.fog=ie.fog,ce.envMap=(z.isMeshStandardMaterial?oe:ae).get(z.envMap||ce.environment),Le===void 0&&(z.addEventListener("dispose",Tt),Le=new Map,ce.programs=Le);let Ie=Le.get(Ce);if(Ie!==void 0){if(ce.currentProgram===Ie&&ce.lightsStateVersion===ye)return jo(z,Ee),Ie}else Ee.uniforms=he.getUniforms(z),z.onBuild(re,Ee,v),z.onBeforeCompile(Ee,v),Ie=he.acquireProgram(Ee,Ce),Le.set(Ce,Ie),ce.uniforms=Ee.uniforms;let ze=ce.uniforms;return(z.isShaderMaterial||z.isRawShaderMaterial)&&z.clipping!==!0||(ze.clippingPlanes=ve.uniform),jo(z,Ee),ce.needsLights=function(Ze){return Ze.isMeshLambertMaterial||Ze.isMeshToonMaterial||Ze.isMeshPhongMaterial||Ze.isMeshStandardMaterial||Ze.isShadowMaterial||Ze.isShaderMaterial&&Ze.lights===!0}(z),ce.lightsStateVersion=ye,ce.needsLights&&(ze.ambientLightColor.value=se.state.ambient,ze.lightProbe.value=se.state.probe,ze.directionalLights.value=se.state.directional,ze.directionalLightShadows.value=se.state.directionalShadow,ze.spotLights.value=se.state.spot,ze.spotLightShadows.value=se.state.spotShadow,ze.rectAreaLights.value=se.state.rectArea,ze.ltc_1.value=se.state.rectAreaLTC1,ze.ltc_2.value=se.state.rectAreaLTC2,ze.pointLights.value=se.state.point,ze.pointLightShadows.value=se.state.pointShadow,ze.hemisphereLights.value=se.state.hemi,ze.directionalShadowMap.value=se.state.directionalShadowMap,ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,ze.spotShadowMap.value=se.state.spotShadowMap,ze.spotLightMatrix.value=se.state.spotLightMatrix,ze.spotLightMap.value=se.state.spotLightMap,ze.pointShadowMap.value=se.state.pointShadowMap,ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ce.currentProgram=Ie,ce.uniformsList=null,Ie}function Wo(z){if(z.uniformsList===null){let ie=z.currentProgram.getUniforms();z.uniformsList=Ti.seqWithValue(ie.seq,z.uniforms)}return z.uniformsList}function jo(z,ie){let re=K.get(z);re.outputColorSpace=ie.outputColorSpace,re.batching=ie.batching,re.instancing=ie.instancing,re.instancingColor=ie.instancingColor,re.skinning=ie.skinning,re.morphTargets=ie.morphTargets,re.morphNormals=ie.morphNormals,re.morphColors=ie.morphColors,re.morphTargetsCount=ie.morphTargetsCount,re.numClippingPlanes=ie.numClippingPlanes,re.numIntersection=ie.numClipIntersection,re.vertexAlphas=ie.vertexAlphas,re.vertexTangents=ie.vertexTangents,re.toneMapping=ie.toneMapping}Qe.setAnimationLoop(function(z){Ve&&Ve(z)}),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(z){Ve=z,Be.setAnimationLoop(z),z===null?Qe.stop():Qe.start()},Be.addEventListener("sessionstart",Ye),Be.addEventListener("sessionend",dt),this.render=function(z,ie){if(ie!==void 0&&ie.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(P===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(ie),ie=Be.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,ie,A),m=He.get(z,x.length),m.init(),x.push(m),L.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),_.setFromProjectionMatrix(L),C=this.localClippingEnabled,y=ve.init(this.clippingPlanes,C),g=_e.get(z,S.length),g.init(),S.push(g),_t(z,ie,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Y,F),this.info.render.frame++,y===!0&&ve.beginShadows();let re=m.state.shadowsArray;if(Re.render(re,z,ie),y===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),Se.render(g,z),m.setupLights(v._useLegacyLights),ie.isArrayCamera){let ce=ie.cameras;for(let se=0,fe=ce.length;se<fe;se++){let ye=ce[se];yt(g,z,ye,ye.viewport)}}else yt(g,z,ie);A!==null&&($.updateMultisampleRenderTarget(A),$.updateRenderTargetMipmap(A)),z.isScene===!0&&z.onAfterRender(v,z,ie),Xe.resetDefaultState(),U=-1,O=null,x.pop(),m=x.length>0?x[x.length-1]:null,S.pop(),g=S.length>0?S[S.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(z,ie,re){K.get(z.texture).__webglTexture=ie,K.get(z.depthTexture).__webglTexture=re;let ce=K.get(z);ce.__hasExternalTextures=!0,ce.__hasExternalTextures&&(ce.__autoAllocateDepthBuffer=re===void 0,ce.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,ie){let re=K.get(z);re.__webglFramebuffer=ie,re.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(z,ie=0,re=0){A=z,w=ie,E=re;let ce=!0,se=null,fe=!1,ye=!1;if(z){let Ee=K.get(z);Ee.__useDefaultFramebuffer!==void 0?(T.bindFramebuffer(te.FRAMEBUFFER,null),ce=!1):Ee.__webglFramebuffer===void 0?$.setupRenderTarget(z):Ee.__hasExternalTextures&&$.rebindTextures(z,K.get(z.texture).__webglTexture,K.get(z.depthTexture).__webglTexture);let Ce=z.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);let Le=K.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(se=Array.isArray(Le[ie])?Le[ie][re]:Le[ie],fe=!0):se=ee.isWebGL2&&z.samples>0&&$.useMultisampledRTT(z)===!1?K.get(z).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[re]:Le,W.copy(z.viewport),b.copy(z.scissor),R=z.scissorTest}else W.copy(j).multiplyScalar(J).floor(),b.copy(M).multiplyScalar(J).floor(),R=I;if(T.bindFramebuffer(te.FRAMEBUFFER,se)&&ee.drawBuffers&&ce&&T.drawBuffers(z,se),T.viewport(W),T.scissor(b),T.setScissorTest(R),fe){let Ee=K.get(z.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ee.__webglTexture,re)}else if(ye){let Ee=K.get(z.texture),Ce=ie||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ee.__webglTexture,re||0,Ce)}U=-1},this.readRenderTargetPixels=function(z,ie,re,ce,se,fe,ye){if(!z||!z.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=K.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){T.bindFramebuffer(te.FRAMEBUFFER,Ee);try{let Ce=z.texture,Le=Ce.format,Ie=Ce.type;if(Le!==tn&&Ge.convert(Le)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let ze=Ie===ar&&(Q.has("EXT_color_buffer_half_float")||ee.isWebGL2&&Q.has("EXT_color_buffer_float"));if(!(Ie===Yn||Ge.convert(Ie)===te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)||Ie===Pn&&(ee.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float"))||ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ie>=0&&ie<=z.width-ce&&re>=0&&re<=z.height-se&&te.readPixels(ie,re,ce,se,Ge.convert(Le),Ge.convert(Ie),fe)}finally{let Ce=A!==null?K.get(A).__webglFramebuffer:null;T.bindFramebuffer(te.FRAMEBUFFER,Ce)}}},this.copyFramebufferToTexture=function(z,ie,re=0){let ce=Math.pow(2,-re),se=Math.floor(ie.image.width*ce),fe=Math.floor(ie.image.height*ce);$.setTexture2D(ie,0),te.copyTexSubImage2D(te.TEXTURE_2D,re,0,0,z.x,z.y,se,fe),T.unbindTexture()},this.copyTextureToTexture=function(z,ie,re,ce=0){let se=ie.image.width,fe=ie.image.height,ye=Ge.convert(re.format),Ee=Ge.convert(re.type);$.setTexture2D(re,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,re.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,re.unpackAlignment),ie.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,ce,z.x,z.y,se,fe,ye,Ee,ie.image.data):ie.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,ce,z.x,z.y,ie.mipmaps[0].width,ie.mipmaps[0].height,ye,ie.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,ce,z.x,z.y,ye,Ee,ie.image),ce===0&&re.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),T.unbindTexture()},this.copyTextureToTexture3D=function(z,ie,re,ce,se=0){if(v.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let fe=z.max.x-z.min.x+1,ye=z.max.y-z.min.y+1,Ee=z.max.z-z.min.z+1,Ce=Ge.convert(ce.format),Le=Ge.convert(ce.type),Ie;if(ce.isData3DTexture)$.setTexture3D(ce,0),Ie=te.TEXTURE_3D;else{if(!ce.isDataArrayTexture&&!ce.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");$.setTexture2DArray(ce,0),Ie=te.TEXTURE_2D_ARRAY}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ce.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,ce.unpackAlignment);let ze=te.getParameter(te.UNPACK_ROW_LENGTH),Ze=te.getParameter(te.UNPACK_IMAGE_HEIGHT),Ft=te.getParameter(te.UNPACK_SKIP_PIXELS),on=te.getParameter(te.UNPACK_SKIP_ROWS),On=te.getParameter(te.UNPACK_SKIP_IMAGES),Je=re.isCompressedTexture?re.mipmaps[se]:re.image;te.pixelStorei(te.UNPACK_ROW_LENGTH,Je.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Je.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,z.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,z.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,z.min.z),re.isDataTexture||re.isData3DTexture?te.texSubImage3D(Ie,se,ie.x,ie.y,ie.z,fe,ye,Ee,Ce,Le,Je.data):re.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),te.compressedTexSubImage3D(Ie,se,ie.x,ie.y,ie.z,fe,ye,Ee,Ce,Je.data)):te.texSubImage3D(Ie,se,ie.x,ie.y,ie.z,fe,ye,Ee,Ce,Le,Je),te.pixelStorei(te.UNPACK_ROW_LENGTH,ze),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ze),te.pixelStorei(te.UNPACK_SKIP_PIXELS,Ft),te.pixelStorei(te.UNPACK_SKIP_ROWS,on),te.pixelStorei(te.UNPACK_SKIP_IMAGES,On),se===0&&ce.generateMipmaps&&te.generateMipmap(Ie),T.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?$.setTextureCube(z,0):z.isData3DTexture?$.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?$.setTexture2DArray(z,0):$.setTexture2D(z,0),T.unbindTexture()},this.resetState=function(){w=0,E=0,A=null,T.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Do?"display-p3":"srgb",t.unpackColorSpace=Oe.workingColorSpace===ka?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ke?Kn:Ic}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Kn?Ke:xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},io=class extends or{};io.prototype.isWebGL1Renderer=!0;var wa=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ta=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Aa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fs,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bt=new N,lr=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}setX(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Fe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Fe(t,this.array),i=Fe(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Fe(t,this.array),i=Fe(i,this.array),n=Fe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Fe(t,this.array),i=Fe(i,this.array),n=Fe(n,this.array),a=Fe(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cr=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_i,Yi=new N,yi=new N,bi=new N,Mi=new ue,Zi=new ue,kc=new we,Yr=new N,Ji=new N,Zr=new N,hc=new ue,Ts=new ue,uc=new ue,Ra=class extends vt{constructor(e=new cr){if(super(),this.isSprite=!0,this.type="Sprite",_i===void 0){_i=new je;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Aa(t,5);_i.setIndex([0,1,2,0,2,3]),_i.setAttribute("position",new lr(i,3,0,!1)),_i.setAttribute("uv",new lr(i,2,3,!1))}this.geometry=_i,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yi.setFromMatrixScale(this.matrixWorld),kc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yi.multiplyScalar(-bi.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let s=this.center;Jr(Yr.set(-.5,-.5,0),bi,s,yi,n,a),Jr(Ji.set(.5,-.5,0),bi,s,yi,n,a),Jr(Zr.set(.5,.5,0),bi,s,yi,n,a),hc.set(0,0),Ts.set(1,0),uc.set(1,1);let o=e.ray.intersectTriangle(Yr,Ji,Zr,!1,Yi);if(o===null&&(Jr(Ji.set(-.5,.5,0),bi,s,yi,n,a),Ts.set(0,1),o=e.ray.intersectTriangle(Yr,Zr,Ji,!1,Yi),o===null))return;let l=e.ray.origin.distanceTo(Yi);l<e.near||l>e.far||t.push({distance:l,point:Yi.clone(),uv:Ln.getInterpolation(Yi,Yr,Ji,Zr,hc,Ts,uc,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jr(r,e,t,i,n,a){Mi.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(Zi.x=a*Mi.x-n*Mi.y,Zi.y=n*Mi.x+a*Mi.y):Zi.copy(Mi),r.copy(e),r.x+=Zi.x,r.y+=Zi.y,r.applyMatrix4(kc)}var Bd=new N,Fd=new N;var Hd=new N,Gd=new nt,kd=new nt,Vd=new N,Wd=new we,jd=new N,Xd=new Zt,qd=new we,Yd=new Li;var Zd=new we,Jd=new we;var hr=class extends xt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Si=new we,dc=new we,Kr=[],pc=new Yt,hd=new we,Ki=new xe,$i=new Zt,Ca=class extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hr(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,hd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Si),pc.copy(e.boundingBox).applyMatrix4(Si),this.boundingBox.union(pc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Si),$i.copy(e.boundingSphere).applyMatrix4(Si),this.boundingSphere.union($i)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(i),e.ray.intersectsSphere($i)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Si),dc.multiplyMatrices(i,Si),Ki.matrixWorld=dc,Ki.raycast(e,Kr);for(let s=0,o=Kr.length;s<o;s++){let l=Kr[s];l.instanceId=a,l.object=this,t.push(l)}Kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hr(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ro=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];n.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var Kd=new we,$d=new we,Qd=new we,ep=new we,tp=new zi,np=new Yt,ip=new Zt,rp=new N,ap=new ro,sp=new xe;var op=new N,lp=new N,cp=new we,hp=new Li,up=new Zt;var dp=new N,pp=new N;var mp=new we,fp=new Li,gp=new Zt,vp=new N;var Ui=class extends Dt{constructor(e,t,i,n,a,s,o,l,c){super(e,t,i,n,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ot=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-s,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===s)return n/(a-1);let h=i[n];return(n+(s-h)/(i[n+1]-h))/(a-1)}getTangent(e,t){let n=e-1e-4,a=e+1e-4;n<0&&(n=0),a>1&&(a=1);let s=this.getPoint(n),o=this.getPoint(a),l=t||(s.isVector2?new ue:new N);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,n=[],a=[],s=[],o=new N,l=new we;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new N)}a[0]=new N,s[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),s[0].crossVectors(n[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(ht(n[p-1].dot(n[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(n[p],a[p])}if(t===!0){let p=Math.acos(ht(a[0].dot(a[e]),-1,1));p/=e,n[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),s[f].crossVectors(n[f],a[f])}return{tangents:n,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends Ot{constructor(e=0,t=0,i=1,n=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ue,n=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(a=s?0:n),this.aClockwise!==!0||s||(a===n?a=-n:a-=n);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ao=class extends ur{constructor(e,t,i,n,a,s){super(e,t,i,i,n,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Bo(){let r=0,e=0,t=0,i=0;function n(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){n(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,n(s,o,d,p)},calc:function(a){let s=a*a;return r+e*a+t*s+i*(s*a)}}}var $r=new N,As=new Bo,Rs=new Bo,Cs=new Bo,so=class extends Ot{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new N){let i=t,n=this.points,a=n.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=n[(c-1)%a]:($r.subVectors(n[0],n[1]).add(n[0]),o=$r);let u=n[c%a],d=n[(c+1)%a];if(this.closed||c+2<a?l=n[(c+2)%a]:($r.subVectors(n[a-1],n[a-2]).add(n[a-1]),l=$r),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),As.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),Rs.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),Cs.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(As.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Rs.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Cs.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(As.calc(h),Rs.calc(h),Cs.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new N().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mc(r,e,t,i,n){let a=.5*(i-e),s=.5*(n-t),o=r*r;return(2*t-2*i+a+s)*(r*o)+(-3*t+3*i-2*a-s)*o+a*r+t}function tr(r,e,t,i){return function(n,a){let s=1-n;return s*s*a}(r,e)+function(n,a){return 2*(1-n)*n*a}(r,t)+function(n,a){return n*n*a}(r,i)}function nr(r,e,t,i,n){return function(a,s){let o=1-a;return o*o*o*s}(r,e)+function(a,s){let o=1-a;return 3*o*o*a*s}(r,t)+function(a,s){return 3*(1-a)*a*a*s}(r,i)+function(a,s){return a*a*a*s}(r,n)}var Pa=class extends Ot{constructor(e=new ue,t=new ue,i=new ue,n=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ue){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(nr(e,n.x,a.x,s.x,o.x),nr(e,n.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends Ot{constructor(e=new N,t=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new N){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(nr(e,n.x,a.x,s.x,o.x),nr(e,n.y,a.y,s.y,o.y),nr(e,n.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends Ot{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Ot{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Ot{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(tr(e,n.x,a.x,s.x),tr(e,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Ot{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(tr(e,n.x,a.x,s.x),tr(e,n.y,a.y,s.y),tr(e,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Ot{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,n=this.points,a=(n.length-1)*e,s=Math.floor(a),o=a-s,l=n[s===0?s:s-1],c=n[s],h=n[s>n.length-2?n.length-1:s+1],u=n[s>n.length-3?n.length-1:s+2];return i.set(mc(o,l.x,c.x,h.x,u.x),mc(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ue().fromArray(n))}return this}},Ua=Object.freeze({__proto__:null,ArcCurve:ao,CatmullRomCurve3:so,CubicBezierCurve:Pa,CubicBezierCurve3:oo,EllipseCurve:ur,LineCurve:La,LineCurve3:lo,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:za,SplineCurve:Na}),co=class extends Ot{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ua[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let s=n[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let s=a[n],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Ua[n.type]().fromJSON(n))}return this}},dr=class extends co{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new La(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new Ia(this.currentPoint.clone(),new ue(e,t),new ue(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,s){let o=new Pa(this.currentPoint.clone(),new ue(e,t),new ue(i,n),new ue(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,a,s),this}absarc(e,t,i,n,a,s){return this.absellipse(e,t,i,i,n,a,s),this}ellipse(e,t,i,n,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,a,s,o,l),this}absellipse(e,t,i,n,a,s,o,l){let c=new ur(e,t,i,n,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Da=class r extends je{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ht(n,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new N,d=new ue,p=new N,f=new N,g=new N,m=0,S=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,S=e[x+1].y-e[x].y,p.x=1*S,p.y=-m,p.z=0*S,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,S=e[x+1].y-e[x].y,p.x=1*S,p.y=-m,p.z=0*S,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let v=i+x*h*n,P=Math.sin(v),w=Math.cos(v);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*P,u.y=e[E].y,u.z=e[E].x*w,s.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);let A=l[3*E+0]*P,U=l[3*E+1],O=l[3*E+0]*w;c.push(A,U,O)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let P=v+x*e.length,w=P,E=P+e.length,A=P+e.length+1,U=P+1;a.push(w,E,U),a.push(A,U,E)}this.setIndex(a),this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ho=class r extends Da{constructor(e=1,t=1,i=4,n=8){let a=new dr;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},pr=class r extends je{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new N,h=new ue;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class r extends je{constructor(e=1,t=1,i=1,n=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,g=[],m=i/2,S=0;function x(v){let P=f,w=new ue,E=new N,A=0,U=v===!0?e:t,O=v===!0?1:-1;for(let b=1;b<=n;b++)u.push(0,m*O,0),d.push(0,O,0),p.push(.5,.5),f++;let W=f;for(let b=0;b<=n;b++){let R=b/n*l+o,H=Math.cos(R),G=Math.sin(R);E.x=U*G,E.y=m*O,E.z=U*H,u.push(E.x,E.y,E.z),d.push(0,O,0),w.x=.5*H+.5,w.y=.5*G*O+.5,p.push(w.x,w.y),f++}for(let b=0;b<n;b++){let R=P+b,H=W+b;v===!0?h.push(H,H+1,R):h.push(H+1,H,R),A+=3}c.addGroup(S,A,v===!0?1:2),S+=A}(function(){let v=new N,P=new N,w=0,E=(t-e)/i;for(let A=0;A<=a;A++){let U=[],O=A/a,W=O*(t-e)+e;for(let b=0;b<=n;b++){let R=b/n,H=R*l+o,G=Math.sin(H),Z=Math.cos(H);P.x=W*G,P.y=-O*i+m,P.z=W*Z,u.push(P.x,P.y,P.z),v.set(G,E,Z).normalize(),d.push(v.x,v.y,v.z),p.push(R,1-O),U.push(f++)}g.push(U)}for(let A=0;A<n;A++)for(let U=0;U<a;U++){let O=g[U][A],W=g[U+1][A],b=g[U+1][A+1],R=g[U][A+1];h.push(O,W,R),h.push(W,b,R),w+=6}c.addGroup(S,w,0),S+=w})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mr=class r extends Rt{constructor(e=1,t=1,i=32,n=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qn=class r extends je{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let a=[],s=[];function o(d,p,f,g){let m=g+1,S=[];for(let x=0;x<=m;x++){S[x]=[];let v=d.clone().lerp(f,x/m),P=p.clone().lerp(f,x/m),w=m-x;for(let E=0;E<=w;E++)S[x][E]=E===0&&x===m?v:v.clone().lerp(P,E/w)}for(let x=0;x<m;x++)for(let v=0;v<2*(m-x)-1;v++){let P=Math.floor(v/2);v%2==0?(l(S[x][P+1]),l(S[x+1][P]),l(S[x][P])):(l(S[x][P+1]),l(S[x+1][P+1]),l(S[x+1][P]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(s[p]=d.x-1),f.x===0&&f.z===0&&(s[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new N,f=new N,g=new N;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(n),function(d){let p=new N;for(let f=0;f<a.length;f+=3)p.x=a[f+0],p.y=a[f+1],p.z=a[f+2],p.normalize().multiplyScalar(d),a[f+0]=p.x,a[f+1]=p.y,a[f+2]=p.z}(i),function(){let d=new N;for(let f=0;f<a.length;f+=3){d.x=a[f+0],d.y=a[f+1],d.z=a[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(g,1-m)}var p;(function(){let f=new N,g=new N,m=new N,S=new N,x=new ue,v=new ue,P=new ue;for(let w=0,E=0;w<a.length;w+=9,E+=6){f.set(a[w+0],a[w+1],a[w+2]),g.set(a[w+3],a[w+4],a[w+5]),m.set(a[w+6],a[w+7],a[w+8]),x.set(s[E+0],s[E+1]),v.set(s[E+2],s[E+3]),P.set(s[E+4],s[E+5]),S.copy(f).add(g).add(m).divideScalar(3);let A=u(S);h(x,E+0,f,A),h(v,E+2,g,A),h(P,E+4,m,A)}})(),function(){for(let f=0;f<s.length;f+=6){let g=s[f+0],m=s[f+2],S=s[f+4],x=Math.max(g,m,S),v=Math.min(g,m,S);x>.9&&v<.1&&(g<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),S<.2&&(s[f+4]+=1))}}()}(),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(a.slice(),3)),this.setAttribute("uv",new Me(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},fr=class r extends Qn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Qr=new N,ea=new N,Ps=new N,ta=new Ln,uo=class extends je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),a=Math.cos(aa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:S}=ta;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),S.fromBufferAttribute(o,c[2]),ta.getNormal(Ps),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(S.x*n)},${Math.round(S.y*n)},${Math.round(S.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let v=(x+1)%3,P=u[x],w=u[v],E=ta[h[x]],A=ta[h[v]],U=`${P}_${w}`,O=`${w}_${P}`;O in d&&d[O]?(Ps.dot(d[O].normal)<=a&&(p.push(E.x,E.y,E.z),p.push(A.x,A.y,A.z)),d[O]=null):U in d||(d[U]={index0:c[x],index1:c[v],normal:Ps.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];Qr.fromBufferAttribute(o,g),ea.fromBufferAttribute(o,m),p.push(Qr.x,Qr.y,Qr.z),p.push(ea.x,ea.y,ea.z)}this.setAttribute("position",new Me(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},an=class extends dr{constructor(e){super(e),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new dr().fromJSON(n))}return this}},ud=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,a=fc(r,0,n,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=function(f,g,m,S){let x=[],v,P,w,E,A;for(v=0,P=g.length;v<P;v++)w=g[v]*S,E=v<P-1?g[v+1]*S:f.length,A=fc(f,w,E,S,!1),A===A.next&&(A.steiner=!0),x.push(_d(A));for(x.sort(gd),v=0;v<x.length;v++)m=vd(x[v],m);return m}(r,e,a,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return gr(a,s,t,o,l,p,0),s};function fc(r,e,t,i,n){let a,s;if(n===function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(r,e,t,i)>0)for(a=e;a<t;a+=i)s=gc(a,r[a],r[a+1],s);else for(a=t-i;a>=e;a-=i)s=gc(a,r[a],r[a+1],s);return s&&Wa(s,s.next)&&(xr(s),s=s.next),s}function ei(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Wa(i,i.next)&&$e(i.prev,i,i.next)!==0)i=i.next;else{if(xr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function gr(r,e,t,i,n,a,s){if(!r)return;!s&&a&&function(h,u,d,p){let f=h;do f.z===0&&(f.z=po(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(g){let m,S,x,v,P,w,E,A,U=1;do{for(S=g,g=null,P=null,w=0;S;){for(w++,x=S,E=0,m=0;m<U&&(E++,x=x.nextZ,x);m++);for(A=U;E>0||A>0&&x;)E!==0&&(A===0||!x||S.z<=x.z)?(v=S,S=S.nextZ,E--):(v=x,x=x.nextZ,A--),P?P.nextZ=v:g=v,v.prevZ=P,P=v;S=x}P.nextZ=null,U*=2}while(w>1)}(f)}(r,i,n,a);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,a?pd(r,i,n,a):dd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),xr(r),r=l.next,c=l.next;else if((r=l)===c){s?s===1?gr(r=md(ei(r),e,t),e,t,i,n,a,2):s===2&&fd(r,e,t,i,n,a):gr(ei(r),e,t,i,n,a,1);break}}function dd(r){let e=r.prev,t=r,i=r.next;if($e(e,t,i)>=0)return!1;let n=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=n<a?n<s?n:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=n>a?n>s?n:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ei(n,o,a,l,s,c,f.x,f.y)&&$e(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function pd(r,e,t,i){let n=r.prev,a=r,s=r.next;if($e(n,a,s)>=0)return!1;let o=n.x,l=a.x,c=s.x,h=n.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,S=po(p,f,e,t,i),x=po(g,m,e,t,i),v=r.prevZ,P=r.nextZ;for(;v&&v.z>=S&&P&&P.z<=x;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==n&&v!==s&&Ei(o,h,l,u,c,d,v.x,v.y)&&$e(v.prev,v,v.next)>=0||(v=v.prevZ,P.x>=p&&P.x<=g&&P.y>=f&&P.y<=m&&P!==n&&P!==s&&Ei(o,h,l,u,c,d,P.x,P.y)&&$e(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;v&&v.z>=S;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==n&&v!==s&&Ei(o,h,l,u,c,d,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;P&&P.z<=x;){if(P.x>=p&&P.x<=g&&P.y>=f&&P.y<=m&&P!==n&&P!==s&&Ei(o,h,l,u,c,d,P.x,P.y)&&$e(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function md(r,e,t){let i=r;do{let n=i.prev,a=i.next.next;!Wa(n,a)&&Vc(n,i,i.next,a)&&vr(n,a)&&vr(a,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),xr(i),xr(i.next),i=r=a),i=i.next}while(i!==r);return ei(i)}function fd(r,e,t,i,n,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&yd(s,o)){let l=Wc(s,o);return s=ei(s,s.next),l=ei(l,l.next),gr(s,e,t,i,n,a,0),void gr(l,e,t,i,n,a,0)}o=o.next}s=s.next}while(s!==r)}function gd(r,e){return r.x-e.x}function vd(r,e){let t=function(n,a){let s,o=a,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,f,g=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Ei(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),vr(o,n)&&(f<g||f===g&&(o.x>s.x||o.x===s.x&&xd(s,o)))&&(s=o,g=f)),o=o.next;while(o!==u);return s}(r,e);if(!t)return e;let i=Wc(t,r);return ei(i,i.next),ei(t,t.next)}function xd(r,e){return $e(r.prev,r,e.prev)<0&&$e(e.next,r,r.next)<0}function po(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function _d(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ei(r,e,t,i,n,a,s,o){return(n-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(n-s)*(i-o)}function yd(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Vc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1}(r,e)&&(vr(r,e)&&vr(e,r)&&function(t,i){let n=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&s<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==t);return a}(r,e)&&($e(r.prev,r,e.prev)||$e(r,e.prev,e))||Wa(r,e)&&$e(r.prev,r,r.next)>0&&$e(e.prev,e,e.next)>0)}function $e(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Wa(r,e){return r.x===e.x&&r.y===e.y}function Vc(r,e,t,i){let n=ia($e(r,e,t)),a=ia($e(r,e,i)),s=ia($e(t,i,r)),o=ia($e(t,i,e));return n!==a&&s!==o||!(n!==0||!na(r,t,e))||!(a!==0||!na(r,i,e))||!(s!==0||!na(t,r,i))||!(o!==0||!na(t,e,i))}function na(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ia(r){return r>0?1:r<0?-1:0}function vr(r,e){return $e(r.prev,r,r.next)<0?$e(r,e,r.next)>=0&&$e(r,r.prev,e)>=0:$e(r,e,r.prev)<0||$e(r,r.next,e)<0}function Wc(r,e){let t=new mo(r.i,r.x,r.y),i=new mo(e.i,e.x,e.y),n=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function gc(r,e,t,i){let n=new mo(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function xr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function mo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var zn=class r{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];vc(e),xc(i,e);let s=e.length;t.forEach(vc);for(let l=0;l<t.length;l++)n.push(s),s+=t[l].length,xc(i,t[l]);let o=ud(i,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function vc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function xc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Mn=class r extends je{constructor(e=new an([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:bd,v,P,w,E,A,U=!1;S&&(v=S.getSpacedPoints(h),U=!0,d=!1,P=S.computeFrenetFrames(h,!1),w=new N,E=new N,A=new N),d||(m=0,p=0,f=0,g=0);let O=o.extractPoints(c),W=O.shape,b=O.holes;if(!zn.isClockWise(W)){W=W.reverse();for(let D=0,B=b.length;D<B;D++){let q=b[D];zn.isClockWise(q)&&(b[D]=q.reverse())}}let R=zn.triangulateShape(W,b),H=W;for(let D=0,B=b.length;D<B;D++){let q=b[D];W=W.concat(q)}function G(D,B,q){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(B,q)}let Z=W.length,X=R.length;function J(D,B,q){let Q,ee,T,ne=D.x-B.x,K=D.y-B.y,$=q.x-D.x,ae=q.y-D.y,oe=ne*ne+K*K,le=ne*ae-K*$;if(Math.abs(le)>Number.EPSILON){let de=Math.sqrt(oe),me=Math.sqrt($*$+ae*ae),he=B.x-K/de,ge=B.y+ne/de,_e=((q.x-ae/me-he)*ae-(q.y+$/me-ge)*$)/(ne*ae-K*$);Q=he+ne*_e-D.x,ee=ge+K*_e-D.y;let He=Q*Q+ee*ee;if(He<=2)return new ue(Q,ee);T=Math.sqrt(He/2)}else{let de=!1;ne>Number.EPSILON?$>Number.EPSILON&&(de=!0):ne<-Number.EPSILON?$<-Number.EPSILON&&(de=!0):Math.sign(K)===Math.sign(ae)&&(de=!0),de?(Q=-K,ee=ne,T=Math.sqrt(oe)):(Q=ne,ee=K,T=Math.sqrt(oe/2))}return new ue(Q/T,ee/T)}let Y=[];for(let D=0,B=H.length,q=B-1,Q=D+1;D<B;D++,q++,Q++)q===B&&(q=0),Q===B&&(Q=0),Y[D]=J(H[D],H[q],H[Q]);let F=[],j,M=Y.concat();for(let D=0,B=b.length;D<B;D++){let q=b[D];j=[];for(let Q=0,ee=q.length,T=ee-1,ne=Q+1;Q<ee;Q++,T++,ne++)T===ee&&(T=0),ne===ee&&(ne=0),j[Q]=J(q[Q],q[T],q[ne]);F.push(j),M=M.concat(j)}for(let D=0;D<m;D++){let B=D/m,q=p*Math.cos(B*Math.PI/2),Q=f*Math.sin(B*Math.PI/2)+g;for(let ee=0,T=H.length;ee<T;ee++){let ne=G(H[ee],Y[ee],Q);y(ne.x,ne.y,-q)}for(let ee=0,T=b.length;ee<T;ee++){let ne=b[ee];j=F[ee];for(let K=0,$=ne.length;K<$;K++){let ae=G(ne[K],j[K],Q);y(ae.x,ae.y,-q)}}}let I=f+g;for(let D=0;D<Z;D++){let B=d?G(W[D],M[D],I):W[D];U?(E.copy(P.normals[0]).multiplyScalar(B.x),w.copy(P.binormals[0]).multiplyScalar(B.y),A.copy(v[0]).add(E).add(w),y(A.x,A.y,A.z)):y(B.x,B.y,0)}for(let D=1;D<=h;D++)for(let B=0;B<Z;B++){let q=d?G(W[B],M[B],I):W[B];U?(E.copy(P.normals[D]).multiplyScalar(q.x),w.copy(P.binormals[D]).multiplyScalar(q.y),A.copy(v[D]).add(E).add(w),y(A.x,A.y,A.z)):y(q.x,q.y,u/h*D)}for(let D=m-1;D>=0;D--){let B=D/m,q=p*Math.cos(B*Math.PI/2),Q=f*Math.sin(B*Math.PI/2)+g;for(let ee=0,T=H.length;ee<T;ee++){let ne=G(H[ee],Y[ee],Q);y(ne.x,ne.y,u+q)}for(let ee=0,T=b.length;ee<T;ee++){let ne=b[ee];j=F[ee];for(let K=0,$=ne.length;K<$;K++){let ae=G(ne[K],j[K],Q);U?y(ae.x,ae.y+v[h-1].y,v[h-1].x+q):y(ae.x,ae.y,u+q)}}}function _(D,B){let q=D.length;for(;--q>=0;){let Q=q,ee=q-1;ee<0&&(ee=D.length-1);for(let T=0,ne=h+2*m;T<ne;T++){let K=Z*T,$=Z*(T+1);k(B+Q+K,B+ee+K,B+ee+$,B+Q+$)}}}function y(D,B,q){l.push(D),l.push(B),l.push(q)}function C(D,B,q){L(D),L(B),L(q);let Q=n.length/3,ee=x.generateTopUV(i,n,Q-3,Q-2,Q-1);V(ee[0]),V(ee[1]),V(ee[2])}function k(D,B,q,Q){L(D),L(B),L(Q),L(B),L(q),L(Q);let ee=n.length/3,T=x.generateSideWallUV(i,n,ee-6,ee-3,ee-2,ee-1);V(T[0]),V(T[1]),V(T[3]),V(T[1]),V(T[2]),V(T[3])}function L(D){n.push(l[3*D+0]),n.push(l[3*D+1]),n.push(l[3*D+2])}function V(D){a.push(D.x),a.push(D.y)}(function(){let D=n.length/3;if(d){let B=0,q=Z*B;for(let Q=0;Q<X;Q++){let ee=R[Q];C(ee[2]+q,ee[1]+q,ee[0]+q)}B=h+2*m,q=Z*B;for(let Q=0;Q<X;Q++){let ee=R[Q];C(ee[0]+q,ee[1]+q,ee[2]+q)}}else{for(let B=0;B<X;B++){let q=R[B];C(q[2],q[1],q[0])}for(let B=0;B<X;B++){let q=R[B];C(q[0]+Z*h,q[1]+Z*h,q[2]+Z*h)}}i.addGroup(D,n.length/3-D,0)})(),function(){let D=n.length/3,B=0;_(H,B),B+=H.length;for(let q=0,Q=b.length;q<Q;q++){let ee=b[q];_(ee,B),B+=ee.length}i.addGroup(D,n.length/3-D,1)}()}this.setAttribute("position",new Me(n,3)),this.setAttribute("uv",new Me(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Ua[n.type]().fromJSON(n)),new r(i,e.options)}},bd={generateTopUV:function(r,e,t,i,n){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ue(a,s),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(r,e,t,i,n,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],g=e[3*a],m=e[3*a+1],S=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new ue(s,1-l),new ue(c,1-u),new ue(d,1-f),new ue(g,1-S)]:[new ue(o,1-l),new ue(h,1-u),new ue(p,1-f),new ue(m,1-S)]}},ti=class r extends Qn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fo=class r extends Qn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},go=class r extends je{constructor(e=.5,t=1,i=32,n=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new N,f=new ue;for(let g=0;g<=n;g++){for(let m=0;m<=i;m++){let S=a+m/i*s;p.x=u*Math.cos(S),p.y=u*Math.sin(S),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<n;g++){let m=g*(i+1);for(let S=0;S<i;S++){let x=S+m,v=x,P=x+i+1,w=x+i+2,E=x+1;o.push(v,P,E),o.push(P,w,E)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_r=class r extends je{constructor(e=new an([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;zn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,S=f.length;m<S;m++){let x=f[m];zn.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=zn.triangulateShape(p,f);for(let m=0,S=f.length;m<S;m++){let x=f[m];p=p.concat(x)}for(let m=0,S=p.length;m<S;m++){let x=p[m];n.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let m=0,S=g.length;m<S;m++){let x=g[m],v=x[0]+u,P=x[1]+u,w=x[2]+u;i.push(v,P,w),l+=3}}this.setIndex(i),this.setAttribute("position",new Me(n,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,a=t.length;n<a;n++){let s=t[n];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i}(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let s=t[e.shapes[n]];i.push(s)}return new r(i,e.curveSegments)}},vo=class r extends je{constructor(e=1,t=32,i=16,n=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],f=[],g=[],m=[];for(let S=0;S<=i;S++){let x=[],v=S/i,P=0;S===0&&s===0?P=.5/t:S===i&&l===Math.PI&&(P=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(n+E*a)*Math.sin(s+v*o),u.y=e*Math.cos(s+v*o),u.z=e*Math.sin(n+E*a)*Math.sin(s+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(E+P,1-v),x.push(c++)}h.push(x)}for(let S=0;S<i;S++)for(let x=0;x<t;x++){let v=h[S][x+1],P=h[S][x],w=h[S+1][x],E=h[S+1][x+1];(S!==0||s>0)&&p.push(v,P,E),(S!==i-1||l<Math.PI)&&p.push(P,w,E)}this.setIndex(p),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(g,3)),this.setAttribute("uv",new Me(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},xo=class r extends Qn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Di=class r extends je{constructor(e=1,t=.4,i=12,n=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);let s=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let g=f/n*a,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let g=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,S=(n+1)*(p-1)+f,x=(n+1)*p+f;s.push(g,m,x),s.push(m,S,x)}this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},_o=class r extends je{constructor(e=1,t=.4,i=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:a,q:s},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new N,d=new N,p=new N,f=new N,g=new N,m=new N,S=new N;for(let v=0;v<=i;++v){let P=v/i*a*Math.PI*2;x(P,a,s,e,p),x(P+.01,a,s,e,f),m.subVectors(f,p),S.addVectors(f,p),g.crossVectors(m,S),S.crossVectors(g,m),g.normalize(),S.normalize();for(let w=0;w<=n;++w){let E=w/n*Math.PI*2,A=-t*Math.cos(E),U=t*Math.sin(E);u.x=p.x+(A*S.x+U*g.x),u.y=p.y+(A*S.y+U*g.y),u.z=p.z+(A*S.z+U*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/i),h.push(w/n)}}for(let v=1;v<=i;v++)for(let P=1;P<=n;P++){let w=(n+1)*(v-1)+(P-1),E=(n+1)*v+(P-1),A=(n+1)*v+P,U=(n+1)*(v-1)+P;o.push(w,E,U),o.push(E,A,U)}function x(v,P,w,E,A){let U=Math.cos(v),O=Math.sin(v),W=w/P*v,b=Math.cos(W);A.x=E*(2+b)*.5*U,A.y=E*(2+b)*O*.5,A.z=E*Math.sin(W)*.5}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},yo=class r extends je{constructor(e=new za(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new N,l=new N,c=new ue,h=new N,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let S=s.normals[m],x=s.binormals[m];for(let v=0;v<=n;v++){let P=v/n*Math.PI*2,w=Math.sin(P),E=-Math.cos(P);l.x=E*S.x+w*x.x,l.y=E*S.y+w*x.y,l.z=E*S.z+w*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(a===!1?t:0),function(){for(let m=0;m<=t;m++)for(let S=0;S<=n;S++)c.x=m/t,c.y=S/n,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let S=1;S<=n;S++){let x=(n+1)*(m-1)+(S-1),v=(n+1)*m+(S-1),P=(n+1)*m+S,w=(n+1)*(m-1)+S;f.push(x,v,w),f.push(v,P,w)}}()})(),this.setIndex(f),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ua[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},bo=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new N,a=new N;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),S=o.getX(p+(g+1)%3);n.fromBufferAttribute(s,m),a.fromBufferAttribute(s,S),_c(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),_c(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Me(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _c(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var xp=Object.freeze({__proto__:null,BoxGeometry:yn,CapsuleGeometry:ho,CircleGeometry:pr,ConeGeometry:mr,CylinderGeometry:Rt,DodecahedronGeometry:fr,EdgesGeometry:uo,ExtrudeGeometry:Mn,IcosahedronGeometry:ti,LatheGeometry:Da,OctahedronGeometry:fo,PlaneGeometry:Ni,PolyhedronGeometry:Qn,RingGeometry:go,ShapeGeometry:_r,SphereGeometry:vo,TetrahedronGeometry:xo,TorusGeometry:Di,TorusKnotGeometry:_o,TubeGeometry:yo,WireframeGeometry:bo});var Oi=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ra(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Md(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Bi=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=t[++i],e<n)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let s=0;s!==n;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends Bi{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,s=e+1,o=n[a],l=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case Sl:a=e,o=2*t-i;break;case El:a=n.length-2,o=t+n[a]-n[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Sl:s=e,l=2*i-t;break;case El:s=1,l=i+n[1]-n[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),g=f*f,m=g*f,S=-d*m+2*d*g-d*f,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*g+.5*f,P=p*m-p*g;for(let w=0;w!==o;++w)a[w]=S*s[h+w]+x*s[c+w]+v*s[l+w]+P*s[u+w];return a}},So=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},Eo=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},qt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case ns:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ns}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,a=0,s=n-1;for(;a!==n&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(n!==void 0&&Md(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ns,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};qt.prototype.TimeBufferType=Float32Array,qt.prototype.ValueBufferType=Float32Array,qt.prototype.DefaultInterpolation=la;var Xn=class extends qt{};Xn.prototype.ValueTypeName="bool",Xn.prototype.ValueBufferType=Array,Xn.prototype.DefaultInterpolation=oa,Xn.prototype.InterpolantFactoryMethodLinear=void 0,Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends qt{};wo.prototype.ValueTypeName="color";var To=class extends qt{};To.prototype.ValueTypeName="number";var Ao=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)rn.slerpFlat(a,0,s,c-o,s,c,l);return a}},ir=class extends qt{InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion",ir.prototype.DefaultInterpolation=la,ir.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends qt{};qn.prototype.ValueTypeName="string",qn.prototype.ValueBufferType=Array,qn.prototype.DefaultInterpolation=oa,qn.prototype.InterpolantFactoryMethodLinear=void 0,qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends qt{};Ro.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,i){let n=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Sd=new Co,Po=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oa=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ba=class extends Oa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ls=new we,yc=new N,bc=new N,Lo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yc.setFromMatrixPosition(e.matrixWorld),t.position.copy(yc),bc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bc),t.updateMatrixWorld(),Ls.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ls),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _p=new we,yp=new N,bp=new N;var Io=class extends Lo{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Io}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Mp=new we,Sp=new we,Ep=new we;var wp=new N,Tp=new rn,Ap=new N,Rp=new N;var Cp=new N,Pp=new rn,Lp=new N,Ip=new N;var Fo="\\[\\]\\.:\\/",Ed=new RegExp("["+Fo+"]","g"),Is="[^"+Fo+"]",wd="[^"+Fo.replace("\\.","")+"]",Td=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Is)+/(WCOD+)?/.source.replace("WCOD",wd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Is)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Is)+"$"),Ad=["material","materials","bones","map"],qe=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(e){let t=Td.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Ad.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[n];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=class{constructor(r,e,t){let i=t||qe.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray],qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zp=new Float32Array(1);var Np=new ue;var Up=new N,Dp=new N;var Op=new N;var Bp=new N,Fp=new we,Hp=new we;var Gp=new N,kp=new Te,Vp=new Te;var Wp=new N,jp=new N,Xp=new N;var qp=new N,Yp=new sr;var Zp=new Yt;var Jp=new N;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zs}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zs);function qc(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),a={},s={},o=r[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Xc(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<s[h].length;++g)p.push(s[h][g][d]);let f=Xc(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Xc(r){let e,t,i,n=-1,a=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.array.length}let s=new e(a),o=0;for(let c=0;c<r.length;++c)s.set(r[c].array,o),o+=r[c].array.length;let l=new xt(s,t,i);return n!==void 0&&(l.gpuType=n),l}function It(r,e){let t=new Te(r),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.max(0,Math.min(1,i.l+e))),"#"+t.getHexString()}function Go(r){let e=r;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Rd(r,e){let i=document.createElement("canvas");i.width=i.height=256;let n=i.getContext("2d"),a=Go(7+r.length*31);n.fillStyle=e,n.fillRect(0,0,256,256);let s=(l,c)=>{for(let h=0;h<l;h++)n.fillStyle=It(e,(a()-.5)*c),n.globalAlpha=.35,n.fillRect(a()*256,a()*256,2+a()*4,2+a()*4);n.globalAlpha=1};if(r==="pizarra"){for(let h=0;h<4;h++)for(let u=0;u<4;u++){let d=u%2*64/2;n.fillStyle=It(e,(a()-.5)*.13),n.fillRect(h*64+d,u*64,64,64),n.fillStyle=It(e,(a()-.5)*.3),n.globalAlpha=.25,n.fillRect(h*64+d+a()*64*.5,u*64+a()*64*.5,64*.4,64*.3),n.globalAlpha=1}n.strokeStyle=It(e,-.08),n.lineWidth=2;for(let h=0;h<=4;h++)n.beginPath(),n.moveTo(0,h*64),n.lineTo(256,h*64),n.stroke();for(let h=0;h<4;h++)for(let u=0;u<=4;u++){let d=u*64+h%2*64/2;n.beginPath(),n.moveTo(d%256,h*64),n.lineTo(d%256,(h+1)*64),n.stroke()}}else if(r==="tablas"){let c=42.666666666666664;for(let h=0;h<6;h++)n.fillStyle=It(e,(a()-.5)*.12),n.fillRect(h*c,0,c,256);n.strokeStyle=It(e,-.2),n.lineWidth=2;for(let h=0;h<=6;h++)n.beginPath(),n.moveTo(h*c,0),n.lineTo(h*c,256),n.stroke();for(let h=0;h<60;h++){n.strokeStyle=It(e,(a()-.5)*.15),n.globalAlpha=.5;let u=a()*256;n.beginPath(),n.moveTo(u,a()*256),n.lineTo(u+1,a()*256),n.stroke()}n.globalAlpha=1}else if(r==="sillares"||r==="lajas"){let l=r==="lajas"?7:5,c=0;for(let h=0;h<l;h++){let u=256/l,d=-a()*40;for(;d<256;){let p=(r==="lajas"?50:40)+a()*60;n.fillStyle=It(e,(a()-.5)*(r==="lajas"?.35:.22)),n.fillRect(d+2,c+2,p-4,u-4),d+=p}c+=u}s(500,.3)}else if(r==="azulejo"){n.strokeStyle=It(e,-.12),n.lineWidth=2;for(let h=0;h<=8;h++)n.beginPath(),n.moveTo(h*32,0),n.lineTo(h*32,256),n.stroke(),n.beginPath(),n.moveTo(0,h*32),n.lineTo(256,h*32),n.stroke()}else if(r==="cuadros"){for(let h=0;h<4;h++)for(let u=0;u<4;u++)n.fillStyle=(h+u)%2?"#f5f3ee":e,n.fillRect(h*64,u*64,64,64);n.strokeStyle="#ddd",n.lineWidth=2;for(let h=0;h<=4;h++)n.beginPath(),n.moveTo(h*64,0),n.lineTo(h*64,256),n.stroke(),n.beginPath(),n.moveTo(0,h*64),n.lineTo(256,h*64),n.stroke()}else if(r==="tejas"){for(let h=0;h<8;h++)n.fillStyle=It(e,(h%2?-.05:.04)+(a()-.5)*.06),n.fillRect(0,h*32,256,32),n.fillStyle=It(e,-.15),n.fillRect(0,h*32+32-3,256,3);s(300,.2)}else if(r==="rayado"){n.strokeStyle=It(e,-.15),n.lineWidth=6;for(let l=-256;l<256*2;l+=32)n.beginPath(),n.moveTo(l,0),n.lineTo(l+256,256),n.stroke()}else if(r==="cesped")for(let l=0;l<2500;l++)n.fillStyle=It(e,(a()-.5)*.25),n.fillRect(a()*256,a()*256,2,3+a()*4);else s(1400,.12);let o=new Ui(i);return o.wrapS=o.wrapT=rr,o.colorSpace=Ke,o.anisotropy=4,o}var Ho={};function Cd(r){if(Ho[r])return Ho[r];let e=window.CASA.materiales[r]||{color:r.startsWith("#")?r:"#ff00ff"},t={color:e.color,roughness:e.metal?.35:.88,metalness:e.metal||0};e.textura&&(t.map=Rd(e.textura,e.color),t.map.repeat.set(1/(e.escala||1),1/(e.escala||1)),t.color="#ffffff");let i;return e.vidrio?i=new Oi({color:e.color,roughness:.08,metalness:.1,transparent:!0,opacity:.38,depthWrite:!1}):i=new Oi(t),r==="fuego"&&(i.emissive=new Te("#ff7a2a"),i.emissiveIntensity=1.6),e.emisivo&&(i.emissive=new Te(e.emisivo),i.emissiveIntensity=1),i.userData.opacidad=i.opacity,i.userData.transparente=i.transparent,Ho[r]=i,i}var Hi=class{constructor(e,t,i){this.id=e,this.nombre=t,this.nivel=i,this.group=new Xt,this.group.name=e,this.frontal=new Xt,this.frontal.name=e+"-frontal",this.group.add(this.frontal),this.mats={},this.opacidad=1,this.offset=0,this.pick=[]}m(e){if(!this.mats[e]){let t=Cd(e),i=t.clone();i.userData={...t.userData},this.mats[e]=i}return this.mats[e]}ponerOpacidad(e){if(!(Math.abs(e-this.opacidad)<.001)){this.opacidad=e;for(let t in this.mats){let i=this.mats[t];i.opacity=i.userData.opacidad*e,i.transparent=i.userData.transparente||e<.999,i.depthWrite=!i.userData.transparente&&e>.6}}}};function Jt(r,e,t){let i=new yn(r,e,t),n=i.attributes.uv,a=[[t,e],[t,e],[r,t],[r,t],[r,e],[r,e]];for(let s=0;s<6;s++)for(let o=0;o<4;o++){let l=s*4+o;n.setXY(l,n.getX(l)*a[s][0],n.getY(l)*a[s][1])}return i}function be(r,e,t,i,n,a,s,o,l,c=!0){if(s<=.001||o<=.001||l<=.001)return null;let h=Array.isArray(t)?t.map(d=>e.m(d)):e.m(t),u=new xe(Jt(s,o,l),h);return u.position.set(i+s/2,n+o/2,a+l/2),u.castShadow=c,u.receiveShadow=!0,r.add(u),u}function ut(r,e,t,i,n,a,s){let o=new N(...i),l=new N(...n),c=o.distanceTo(l);if(c<.001)return;let h=new xe(Jt(c,s!=null?s:a,a),e.m(t));h.position.copy(o).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new N(1,0,0),l.clone().sub(o).normalize()),h.castShadow=!0,r.add(h)}function Kt(r,e,t,i,n,a=1,s=.14,o=.025){let l=new N(...i),c=new N(...n),h=Math.hypot(c.x-l.x,c.z-l.z);if(h<.05)return;let u=Math.max(2,Math.round(h/s)),d=new yn(o,1,o),p=new Ca(d,e.m(t),u+1),f=new we;for(let g=0;g<=u;g++){let m=g/u,S=l.x+(c.x-l.x)*m,x=l.z+(c.z-l.z)*m,v=l.y+(c.y-l.y)*m;f.makeScale(1,a,1),f.setPosition(S,v+a/2,x),p.setMatrixAt(g,f)}p.castShadow=!0,r.add(p),ut(r,e,t,[l.x,l.y+a,l.z],[c.x,c.y+a,c.z],.05),ut(r,e,t,[l.x,l.y+.08,l.z],[c.x,c.y+.08,c.z],.03)}function sn(r,e,t,i,n,a,s,o,l,c,h){let u=(f,g,m,S)=>{g-f<.005||S-m<.005||(i==="x"?be(r,e,t,f,o+m,n-c/2,g-f,S-m,c):be(r,e,t,n-c/2,o+m,f,c,S-m,g-f))},d=h.map(f=>({...f,a0:Math.max(a,f.a0),a1:Math.min(s,f.a1)})).filter(f=>f.a1-f.a0>.01&&f.s<l).sort((f,g)=>f.a0-g.a0),p=a;for(let f of d)f.a0>p&&u(p,f.a0,0,l),u(Math.max(p,f.a0),f.a1,0,Math.min(f.s,l)),f.top<l&&u(Math.max(p,f.a0),f.a1,Math.max(f.top,0),l),p=Math.max(p,f.a1);p<s&&u(p,s,0,l)}function yr(r,e,t,i,n,a,s,o,l){var f;let c=(g,m,S,x,v,P,w=0)=>{t==="x"?be(r,e,P,g,a+m,i-v/2+w,S-g,x-m,v):be(r,e,P,i-v/2+w,a+m,g,v,x-m,S-g)},h=n.a1-n.a0,u=n.top-n.s,d="maderaOscura",p=.07;if(n.tipo==="ventana"||n.tipo==="balconera"||n.tipo==="ventanaPanel"){if(!o)return;if(l==="piedraFachada"){let g="enfoscadoRosa";n.jI!==!1&&c(n.a0,n.s,n.a0+.08,n.top,s+.02,g),n.jD!==!1&&c(n.a1-.08,n.s,n.a1,n.top,s+.02,g),c(n.a0,n.top-.08,n.a1,n.top,s+.02,g),n.peto||c(n.a0-.05,n.s-.06,n.a1+.05,n.s,s+.08,g)}if(n.tipo==="ventanaPanel"){let g=n.s+u*((f=n.panel)!=null?f:.45);c(n.a0,n.s,n.a1,g,.05,"negro"),c(n.a0,g,n.a1,n.top,.03,"vidrio"),c(n.a0,g-.035,n.a1,g+.035,.1,d)}else c(n.a0,n.s,n.a1,n.top,.03,"vidrio");if(c(n.a0,n.s,n.a0+p,n.top,.1,d),c(n.a1-p,n.s,n.a1,n.top,.1,d),c(n.a0,n.top-p,n.a1,n.top,.1,d),c(n.a0,n.s,n.a1,n.s+p,.1,d),h>1.1&&h<=1.8&&c((n.a0+n.a1)/2-.035,n.s,(n.a0+n.a1)/2+.035,n.top,.1,d),h>1.8)for(let g of[1/3,2/3]){let m=n.a0+h*g;c(m-.035,n.s,m+.035,n.top,.1,d)}if(u>2.2){let g=n.s+u*.62;c(n.a0,g,n.a1,g+p,.1,d)}}else if(n.tipo==="puertaExterior"){if(!o)return;let g=n.retr?s/2-n.retr:0,m=.5;c(n.a0,n.s,(n.a0+n.a1)/2-.01,n.top-m,.08,"puertaMadera",g),c((n.a0+n.a1)/2+.01,n.s,n.a1,n.top-m,.08,"puertaMadera",g),c(n.a0,n.top-m,n.a1,n.top,.03,"vidrio",g),c(n.a0,n.top-m-.02,n.a1,n.top-m+.02,.1,d,g),c((n.a0+n.a1)/2-.02,n.top-m,(n.a0+n.a1)/2+.02,n.top,.1,d,g);for(let S=1;S<6;S++){let x=n.a0+(n.a1-n.a0)*S/6;c(x-.012,n.top-m+.02,x+.012,n.top-.02,.06,"negro",g)}n.retr&&(c(n.a0,n.s,n.a0+.07,n.top,.12,d,g),c(n.a1-.07,n.s,n.a1,n.top,.12,d,g),c(n.a0,n.top-.07,n.a1,n.top,.12,d,g))}else if(n.tipo==="puertaNegra"){c(n.a0,n.s,n.a1,n.top,s+.04,"negro"),c(n.a0-.05,n.s,n.a0+.04,n.top+.04,s+.06,"negro"),c(n.a1-.04,n.s,n.a1+.05,n.top+.04,s+.06,"negro"),c(n.a0-.05,n.top-.05,n.a1+.05,n.top+.05,s+.06,"negro");let g=(n.a0+n.a1)/2;c(n.a1-.12,n.s+.95,n.a1-.05,n.s+1.02,s+.1,"acero")}else if(n.tipo==="puerta"){if(o)return;c(n.a0-.06,n.s,n.a0,n.top,s+.04,d),c(n.a1,n.s,n.a1+.06,n.top,s+.04,d),c(n.a0-.06,n.top,n.a1+.06,n.top+.07,s+.04,d)}}function Pd(r){var n,a;let e=r.tipo,t=(n=r.antepecho)!=null?n:e==="ventana"?.9:0,i=(a=r.alto)!=null?a:e==="ventana"?1.2:e==="balconera"?2.15:2.1;return{s:t,top:t+i}}function Yc(r,e,t,i,n){var d,p,f,g,m,S,x,v,P;let a=new Xt,s=new Xt;a.add(s);let o=(d=r.w)!=null?d:.4,l=(p=r.d)!=null?p:.4,c=(f=r.h)!=null?f:.8,h=r.m||"madera";s.position.set(-o/2,0,-l/2),a.position.set(e.x+r.x+o/2,i+(r.y||0),e.z+r.z+l/2),a.rotation.y=-(r.giro||0)*Math.PI/180;let u=(w,E,A,U,O,W,b)=>be(s,t,w,E,A,U,O,W,b);switch(r.t){case"mesa":case"mesaLarga":{let w=r.t==="mesaLarga"?.76:c;u(h,0,w-.06,0,o,.06,l);for(let[E,A]of[[.05,.05],[o-.11,.05],[.05,l-.11],[o-.11,l-.11]])u("maderaOscura",E,0,A,.06,w-.06,.06);if(r.t==="mesaLarga")for(let E=.15;E+.42<=o-.05;E+=.62)for(let A of[-1,1]){let U=A<0?-.5:l+.1;u("maderaOscura",E,.44,U,.42,.05,.4),u("maderaOscura",E,0,U+.18,.05,.44,.05),u("maderaOscura",E+.37,0,U+.18,.05,.44,.05),u("maderaOscura",E,.49,A<0?U:U+.35,.42,.5,.05)}break}case"barra":{u("piedraBarra",0,0,.12,o,c-.06,l-.12),u("maderaClara",-.08,c-.06,0,o+.16,.07,l+.12);let w=new xe(new Rt(l/2,l/2,c-.06,16),t.m("piedraBarra"));w.position.set(o,(c-.06)/2,l/2+.06),w.castShadow=!0,s.add(w);break}case"sillon":{u(h,0,.18,0,o,.22,l),u(h,0,.18,0,o,.75,.16),u(h,0,.18,0,.14,.52,l),u(h,o-.14,.18,0,.14,.52,l);for(let[w,E]of[[.04,.04],[o-.09,.04],[.04,l-.09],[o-.09,l-.09]])u("maderaOscura",w,0,E,.05,.18,.05);for(let w=0;w<5;w++)u("negro",.06+w*(o-.12)/5,.4,.01+0,.03,.01,l-.02);break}case"chimeneaPared":{let w=o;u("piedraGris",0,0,0,o,c,l),u("piedraGris",o-.03,0,-.75,.08,c+.1,l+1.5),u("negro",-.02,.35,.06,.04,.95,l*.47);for(let E=0;E<4;E++)for(let A=0;A<3;A++){let U=new xe(new Rt(.07,.07,.32,7),t.m(A%2?"tronco":"maderaClara"));U.rotation.z=Math.PI/2,U.position.set(.14,.45+E*.2,.12+A*.14),s.add(U)}u("negro",-.03,.55,l*.53,.05,.62,l*.42),u("fuego",-.035,.62,l*.57,.03,.34,l*.34),u("acero",-.04,1.3,l*.52,.05,.04,l*.44);break}case"escultura":{let w=(A,U,O,W)=>{let b=new xe(new Di(1,.012,5,40),t.m("negro"));b.scale.set(A,U,1),b.rotation.x=Math.PI/2+W,b.position.set(o/2,O,l/2),s.add(b)};w(o/2,l/2,0,.1),w(o*.38,l*.4,.18,-.12),w(o*.24,l*.26,.34,.06),w(o*.42,l*.3,.55,.24),w(o*.3,l*.22,.78,-.2);let E=new xe(new Rt(.008,.008,1,4),t.m("negro"));E.position.set(o/2,.55+.5,l/2),s.add(E);break}case"barraCurva":{let w=W=>{let b=new an;b.moveTo(-W,0),b.lineTo(o+W,0);for(let R=0;R<=24;R++){let H=R/24*Math.PI;b.lineTo(o/2+(o/2+W)*Math.cos(H),(l+W)*Math.sin(H))}return b.closePath(),b},E=new Mn(w(0),{depth:c-.06,bevelEnabled:!1,curveSegments:6});E.rotateX(Math.PI/2),E.translate(0,c-.06,0);let A=new xe(E,t.m("piedraBarra"));A.castShadow=!0,A.receiveShadow=!0,s.add(A);let U=new Mn(w(.07),{depth:.06,bevelEnabled:!1,curveSegments:6});U.rotateX(Math.PI/2),U.translate(0,c,0);let O=new xe(U,t.m("madera"));O.castShadow=!0,O.receiveShadow=!0,s.add(O);for(let W of[Math.PI*.22,Math.PI*.5,Math.PI*.78])u("maderaOscura",o/2+o/2*Math.cos(W)-.04,0,(l+.01)*Math.sin(W)-.04,.08,c-.06,.08);break}case"boveda":{let E=[],A=[];for(let b=0;b<=28;b++){let R=Math.PI*(1-b/28),H=o/2+o/2*Math.cos(R),G=c*Math.sin(R);E.push(H,G,0,H,G,l)}for(let b=0;b<28;b++){let R=b*2;A.push(R,R+1,R+2,R+1,R+3,R+2)}let U=new je;U.setAttribute("position",new Me(E,3)),U.setIndex(A),U.computeVertexNormals();let O=t.m("bovedaBlanca");O.side=gt;let W=new xe(U,O);W.receiveShadow=!0,s.add(W);break}case"tarima":{let w=(g=r.bulto)!=null?g:.7,E=new an;E.moveTo(0,-l),E.lineTo(o,-l),w>0?E.quadraticCurveTo(o+2*w,-l/2,o,0):E.lineTo(o,0),E.lineTo(0,0),E.closePath();let A=new Mn(E,{depth:c,bevelEnabled:!1,curveSegments:14});A.rotateX(-Math.PI/2);let U=new xe(A,[t.m(h),t.m("maderaOscura")]);U.castShadow=!0,U.receiveShadow=!0,s.add(U);break}case"tabique":{u(h,0,0,0,o,c,l);break}case"mesita":{u("maderaOscura",0,c-.04,0,o,.04,l);for(let[w,E]of[[.02,.02],[o-.06,.02],[.02,l-.06],[o-.06,l-.06]])u("maderaOscura",w,0,E,.04,c-.04,.04);break}case"repisaPercha":{u("madera",0,.38,0,o,.04,l),u("maderaOscura",0,.3,l-.05,o,.1,.04),u("maderaOscura",.05,.18,l-.04,o-.1,.04,.04);for(let w=0;w<4;w++)u("negro",.12+w*(o-.24)/3,.12,l-.1,.025,.025,.06);break}case"chimeneaRasante":{u("piedraGris",0,0,0,o,c,l),u("piedraGris",0,c,0,o,.04,l),u("negro",-.012,.22,.2,.012,.8,.7);for(let w=0;w<4;w++)for(let E=0;E<4;E++){let A=new xe(new Rt(.075,.075,.14,8),t.m((w+E)%2?"tronco":"maderaClara"));A.rotation.z=Math.PI/2,A.position.set(-.07,.3+w*.18,.3+E*.15),s.add(A)}u("negro",-.02,.22,1.18,.02,.46,.72),u("fuego",-.028,.3,1.26,.01,.28,.56);break}case"mesaFila":{let w=(S=(m=r.nN)!=null?m:r.n)!=null?S:6,E=(v=(x=r.nS)!=null?x:r.n)!=null?v:6;u(h,0,.7,0,o,.06,l);for(let[A,U]of[[.06,.06],[o-.12,.06],[.06,l-.12],[o-.12,l-.12]])u("maderaOscura",A,0,U,.06,.7,.06);u("maderaOscura",.1,.55,l/2-.02,o-.2,.04,.04);for(let A of[-1,1]){let U=A<0?w:E,O=o/U;for(let W=0;W<U;W++){let b=(W+.5)*O-.21,R=A<0?-.3:l-.1;u("maderaOscura",b,.44,R,.42,.05,.4);for(let[H,G]of[[0,0],[.37,0],[0,.35],[.37,.35]])u("maderaOscura",b+H,0,R+G,.05,.44,.05);u("maderaOscura",b,.49,A<0?R:R+.35,.42,.5,.05),u("maderaOscura",b,.72,A<0?R:R+.35,.42,.05,.05)}}break}case"barraC":{let w=r.tN,E=r.tW,A=r.pw,U=r.pd,O=c-.06,W=(b,R,H,G)=>{u("piedraBarra",b,0,R,H,O,G),u("madera",b-.05,O,R-.05,H+.1,.06,G+.1)};W(0,0,o,w),W(0,0,E,l),W(0,l-U,A,U);for(let[b,R]of[[.02,l-.06],[A*.5,l-.06],[A-.08,l-.06],[.02,l*.5],[.02,w+.1]])u("maderaOscura",b,0,R,.08,O,.08);break}case"barraL":{let w=(P=r.e)!=null?P:.55,E=c-.06;u("piedraBarra",0,0,l-w,o,E,w),u("piedraBarra",0,0,0,w,E,l-w),u("madera",-.07,E,l-w-.03,o+.07,.06,w+.1),u("madera",-.07,E,-.03,w+.1,.06,l-w+.03);for(let A of[.02,o*.36,o*.68,o-.08])u("maderaOscura",A,0,l-.06,.08,E,.08);for(let A of[.1,(l-w)*.5])u("maderaOscura",-.02,0,A,.08,E,.08);u("maderaOscura",0,0,l-w-.02,.5,.02,.02);break}case"repisa":{u(h,0,0,0,o,c,l),u("madera",-.02,c,-.02,o+.04,.04,l+.04);break}case"puertaCocina":{let w=l,E=(O,W,b,R,H,G,Z)=>u(Z,O,W,b,R,H,G);E(0,0,0,.07,2.1,w,"maderaOscura"),E(o-.07,0,0,.07,2.1,w,"maderaOscura"),E(0,2.1,0,o,.07,w,"maderaOscura"),E(.07,0,w/2-.03,o-.14,2.03,.06,"puertaMadera"),E(o/2-.07,1.35,w/2-.04,.14,.2,.08,"vidrio"),E(o-.22,1,w/2-.07,.1,.04,.14,"acero"),E(0,2.17,0,o,.48,w,"crema");let A=2.65,U=1;E(0,A,0,o,.06,w,"maderaOscura"),E(0,A+U,0,o,.06,w,"maderaOscura"),E(0,A,0,.06,U,w,"maderaOscura"),E(o-.06,A,0,.06,U,w,"maderaOscura"),E(o/2-.03,A,0,.06,U,w,"maderaOscura"),E(.06,A+.06,w/2-.01,o/2-.09,U-.06,.02,"vidrio"),E(o/2+.03,A+.06,w/2-.01,o/2-.09,U-.06,.02,"vidrio"),E(0,A+U+.06,0,o,3.95-(A+U+.06),w,"crema");break}case"puertaInterior":{let w=l,E=(A,U,O,W,b,R,H)=>u(H,A,U,O,W,b,R);E(.07,0,w/2-.03,o-.14,2.03,.06,"puertaMadera"),E(o/2-.07,1.35,w/2-.04,.14,.2,.08,"vidrio"),E(o-.22,1,w/2-.07,.1,.04,.14,"acero");break}case"libreria":{u("libreria",0,0,0,o,.85,l),u("maderaOscura",o*.5-.01,.1,l-.01,.02,.65,.02),u("libreria",0,.85,0,.04,c-.85,l),u("libreria",o-.04,.85,0,.04,c-.85,l),u("libreria",0,.85,0,o,c-.85,.03);for(let w=0;w<=4;w++)u("libreria",0,.85+w*(c-.88)/4,0,o,.03,l);for(let w=0;w<4;w++)for(let E=0;E<6;E++)u(["rojoLibro","azulLibro","madera"][(w+E)%3]||"madera",.06+E*.11,.88+w*(c-.88)/4,.06,.07,.22,.2);break}case"sillaMimbre":{u("mimbre",0,.42,0,o,.06,l);for(let[w,E]of[[0,0],[o-.05,0],[0,l-.05],[o-.05,l-.05]])u("mimbre",w,0,E,.05,.42,.05);u("mimbre",0,.48,0,o,.52,.06),u("mimbre",0,.48,0,.05,.28,l),u("mimbre",o-.05,.48,0,.05,.28,l);break}case"taburete":{let w=new xe(new Rt(.18,.18,.06,12),t.m("maderaOscura"));w.position.set(.2,.75,.2),w.castShadow=!0,s.add(w);for(let[E,A]of[[.06,.06],[.3,.06],[.06,.3],[.3,.3]])u("maderaOscura",E,0,A,.04,.72,.04);break}case"estanteria":{u(h,0,0,0,.04,c,l),u(h,o-.04,0,0,.04,c,l),u(h,0,0,0,o,c,.03);for(let w=0;w<=4;w++)u(h,0,w*(c-.03)/4,0,o,.03,l);break}case"chimenea":{u("pizarra",0,0,0,o,c,l),u("negro",-.03,.45,l*.3,.05,.6,l*.4),u("fuego",-.035,.5,l*.36,.03,.22,l*.28),u("granito",-.25,0,-.1,.25,.15,l+.2);break}case"lenero":{u("maderaOscura",0,0,0,o,.04,l),u("maderaOscura",0,c-.04,0,o,.04,l);for(let w=0;w<6;w++)for(let E=0;E<4;E++){let A=new xe(new Rt(.08,.08,o*.9,7),t.m(E%2?"tronco":"maderaClara"));A.rotation.z=Math.PI/2,A.position.set(o/2,.12+w*.25,.12+E*(l-.2)/3),s.add(A)}break}case"sofa":{u(h,0,.1,0,o,.32,l),u(h,0,.1,0,o,.8,.2),r.sinBrazos||(u(h,0,.1,0,.18,.6,l),u(h,o-.18,.1,0,.18,.6,l)),u("maderaClara",0,0,0,o,.1,l);break}case"cama":{let w=r.cabecero||"N";if(u("madera",0,0,0,o,.32,l),u(r.sabana||"colchaBlanca",.03,.32,.03,o-.06,.2,l-.06),w==="N"||w==="S"?u(h,0,.5,w==="N"?l*.3:0,o,.04,l*.7):u(h,w==="W"?o*.3:0,.5,0,o*.7,.04,l),r.mesillas){let A=r.mesillas===!0?"madera":r.mesillas;if(w==="W"||w==="E"){let U=w==="W"?0:o-.45;u(A,U,0,-.5,.45,.55,.42),u(A,U,0,l+.08,.45,.55,.42);let O=w==="W"?-.1:o-.02;u("maderaOscura",O,1.35,-.35,.12,.08,.12),u("luz",O,1.43,-.35,.12,.12,.12),u("maderaOscura",O,1.35,l+.2,.12,.08,.12),u("luz",O,1.43,l+.2,.12,.12,.12)}else{let U=w==="N"?0:l-.42;u(A,-.5,0,U,.42,.55,.45),u(A,o+.08,0,U,.42,.55,.45)}}if(r.panel&&(w==="W"||w==="E"?u("maderaOscura",w==="W"?-.06:o,0,-r.panel/2+l/2,.05,1.15,r.panel):u("maderaOscura",-r.panel/2+o/2,0,w==="N"?-.06:l,r.panel,1.15,.05)),w==="N"||w==="S"){let A=w==="N"?-.05:l-.03;u("madera",-.03,0,A,o+.06,1.05,.08),u("blanco",.1,.52,w==="N"?.08:l-.42,o-.2,.12,.34)}else{let A=w==="W"?-.05:o-.03;u("madera",A,0,-.03,.08,1.05,l+.06);let U=w==="W"?.08:o-.45;u("blanco",U,.52,.1,.36,.12,l/2-.15),u("blanco",U,.52,l/2+.05,.36,.12,l/2-.15)}break}case"silla":{u(h,0,.44,0,.42,.05,.42);for(let[w,E]of[[0,0],[.37,0],[0,.37],[.37,.37]])u(h,w,0,E,.05,.44,.05);u(h,0,.49,0,.42,.5,.05);break}case"aplique":{u("maderaOscura",0,0,0,.12,.08,.12),u("luz",.01,.08,.01,.1,.12,.1);break}case"armario":{u(h,0,0,0,o,c,l);let w=Math.max(o,l),E=Math.max(2,Math.round(w/.55));for(let A=1;A<E;A++)o>=l?u("maderaClara",A*o/E-.01,.05,l,.02,c-.1,.01):u("maderaClara",-.01,.05,A*l/E-.01,.01,c-.1,.02);break}case"encimera":{u(h,0,0,0,o,c-.04,l),u(h==="acero"?"acero":"negro",-.01,c-.04,-.01,o+.02,.04,l+.02),r.azulejo&&(l>o?(u(r.azulejo,o-.02,c,0,.02,.7,l),u("acero",0,1.7,l*.55,o,.3,.7)):u(r.azulejo,0,c,-.02,o,.7,.02));break}case"fogones":{u("acero",0,0,0,o,c-.03,l),u("negro",0,c-.03,0,o,.03,l);for(let w=0;w<2;w++)for(let E=0;E<2;E++)u("acero",.2+w*(o/2),c,.15+E*.3,.25,.03,.2);break}case"ducha":{u("blanco",0,0,0,o,.08,l),u("vidrio",o-.02,.08,0,.02,1.9,l);break}case"inodoro":{u("blanco",0,0,.15,.38,.4,.45),u("blanco",0,.4,0,.38,.38,.16);break}case"placa":{u("negro",0,0,0,o,.025,l);let w=l>=o;for(let E=0;E<2;E++){let A=.25+.5*E;u("acero",w?o/2-.09:o*A-.09,.025,w?l*A-.09:l/2-.09,.18,.015,.18)}break}case"fregadero":{u("acero",0,0,0,o,.03,l),u("negro",.06,.03,.06,o-.12,.012,l-.12),u("acero",o/2-.02,.03,.01,.04,.22,.04);break}case"lavabo":{u("blanco",.15,0,.1,.16,.75,.16),u("blanco",0,.75,0,.5,.12,.42),u("madera",.02,1.15,-.02,.46,.6,.03);break}case"banera":{u("blanco",0,0,0,o,.55,l),u("agua",.08,.5,.08,o-.16,.06,l-.16);break}default:u(h,0,0,0,o,c,l)}n.add(a)}function Ld(r,e,t,i){let n=r.peldanos,a=r.largo/n,s=r.sube/n,o=r.dir[0]==="-"?-1:1,l=r.dir[1]==="x",c=t+(r.y||0);for(let u=0;u<n;u++){let d=o>0?u*a:-(u+1)*a;l?be(i,e,r.m,r.x+d,c+u*s,r.z,a+.02,s,r.ancho):be(i,e,r.m,r.x,c+u*s,r.z+d,r.ancho,s,a+.02)}let h=(u,d,p)=>l?[r.x+u,p,r.z+d]:[r.x+d,p,r.z+u];if(ut(i,e,r.zancaM||r.m,h(0,r.ancho/2,c-.12),h(o*r.largo,r.ancho/2,c+r.sube-.12),r.ancho,.2),r.barandilla){let u=r.barandilla==="S"||r.barandilla==="E"?r.ancho-.04:.04;Kt(i,e,r.barandaM||"maderaOscura",h(0,u,c+s),h(o*r.largo,u,c+r.sube),.95,.16,.035)}}function Zc(r,e,t,i){var U,O,W;let n=e.group,a=r.nivel,s=r.altura,o=.15,l=t.x,c=t.x+t.w,h=t.z,u=t.z+t.d,d=r.habitaciones,p=(b,R)=>b!==R&&R.tipo!=="vacio"&&R.tipo!=="desconocido"&&b.x>=R.x-1e-6&&b.z>=R.z-1e-6&&b.x+b.w<=R.x+R.w+1e-6&&b.z+b.d<=R.z+R.d+1e-6,f=[];for(let b of d.concat(r.habitacionesHuecos||[]))for(let R of b.huecos||[]){let{s:H,top:G}=Pd(R);H+=b.elevacion||0,G+=b.elevacion||0;let Z,X,J;R.lado==="S"&&(Z="x",X=b.z+b.d,J=b.x),R.lado==="N"&&(Z="x",X=b.z,J=b.x),R.lado==="E"&&(Z="z",X=b.x+b.w,J=b.z),R.lado==="W"&&(Z="z",X=b.x,J=b.z),f.push({eje:Z,linea:X,a0:J+R.pos,a1:J+R.pos+R.ancho,s:H,top:G,tipo:R.tipo,panel:R.panel,retr:R.retranqueo,enrasadoPilares:!!R.enrasadoPilares,peto:!!R.peto,jI:R.jambaI!==!1,jD:R.jambaD!==!1})}r.soportal&&f.push({eje:"x",linea:t.z+t.d,a0:r.soportal.x0,a1:r.soportal.x1,s:-.54,top:r.soportal.alto,tipo:"paso"});let g=(b,R)=>f.filter(H=>H.eje===b&&Math.abs(H.linea-R)<.03),m=.35,S=a===0?-.54:a-r.losa,x=a+s-S,v=[{lado:"S",eje:"x",fijo:u+m/2,a0:l-m,a1:c+m,linea:u},{lado:"N",eje:"x",fijo:h-m/2,a0:l-m,a1:c+m,linea:h},{lado:"E",eje:"z",fijo:c+m/2,a0:h,a1:u,linea:c},{lado:"W",eje:"z",fijo:l-m/2,a0:h,a1:u,linea:l}];for(let b of r.sinCascara?[]:v){let R=r.fachada[b.lado],H=b.lado==="S"?e.frontal:n,G=g(b.eje,b.linea).map(X=>({...X,s:X.s+(a-S),top:X.top+(a-S)})),Z=b.lado==="S"?G.map(X=>X.enrasadoPilares?{...X,s:0,top:Math.max(X.top,x-.32)}:X):G;if(b.lado==="S"){let X=Z.filter(J=>J.enrasadoPilares).sort((J,Y)=>J.a0-Y.a0);for(let J=1;J<X.length;J++)X[J].a0-X[J-1].a1>.05&&(Z=Z.concat([{...X[J],a0:X[J-1].a1,a1:X[J].a0,tipo:"paso",enrasadoPilares:!1}]))}sn(H,e,R,b.eje,b.fijo,b.a0,b.a1,S,x,m,Z);for(let X of G)X.enrasadoPilares||yr(H,e,b.eje,b.fijo,X,S,m,!0,R)}for(let b of d){let R=d.some(F=>p(b,F)),H=R?.1:0,G=a+(b.elevacion||0),Z=(U=b.alto)!=null?U:s-(b.elevacion||0),X={data:b,planta:r,capa:e,nivel:G,alto:Z};if(i.push(X),b.tipo!=="vacio"){let F=G===0?.08:b.elevacion?.2:r.losa,j=b.tipo==="desconocido"?"desconocido":b.suelo||"pizarra",M=be(n,e,j,b.x,G-F+(R?.012:0)+(b.tipo==="sub"?.006:0),b.z,b.w,F,b.d,!1);M.userData.hab=X,e.pick.push(M),X.suelo=M}if(b.tipo==="desconocido"){let F=be(n,e,"desconocido",b.x+.05,G,b.z+.05,b.w-.1,Z*.98,b.d-.1,!1);F.material=F.material.clone(),F.material.transparent=!0,F.material.opacity=.28,F.material.depthWrite=!1,F.material.userData={opacidad:.28,transparente:!0},e.mats["desconocido-vol-"+b.id]=F.material,F.userData.hab=X,e.pick.push(F);continue}if(b.tipo==="sub"){(b.muebles||[]).forEach(F=>Yc(F,b,e,G,n));continue}let J=b.abiertos||[],Y=[{lado:"S",eje:"x",linea:b.z+b.d,fijo:b.z+b.d-H-o/2,a0:b.x+H,a1:b.x+b.w-H,dir:-1},{lado:"N",eje:"x",linea:b.z,fijo:b.z+H+o/2,a0:b.x+H,a1:b.x+b.w-H,dir:1},{lado:"E",eje:"z",linea:b.x+b.w,fijo:b.x+b.w-H-o/2,a0:b.z+H+o,a1:b.z+b.d-H-o,dir:-1},{lado:"W",eje:"z",linea:b.x,fijo:b.x+H+o/2,a0:b.z+H+o,a1:b.z+b.d-H-o,dir:1}];for(let F of Y){if(J.includes(F.lado))continue;let j=!!r.soportal&&F.lado==="S"&&Math.abs(F.linea-r.soportal.zMuro)<.03,I=F.lado==="S"&&Math.abs(F.linea-u)<.03||j?e.frontal:n,_=g(F.eje,F.linea).map(L=>({...L,s:L.s-(b.elevacion||0),top:L.top-(b.elevacion||0)})),y=b.acento&&b.acento.lado===F.lado?b.acento.m:b.pared||"crema";sn(I,e,y,F.eje,F.fijo,F.a0,F.a1,G,Z,o,_);let C=[h,u].some(L=>F.eje==="x"&&Math.abs(F.linea-L)<.03)||[l,c].some(L=>F.eje==="z"&&Math.abs(F.linea-L)<.03);for(let L of _)(!C||L.tipo==="puerta"||L.tipo==="puertaNegra"||j&&L.tipo==="puertaExterior")&&yr(I,e,F.eje,F.fijo,L,G,o,j&&L.tipo==="puertaExterior",null);let k=F.fijo+F.dir*(o/2+.012);if(b.zocalo&&sn(I,e,b.zocalo===!0?"zocalo":b.zocalo,F.eje,k,F.a0,F.a1,G,1,.024,_),b.banda){let L=_.map(V=>({...V,s:V.s-b.banda.y,top:V.top-b.banda.y}));sn(I,e,b.banda.m,F.eje,k,F.a0,F.a1,G+b.banda.y,.09,.02,L)}}for(let F of b.barandillas||[]){let j={S:["x",b.z+b.d-.05,b.x],N:["x",b.z+.05,b.x],E:["z",b.x+b.w-.05,b.z],W:["z",b.x+.05,b.z]}[F.lado];j[0]==="x"?Kt(n,e,"maderaOscura",[j[2]+F.desde,G,j[1]],[j[2]+F.hasta,G,j[1]],.95,.16,.035):Kt(n,e,"maderaOscura",[j[1],G,j[2]+F.desde],[j[1],G,j[2]+F.hasta],.95,.16,.035)}(b.muebles||[]).forEach(F=>Yc(F,b,e,G,n)),b.numero!=null&&zd(e,b,G,u)}for(let b of r.tabiques||[]){let R=b.frontal?e.frontal:n;if(b.caja){be(n,e,b.m||"crema",b.caja[0],a,b.caja[1],b.caja[2],s,b.caja[3]);continue}let H=b.e||o,G=b.linea==null?[]:g(b.eje,b.linea).filter(Z=>Z.a1>b.a0&&Z.a0<b.a1);sn(R,e,b.m||"crema",b.eje,b.fijo,b.a0,b.a1,a,s,H,G);for(let Z of G)(!b.exterior||Z.tipo==="puerta"||Z.tipo==="puertaNegra")&&yr(R,e,b.eje,b.fijo,Z,a,H,!1,null)}(r.escaleras||[]).forEach(b=>Ld(b,e,a,n)),(r.barandillas||[]).forEach(b=>Kt(n,e,"maderaOscura",[b.x0,a+b.y,b.z0],[b.x1,a+b.y,b.z1],.95,.16,.035)),(r.losas||[]).forEach(b=>be(n,e,b.m||"granito",b.x,a+b.y-(b.grueso||.2),b.z,b.w,b.grueso||.2,b.d));let P=r.exterior||{};if(P.pilares){let b=(O=P.pilares.alto)!=null?O:s;for(let R of P.pilares.xs)be(e.frontal,e,P.pilares.m,R-P.pilares.lado/2,0,P.pilares.z-P.pilares.lado/2,P.pilares.lado,b,P.pilares.lado)}let w=.175,E=null,A=f.filter(b=>b.enrasadoPilares&&b.eje==="x");if(A.length&&P.pilares){let b=window.CASA&&window.CASA.vueloSur||1.5,R=P.pilares.lado||.55,H=b-R,G=H-m/2,Z=Math.min(...A.map(Y=>Y.a0))-.4,X=Math.max(...A.map(Y=>Y.a1))+.4,J=A.map(Y=>({...Y,s:Y.s+(a-S),top:Y.top+(a-S)}));sn(e.frontal,e,r.fachada.S,"x",G,Z,X,S,x,m,J);for(let Y of J)yr(e.frontal,e,"x",G,Y,S,m,!0,r.fachada.S);be(e.frontal,e,r.fachada.S,Z-m,S,0,m,x,H),be(e.frontal,e,r.fachada.S,X,S,0,m,x,H),be(n,e,"pizarra",Z,-w-.2,u,X-Z,.2,H-m-u,!1),E={xa:Z,xb:X,zi:H-m};for(let Y of A){be(e.frontal,e,"ladrilloAntepecho",Y.a0,0,H-.1,Y.a1-Y.a0,Math.max(.12,Y.s),.14);let F=10,j=(Y.a1-Y.a0-.1)/F;for(let M=0;M<F;M++)be(e.frontal,e,"cortina",Y.a0+.05+M*j,.85,H-m-.3+M%2*.04,j*.92,2.95,.03,!1)}}for(let b of P.bajantes||[])be(e.frontal,e,"bandaGris",b.x,b.y0||0,b.z,.07,(b.h||4.4)-(b.y0||0),.07);if(r.soportal){let b=r.soportal,R=-.175,H=((W=b.altoMuro)!=null?W:b.alto)-R;be(e.frontal,e,"pizarra",b.x0,-.08,b.zMuro,b.x1-b.x0,.08,-b.zMuro,!1);let G=f.filter(Z=>Z.eje==="x"&&Math.abs(Z.linea-b.zMuro)<.03).map(Z=>({...Z,s:Z.s-R,top:Z.top-R}));sn(e.frontal,e,r.fachada.S,"x",b.zMuro+.03,b.x0,b.x1,R,H,.06,G),be(e.frontal,e,r.fachada.S,b.x1,-.08,b.zMuro,.35,b.alto+.08,-b.zMuro-m)}if(r.muroRetr){let b=r.muroRetr,R=b.y1-b.y0,H=f.filter(G=>G.eje==="x"&&Math.abs(G.linea-b.zMuro)<.03).map(G=>({...G,s:G.s-b.y0,top:G.top-b.y0}));sn(e.frontal,e,r.fachada.S,"x",b.zMuro+.03,b.x0,b.x1,b.y0,R,.06,H);for(let G of H)G.tipo==="ventana"&&yr(e.frontal,e,"x",b.zMuro+.03,G,b.y0,.06,!0,null);b.xLleno<b.x1&&sn(e.frontal,e,"crema","x",b.zMuro-.075,b.xLleno,b.x1,b.y0,R,.15,[])}if(P.suelo){let b=P.suelo,R=E;R&&R.xa>b.x&&R.xb<b.x+b.w?(be(e.frontal,e,b.m,b.x,-.06,b.z,R.xa-b.x,.1,b.d,!1),be(e.frontal,e,b.m,R.xa,-.06,R.zi,R.xb-R.xa,.1,b.z+b.d-R.zi,!1),be(e.frontal,e,b.m,R.xb,-.06,b.z,b.x+b.w-R.xb,.1,b.d,!1)):be(e.frontal,e,b.m,b.x,-.06,b.z,b.w,.1,b.d,!1)}if(P.bancoVerde){let b=P.bancoVerde,R=b.x,H=b.z,G=b.ancho,Z=b.fondo,X=b.altoAsiento||.43,J=b.altoRespaldo||.82,Y=(F,j,M,I,_,y,C)=>be(e.frontal,e,F,j,M,I,_,y,C);for(let[F,j]of[[.06,.05],[G-.12,.05],[.06,Z-.1],[G-.12,Z-.1]])Y("verdeBanco",R+F,0,H+j,.06,X,.05);for(let F=0;F<5;F++)Y("verdeBanco",R+.04,X-.04,H+.04+F*(Z-.12)/4,G-.08,.04,.05);Y("verdeBanco",R+.04,X,H+.02,G-.08,.05,Z-.08),Y("verdeBanco",R+.04,X,H+.02,G-.08,J-X,.05),Y("verdeBanco",R,0,H,.06,J,.08),Y("verdeBanco",R+G-.06,0,H,.06,J,.08)}for(let b of P.balcones||[]){let R=u+m,H=R+b.fondo,G=b.m||"techoPorche",Z=b.canto||"maderaBarniz";be(e.frontal,e,[G,G,"hormigon",G,G,G],b.x0,a-.28,R-.05,b.x1-b.x0,.28,b.fondo+.05),be(e.frontal,e,Z,b.x0-.04,a-.32,H-.09,b.x1-b.x0+.08,.36,.1),be(e.frontal,e,Z,b.x0-.04,a-.32,R,.08,.36,b.fondo),be(e.frontal,e,Z,b.x1-.04,a-.32,R,.08,.36,b.fondo),Kt(e.frontal,e,"hierro",[b.x0+.04,a,H-.05],[b.x1-.04,a,H-.05],1,.13);for(let X of[b.x0+.04,b.x1-.04,...b.divisiones||[]])Kt(e.frontal,e,"hierro",[X,a,R+.05],[X,a,H-.05],1,.13)}}function Jc(r,e,t){var Z;let i=e.group,n=t.x-.35-r.vueloLados,a=t.x+t.w+.35+r.vueloLados,s=t.z+t.d+.35,o=t.z-.35,l=r.cumbreraZ,c=r.alturaAlero,h=r.alturaCumbrera,u=r.espesor||.3,d=c+((Z=r.sobreAlero)!=null?Z:.1),p=c+r.norteAlto,f=(h-d)/(s-l),g=(h-p)/(l-o),m=X=>d+(s-X)*f,S=X=>h-(l-X)*g,x=[r.alero,r.alero,r.m,r.alero,r.alero,r.alero].map(X=>e.m(X)),v=(X,J,Y,F,j)=>{if(J-X<.01||F-Y<.01)return;let M=j(Y),I=j(F),_=Math.atan2(M-I,F-Y),y=Math.hypot(F-Y,M-I),C=new xe(Jt(J-X,u,y),x);C.position.set((X+J)/2,(M+I)/2-Math.cos(_)*u/2,(Y+F)/2-Math.sin(_)*u/2),C.rotation.x=_,C.castShadow=!0,C.receiveShadow=!0,i.add(C)},P=o-r.vueloDetras,w=r.buhardilla,E=null,A=null,U=null,O=null;w&&(E=w.zFrente-.12,A=w.zFrente-w.fondo+.12,U=w.x-w.ancho/2+.12,O=w.x+w.ancho/2-.12),w?(v(n,a,E,s,m),v(n,a,l,A,m),v(n,U,A,E,m),v(O,a,A,E,m)):v(n,a,l,s,m),v(n,a,P,l,X=>S(Math.max(X,P))),be(i,e,r.m,n,h-.1,l-.2,a-n,.14,.4);let W=new an;W.moveTo(s,c-.01),W.lineTo(o,c-.01),W.lineTo(o,c+r.muroNorte),W.lineTo(l,h-.16),W.lineTo(s,c-.01);let b=new Mn(W,{depth:.35,bevelEnabled:!1});for(let X of[t.x-.35,t.x+t.w]){let J=new xe(b,e.m(r.hastial||"enfoscadoRosa"));J.rotation.y=-Math.PI/2,J.position.set(X+.35,0,0),J.castShadow=!0,i.add(J)}if(r.desvan){let X=r.desvan,J=X.hueco,Y=t.x,F=t.x+t.w,j=t.z,M=t.z+t.d,I=X.y-X.grueso;be(i,e,X.m,Y,I,j,J.x0-Y,X.grueso,M-j),be(i,e,X.m,J.x1,I,j,F-J.x1,X.grueso,M-j),be(i,e,X.m,J.x0,I,J.z1,J.x1-J.x0,X.grueso,M-J.z1),be(i,e,"enfoscadoRosa",Y-.35,r.alturaAlero,o,F-Y+.7,r.muroNorte,.35);for(let _ of X.barandillas)Kt(i,e,"maderaOscura",[_.x0,X.y,_.z0],[_.x1,X.y,_.z1],.95,.16,.035)}let R=s,H=R+r.vueloDelante,G=r.canto||"maderaBarniz";if(be(e.frontal,e,[r.alero,r.alero,r.alero,r.alero,r.alero,r.alero],n,c-.22,R,a-n,.22,r.vueloDelante),be(e.frontal,e,G,n-.04,c-.26,H-.1,a-n+.08,.3,.12),be(e.frontal,e,"hormigon",n+.08,c,R+.04,a-n-.16,.04,r.vueloDelante-.14,!1),Kt(e.frontal,e,"hierro",[n+.15,c+.04,H-.08],[a-.15,c+.04,H-.08],.9,.18,.025),Kt(e.frontal,e,"hierro",[n+.15,c+.04,R+.08],[n+.15,c+.04,H-.08],.9,.18,.025),Kt(e.frontal,e,"hierro",[a-.15,c+.04,R+.08],[a-.15,c+.04,H-.08],.9,.18,.025),r.paneles){let F=a-n-2,j=Math.atan(f);for(let M=0;M<4;M++){let I=n+1+M*(F/4),_=l+(s-l)*.45,y=new xe(Jt(1.6,.05,1),e.m("panelSolar"));y.position.set(I+1.6/2,m(_)+Math.cos(j)*.045,_+Math.sin(j)*.045),y.rotation.x=j,y.castShadow=!0,i.add(y)}}if(r.chimenea){let X=r.chimenea;be(i,e,r.hastial||"enfoscadoRosa",X.x,h-1,X.z,.7,1.9,.6),be(i,e,"teja",X.x-.08,h+.9,X.z-.08,.86,.12,.76)}if(w){let X=w,J=X.x-X.ancho/2,Y=X.x+X.ancho/2,F=X.zFrente,j=F-X.fondo,M=.12,I=m(F)-.12,_=m(j)-.12,y=m(F)+X.alto,C=y+X.caida,k=m(F)+X.antepecho-I,L=X.ventana[0],V=X.ventana[1],D=X.x-L/2;sn(i,e,"blanco","x",F-M/2,J,Y,I,y-I,M,[{a0:D,a1:D+L,s:k,top:k+V}]);let B=.06,q=I+k;be(i,e,"vidrio",D,q,F-M/2-.01,L,V,.02,!1),be(i,e,"negro",D-B,q-B,F-M-.02,L+2*B,B,M+.04),be(i,e,"negro",D-B,q+V,F-M-.02,L+2*B,B,M+.04),be(i,e,"negro",D-B,q,F-M-.02,B,V,M+.04),be(i,e,"negro",D+L,q,F-M-.02,B,V,M+.04);for(let me=1;me<(X.hojas||1);me++)be(i,e,"negro",D+L*me/X.hojas-.02,q,F-M-.02,.04,V,M+.04);be(i,e,"blanco",J,_,j,Y-J,C-_,M);let Q=new an;Q.moveTo(j,_),Q.lineTo(F,I),Q.lineTo(F,y),Q.lineTo(j,C),Q.closePath();let ee=new Mn(Q,{depth:M,bevelEnabled:!1});for(let me of[J+M,Y]){let he=new xe(ee,e.m("blanco"));he.rotation.y=-Math.PI/2,he.position.set(me,0,0),he.castShadow=!0,he.receiveShadow=!0,i.add(he)}let T=.25,ne=.06,K=.22,$=X.fondo+T+ne,ae=Math.atan2(C-y,X.fondo),oe=(F+T+(j-ne))/2,le=y+(C-y)*((F-oe)/X.fondo)+.04,de=new xe(Jt(X.ancho+2*K,.08,$/Math.cos(ae)),e.m("hierro"));de.position.set(X.x,le,oe),de.rotation.x=ae,de.castShadow=!0,de.receiveShadow=!0,i.add(de)}}function Kc(r,e,t){let i=e.group,n=(M,I,_,y,C,k,L,V=!0)=>be(i,e,M,I,_,y,C,k,L,V),a=window.CASA||{},s=15.25,o=8.5,l=4.725,c=7.525,h=10.325,u=r.jardin,d=u.altura,p=a.vueloSur||1.5,f=u.poligono||[[u.x0,u.z0],[u.x1,u.z0],[u.x1,u.z1],[u.x0,u.z1]],g=f.map(M=>M[0]),m=f.map(M=>M[1]),S=Math.min(...g),x=Math.max(...g),v=Math.min(...m),P=Math.max(...m),w=(M,I)=>{let _=!1;for(let y=0,C=f.length-1;y<f.length;C=y++){let k=f[y][0],L=f[y][1],V=f[C][0],D=f[C][1];L>I!=D>I&&M<(V-k)*(I-L)/(D-L||1e-9)+k&&(_=!_)}return _};n("tierraParda",-80,-1.25,-80,160,.25,160,!1),n("tierraParda",-80,-.2,-80,80,.12,80+v,!1),n("tierraParda",s,-.2,-80,80,.12,80+v,!1),n("tierraParda",0,-.2,-80,s,.12,80-o,!1);let E=r.huecoSalon;if(E?(n("tierraParda",0,-.2,0,E.x0,.12,v,!1),n("tierraParda",E.x0,-.2,E.z1,E.x1-E.x0,.12,v-E.z1,!1),n("tierraParda",E.x1,-.2,0,s-E.x1,.12,v,!1)):n("tierraParda",0,-.2,0,s,.12,v,!1),n("tierraParda",-80,-.2,P,160,.12,80,!1),n("tierraParda",x,-.2,v,80-x,.12,P-v,!1),n("tierraParda",-80,-.2,v,S+80,.12,P-v,!1),function(){let y=p-.02,C=f.filter((V,D)=>V[1]<=v+5.2);C.sort((V,D)=>V[0]-D[0]);let k=V=>{if(!C.length)return y+5;if(V<=C[0][0])return C[0][1];if(V>=C[C.length-1][0])return Math.min(y+8,C[C.length-1][1]+(V-C[C.length-1][0])*.15);for(let D=0;D<C.length-1;D++){let B=C[D],q=C[D+1];if(V>=B[0]&&V<=q[0]){let Q=(V-B[0])/Math.max(1e-6,q[0]-B[0]);return B[1]+Q*(q[1]-B[1])}}return y+5},L=1.2;for(let V=-12;V<34;V+=L){let D=Math.min(L,34-V),B=Math.max(y+.4,k(V+D/2)-.08);B>y+.15&&n("hormigonCalle",V,-.1,y,D,.1,B-y,!1)}n("hormigon",-12,-.02,y-.08,46,.08,.1,!1)}(),r.calleNorte){let M=r.calleNorte,I=M.y||3.4;n(M.m,-16,I-.08,M.z0,48,.1,M.z1-M.z0,!1)}if(r.carreteraSur){let M=r.carreteraSur,I=M.angulo||0,_=M.largo||80,y=M.ancho||8.14,C=(k,L,V,D,B,q,Q)=>{let ee=new xe(Jt(D,Q,B),e.m(k)),T=M.cx+L*Math.cos(I)-V*Math.sin(I),ne=M.cz+L*Math.sin(I)+V*Math.cos(I);ee.position.set(T,q+Q/2,ne),ee.rotation.y=-I,ee.receiveShadow=!0,i.add(ee)};C(M.m,0,0,_,y,0,.14),C("hormigon",0,-(y/2+.6),_,1.2,.02,.08),C("hormigon",0,y/2+.6,_,1.2,.02,.08),C("#ddd",0,0,_,.14,.14,.01)}((M,I,_,y,C,k)=>{let L=I-M,V=y-_,D=new xe(Jt(L,.4,V),e.m(r.ladera.m));D.position.set((M+I)/2,(C+k)/2,(_+y)/2),D.rotation.z=Math.atan2(C-k,L),D.receiveShadow=!0,i.add(D)})(-45,-8.4,-o-8,24,r.ladera.alturaLejos,0),n("tierraParda",S-.5,d-.55,v-.5,x-S+1,.55,P-v+1,!1),function(){let I=new an;I.moveTo(f[0][0],f[0][1]);for(let k=1;k<f.length;k++)I.lineTo(f[k][0],f[k][1]);I.closePath();let _=new _r(I),y=e.m(u.m).clone();y.side=Mc;let C=new xe(_,y);C.rotation.x=Math.PI/2,C.position.y=d+.03,C.receiveShadow=!0,C.castShadow=!1,i.add(C)}(),function(){for(let _=S-.2;_<x+.2;_+=1.1)for(let y=v-.2;y<P+.2;y+=1.1){let C=_+.55,k=y+1.1/2;if(w(C,k))continue;let L=Math.min(1.1,x+.2-_),V=Math.min(1.1,P+.2-y);n("tierraParda",_,-.16,y,L,.12,V,!1)}}();let U=u.puertaMadera,O=u.escalonesJardin,W=(M,I)=>O&&O.dir==="e"&&M>O.x-.5&&M<O.x+O.peldanos*O.huella-.5&&I>O.z-.5&&I<O.z+O.ancho,b=(M,I)=>!U||U.eje==="x"?!1:Math.abs(M-U.x)<U.ancho/2+.08&&Math.abs(I-U.z)<1.2;for(let M=0;M<f.length;M++){let I=f[M],_=f[(M+1)%f.length],y=_[0]-I[0],C=_[1]-I[1],k=Math.hypot(y,C);if(k<.15)continue;let L=(I[0]+_[0])/2,V=(I[1]+_[1])/2;if(W(L,V))continue;if(b(L,V)){let B=y/k,q=C/k,Q=U.ancho+.06,ee=(k-Q)/2;if(ee>.12){let T=ee,ne=ee,K=new xe(Jt(.32,1.15,T),e.m(u.muro));K.position.set(I[0]+B*T/2,d+1.15/2,I[1]+q*T/2),K.rotation.y=Math.atan2(y,C),K.castShadow=!0,K.receiveShadow=!0,i.add(K);let $=new xe(Jt(.32,1.15,ne),e.m(u.muro));$.position.set(_[0]-B*ne/2,d+1.15/2,_[1]-q*ne/2),$.rotation.y=Math.atan2(y,C),$.castShadow=!0,$.receiveShadow=!0,i.add($)}continue}let D=new xe(Jt(.32,1.15,k),e.m(u.muro));D.position.set(L,d+1.15/2,V),D.rotation.y=Math.atan2(y,C),D.castShadow=!0,D.receiveShadow=!0,i.add(D)}if(U&&U.eje==="x"){let M=U.x,I=U.z,_=U.ancho;n("maderaClara",M,-.2,I-.06,.1,1.35,.1),n("maderaClara",M+_-.1,-.2,I-.06,.1,1.35,.1),n("maderaClara",M,1.05,I-.07,_,.08,.08);let y=5,C=(_-.2)/y;for(let k=0;k<y;k++)n("valla",M+.1+k*C,.08,I-.05,.07,.95,.05);n(u.muro,14.6,d,5.02,.4,1.15,.36)}else if(U){let M=U.x,I=U.z,_=U.ancho,y=0;n("maderaClara",M-_/2,y,I-.06,.1,1.15,.1),n("maderaClara",M+_/2-.1,y,I-.06,.1,1.15,.1),n("maderaClara",M-_/2,y+1.05,I-.07,_,.08,.08);let C=7,k=(_-.16)/C;for(let L=0;L<C;L++)n("valla",M-_/2+.1+L*k,y+.08,I-.05,.07,.95,.05)}if(u.escalonesJardin){let M=u.escalonesJardin,I=M.peldanos,_=M.huella,y=M.tabica,C=v;if(M.dir==="e")for(let k=0;k<I;k++){let L=-y*k;n("muroGranito",M.x+k*_,d,M.z,_+.01,L-d+.006,M.ancho)}else{M.z>C+.05&&n("muroGranito",M.x,d,C,M.ancho,-d,M.z-C+.01);for(let k=0;k<I;k++){let L=-y*k;n("muroGranito",M.x,d,M.z+k*_,M.ancho,L-d,_+.01)}}}if(u.piscina&&u.piscina.radio>.2){let M=u.piscina,I=d,_=new xe(new Rt(M.radio,M.radio,M.alto,32,1,!0),e.m("piscina"));_.position.set(M.x,I+M.alto/2,M.z),_.castShadow=!0,_.receiveShadow=!0,i.add(_);let y=new xe(new pr(M.radio-.02,32),e.m("piscina"));y.rotation.x=-Math.PI/2,y.position.set(M.x,I+.03,M.z),i.add(y);let C=new xe(new Rt(M.radio-.06,M.radio-.06,.06,32),e.m("agua"));C.position.set(M.x,I+M.alto-.16,M.z),i.add(C);let k=new xe(new Di(M.radio,.05,8,32),e.m("blanco"));k.rotation.x=Math.PI/2,k.position.set(M.x,I+M.alto,M.z),i.add(k);let L=M.x,V=M.z-M.radio-.15;n("blanco",L-.35,I,V,.06,M.alto+.25,.06),n("blanco",L+.29,I,V,.06,M.alto+.25,.06);for(let Q=0;Q<5;Q++)n("blanco",L-.35,I+.15+Q*(M.alto/5),V,.7,.04,.22);n("maderaClara",M.x+M.radio-.2,I,M.z-.55,1.3,.12,1.1),n("maderaClara",M.x+M.radio+.15,I+.12,M.z-.45,.9,.1,.85);let D=[M.x-1.6,M.z+M.radio+.7],B=[M.x+2.4,M.z+M.radio+.7],q=[M.x+2.4,M.z-.4];for(let Q of[[D,B],[B,q]]){let[ee,T]=Q[0],[ne,K]=Q[1],$=Math.hypot(ne-ee,K-T),ae=Math.max(2,Math.round($/.16));for(let oe=0;oe<=ae;oe++){let le=oe/ae;n("valla",ee+(ne-ee)*le-.02,I,T+(K-T)*le-.02,.04,1.05,.04)}ut(i,e,"valla",[ee,I+1,T],[ne,I+1,K],.04,.06)}}let R=u.cenadores||(u.sombrilla?[u.sombrilla]:[]);for(let M of R){let I=M.lado,_=d;for(let[y,C]of[[0,0],[I,0],[0,I],[I,I]])n("tronco",M.x-I/2+y-.04,_,M.z-I/2+C-.04,.08,2.35,.08);n("lonaBeige",M.x-I/2-.15,_+2.3,M.z-I/2-.15,I+.3,.06,I+.3),n("maderaClara",M.x-.9,_+.72,M.z-.45,1.8,.05,.9),n("maderaOscura",M.x-.08,_,M.z-.08,.16,.72,.16),n("maderaClara",M.x-.9,_+.42,M.z-.85,1.8,.08,.28),n("maderaClara",M.x-.9,_+.42,M.z+.55,1.8,.08,.28)}for(let M of u.vallaTablas||[])for(let I=0;I<M.length-1;I++){let[_,y]=M[I],[C,k]=M[I+1];Kt(i,e,"valla",[_,d,y],[C,d,k],1.15,.13,.09)}for(let M of u.vallaListones||[])for(let I=0;I<M.length-1;I++){let[_,y]=M[I],[C,k]=M[I+1],L=Math.hypot(C-_,k-y),V=Math.max(1,Math.round(L/2));for(let D=0;D<=V;D++){let B=D/V;n("valla",_+(C-_)*B-.06,d,y+(k-y)*B-.06,.12,1,.12)}ut(i,e,"valla",[_,d+.9,y],[C,d+.9,k],.08,.14),ut(i,e,"valla",[_,d+.5,y],[C,d+.5,k],.08,.14)}for(let[M,I]of u.arbustos||[]){let _=new xe(new ti(.65,1),e.m("hoja"));_.scale.set(1,.85,1),_.position.set(M,d+.45,I),_.castShadow=!0,i.add(_)}let H=new fr(1,0);for(let[M,I]of u.rocas||[]){let _=new xe(H,e.m("roca"));_.scale.set(1.5,.7,1.15),_.rotation.y=M,_.position.set(M,d+.45,I),_.castShadow=!0,i.add(_)}let G=(M,I,_,y=1)=>{};for(let[M,I]of u.arboles||[])G(M,d,I);for(let[M,I,_]of r.arbolesSueltos||[])G(M,0,I,_||1);for(let[M,I,_]of r.rocasSueltas||[]){let y=new xe(H,e.m("roca"));y.scale.set(1.3*(_||1),.85*(_||1),1.05*(_||1)),y.rotation.y=M*3,y.position.set(M,.35*(_||1),I),y.castShadow=!0,i.add(y)}if(function(){let I=r.calleNorte;if(!I)return;let _=I.y||3.4,y=I.z1,C=r.escaleraEste||{},k=C.huella||.3,L=C.peldanos1||11,V=C.peldanos2||9,D=C.x0||15.2,B=C.z0||1.32,q=C.ancho||1.22,Q=C.xRellano||D+L*k,ee=B-V*k,T=Go(91),ne=e.m("roca"),K=(oe,le,de,me,he,ge,_e,He,ve)=>{let Re=Math.max(.25,(_-.04-le)/1.65);de<y+.8&&(he=Math.min(he,Re));let Se=new xe(H,ne);Se.scale.set(me,he,ge),Se.rotation.set(_e,He,ve),Se.position.set(oe,le+he*.68,de),Se.castShadow=!0,Se.receiveShadow=!0,i.add(Se)},$=(oe,le,de)=>{let me=de||1;if(oe<15.45+me*.4&&le>-8.7&&le<2||oe>D-.5&&oe<Q+q+.45&&le>B-.35&&le<B+q+.45||oe>Q-.35&&oe<Q+q+.45&&le>ee-.45&&le<B+.4)return!0;for(let he of u.cenadores||[])if(Math.abs(oe-he.x)<he.lado/2+me*.5&&Math.abs(le-he.z)<he.lado/2+me*.5)return!0;return le>3.2&&oe<17};for(let oe=0;oe<85;oe++){let le=15.6+T()*8,de=y-1.2+T()*10,me=.7+T()*1.15,he=.65+T()*1.15;if($(le,de,Math.max(me,he)))continue;let ge=de-y,_e=_-Math.max(0,ge)*.22;_e=Math.max(.9,Math.min(_,_e+(T()-.5)*.5));let He=Math.max(.5,_e/1.5);K(le,-.08,de,me,He,he,(T()-.5)*.8,T()*6.3,(T()-.5)*.5)}for(let oe=0;oe<22;oe++){let le=16+T()*6.8,de=y+.3+T()*6.8,me=1.1+T()*1.3,he=.9+T()*1.1;$(le,de,Math.max(me,he)*.6)||K(le,-.05,de,me,.28+T()*.3,he,(T()-.5)*.35,T()*6.3,(T()-.5)*.25)}let ae=ee-.5;for(let oe=0;oe<28;oe++){let le=16.4+T()*5.6,de=ae-.6+T()*1.6,me=.85+T()*1,he=.7+T()*.9;if($(le,de,Math.max(me,he)))continue;let ge=1.3+T()*1.1;K(le,-.08,de,me,ge,he,(T()-.5)*.7,T()*6.3,(T()-.5)*.4)}for(let oe=0;oe<32;oe++){let le=-3+T()*26,de=y-.25-T()*2;if(le>-.3&&le<15.6&&de>-8.85)continue;let me=.8+T()*1.05,he=.7+T()*.95,ge=1.4+T()*.6;K(le,-.08,de,me,ge,he,(T()-.5)*.6,T()*6.3,(T()-.5)*.4)}}(),r.escaleraEste){let M=r.escaleraEste,I=M.huella||.3,_=M.tabica||.17,y=M.ancho||1.2,C=M.y0||0,k=M.peldanos1||6,L=M.peldanos2||4,V=M.xRellano?(M.xRellano-M.x0)/k:I,D={e:[1,0],n:[0,-1],s:[0,1],w:[-1,0]},B={e:[0,1],n:[1,0],s:[1,0],w:[0,1]},q=-.02,Q=(lt,Ge,Xe,it,te,et)=>{let[rt,Be]=D[Xe],Bt=[];for(let ke=0;ke<it;ke++){let Ve=lt+rt*ke*et,Ye=Ge+Be*ke*et,dt=te+ke*_,Qe=rt<0?Ve+rt*et:Ve,_t=Be<0?Ye+Be*et:Ye,yt=rt!==0?et+.01:y,$t=Be!==0?et+.01:y,Sr=dt+_-q;n("muroGranito",Qe,q,_t,yt,Sr,$t),n("granito",Qe,dt+_,_t,yt,.03,$t),Bt.push({x:Ve,z:Ye,y:dt,dir:Xe})}let wt=lt+rt*it*et,Ct=Ge+Be*it*et,Tt=te+it*_;return{xEnd:wt,zEnd:Ct,yEnd:Tt,x0:lt,z0:Ge,y0:te,dir:Xe,n:it,pts:Bt}},ee=(lt,Ge,Xe,it,te,et,rt)=>{let[Be,Bt]=D[Xe],[wt,Ct]=B[Xe],Tt=.07+et*(y-.14),ke=1.05,Ve=[];for(let Qe=0;Qe<=it;Qe++){let _t=lt+Be*Qe*rt+wt*Tt,yt=Ge+Bt*Qe*rt+Ct*Tt,$t=te+Qe*_;n("maderaClara",_t-.04,$t,yt-.04,.08,ke,.08),Ve.push({x:_t,z:yt,y:$t})}let Ye=Ve[0],dt=Ve[Ve.length-1];ut(i,e,"maderaClara",[Ye.x,Ye.y+ke-.02,Ye.z],[dt.x,dt.y+ke-.02,dt.z],.07,.08),ut(i,e,"maderaClara",[Ye.x,Ye.y+.5,Ye.z],[dt.x,dt.y+.5,dt.z],.05,.05);for(let Qe=0;Qe<Ve.length-1;Qe++){let _t=Ve[Qe],yt=Ve[Qe+1];ut(i,e,"maderaClara",[_t.x,_t.y+.12,_t.z],[yt.x,yt.y+ke-.1,yt.z],.04,.04),ut(i,e,"maderaClara",[_t.x,_t.y+ke-.1,_t.z],[yt.x,yt.y+.12,yt.z],.04,.04)}},T=(lt,Ge,Xe,it,te,et={})=>{let Be=Math.hypot(Xe-lt,it-Ge);if(Be<.08)return;let Bt=Math.max(1,Math.round(Be/.4)),wt=[];for(let ke=0;ke<=Bt;ke++){let Ve=ke/Bt,Ye=lt+(Xe-lt)*Ve,dt=Ge+(it-Ge)*Ve;et.sinPrimero&&ke===0||et.sinUltimo&&ke===Bt||n("maderaClara",Ye-.04,te,dt-.04,.08,1.05,.08),wt.push({x:Ye,z:dt,y:te})}let Ct=wt[0],Tt=wt[wt.length-1];ut(i,e,"maderaClara",[Ct.x,Ct.y+1.05-.02,Ct.z],[Tt.x,Tt.y+1.05-.02,Tt.z],.07,.08),ut(i,e,"maderaClara",[Ct.x,Ct.y+.5,Ct.z],[Tt.x,Tt.y+.5,Tt.z],.05,.05);for(let ke=0;ke<wt.length-1;ke++){let Ve=wt[ke],Ye=wt[ke+1];ut(i,e,"maderaClara",[Ve.x,Ve.y+.12,Ve.z],[Ye.x,Ye.y+1.05-.1,Ye.z],.04,.04),ut(i,e,"maderaClara",[Ve.x,Ve.y+1.05-.1,Ve.z],[Ye.x,Ye.y+.12,Ye.z],.04,.04)}},ne=Q(M.x0,M.z0,M.dir1||"e",k,C,V);ee(M.x0,M.z0,M.dir1||"e",k,C,0,V),ee(M.x0,M.z0,M.dir1||"e",k,C,1,V);let K=ne.yEnd,$=ne.xEnd,ae=M.z0,oe=K,le=Math.min(ne.xEnd-.05,$),de=Math.max(ne.xEnd+.15,$+y),me=Math.min(M.z0,ne.zEnd)-(M.xRellano?0:.1),he=Math.max(M.z0+y,ne.zEnd+.15);n("muroGranito",le,q,me,Math.max(.5,de-le),K-q,Math.max(.5,he-me)),n("muroGranito",le,K,me,Math.max(.5,de-le),.1,Math.max(.5,he-me));let ge=Q($,ae,M.dir2||"n",L,oe,I);M.xRellano||ee($,ae,M.dir2||"n",L,oe,0,I),ee($,ae,M.dir2||"n",L,oe,1,I);let _e=.07+(y-.14),He=$+_e,ve=M.z0+_e,Re=ne.xEnd,Se=ae;T(Re,ve,He,ve,K,{sinPrimero:!0,sinUltimo:!1}),T(He,ve,He,Se,K,{sinPrimero:!0,sinUltimo:!0});let ni=ge.yEnd,Sn=ge.zEnd;if(M.llegaCalleAlta){let lt=r.calleNorte&&r.calleNorte.z1||-o-.6,Ge=r.calleNorte&&r.calleNorte.y||ni,it=Sn-.1,te=M.xRellano||16.55,et=M.xRellano?21.75-te:5.2,rt=it-lt;rt>.3&&(n("hormigon",te,Ge-.08,lt,et,.1,rt,!1),M.xRellano&&n("muroGranito",te,q,lt,y,Ge-.08-q,rt))}n("enfoscadoRosa",M.x0-.02,C,M.z0-.04,.1,.1,y+.08)}(function(){let I=r.letrero||{x:16.55,z:2.72,y:0};n("muroGranito",I.x,I.y,I.z,.18,.62,.7);let _=document.createElement("canvas");_.width=512,_.height=384;let y=_.getContext("2d");y.fillStyle="#c5c0b4",y.fillRect(0,0,512,384),y.fillStyle="#2a2a28",y.font="bold 64px Georgia, serif",y.textAlign="center",y.fillText("HOYO de los",256,140),y.font="bold 86px Georgia, serif",y.fillText("LOBOS",256,250),y.beginPath(),y.moveTo(150,340),y.lineTo(220,280),y.lineTo(260,320),y.lineTo(310,260),y.lineTo(370,340),y.closePath(),y.strokeStyle="#2a2a28",y.lineWidth=8,y.stroke();let C=new Ui(_);C.colorSpace=Ke;let k=new $n({map:C}),L=new xe(new Ni(.68,.52),k);L.position.set(I.x-.01,I.y+.36,I.z+.35),L.rotation.y=-Math.PI/2,i.add(L)})();for(let M of r.bajantes||[])n("bandaGris",M.x,M.y0||0,M.z,.07,(M.h||4.4)-(M.y0||0),.07);(function(){for(let[I,_,y]of[[14.55,1.55,.45],[14.85,1.62,.38]]){let C=new xe(new ti(y,1),e.m("hoja"));C.scale.set(1,1.3,1),C.position.set(I,y*.7,_),C.castShadow=!0,i.add(C)}for(let I=0;I<5;I++)n("valla",14.45+I*.1,0,1.72,.03,.28,.03);ut(i,e,"valla",[14.45,.26,1.73],[14.9,.26,1.73],.02,.02)})(),function(){let I=r.barbacoa;if(!I)return;let _=I.x,y=I.z,C=I.y||0,k=I.ancho,L=I.fondo,V=I.altoCuerpo||.85,D=I.altoChimenea||2.15;n("muroGranito",_,C,y,k,V,L),n("negro",_+.18,C+.28,y-.02,k-.36,V-.4,.1),n("ladrilloAntepecho",_+.15,C+V-.1,y-.03,k-.3,.1,L+.04);let B=_+k*.55,q=y+L*.35,Q=.42,ee=.38;n("ladrilloAntepecho",B,C+V,q,Q,D-V-.28,ee),n("muroGranito",B-.1,C+D-.28,q-.08,Q+.2,.14,ee+.16),n("muroGranito",B-.04,C+D-.14,q-.02,.18,.18,.16),n("muroGranito",B+Q-.14,C+D-.14,q+.06,.16,.16,.14);let T=I.valla;if(T){let ne=T.x0,K=T.z0,$=T.x1,ae=T.z1,oe=T.alto||1.3,le=Math.hypot($-ne,ae-K),de=Math.max(4,Math.round(le/.11));for(let me=0;me<=de;me++){let he=me/de,ge=ne+($-ne)*he,_e=K+(ae-K)*he;n("valla",ge-.02,C,_e-.02,.04,oe,.04)}ut(i,e,"valla",[ne,C+oe-.04,K],[$,C+oe-.04,ae],.05,.05),ut(i,e,"valla",[ne,C+oe*.55,K],[$,C+oe*.55,ae],.04,.04)}}();for(let M of r.vecinos||[]){let I=M.m||"piedraFachada",_=M.techo||"tejaRoja";n(I,M.x,0,M.z,M.w,M.h,M.d);let y=M.x-.25,C=M.w+.5,k=M.z-.25,L=M.d+.5,V=M.h,D=M.h+1.35,B=k+L/2,q=(Q,ee,T,ne)=>{let K=Math.hypot(T-Q,ne-ee),$=new xe(Jt(C,.18,K),e.m(_));$.position.set(y+C/2,(ee+ne)/2+.09,(Q+T)/2),$.rotation.x=Math.atan2(ne-ee,Q-T),$.castShadow=!0,$.receiveShadow=!0,i.add($)};q(k,V,B,D),q(B,D,k+L,V),n(I,M.x-.04,M.h,B-.2,.22,1.35,.4)}let Z=(M,I,_,y,C,k)=>n("bandaGris",M,I,_,y,C,k,!1),X=.04;for(let M of[l-.12,c-.12,h-.18])Z(-X,M,-o-X,s+2*X,.22,X),Z(-X,M,-o,X,.22,o+X),Z(s,M,-o,X,.22,o+X);let J=(M,I,_,y,C)=>{M==="n"?(n("maderaOscura",_,I,-o-.05,y,C,.07),n("negro",_+.06,I+.06,-o-.06,y-.12,C-.12,.04)):M==="w"?(n("maderaOscura",-.06,I,_,.07,C,y),n("negro",-.07,I+.06,_+.06,.04,C-.12,y-.12)):M==="e"&&(n("maderaOscura",s-.01,I,_,.07,C,y),n("negro",s+.03,I+.06,_+.06,.04,C-.12,y-.12))},Y=[{y:1.15,h:.95},{y:l+1.05,h:.95},{y:c+1.05,h:.95}];for(let M of Y)for(let I=0;I<5;I++)J("n",M.y,1.4+I*2.6,.85,M.h);for(let M of Y)J("w",M.y,-6.4,.85,M.h),J("w",M.y,-3.2,.85,M.h);for(let M of Y)J("e",M.y,-6.2,.85,M.h),J("e",M.y,-2.4,.85,M.h);let F=Go(42);for(let M=0;M<16;M++){let I=-40+F()*28,_=-10+F()*30;G(I,-1.2-Math.max(0,(-8-I)*.08),_,.8+F()*.6)}for(let M=0;M<12;M++){let I=S-2+F()*(x-S+8),_=P+1.5+F()*8;w(I,_)||G(I,-.4,_,.7+F()*.6)}for(let M=0;M<8;M++){let I=22+F()*25,_=8+F()*20;G(I,-.4,_,.7+F()*.5)}for(let[M,I,_,y]of[[-80,-40,50,28],[-30,-90,65,36],[40,-100,45,24]]){let C=new xe(new mr(_,y,7),new Oi({color:"#93a8a3",roughness:1,flatShading:!0}));C.position.set(M,y/2-8,I),i.add(C)}let j=[];for(let M of r.zonas||[]){let I=be(i,e,u.m,M.x,M.y+.001,M.z,M.w,.01,M.d,!1);I.material=new $n({transparent:!0,opacity:0,depthWrite:!1});let _={data:M,planta:{id:"ext",nombre:"Exterior",nivel:M.y},capa:e,nivel:M.y,alto:1,suelo:I,exterior:!0};I.userData.hab=_,e.pick.push(I),j.push(_)}return j}function $c(r){for(let e of[r.group,r.frontal]){e.updateMatrixWorld(!0);let t=new we().copy(e.matrixWorld).invert(),i=new Map,n=[];e.traverse(a=>{if(a===e||e===r.group&&Id(a,r.frontal)||!(a.isMesh||a.isInstancedMesh)||Array.isArray(a.material)||a.userData.hab||!a.material.isMeshStandardMaterial||!Object.values(r.mats).includes(a.material))return;let s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let c of Object.keys(s.attributes))["position","normal","uv"].includes(c)||s.deleteAttribute(c);let o=new we().multiplyMatrices(t,a.matrixWorld),l=i.get(a.material)||[];if(i.set(a.material,l),a.isInstancedMesh){let c=new we;for(let h=0;h<a.count;h++)a.getMatrixAt(h,c),l.push(s.clone().applyMatrix4(new we().multiplyMatrices(o,c)))}else l.push(s.applyMatrix4(o));n.push(a)}),n.forEach(a=>a.parent.remove(a));for(let[a,s]of i){let o=qc(s,!1);if(!o)continue;let l=new xe(o,a);l.castShadow=!0,l.receiveShadow=!0,e.add(l),s.forEach(c=>c.dispose())}}}function Id(r,e){for(let t=r.parent;t;t=t.parent)if(t===e)return!0;return!1}function zd(r,e,t,i){var u,d,p;let n=document.createElement("canvas");n.width=n.height=128;let a=n.getContext("2d");a.fillStyle="#263d32",a.beginPath(),a.arc(64,64,58,0,Math.PI*2),a.fill(),a.lineWidth=6,a.strokeStyle="#fffaf1",a.stroke(),a.fillStyle="#fffaf1",a.font="bold 72px Georgia, serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(e.numero),64,70);let s=new Ui(n);s.colorSpace=Ke;let o=new cr({map:s,depthTest:!0,transparent:!0});o.userData={opacidad:1,transparente:!0},r.mats["numero-"+e.id]=o;let l=new Ra(o);l.scale.set(.85,.85,1);let c=e.etiqueta||{},h=window.CASA&&window.CASA.vueloSur||1.5;l.position.set((u=c.x)!=null?u:e.x+e.w/2,t+((d=c.y)!=null?d:1.9),(p=c.z)!=null?p:i+.35+h+.2),l.renderOrder=5,l.userData.numero=e.numero,r.group.add(l),r.numeros=r.numeros||[],r.numeros.push(l)}var ko={nombre:"Hoyo de los Lobos",version:"web-scroll 1",vueloSur:1.5,materiales:{pizarra:{color:"#625c56",textura:"pizarra",escala:.6},tarima:{color:"#a8794a",textura:"tablas",escala:1},crema:{color:"#efe1c3"},zocalo:{color:"#9a6232",textura:"tablas",escala:.9},madera:{color:"#9a6232",textura:"tablas",escala:1.2},maderaOscura:{color:"#5e3a1f",textura:"tablas",escala:1},maderaClara:{color:"#c08a4e",textura:"tablas",escala:1},puertaMadera:{color:"#b5822f",textura:"tablas",escala:.8},desconocido:{color:"#b9b2a6",textura:"rayado",escala:1},granito:{color:"#3c3e41"},piedraBarra:{color:"#7d7466",textura:"lajas",escala:.8},azulejoBlanco:{color:"#f2f1ec",textura:"azulejo",escala:.3},azulejoNaranja:{color:"#d5683a",textura:"azulejo",escala:.3},azulejoBeige:{color:"#d9cbb8",textura:"azulejo",escala:.3},azulejoAzul:{color:"#6a93b0",textura:"azulejo",escala:.3},azulejoGris:{color:"#9ea3a6",textura:"azulejo",escala:.4},terrazo:{color:"#8f8a80",textura:"pizarra",escala:.4},acero:{color:"#c4c8cc",metal:.6},blanco:{color:"#f4f4f1"},negro:{color:"#26282a"},colchaBlanca:{color:"#f1efe9"},luz:{color:"#fff3c8",emisivo:"#ffd98a"},enfoscadoRosa:{color:"#cf8273",textura:"enfoscado",escala:2},ocre:{color:"#c9a483"},piedraFachada:{color:"#b3a68f",textura:"sillares",escala:1.6},sofito:{color:"#8e4f2a",textura:"tablas",escala:1},maderaBarniz:{color:"#c56a2a",textura:"tablas",escala:.8},pilarRosa:{color:"#d7b09e",textura:"enfoscado",escala:2},techoPorche:{color:"#e0c4b4"},hierro:{color:"#2e3236",metal:.4},asfalto:{color:"#4a4a4a"},bandaGris:{color:"#8a8b8d"},panelSolar:{color:"#1a1c22",metal:.35},tejaRoja:{color:"#8a4a32",textura:"tejas",escala:.5},lonaBeige:{color:"#e6d3b0"},vidrio:{color:"#9cc2d4",vidrio:!0},teja:{color:"#2a2c2e",textura:"tejas",escala:.5},cesped:{color:"#5e8e3a",textura:"cesped",escala:2},tierra:{color:"#8a8a55",textura:"cesped",escala:4},tierraParda:{color:"#a39472"},cubiertaBlanca:{color:"#e8e4da"},hormigon:{color:"#b8b4aa",textura:"enfoscado",escala:3},hormigonCalle:{color:"#c9c6bc",textura:"enfoscado",escala:3.5},ladrilloAntepecho:{color:"#b56a48"},muroGranito:{color:"#9c968a",textura:"sillares",escala:1.2},roca:{color:"#8f8b84"},agua:{color:"#5fc8ea"},piscina:{color:"#3b3e43"},valla:{color:"#b9814a"},verdeBanco:{color:"#1c3f2c"},futon:{color:"#c98a63"},mimbre:{color:"#b88a4e"},rojoLibro:{color:"#8a2f2a"},azulLibro:{color:"#2f4a7a"},libreria:{color:"#7a3f22"},sillonRayas:{color:"#d8cfb6"},piedraGris:{color:"#9aa1a3",textura:"lajas",escala:.7},cortina:{color:"#f3f1ea"},bovedaBlanca:{color:"#f1eee6"},lona:{color:"#f2efe6"},hoja:{color:"#4f7f34"},hojaOscura:{color:"#3c6a2a"},tronco:{color:"#6b5641"},vecino:{color:"#e3d6bf",textura:"enfoscado",escala:2}},contorno:{x:.35,z:-8.15,w:14.55,d:7.8},plantas:[{id:"pb",nombre:"Planta baja",corto:"Baja",nivel:0,altura:4.725,losa:.325,fachada:{S:"enfoscadoRosa",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-5.55,w:3.4,d:4.55,id:"pb-almacen",nombre:"Almac\xE9n",tipo:"estancia",suelo:"terrazo",pared:"crema",elevacion:-.175,alto:2.425,huecos:[{lado:"N",pos:2.2,ancho:.9,tipo:"puerta",alto:2.05},{lado:"S",pos:.2,ancho:.85,tipo:"puertaNegra",antepecho:.175,alto:2}],muebles:[{t:"puertaInterior",x:2.2,z:-.075,w:.9,d:.3}]},{x:.35,z:-8.15,w:2,d:2.6,id:"pb-aseos",nombre:"Aseos p\xFAblicos",tipo:"estancia",suelo:"terrazo",pared:"azulejoBeige",elevacion:-.175,alto:2.425,huecos:[{lado:"E",pos:.25,ancho:.8,tipo:"puerta",alto:2.05},{lado:"E",pos:1.55,ancho:.8,tipo:"puerta",alto:2.05}],muebles:[{t:"inodoro",x:.2,z:.2},{t:"inodoro",x:.2,z:1.2},{t:"tabique",x:0,z:1.26,w:2,d:.06,h:2,m:"azulejoBeige"}]},{x:2.35,z:-8.15,w:3.1999999999999997,d:2.6,id:"pb-hall-aseos",nombre:"Hall de los aseos",tipo:"estancia",suelo:"terrazo",pared:"crema",zocalo:!0,abiertos:["S","E","W"],elevacion:-.175},{x:3.75,z:-5.55,w:3.85,d:4.55,id:"pb-acceso",nombre:"Acceso y escalera",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,elevacion:-.175,alto:2.425,abiertos:["E","N"],huecos:[{lado:"S",pos:1.1449999999999996,ancho:1.8,tipo:"puertaExterior",antepecho:.175,alto:2.25,retranqueo:.09}],muebles:[{t:"tarima",x:0,z:3.33,w:2.85,d:1.22,h:.175,bulto:0,m:"pizarra"}]},{x:7.6,z:-5.55,w:7.3,d:5.2,id:"pb-salon-comedor",nombre:"Sal\xF3n y comedor",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,elevacion:-.175,alto:4.574999999999999,abiertos:["W","S"],acento:{lado:"E",m:"ocre"},huecos:[{lado:"S",pos:.4,ancho:3,tipo:"ventana",antepecho:.32499999999999996,alto:3.7,enrasadoPilares:!0},{lado:"S",pos:4.05,ancho:3,tipo:"ventana",antepecho:.32499999999999996,alto:3.7,enrasadoPilares:!0},{lado:"N",pos:0,ancho:2.89,tipo:"paso",alto:4.9}],muebles:[{t:"chimeneaRasante",x:7.110000000000001,z:1.5,w:.04,d:1.92,h:1.25},{t:"aplique",x:7.030000000000001,z:1.79,y:2},{t:"aplique",x:7.030000000000001,z:2.54,y:2},{t:"aplique",x:7.030000000000001,z:3.29,y:2},{t:"sofa",x:4.76,z:.14999999999999947,w:2.39,d:.85,m:"futon"},{t:"sofa",x:6.245000000000001,z:4.3149999999999995,w:.95,d:.66,m:"futon",giro:90,sinBrazos:!0},{t:"sofa",x:4.880000000000001,z:5.12,w:1.51,d:.68,m:"futon",giro:180,sinBrazos:!0},{t:"sofa",x:6.390000000000001,z:5.12,w:.66,d:.68,m:"futon",giro:180,sinBrazos:!0},{t:"mesaFila",x:.9500000000000011,z:1.83,w:4.1,d:1.01,nN:6,nS:7,m:"madera"},{t:"mesaFila",x:1,z:3.6399999999999997,w:4.04,d:.74,nN:6,nS:7,m:"madera"},{t:"escultura",x:3.4000000000000004,z:2.2,w:2.6,d:1.3,y:3.375}]},{x:8.89,z:-8.15,w:1.6,d:2.6,id:"pb-bar",nombre:"Recepci\xF3n y bar",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,abiertos:["W","S"],elevacion:-.175,acento:{lado:"E",m:"ocre"},huecos:[{lado:"E",pos:1,ancho:.9,tipo:"puerta",alto:2.05}],muebles:[{t:"puertaInterior",x:1.1499999999999997,z:1.3000000000000003,w:.9,d:.3,giro:90},{t:"barraC",x:-1.0100000000000007,z:.15000000000000036,w:2.46,d:2.67,h:1.05,tN:.62,tW:.72,pw:2.05,pd:.71},{t:"taburete",x:-.5899999999999999,z:3.0300000000000002,w:.4,d:.4},{t:"taburete",x:.05999999999999872,z:3.0300000000000002,w:.4,d:.4}]},{x:10.49,z:-8.15,w:4.41,d:2.6,id:"pb-cocina",nombre:"Cocina",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",elevacion:-.175,huecos:[{lado:"E",pos:.8,ancho:1,tipo:"ventana",antepecho:1.2750000000000001,alto:1},{lado:"S",pos:.608,ancho:1.2,tipo:"paso",alto:3.95},{lado:"W",pos:1,ancho:.9,tipo:"puerta",alto:2.05}],muebles:[{t:"encimera",x:.1,z:.1,w:2.4,d:.65,h:.9,m:"acero",azulejo:"azulejoBlanco"},{t:"fogones",x:2.5,z:.1,w:1.1,d:.7,h:.9},{t:"puertaCocina",x:.608,z:2.45,w:1.2,d:.3}]},{x:5.55,z:-8.15,w:3.3400000000000007,d:2.6,id:"pb-rellano",nombre:"Sal\xF3n norte y rellano de la escalera",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,abiertos:["S","E","W"],elevacion:-.175,muebles:[{t:"sillaMimbre",x:.27000000000000046,z:.20999999999999996,w:.62,d:.62},{t:"sillaMimbre",x:1.1800000000000006,z:.20999999999999996,w:.62,d:.62},{t:"sofa",x:-1.2249999999999996,z:4.425000000000001,w:2.15,d:.86,m:"futon",giro:-90}]}],escaleras:[{x:3.93,z:-2.2199999999999998,largo:4.42,ancho:1,dir:"-z",sube:2.45,peldanos:14,m:"granito",barandilla:"E",barandaM:"hierro"}],soportal:{x0:.35,x1:7.25,alto:4.3999999999999995,altoMuro:2.25,zMuro:-1},exterior:{bancoVerde:{x:3.55,z:-.94,ancho:1.2,fondo:.42,altoAsiento:.43,altoRespaldo:.82},pilares:{z:1.225,lado:.55,xs:[.325,3.975,7.625,11.274999999999999,14.924999999999999],m:"pilarRosa",alto:4.725},suelo:{x:-.15,z:0,w:15.55,d:1.5,m:"hormigon"}}},{id:"ent",nombre:"Entreplanta",corto:"Ent.",nivel:0,nivelCamara:2.45,altura:4.725,losa:.325,sinCascara:!0,muroRetr:{zMuro:-1,x0:.35,x1:7.6,xLleno:3.93,y0:2.25,y1:4.3999999999999995},fachada:{S:"enfoscadoRosa",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-8.15,w:3.58,d:7.15,id:"hab-1",numero:1,nombre:"Habitaci\xF3n 1 \xB7 dormitorio de la entreplanta",tipo:"estancia",terraza:!1,suelo:"tarima",pared:"crema",elevacion:2.45,alto:1.9499999999999995,huecos:[{lado:"S",pos:.78,ancho:.6,tipo:"ventana",antepecho:.8,alto:1.1},{lado:"S",pos:1.95,ancho:1.15,tipo:"ventana",antepecho:.8,alto:1},{lado:"E",pos:0,ancho:1.5,tipo:"paso",alto:1.95}],etiqueta:{y:.2,z:5.6,x:2.4},muebles:[{t:"tarima",x:.15,z:.15,w:2.47,d:2.49,h:.012,y:.004,bulto:0,m:"terrazo"},{t:"tabique",x:2.62,z:0,w:.1,d:2.74,h:1.95,m:"azulejoBlanco"},{t:"tabique",x:1.92,z:2.64,w:.78,d:.1,h:1.95,m:"azulejoBlanco"},{t:"banera",x:1.85,z:.15,w:.77,d:2.47,h:.55},{t:"inodoro",x:.25,z:.65,w:.4,d:.6,giro:-90},{t:"lavabo",x:1.05,z:.17,w:.5,d:.42},{t:"armario",x:.15,z:1.67,w:1.06,d:.97,h:1.95,m:"madera"},{t:"tabique",x:2.72,z:1.465,w:.71,d:.1,h:.15,y:1.8,m:"crema"},{t:"tabique",x:2.72,z:1.44,w:.05,d:.15,h:1.8,m:"maderaOscura"},{t:"tabique",x:3.38,z:1.44,w:.05,d:.15,h:1.8,m:"maderaOscura"},{t:"cama",x:.17,z:4.18,w:2,d:1.6,m:"colchaBlanca",cabecero:"W"}]},{x:4.2,z:-6.64,w:3.4,d:5.64,id:"pb-ent-hueco-escalera",nombre:"Hueco de la escalera en la entreplanta",tipo:"vacio",pared:"crema",abiertos:["N","S","E","W"],elevacion:2.45,alto:1.9499999999999995},{x:7.6,z:-8.15,w:7.3,d:7.8,id:"pb-ent-vacio-salon",nombre:"Doble altura sobre el sal\xF3n",tipo:"vacio",pared:"crema",abiertos:["N","S","E","W"],elevacion:2.45,alto:1.9499999999999995},{x:3.93,z:-8.15,w:1,d:1.51,id:"pb-ent-descansillo",nombre:"Descansillo de la escalera en la entreplanta",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["W","S","E"],elevacion:2.45,alto:1.9499999999999995}],escaleras:[{x:5.5,z:-8.15,largo:3.4799999999999995,ancho:1,dir:"+x",y:2.45,sube:2.2749999999999995,peldanos:13,m:"granito",barandilla:"S"}],barandillas:[{x0:4.88,z0:-6.64,x1:4.88,z1:-7.19,y:2.45},{x0:4.88,z0:-7.19,x1:5.5,z1:-7.19,y:2.45}],losas:[{x:4.3,z:-8.15,w:1.3,d:.96,y:2.45,m:"granito"}]},{id:"p1",nombre:"Planta primera",corto:"1\xAA",nivel:4.725,altura:2.8000000000000007,losa:.325,fachada:{S:"piedraFachada",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-8.15,w:2.52,d:2.8500000000000005,id:"p1-apt-o-dorm",numero:null,banoDe:5,nombre:"Dormitorio del apartamento 5",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"N",pos:.4,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:.345,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"},{t:"cama",x:1.405,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:.35,z:-5.3,w:2.52,d:1.3699999999999997,id:"p1-apt-o-bano",numero:null,banoDe:5,nombre:"Ba\xF1o del apartamento 5",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"banera",x:.17,z:.1,w:.65,d:1.15},{t:"inodoro",x:.99,z:.7,w:.38,d:.61,giro:180},{t:"lavabo",x:1.77,z:.89,w:.5,d:.42,giro:180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:2.87,z:-8.15,w:1.455,d:2.7,id:"p1-apt-o-vest",numero:null,banoDe:5,nombre:"Vest\xEDbulo del apartamento 5",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.03,z:.15,w:1.3,d:.55,h:2.1,m:"madera"}]},{x:2.87,z:-5.45,w:1.455,d:1.52,id:"p1-apt-o-cocina",numero:null,banoDe:5,nombre:"Cocina del apartamento 5",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.73,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja"},{t:"placa",x:.75,z:.05,w:.56,d:.55,y:.9},{t:"fregadero",x:.75,z:.67,w:.56,d:.6,y:.9}],zocalo:!1,acento:null},{x:.35,z:-3.93,w:3.975,d:3.58,id:"p1-apt-o-salon",numero:5,nombre:"Habitaci\xF3n 5 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:0,ancho:1.35,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:1.35,ancho:.8,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:2.15,ancho:.65,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:.17,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"cama",x:.17,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"mesa",x:3.01,z:1.63,w:.84,d:1.28,h:.75,m:"madera"},{t:"silla",x:2.76,z:1.73,w:.42,d:.42,m:"madera",giro:-90},{t:"silla",x:2.76,z:2.36,w:.42,d:.42,m:"madera",giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:1.8125}},{x:12.379999999999999,z:-8.15,w:2.5200000000000014,d:2.8500000000000005,id:"p1-apt-e-dorm",numero:null,banoDe:2,nombre:"Dormitorio del apartamento 2",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"E",pos:.3,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:1.425,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0},{t:"cama",x:.365,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:12.379999999999999,z:-5.3,w:2.5200000000000014,d:1.3699999999999997,id:"p1-apt-e-bano",numero:null,banoDe:2,nombre:"Ba\xF1o del apartamento 2",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",huecos:[{lado:"E",pos:0,ancho:.8,tipo:"ventana",antepecho:1.1,alto:.8}],muebles:[{t:"banera",x:1.7,z:.1,w:.65,d:1.15,giro:0},{t:"inodoro",x:1.15,z:.7,w:.38,d:.61,giro:-180},{t:"lavabo",x:.25,z:.89,w:.5,d:.42,giro:-180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:10.925,z:-8.15,w:1.4549999999999983,d:2.7,id:"p1-apt-e-vest",numero:null,banoDe:2,nombre:"Vest\xEDbulo del apartamento 2",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.125,z:.15,w:1.3,d:.55,h:2.1,m:"madera",giro:0}]},{x:10.925,z:-5.45,w:1.4549999999999983,d:1.52,id:"p1-apt-e-cocina",numero:null,banoDe:2,nombre:"Cocina del apartamento 2",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.125,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja",giro:180},{t:"placa",x:.145,z:.05,w:.56,d:.55,y:.9,giro:0},{t:"fregadero",x:.145,z:.67,w:.56,d:.6,y:.9,giro:0}],zocalo:!1,acento:null},{x:10.925,z:-3.93,w:3.9749999999999996,d:3.58,id:"p1-apt-e-salon",numero:2,nombre:"Habitaci\xF3n 2 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:1.175,ancho:1,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:2.175,ancho:.8,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:2.975,ancho:1,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:1.855,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"cama",x:1.855,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"mesa",x:.125,z:1.63,w:.84,d:1.28,h:.75,m:"madera",giro:0},{t:"silla",x:.795,z:1.73,w:.42,d:.42,m:"madera",giro:90},{t:"silla",x:.795,z:2.36,w:.42,d:.42,m:"madera",giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:13.4375}},{x:4.325,z:-3.3,w:3.3,d:2.9499999999999997,id:"p1-hab-4",numero:4,nombre:"Habitaci\xF3n 4 \xB7 dormitorio doble",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.475,ancho:.65,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:1.125,ancho:.8,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:1.925,ancho:.65,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:1.345,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"E"},{t:"mesita",x:2.795,z:.35,w:.4,d:.42,h:.45},{t:"mesita",x:2.795,z:2.23,w:.4,d:.42,h:.45}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-5.78,w:1.125,d:2.4800000000000004,id:"p1-hab-4-vest",numero:null,banoDe:4,nombre:"Vest\xEDbulo de la habitaci\xF3n 4",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-4.79,w:2.175,d:1.4900000000000002,id:"p1-hab-4-bano",numero:null,banoDe:4,nombre:"Ba\xF1o de la habitaci\xF3n 4",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:0,z:.075,w:.5,d:.665,h:2.1,m:"madera"},{t:"banera",x:.58,z:.09,w:1.43,d:.67},{t:"lavabo",x:1.64,z:1.08,w:.5,d:.42,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-5.78,w:2.175,d:.9900000000000002,id:"p1-hab-4-aseo",numero:null,banoDe:4,nombre:"Aseo de la habitaci\xF3n 4",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:1.31,z:.19,w:.38,d:.61,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-3.3,w:3.3000000000000007,d:2.9499999999999997,id:"p1-hab-3",numero:3,nombre:"Habitaci\xF3n 3 \xB7 dormitorio doble",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.725,ancho:.8,jambaI:!0,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:1.525,ancho:1.3,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:.105,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"W",giro:0},{t:"mesita",x:.105,z:.35,w:.4,d:.42,h:.45,giro:0},{t:"mesita",x:.105,z:2.23,w:.4,d:.42,h:.45,giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:9.8,z:-5.78,w:1.125,d:2.4800000000000004,id:"p1-hab-3-vest",numero:null,banoDe:3,nombre:"Vest\xEDbulo de la habitaci\xF3n 3",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-4.79,w:2.1750000000000007,d:1.4900000000000002,id:"p1-hab-3-bano",numero:null,banoDe:3,nombre:"Ba\xF1o de la habitaci\xF3n 3",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:1.675,z:.075,w:.5,d:.665,h:2.1,m:"madera",giro:180},{t:"banera",x:.165,z:.09,w:1.43,d:.67,giro:0},{t:"lavabo",x:.035,z:1.08,w:.5,d:.42,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-5.78,w:2.1750000000000007,d:.9900000000000002,id:"p1-hab-3-aseo",numero:null,banoDe:3,nombre:"Aseo de la habitaci\xF3n 3",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:.485,z:.19,w:.38,d:.61,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-8.15,w:6.6000000000000005,d:2.37,id:"p1-pasillo",nombre:"Pasillo y escalera de la planta 1\xAA",tipo:"estancia",suelo:"tarima",pared:"crema",zocalo:!1,abiertos:["N","S","E","W"],acento:null,muebles:[]}],tabiques:[{eje:"x",fijo:-8.075000000000001,a0:.35,a1:14.9,e:.15,m:"crema",linea:-8.15,exterior:!0},{eje:"x",fijo:-.425,a0:.35,a1:14.9,e:.15,m:"crema",linea:-.35,exterior:!0,frontal:!0},{eje:"z",fijo:.425,a0:-8,a1:-5.3,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:14.825,a0:-8,a1:-5.3,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:4.325,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:4.325,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:.5,a1:2.87,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:.5,a1:2.9,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:2.85,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[.5,-3.93,.45,.28],m:"crema"},{eje:"z",fijo:10.925,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:10.925,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:12.379999999999999,a1:14.75,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:12.35,a1:14.75,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:12.4,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[14.3,-3.93,.45,.28],m:"crema"},{eje:"x",fijo:-5.78,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-5.78,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{caja:[7.285,-5.78,.68,.99],m:"crema"},{eje:"z",fijo:7.625,a0:-4.79,a1:-.5,e:.15,m:"crema"}],escaleras:[{x:5.45,z:-8,largo:4.35,ancho:1,dir:"+x",sube:2.8,peldanos:16,m:"granito",barandilla:"S"}],exterior:{balcones:[{x0:-.08,x1:15.33,fondo:1.5,m:"techoPorche",canto:"maderaBarniz",divisiones:[4.325,7.625,10.925]}]}},{id:"p2",nombre:"Planta segunda",corto:"2\xAA",nivel:7.525,altura:2.799999999999999,losa:.325,fachada:{S:"piedraFachada",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-8.15,w:2.52,d:2.8500000000000005,id:"p2-apt-o-dorm",numero:null,banoDe:9,nombre:"Dormitorio del apartamento 9",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"N",pos:.4,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:.345,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"},{t:"cama",x:1.405,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:.35,z:-5.3,w:2.52,d:1.3699999999999997,id:"p2-apt-o-bano",numero:null,banoDe:9,nombre:"Ba\xF1o del apartamento 9",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"banera",x:.17,z:.1,w:.65,d:1.15},{t:"inodoro",x:.99,z:.7,w:.38,d:.61,giro:180},{t:"lavabo",x:1.77,z:.89,w:.5,d:.42,giro:180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:2.87,z:-8.15,w:1.455,d:2.7,id:"p2-apt-o-vest",numero:null,banoDe:9,nombre:"Vest\xEDbulo del apartamento 9",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.03,z:.15,w:1.3,d:.55,h:2.1,m:"madera"}]},{x:2.87,z:-5.45,w:1.455,d:1.52,id:"p2-apt-o-cocina",numero:null,banoDe:9,nombre:"Cocina del apartamento 9",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.73,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja"},{t:"placa",x:.75,z:.05,w:.56,d:.55,y:.9},{t:"fregadero",x:.75,z:.67,w:.56,d:.6,y:.9}],zocalo:!1,acento:null},{x:.35,z:-3.93,w:3.975,d:3.58,id:"p2-apt-o-salon",numero:9,nombre:"Habitaci\xF3n 9 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:0,ancho:.85,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:.85,ancho:1.1,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:1.95,ancho:.85,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:.17,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"cama",x:.17,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"mesa",x:3.01,z:1.63,w:.84,d:1.28,h:.75,m:"madera"},{t:"silla",x:2.76,z:1.73,w:.42,d:.42,m:"madera",giro:-90},{t:"silla",x:2.76,z:2.36,w:.42,d:.42,m:"madera",giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:1.8125}},{x:12.379999999999999,z:-8.15,w:2.5200000000000014,d:2.8500000000000005,id:"p2-apt-e-dorm",numero:null,banoDe:6,nombre:"Dormitorio del apartamento 6",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"E",pos:.3,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:1.425,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0},{t:"cama",x:.365,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:12.379999999999999,z:-5.3,w:2.5200000000000014,d:1.3699999999999997,id:"p2-apt-e-bano",numero:null,banoDe:6,nombre:"Ba\xF1o del apartamento 6",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",huecos:[{lado:"E",pos:0,ancho:.8,tipo:"ventana",antepecho:1.1,alto:.8}],muebles:[{t:"banera",x:1.7,z:.1,w:.65,d:1.15,giro:0},{t:"inodoro",x:1.15,z:.7,w:.38,d:.61,giro:-180},{t:"lavabo",x:.25,z:.89,w:.5,d:.42,giro:-180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:10.925,z:-8.15,w:1.4549999999999983,d:2.7,id:"p2-apt-e-vest",numero:null,banoDe:6,nombre:"Vest\xEDbulo del apartamento 6",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.125,z:.15,w:1.3,d:.55,h:2.1,m:"madera",giro:0}]},{x:10.925,z:-5.45,w:1.4549999999999983,d:1.52,id:"p2-apt-e-cocina",numero:null,banoDe:6,nombre:"Cocina del apartamento 6",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.125,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja",giro:180},{t:"placa",x:.145,z:.05,w:.56,d:.55,y:.9,giro:0},{t:"fregadero",x:.145,z:.67,w:.56,d:.6,y:.9,giro:0}],zocalo:!1,acento:null},{x:10.925,z:-3.93,w:3.9749999999999996,d:3.58,id:"p2-apt-e-salon",numero:6,nombre:"Habitaci\xF3n 6 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:1.175,ancho:.85,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:2.025,ancho:1.1,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:3.125,ancho:.85,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:1.855,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"cama",x:1.855,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"mesa",x:.125,z:1.63,w:.84,d:1.28,h:.75,m:"madera",giro:0},{t:"silla",x:.795,z:1.73,w:.42,d:.42,m:"madera",giro:90},{t:"silla",x:.795,z:2.36,w:.42,d:.42,m:"madera",giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:13.4375}},{x:4.325,z:-3.3,w:3.3,d:2.9499999999999997,id:"p2-hab-8",numero:8,nombre:"Habitaci\xF3n 8 \xB7 dormitorio doble",tipo:"estancia",terraza:!1,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.475,ancho:2.1,tipo:"ventanaPanel",alto:2.15}],muebles:[{t:"cama",x:1.345,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"E"},{t:"mesita",x:2.795,z:.35,w:.4,d:.42,h:.45},{t:"mesita",x:2.795,z:2.23,w:.4,d:.42,h:.45}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-5.78,w:1.125,d:2.4800000000000004,id:"p2-hab-8-vest",numero:null,banoDe:8,nombre:"Vest\xEDbulo de la habitaci\xF3n 8",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-4.79,w:2.175,d:1.4900000000000002,id:"p2-hab-8-bano",numero:null,banoDe:8,nombre:"Ba\xF1o de la habitaci\xF3n 8",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:0,z:.075,w:.5,d:.665,h:2.1,m:"madera"},{t:"banera",x:.58,z:.09,w:1.43,d:.67},{t:"lavabo",x:1.64,z:1.08,w:.5,d:.42,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-5.78,w:2.175,d:.9900000000000002,id:"p2-hab-8-aseo",numero:null,banoDe:8,nombre:"Aseo de la habitaci\xF3n 8",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:1.31,z:.19,w:.38,d:.61,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-3.3,w:3.3000000000000007,d:2.9499999999999997,id:"p2-hab-7",numero:7,nombre:"Habitaci\xF3n 7 \xB7 dormitorio doble",tipo:"estancia",terraza:!1,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.725,ancho:2.1,tipo:"ventanaPanel",alto:2.15}],muebles:[{t:"cama",x:.105,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"W",giro:0},{t:"mesita",x:.105,z:.35,w:.4,d:.42,h:.45,giro:0},{t:"mesita",x:.105,z:2.23,w:.4,d:.42,h:.45,giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:9.8,z:-5.78,w:1.125,d:2.4800000000000004,id:"p2-hab-7-vest",numero:null,banoDe:7,nombre:"Vest\xEDbulo de la habitaci\xF3n 7",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-4.79,w:2.1750000000000007,d:1.4900000000000002,id:"p2-hab-7-bano",numero:null,banoDe:7,nombre:"Ba\xF1o de la habitaci\xF3n 7",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:1.675,z:.075,w:.5,d:.665,h:2.1,m:"madera",giro:180},{t:"banera",x:.165,z:.09,w:1.43,d:.67,giro:0},{t:"lavabo",x:.035,z:1.08,w:.5,d:.42,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-5.78,w:2.1750000000000007,d:.9900000000000002,id:"p2-hab-7-aseo",numero:null,banoDe:7,nombre:"Aseo de la habitaci\xF3n 7",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:.485,z:.19,w:.38,d:.61,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-8.15,w:6.6000000000000005,d:2.37,id:"p2-pasillo",nombre:"Pasillo y escalera de la planta 2\xAA",tipo:"estancia",suelo:"tarima",pared:"crema",zocalo:!1,abiertos:["N","S","E","W"],acento:null,muebles:[]}],tabiques:[{eje:"x",fijo:-8.075000000000001,a0:.35,a1:14.9,e:.15,m:"crema",linea:-8.15,exterior:!0},{eje:"x",fijo:-.425,a0:.35,a1:14.9,e:.15,m:"crema",linea:-.35,exterior:!0,frontal:!0},{eje:"z",fijo:.425,a0:-8,a1:-5.3,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:14.825,a0:-8,a1:-5.3,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:4.325,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:4.325,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:.5,a1:2.87,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:.5,a1:2.9,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:2.85,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[.5,-3.93,.45,.28],m:"crema"},{eje:"z",fijo:10.925,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:10.925,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:12.379999999999999,a1:14.75,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:12.35,a1:14.75,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:12.4,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[14.3,-3.93,.45,.28],m:"crema"},{eje:"x",fijo:-5.78,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-5.78,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{caja:[7.285,-5.78,.68,.99],m:"crema"},{eje:"z",fijo:7.625,a0:-4.79,a1:-.5,e:.15,m:"crema"}],escaleras:[{x:5.45,z:-8,largo:4.35,ancho:1,dir:"+x",sube:2.8,peldanos:16,m:"granito",barandilla:"S"}],exterior:{balcones:[{x0:.53,x1:3.57,fondo:1.5,m:"sofito",canto:"maderaBarniz",habitacion:9},{x0:11.680000000000001,x1:14.72,fondo:1.5,m:"sofito",canto:"maderaBarniz",habitacion:6}]}}],tejado:{id:"tejado",nombre:"Tejado",alturaAlero:10.325,alturaCumbrera:13.174999999999999,cumbreraZ:-5.75,espesor:.3,desvan:{y:10.328999999999999,grueso:.325,m:"hormigon",hueco:{x0:6.3,x1:9.8,z0:-8.15,z1:-7},barandillas:[{x0:6.3,z0:-6.96,x1:9.8,z1:-6.96},{x0:6.34,z0:-8.15,x1:6.34,z1:-6.96}]},muroNorte:1.5,norteAlto:1.7,vueloDelante:1.5,vueloDetras:.4,vueloLados:.3,chimenea:{x:12.5,z:-6.05},paneles:!0,buhardilla:{x:7.625,ancho:4,zFrente:-.55,fondo:1.65,alto:1.2,caida:.45,ventana:[1.8,.65],hojas:3,antepecho:.3},m:"teja",alero:"sofito",canto:"maderaBarniz",hastial:"enfoscadoRosa"},exterior:{huecoSalon:{x0:7.6,x1:15.05,z1:.6},calleNorte:{z0:-16.5,z1:-8.5,y:3.4,m:"hormigon"},carreteraSur:{cx:9,cz:33.4,largo:90,ancho:8.14,angulo:.143,y:-.22,m:"asfalto"},ladera:{alturaJunto:.4,alturaLejos:-6,m:"tierra"},jardin:{altura:-1,m:"cesped",muro:"muroGranito",poligono:[[-.23,13.49],[.7,11.74],[3.84,9.88],[7.91,9.42],[10.81,8.49],[13.14,6.74],[14.65,5.23],[16.4,4.77],[19.53,4.77],[22.09,5.93],[24.77,7.91],[27.67,9.65],[29.77,10.23],[29.77,13.37],[29.07,16.05],[27.09,16.05],[23.02,16.05],[20.7,14.3],[18.14,14.3],[16.05,18.02],[14.07,19.07],[9.07,18.02],[4.42,16.05],[.93,15.47],[0,14.88]],piscina:{x:14.65,z:15.7,radio:2.25,alto:1.1},cenadores:[{x:18.37,z:9.07,lado:4.5},{x:24.42,z:11.51,lado:4.5}],puertaMadera:{x:15,z:4.95,ancho:.72,eje:"x"},escalonesJardin:{x:15,z:4.95,ancho:1.25,peldanos:6,huella:.36,tabica:.16666666666666666,dir:"e"},arbustos:[[8.2,11.2],[12.2,17.4],[3.4,13.6],[22.8,13.8],[26.4,11.8],[10.8,16.8]],rocas:[[13.4,7.8]],arboles:[[23.1,8.4],[8.6,17.6],[2.2,15.8],[25.5,15.2],[12.8,18.5]],vallaListones:[],vallaTablas:[]},escaleraEste:{x0:11.55,z0:1.5,ancho:1.22,xRellano:15.25,peldanos1:11,dir1:"e",peldanos2:9,dir2:"n",huella:.3,tabica:.17,y0:0,llegaCalleAlta:!0},barbacoa:{x:19.05,z:5.75,ancho:1.4,fondo:.75,y:-.4,altoCuerpo:.85,altoChimenea:2.15,valla:{x0:18.55,z0:5.2,x1:20.4,z1:5.35,alto:1.3}},letrero:{x:11.05,z:1.75,y:0,cara:"o"},bajantes:[{x:14.58,z:.97,h:4.45}],vecinos:[{x:-8.4,z:-8.5,w:8.4,d:8.9,h:6.3,m:"piedraFachada",techo:"tejaRoja",piedra:0}],arbolesSueltos:[[22.8,8.2,1.35],[5.2,11.8,1.15],[-5.5,5,1],[28,22,1],[4,24,.95],[18,23,1.1]],rocasSueltas:[[12.35,3.75,.8],[14.3,3.9,.9],[16.15,3.55,1],[19.2,4.4,.9],[23.6,6.1,.85],[25.3,7.3,.9],[27,8.5,.9],[28.6,9.4,.8]],zonas:[{id:"ext-fachada",nombre:"Fachada sur",planta:"Exterior",x:0,z:0,w:15.25,d:1.5,y:0},{id:"ext-jardin",nombre:"Jard\xEDn (al otro lado de la calle)",planta:"Exterior",x:-.23,z:4.77,w:30,d:14.3,y:-1}]}};window.CASA=ko;var Mr=8;var Vo=r=>r*Math.PI/180;function ja(r,e,t,i=0,n=[7.625,0,-3.2]){let a=16+e*2.2,s=14.2;return{az:i,el:Math.atan2(a,s)*180/Math.PI,d:Math.hypot(a,s),t:[n[0],r+.4,n[2]],off:t}}var Qc=[{az:-12,el:9,d:29,t:[7.6,4.8,-2],off:[0,0,0,0,0]},{az:74,el:17,d:31,t:[7.6,4.2,-3],off:[0,0,0,0,0]},{az:30,el:27,d:30,t:[7.6,7.5,-3],off:[0,0,0,0,6]},ja(7.525,1,[0,0,0,0,10]),ja(4.725,2,[0,0,0,10,20]),ja(2.45,3,[0,0,10,20,30],-6,[7.625,0,-3.6]),ja(0,4,[0,10,20,30,40],8,[8.2,0,-3.4]),{az:-36,el:14,d:31,t:[7.6,4.8,-2],off:[0,0,0,0,0]}],Ud=r=>(r=Math.min(1,Math.max(0,r)),r*r*(3-2*r)),br=(r,e,t)=>r+(e-r)*t;function Dd(r,e={}){let t=!!e.movil,i;try{let Z=document.createElement("canvas"),X=Z.getContext("webgl2")||Z.getContext("webgl");if(!X)throw new Error("WebGL no disponible");let J=X.getExtension("WEBGL_lose_context");J&&J.loseContext(),i=new or({canvas:r,antialias:!t,powerPreference:"high-performance",preserveDrawingBuffer:!!e.conservar})}catch(Z){return e.alFallar&&e.alFallar(Z),null}let n=Math.min(window.devicePixelRatio||1,t?1.4:2),a=n;i.setPixelRatio(e.dpr||n),i.shadowMap.enabled=!0,i.shadowMap.type=t?Ha:zo,i.toneMapping=No,i.toneMappingExposure=1.05,i.outputColorSpace=Ke;let s=new Ta;s.background=new Te("#cfe1ec"),s.fog=new wa("#cfe1ec",90,260);let o=new Et(t?52:42,1,.2,500);s.add(new Ba("#e4f0fa","#a08c6e",1.1));let l=new Fa("#fff3df",2.4);l.position.set(28,42,30),l.castShadow=!0,l.shadow.mapSize.set(t?1024:2048,t?1024:2048),Object.assign(l.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:140}),l.shadow.bias=-4e-4,l.shadow.normalBias=.03,s.add(l);let c=ko,h=[],u=[],d=new Hi("ext","Exterior",0);s.add(d.group);let p=Kc(c.exterior,d,c.contorno);c.plantas.forEach(Z=>{let X=new Hi(Z.id,Z.nombre,Z.nivel);X.nivelCamara=Z.nivelCamara,Zc(Z,X,c.contorno,u),h.push(X),s.add(X.group)});let f=new Hi("tejado","Tejado",c.tejado.alturaAlero);Jc(c.tejado,f,c.contorno),h.push(f),s.add(f.group),[d,...h].forEach($c);let g=1,m=1,S=1;function x(){let Z=r.getBoundingClientRect();g=Math.max(2,Math.round(Z.width)),m=Math.max(2,Math.round(Z.height)),S=g/m,i.setSize(g,m,!1),o.aspect=S,S>1.05?o.setViewOffset(g,m,-g*.13,0,g,m):o.setViewOffset(g,m,0,m*.13,g,m),o.updateProjectionMatrix(),A=!0}let v=new N;function P(Z){Z=Math.min(Mr-1,Math.max(0,Z));let X=Math.min(Mr-2,Math.floor(Z)),J=Z-X,Y=Ud((J-.22)/.56),F=Qc[X],j=Qc[X+1],M=Vo(br(F.az,j.az,Y)),I=Vo(br(F.el,j.el,Y)),_=br(F.d,j.d,Y),y=Math.tan(Vo(o.fov/2))*S;_=Math.max(_,19/(2*y));let C=[0,1,2].map(L=>br(F.t[L],j.t[L],Y));o.position.set(C[0]+_*Math.cos(I)*Math.sin(M),C[1]+_*Math.sin(I),C[2]+_*Math.cos(I)*Math.cos(M)),o.lookAt(C[0],C[1],C[2]),h.forEach((L,V)=>{let D=br(F.off[V],j.off[V],Y);L.group.position.y=D;let B=Math.min(1,Math.max(0,1-Math.max(0,D-2)/8));L.ponerOpacidad(B),L.group.visible=B>.02;let q=D<3;L.__cs!==q&&(L.__cs=q,L.group.traverse(Q=>{Q.isMesh&&(Q.castShadow=q)}))});let k=Z<2.5||Z>6.5;h.forEach(L=>{L.frontal.visible=k})}let w=0,E=0,A=!0,U=!0,O=0,W=0,b=0;function R(Z){if(O=0,!U)return;let X=Math.min(.1,(Z-W)/1e3||.016);W=Z;let J=w-E;if(Math.abs(J)>4e-4?(E+=J*(1-Math.exp(-X*10)),A=!0):E!==w&&(E=w,A=!0),A){A=!1,P(E);let Y=performance.now();i.render(s,o),performance.now()-Y>28?b++:b=Math.max(0,b-1),b>6&&n>1&&(n=Math.max(1,n-.25),i.setPixelRatio(n),x(),b=0),e.alPintar&&(e.alPintar(E),e.alPintar=null),O=requestAnimationFrame(R)}}function H(){!O&&U&&(W=performance.now(),O=requestAnimationFrame(R))}r.addEventListener("webglcontextlost",Z=>{Z.preventDefault(),U=!1,e.alFallar&&e.alFallar(new Error("contexto perdido"))});let G=typeof ResizeObserver!="undefined"?new ResizeObserver(()=>{x(),H()}):null;return G?G.observe(r):window.addEventListener("resize",()=>{x(),H()}),x(),P(0),H(),{fijar(Z,X){w=Math.min(Mr-1,Math.max(0,Z)),X&&(E=w),A=!0,H()},pausar(){U=!1,O&&(cancelAnimationFrame(O),O=0)},reanudar(){U||(U=!0,A=!0,H())},destruir(){U=!1,O&&cancelAnimationFrame(O),G&&G.disconnect(),i.dispose()},renderer:i,camera:o,PASOS:Mr}}window.hdlCasa3D={iniciar:Dd,PASOS:Mr};})();
