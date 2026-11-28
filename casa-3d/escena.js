(()=>{var Ls="160";var Mc=1,Lo=2,vn=3,On=0,yt=1,bc=2;var Zn=100;var Is=204,zs=205;var Sc=0,ph=1,mh=2,Un=0,fh=1,gh=2,vh=3,Io=4,xh=5,_h=6;var Ec=300,Pi=301,Li=302,Ns=303,Us=304,Ha=306,sr=1e3,_n=1001,Ds=1002,At=1003,Zo=1004;var Ya=1005;var Yt=1006,yh=1007;var oa=1008;var $n=1009;var zo=1012,wc=1013,In=1014,zn=1015,or=1016,Tc=1017,Ac=1018,Qn=1020;var an=1023;var ei=1026,Ii=1027;var Rc=1029;var Cc=1031,Pc=1033,Za=33776,Ja=33777,Ka=33778,$a=33779,Jo=35840,Ko=35841,$o=35842,Qo=35843,Lc=36196,el=37492,tl=37496,nl=37808,il=37809,rl=37810,al=37811,sl=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,pl=37819,ml=37820,fl=37821,Qa=36492,gl=36494,vl=36495;var xl=36284,_l=36285,yl=36286;var la=2300,ca=2301,es=2302,Ml=2400,bl=2401,Sl=2402;var Ic=3e3,ti=3001;var sn="",tt="srgb",bn="srgb-linear",No="display-p3",Ga="display-p3-linear",ha="linear",Je="srgb",ua="rec709",da="p3";var si=7680;var Os=35044;var El="300 es",Bs=1035,zi=2e3,pa=2001,Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,Fs=180/Math.PI;function Mn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(xt[255&r]+xt[r>>8&255]+xt[r>>16&255]+xt[r>>24&255]+"-"+xt[255&e]+xt[e>>8&255]+"-"+xt[e>>16&15|64]+xt[e>>24&255]+"-"+xt[63&t|128]+xt[t>>8&255]+"-"+xt[t>>16&255]+xt[t>>24&255]+xt[255&i]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]).toLowerCase()}function mt(r,e,t){return Math.max(e,Math.min(t,r))}function Mh(r,e){return(r%e+e)%e}function ts(r,e,t){return(1-t)*r+t*e}function wl(r){return(r&r-1)==0&&r!==0}function Hs(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function yn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ze(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var de=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class r{constructor(e,t,i,n,a,s,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c)}set(e,t,i,n,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=n[0],m=n[3],E=n[6],x=n[1],g=n[4],C=n[7],b=n[2],w=n[5],A=n[8];return a[0]=s*v+o*x+l*b,a[3]=s*m+o*g+l*w,a[6]=s*E+o*C+l*A,a[1]=c*v+h*x+u*b,a[4]=c*m+h*g+u*w,a[7]=c*E+h*C+u*A,a[2]=d*v+p*x+f*b,a[5]=d*m+p*g+f*w,a[8]=d*E+p*C+f*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*a,p=c*a-s*l,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*s)*v,e[3]=d*v,e[4]=(h*t-n*l)*v,e[5]=(n*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-n*c,n*l,-n*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ns.makeScale(e,t)),this}rotate(e){return this.premultiply(ns.makeRotation(-e)),this}translate(e,t){return this.premultiply(ns.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ns=new ze;function zc(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ma(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bh(){let r=ma("canvas");return r.style.display="block",r}var Tl={};function tr(r){r in Tl||(Tl[r]=!0,console.warn(r))}var Al=new ze().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rl=new ze().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ar={[bn]:{transfer:ha,primaries:ua,toReference:r=>r,fromReference:r=>r},[tt]:{transfer:Je,primaries:ua,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Ga]:{transfer:ha,primaries:da,toReference:r=>r.applyMatrix3(Rl),fromReference:r=>r.applyMatrix3(Al)},[No]:{transfer:Je,primaries:da,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Rl),fromReference:r=>r.applyMatrix3(Al).convertLinearToSRGB()}},Sh=new Set([bn,Ga]),qe={enabled:!0,_workingColorSpace:bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Sh.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Ar[e].toReference;return(0,Ar[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Ar[r].primaries},getTransfer:function(r){return r===sn?ha:Ar[r].transfer}};function Ri(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function is(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var oi,fa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oi===void 0&&(oi=ma("canvas")),oi.width=e.width,oi.height=e.height;let i=oi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=oi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=255*Ri(a[s]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ri(t[i]/255)):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eh=0,ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Mn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(rs(n[s].image)):a.push(rs(n[s]))}else a=rs(n);i.url=a}return t||(e.images[this.uuid]=i),i}};function rs(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wh=0,Ht=class r extends Bn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,a=1006,s=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Mn(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===ti?tt:sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===tt?ti:Ic}set encoding(e){tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ti?tt:sn}};Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=Ec,Ht.DEFAULT_ANISOTROPY=1;var ct=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],E=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,C=(p+1)/2,b=(E+1)/2,w=(h+d)/4,A=(u+v)/4,O=(f+m)/4;return g>C&&g>b?g<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(g),n=w/i,a=A/i):C>b?C<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(C),i=w/n,a=O/n):b<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(b),i=A/a,n=O/a),this.set(i,n,a,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gs=class extends Bn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&(tr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ti?tt:sn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ht(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Gs{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},va=class extends Ht{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=At,this.minFilter=At,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends Ht{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=At,this.minFilter=At,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=a[s+0],p=a[s+1],f=a[s+2],v=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,E=l*d+c*p+h*f+u*v,x=E>=0?1:-1,g=1-E*E;if(g>Number.EPSILON){let b=Math.sqrt(g),w=Math.atan2(b,E*x);m=Math.sin(m*w)/b,o=Math.sin(o*w)/b}let C=o*x;if(l=l*m+d*C,c=c*m+p*C,h=h*m+f*C,u=u*m+v*C,m===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=a[s],d=a[s+1],p=a[s+2],f=a[s+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(a/2),d=l(i/2),p=l(n/2),f=l(a/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(s-n)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+n*c-a*l,this._y=n*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-n*o,this._w=s*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+n*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=n,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*s+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(a),i*Math.cos(a),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*n-o*i),h=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*h,this.y=i+l*h+o*c-a*u,this.z=n+l*u+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return as.copy(this).projectOnVector(e),this.sub(as)}reflect(e){return this.sub(as.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},as=new N,Cl=new on,Kt=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,jt):jt.fromBufferAttribute(a,s),jt.applyMatrix4(e.matrixWorld),this.expandByPoint(jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rr.copy(i.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,jt),jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ji),Cr.subVectors(this.max,ji),li.subVectors(e.a,ji),ci.subVectors(e.b,ji),hi.subVectors(e.c,ji),An.subVectors(ci,li),Rn.subVectors(hi,ci),Wn.subVectors(li,hi);let t=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Wn.z,Wn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Wn.z,0,-Wn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Wn.y,Wn.x,0];return!!ss(t,li,ci,hi,Cr)&&(t=[1,0,0,0,1,0,0,0,1],!!ss(t,li,ci,hi,Cr)&&(Pr.crossVectors(An,Rn),t=[Pr.x,Pr.y,Pr.z],ss(t,li,ci,hi,Cr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(jt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},dn=[new N,new N,new N,new N,new N,new N,new N,new N],jt=new N,Rr=new Kt,li=new N,ci=new N,hi=new N,An=new N,Rn=new N,Wn=new N,ji=new N,Cr=new N,Pr=new N,jn=new N;function ss(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){jn.fromArray(r,a);let o=n.x*Math.abs(jn.x)+n.y*Math.abs(jn.y)+n.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),h=i.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Th=new Kt,Xi=new N,os=new N,$t=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Th.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xi.subVectors(e,this.center);let t=Xi.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Xi,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(os.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xi.copy(e.center).add(os)),this.expandByPoint(Xi.copy(e.center).sub(os))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new N,ls=new N,Lr=new N,Cn=new N,cs=new N,Ir=new N,hs=new N,Ni=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){ls.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Cn.copy(this.origin).sub(ls);let a=.5*e.distanceTo(t),s=-this.direction.dot(Lr),o=Cn.dot(this.direction),l=-Cn.dot(Lr),c=Cn.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*l-o,d=s*o-l,f=a*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ls).addScaledVector(Lr,d),p}intersectSphere(e,t){pn.subVectors(e.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,a=e.radius*e.radius;if(n>a)return null;let s=Math.sqrt(a-n),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||a>n?null:((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,i,n,a){cs.subVectors(t,e),Ir.subVectors(i,e),hs.crossVectors(cs,Ir);let s,o=this.direction.dot(hs);if(o>0){if(n)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Cn.subVectors(this.origin,e);let l=s*this.direction.dot(Ir.crossVectors(Cn,Ir));if(l<0)return null;let c=s*this.direction.dot(cs.cross(Cn));if(c<0||l+c>o)return null;let h=-s*Cn.dot(hs);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class r{constructor(e,t,i,n,a,s,o,l,c,h,u,d,p,f,v,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c,h,u,d,p,f,v,m)}set(e,t,i,n,a,s,o,l,c,h,u,d,p,f,v,m){let E=this.elements;return E[0]=e,E[4]=t,E[8]=i,E[12]=n,E[1]=a,E[5]=s,E[9]=o,E[13]=l,E[2]=c,E[6]=h,E[10]=u,E[14]=d,E[3]=p,E[7]=f,E[11]=v,E[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/ui.setFromMatrixColumn(e,0).length(),a=1/ui.setFromMatrixColumn(e,1).length(),s=1/ui.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*h,p=s*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-s*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=v-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ah,e,Rh)}lookAt(e,t,i){let n=this.elements;return It.subVectors(e,t),It.lengthSq()===0&&(It.z=1),It.normalize(),Pn.crossVectors(i,It),Pn.lengthSq()===0&&(Math.abs(i.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Pn.crossVectors(i,It)),Pn.normalize(),zr.crossVectors(It,Pn),n[0]=Pn.x,n[4]=zr.x,n[8]=It.x,n[1]=Pn.y,n[5]=zr.y,n[9]=It.y,n[2]=Pn.z,n[6]=zr.z,n[10]=It.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],E=i[14],x=i[3],g=i[7],C=i[11],b=i[15],w=n[0],A=n[4],O=n[8],H=n[12],X=n[1],M=n[5],R=n[9],G=n[13],V=n[2],ee=n[6],Y=n[10],J=n[14],Z=n[3],F=n[7],q=n[11],S=n[15];return a[0]=s*w+o*X+l*V+c*Z,a[4]=s*A+o*M+l*ee+c*F,a[8]=s*O+o*R+l*Y+c*q,a[12]=s*H+o*G+l*J+c*S,a[1]=h*w+u*X+d*V+p*Z,a[5]=h*A+u*M+d*ee+p*F,a[9]=h*O+u*R+d*Y+p*q,a[13]=h*H+u*G+d*J+p*S,a[2]=f*w+v*X+m*V+E*Z,a[6]=f*A+v*M+m*ee+E*F,a[10]=f*O+v*R+m*Y+E*q,a[14]=f*H+v*G+m*J+E*S,a[3]=x*w+g*X+C*V+b*Z,a[7]=x*A+g*M+C*ee+b*F,a[11]=x*O+g*R+C*Y+b*q,a[15]=x*H+g*G+C*J+b*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+a*l*u-n*c*u-a*o*d+i*c*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+a*s*d-n*s*p+n*c*h-a*l*h)+e[11]*(+t*c*u-t*o*p-a*s*u+i*s*p+a*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*s*u-i*s*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],E=e[15],x=u*m*c-v*d*c+v*l*p-o*m*p-u*l*E+o*d*E,g=f*d*c-h*m*c-f*l*p+s*m*p+h*l*E-s*d*E,C=h*v*c-f*u*c+f*o*p-s*v*p-h*o*E+s*u*E,b=f*u*l-h*v*l-f*o*d+s*v*d+h*o*m-s*u*m,w=t*x+i*g+n*C+a*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=x*A,e[1]=(v*d*a-u*m*a-v*n*p+i*m*p+u*n*E-i*d*E)*A,e[2]=(o*m*a-v*l*a+v*n*c-i*m*c-o*n*E+i*l*E)*A,e[3]=(u*l*a-o*d*a-u*n*c+i*d*c+o*n*p-i*l*p)*A,e[4]=g*A,e[5]=(h*m*a-f*d*a+f*n*p-t*m*p-h*n*E+t*d*E)*A,e[6]=(f*l*a-s*m*a-f*n*c+t*m*c+s*n*E-t*l*E)*A,e[7]=(s*d*a-h*l*a+h*n*c-t*d*c-s*n*p+t*l*p)*A,e[8]=C*A,e[9]=(f*u*a-h*v*a-f*i*p+t*v*p+h*i*E-t*u*E)*A,e[10]=(s*v*a-f*o*a+f*i*c-t*v*c-s*i*E+t*o*E)*A,e[11]=(h*o*a-s*u*a-h*i*c+t*u*c+s*i*p-t*o*p)*A,e[12]=b*A,e[13]=(h*v*n-f*u*n+f*i*d-t*v*d-h*i*m+t*u*m)*A,e[14]=(f*o*n-s*v*n-f*i*l+t*v*l+s*i*m-t*o*m)*A,e[15]=(s*u*n-h*o*n+h*i*l-t*u*l-s*i*d+t*o*d)*A,this}scale(e){let t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,u=o+o,d=a*c,p=a*h,f=a*u,v=s*h,m=s*u,E=o*u,x=l*c,g=l*h,C=l*u,b=i.x,w=i.y,A=i.z;return n[0]=(1-(v+E))*b,n[1]=(p+C)*b,n[2]=(f-g)*b,n[3]=0,n[4]=(p-C)*w,n[5]=(1-(d+E))*w,n[6]=(m+x)*w,n[7]=0,n[8]=(f+g)*A,n[9]=(m-x)*A,n[10]=(1-(d+v))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,a=ui.set(n[0],n[1],n[2]).length(),s=ui.set(n[4],n[5],n[6]).length(),o=ui.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),e.x=n[12],e.y=n[13],e.z=n[14],Xt.copy(this);let l=1/a,c=1/s,h=1/o;return Xt.elements[0]*=l,Xt.elements[1]*=l,Xt.elements[2]*=l,Xt.elements[4]*=c,Xt.elements[5]*=c,Xt.elements[6]*=c,Xt.elements[8]*=h,Xt.elements[9]*=h,Xt.elements[10]*=h,t.setFromRotationMatrix(Xt),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,n,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,f;if(o===zi)p=-(s+a)/(s-a),f=-2*s*a/(s-a);else{if(o!==pa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),f=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(s-a),d=(t+e)*c,p=(i+n)*h,f,v;if(o===zi)f=(s+a)*u,v=-2*u;else{if(o!==pa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=a*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ui=new N,Xt=new Re,Ah=new N(0,0,0),Rh=new N(1,1,1),Pn=new N,zr=new N,It=new N,Pl=new Re,Ll=new on,xa=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xa.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Ch=0,Il=new N,di=new on,mn=new Re,Nr=new N,qi=new N,Ph=new N,Lh=new on,zl=new N(1,0,0),Nl=new N(0,1,0),Ul=new N(0,0,1),Ih={type:"added"},zh={type:"removed"},Mt=class r extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new xa,i=new on,n=new N(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Re},normalMatrix:{value:new ze}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(zl,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Il.copy(e).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zl,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nr.copy(e):Nr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(qi,Nr,this.up):mn.lookAt(Nr,qi,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),di.setFromRotationMatrix(mn),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ih)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zh)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,e,Ph),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,Lh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++){let o=n[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Mt.DEFAULT_UP=new N(0,1,0),Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=new N,fn=new N,us=new N,gn=new N,pi=new N,mi=new N,Dl=new N,ds=new N,ps=new N,ms=new N,Ur=!1,Nn=class r{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),qt.subVectors(e,t),n.cross(qt);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){qt.subVectors(n,t),fn.subVectors(i,t),us.subVectors(e,t);let s=qt.dot(qt),o=qt.dot(fn),l=qt.dot(us),c=fn.dot(fn),h=fn.dot(us),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return a.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,gn)!==null&&gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getUV(e,t,i,n,a,s,o,l){return Ur===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ur=!0),this.getInterpolation(e,t,i,n,a,s,o,l)}static getInterpolation(e,t,i,n,a,s,o,l){return this.getBarycoord(e,t,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gn.x),l.addScaledVector(s,gn.y),l.addScaledVector(o,gn.z),l)}static isFrontFacing(e,t,i,n){return qt.subVectors(i,t),fn.subVectors(e,t),qt.cross(fn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),.5*qt.cross(fn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,a){return Ur===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ur=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}getInterpolation(e,t,i,n,a){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,a=this.c,s,o;pi.subVectors(n,i),mi.subVectors(a,i),ds.subVectors(e,i);let l=pi.dot(ds),c=mi.dot(ds);if(l<=0&&c<=0)return t.copy(i);ps.subVectors(e,n);let h=pi.dot(ps),u=mi.dot(ps);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(pi,s);ms.subVectors(e,a);let p=pi.dot(ms),f=mi.dot(ms);if(f>=0&&p<=f)return t.copy(a);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(mi,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Dl.subVectors(a,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(Dl,o);let E=1/(m+v+d);return s=v*E,o=d*E,t.copy(i).addScaledVector(pi,s).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function fs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=qe.workingColorSpace){if(e=Mh(e,1),t=mt(t,0,1),i=mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=fs(s,a,e+1/3),this.g=fs(s,a,e),this.b=fs(s,a,e-1/3)}return qe.toWorkingColorSpace(this,n),this}setStyle(e,t=tt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let i=Nc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return qe.fromWorkingColorSpace(_t.copy(this),e),65536*Math.round(mt(255*_t.r,0,255))+256*Math.round(mt(255*_t.g,0,255))+Math.round(mt(255*_t.b,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(_t.copy(this),t);let i=_t.r,n=_t.g,a=_t.b,s=Math.max(i,n,a),o=Math.min(i,n,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(n-a)/u+(n<a?6:0);break;case n:l=(a-i)/u+2;break;case a:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(_t.copy(this),t),e.r=_t.r,e.g=_t.g,e.b=_t.b,e}getStyle(e=tt){qe.fromWorkingColorSpace(_t.copy(this),e);let t=_t.r,i=_t.g,n=_t.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Dr);let i=ts(Ln.h,Dr.h,t),n=ts(Ln.s,Dr.s,t),a=ts(Ln.l,Dr.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_t=new Pe;Pe.NAMES=Nc;var Nh=0,Fn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Mn(),this.name="",this.type="Material",this.blending=1,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Is,this.blendDst=zs,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==On&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Is&&(i.blendSrc=this.blendSrc),this.blendDst!==zs&&(i.blendDst=this.blendDst),this.blendEquation!==Zn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(i.stencilFail=this.stencilFail),this.stencilZFail!==si&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ni=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kd=Uh();function Uh(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:s,offsetTable:o}}var lt=new N,Or=new de,bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Os,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ze(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),i=Ze(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),i=Ze(i,this.array),n=Ze(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=Ze(t,this.array),i=Ze(i,this.array),n=Ze(n,this.array),a=Ze(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Os&&(e.usage=this.usage),e}};var ya=class extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ma=class extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Te=class extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Dh=0,Ft=new Re,gs=new Mt,fi=new N,zt=new Kt,Yi=new Kt,pt=new N,Ke=class r extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zc(e)?Ma:ya)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ft.makeRotationFromQuaternion(e),this.applyMatrix4(Ft),this}rotateX(e){return Ft.makeRotationX(e),this.applyMatrix4(Ft),this}rotateY(e){return Ft.makeRotationY(e),this.applyMatrix4(Ft),this}rotateZ(e){return Ft.makeRotationZ(e),this.applyMatrix4(Ft),this}translate(e,t,i){return Ft.makeTranslation(e,t,i),this.applyMatrix4(Ft),this}scale(e,t,i){return Ft.makeScale(e,t,i),this.applyMatrix4(Ft),this}lookAt(e){return gs.lookAt(e),gs.updateMatrix(),this.applyMatrix4(gs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fi).negate(),this.translate(fi.x,fi.y,fi.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new Te(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let a=t[i];zt.setFromBufferAttribute(a),this.morphTargetsRelative?(pt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(pt),pt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(pt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let i=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(pt.addVectors(zt.min,Yi.min),zt.expandByPoint(pt),pt.addVectors(zt.max,Yi.max),zt.expandByPoint(pt)):(zt.expandByPoint(Yi.min),zt.expandByPoint(Yi.max))}zt.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)pt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(pt));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pt.fromBufferAttribute(o,c),l&&(fi.fromBufferAttribute(e,c),pt.add(fi)),n=Math.max(n,i.distanceToSquared(pt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,a=t.normal.array,s=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let X=0;X<o;X++)c[X]=new N,h[X]=new N;let u=new N,d=new N,p=new N,f=new de,v=new de,m=new de,E=new N,x=new N;function g(X,M,R){u.fromArray(n,3*X),d.fromArray(n,3*M),p.fromArray(n,3*R),f.fromArray(s,2*X),v.fromArray(s,2*M),m.fromArray(s,2*R),d.sub(u),p.sub(u),v.sub(f),m.sub(f);let G=1/(v.x*m.y-m.x*v.y);isFinite(G)&&(E.copy(d).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(G),x.copy(p).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(G),c[X].add(E),c[M].add(E),c[R].add(E),h[X].add(x),h[M].add(x),h[R].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:i.length}]);for(let X=0,M=C.length;X<M;++X){let R=C[X],G=R.start;for(let V=G,ee=G+R.count;V<ee;V+=3)g(i[V+0],i[V+1],i[V+2])}let b=new N,w=new N,A=new N,O=new N;function H(X){A.fromArray(a,3*X),O.copy(A);let M=c[X];b.copy(M),b.sub(A.multiplyScalar(A.dot(M))).normalize(),w.crossVectors(O,M);let R=w.dot(h[X])<0?-1:1;l[4*X]=b.x,l[4*X+1]=b.y,l[4*X+2]=b.z,l[4*X+3]=R}for(let X=0,M=C.length;X<M;++X){let R=C[X],G=R.start;for(let V=G,ee=G+R.count;V<ee;V+=3)H(i[V+0]),H(i[V+1]),H(i[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new N,a=new N,s=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,a),u.subVectors(n,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pt.fromBufferAttribute(e,t),pt.normalize(),e.setXYZ(t,pt.x,pt.y,pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let E=0;E<h;E++)d[f++]=c[p++]}return new bt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=new Re,Xn=new Ni,Br=new $t,Bl=new N,gi=new N,vi=new N,xi=new N,vs=new N,Fr=new N,Hr=new de,Gr=new de,kr=new de,Fl=new N,Hl=new N,Gl=new N,Vr=new N,Wr=new N,Me=class extends Mt{constructor(e=new Ke,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){let s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(a&&o){Fr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],u=a[l];h!==0&&(vs.fromBufferAttribute(u,e),s?Fr.addScaledVector(vs,h):Fr.addScaledVector(vs.sub(t),h))}t.add(Fr)}return t}raycast(e,t){let i=this.geometry,n=this.material,a=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(a),Xn.copy(e.ray).recast(e.near),Br.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Br,Bl)===null||Xn.origin.distanceToSquared(Bl)>(e.far-e.near)**2))return;Ol.copy(a).invert(),Xn.copy(e.ray).applyMatrix4(Ol),i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Xn)}}_computeIntersections(e,t,i){let n,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,v=d.length;f<v;f++){let m=d[f],E=s[m.materialIndex];for(let x=Math.max(m.start,p.start),g=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<g;x+=3)n=jr(this,E,e,i,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)n=jr(this,s,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(s))for(let f=0,v=d.length;f<v;f++){let m=d[f],E=s[m.materialIndex];for(let x=Math.max(m.start,p.start),g=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<g;x+=3)n=jr(this,E,e,i,c,h,u,x,x+1,x+2),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)n=jr(this,s,e,i,c,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function jr(r,e,t,i,n,a,s,o,l,c){r.getVertexPosition(o,gi),r.getVertexPosition(l,vi),r.getVertexPosition(c,xi);let h=function(u,d,p,f,v,m,E,x){let g;if(g=d.side===yt?f.intersectTriangle(E,m,v,!0,x):f.intersectTriangle(v,m,E,d.side===On,x),g===null)return null;Wr.copy(x),Wr.applyMatrix4(u.matrixWorld);let C=p.ray.origin.distanceTo(Wr);return C<p.near||C>p.far?null:{distance:C,point:Wr.clone(),object:u}}(r,e,t,i,gi,vi,xi,Vr);if(h){n&&(Hr.fromBufferAttribute(n,o),Gr.fromBufferAttribute(n,l),kr.fromBufferAttribute(n,c),h.uv=Nn.getInterpolation(Vr,gi,vi,xi,Hr,Gr,kr,new de)),a&&(Hr.fromBufferAttribute(a,o),Gr.fromBufferAttribute(a,l),kr.fromBufferAttribute(a,c),h.uv1=Nn.getInterpolation(Vr,gi,vi,xi,Hr,Gr,kr,new de),h.uv2=h.uv1),s&&(Fl.fromBufferAttribute(s,o),Hl.fromBufferAttribute(s,l),Gl.fromBufferAttribute(s,c),h.normal=Nn.getInterpolation(Vr,gi,vi,xi,Fl,Hl,Gl,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Nn.getNormal(gi,vi,xi,u.normal),h.face=u}return h}var En=class r extends Ke{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,E,x,g,C,b,w,A,O,H){let X=C/A,M=b/O,R=C/2,G=b/2,V=w/2,ee=A+1,Y=O+1,J=0,Z=0,F=new N;for(let q=0;q<Y;q++){let S=q*M-G;for(let z=0;z<ee;z++){let _=z*X-R;F[v]=_*x,F[m]=S*g,F[E]=V,c.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[E]=w>0?1:-1,h.push(F.x,F.y,F.z),u.push(z/A),u.push(1-q/O),J+=1}}for(let q=0;q<O;q++)for(let S=0;S<A;S++){let z=d+S+ee*q,_=d+S+ee*(q+1),y=d+(S+1)+ee*(q+1),P=d+(S+1)+ee*q;l.push(z,_,P),l.push(_,y,P),Z+=6}o.addGroup(p,Z,H),p+=Z,d+=J}f("z","y","x",-1,-1,i,t,e,s,a,0),f("z","y","x",1,-1,i,t,-e,s,a,1),f("x","z","y",1,1,e,i,t,n,s,2),f("x","z","y",1,-1,e,i,-t,n,s,3),f("x","y","z",1,-1,e,t,i,n,a,4),f("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ui(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Tt(r){let e={};for(let t=0;t<r.length;t++){let i=Ui(r[t]);for(let n in i)e[n]=i[n]}return e}function Uc(r){return r.getRenderTarget()===null?r.outputColorSpace:qe.workingColorSpace}var Oh={clone:Ui,merge:Tt},wn=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},lr=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rt=class extends lr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Fs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*sa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Fs*Math.atan(Math.tan(.5*sa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*sa*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_i=-90,Vs=class extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Rt(_i,1,e,t);n.layers=this.layers,this.add(n);let a=new Rt(_i,1,e,t);a.layers=this.layers,this.add(a);let s=new Rt(_i,1,e,t);s.layers=this.layers,this.add(s);let o=new Rt(_i,1,e,t);o.layers=this.layers,this.add(o);let l=new Rt(_i,1,e,t);l.layers=this.layers,this.add(l);let c=new Rt(_i,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==pa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,a),e.setRenderTarget(i,1,n),e.render(t,s),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},ba=class extends Ht{constructor(e,t,i,n,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Pi,i,n,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ws=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&(tr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ti?tt:sn),this.texture=new ba(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new En(5,5,5),a=new wn({name:"CubemapFromEquirect",uniforms:Ui(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yt,blending:0});a.uniforms.tEquirect.value=t;let s=new Me(n,a),o=t.minFilter;return t.minFilter===oa&&(t.minFilter=Yt),new Vs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,n){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}},xs=new N,Bh=new N,Fh=new ze,xn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=xs.subVectors(i,t).cross(Bh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xs),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fh.getNormalMatrix(e),n=this.coplanarPoint(xs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qn=new $t,Xr=new N,Di=class{constructor(e=new xn,t=new xn,i=new xn,n=new xn,a=new xn,s=new xn){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],f=n[9],v=n[10],m=n[11],E=n[12],x=n[13],g=n[14],C=n[15];if(i[0].setComponents(l-a,d-c,m-p,C-E).normalize(),i[1].setComponents(l+a,d+c,m+p,C+E).normalize(),i[2].setComponents(l+s,d+h,m+f,C+x).normalize(),i[3].setComponents(l-s,d-h,m-f,C-x).normalize(),i[4].setComponents(l-o,d-u,m-v,C-g).normalize(),t===zi)i[5].setComponents(l+o,d+u,m+v,C+g).normalize();else{if(t!==pa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(e){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Xr.x=n.normal.x>0?e.max.x:e.min.x,Xr.y=n.normal.y>0?e.max.y:e.min.y,Xr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dc(){let r=null,e=!1,t=null,i=null;function n(a,s){t(a,s),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Hh(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);a&&(r.deleteBuffer(a.buffer),i.delete(n))},update:function(n,a){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);if(s===void 0)i.set(n,function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}(n,a));else if(s.version<n.version){if(s.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let p=0,f=d.length;p<f;p++){let v=d[p];t?r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count):r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h.subarray(v.start,v.start+v.count))}l.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(s.buffer,n,a),s.version=n.version}}}}var Oi=class r extends Ke{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let E=0;E<h;E++){let x=E*d-s;for(let g=0;g<c;g++){let C=g*u-a;f.push(C,-x,0),v.push(0,0,1),m.push(g/o),m.push(1-E/l)}}for(let E=0;E<l;E++)for(let x=0;x<o;x++){let g=x+c*E,C=x+c*(E+1),b=x+1+c*(E+1),w=x+1+c*E;p.push(g,C,w),p.push(C,b,w)}this.setIndex(p),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Le={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},fe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},rn={basic:{uniforms:Tt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:Tt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:Tt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:Tt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:Tt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:Tt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:Tt([fe.points,fe.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:Tt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:Tt([fe.common,fe.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:Tt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:Tt([fe.sprite,fe.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:Tt([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:Tt([fe.lights,fe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};rn.physical={uniforms:Tt([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var qr={r:0,b:0,g:0};function Gh(r,e,t,i,n,a,s){let o=new Pe(0),l,c,h=a===!0?0:1,u=null,d=0,p=null;function f(v,m){v.getRGB(qr,Uc(r)),i.buffers.color.setClear(qr.r,qr.g,qr.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),h=m,f(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(v){h=v,f(o,h)},render:function(v,m){let E=!1,x=m.isScene===!0?m.background:null;x&&x.isTexture&&(x=(m.backgroundBlurriness>0?t:e).get(x)),x===null?f(o,h):x&&x.isColor&&(f(x,1),E=!0);let g=r.xr.getEnvironmentBlendMode();g==="additive"?i.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ha)?(c===void 0&&(c=new Me(new En(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Ui(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=qe.getTransfer(x.colorSpace)!==Je,u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Me(new Oi(2,2),new wn({name:"BackgroundMaterial",uniforms:Ui(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=qe.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}}}function kh(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,o={},l=p(null),c=l,h=!1;function u(b){return i.isWebGL2?r.bindVertexArray(b):a.bindVertexArrayOES(b)}function d(b){return i.isWebGL2?r.deleteVertexArray(b):a.deleteVertexArrayOES(b)}function p(b){let w=[],A=[],O=[];for(let H=0;H<n;H++)w[H]=0,A[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:A,attributeDivisors:O,object:b,attributes:{},index:null}}function f(){let b=c.newAttributes;for(let w=0,A=b.length;w<A;w++)b[w]=0}function v(b){m(b,0)}function m(b,w){let A=c.newAttributes,O=c.enabledAttributes,H=c.attributeDivisors;A[b]=1,O[b]===0&&(r.enableVertexAttribArray(b),O[b]=1),H[b]!==w&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](b,w),H[b]=w)}function E(){let b=c.newAttributes,w=c.enabledAttributes;for(let A=0,O=w.length;A<O;A++)w[A]!==b[A]&&(r.disableVertexAttribArray(A),w[A]=0)}function x(b,w,A,O,H,X,M){M===!0?r.vertexAttribIPointer(b,w,A,H,X):r.vertexAttribPointer(b,w,A,O,H,X)}function g(){C(),h=!0,c!==l&&(c=l,u(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(b,w,A,O,H){let X=!1;if(s){let M=function(R,G,V){let ee=V.wireframe===!0,Y=o[R.id];Y===void 0&&(Y={},o[R.id]=Y);let J=Y[G.id];J===void 0&&(J={},Y[G.id]=J);let Z=J[ee];return Z===void 0&&(Z=p(i.isWebGL2?r.createVertexArray():a.createVertexArrayOES()),J[ee]=Z),Z}(O,A,w);c!==M&&(c=M,u(c.object)),X=function(R,G,V,ee){let Y=c.attributes,J=G.attributes,Z=0,F=V.getAttributes();for(let q in F)if(F[q].location>=0){let S=Y[q],z=J[q];if(z===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),S===void 0||S.attribute!==z||z&&S.data!==z.data)return!0;Z++}return c.attributesNum!==Z||c.index!==ee}(b,O,A,H),X&&function(R,G,V,ee){let Y={},J=G.attributes,Z=0,F=V.getAttributes();for(let q in F)if(F[q].location>=0){let S=J[q];S===void 0&&(q==="instanceMatrix"&&R.instanceMatrix&&(S=R.instanceMatrix),q==="instanceColor"&&R.instanceColor&&(S=R.instanceColor));let z={};z.attribute=S,S&&S.data&&(z.data=S.data),Y[q]=z,Z++}c.attributes=Y,c.attributesNum=Z,c.index=ee}(b,O,A,H)}else{let M=w.wireframe===!0;c.geometry===O.id&&c.program===A.id&&c.wireframe===M||(c.geometry=O.id,c.program=A.id,c.wireframe=M,X=!0)}H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,function(M,R,G,V){if(i.isWebGL2===!1&&(M.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;f();let ee=V.attributes,Y=G.getAttributes(),J=R.defaultAttributeValues;for(let Z in Y){let F=Y[Z];if(F.location>=0){let q=ee[Z];if(q===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let S=q.normalized,z=q.itemSize,_=t.get(q);if(_===void 0)continue;let y=_.buffer,P=_.type,k=_.bytesPerElement,L=i.isWebGL2===!0&&(P===r.INT||P===r.UNSIGNED_INT||q.gpuType===wc);if(q.isInterleavedBufferAttribute){let W=q.data,D=W.stride,B=q.offset;if(W.isInstancedInterleavedBuffer){for(let j=0;j<F.locationSize;j++)m(F.location+j,W.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<F.locationSize;j++)v(F.location+j);r.bindBuffer(r.ARRAY_BUFFER,y);for(let j=0;j<F.locationSize;j++)x(F.location+j,z/F.locationSize,P,S,D*k,(B+z/F.locationSize*j)*k,L)}else{if(q.isInstancedBufferAttribute){for(let W=0;W<F.locationSize;W++)m(F.location+W,q.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let W=0;W<F.locationSize;W++)v(F.location+W);r.bindBuffer(r.ARRAY_BUFFER,y);for(let W=0;W<F.locationSize;W++)x(F.location+W,z/F.locationSize,P,S,z*k,z/F.locationSize*W*k,L)}}else if(J!==void 0){let S=J[Z];if(S!==void 0)switch(S.length){case 2:r.vertexAttrib2fv(F.location,S);break;case 3:r.vertexAttrib3fv(F.location,S);break;case 4:r.vertexAttrib4fv(F.location,S);break;default:r.vertexAttrib1fv(F.location,S)}}}}E()}(b,w,A,O),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))},reset:g,resetDefaultState:C,dispose:function(){g();for(let b in o){let w=o[b];for(let A in w){let O=w[A];for(let H in O)d(O[H].object),delete O[H];delete w[A]}delete o[b]}},releaseStatesOfGeometry:function(b){if(o[b.id]===void 0)return;let w=o[b.id];for(let A in w){let O=w[A];for(let H in O)d(O[H].object),delete O[H];delete w[A]}delete o[b.id]},releaseStatesOfProgram:function(b){for(let w in o){let A=o[w];if(A[b.id]===void 0)continue;let O=A[b.id];for(let H in O)d(O[H].object),delete O[H];delete A[b.id]}},initAttributes:f,enableAttribute:v,disableUnusedAttributes:E}}function Vh(r,e,t,i){let n=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){r.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,a,1)}}}function Wh(r,e,t){let i;function n(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&r.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=n(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),m=r.getParameter(r.MAX_VARYING_VECTORS),E=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,g=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:x,floatFragmentTextures:g,floatVertexTextures:x&&g,maxSamples:a?r.getParameter(r.MAX_SAMPLES):0}}function jh(r){let e=this,t=null,i=0,n=!1,a=!1,s=new xn,o=new ze,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,E=u.matrixWorldInverse;o.getNormalMatrix(E),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,g=d;x!==f;++x,g+=4)s.copy(h[x]).applyMatrix4(E,o),s.normal.toArray(v,g),v[g+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=r.get(h);if(!n||p===null||p.length===0||a&&!v)a?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}();else{let E=a?0:i,x=4*E,g=m.clippingState||null;l.value=g,g=c(p,u,x,d);for(let C=0;C!==x;++C)g[C]=t[C];m.clippingState=g,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=E}}}function Xh(r){let e=new WeakMap;function t(n,a){return a===Ns?n.mapping=Pi:a===Us&&(n.mapping=Li),n}function i(n){let a=n.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(n){if(n&&n.isTexture){let a=n.mapping;if(a===Ns||a===Us){if(e.has(n))return t(e.get(n).texture,n.mapping);{let s=n.image;if(s&&s.height>0){let o=new Ws(s.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Sa=class extends lr{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,a=i-e,s=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kl=[.125,.215,.35,.446,.526,.582],Zi=20,_s=new Sa,Vl=new Pe,ys=null,Ms=0,bs=0,Yn=(1+Math.sqrt(5))/2,yi=1/Yn,Wl=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,Yn,yi),new N(0,Yn,-yi),new N(yi,0,Yn),new N(-yi,0,Yn),new N(Yn,yi,0),new N(-Yn,yi,0)],Ea=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){ys=this._renderer.getRenderTarget(),Ms=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,n,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ys,Ms,bs),e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===Li?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ys=this._renderer.getRenderTarget(),Ms=this._renderer.getActiveCubeFace(),bs=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:or,format:an,colorSpace:bn,depthBuffer:!1},n=jl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(s){let o=[],l=[],c=[],h=s,u=s-4+1+kl.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>s-4?f=kl[d-s+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,E=1+v,x=[m,m,E,m,E,E,m,m,E,E,m,E],g=6,C=6,b=3,w=2,A=1,O=new Float32Array(b*C*g),H=new Float32Array(w*C*g),X=new Float32Array(A*C*g);for(let R=0;R<g;R++){let G=R%3*2/3-1,V=R>2?0:-1,ee=[G,V,0,G+2/3,V,0,G+2/3,V+1,0,G,V,0,G+2/3,V+1,0,G,V+1,0];O.set(ee,b*C*R),H.set(x,w*C*R);let Y=[R,R,R,R,R,R];X.set(Y,A*C*R)}let M=new Ke;M.setAttribute("position",new bt(O,b)),M.setAttribute("uv",new bt(H,w)),M.setAttribute("faceIndex",new bt(X,A)),o.push(M),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(a)),this._blurMaterial=function(s,o,l){let c=new Float32Array(Zi),h=new N(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(a,e,t)}return n}_compileMaterial(e){let t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,_s)}_sceneToCubeUV(e,t,i,n){let a=new Rt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Vl),l.toneMapping=Un,l.autoClear=!1;let u=new ni({name:"PMREM.Background",side:yt,depthWrite:!1,depthTest:!1}),d=new Me(new En,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Vl),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,s[v],0),a.lookAt(o[v],0,0)):m===1?(a.up.set(0,0,s[v]),a.lookAt(0,o[v],0)):(a.up.set(0,s[v],0),a.lookAt(0,0,o[v]));let E=this._cubeSize;Yr(n,m*E,v>2?E:0,E,E),l.setRenderTarget(n),p&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Pi||e.mapping===Li;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());let a=n?this._cubemapMaterial:this._equirectMaterial,s=new Me(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Yr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,_s)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Wl[(n-1)%Wl.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,n,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,n,"latitudinal",a),this._halfBlur(s,e,i,i,n,"longitudinal",a)}_halfBlur(e,t,i,n,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Me(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/39,f=a/p,v=isFinite(a)?1+Math.floor(3*f):Zi;v>Zi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],E=0;for(let C=0;C<Zi;++C){let b=C/f,w=Math.exp(-b*b/2);m.push(w),C===0?E+=w:C<v&&(E+=2*w)}for(let C=0;C<m.length;C++)m[C]=m[C]/E;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let g=this._sizeLods[n];Yr(t,3*g*(n>x-4?n-x+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,_s)}};function jl(r,e,t){let i=new Sn(r,e,t);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Xl(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ql(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function qh(r){let e=new WeakMap,t=null;function i(n){let a=n.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(n){if(n&&n.isTexture){let a=n.mapping,s=a===Ns||a===Us,o=a===Pi||a===Li;if(s||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Ea(r)),l=s?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(s&&l&&l.height>0||o&&l&&function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u}(l)){t===null&&(t=new Ea(r));let c=s?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Yh(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Zh(r,e,t,i){let n={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",s),delete n[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,E=v.length;m<E;m+=3){let x=v[m+0],g=v[m+1],C=v[m+2];c.push(x,g,g,C,C,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,E=v.length/3-1;m<E;m+=3){let x=m+0,g=m+1,C=m+2;c.push(x,g,g,C,C,x)}}}let p=new(zc(c)?Ma:ya)(c,1);p.version=d;let f=a.get(l);f&&e.remove(f),a.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",s),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Jh(r,e,t,i){let n=i.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(n)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,a,1)}}}function Kh(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function $h(r,e){return r[0]-e[0]}function Qh(r,e){return Math.abs(e[1])-Math.abs(r[1])}function eu(r,e,t){let i={},n=new Float32Array(8),a=new WeakMap,s=new ct,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,f=a.get(c);if(f===void 0||f.count!==p){let G=function(){M.dispose(),a.delete(c),c.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let E=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,C=c.morphAttributes.position||[],b=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],A=0;E===!0&&(A=1),x===!0&&(A=2),g===!0&&(A=3);let O=c.attributes.position.count*A,H=1;O>e.maxTextureSize&&(H=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);let X=new Float32Array(O*H*4*p),M=new va(X,O,H,p);M.type=zn,M.needsUpdate=!0;let R=4*A;for(let V=0;V<p;V++){let ee=C[V],Y=b[V],J=w[V],Z=O*H*4*V;for(let F=0;F<ee.count;F++){let q=F*R;E===!0&&(s.fromBufferAttribute(ee,F),X[Z+q+0]=s.x,X[Z+q+1]=s.y,X[Z+q+2]=s.z,X[Z+q+3]=0),x===!0&&(s.fromBufferAttribute(Y,F),X[Z+q+4]=s.x,X[Z+q+5]=s.y,X[Z+q+6]=s.z,X[Z+q+7]=0),g===!0&&(s.fromBufferAttribute(J,F),X[Z+q+8]=s.x,X[Z+q+9]=s.y,X[Z+q+10]=s.z,X[Z+q+11]=J.itemSize===4?s.w:1)}}f={count:p,texture:M,size:new de(O,H)},a.set(c,f),c.addEventListener("dispose",G)}let v=0;for(let E=0;E<u.length;E++)v+=u[E];let m=c.morphTargetsRelative?1:1-v;h.getUniforms().setValue(r,"morphTargetBaseInfluence",m),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}else{let d=u===void 0?0:u.length,p=i[c.id];if(p===void 0||p.length!==d){p=[];for(let x=0;x<d;x++)p[x]=[x,0];i[c.id]=p}for(let x=0;x<d;x++){let g=p[x];g[0]=x,g[1]=u[x]}p.sort(Qh);for(let x=0;x<8;x++)x<d&&p[x][1]?(o[x][0]=p[x][0],o[x][1]=p[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort($h);let f=c.morphAttributes.position,v=c.morphAttributes.normal,m=0;for(let x=0;x<8;x++){let g=o[x],C=g[0],b=g[1];C!==Number.MAX_SAFE_INTEGER&&b?(f&&c.getAttribute("morphTarget"+x)!==f[C]&&c.setAttribute("morphTarget"+x,f[C]),v&&c.getAttribute("morphNormal"+x)!==v[C]&&c.setAttribute("morphNormal"+x,v[C]),n[x]=b,m+=b):(f&&c.hasAttribute("morphTarget"+x)===!0&&c.deleteAttribute("morphTarget"+x),v&&c.hasAttribute("morphNormal"+x)===!0&&c.deleteAttribute("morphNormal"+x),n[x]=0)}let E=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(r,"morphTargetBaseInfluence",E),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function tu(r,e,t,i){let n=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),n.get(s)!==o&&(t.update(s.instanceMatrix,r.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,r.ARRAY_BUFFER),n.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var wa=class extends Ht{constructor(e,t,i,n,a,s,o,l,c,h){if((h=h!==void 0?h:ei)!==ei&&h!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ei&&(i=In),i===void 0&&h===Ii&&(i=Qn),super(null,n,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:At,this.minFilter=l!==void 0?l:At,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oc=new Ht,Bc=new wa(1,1);Bc.compareFunction=515;var Fc=new va,Hc=new ks,Gc=new ba,Yl=[],Zl=[],Jl=new Float32Array(16),Kl=new Float32Array(9),$l=new Float32Array(4);function Gi(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,a=Yl[n];if(a===void 0&&(a=new Float32Array(n),Yl[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function ut(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function dt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ka(r,e){let t=Zl[e];t===void 0&&(t=new Int32Array(e),Zl[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function nu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function iu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2fv(this.addr,e),dt(t,e)}}function ru(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ut(t,e))return;r.uniform3fv(this.addr,e),dt(t,e)}}function au(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4fv(this.addr,e),dt(t,e)}}function su(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,i))return;$l.set(i),r.uniformMatrix2fv(this.addr,!1,$l),dt(t,i)}}function ou(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,i))return;Kl.set(i),r.uniformMatrix3fv(this.addr,!1,Kl),dt(t,i)}}function lu(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ut(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dt(t,e)}else{if(ut(t,i))return;Jl.set(i),r.uniformMatrix4fv(this.addr,!1,Jl),dt(t,i)}}function cu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function hu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2iv(this.addr,e),dt(t,e)}}function uu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3iv(this.addr,e),dt(t,e)}}function du(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4iv(this.addr,e),dt(t,e)}}function pu(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function mu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ut(t,e))return;r.uniform2uiv(this.addr,e),dt(t,e)}}function fu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ut(t,e))return;r.uniform3uiv(this.addr,e),dt(t,e)}}function gu(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ut(t,e))return;r.uniform4uiv(this.addr,e),dt(t,e)}}function vu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a=this.type===r.SAMPLER_2D_SHADOW?Bc:Oc;t.setTexture2D(e||a,n)}function xu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Hc,n)}function _u(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Gc,n)}function yu(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Fc,n)}function Mu(r,e){r.uniform1fv(this.addr,e)}function bu(r,e){let t=Gi(e,this.size,2);r.uniform2fv(this.addr,t)}function Su(r,e){let t=Gi(e,this.size,3);r.uniform3fv(this.addr,t)}function Eu(r,e){let t=Gi(e,this.size,4);r.uniform4fv(this.addr,t)}function wu(r,e){let t=Gi(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Tu(r,e){let t=Gi(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Au(r,e){let t=Gi(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ru(r,e){r.uniform1iv(this.addr,e)}function Cu(r,e){r.uniform2iv(this.addr,e)}function Pu(r,e){r.uniform3iv(this.addr,e)}function Lu(r,e){r.uniform4iv(this.addr,e)}function Iu(r,e){r.uniform1uiv(this.addr,e)}function zu(r,e){r.uniform2uiv(this.addr,e)}function Nu(r,e){r.uniform3uiv(this.addr,e)}function Uu(r,e){r.uniform4uiv(this.addr,e)}function Du(r,e,t){let i=this.cache,n=e.length,a=ka(t,n);ut(i,a)||(r.uniform1iv(this.addr,a),dt(i,a));for(let s=0;s!==n;++s)t.setTexture2D(e[s]||Oc,a[s])}function Ou(r,e,t){let i=this.cache,n=e.length,a=ka(t,n);ut(i,a)||(r.uniform1iv(this.addr,a),dt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Hc,a[s])}function Bu(r,e,t){let i=this.cache,n=e.length,a=ka(t,n);ut(i,a)||(r.uniform1iv(this.addr,a),dt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Gc,a[s])}function Fu(r,e,t){let i=this.cache,n=e.length,a=ka(t,n);ut(i,a)||(r.uniform1iv(this.addr,a),dt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Fc,a[s])}var js=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=function(n){switch(n){case 5126:return nu;case 35664:return iu;case 35665:return ru;case 35666:return au;case 35674:return su;case 35675:return ou;case 35676:return lu;case 5124:case 35670:return cu;case 35667:case 35671:return hu;case 35668:case 35672:return uu;case 35669:case 35673:return du;case 5125:return pu;case 36294:return mu;case 36295:return fu;case 36296:return gu;case 35678:case 36198:case 36298:case 36306:case 35682:return vu;case 35679:case 36299:case 36307:return xu;case 35680:case 36300:case 36308:case 36293:return _u;case 36289:case 36303:case 36311:case 36292:return yu}}(t.type)}},Xs=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(n){switch(n){case 5126:return Mu;case 35664:return bu;case 35665:return Su;case 35666:return Eu;case 35674:return wu;case 35675:return Tu;case 35676:return Au;case 5124:case 35670:return Ru;case 35667:case 35671:return Cu;case 35668:case 35672:return Pu;case 35669:case 35673:return Lu;case 5125:return Iu;case 36294:return zu;case 36295:return Nu;case 36296:return Uu;case 35678:case 36198:case 36298:case 36306:case 35682:return Du;case 35679:case 36299:case 36307:return Ou;case 35680:case 36300:case 36308:case 36293:return Bu;case 36289:case 36303:case 36311:case 36292:return Fu}}(t.type)}},qs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let a=0,s=n.length;a!==s;++a){let o=n[a];o.setValue(e,t[o.id],i)}}},Ss=/(\w+)(\])?(\[|\.)?/g;function Ql(r,e){r.seq.push(e),r.map[e.id]=e}function Hu(r,e,t){let i=r.name,n=i.length;for(Ss.lastIndex=0;;){let a=Ss.exec(i),s=Ss.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===n){Ql(t,c===void 0?new js(o,r,e):new Xs(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new qs(o),Ql(t,h)),t=h}}}var Ci=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let a=e.getActiveUniform(t,n);Hu(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,n){let a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,a=e.length;n!==a;++n){let s=e[n];s.id in t&&i.push(s)}return i}};function ec(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Gu=37297,ku=0;function tc(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(e),s)}return n}function Vu(r,e){let t=function(i){let n=qe.getPrimaries(qe.workingColorSpace),a=qe.getPrimaries(i),s;switch(n===a?s="":n===da&&a===ua?s="LinearDisplayP3ToLinearSRGB":n===ua&&a===da&&(s="LinearSRGBToLinearDisplayP3"),i){case bn:case Ga:return[s,"LinearTransferOETF"];case tt:case No:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}}(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Wu(r,e){let t;switch(e){case fh:t="Linear";break;case gh:t="Reinhard";break;case vh:t="OptimizedCineon";break;case Io:t="ACESFilmic";break;case _h:t="AgX";break;case xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mi(r){return r!==""}function nc(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ic(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ju=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ys(r){return r.replace(ju,qu)}var Xu=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function qu(r,e){let t=Le[e];if(t===void 0){let i=Xu.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Ys(t)}var Yu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rc(r){return r.replace(Yu,Zu)}function Zu(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function ac(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ju(r,e,t,i){let n=r.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=function(R){let G="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Mc?G="SHADOWMAP_TYPE_PCF":R.shadowMapType===Lo?G="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===vn&&(G="SHADOWMAP_TYPE_VSM"),G}(t),c=function(R){let G="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case Pi:case Li:G="ENVMAP_TYPE_CUBE";break;case Ha:G="ENVMAP_TYPE_CUBE_UV"}return G}(t),h=function(R){let G="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===Li&&(G="ENVMAP_MODE_REFRACTION"),G}(t),u=function(R){let G="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Sc:G="ENVMAP_BLENDING_MULTIPLY";break;case ph:G="ENVMAP_BLENDING_MIX";break;case mh:G="ENVMAP_BLENDING_ADD"}return G}(t),d=function(R){let G=R.envMapCubeUVHeight;if(G===null)return null;let V=Math.log2(G)-2,ee=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:ee,maxMip:V}}(t),p=t.isWebGL2?"":function(R){return[R.extensionDerivatives||R.envMapCubeUVHeight||R.bumpMap||R.normalMapTangentSpace||R.clearcoatNormalMap||R.flatShading||R.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(R.extensionFragDepth||R.logarithmicDepthBuffer)&&R.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",R.extensionDrawBuffers&&R.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(R.extensionShaderTextureLOD||R.envMap||R.transmission)&&R.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Mi).join(`
`)}(t),f=function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Mi).join(`
`)}(t),v=function(R){let G=[];for(let V in R){let ee=R[V];ee!==!1&&G.push("#define "+V+" "+ee)}return G.join(`
`)}(a),m=n.createProgram(),E,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Mi).join(`
`),E.length>0&&(E+=`
`),x=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Mi).join(`
`),x.length>0&&(x+=`
`)):(E=[ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mi).join(`
`),x=[p,ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Le.tonemapping_pars_fragment:"",t.toneMapping!==Un?Wu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,Vu("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mi).join(`
`)),s=Ys(s),s=nc(s,t),s=ic(s,t),o=Ys(o),o=nc(o,t),o=ic(o,t),s=rc(s),o=rc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,E=[f,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,x=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let C=g+E+s,b=g+x+o,w=ec(n,n.VERTEX_SHADER,C),A=ec(n,n.FRAGMENT_SHADER,b);function O(R){if(r.debug.checkShaderErrors){let G=n.getProgramInfoLog(m).trim(),V=n.getShaderInfoLog(w).trim(),ee=n.getShaderInfoLog(A).trim(),Y=!0,J=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,m,w,A);else{let Z=tc(n,w,"vertex"),F=tc(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+Z+`
`+F)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):V!==""&&ee!==""||(J=!1);J&&(R.diagnostics={runnable:Y,programLog:G,vertexShader:{log:V,prefix:E},fragmentShader:{log:ee,prefix:x}})}n.deleteShader(w),n.deleteShader(A),H=new Ci(n,m),X=function(G,V){let ee={},Y=G.getProgramParameter(V,G.ACTIVE_ATTRIBUTES);for(let J=0;J<Y;J++){let Z=G.getActiveAttrib(V,J),F=Z.name,q=1;Z.type===G.FLOAT_MAT2&&(q=2),Z.type===G.FLOAT_MAT3&&(q=3),Z.type===G.FLOAT_MAT4&&(q=4),ee[F]={type:Z.type,location:G.getAttribLocation(V,F),locationSize:q}}return ee}(n,m)}let H,X;n.attachShader(m,w),n.attachShader(m,A),t.index0AttributeName!==void 0?n.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m),this.getUniforms=function(){return H===void 0&&O(this),H},this.getAttributes=function(){return X===void 0&&O(this),X};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(m,Gu)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ku++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=A,this}var Ku=0,Zs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Js(e),t.set(e,i)),i}},Js=class{constructor(e){this.id=Ku++,this.code=e,this.usedTimes=0}};function $u(r,e,t,i,n,a,s){let o=new _a,l=new Zs,c=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,E,x,g,C){let b=g.fog,w=C.geometry,A=m.isMeshStandardMaterial?g.environment:null,O=(m.isMeshStandardMaterial?t:e).get(m.envMap||A),H=O&&O.mapping===Ha?O.image.height:null,X=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let M=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,R=M!==void 0?M.length:0,G,V,ee,Y,J=0;if(w.morphAttributes.position!==void 0&&(J=1),w.morphAttributes.normal!==void 0&&(J=2),w.morphAttributes.color!==void 0&&(J=3),X){let ye=rn[X];G=ye.vertexShader,V=ye.fragmentShader}else G=m.vertexShader,V=m.fragmentShader,l.update(m),ee=l.getVertexShaderID(m),Y=l.getFragmentShaderID(m);let Z=r.getRenderTarget(),F=C.isInstancedMesh===!0,q=C.isBatchedMesh===!0,S=!!m.map,z=!!m.matcap,_=!!O,y=!!m.aoMap,P=!!m.lightMap,k=!!m.bumpMap,L=!!m.normalMap,W=!!m.displacementMap,D=!!m.emissiveMap,B=!!m.metalnessMap,j=!!m.roughnessMap,Q=m.anisotropy>0,te=m.clearcoat>0,T=m.iridescence>0,ne=m.sheen>0,K=m.transmission>0,$=Q&&!!m.anisotropyMap,re=te&&!!m.clearcoatMap,se=te&&!!m.clearcoatNormalMap,le=te&&!!m.clearcoatRoughnessMap,ue=T&&!!m.iridescenceMap,me=T&&!!m.iridescenceThicknessMap,he=ne&&!!m.sheenColorMap,ge=ne&&!!m.sheenRoughnessMap,be=!!m.specularMap,Fe=!!m.specularColorMap,xe=!!m.specularIntensityMap,Ce=K&&!!m.transmissionMap,Se=K&&!!m.thicknessMap,Dt=!!m.gradientMap,Ct=!!m.alphaMap,$e=m.alphaTest>0,je=!!m.alphaHash,Ue=!!m.extensions,Qe=!!w.attributes.uv1,I=!!w.attributes.uv2,pe=!!w.attributes.uv3,_e=Un;return m.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(_e=r.toneMapping)),{isWebGL2:h,shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:V,defines:m.defines,customVertexShaderID:ee,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:q,instancing:F,instancingColor:F&&C.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:bn,map:S,matcap:z,envMap:_,envMapMode:_&&O.mapping,envMapCubeUVHeight:H,aoMap:y,lightMap:P,bumpMap:k,normalMap:L,displacementMap:d&&W,emissiveMap:D,normalMapObjectSpace:L&&m.normalMapType===1,normalMapTangentSpace:L&&m.normalMapType===0,metalnessMap:B,roughnessMap:j,anisotropy:Q,anisotropyMap:$,clearcoat:te,clearcoatMap:re,clearcoatNormalMap:se,clearcoatRoughnessMap:le,iridescence:T,iridescenceMap:ue,iridescenceThicknessMap:me,sheen:ne,sheenColorMap:he,sheenRoughnessMap:ge,specularMap:be,specularColorMap:Fe,specularIntensityMap:xe,transmission:K,transmissionMap:Ce,thicknessMap:Se,gradientMap:Dt,opaque:m.transparent===!1&&m.blending===1,alphaMap:Ct,alphaTest:$e,alphaHash:je,combine:m.combine,mapUv:S&&v(m.map.channel),aoMapUv:y&&v(m.aoMap.channel),lightMapUv:P&&v(m.lightMap.channel),bumpMapUv:k&&v(m.bumpMap.channel),normalMapUv:L&&v(m.normalMap.channel),displacementMapUv:W&&v(m.displacementMap.channel),emissiveMapUv:D&&v(m.emissiveMap.channel),metalnessMapUv:B&&v(m.metalnessMap.channel),roughnessMapUv:j&&v(m.roughnessMap.channel),anisotropyMapUv:$&&v(m.anisotropyMap.channel),clearcoatMapUv:re&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ge&&v(m.sheenRoughnessMap.channel),specularMapUv:be&&v(m.specularMap.channel),specularColorMapUv:Fe&&v(m.specularColorMap.channel),specularIntensityMapUv:xe&&v(m.specularIntensityMap.channel),transmissionMapUv:Ce&&v(m.transmissionMap.channel),thicknessMapUv:Se&&v(m.thicknessMap.channel),alphaMapUv:Ct&&v(m.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(L||Q),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,vertexUv1s:Qe,vertexUv2s:I,vertexUv3s:pe,pointsUvs:C.isPoints===!0&&!!w.attributes.uv&&(S||Ct),fog:!!b,useFog:m.fog===!0,fogExp2:b&&b.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:C.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:J,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,useLegacyLights:r._useLegacyLights,decodeVideoTexture:S&&m.map.isVideoTexture===!0&&qe.getTransfer(m.map.colorSpace)===Je,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===yt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:Ue&&m.extensions.derivatives===!0,extensionFragDepth:Ue&&m.extensions.fragDepth===!0,extensionDrawBuffers:Ue&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ue&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ue&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)E.push(x),E.push(m.defines[x]);return m.isRawShaderMaterial===!1&&(function(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)}(E,m),function(x,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),x.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),x.push(o.mask)}(E,m),E.push(r.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()},getUniforms:function(m){let E=f[m.type],x;if(E){let g=rn[E];x=Oh.clone(g.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,E){let x;for(let g=0,C=c.length;g<C;g++){let b=c[g];if(b.cacheKey===E){x=b,++x.usedTimes;break}}return x===void 0&&(x=new Ju(r,E,m,a),c.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Qu(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function ed(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function sc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function oc(){let r=[],e=0,t=[],i=[],n=[];function a(s,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:u},r[e]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(s,o,l,c,h,u){let d=a(s,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let s=e,o=r.length;s<o;s++){let l=r[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||ed),i.length>1&&i.sort(o||sc),n.length>1&&n.sort(o||sc)}}}function td(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new oc,r.set(e,[n])):t>=i.length?(n=new oc,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function nd(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Pe};break;case"SpotLight":t={position:new N,direction:new N,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new N,halfWidth:new N,halfHeight:new N}}return r[e.id]=t,t}}}var id=0;function rd(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ad(r,e){let t=new nd,i=function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let a=new N,s=new Re,o=new Re;return{setup:function(l,c){let h=0,u=0,d=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let p=0,f=0,v=0,m=0,E=0,x=0,g=0,C=0,b=0,w=0,A=0;l.sort(rd);let O=c===!0?Math.PI:1;for(let X=0,M=l.length;X<M;X++){let R=l[X],G=R.color,V=R.intensity,ee=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*V*O,u+=G.g*V*O,d+=G.b*V*O;else if(R.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(R.sh.coefficients[J],V);A++}else if(R.isDirectionalLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity*O),R.castShadow){let Z=R.shadow,F=i.get(R);F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,x++}n.directional[p]=J,p++}else if(R.isSpotLight){let J=t.get(R);J.position.setFromMatrixPosition(R.matrixWorld),J.color.copy(G).multiplyScalar(V*O),J.distance=ee,J.coneCos=Math.cos(R.angle),J.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),J.decay=R.decay,n.spot[v]=J;let Z=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,Z.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=Z.matrix,R.castShadow){let F=i.get(R);F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=Y,C++}v++}else if(R.isRectAreaLight){let J=t.get(R);J.color.copy(G).multiplyScalar(V),J.halfWidth.set(.5*R.width,0,0),J.halfHeight.set(0,.5*R.height,0),n.rectArea[m]=J,m++}else if(R.isPointLight){let J=t.get(R);if(J.color.copy(R.color).multiplyScalar(R.intensity*O),J.distance=R.distance,J.decay=R.decay,R.castShadow){let Z=R.shadow,F=i.get(R);F.shadowBias=Z.bias,F.shadowNormalBias=Z.normalBias,F.shadowRadius=Z.radius,F.shadowMapSize=Z.mapSize,F.shadowCameraNear=Z.camera.near,F.shadowCameraFar=Z.camera.far,n.pointShadow[f]=F,n.pointShadowMap[f]=Y,n.pointShadowMatrix[f]=R.shadow.matrix,g++}n.point[f]=J,f++}else if(R.isHemisphereLight){let J=t.get(R);J.skyColor.copy(R.color).multiplyScalar(V*O),J.groundColor.copy(R.groundColor).multiplyScalar(V*O),n.hemi[E]=J,E++}}m>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let H=n.hash;H.directionalLength===p&&H.pointLength===f&&H.spotLength===v&&H.rectAreaLength===m&&H.hemiLength===E&&H.numDirectionalShadows===x&&H.numPointShadows===g&&H.numSpotShadows===C&&H.numSpotMaps===b&&H.numLightProbes===A||(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=f,n.hemi.length=E,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=C+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,H.directionalLength=p,H.pointLength=f,H.spotLength=v,H.rectAreaLength=m,H.hemiLength=E,H.numDirectionalShadows=x,H.numPointShadows=g,H.numSpotShadows=C,H.numSpotMaps=b,H.numLightProbes=A,n.version=id++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,f=0,v=c.matrixWorldInverse;for(let m=0,E=l.length;m<E;m++){let x=l[m];if(x.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(v),h++}else if(x.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(v),d++}else if(x.isRectAreaLight){let g=n.rectArea[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),o.identity(),s.copy(x.matrixWorld),s.premultiply(v),o.extractRotation(s),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let g=n.point[u];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),u++}else if(x.isHemisphereLight){let g=n.hemi[f];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(v),f++}}},state:n}}function lc(r,e){let t=new ad(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){n.push(a)}}}function sd(r,e){let t=new WeakMap;return{get:function(i,n=0){let a=t.get(i),s;return a===void 0?(s=new lc(r,e),t.set(i,[s])):n>=a.length?(s=new lc(r,e),a.push(s)):s=a[n],s},dispose:function(){t=new WeakMap}}}var Ks=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$s=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function od(r,e,t){let i=new Di,n=new de,a=new de,s=new ct,o=new Ks({depthPacking:3201}),l=new $s,c={},h=t.maxTextureSize,u={[On]:yt,[yt]:On,2:2},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ke;f.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Me(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let E=this.type;function x(w,A){let O=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Sn(n.x,n.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(A,null,O,d,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(A,null,O,p,v,null)}function g(w,A,O,H){let X=null,M=O.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)X=M;else if(X=O.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let R=X.uuid,G=A.uuid,V=c[R];V===void 0&&(V={},c[R]=V);let ee=V[G];ee===void 0&&(ee=X.clone(),V[G]=ee,A.addEventListener("dispose",b)),X=ee}return X.visible=A.visible,X.wireframe=A.wireframe,X.side=H===vn?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],X.alphaMap=A.alphaMap,X.alphaTest=A.alphaTest,X.map=A.map,X.clipShadows=A.clipShadows,X.clippingPlanes=A.clippingPlanes,X.clipIntersection=A.clipIntersection,X.displacementMap=A.displacementMap,X.displacementScale=A.displacementScale,X.displacementBias=A.displacementBias,X.wireframeLinewidth=A.wireframeLinewidth,X.linewidth=A.linewidth,O.isPointLight===!0&&X.isMeshDistanceMaterial===!0&&(r.properties.get(X).light=O),X}function C(w,A,O,H,X){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&X===vn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld);let R=e.update(w),G=w.material;if(Array.isArray(G)){let V=R.groups;for(let ee=0,Y=V.length;ee<Y;ee++){let J=V[ee],Z=G[J.materialIndex];if(Z&&Z.visible){let F=g(w,Z,H,X);w.onBeforeShadow(r,w,A,O,R,F,J),r.renderBufferDirect(O,null,R,F,w,J),w.onAfterShadow(r,w,A,O,R,F,J)}}}else if(G.visible){let V=g(w,G,H,X);w.onBeforeShadow(r,w,A,O,R,V,null),r.renderBufferDirect(O,null,R,V,w,null),w.onAfterShadow(r,w,A,O,R,V,null)}}let M=w.children;for(let R=0,G=M.length;R<G;R++)C(M[R],A,O,H,X)}function b(w){w.target.removeEventListener("dispose",b);for(let A in c){let O=c[A],H=w.target.uuid;H in O&&(O[H].dispose(),delete O[H])}}this.render=function(w,A,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let H=r.getRenderTarget(),X=r.getActiveCubeFace(),M=r.getActiveMipmapLevel(),R=r.state;R.setBlending(0),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let G=E!==vn&&this.type===vn,V=E===vn&&this.type!==vn;for(let ee=0,Y=w.length;ee<Y;ee++){let J=w[ee],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;n.copy(Z.mapSize);let F=Z.getFrameExtents();if(n.multiply(F),a.copy(Z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/F.x),n.x=a.x*F.x,Z.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/F.y),n.y=a.y*F.y,Z.mapSize.y=a.y)),Z.map===null||G===!0||V===!0){let S=this.type!==vn?{minFilter:At,magFilter:At}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Sn(n.x,n.y,S),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let q=Z.getViewportCount();for(let S=0;S<q;S++){let z=Z.getViewport(S);s.set(a.x*z.x,a.y*z.y,a.x*z.z,a.y*z.w),R.viewport(s),Z.updateMatrices(J,S),i=Z.getFrustum(),C(A,O,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===vn&&x(Z,O),Z.needsUpdate=!1}E=this.type,m.needsUpdate=!1,r.setRenderTarget(H,X,M)}}function ld(r,e,t){let i=t.isWebGL2,n=new function(){let T=!1,ne=new ct,K=null,$=new ct(0,0,0,0);return{setMask:function(re){K===re||T||(r.colorMask(re,re,re,re),K=re)},setLocked:function(re){T=re},setClear:function(re,se,le,ue,me){me===!0&&(re*=ue,se*=ue,le*=ue),ne.set(re,se,le,ue),$.equals(ne)===!1&&(r.clearColor(re,se,le,ue),$.copy(ne))},reset:function(){T=!1,K=null,$.set(-1,0,0,0)}}},a=new function(){let T=!1,ne=null,K=null,$=null;return{setTest:function(re){re?k(r.DEPTH_TEST):L(r.DEPTH_TEST)},setMask:function(re){ne===re||T||(r.depthMask(re),ne=re)},setFunc:function(re){if(K!==re){switch(re){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}K=re}},setLocked:function(re){T=re},setClear:function(re){$!==re&&(r.clearDepth(re),$=re)},reset:function(){T=!1,ne=null,K=null,$=null}}},s=new function(){let T=!1,ne=null,K=null,$=null,re=null,se=null,le=null,ue=null,me=null;return{setTest:function(he){T||(he?k(r.STENCIL_TEST):L(r.STENCIL_TEST))},setMask:function(he){ne===he||T||(r.stencilMask(he),ne=he)},setFunc:function(he,ge,be){K===he&&$===ge&&re===be||(r.stencilFunc(he,ge,be),K=he,$=ge,re=be)},setOp:function(he,ge,be){se===he&&le===ge&&ue===be||(r.stencilOp(he,ge,be),se=he,le=ge,ue=be)},setLocked:function(he){T=he},setClear:function(he){me!==he&&(r.clearStencil(he),me=he)},reset:function(){T=!1,ne=null,K=null,$=null,re=null,se=null,le=null,ue=null,me=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,f=!1,v=null,m=null,E=null,x=null,g=null,C=null,b=null,w=new Pe(0,0,0),A=0,O=!1,H=null,X=null,M=null,R=null,G=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,Y=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(J)[1]),ee=Y>=1):J.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),ee=Y>=2);let Z=null,F={},q=r.getParameter(r.SCISSOR_BOX),S=r.getParameter(r.VIEWPORT),z=new ct().fromArray(q),_=new ct().fromArray(S);function y(T,ne,K,$){let re=new Uint8Array(4),se=r.createTexture();r.bindTexture(T,se),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let le=0;le<K;le++)!i||T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY?r.texImage2D(ne+le,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,re):r.texImage3D(ne,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,re);return se}let P={};function k(T){c[T]!==!0&&(r.enable(T),c[T]=!0)}function L(T){c[T]!==!1&&(r.disable(T),c[T]=!1)}P[r.TEXTURE_2D]=y(r.TEXTURE_2D,r.TEXTURE_2D,1),P[r.TEXTURE_CUBE_MAP]=y(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(P[r.TEXTURE_2D_ARRAY]=y(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),P[r.TEXTURE_3D]=y(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),a.setClear(1),s.setClear(0),k(r.DEPTH_TEST),a.setFunc(3),j(!1),Q(1),k(r.CULL_FACE),B(0);let W={[Zn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)W[103]=r.MIN,W[104]=r.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(W[103]=T.MIN_EXT,W[104]=T.MAX_EXT)}let D={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[Is]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[zs]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function B(T,ne,K,$,re,se,le,ue,me,he){if(T!==0){if(f===!1&&(k(r.BLEND),f=!0),T===5)re=re||ne,se=se||K,le=le||$,ne===m&&re===g||(r.blendEquationSeparate(W[ne],W[re]),m=ne,g=re),K===E&&$===x&&se===C&&le===b||(r.blendFuncSeparate(D[K],D[$],D[se],D[le]),E=K,x=$,C=se,b=le),ue.equals(w)!==!1&&me===A||(r.blendColor(ue.r,ue.g,ue.b,me),w.copy(ue),A=me),v=T,O=!1;else if(T!==v||he!==O){if(m===Zn&&g===Zn||(r.blendEquation(r.FUNC_ADD),m=Zn,g=Zn),he)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}E=null,x=null,C=null,b=null,w.set(0,0,0),A=0,v=T,O=he}}else f===!0&&(L(r.BLEND),f=!1)}function j(T){H!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),H=T)}function Q(T){T!==0?(k(r.CULL_FACE),T!==X&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):L(r.CULL_FACE),X=T}function te(T,ne,K){T?(k(r.POLYGON_OFFSET_FILL),R===ne&&G===K||(r.polygonOffset(ne,K),R=ne,G=K)):L(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:a,stencil:s},enable:k,disable:L,bindFramebuffer:function(T,ne){return h[T]!==ne&&(r.bindFramebuffer(T,ne),h[T]=ne,i&&(T===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ne),T===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ne)),!0)},drawBuffers:function(T,ne){let K=d,$=!1;if(T)if(K=u.get(ne),K===void 0&&(K=[],u.set(ne,K)),T.isWebGLMultipleRenderTargets){let re=T.texture;if(K.length!==re.length||K[0]!==r.COLOR_ATTACHMENT0){for(let se=0,le=re.length;se<le;se++)K[se]=r.COLOR_ATTACHMENT0+se;K.length=re.length,$=!0}}else K[0]!==r.COLOR_ATTACHMENT0&&(K[0]=r.COLOR_ATTACHMENT0,$=!0);else K[0]!==r.BACK&&(K[0]=r.BACK,$=!0);$&&(t.isWebGL2?r.drawBuffers(K):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(K))},useProgram:function(T){return p!==T&&(r.useProgram(T),p=T,!0)},setBlending:B,setMaterial:function(T,ne){T.side===2?L(r.CULL_FACE):k(r.CULL_FACE);let K=T.side===yt;ne&&(K=!K),j(K),T.blending===1&&T.transparent===!1?B(0):B(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),n.setMask(T.colorWrite);let $=T.stencilWrite;s.setTest($),$&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),te(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?k(r.SAMPLE_ALPHA_TO_COVERAGE):L(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:j,setCullFace:Q,setLineWidth:function(T){T!==M&&(ee&&r.lineWidth(T),M=T)},setPolygonOffset:te,setScissorTest:function(T){T?k(r.SCISSOR_TEST):L(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+V-1),Z!==T&&(r.activeTexture(T),Z=T)},bindTexture:function(T,ne,K){K===void 0&&(K=Z===null?r.TEXTURE0+V-1:Z);let $=F[K];$===void 0&&($={type:void 0,texture:void 0},F[K]=$),$.type===T&&$.texture===ne||(Z!==K&&(r.activeTexture(K),Z=K),r.bindTexture(T,ne||P[T]),$.type=T,$.texture=ne)},unbindTexture:function(){let T=F[Z];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,ne){let K=l.get(ne);K===void 0&&(K=new WeakMap,l.set(ne,K));let $=K.get(T);$===void 0&&($=r.getUniformBlockIndex(ne,T.name),K.set(T,$))},uniformBlockBinding:function(T,ne){let K=l.get(ne).get(T);o.get(ne)!==K&&(r.uniformBlockBinding(ne,K,T.__bindingPointIndex),o.set(ne,K))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){z.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),z.copy(T))},viewport:function(T){_.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),_.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Z=null,F={},h={},u=new WeakMap,d=[],p=null,f=!1,v=null,m=null,E=null,x=null,g=null,C=null,b=null,w=new Pe(0,0,0),A=0,O=!1,H=null,X=null,M=null,R=null,G=null,z.set(0,0,r.canvas.width,r.canvas.height),_.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),s.reset()}}}function cd(r,e,t,i,n,a,s){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(_,y){return p?new OffscreenCanvas(_,y):ma("canvas")}function v(_,y,P,k){let L=1;if((_.width>k||_.height>k)&&(L=k/Math.max(_.width,_.height)),L<1||y===!0){if(typeof HTMLImageElement!="undefined"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&_ instanceof ImageBitmap){let W=y?Hs:Math.floor,D=W(L*_.width),B=W(L*_.height);u===void 0&&(u=f(D,B));let j=P?f(D,B):u;return j.width=D,j.height=B,j.getContext("2d").drawImage(_,0,0,D,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+D+"x"+B+")."),j}return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),_}return _}function m(_){return wl(_.width)&&wl(_.height)}function E(_,y){return _.generateMipmaps&&y&&_.minFilter!==At&&_.minFilter!==Yt}function x(_){r.generateMipmap(_)}function g(_,y,P,k,L=!1){if(o===!1)return y;if(_!==null){if(r[_]!==void 0)return r[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let W=y;if(y===r.RED&&(P===r.FLOAT&&(W=r.R32F),P===r.HALF_FLOAT&&(W=r.R16F),P===r.UNSIGNED_BYTE&&(W=r.R8)),y===r.RED_INTEGER&&(P===r.UNSIGNED_BYTE&&(W=r.R8UI),P===r.UNSIGNED_SHORT&&(W=r.R16UI),P===r.UNSIGNED_INT&&(W=r.R32UI),P===r.BYTE&&(W=r.R8I),P===r.SHORT&&(W=r.R16I),P===r.INT&&(W=r.R32I)),y===r.RG&&(P===r.FLOAT&&(W=r.RG32F),P===r.HALF_FLOAT&&(W=r.RG16F),P===r.UNSIGNED_BYTE&&(W=r.RG8)),y===r.RGBA){let D=L?ha:qe.getTransfer(k);P===r.FLOAT&&(W=r.RGBA32F),P===r.HALF_FLOAT&&(W=r.RGBA16F),P===r.UNSIGNED_BYTE&&(W=D===Je?r.SRGB8_ALPHA8:r.RGBA8),P===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),P===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return W!==r.R16F&&W!==r.R32F&&W!==r.RG16F&&W!==r.RG32F&&W!==r.RGBA16F&&W!==r.RGBA32F||e.get("EXT_color_buffer_float"),W}function C(_,y,P){return E(_,P)===!0||_.isFramebufferTexture&&_.minFilter!==At&&_.minFilter!==Yt?Math.log2(Math.max(y.width,y.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?y.mipmaps.length:1}function b(_){return _===At||_===Zo||_===Ya?r.NEAREST:r.LINEAR}function w(_){let y=_.target;y.removeEventListener("dispose",w),function(P){let k=i.get(P);if(k.__webglInit===void 0)return;let L=P.source,W=d.get(L);if(W){let D=W[k.__cacheKey];D.usedTimes--,D.usedTimes===0&&O(P),Object.keys(W).length===0&&d.delete(L)}i.remove(P)}(y),y.isVideoTexture&&h.delete(y)}function A(_){let y=_.target;y.removeEventListener("dispose",A),function(P){let k=P.texture,L=i.get(P),W=i.get(k);if(W.__webglTexture!==void 0&&(r.deleteTexture(W.__webglTexture),s.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(L.__webglFramebuffer[D]))for(let B=0;B<L.__webglFramebuffer[D].length;B++)r.deleteFramebuffer(L.__webglFramebuffer[D][B]);else r.deleteFramebuffer(L.__webglFramebuffer[D]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[D])}else{if(Array.isArray(L.__webglFramebuffer))for(let D=0;D<L.__webglFramebuffer.length;D++)r.deleteFramebuffer(L.__webglFramebuffer[D]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let D=0;D<L.__webglColorRenderbuffer.length;D++)L.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[D]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let D=0,B=k.length;D<B;D++){let j=i.get(k[D]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),s.memory.textures--),i.remove(k[D])}i.remove(k),i.remove(P)}(y)}function O(_){let y=i.get(_);r.deleteTexture(y.__webglTexture);let P=_.source;delete d.get(P)[y.__cacheKey],s.memory.textures--}let H=0;function X(_,y){let P=i.get(_);if(_.isVideoTexture&&function(k){let L=s.render.frame;h.get(k)!==L&&(h.set(k,L),k.update())}(_),_.isRenderTargetTexture===!1&&_.version>0&&P.__version!==_.version){let k=_.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void Y(P,_,y);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,P.__webglTexture,r.TEXTURE0+y)}let M={[sr]:r.REPEAT,[_n]:r.CLAMP_TO_EDGE,[Ds]:r.MIRRORED_REPEAT},R={[At]:r.NEAREST,[Zo]:r.NEAREST_MIPMAP_NEAREST,[Ya]:r.NEAREST_MIPMAP_LINEAR,[Yt]:r.LINEAR,[yh]:r.LINEAR_MIPMAP_NEAREST,[oa]:r.LINEAR_MIPMAP_LINEAR},G={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function V(_,y,P){if(P?(r.texParameteri(_,r.TEXTURE_WRAP_S,M[y.wrapS]),r.texParameteri(_,r.TEXTURE_WRAP_T,M[y.wrapT]),_!==r.TEXTURE_3D&&_!==r.TEXTURE_2D_ARRAY||r.texParameteri(_,r.TEXTURE_WRAP_R,M[y.wrapR]),r.texParameteri(_,r.TEXTURE_MAG_FILTER,R[y.magFilter]),r.texParameteri(_,r.TEXTURE_MIN_FILTER,R[y.minFilter])):(r.texParameteri(_,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(_,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),_!==r.TEXTURE_3D&&_!==r.TEXTURE_2D_ARRAY||r.texParameteri(_,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),y.wrapS===_n&&y.wrapT===_n||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(_,r.TEXTURE_MAG_FILTER,b(y.magFilter)),r.texParameteri(_,r.TEXTURE_MIN_FILTER,b(y.minFilter)),y.minFilter!==At&&y.minFilter!==Yt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(r.texParameteri(_,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(_,r.TEXTURE_COMPARE_FUNC,G[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===At||y.minFilter!==Ya&&y.minFilter!==oa||y.type===zn&&e.has("OES_texture_float_linear")===!1||o===!1&&y.type===or&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(r.texParameterf(_,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function ee(_,y){let P=!1;_.__webglInit===void 0&&(_.__webglInit=!0,y.addEventListener("dispose",w));let k=y.source,L=d.get(k);L===void 0&&(L={},d.set(k,L));let W=function(D){let B=[];return B.push(D.wrapS),B.push(D.wrapT),B.push(D.wrapR||0),B.push(D.magFilter),B.push(D.minFilter),B.push(D.anisotropy),B.push(D.internalFormat),B.push(D.format),B.push(D.type),B.push(D.generateMipmaps),B.push(D.premultiplyAlpha),B.push(D.flipY),B.push(D.unpackAlignment),B.push(D.colorSpace),B.join()}(y);if(W!==_.__cacheKey){L[W]===void 0&&(L[W]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,P=!0),L[W].usedTimes++;let D=L[_.__cacheKey];D!==void 0&&(L[_.__cacheKey].usedTimes--,D.usedTimes===0&&O(y)),_.__cacheKey=W,_.__webglTexture=L[W].texture}return P}function Y(_,y,P){let k=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=r.TEXTURE_3D);let L=ee(_,y),W=y.source;t.bindTexture(k,_.__webglTexture,r.TEXTURE0+P);let D=i.get(W);if(W.version!==D.__version||L===!0){t.activeTexture(r.TEXTURE0+P);let B=qe.getPrimaries(qe.workingColorSpace),j=y.colorSpace===sn?null:qe.getPrimaries(y.colorSpace),Q=y.colorSpace===sn||B===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let te=function(ge){return!o&&(ge.wrapS!==_n||ge.wrapT!==_n||ge.minFilter!==At&&ge.minFilter!==Yt)}(y)&&m(y.image)===!1,T=v(y.image,te,!1,n.maxTextureSize);T=z(y,T);let ne=m(T)||o,K=a.convert(y.format,y.colorSpace),$,re=a.convert(y.type),se=g(y.internalFormat,K,re,y.colorSpace,y.isVideoTexture);V(k,y,ne);let le=y.mipmaps,ue=o&&y.isVideoTexture!==!0&&se!==Lc,me=D.__version===void 0||L===!0,he=C(y,T,ne);if(y.isDepthTexture)se=r.DEPTH_COMPONENT,o?se=y.type===zn?r.DEPTH_COMPONENT32F:y.type===In?r.DEPTH_COMPONENT24:y.type===Qn?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:y.type===zn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===ei&&se===r.DEPTH_COMPONENT&&y.type!==zo&&y.type!==In&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=In,re=a.convert(y.type)),y.format===Ii&&se===r.DEPTH_COMPONENT&&(se=r.DEPTH_STENCIL,y.type!==Qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Qn,re=a.convert(y.type))),me&&(ue?t.texStorage2D(r.TEXTURE_2D,1,se,T.width,T.height):t.texImage2D(r.TEXTURE_2D,0,se,T.width,T.height,0,K,re,null));else if(y.isDataTexture)if(le.length>0&&ne){ue&&me&&t.texStorage2D(r.TEXTURE_2D,he,se,le[0].width,le[0].height);for(let ge=0,be=le.length;ge<be;ge++)$=le[ge],ue?t.texSubImage2D(r.TEXTURE_2D,ge,0,0,$.width,$.height,K,re,$.data):t.texImage2D(r.TEXTURE_2D,ge,se,$.width,$.height,0,K,re,$.data);y.generateMipmaps=!1}else ue?(me&&t.texStorage2D(r.TEXTURE_2D,he,se,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,K,re,T.data)):t.texImage2D(r.TEXTURE_2D,0,se,T.width,T.height,0,K,re,T.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ue&&me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,se,le[0].width,le[0].height,T.depth);for(let ge=0,be=le.length;ge<be;ge++)$=le[ge],y.format!==an?K!==null?ue?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,$.width,$.height,T.depth,K,$.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ge,se,$.width,$.height,T.depth,0,$.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ge,0,0,0,$.width,$.height,T.depth,K,re,$.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ge,se,$.width,$.height,T.depth,0,K,re,$.data)}else{ue&&me&&t.texStorage2D(r.TEXTURE_2D,he,se,le[0].width,le[0].height);for(let ge=0,be=le.length;ge<be;ge++)$=le[ge],y.format!==an?K!==null?ue?t.compressedTexSubImage2D(r.TEXTURE_2D,ge,0,0,$.width,$.height,K,$.data):t.compressedTexImage2D(r.TEXTURE_2D,ge,se,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?t.texSubImage2D(r.TEXTURE_2D,ge,0,0,$.width,$.height,K,re,$.data):t.texImage2D(r.TEXTURE_2D,ge,se,$.width,$.height,0,K,re,$.data)}else if(y.isDataArrayTexture)ue?(me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,he,se,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,K,re,T.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,se,T.width,T.height,T.depth,0,K,re,T.data);else if(y.isData3DTexture)ue?(me&&t.texStorage3D(r.TEXTURE_3D,he,se,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,K,re,T.data)):t.texImage3D(r.TEXTURE_3D,0,se,T.width,T.height,T.depth,0,K,re,T.data);else if(y.isFramebufferTexture){if(me)if(ue)t.texStorage2D(r.TEXTURE_2D,he,se,T.width,T.height);else{let ge=T.width,be=T.height;for(let Fe=0;Fe<he;Fe++)t.texImage2D(r.TEXTURE_2D,Fe,se,ge,be,0,K,re,null),ge>>=1,be>>=1}}else if(le.length>0&&ne){ue&&me&&t.texStorage2D(r.TEXTURE_2D,he,se,le[0].width,le[0].height);for(let ge=0,be=le.length;ge<be;ge++)$=le[ge],ue?t.texSubImage2D(r.TEXTURE_2D,ge,0,0,K,re,$):t.texImage2D(r.TEXTURE_2D,ge,se,K,re,$);y.generateMipmaps=!1}else ue?(me&&t.texStorage2D(r.TEXTURE_2D,he,se,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,re,T)):t.texImage2D(r.TEXTURE_2D,0,se,K,re,T);E(y,ne)&&x(k),D.__version=W.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function J(_,y,P,k,L,W){let D=a.convert(P.format,P.colorSpace),B=a.convert(P.type),j=g(P.internalFormat,D,B,P.colorSpace);if(!i.get(y).__hasExternalTextures){let Q=Math.max(1,y.width>>W),te=Math.max(1,y.height>>W);L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?t.texImage3D(L,W,j,Q,te,y.depth,0,D,B,null):t.texImage2D(L,W,j,Q,te,0,D,B,null)}t.bindFramebuffer(r.FRAMEBUFFER,_),S(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,L,i.get(P).__webglTexture,0,q(y)):(L===r.TEXTURE_2D||L>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&L<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,L,i.get(P).__webglTexture,W),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(_,y,P){if(r.bindRenderbuffer(r.RENDERBUFFER,_),y.depthBuffer&&!y.stencilBuffer){let k=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(P||S(y)){let L=y.depthTexture;L&&L.isDepthTexture&&(L.type===zn?k=r.DEPTH_COMPONENT32F:L.type===In&&(k=r.DEPTH_COMPONENT24));let W=q(y);S(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,W,k,y.width,y.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,W,k,y.width,y.height)}else r.renderbufferStorage(r.RENDERBUFFER,k,y.width,y.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,_)}else if(y.depthBuffer&&y.stencilBuffer){let k=q(y);P&&S(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,r.DEPTH24_STENCIL8,y.width,y.height):S(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,r.DEPTH24_STENCIL8,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,_)}else{let k=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let L=0;L<k.length;L++){let W=k[L],D=a.convert(W.format,W.colorSpace),B=a.convert(W.type),j=g(W.internalFormat,D,B,W.colorSpace),Q=q(y);P&&S(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,j,y.width,y.height):S(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,j,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,j,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function F(_){let y=i.get(_),P=_.isWebGLCubeRenderTarget===!0;if(_.depthTexture&&!y.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,k),!L.depthTexture||!L.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(L.depthTexture).__webglTexture&&L.depthTexture.image.width===L.width&&L.depthTexture.image.height===L.height||(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),X(L.depthTexture,0);let W=i.get(L.depthTexture).__webglTexture,D=q(L);if(L.depthTexture.format===ei)S(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,W,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,W,0);else{if(L.depthTexture.format!==Ii)throw new Error("Unknown depthTexture format");S(L)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,W,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,W,0)}})(y.__webglFramebuffer,_)}else if(P){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]=r.createRenderbuffer(),Z(y.__webglDepthbuffer[k],_,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=r.createRenderbuffer(),Z(y.__webglDepthbuffer,_,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function q(_){return Math.min(n.maxSamples,_.samples)}function S(_){let y=i.get(_);return o&&_.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function z(_,y){let P=_.colorSpace,k=_.format,L=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||_.format===Bs||P!==bn&&P!==sn&&(qe.getTransfer(P)===Je?o===!1?e.has("EXT_sRGB")===!0&&k===an?(_.format=Bs,_.minFilter=Yt,_.generateMipmaps=!1):y=fa.sRGBToLinear(y):k===an&&L===$n||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),y}this.allocateTextureUnit=function(){let _=H;return _>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+n.maxTextures),H+=1,_},this.resetTextureUnits=function(){H=0},this.setTexture2D=X,this.setTexture2DArray=function(_,y){let P=i.get(_);_.version>0&&P.__version!==_.version?Y(P,_,y):t.bindTexture(r.TEXTURE_2D_ARRAY,P.__webglTexture,r.TEXTURE0+y)},this.setTexture3D=function(_,y){let P=i.get(_);_.version>0&&P.__version!==_.version?Y(P,_,y):t.bindTexture(r.TEXTURE_3D,P.__webglTexture,r.TEXTURE0+y)},this.setTextureCube=function(_,y){let P=i.get(_);_.version>0&&P.__version!==_.version?function(k,L,W){if(L.image.length!==6)return;let D=ee(k,L),B=L.source;t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+W);let j=i.get(B);if(B.version!==j.__version||D===!0){t.activeTexture(r.TEXTURE0+W);let Q=qe.getPrimaries(qe.workingColorSpace),te=L.colorSpace===sn?null:qe.getPrimaries(L.colorSpace),T=L.colorSpace===sn||Q===te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,L.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,L.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let ne=L.isCompressedTexture||L.image[0].isCompressedTexture,K=L.image[0]&&L.image[0].isDataTexture,$=[];for(let xe=0;xe<6;xe++)$[xe]=ne||K?K?L.image[xe].image:L.image[xe]:v(L.image[xe],!1,!0,n.maxCubemapSize),$[xe]=z(L,$[xe]);let re=$[0],se=m(re)||o,le=a.convert(L.format,L.colorSpace),ue=a.convert(L.type),me=g(L.internalFormat,le,ue,L.colorSpace),he=o&&L.isVideoTexture!==!0,ge=j.__version===void 0||D===!0,be,Fe=C(L,re,se);if(V(r.TEXTURE_CUBE_MAP,L,se),ne){he&&ge&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,me,re.width,re.height);for(let xe=0;xe<6;xe++){be=$[xe].mipmaps;for(let Ce=0;Ce<be.length;Ce++){let Se=be[Ce];L.format!==an?le!==null?he?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,0,0,Se.width,Se.height,le,Se.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,me,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,0,0,Se.width,Se.height,le,ue,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce,me,Se.width,Se.height,0,le,ue,Se.data)}}}else{be=L.mipmaps,he&&ge&&(be.length>0&&Fe++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Fe,me,$[0].width,$[0].height));for(let xe=0;xe<6;xe++)if(K){he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,$[xe].width,$[xe].height,le,ue,$[xe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,$[xe].width,$[xe].height,0,le,ue,$[xe].data);for(let Ce=0;Ce<be.length;Ce++){let Se=be[Ce].image[xe].image;he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,0,0,Se.width,Se.height,le,ue,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,me,Se.width,Se.height,0,le,ue,Se.data)}}else{he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,le,ue,$[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,le,ue,$[xe]);for(let Ce=0;Ce<be.length;Ce++){let Se=be[Ce];he?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,0,0,le,ue,Se.image[xe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ce+1,me,le,ue,Se.image[xe])}}}E(L,se)&&x(r.TEXTURE_CUBE_MAP),j.__version=B.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}(P,_,y):t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+y)},this.rebindTextures=function(_,y,P){let k=i.get(_);y!==void 0&&J(k.__webglFramebuffer,_,_.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),P!==void 0&&F(_)},this.setupRenderTarget=function(_){let y=_.texture,P=i.get(_),k=i.get(y);_.addEventListener("dispose",A),_.isWebGLMultipleRenderTargets!==!0&&(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=y.version,s.memory.textures++);let L=_.isWebGLCubeRenderTarget===!0,W=_.isWebGLMultipleRenderTargets===!0,D=m(_)||o;if(L){P.__webglFramebuffer=[];for(let B=0;B<6;B++)if(o&&y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer[B]=[];for(let j=0;j<y.mipmaps.length;j++)P.__webglFramebuffer[B][j]=r.createFramebuffer()}else P.__webglFramebuffer[B]=r.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){P.__webglFramebuffer=[];for(let B=0;B<y.mipmaps.length;B++)P.__webglFramebuffer[B]=r.createFramebuffer()}else P.__webglFramebuffer=r.createFramebuffer();if(W)if(n.drawBuffers){let B=_.texture;for(let j=0,Q=B.length;j<Q;j++){let te=i.get(B[j]);te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&_.samples>0&&S(_)===!1){let B=W?y:[y];P.__webglMultisampledFramebuffer=r.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let j=0;j<B.length;j++){let Q=B[j];P.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,P.__webglColorRenderbuffer[j]);let te=a.convert(Q.format,Q.colorSpace),T=a.convert(Q.type),ne=g(Q.internalFormat,te,T,Q.colorSpace,_.isXRRenderTarget===!0),K=q(_);r.renderbufferStorageMultisample(r.RENDERBUFFER,K,ne,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,P.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),_.depthBuffer&&(P.__webglDepthRenderbuffer=r.createRenderbuffer(),Z(P.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(L){t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),V(r.TEXTURE_CUBE_MAP,y,D);for(let B=0;B<6;B++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)J(P.__webglFramebuffer[B][j],_,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,j);else J(P.__webglFramebuffer[B],_,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);E(y,D)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){let B=_.texture;for(let j=0,Q=B.length;j<Q;j++){let te=B[j],T=i.get(te);t.bindTexture(r.TEXTURE_2D,T.__webglTexture),V(r.TEXTURE_2D,te,D),J(P.__webglFramebuffer,_,te,r.COLOR_ATTACHMENT0+j,r.TEXTURE_2D,0),E(te,D)&&x(r.TEXTURE_2D)}t.unbindTexture()}else{let B=r.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(o?B=_.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(B,k.__webglTexture),V(B,y,D),o&&y.mipmaps&&y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)J(P.__webglFramebuffer[j],_,y,r.COLOR_ATTACHMENT0,B,j);else J(P.__webglFramebuffer,_,y,r.COLOR_ATTACHMENT0,B,0);E(y,D)&&x(B),t.unbindTexture()}_.depthBuffer&&F(_)},this.updateRenderTargetMipmap=function(_){let y=m(_)||o,P=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let k=0,L=P.length;k<L;k++){let W=P[k];if(E(W,y)){let D=_.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,B=i.get(W).__webglTexture;t.bindTexture(D,B),x(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(_){if(o&&_.samples>0&&S(_)===!1){let y=_.isWebGLMultipleRenderTargets?_.texture:[_.texture],P=_.width,k=_.height,L=r.COLOR_BUFFER_BIT,W=[],D=_.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,B=i.get(_),j=_.isWebGLMultipleRenderTargets===!0;if(j)for(let Q=0;Q<y.length;Q++)t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let Q=0;Q<y.length;Q++){W.push(r.COLOR_ATTACHMENT0+Q),_.depthBuffer&&W.push(D);let te=B.__ignoreDepthValues!==void 0&&B.__ignoreDepthValues;if(te===!1&&(_.depthBuffer&&(L|=r.DEPTH_BUFFER_BIT),_.stencilBuffer&&(L|=r.STENCIL_BUFFER_BIT)),j&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,B.__webglColorRenderbuffer[Q]),te===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[D]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[D])),j){let T=i.get(y[Q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,T,0)}r.blitFramebuffer(0,0,P,k,0,0,P,k,L,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,W)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let Q=0;Q<y.length;Q++){t.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,B.__webglColorRenderbuffer[Q]);let te=i.get(y[Q]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=J,this.useMultisampledRTT=S}function hd(r,e,t){let i=t.isWebGL2;return{convert:function(n,a=""){let s,o=qe.getTransfer(a);if(n===$n)return r.UNSIGNED_BYTE;if(n===Tc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===zo)return r.UNSIGNED_SHORT;if(n===wc)return r.INT;if(n===In)return r.UNSIGNED_INT;if(n===zn)return r.FLOAT;if(n===or)return i?r.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===an)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===ei)return r.DEPTH_COMPONENT;if(n===Ii)return r.DEPTH_STENCIL;if(n===Bs)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===Rc)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===Cc)return r.RG_INTEGER;if(n===Pc)return r.RGBA_INTEGER;if(n===Za||n===Ja||n===Ka||n===$a)if(o===Je){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(n===Za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(n===Za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ja)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Jo||n===Ko||n===$o||n===Qo){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(n===Jo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Lc)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===el||n===tl){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(n===el)return o===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===tl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(n===nl||n===il||n===rl||n===al||n===sl||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===pl||n===ml||n===fl){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(n===nl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Qa||n===gl||n===vl){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(n===Qa)return o===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===xl||n===_l||n===yl){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(n===Qa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Qn?i?r.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var Qs=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ud={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),E=this._getHandJoint(c,v);m!==null&&(E.matrix.fromArray(m.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=m.radius),E.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eo=class extends Bn{constructor(e,t){super();let i=this,n=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=t.getContextAttributes(),m=null,E=null,x=[],g=[],C=new de,b=null,w=new Rt;w.layers.enable(1),w.viewport=new ct;let A=new Rt;A.layers.enable(2),A.viewport=new ct;let O=[w,A],H=new Qs;H.layers.enable(1),H.layers.enable(2);let X=null,M=null;function R(q){let S=g.indexOf(q.inputSource);if(S===-1)return;let z=x[S];z!==void 0&&(z.update(q.inputSource,q.frame,c||s),z.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){n.removeEventListener("select",R),n.removeEventListener("selectstart",R),n.removeEventListener("selectend",R),n.removeEventListener("squeeze",R),n.removeEventListener("squeezestart",R),n.removeEventListener("squeezeend",R),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",V);for(let q=0;q<x.length;q++){let S=g[q];S!==null&&(g[q]=null,x[q].disconnect(S))}X=null,M=null,e.setRenderTarget(m),p=null,d=null,u=null,n=null,E=null,F.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function V(q){for(let S=0;S<q.removed.length;S++){let z=q.removed[S],_=g.indexOf(z);_>=0&&(g[_]=null,x[_].disconnect(z))}for(let S=0;S<q.added.length;S++){let z=q.added[S],_=g.indexOf(z);if(_===-1){for(let P=0;P<x.length;P++){if(P>=g.length){g.push(z),_=P;break}if(g[P]===null){g[P]=z,_=P;break}}if(_===-1)break}let y=x[_];y&&y.connect(z)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let S=x[q];return S===void 0&&(S=new nr,x[q]=S),S.getTargetRaySpace()},this.getControllerGrip=function(q){let S=x[q];return S===void 0&&(S=new nr,x[q]=S),S.getGripSpace()},this.getHand=function(q){let S=x[q];return S===void 0&&(S=new nr,x[q]=S),S.getHandSpace()},this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(m=e.getRenderTarget(),n.addEventListener("select",R),n.addEventListener("selectstart",R),n.addEventListener("selectend",R),n.addEventListener("squeeze",R),n.addEventListener("squeezestart",R),n.addEventListener("squeezeend",R),n.addEventListener("end",G),n.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(C),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let S={antialias:n.renderState.layers!==void 0||v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,S),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Sn(p.framebufferWidth,p.framebufferHeight,{format:an,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let S=null,z=null,_=null;v.depth&&(_=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,S=v.stencil?Ii:ei,z=v.stencil?Qn:In);let y={colorFormat:t.RGBA8,depthFormat:_,scaleFactor:a};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(y),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Sn(d.textureWidth,d.textureHeight,{format:an,type:$n,depthTexture:new wa(d.textureWidth,d.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,S),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0}),e.properties.get(E).__ignoreDepthValues=d.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(o),F.setContext(n),F.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let ee=new N,Y=new N;function J(q,S){S===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(S.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;H.near=A.near=w.near=q.near,H.far=A.far=w.far=q.far,X===H.near&&M===H.far||(n.updateRenderState({depthNear:H.near,depthFar:H.far}),X=H.near,M=H.far);let S=q.parent,z=H.cameras;J(H,S);for(let _=0;_<z.length;_++)J(z[_],S);z.length===2?function(_,y,P){ee.setFromMatrixPosition(y.matrixWorld),Y.setFromMatrixPosition(P.matrixWorld);let k=ee.distanceTo(Y),L=y.projectionMatrix.elements,W=P.projectionMatrix.elements,D=L[14]/(L[10]-1),B=L[14]/(L[10]+1),j=(L[9]+1)/L[5],Q=(L[9]-1)/L[5],te=(L[8]-1)/L[0],T=(W[8]+1)/W[0],ne=D*te,K=D*T,$=k/(-te+T),re=$*-te;y.matrixWorld.decompose(_.position,_.quaternion,_.scale),_.translateX(re),_.translateZ($),_.matrixWorld.compose(_.position,_.quaternion,_.scale),_.matrixWorldInverse.copy(_.matrixWorld).invert();let se=D+$,le=B+$,ue=ne-re,me=K+(k-re),he=j*B/le*se,ge=Q*B/le*se;_.projectionMatrix.makePerspective(ue,me,he,ge,se,le),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}(H,w,A):H.projectionMatrix.copy(w.projectionMatrix),function(_,y,P){P===null?_.matrix.copy(y.matrixWorld):(_.matrix.copy(P.matrixWorld),_.matrix.invert(),_.matrix.multiply(y.matrixWorld)),_.matrix.decompose(_.position,_.quaternion,_.scale),_.updateMatrixWorld(!0),_.projectionMatrix.copy(y.projectionMatrix),_.projectionMatrixInverse.copy(y.projectionMatrixInverse),_.isPerspectiveCamera&&(_.fov=2*Fs*Math.atan(1/_.projectionMatrix.elements[5]),_.zoom=1)}(q,H,S)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let Z=null,F=new Dc;F.setAnimationLoop(function(q,S){if(h=S.getViewerPose(c||s),f=S,h!==null){let z=h.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let _=!1;z.length!==H.cameras.length&&(H.cameras.length=0,_=!0);for(let y=0;y<z.length;y++){let P=z[y],k=null;if(p!==null)k=p.getViewport(P);else{let W=u.getViewSubImage(d,P);k=W.viewport,y===0&&(e.setRenderTargetTextures(E,W.colorTexture,d.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(E))}let L=O[y];L===void 0&&(L=new Rt,L.layers.enable(y),L.viewport=new ct,O[y]=L),L.matrix.fromArray(P.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(P.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(k.x,k.y,k.width,k.height),y===0&&(H.matrix.copy(L.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),_===!0&&H.cameras.push(L)}}for(let z=0;z<x.length;z++){let _=g[z],y=x[z];_!==null&&y!==void 0&&y.update(_,S,c||s)}Z&&Z(q,S),S.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:S}),f=null}),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}};function dd(r,e){function t(n,a){n.matrixAutoUpdate===!0&&n.updateMatrix(),a.value.copy(n.matrix)}function i(n,a){n.opacity.value=a.opacity,a.color&&n.diffuse.value.copy(a.color),a.emissive&&n.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(n.map.value=a.map,t(a.map,n.mapTransform)),a.alphaMap&&(n.alphaMap.value=a.alphaMap,t(a.alphaMap,n.alphaMapTransform)),a.bumpMap&&(n.bumpMap.value=a.bumpMap,t(a.bumpMap,n.bumpMapTransform),n.bumpScale.value=a.bumpScale,a.side===yt&&(n.bumpScale.value*=-1)),a.normalMap&&(n.normalMap.value=a.normalMap,t(a.normalMap,n.normalMapTransform),n.normalScale.value.copy(a.normalScale),a.side===yt&&n.normalScale.value.negate()),a.displacementMap&&(n.displacementMap.value=a.displacementMap,t(a.displacementMap,n.displacementMapTransform),n.displacementScale.value=a.displacementScale,n.displacementBias.value=a.displacementBias),a.emissiveMap&&(n.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,n.emissiveMapTransform)),a.specularMap&&(n.specularMap.value=a.specularMap,t(a.specularMap,n.specularMapTransform)),a.alphaTest>0&&(n.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(n.envMap.value=s,n.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=a.reflectivity,n.ior.value=a.ior,n.refractionRatio.value=a.refractionRatio),a.lightMap){n.lightMap.value=a.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,n.lightMapTransform)}a.aoMap&&(n.aoMap.value=a.aoMap,n.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,a){a.color.getRGB(n.fogColor.value,Uc(r)),a.isFog?(n.fogNear.value=a.near,n.fogFar.value=a.far):a.isFogExp2&&(n.fogDensity.value=a.density)},refreshMaterialUniforms:function(n,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(n,a):a.isMeshToonMaterial?(i(n,a),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(n,a)):a.isMeshPhongMaterial?(i(n,a),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(n,a)):a.isMeshStandardMaterial?(i(n,a),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(n,a),a.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(n,a,l)):a.isMeshMatcapMaterial?(i(n,a),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(n,a)):a.isMeshDepthMaterial?i(n,a):a.isMeshDistanceMaterial?(i(n,a),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(n,a)):a.isMeshNormalMaterial?i(n,a):a.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(n,a),a.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(n,a)):a.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(n,a,s,o):a.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(n,a):a.isShadowMaterial?(n.color.value.copy(a.color),n.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function pd(r,e,t,i){let n={},a={},s=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let E=f[m];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return f[m]=v,!0}else if(E.equals(v)===!1)return E.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete a[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&(function(m){let E=m.uniforms,x=0,g=16;for(let b=0,w=E.length;b<w;b++){let A=Array.isArray(E[b])?E[b]:[E[b]];for(let O=0,H=A.length;O<H;O++){let X=A[O],M=Array.isArray(X.value)?X.value:[X.value];for(let R=0,G=M.length;R<G;R++){let V=c(M[R]),ee=x%g;ee!==0&&g-ee<V.boundary&&(x+=g-ee),X.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=V.storage}}}let C=x%g;C>0&&(x+=g-C),m.__size=x,m.__cache={}}(u),p=function(m){let E=function(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=E;let x=r.createBuffer(),g=m.__size,C=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,g,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,E,x),x}(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let v=e.render.frame;a[u.id]!==v&&(function(m){let E=n[m.id],x=m.uniforms,g=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let C=0,b=x.length;C<b;C++){let w=Array.isArray(x[C])?x[C]:[x[C]];for(let A=0,O=w.length;A<O;A++){let H=w[A];if(l(H,C,A,g)===!0){let X=H.__offset,M=Array.isArray(H.value)?H.value:[H.value],R=0;for(let G=0;G<M.length;G++){let V=M[G],ee=c(V);typeof V=="number"||typeof V=="boolean"?(H.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,X+R,H.__data)):V.isMatrix3?(H.__data[0]=V.elements[0],H.__data[1]=V.elements[1],H.__data[2]=V.elements[2],H.__data[3]=0,H.__data[4]=V.elements[3],H.__data[5]=V.elements[4],H.__data[6]=V.elements[5],H.__data[7]=0,H.__data[8]=V.elements[6],H.__data[9]=V.elements[7],H.__data[10]=V.elements[8],H.__data[11]=0):(V.toArray(H.__data,R),R+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(u),a[u.id]=v)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);s=[],n={},a={}}}}var cr=class{constructor(e={}){let{canvas:t=bh(),context:i=null,depth:n=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:s;let p=new Uint32Array(4),f=new Int32Array(4),v=null,m=null,E=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tt,this._useLegacyLights=!1,this.toneMapping=Un,this.toneMappingExposure=1;let g=this,C=!1,b=0,w=0,A=null,O=-1,H=null,X=new ct,M=new ct,R=null,G=new Pe(0),V=0,ee=t.width,Y=t.height,J=1,Z=null,F=null,q=new ct(0,0,ee,Y),S=new ct(0,0,ee,Y),z=!1,_=new Di,y=!1,P=!1,k=null,L=new Re,W=new de,D=new N,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function j(){return A===null?J:1}let Q,te,T,ne,K,$,re,se,le,ue,me,he,ge,be,Fe,xe,Ce,Se,Dt,Ct,$e,je,Ue,Qe,I=i;function pe(U,ie){for(let ae=0;ae<U.length;ae++){let ce=U[ae],oe=t.getContext(ce,ie);if(oe!==null)return oe}return null}try{let U={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ls}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",He,!1),I===null){let ie=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&ie.shift(),I=pe(ie,U),I===null)throw pe(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function _e(){Q=new Yh(I),te=new Wh(I,Q,e),Q.init(te),je=new hd(I,Q,te),T=new ld(I,Q,te),ne=new Kh(I),K=new Qu,$=new cd(I,Q,T,K,te,je,ne),re=new Xh(g),se=new qh(g),le=new Hh(I,te),Ue=new kh(I,Q,le,te),ue=new Zh(I,le,ne,Ue),me=new tu(I,ue,le,ne),Dt=new eu(I,te,$),xe=new jh(K),he=new $u(g,re,se,Q,te,Ue,xe),ge=new dd(g,K),be=new td,Fe=new sd(Q,te),Se=new Gh(g,re,se,T,me,d,l),Ce=new od(g,me,te),Qe=new pd(I,ne,te,T),Ct=new Vh(I,Q,ne,te),$e=new Jh(I,Q,ne,te),ne.programs=he.programs,g.capabilities=te,g.extensions=Q,g.properties=K,g.renderLists=be,g.shadowMap=Ce,g.state=T,g.info=ne}_e();let ye=new eo(g,I);function Ye(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ve(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let U=ne.autoReset,ie=Ce.enabled,ae=Ce.autoUpdate,ce=Ce.needsUpdate,oe=Ce.type;_e(),ne.autoReset=U,Ce.enabled=ie,Ce.autoUpdate=ae,Ce.needsUpdate=ce,Ce.type=oe}function He(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ot(U){let ie=U.target;ie.removeEventListener("dispose",ot),function(ae){(function(ce){let oe=K.get(ce).programs;oe!==void 0&&(oe.forEach(function(ve){he.releaseProgram(ve)}),ce.isShaderMaterial&&he.releaseShaderCache(ce))})(ae),K.remove(ae)}(ie)}function ke(U,ie,ae){U.transparent===!0&&U.side===2&&U.forceSinglePass===!1?(U.side=yt,U.needsUpdate=!0,wr(U,ie,ae),U.side=On,U.needsUpdate=!0,wr(U,ie,ae),U.side=2):wr(U,ie,ae)}this.xr=ye,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let U=Q.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Q.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(U){U!==void 0&&(J=U,this.setSize(ee,Y,!1))},this.getSize=function(U){return U.set(ee,Y)},this.setSize=function(U,ie,ae=!0){ye.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ee=U,Y=ie,t.width=Math.floor(U*J),t.height=Math.floor(ie*J),ae===!0&&(t.style.width=U+"px",t.style.height=ie+"px"),this.setViewport(0,0,U,ie))},this.getDrawingBufferSize=function(U){return U.set(ee*J,Y*J).floor()},this.setDrawingBufferSize=function(U,ie,ae){ee=U,Y=ie,J=ae,t.width=Math.floor(U*ae),t.height=Math.floor(ie*ae),this.setViewport(0,0,U,ie)},this.getCurrentViewport=function(U){return U.copy(X)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,ie,ae,ce){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,ie,ae,ce),T.viewport(X.copy(q).multiplyScalar(J).floor())},this.getScissor=function(U){return U.copy(S)},this.setScissor=function(U,ie,ae,ce){U.isVector4?S.set(U.x,U.y,U.z,U.w):S.set(U,ie,ae,ce),T.scissor(M.copy(S).multiplyScalar(J).floor())},this.getScissorTest=function(){return z},this.setScissorTest=function(U){T.setScissorTest(z=U)},this.setOpaqueSort=function(U){Z=U},this.setTransparentSort=function(U){F=U},this.getClearColor=function(U){return U.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor.apply(Se,arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha.apply(Se,arguments)},this.clear=function(U=!0,ie=!0,ae=!0){let ce=0;if(U){let oe=!1;if(A!==null){let ve=A.texture.format;oe=ve===Pc||ve===Cc||ve===Rc}if(oe){let ve=A.texture.type,Ee=ve===$n||ve===In||ve===zo||ve===Qn||ve===Tc||ve===Ac,Ae=Se.getClearColor(),Ie=Se.getClearAlpha(),Ne=Ae.r,De=Ae.g,Oe=Ae.b;Ee?(p[0]=Ne,p[1]=De,p[2]=Oe,p[3]=Ie,I.clearBufferuiv(I.COLOR,0,p)):(f[0]=Ne,f[1]=De,f[2]=Oe,f[3]=Ie,I.clearBufferiv(I.COLOR,0,f))}else ce|=I.COLOR_BUFFER_BIT}ie&&(ce|=I.DEPTH_BUFFER_BIT),ae&&(ce|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",He,!1),be.dispose(),Fe.dispose(),K.dispose(),re.dispose(),se.dispose(),me.dispose(),Ue.dispose(),Qe.dispose(),he.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",nt),ye.removeEventListener("sessionend",gt),k&&(k.dispose(),k=null),st.stop()},this.renderBufferDirect=function(U,ie,ae,ce,oe,ve){ie===null&&(ie=B);let Ee=oe.isMesh&&oe.matrixWorld.determinant()<0,Ae=function(ht,Ot,Pt,Be,Ge){Ot.isScene!==!0&&(Ot=B),$.resetTextureUnits();let Vi=Ot.fog,Wa=Be.isMeshStandardMaterial?Ot.environment:null,rh=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bn,Tr=(Be.isMeshStandardMaterial?se:re).get(Be.envMap||Wa),ah=Be.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,sh=!!Pt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),oh=!!Pt.morphAttributes.position,lh=!!Pt.morphAttributes.normal,ch=!!Pt.morphAttributes.color,jo=Un;Be.toneMapped&&(A!==null&&A.isXRRenderTarget!==!0||(jo=g.toneMapping));let Xo=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,hh=Xo!==void 0?Xo.length:0,We=K.get(Be),uh=m.state.lights;if(y===!0&&(P===!0||ht!==H)){let Bt=ht===H&&Be.id===O;xe.setState(Be,ht,Bt)}let Vt=!1;Be.version===We.__version?We.needsLights&&We.lightsStateVersion!==uh.state.version||We.outputColorSpace!==rh||Ge.isBatchedMesh&&We.batching===!1?Vt=!0:Ge.isBatchedMesh||We.batching!==!0?Ge.isInstancedMesh&&We.instancing===!1?Vt=!0:Ge.isInstancedMesh||We.instancing!==!0?Ge.isSkinnedMesh&&We.skinning===!1?Vt=!0:Ge.isSkinnedMesh||We.skinning!==!0?Ge.isInstancedMesh&&We.instancingColor===!0&&Ge.instanceColor===null||Ge.isInstancedMesh&&We.instancingColor===!1&&Ge.instanceColor!==null||We.envMap!==Tr||Be.fog===!0&&We.fog!==Vi?Vt=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===xe.numPlanes&&We.numIntersection===xe.numIntersection?(We.vertexAlphas!==ah||We.vertexTangents!==sh||We.morphTargets!==oh||We.morphNormals!==lh||We.morphColors!==ch||We.toneMapping!==jo||te.isWebGL2===!0&&We.morphTargetsCount!==hh)&&(Vt=!0):Vt=!0:Vt=!0:Vt=!0:Vt=!0:(Vt=!0,We.__version=Be.version);let kn=We.currentProgram;Vt===!0&&(kn=wr(Be,Ot,Ge));let qo=!1,Wi=!1,ja=!1,vt=kn.getUniforms(),Vn=We.uniforms;if(T.useProgram(kn.program)&&(qo=!0,Wi=!0,ja=!0),Be.id!==O&&(O=Be.id,Wi=!0),qo||H!==ht){vt.setValue(I,"projectionMatrix",ht.projectionMatrix),vt.setValue(I,"viewMatrix",ht.matrixWorldInverse);let Bt=vt.map.cameraPosition;Bt!==void 0&&Bt.setValue(I,D.setFromMatrixPosition(ht.matrixWorld)),te.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(ht.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&vt.setValue(I,"isOrthographic",ht.isOrthographicCamera===!0),H!==ht&&(H=ht,Wi=!0,ja=!0)}if(Ge.isSkinnedMesh){vt.setOptional(I,Ge,"bindMatrix"),vt.setOptional(I,Ge,"bindMatrixInverse");let Bt=Ge.skeleton;Bt&&(te.floatVertexTextures?(Bt.boneTexture===null&&Bt.computeBoneTexture(),vt.setValue(I,"boneTexture",Bt.boneTexture,$)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ge.isBatchedMesh&&(vt.setOptional(I,Ge,"batchingTexture"),vt.setValue(I,"batchingTexture",Ge._matricesTexture,$));let Xa=Pt.morphAttributes;(Xa.position!==void 0||Xa.normal!==void 0||Xa.color!==void 0&&te.isWebGL2===!0)&&Dt.update(Ge,Pt,kn),(Wi||We.receiveShadow!==Ge.receiveShadow)&&(We.receiveShadow=Ge.receiveShadow,vt.setValue(I,"receiveShadow",Ge.receiveShadow)),Be.isMeshGouraudMaterial&&Be.envMap!==null&&(Vn.envMap.value=Tr,Vn.flipEnvMap.value=Tr.isCubeTexture&&Tr.isRenderTargetTexture===!1?-1:1),Wi&&(vt.setValue(I,"toneMappingExposure",g.toneMappingExposure),We.needsLights&&(Wt=ja,(nn=Vn).ambientLightColor.needsUpdate=Wt,nn.lightProbe.needsUpdate=Wt,nn.directionalLights.needsUpdate=Wt,nn.directionalLightShadows.needsUpdate=Wt,nn.pointLights.needsUpdate=Wt,nn.pointLightShadows.needsUpdate=Wt,nn.spotLights.needsUpdate=Wt,nn.spotLightShadows.needsUpdate=Wt,nn.rectAreaLights.needsUpdate=Wt,nn.hemisphereLights.needsUpdate=Wt),Vi&&Be.fog===!0&&ge.refreshFogUniforms(Vn,Vi),ge.refreshMaterialUniforms(Vn,Be,J,Y,k),Ci.upload(I,Vo(We),Vn,$));var nn,Wt;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(Ci.upload(I,Vo(We),Vn,$),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&vt.setValue(I,"center",Ge.center),vt.setValue(I,"modelViewMatrix",Ge.modelViewMatrix),vt.setValue(I,"normalMatrix",Ge.normalMatrix),vt.setValue(I,"modelMatrix",Ge.matrixWorld),Be.isShaderMaterial||Be.isRawShaderMaterial){let Bt=Be.uniformsGroups;for(let qa=0,dh=Bt.length;qa<dh;qa++)if(te.isWebGL2){let Yo=Bt[qa];Qe.update(Yo,kn),Qe.bind(Yo,kn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return kn}(U,ie,ae,ce,oe);T.setMaterial(ce,Ee);let Ie=ae.index,Ne=1;if(ce.wireframe===!0){if(Ie=ue.getWireframeAttribute(ae),Ie===void 0)return;Ne=2}let De=ae.drawRange,Oe=ae.attributes.position,it=De.start*Ne,kt=(De.start+De.count)*Ne;ve!==null&&(it=Math.max(it,ve.start*Ne),kt=Math.min(kt,(ve.start+ve.count)*Ne)),Ie!==null?(it=Math.max(it,0),kt=Math.min(kt,Ie.count)):Oe!=null&&(it=Math.max(it,0),kt=Math.min(kt,Oe.count));let un=kt-it;if(un<0||un===1/0)return;let Gn;Ue.setup(oe,ce,Ae,ae,Ie);let rt=Ct;if(Ie!==null&&(Gn=le.get(Ie),rt=$e,rt.setIndex(Gn)),oe.isMesh)ce.wireframe===!0?(T.setLineWidth(ce.wireframeLinewidth*j()),rt.setMode(I.LINES)):rt.setMode(I.TRIANGLES);else if(oe.isLine){let ht=ce.linewidth;ht===void 0&&(ht=1),T.setLineWidth(ht*j()),oe.isLineSegments?rt.setMode(I.LINES):oe.isLineLoop?rt.setMode(I.LINE_LOOP):rt.setMode(I.LINE_STRIP)}else oe.isPoints?rt.setMode(I.POINTS):oe.isSprite&&rt.setMode(I.TRIANGLES);if(oe.isBatchedMesh)rt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else if(oe.isInstancedMesh)rt.renderInstances(it,un,oe.count);else if(ae.isInstancedBufferGeometry){let ht=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ot=Math.min(ae.instanceCount,ht);rt.renderInstances(it,un,Ot)}else rt.render(it,un)},this.compile=function(U,ie,ae=null){ae===null&&(ae=U),m=Fe.get(ae),m.init(),x.push(m),ae.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ie.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),U!==ae&&U.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ie.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),m.setupLights(g._useLegacyLights);let ce=new Set;return U.traverse(function(oe){let ve=oe.material;if(ve)if(Array.isArray(ve))for(let Ee=0;Ee<ve.length;Ee++){let Ae=ve[Ee];ke(Ae,ae,oe),ce.add(Ae)}else ke(ve,ae,oe),ce.add(ve)}),x.pop(),m=null,ce},this.compileAsync=function(U,ie,ae=null){let ce=this.compile(U,ie,ae);return new Promise(oe=>{function ve(){ce.forEach(function(Ee){K.get(Ee).currentProgram.isReady()&&ce.delete(Ee)}),ce.size!==0?setTimeout(ve,10):oe(U)}Q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Xe=null;function nt(){st.stop()}function gt(){st.start()}let st=new Dc;function St(U,ie,ae,ce){if(U.visible===!1)return;if(U.layers.test(ie.layers)){if(U.isGroup)ae=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(ie);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||_.intersectsSprite(U)){ce&&D.setFromMatrixPosition(U.matrixWorld).applyMatrix4(L);let ve=me.update(U),Ee=U.material;Ee.visible&&v.push(U,ve,Ee,ae,D.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||_.intersectsObject(U))){let ve=me.update(U),Ee=U.material;if(ce&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),D.copy(U.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),D.copy(ve.boundingSphere.center)),D.applyMatrix4(U.matrixWorld).applyMatrix4(L)),Array.isArray(Ee)){let Ae=ve.groups;for(let Ie=0,Ne=Ae.length;Ie<Ne;Ie++){let De=Ae[Ie],Oe=Ee[De.materialIndex];Oe&&Oe.visible&&v.push(U,ve,Oe,ae,D.z,De)}}else Ee.visible&&v.push(U,ve,Ee,ae,D.z,null)}}let oe=U.children;for(let ve=0,Ee=oe.length;ve<Ee;ve++)St(oe[ve],ie,ae,ce)}function Et(U,ie,ae,ce){let oe=U.opaque,ve=U.transmissive,Ee=U.transparent;m.setupLightsView(ae),y===!0&&xe.setGlobalState(g.clippingPlanes,ae),ve.length>0&&function(Ae,Ie,Ne,De){if((Ne.isScene===!0?Ne.overrideMaterial:null)!==null)return;let it=te.isWebGL2;k===null&&(k=new Sn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?or:$n,minFilter:oa,samples:it?4:0})),g.getDrawingBufferSize(W),it?k.setSize(W.x,W.y):k.setSize(Hs(W.x),Hs(W.y));let kt=g.getRenderTarget();g.setRenderTarget(k),g.getClearColor(G),V=g.getClearAlpha(),V<1&&g.setClearColor(16777215,.5),g.clear();let un=g.toneMapping;g.toneMapping=Un,tn(Ae,Ne,De),$.updateMultisampleRenderTarget(k),$.updateRenderTargetMipmap(k);let Gn=!1;for(let rt=0,ht=Ie.length;rt<ht;rt++){let Ot=Ie[rt],Pt=Ot.object,Be=Ot.geometry,Ge=Ot.material,Vi=Ot.group;if(Ge.side===2&&Pt.layers.test(De.layers)){let Wa=Ge.side;Ge.side=yt,Ge.needsUpdate=!0,Er(Pt,Ne,De,Be,Ge,Vi),Ge.side=Wa,Ge.needsUpdate=!0,Gn=!0}}Gn===!0&&($.updateMultisampleRenderTarget(k),$.updateRenderTargetMipmap(k)),g.setRenderTarget(kt),g.setClearColor(G,V),g.toneMapping=un}(oe,ve,ie,ae),ce&&T.viewport(X.copy(ce)),oe.length>0&&tn(oe,ie,ae),ve.length>0&&tn(ve,ie,ae),Ee.length>0&&tn(Ee,ie,ae),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function tn(U,ie,ae){let ce=ie.isScene===!0?ie.overrideMaterial:null;for(let oe=0,ve=U.length;oe<ve;oe++){let Ee=U[oe],Ae=Ee.object,Ie=Ee.geometry,Ne=ce===null?Ee.material:ce,De=Ee.group;Ae.layers.test(ae.layers)&&Er(Ae,ie,ae,Ie,Ne,De)}}function Er(U,ie,ae,ce,oe,ve){U.onBeforeRender(g,ie,ae,ce,oe,ve),U.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),oe.onBeforeRender(g,ie,ae,ce,U,ve),oe.transparent===!0&&oe.side===2&&oe.forceSinglePass===!1?(oe.side=yt,oe.needsUpdate=!0,g.renderBufferDirect(ae,ie,ce,oe,U,ve),oe.side=On,oe.needsUpdate=!0,g.renderBufferDirect(ae,ie,ce,oe,U,ve),oe.side=2):g.renderBufferDirect(ae,ie,ce,oe,U,ve),U.onAfterRender(g,ie,ae,ce,oe,ve)}function wr(U,ie,ae){ie.isScene!==!0&&(ie=B);let ce=K.get(U),oe=m.state.lights,ve=m.state.shadowsArray,Ee=oe.state.version,Ae=he.getParameters(U,oe.state,ve,ie,ae),Ie=he.getProgramCacheKey(Ae),Ne=ce.programs;ce.environment=U.isMeshStandardMaterial?ie.environment:null,ce.fog=ie.fog,ce.envMap=(U.isMeshStandardMaterial?se:re).get(U.envMap||ce.environment),Ne===void 0&&(U.addEventListener("dispose",ot),Ne=new Map,ce.programs=Ne);let De=Ne.get(Ie);if(De!==void 0){if(ce.currentProgram===De&&ce.lightsStateVersion===Ee)return Wo(U,Ae),De}else Ae.uniforms=he.getUniforms(U),U.onBuild(ae,Ae,g),U.onBeforeCompile(Ae,g),De=he.acquireProgram(Ae,Ie),Ne.set(Ie,De),ce.uniforms=Ae.uniforms;let Oe=ce.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Oe.clippingPlanes=xe.uniform),Wo(U,Ae),ce.needsLights=function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||it.isShaderMaterial&&it.lights===!0}(U),ce.lightsStateVersion=Ee,ce.needsLights&&(Oe.ambientLightColor.value=oe.state.ambient,Oe.lightProbe.value=oe.state.probe,Oe.directionalLights.value=oe.state.directional,Oe.directionalLightShadows.value=oe.state.directionalShadow,Oe.spotLights.value=oe.state.spot,Oe.spotLightShadows.value=oe.state.spotShadow,Oe.rectAreaLights.value=oe.state.rectArea,Oe.ltc_1.value=oe.state.rectAreaLTC1,Oe.ltc_2.value=oe.state.rectAreaLTC2,Oe.pointLights.value=oe.state.point,Oe.pointLightShadows.value=oe.state.pointShadow,Oe.hemisphereLights.value=oe.state.hemi,Oe.directionalShadowMap.value=oe.state.directionalShadowMap,Oe.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Oe.spotShadowMap.value=oe.state.spotShadowMap,Oe.spotLightMatrix.value=oe.state.spotLightMatrix,Oe.spotLightMap.value=oe.state.spotLightMap,Oe.pointShadowMap.value=oe.state.pointShadowMap,Oe.pointShadowMatrix.value=oe.state.pointShadowMatrix),ce.currentProgram=De,ce.uniformsList=null,De}function Vo(U){if(U.uniformsList===null){let ie=U.currentProgram.getUniforms();U.uniformsList=Ci.seqWithValue(ie.seq,U.uniforms)}return U.uniformsList}function Wo(U,ie){let ae=K.get(U);ae.outputColorSpace=ie.outputColorSpace,ae.batching=ie.batching,ae.instancing=ie.instancing,ae.instancingColor=ie.instancingColor,ae.skinning=ie.skinning,ae.morphTargets=ie.morphTargets,ae.morphNormals=ie.morphNormals,ae.morphColors=ie.morphColors,ae.morphTargetsCount=ie.morphTargetsCount,ae.numClippingPlanes=ie.numClippingPlanes,ae.numIntersection=ie.numClipIntersection,ae.vertexAlphas=ie.vertexAlphas,ae.vertexTangents=ie.vertexTangents,ae.toneMapping=ie.toneMapping}st.setAnimationLoop(function(U){Xe&&Xe(U)}),typeof self!="undefined"&&st.setContext(self),this.setAnimationLoop=function(U){Xe=U,ye.setAnimationLoop(U),U===null?st.stop():st.start()},ye.addEventListener("sessionstart",nt),ye.addEventListener("sessionend",gt),this.render=function(U,ie){if(ie!==void 0&&ie.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(ie),ie=ye.getCamera()),U.isScene===!0&&U.onBeforeRender(g,U,ie,A),m=Fe.get(U,x.length),m.init(),x.push(m),L.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),_.setFromProjectionMatrix(L),P=this.localClippingEnabled,y=xe.init(this.clippingPlanes,P),v=be.get(U,E.length),v.init(),E.push(v),St(U,ie,0,g.sortObjects),v.finish(),g.sortObjects===!0&&v.sort(Z,F),this.info.render.frame++,y===!0&&xe.beginShadows();let ae=m.state.shadowsArray;if(Ce.render(ae,U,ie),y===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Se.render(v,U),m.setupLights(g._useLegacyLights),ie.isArrayCamera){let ce=ie.cameras;for(let oe=0,ve=ce.length;oe<ve;oe++){let Ee=ce[oe];Et(v,U,Ee,Ee.viewport)}}else Et(v,U,ie);A!==null&&($.updateMultisampleRenderTarget(A),$.updateRenderTargetMipmap(A)),U.isScene===!0&&U.onAfterRender(g,U,ie),Ue.resetDefaultState(),O=-1,H=null,x.pop(),m=x.length>0?x[x.length-1]:null,E.pop(),v=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(U,ie,ae){K.get(U.texture).__webglTexture=ie,K.get(U.depthTexture).__webglTexture=ae;let ce=K.get(U);ce.__hasExternalTextures=!0,ce.__hasExternalTextures&&(ce.__autoAllocateDepthBuffer=ae===void 0,ce.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(U,ie){let ae=K.get(U);ae.__webglFramebuffer=ie,ae.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(U,ie=0,ae=0){A=U,b=ie,w=ae;let ce=!0,oe=null,ve=!1,Ee=!1;if(U){let Ae=K.get(U);Ae.__useDefaultFramebuffer!==void 0?(T.bindFramebuffer(I.FRAMEBUFFER,null),ce=!1):Ae.__webglFramebuffer===void 0?$.setupRenderTarget(U):Ae.__hasExternalTextures&&$.rebindTextures(U,K.get(U.texture).__webglTexture,K.get(U.depthTexture).__webglTexture);let Ie=U.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ee=!0);let Ne=K.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(oe=Array.isArray(Ne[ie])?Ne[ie][ae]:Ne[ie],ve=!0):oe=te.isWebGL2&&U.samples>0&&$.useMultisampledRTT(U)===!1?K.get(U).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[ae]:Ne,X.copy(U.viewport),M.copy(U.scissor),R=U.scissorTest}else X.copy(q).multiplyScalar(J).floor(),M.copy(S).multiplyScalar(J).floor(),R=z;if(T.bindFramebuffer(I.FRAMEBUFFER,oe)&&te.drawBuffers&&ce&&T.drawBuffers(U,oe),T.viewport(X),T.scissor(M),T.setScissorTest(R),ve){let Ae=K.get(U.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ae.__webglTexture,ae)}else if(Ee){let Ae=K.get(U.texture),Ie=ie||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.__webglTexture,ae||0,Ie)}O=-1},this.readRenderTargetPixels=function(U,ie,ae,ce,oe,ve,Ee){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=K.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae){T.bindFramebuffer(I.FRAMEBUFFER,Ae);try{let Ie=U.texture,Ne=Ie.format,De=Ie.type;if(Ne!==an&&je.convert(Ne)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Oe=De===or&&(Q.has("EXT_color_buffer_half_float")||te.isWebGL2&&Q.has("EXT_color_buffer_float"));if(!(De===$n||je.convert(De)===I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)||De===zn&&(te.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float"))||Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ie>=0&&ie<=U.width-ce&&ae>=0&&ae<=U.height-oe&&I.readPixels(ie,ae,ce,oe,je.convert(Ne),je.convert(De),ve)}finally{let Ie=A!==null?K.get(A).__webglFramebuffer:null;T.bindFramebuffer(I.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(U,ie,ae=0){let ce=Math.pow(2,-ae),oe=Math.floor(ie.image.width*ce),ve=Math.floor(ie.image.height*ce);$.setTexture2D(ie,0),I.copyTexSubImage2D(I.TEXTURE_2D,ae,0,0,U.x,U.y,oe,ve),T.unbindTexture()},this.copyTextureToTexture=function(U,ie,ae,ce=0){let oe=ie.image.width,ve=ie.image.height,Ee=je.convert(ae.format),Ae=je.convert(ae.type);$.setTexture2D(ae,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ae.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ae.unpackAlignment),ie.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ce,U.x,U.y,oe,ve,Ee,Ae,ie.image.data):ie.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ce,U.x,U.y,ie.mipmaps[0].width,ie.mipmaps[0].height,Ee,ie.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,ce,U.x,U.y,Ee,Ae,ie.image),ce===0&&ae.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),T.unbindTexture()},this.copyTextureToTexture3D=function(U,ie,ae,ce,oe=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ve=U.max.x-U.min.x+1,Ee=U.max.y-U.min.y+1,Ae=U.max.z-U.min.z+1,Ie=je.convert(ce.format),Ne=je.convert(ce.type),De;if(ce.isData3DTexture)$.setTexture3D(ce,0),De=I.TEXTURE_3D;else{if(!ce.isDataArrayTexture&&!ce.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");$.setTexture2DArray(ce,0),De=I.TEXTURE_2D_ARRAY}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,ce.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,ce.unpackAlignment);let Oe=I.getParameter(I.UNPACK_ROW_LENGTH),it=I.getParameter(I.UNPACK_IMAGE_HEIGHT),kt=I.getParameter(I.UNPACK_SKIP_PIXELS),un=I.getParameter(I.UNPACK_SKIP_ROWS),Gn=I.getParameter(I.UNPACK_SKIP_IMAGES),rt=ae.isCompressedTexture?ae.mipmaps[oe]:ae.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,rt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,rt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,U.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,U.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,U.min.z),ae.isDataTexture||ae.isData3DTexture?I.texSubImage3D(De,oe,ie.x,ie.y,ie.z,ve,Ee,Ae,Ie,Ne,rt.data):ae.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(De,oe,ie.x,ie.y,ie.z,ve,Ee,Ae,Ie,rt.data)):I.texSubImage3D(De,oe,ie.x,ie.y,ie.z,ve,Ee,Ae,Ie,Ne,rt),I.pixelStorei(I.UNPACK_ROW_LENGTH,Oe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,it),I.pixelStorei(I.UNPACK_SKIP_PIXELS,kt),I.pixelStorei(I.UNPACK_SKIP_ROWS,un),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gn),oe===0&&ce.generateMipmaps&&I.generateMipmap(De),T.unbindTexture()},this.initTexture=function(U){U.isCubeTexture?$.setTextureCube(U,0):U.isData3DTexture?$.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?$.setTexture2DArray(U,0):$.setTexture2D(U,0),T.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,T.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===No?"display-p3":"srgb",t.unpackColorSpace=qe.workingColorSpace===Ga?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===tt?ti:Ic}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ti?tt:bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},to=class extends cr{};to.prototype.isWebGL1Renderer=!0;var Ta=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Pe(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Aa=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Os,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,a=this.stride;n<a;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},wt=new N,hr=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}setX(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ze(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),i=Ze(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),i=Ze(i,this.array),n=Ze(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ze(t,this.array),i=Ze(i,this.array),n=Ze(n,this.array),a=Ze(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ur=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bi,Ji=new N,Si=new N,Ei=new N,wi=new de,Ki=new de,kc=new Re,Zr=new N,$i=new N,Jr=new N,cc=new de,Es=new de,hc=new de,Ca=class extends Mt{constructor(e=new ur){if(super(),this.isSprite=!0,this.type="Sprite",bi===void 0){bi=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ra(t,5);bi.setIndex([0,1,2,0,2,3]),bi.setAttribute("position",new hr(i,3,0,!1)),bi.setAttribute("uv",new hr(i,2,3,!1))}this.geometry=bi,this.material=e,this.center=new de(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Si.setFromMatrixScale(this.matrixWorld),kc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ei.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Si.multiplyScalar(-Ei.z);let i=this.material.rotation,n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));let s=this.center;Kr(Zr.set(-.5,-.5,0),Ei,s,Si,n,a),Kr($i.set(.5,-.5,0),Ei,s,Si,n,a),Kr(Jr.set(.5,.5,0),Ei,s,Si,n,a),cc.set(0,0),Es.set(1,0),hc.set(1,1);let o=e.ray.intersectTriangle(Zr,$i,Jr,!1,Ji);if(o===null&&(Kr($i.set(-.5,.5,0),Ei,s,Si,n,a),Es.set(0,1),o=e.ray.intersectTriangle(Zr,Jr,$i,!1,Ji),o===null))return;let l=e.ray.origin.distanceTo(Ji);l<e.near||l>e.far||t.push({distance:l,point:Ji.clone(),uv:Nn.getInterpolation(Ji,Zr,$i,Jr,cc,Es,hc,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Kr(r,e,t,i,n,a){wi.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(Ki.x=a*wi.x-n*wi.y,Ki.y=n*wi.x+a*wi.y):Ki.copy(wi),r.copy(e),r.x+=Ki.x,r.y+=Ki.y,r.applyMatrix4(kc)}var Vd=new N,Wd=new N;var jd=new N,Xd=new ct,qd=new ct,Yd=new N,Zd=new Re,Jd=new N,Kd=new $t,$d=new Re,Qd=new Ni;var ep=new Re,tp=new Re;var dr=class extends bt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ti=new Re,uc=new Re,$r=[],dc=new Kt,md=new Re,Qi=new Me,er=new $t,Pa=class extends Me{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,md)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ti),dc.copy(e.boundingBox).applyMatrix4(Ti),this.boundingBox.union(dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ti),er.copy(e.boundingSphere).applyMatrix4(Ti),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Qi.geometry=this.geometry,Qi.material=this.material,Qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),e.ray.intersectsSphere(er)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Ti),uc.multiplyMatrices(i,Ti),Qi.matrixWorld=uc,Qi.raycast(e,$r);for(let s=0,o=$r.length;s<o;s++){let l=$r[s];l.instanceId=a,l.object=this,t.push(l)}$r.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var no=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];n.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var np=new Re,ip=new Re,rp=new Re,ap=new Re,sp=new Di,op=new Kt,lp=new $t,cp=new N,hp=new no,up=new Me;var dp=new N,pp=new N,mp=new Re,fp=new Ni,gp=new $t;var vp=new N,xp=new N;var _p=new Re,yp=new Ni,Mp=new $t,bp=new N;var Hn=class extends Ht{constructor(e,t,i,n,a,s,o,l,c){super(e,t,i,n,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(n),t.push(a),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-s,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===s)return n/(a-1);let h=i[n];return(n+(s-h)/(i[n+1]-h))/(a-1)}getTangent(e,t){let n=e-1e-4,a=e+1e-4;n<0&&(n=0),a>1&&(a=1);let s=this.getPoint(n),o=this.getPoint(a),l=t||(s.isVector2?new de:new N);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,n=[],a=[],s=[],o=new N,l=new Re;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new N)}a[0]=new N,s[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),s[0].crossVectors(n[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(mt(n[p-1].dot(n[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(n[p],a[p])}if(t===!0){let p=Math.acos(mt(a[0].dot(a[e]),-1,1));p/=e,n[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),s[f].crossVectors(n[f],a[f])}return{tangents:n,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends Gt{constructor(e=0,t=0,i=1,n=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new de,n=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(a=s?0:n),this.aClockwise!==!0||s||(a===n?a=-n:a-=n);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},io=class extends pr{constructor(e,t,i,n,a,s){super(e,t,i,i,n,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Do(){let r=0,e=0,t=0,i=0;function n(a,s,o,l){r=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){n(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,u){let d=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,n(s,o,d,p)},calc:function(a){let s=a*a;return r+e*a+t*s+i*(s*a)}}}var Qr=new N,ws=new Do,Ts=new Do,As=new Do,ro=class extends Gt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new N){let i=t,n=this.points,a=n.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=n[(c-1)%a]:(Qr.subVectors(n[0],n[1]).add(n[0]),o=Qr);let u=n[c%a],d=n[(c+1)%a];if(this.closed||c+2<a?l=n[(c+2)%a]:(Qr.subVectors(n[a-1],n[a-2]).add(n[a-1]),l=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),ws.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),Ts.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),As.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(ws.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ts.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),As.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(ws.calc(h),Ts.calc(h),As.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new N().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pc(r,e,t,i,n){let a=.5*(i-e),s=.5*(n-t),o=r*r;return(2*t-2*i+a+s)*(r*o)+(-3*t+3*i-2*a-s)*o+a*r+t}function ir(r,e,t,i){return function(n,a){let s=1-n;return s*s*a}(r,e)+function(n,a){return 2*(1-n)*n*a}(r,t)+function(n,a){return n*n*a}(r,i)}function rr(r,e,t,i,n){return function(a,s){let o=1-a;return o*o*o*s}(r,e)+function(a,s){let o=1-a;return 3*o*o*a*s}(r,t)+function(a,s){return 3*(1-a)*a*a*s}(r,i)+function(a,s){return a*a*a*s}(r,n)}var La=class extends Gt{constructor(e=new de,t=new de,i=new de,n=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new de){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(rr(e,n.x,a.x,s.x,o.x),rr(e,n.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ao=class extends Gt{constructor(e=new N,t=new N,i=new N,n=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new N){let i=t,n=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(rr(e,n.x,a.x,s.x,o.x),rr(e,n.y,a.y,s.y,o.y),rr(e,n.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Gt{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Gt{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Gt{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(ir(e,n.x,a.x,s.x),ir(e,n.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Gt{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,n=this.v0,a=this.v1,s=this.v2;return i.set(ir(e,n.x,a.x,s.x),ir(e,n.y,a.y,s.y),ir(e,n.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Gt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,n=this.points,a=(n.length-1)*e,s=Math.floor(a),o=a-s,l=n[s===0?s:s-1],c=n[s],h=n[s>n.length-2?n.length-1:s+1],u=n[s>n.length-3?n.length-1:s+2];return i.set(pc(o,l.x,c.x,h.x,u.x),pc(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new de().fromArray(n))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:ro,CubicBezierCurve:La,CubicBezierCurve3:ao,EllipseCurve:pr,LineCurve:Ia,LineCurve3:so,QuadraticBezierCurve:za,QuadraticBezierCurve3:Na,SplineCurve:Ua}),oo=class extends Gt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),a=0;for(;a<n.length;){if(n[a]>=i){let s=n[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,a=this.curves;n<a.length;n++){let s=a[n],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Da[n.type]().fromJSON(n))}return this}},mr=class extends oo{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ia(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let a=new za(this.currentPoint.clone(),new de(e,t),new de(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,a,s){let o=new La(this.currentPoint.clone(),new de(e,t),new de(i,n),new de(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,a,s),this}absarc(e,t,i,n,a,s){return this.absellipse(e,t,i,i,n,a,s),this}ellipse(e,t,i,n,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,a,s,o,l),this}absellipse(e,t,i,n,a,s,o,l){let c=new pr(e,t,i,n,a,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oa=class r extends Ke{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=mt(n,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,u=new N,d=new de,p=new N,f=new N,v=new N,m=0,E=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,E=e[x+1].y-e[x].y,p.x=1*E,p.y=-m,p.z=0*E,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,E=e[x+1].y-e[x].y,p.x=1*E,p.y=-m,p.z=0*E,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let g=i+x*h*n,C=Math.sin(g),b=Math.cos(g);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*C,u.y=e[w].y,u.z=e[w].x*b,s.push(u.x,u.y,u.z),d.x=x/t,d.y=w/(e.length-1),o.push(d.x,d.y);let A=l[3*w+0]*C,O=l[3*w+1],H=l[3*w+0]*b;c.push(A,O,H)}}for(let x=0;x<t;x++)for(let g=0;g<e.length-1;g++){let C=g+x*e.length,b=C,w=C+e.length,A=C+e.length+1,O=C+1;a.push(b,w,O),a.push(A,O,w)}this.setIndex(a),this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},lo=class r extends Oa{constructor(e=1,t=1,i=4,n=8){let a=new mr;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},fr=class r extends Ke{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new N,h=new de;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Lt=class r extends Ke{constructor(e=1,t=1,i=1,n=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],u=[],d=[],p=[],f=0,v=[],m=i/2,E=0;function x(g){let C=f,b=new de,w=new N,A=0,O=g===!0?e:t,H=g===!0?1:-1;for(let M=1;M<=n;M++)u.push(0,m*H,0),d.push(0,H,0),p.push(.5,.5),f++;let X=f;for(let M=0;M<=n;M++){let R=M/n*l+o,G=Math.cos(R),V=Math.sin(R);w.x=O*V,w.y=m*H,w.z=O*G,u.push(w.x,w.y,w.z),d.push(0,H,0),b.x=.5*G+.5,b.y=.5*V*H+.5,p.push(b.x,b.y),f++}for(let M=0;M<n;M++){let R=C+M,G=X+M;g===!0?h.push(G,G+1,R):h.push(G+1,G,R),A+=3}c.addGroup(E,A,g===!0?1:2),E+=A}(function(){let g=new N,C=new N,b=0,w=(t-e)/i;for(let A=0;A<=a;A++){let O=[],H=A/a,X=H*(t-e)+e;for(let M=0;M<=n;M++){let R=M/n,G=R*l+o,V=Math.sin(G),ee=Math.cos(G);C.x=X*V,C.y=-H*i+m,C.z=X*ee,u.push(C.x,C.y,C.z),g.set(V,w,ee).normalize(),d.push(g.x,g.y,g.z),p.push(R,1-H),O.push(f++)}v.push(O)}for(let A=0;A<n;A++)for(let O=0;O<a;O++){let H=v[O][A],X=v[O+1][A],M=v[O+1][A+1],R=v[O][A+1];h.push(H,X,R),h.push(X,M,R),b+=6}c.addGroup(E,b,0),E+=b})(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gr=class r extends Lt{constructor(e=1,t=1,i=32,n=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,n,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class r extends Ke{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let a=[],s=[];function o(d,p,f,v){let m=v+1,E=[];for(let x=0;x<=m;x++){E[x]=[];let g=d.clone().lerp(f,x/m),C=p.clone().lerp(f,x/m),b=m-x;for(let w=0;w<=b;w++)E[x][w]=w===0&&x===m?g:g.clone().lerp(C,w/b)}for(let x=0;x<m;x++)for(let g=0;g<2*(m-x)-1;g++){let C=Math.floor(g/2);g%2==0?(l(E[x][C+1]),l(E[x+1][C]),l(E[x][C])):(l(E[x][C+1]),l(E[x+1][C+1]),l(E[x+1][C]))}}function l(d){a.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(s[p]=d.x-1),f.x===0&&f.z===0&&(s[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new N,f=new N,v=new N;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(n),function(d){let p=new N;for(let f=0;f<a.length;f+=3)p.x=a[f+0],p.y=a[f+1],p.z=a[f+2],p.normalize().multiplyScalar(d),a[f+0]=p.x,a[f+1]=p.y,a[f+2]=p.z}(i),function(){let d=new N;for(let f=0;f<a.length;f+=3){d.x=a[f+0],d.y=a[f+1],d.z=a[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(v,1-m)}var p;(function(){let f=new N,v=new N,m=new N,E=new N,x=new de,g=new de,C=new de;for(let b=0,w=0;b<a.length;b+=9,w+=6){f.set(a[b+0],a[b+1],a[b+2]),v.set(a[b+3],a[b+4],a[b+5]),m.set(a[b+6],a[b+7],a[b+8]),x.set(s[w+0],s[w+1]),g.set(s[w+2],s[w+3]),C.set(s[w+4],s[w+5]),E.copy(f).add(v).add(m).divideScalar(3);let A=u(E);h(x,w+0,f,A),h(g,w+2,v,A),h(C,w+4,m,A)}})(),function(){for(let f=0;f<s.length;f+=6){let v=s[f+0],m=s[f+2],E=s[f+4],x=Math.max(v,m,E),g=Math.min(v,m,E);x>.9&&g<.1&&(v<.2&&(s[f+0]+=1),m<.2&&(s[f+2]+=1),E<.2&&(s[f+4]+=1))}}()}(),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(a.slice(),3)),this.setAttribute("uv",new Te(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},vr=class r extends ii{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ea=new N,ta=new N,Rs=new N,na=new Nn,co=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),a=Math.cos(sa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:E}=na;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),E.fromBufferAttribute(o,c[2]),na.getNormal(Rs),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(E.x*n)},${Math.round(E.y*n)},${Math.round(E.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let g=(x+1)%3,C=u[x],b=u[g],w=na[h[x]],A=na[h[g]],O=`${C}_${b}`,H=`${b}_${C}`;H in d&&d[H]?(Rs.dot(d[H].normal)<=a&&(p.push(w.x,w.y,w.z),p.push(A.x,A.y,A.z)),d[H]=null):O in d||(d[O]={index0:c[x],index1:c[g],normal:Rs.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];ea.fromBufferAttribute(o,v),ta.fromBufferAttribute(o,m),p.push(ea.x,ea.y,ea.z),p.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new Te(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ln=class extends mr{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new mr().fromJSON(n))}return this}},fd=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,a=mc(r,0,n,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,u,d,p;if(i&&(a=function(f,v,m,E){let x=[],g,C,b,w,A;for(g=0,C=v.length;g<C;g++)b=v[g]*E,w=g<C-1?v[g+1]*E:f.length,A=mc(f,b,w,E,!1),A===A.next&&(A.steiner=!0),x.push(Sd(A));for(x.sort(yd),g=0;g<x.length;g++)m=Md(x[g],m);return m}(r,e,a,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<n;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return xr(a,s,t,o,l,p,0),s};function mc(r,e,t,i,n){let a,s;if(n===function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(r,e,t,i)>0)for(a=e;a<t;a+=i)s=fc(a,r[a],r[a+1],s);else for(a=t-i;a>=e;a-=i)s=fc(a,r[a],r[a+1],s);return s&&Va(s,s.next)&&(yr(s),s=s.next),s}function ri(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Va(i,i.next)&&at(i.prev,i,i.next)!==0)i=i.next;else{if(yr(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function xr(r,e,t,i,n,a,s){if(!r)return;!s&&a&&function(h,u,d,p){let f=h;do f.z===0&&(f.z=ho(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(v){let m,E,x,g,C,b,w,A,O=1;do{for(E=v,v=null,C=null,b=0;E;){for(b++,x=E,w=0,m=0;m<O&&(w++,x=x.nextZ,x);m++);for(A=O;w>0||A>0&&x;)w!==0&&(A===0||!x||E.z<=x.z)?(g=E,E=E.nextZ,w--):(g=x,x=x.nextZ,A--),C?C.nextZ=g:v=g,g.prevZ=C,C=g;E=x}C.nextZ=null,O*=2}while(b>1)}(f)}(r,i,n,a);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,a?vd(r,i,n,a):gd(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),yr(r),r=l.next,c=l.next;else if((r=l)===c){s?s===1?xr(r=xd(ri(r),e,t),e,t,i,n,a,2):s===2&&_d(r,e,t,i,n,a):xr(ri(r),e,t,i,n,a,1);break}}function gd(r){let e=r.prev,t=r,i=r.next;if(at(e,t,i)>=0)return!1;let n=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=n<a?n<s?n:s:a<s?a:s,u=o<l?o<c?o:c:l<c?l:c,d=n>a?n>s?n:s:a>s?a:s,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ai(n,o,a,l,s,c,f.x,f.y)&&at(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function vd(r,e,t,i){let n=r.prev,a=r,s=r.next;if(at(n,a,s)>=0)return!1;let o=n.x,l=a.x,c=s.x,h=n.y,u=a.y,d=s.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,E=ho(p,f,e,t,i),x=ho(v,m,e,t,i),g=r.prevZ,C=r.nextZ;for(;g&&g.z>=E&&C&&C.z<=x;){if(g.x>=p&&g.x<=v&&g.y>=f&&g.y<=m&&g!==n&&g!==s&&Ai(o,h,l,u,c,d,g.x,g.y)&&at(g.prev,g,g.next)>=0||(g=g.prevZ,C.x>=p&&C.x<=v&&C.y>=f&&C.y<=m&&C!==n&&C!==s&&Ai(o,h,l,u,c,d,C.x,C.y)&&at(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;g&&g.z>=E;){if(g.x>=p&&g.x<=v&&g.y>=f&&g.y<=m&&g!==n&&g!==s&&Ai(o,h,l,u,c,d,g.x,g.y)&&at(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;C&&C.z<=x;){if(C.x>=p&&C.x<=v&&C.y>=f&&C.y<=m&&C!==n&&C!==s&&Ai(o,h,l,u,c,d,C.x,C.y)&&at(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function xd(r,e,t){let i=r;do{let n=i.prev,a=i.next.next;!Va(n,a)&&Vc(n,i,i.next,a)&&_r(n,a)&&_r(a,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),yr(i),yr(i.next),i=r=a),i=i.next}while(i!==r);return ri(i)}function _d(r,e,t,i,n,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Ed(s,o)){let l=Wc(s,o);return s=ri(s,s.next),l=ri(l,l.next),xr(s,e,t,i,n,a,0),void xr(l,e,t,i,n,a,0)}o=o.next}s=s.next}while(s!==r)}function yd(r,e){return r.x-e.x}function Md(r,e){let t=function(n,a){let s,o=a,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let u=s,d=s.x,p=s.y,f,v=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&Ai(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),_r(o,n)&&(f<v||f===v&&(o.x>s.x||o.x===s.x&&bd(s,o)))&&(s=o,v=f)),o=o.next;while(o!==u);return s}(r,e);if(!t)return e;let i=Wc(t,r);return ri(i,i.next),ri(t,t.next)}function bd(r,e){return at(r.prev,r,e.prev)<0&&at(e.next,r,r.next)<0}function ho(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Sd(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ai(r,e,t,i,n,a,s,o){return(n-s)*(e-o)>=(r-s)*(a-o)&&(r-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(n-s)*(i-o)}function Ed(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&Vc(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1}(r,e)&&(_r(r,e)&&_r(e,r)&&function(t,i){let n=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&s<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==t);return a}(r,e)&&(at(r.prev,r,e.prev)||at(r,e.prev,e))||Va(r,e)&&at(r.prev,r,r.next)>0&&at(e.prev,e,e.next)>0)}function at(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Va(r,e){return r.x===e.x&&r.y===e.y}function Vc(r,e,t,i){let n=ra(at(r,e,t)),a=ra(at(r,e,i)),s=ra(at(t,i,r)),o=ra(at(t,i,e));return n!==a&&s!==o||!(n!==0||!ia(r,t,e))||!(a!==0||!ia(r,i,e))||!(s!==0||!ia(t,r,i))||!(o!==0||!ia(t,e,i))}function ia(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ra(r){return r>0?1:r<0?-1:0}function _r(r,e){return at(r.prev,r,r.next)<0?at(r,e,r.next)>=0&&at(r,r.prev,e)>=0:at(r,e,r.prev)<0||at(r,r.next,e)<0}function Wc(r,e){let t=new uo(r.i,r.x,r.y),i=new uo(e.i,e.x,e.y),n=r.next,a=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function fc(r,e,t,i){let n=new uo(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function yr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function uo(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Dn=class r{static area(e){let t=e.length,i=0;for(let n=t-1,a=0;a<t;n=a++)i+=e[n].x*e[a].y-e[a].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],a=[];gc(e),vc(i,e);let s=e.length;t.forEach(gc);for(let l=0;l<t.length;l++)n.push(s),s+=t[l].length,vc(i,t[l]);let o=fd(i,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function gc(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function vc(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Tn=class r extends Ke{constructor(e=new ln([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,E=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:wd,g,C,b,w,A,O=!1;E&&(g=E.getSpacedPoints(h),O=!0,d=!1,C=E.computeFrenetFrames(h,!1),b=new N,w=new N,A=new N),d||(m=0,p=0,f=0,v=0);let H=o.extractPoints(c),X=H.shape,M=H.holes;if(!Dn.isClockWise(X)){X=X.reverse();for(let D=0,B=M.length;D<B;D++){let j=M[D];Dn.isClockWise(j)&&(M[D]=j.reverse())}}let R=Dn.triangulateShape(X,M),G=X;for(let D=0,B=M.length;D<B;D++){let j=M[D];X=X.concat(j)}function V(D,B,j){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(B,j)}let ee=X.length,Y=R.length;function J(D,B,j){let Q,te,T,ne=D.x-B.x,K=D.y-B.y,$=j.x-D.x,re=j.y-D.y,se=ne*ne+K*K,le=ne*re-K*$;if(Math.abs(le)>Number.EPSILON){let ue=Math.sqrt(se),me=Math.sqrt($*$+re*re),he=B.x-K/ue,ge=B.y+ne/ue,be=((j.x-re/me-he)*re-(j.y+$/me-ge)*$)/(ne*re-K*$);Q=he+ne*be-D.x,te=ge+K*be-D.y;let Fe=Q*Q+te*te;if(Fe<=2)return new de(Q,te);T=Math.sqrt(Fe/2)}else{let ue=!1;ne>Number.EPSILON?$>Number.EPSILON&&(ue=!0):ne<-Number.EPSILON?$<-Number.EPSILON&&(ue=!0):Math.sign(K)===Math.sign(re)&&(ue=!0),ue?(Q=-K,te=ne,T=Math.sqrt(se)):(Q=ne,te=K,T=Math.sqrt(se/2))}return new de(Q/T,te/T)}let Z=[];for(let D=0,B=G.length,j=B-1,Q=D+1;D<B;D++,j++,Q++)j===B&&(j=0),Q===B&&(Q=0),Z[D]=J(G[D],G[j],G[Q]);let F=[],q,S=Z.concat();for(let D=0,B=M.length;D<B;D++){let j=M[D];q=[];for(let Q=0,te=j.length,T=te-1,ne=Q+1;Q<te;Q++,T++,ne++)T===te&&(T=0),ne===te&&(ne=0),q[Q]=J(j[Q],j[T],j[ne]);F.push(q),S=S.concat(q)}for(let D=0;D<m;D++){let B=D/m,j=p*Math.cos(B*Math.PI/2),Q=f*Math.sin(B*Math.PI/2)+v;for(let te=0,T=G.length;te<T;te++){let ne=V(G[te],Z[te],Q);y(ne.x,ne.y,-j)}for(let te=0,T=M.length;te<T;te++){let ne=M[te];q=F[te];for(let K=0,$=ne.length;K<$;K++){let re=V(ne[K],q[K],Q);y(re.x,re.y,-j)}}}let z=f+v;for(let D=0;D<ee;D++){let B=d?V(X[D],S[D],z):X[D];O?(w.copy(C.normals[0]).multiplyScalar(B.x),b.copy(C.binormals[0]).multiplyScalar(B.y),A.copy(g[0]).add(w).add(b),y(A.x,A.y,A.z)):y(B.x,B.y,0)}for(let D=1;D<=h;D++)for(let B=0;B<ee;B++){let j=d?V(X[B],S[B],z):X[B];O?(w.copy(C.normals[D]).multiplyScalar(j.x),b.copy(C.binormals[D]).multiplyScalar(j.y),A.copy(g[D]).add(w).add(b),y(A.x,A.y,A.z)):y(j.x,j.y,u/h*D)}for(let D=m-1;D>=0;D--){let B=D/m,j=p*Math.cos(B*Math.PI/2),Q=f*Math.sin(B*Math.PI/2)+v;for(let te=0,T=G.length;te<T;te++){let ne=V(G[te],Z[te],Q);y(ne.x,ne.y,u+j)}for(let te=0,T=M.length;te<T;te++){let ne=M[te];q=F[te];for(let K=0,$=ne.length;K<$;K++){let re=V(ne[K],q[K],Q);O?y(re.x,re.y+g[h-1].y,g[h-1].x+j):y(re.x,re.y,u+j)}}}function _(D,B){let j=D.length;for(;--j>=0;){let Q=j,te=j-1;te<0&&(te=D.length-1);for(let T=0,ne=h+2*m;T<ne;T++){let K=ee*T,$=ee*(T+1);k(B+Q+K,B+te+K,B+te+$,B+Q+$)}}}function y(D,B,j){l.push(D),l.push(B),l.push(j)}function P(D,B,j){L(D),L(B),L(j);let Q=n.length/3,te=x.generateTopUV(i,n,Q-3,Q-2,Q-1);W(te[0]),W(te[1]),W(te[2])}function k(D,B,j,Q){L(D),L(B),L(Q),L(B),L(j),L(Q);let te=n.length/3,T=x.generateSideWallUV(i,n,te-6,te-3,te-2,te-1);W(T[0]),W(T[1]),W(T[3]),W(T[1]),W(T[2]),W(T[3])}function L(D){n.push(l[3*D+0]),n.push(l[3*D+1]),n.push(l[3*D+2])}function W(D){a.push(D.x),a.push(D.y)}(function(){let D=n.length/3;if(d){let B=0,j=ee*B;for(let Q=0;Q<Y;Q++){let te=R[Q];P(te[2]+j,te[1]+j,te[0]+j)}B=h+2*m,j=ee*B;for(let Q=0;Q<Y;Q++){let te=R[Q];P(te[0]+j,te[1]+j,te[2]+j)}}else{for(let B=0;B<Y;B++){let j=R[B];P(j[2],j[1],j[0])}for(let B=0;B<Y;B++){let j=R[B];P(j[0]+ee*h,j[1]+ee*h,j[2]+ee*h)}}i.addGroup(D,n.length/3-D,0)})(),function(){let D=n.length/3,B=0;_(G,B),B+=G.length;for(let j=0,Q=M.length;j<Q;j++){let te=M[j];_(te,B),B+=te.length}i.addGroup(D,n.length/3-D,1)}()}this.setAttribute("position",new Te(n,3)),this.setAttribute("uv",new Te(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Da[n.type]().fromJSON(n)),new r(i,e.options)}},wd={generateTopUV:function(r,e,t,i,n){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new de(a,s),new de(o,l),new de(c,h)]},generateSideWallUV:function(r,e,t,i,n,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],v=e[3*a],m=e[3*a+1],E=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new de(s,1-l),new de(c,1-u),new de(d,1-f),new de(v,1-E)]:[new de(o,1-l),new de(h,1-u),new de(p,1-f),new de(m,1-E)]}},ai=class r extends ii{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},po=class r extends ii{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},mo=class r extends Ke{constructor(e=.5,t=1,i=32,n=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new N,f=new de;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let E=a+m/i*s;p.x=u*Math.cos(E),p.y=u*Math.sin(E),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<n;v++){let m=v*(i+1);for(let E=0;E<i;E++){let x=E+m,g=x,C=x+i+1,b=x+i+2,w=x+1;o.push(g,C,w),o.push(C,b,w)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mr=class r extends Ke{constructor(e=new ln([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Dn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,E=f.length;m<E;m++){let x=f[m];Dn.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=Dn.triangulateShape(p,f);for(let m=0,E=f.length;m<E;m++){let x=f[m];p=p.concat(x)}for(let m=0,E=p.length;m<E;m++){let x=p[m];n.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let m=0,E=v.length;m<E;m++){let x=v[m],g=x[0]+u,C=x[1]+u,b=x[2]+u;i.push(g,C,b),l+=3}}this.setIndex(i),this.setAttribute("position",new Te(n,3)),this.setAttribute("normal",new Te(a,3)),this.setAttribute("uv",new Te(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,a=t.length;n<a;n++){let s=t[n];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i}(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let s=t[e.shapes[n]];i.push(s)}return new r(i,e.curveSegments)}},fo=class r extends Ke{constructor(e=1,t=32,i=16,n=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new N,d=new N,p=[],f=[],v=[],m=[];for(let E=0;E<=i;E++){let x=[],g=E/i,C=0;E===0&&s===0?C=.5/t:E===i&&l===Math.PI&&(C=-.5/t);for(let b=0;b<=t;b++){let w=b/t;u.x=-e*Math.cos(n+w*a)*Math.sin(s+g*o),u.y=e*Math.cos(s+g*o),u.z=e*Math.sin(n+w*a)*Math.sin(s+g*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(w+C,1-g),x.push(c++)}h.push(x)}for(let E=0;E<i;E++)for(let x=0;x<t;x++){let g=h[E][x+1],C=h[E][x],b=h[E+1][x],w=h[E+1][x+1];(E!==0||s>0)&&p.push(g,C,w),(E!==i-1||l<Math.PI)&&p.push(C,b,w)}this.setIndex(p),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},go=class r extends ii{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Bi=class r extends Ke{constructor(e=1,t=.4,i=12,n=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);let s=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let v=f/n*a,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let v=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,E=(n+1)*(p-1)+f,x=(n+1)*p+f;s.push(v,m,x),s.push(m,E,x)}this.setIndex(s),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},vo=class r extends Ke{constructor(e=1,t=.4,i=64,n=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:a,q:s},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new N,d=new N,p=new N,f=new N,v=new N,m=new N,E=new N;for(let g=0;g<=i;++g){let C=g/i*a*Math.PI*2;x(C,a,s,e,p),x(C+.01,a,s,e,f),m.subVectors(f,p),E.addVectors(f,p),v.crossVectors(m,E),E.crossVectors(v,m),v.normalize(),E.normalize();for(let b=0;b<=n;++b){let w=b/n*Math.PI*2,A=-t*Math.cos(w),O=t*Math.sin(w);u.x=p.x+(A*E.x+O*v.x),u.y=p.y+(A*E.y+O*v.y),u.z=p.z+(A*E.z+O*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(g/i),h.push(b/n)}}for(let g=1;g<=i;g++)for(let C=1;C<=n;C++){let b=(n+1)*(g-1)+(C-1),w=(n+1)*g+(C-1),A=(n+1)*g+C,O=(n+1)*(g-1)+C;o.push(b,w,O),o.push(w,A,O)}function x(g,C,b,w,A){let O=Math.cos(g),H=Math.sin(g),X=b/C*g,M=Math.cos(X);A.x=w*(2+M)*.5*O,A.y=w*(2+M)*H*.5,A.z=w*Math.sin(X)*.5}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xo=class r extends Ke{constructor(e=new Na(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,n=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new N,l=new N,c=new de,h=new N,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let E=s.normals[m],x=s.binormals[m];for(let g=0;g<=n;g++){let C=g/n*Math.PI*2,b=Math.sin(C),w=-Math.cos(C);l.x=w*E.x+b*x.x,l.y=w*E.y+b*x.y,l.z=w*E.z+b*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(a===!1?t:0),function(){for(let m=0;m<=t;m++)for(let E=0;E<=n;E++)c.x=m/t,c.y=E/n,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let E=1;E<=n;E++){let x=(n+1)*(m-1)+(E-1),g=(n+1)*m+(E-1),C=(n+1)*m+E,b=(n+1)*(m-1)+E;f.push(x,g,b),f.push(g,C,b)}}()})(),this.setIndex(f),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},_o=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new N,a=new N;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),E=o.getX(p+(v+1)%3);n.fromBufferAttribute(s,m),a.fromBufferAttribute(s,E),xc(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(s,h),a.fromBufferAttribute(s,u),xc(n,a,i)===!0&&(t.push(n.x,n.y,n.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new Te(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xc(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Sp=Object.freeze({__proto__:null,BoxGeometry:En,CapsuleGeometry:lo,CircleGeometry:fr,ConeGeometry:gr,CylinderGeometry:Lt,DodecahedronGeometry:vr,EdgesGeometry:co,ExtrudeGeometry:Tn,IcosahedronGeometry:ai,LatheGeometry:Oa,OctahedronGeometry:po,PlaneGeometry:Oi,PolyhedronGeometry:ii,RingGeometry:mo,ShapeGeometry:Mr,SphereGeometry:fo,TetrahedronGeometry:go,TorusGeometry:Bi,TorusKnotGeometry:vo,TubeGeometry:xo,WireframeGeometry:_o});var Fi=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function aa(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Td(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Hi=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=t[++i],e<n)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(n=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=e*n;for(let s=0;s!==n;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends Hi{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,i){let n=this.parameterPositions,a=e-2,s=e+1,o=n[a],l=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case bl:a=e,o=2*t-i;break;case Sl:a=n.length-2,o=t+n[a]-n[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:s=e,l=2*i-t;break;case Sl:s=1,l=i+n[1]-n[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),v=f*f,m=v*f,E=-d*m+2*d*v-d*f,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,g=(-1-p)*m+(1.5+p)*v+.5*f,C=p*m-p*v;for(let b=0;b!==o;++b)a[b]=E*s[h+b]+x*s[c+b]+g*s[l+b]+C*s[u+b];return a}},Mo=class extends Hi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)a[d]=s[c+d]*u+s[l+d]*h;return a}},bo=class extends Hi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Jt=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case es:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return es}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,a=0,s=n-1;for(;a!==n&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==n){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(n!==void 0&&Td(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===es,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Jt.prototype.TimeBufferType=Float32Array,Jt.prototype.ValueBufferType=Float32Array,Jt.prototype.DefaultInterpolation=ca;var Jn=class extends Jt{};Jn.prototype.ValueTypeName="bool",Jn.prototype.ValueBufferType=Array,Jn.prototype.DefaultInterpolation=la,Jn.prototype.InterpolantFactoryMethodLinear=void 0,Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Jt{};So.prototype.ValueTypeName="color";var Eo=class extends Jt{};Eo.prototype.ValueTypeName="number";var wo=class extends Hi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(a,0,s,c-o,s,c,l);return a}},ar=class extends Jt{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion",ar.prototype.DefaultInterpolation=ca,ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends Jt{};Kn.prototype.ValueTypeName="string",Kn.prototype.ValueBufferType=Array,Kn.prototype.DefaultInterpolation=la,Kn.prototype.InterpolantFactoryMethodLinear=void 0,Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Jt{};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,i){let n=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Ad=new Ao,Ro=class{constructor(e){this.manager=e!==void 0?e:Ad,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,a){i.load(e,n,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Fa=class extends Ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cs=new Re,_c=new N,yc=new N,Co=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_c.setFromMatrixPosition(e.matrixWorld),t.position.copy(_c),yc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yc),t.updateMatrixWorld(),Cs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cs),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ep=new Re,wp=new N,Tp=new N;var Po=class extends Co{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Po}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ap=new Re,Rp=new Re,Cp=new Re;var Pp=new N,Lp=new on,Ip=new N,zp=new N;var Np=new N,Up=new on,Dp=new N,Op=new N;var Oo="\\[\\]\\.:\\/",Rd=new RegExp("["+Oo+"]","g"),Ps="[^"+Oo+"]",Cd="[^"+Oo.replace("\\.","")+"]",Pd=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ps)+/(WCOD+)?/.source.replace("WCOD",Cd)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ps)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ps)+"$"),Ld=["material","materials","bones","map"],et=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rd,"")}static parseTrackName(e){let t=Pd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Ld.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,a=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[n];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=class{constructor(r,e,t){let i=t||et.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray],et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bp=new Float32Array(1);var Fp=new de;var Hp=new N,Gp=new N;var kp=new N;var Vp=new N,Wp=new Re,jp=new Re;var Xp=new N,qp=new Pe,Yp=new Pe;var Zp=new N,Jp=new N,Kp=new N;var $p=new N,Qp=new lr;var em=new Kt;var tm=new N;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ls}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ls);function qc(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),a={},s={},o=r[0].morphTargetsRelative,l=new Ke,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in a){let u=Xc(a[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let v=0;v<s[h].length;++v)p.push(s[h][v][d]);let f=Xc(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Xc(r){let e,t,i,n=-1,a=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.array.length}let s=new e(a),o=0;for(let c=0;c<r.length;++c)s.set(r[c].array,o),o+=r[c].array.length;let l=new bt(s,t,i);return n!==void 0&&(l.gpuType=n),l}function Nt(r,e){let t=new Pe(r),i={};return t.getHSL(i),t.setHSL(i.h,i.s,Math.max(0,Math.min(1,i.l+e))),"#"+t.getHexString()}function Fo(r){let e=r;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Id(r,e){let n=document.createElement("canvas");n.width=n.height=256*2;let a=n.getContext("2d"),s=Fo(7+r.length*31);a.scale(2,2),a.fillStyle=e,a.fillRect(0,0,256,256);let o=(c,h)=>{for(let u=0;u<c;u++)a.fillStyle=Nt(e,(s()-.5)*h),a.globalAlpha=.35,a.fillRect(s()*256,s()*256,2+s()*4,2+s()*4);a.globalAlpha=1};if(r==="pizarra"){for(let u=0;u<4;u++)for(let d=0;d<4;d++){let p=d%2*64/2;a.fillStyle=Nt(e,(s()-.5)*.13),a.fillRect(u*64+p,d*64,64,64),a.fillStyle=Nt(e,(s()-.5)*.3),a.globalAlpha=.25,a.fillRect(u*64+p+s()*64*.5,d*64+s()*64*.5,64*.4,64*.3),a.globalAlpha=1}a.strokeStyle=Nt(e,-.08),a.lineWidth=2;for(let u=0;u<=4;u++)a.beginPath(),a.moveTo(0,u*64),a.lineTo(256,u*64),a.stroke();for(let u=0;u<4;u++)for(let d=0;d<=4;d++){let p=d*64+u%2*64/2;a.beginPath(),a.moveTo(p%256,u*64),a.lineTo(p%256,(u+1)*64),a.stroke()}}else if(r==="tablas"){let h=42.666666666666664;for(let u=0;u<6;u++)a.fillStyle=Nt(e,(s()-.5)*.12),a.fillRect(u*h,0,h,256);a.strokeStyle=Nt(e,-.2),a.lineWidth=2;for(let u=0;u<=6;u++)a.beginPath(),a.moveTo(u*h,0),a.lineTo(u*h,256),a.stroke();for(let u=0;u<60;u++){a.strokeStyle=Nt(e,(s()-.5)*.15),a.globalAlpha=.5;let d=s()*256;a.beginPath(),a.moveTo(d,s()*256),a.lineTo(d+1,s()*256),a.stroke()}a.globalAlpha=1}else if(r==="sillares"||r==="lajas"){let c=r==="lajas"?7:5,h=0;for(let u=0;u<c;u++){let d=256/c,p=-s()*40;for(;p<256;){let f=(r==="lajas"?50:40)+s()*60;a.fillStyle=Nt(e,(s()-.5)*(r==="lajas"?.35:.22)),a.fillRect(p+2,h+2,f-4,d-4),p+=f}h+=d}o(500,.3)}else if(r==="azulejo"){a.strokeStyle=Nt(e,-.12),a.lineWidth=2;for(let u=0;u<=8;u++)a.beginPath(),a.moveTo(u*32,0),a.lineTo(u*32,256),a.stroke(),a.beginPath(),a.moveTo(0,u*32),a.lineTo(256,u*32),a.stroke()}else if(r==="cuadros"){for(let u=0;u<4;u++)for(let d=0;d<4;d++)a.fillStyle=(u+d)%2?"#f5f3ee":e,a.fillRect(u*64,d*64,64,64);a.strokeStyle="#ddd",a.lineWidth=2;for(let u=0;u<=4;u++)a.beginPath(),a.moveTo(u*64,0),a.lineTo(u*64,256),a.stroke(),a.beginPath(),a.moveTo(0,u*64),a.lineTo(256,u*64),a.stroke()}else if(r==="tejas"){for(let u=0;u<8;u++)a.fillStyle=Nt(e,(u%2?-.05:.04)+(s()-.5)*.06),a.fillRect(0,u*32,256,32),a.fillStyle=Nt(e,-.15),a.fillRect(0,u*32+32-3,256,3);o(300,.2)}else if(r==="rayado"){a.strokeStyle=Nt(e,-.15),a.lineWidth=6;for(let c=-256;c<256*2;c+=32)a.beginPath(),a.moveTo(c,0),a.lineTo(c+256,256),a.stroke()}else if(r==="cesped")for(let c=0;c<2500;c++)a.fillStyle=Nt(e,(s()-.5)*.25),a.fillRect(s()*256,s()*256,2,3+s()*4);else o(1400,.12);let l=new Hn(n);return l.wrapS=l.wrapT=sr,l.colorSpace=tt,l.anisotropy=8,l}var Bo={};function zd(r){if(Bo[r])return Bo[r];let e=window.CASA.materiales[r]||{color:r.startsWith("#")?r:"#ff00ff"},t={color:e.color,roughness:e.metal?.35:.88,metalness:e.metal||0};e.textura&&(t.map=Id(e.textura,e.color),t.map.repeat.set(1/(e.escala||1),1/(e.escala||1)),t.color="#ffffff");let i;return e.vidrio?i=new Fi({color:e.color,roughness:.08,metalness:.1,transparent:!0,opacity:.38,depthWrite:!1}):i=new Fi(t),r==="fuego"&&(i.emissive=new Pe("#ff7a2a"),i.emissiveIntensity=1.6),e.emisivo&&(i.emissive=new Pe(e.emisivo),i.emissiveIntensity=1),i.userData.opacidad=i.opacity,i.userData.transparente=i.transparent,Bo[r]=i,i}var ki=class{constructor(e,t,i){this.id=e,this.nombre=t,this.nivel=i,this.group=new Zt,this.group.name=e,this.frontal=new Zt,this.frontal.name=e+"-frontal",this.group.add(this.frontal),this.mats={},this.opacidad=1,this.offset=0,this.pick=[]}m(e){if(!this.mats[e]){let t=zd(e),i=t.clone();i.userData={...t.userData},this.mats[e]=i}return this.mats[e]}ponerOpacidad(e){if(!(Math.abs(e-this.opacidad)<.001)){this.opacidad=e;for(let t in this.mats){let i=this.mats[t];i.opacity=i.userData.opacidad*e,i.transparent=i.userData.transparente||e<.999,i.depthWrite=!i.userData.transparente&&e>.6}}}};function Qt(r,e,t){let i=new En(r,e,t),n=i.attributes.uv,a=[[t,e],[t,e],[r,t],[r,t],[r,e],[r,e]];for(let s=0;s<6;s++)for(let o=0;o<4;o++){let l=s*4+o;n.setXY(l,n.getX(l)*a[s][0],n.getY(l)*a[s][1])}return i}function we(r,e,t,i,n,a,s,o,l,c=!0){if(s<=.001||o<=.001||l<=.001)return null;let h=Array.isArray(t)?t.map(d=>e.m(d)):e.m(t),u=new Me(Qt(s,o,l),h);return u.position.set(i+s/2,n+o/2,a+l/2),u.castShadow=c,u.receiveShadow=!0,r.add(u),u}function ft(r,e,t,i,n,a,s){let o=new N(...i),l=new N(...n),c=o.distanceTo(l);if(c<.001)return;let h=new Me(Qt(c,s!=null?s:a,a),e.m(t));h.position.copy(o).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new N(1,0,0),l.clone().sub(o).normalize()),h.castShadow=!0,r.add(h)}function en(r,e,t,i,n,a=1,s=.14,o=.025){let l=new N(...i),c=new N(...n),h=Math.hypot(c.x-l.x,c.z-l.z);if(h<.05)return;let u=Math.max(2,Math.round(h/s)),d=new En(o,1,o),p=new Pa(d,e.m(t),u+1),f=new Re;for(let v=0;v<=u;v++){let m=v/u,E=l.x+(c.x-l.x)*m,x=l.z+(c.z-l.z)*m,g=l.y+(c.y-l.y)*m;f.makeScale(1,a,1),f.setPosition(E,g+a/2,x),p.setMatrixAt(v,f)}p.castShadow=!0,r.add(p),ft(r,e,t,[l.x,l.y+a,l.z],[c.x,c.y+a,c.z],.05),ft(r,e,t,[l.x,l.y+.08,l.z],[c.x,c.y+.08,c.z],.03)}function cn(r,e,t,i,n,a,s,o,l,c,h){let u=(f,v,m,E)=>{v-f<.005||E-m<.005||(i==="x"?we(r,e,t,f,o+m,n-c/2,v-f,E-m,c):we(r,e,t,n-c/2,o+m,f,c,E-m,v-f))},d=h.map(f=>({...f,a0:Math.max(a,f.a0),a1:Math.min(s,f.a1)})).filter(f=>f.a1-f.a0>.01&&f.s<l).sort((f,v)=>f.a0-v.a0),p=a;for(let f of d)f.a0>p&&u(p,f.a0,0,l),u(Math.max(p,f.a0),f.a1,0,Math.min(f.s,l)),f.top<l&&u(Math.max(p,f.a0),f.a1,Math.max(f.top,0),l),p=Math.max(p,f.a1);p<s&&u(p,s,0,l)}function Sr(r,e,t,i,n,a,s,o,l){var f;let c=(v,m,E,x,g,C,b=0)=>{t==="x"?we(r,e,C,v,a+m,i-g/2+b,E-v,x-m,g):we(r,e,C,i-g/2+b,a+m,v,g,x-m,E-v)},h=n.a1-n.a0,u=n.top-n.s,d="maderaOscura",p=.07;if(n.tipo==="ventana"||n.tipo==="balconera"||n.tipo==="ventanaPanel"){if(!o)return;if(l==="piedraFachada"){let v="enfoscadoRosa";n.jI!==!1&&c(n.a0,n.s,n.a0+.08,n.top,s+.02,v),n.jD!==!1&&c(n.a1-.08,n.s,n.a1,n.top,s+.02,v),c(n.a0,n.top-.08,n.a1,n.top,s+.02,v),n.peto||c(n.a0-.05,n.s-.06,n.a1+.05,n.s,s+.08,v)}if(n.tipo==="ventanaPanel"){let v=n.s+u*((f=n.panel)!=null?f:.45);c(n.a0,n.s,n.a1,v,.05,"negro"),c(n.a0,v,n.a1,n.top,.03,"vidrio"),c(n.a0,v-.035,n.a1,v+.035,.1,d)}else c(n.a0,n.s,n.a1,n.top,.03,"vidrio");if(c(n.a0,n.s,n.a0+p,n.top,.1,d),c(n.a1-p,n.s,n.a1,n.top,.1,d),c(n.a0,n.top-p,n.a1,n.top,.1,d),c(n.a0,n.s,n.a1,n.s+p,.1,d),h>1.1&&h<=1.8&&c((n.a0+n.a1)/2-.035,n.s,(n.a0+n.a1)/2+.035,n.top,.1,d),h>1.8)for(let v of[1/3,2/3]){let m=n.a0+h*v;c(m-.035,n.s,m+.035,n.top,.1,d)}if(u>2.2){let v=n.s+u*.62;c(n.a0,v,n.a1,v+p,.1,d)}}else if(n.tipo==="puertaExterior"){if(!o)return;let v=n.retr?s/2-n.retr:0,m=.5;c(n.a0,n.s,(n.a0+n.a1)/2-.01,n.top-m,.08,"puertaMadera",v),c((n.a0+n.a1)/2+.01,n.s,n.a1,n.top-m,.08,"puertaMadera",v),c(n.a0,n.top-m,n.a1,n.top,.03,"vidrio",v),c(n.a0,n.top-m-.02,n.a1,n.top-m+.02,.1,d,v),c((n.a0+n.a1)/2-.02,n.top-m,(n.a0+n.a1)/2+.02,n.top,.1,d,v);for(let E=1;E<6;E++){let x=n.a0+(n.a1-n.a0)*E/6;c(x-.012,n.top-m+.02,x+.012,n.top-.02,.06,"negro",v)}n.retr&&(c(n.a0,n.s,n.a0+.07,n.top,.12,d,v),c(n.a1-.07,n.s,n.a1,n.top,.12,d,v),c(n.a0,n.top-.07,n.a1,n.top,.12,d,v))}else if(n.tipo==="puertaNegra"){c(n.a0,n.s,n.a1,n.top,s+.04,"negro"),c(n.a0-.05,n.s,n.a0+.04,n.top+.04,s+.06,"negro"),c(n.a1-.04,n.s,n.a1+.05,n.top+.04,s+.06,"negro"),c(n.a0-.05,n.top-.05,n.a1+.05,n.top+.05,s+.06,"negro");let v=(n.a0+n.a1)/2;c(n.a1-.12,n.s+.95,n.a1-.05,n.s+1.02,s+.1,"acero")}else if(n.tipo==="puerta"){if(o)return;c(n.a0-.06,n.s,n.a0,n.top,s+.04,d),c(n.a1,n.s,n.a1+.06,n.top,s+.04,d),c(n.a0-.06,n.top,n.a1+.06,n.top+.07,s+.04,d)}}function Nd(r){var n,a;let e=r.tipo,t=(n=r.antepecho)!=null?n:e==="ventana"?.9:0,i=(a=r.alto)!=null?a:e==="ventana"?1.2:e==="balconera"?2.15:2.1;return{s:t,top:t+i}}function Yc(r,e,t,i,n){var d,p,f,v,m,E,x,g,C;let a=new Zt,s=new Zt;a.add(s);let o=(d=r.w)!=null?d:.4,l=(p=r.d)!=null?p:.4,c=(f=r.h)!=null?f:.8,h=r.m||"madera";s.position.set(-o/2,0,-l/2),a.position.set(e.x+r.x+o/2,i+(r.y||0),e.z+r.z+l/2),a.rotation.y=-(r.giro||0)*Math.PI/180;let u=(b,w,A,O,H,X,M)=>we(s,t,b,w,A,O,H,X,M);switch(r.t){case"mesa":case"mesaLarga":{let b=r.t==="mesaLarga"?.76:c;u(h,0,b-.06,0,o,.06,l);for(let[w,A]of[[.05,.05],[o-.11,.05],[.05,l-.11],[o-.11,l-.11]])u("maderaOscura",w,0,A,.06,b-.06,.06);if(r.t==="mesaLarga")for(let w=.15;w+.42<=o-.05;w+=.62)for(let A of[-1,1]){let O=A<0?-.5:l+.1;u("maderaOscura",w,.44,O,.42,.05,.4),u("maderaOscura",w,0,O+.18,.05,.44,.05),u("maderaOscura",w+.37,0,O+.18,.05,.44,.05),u("maderaOscura",w,.49,A<0?O:O+.35,.42,.5,.05)}break}case"barra":{u("piedraBarra",0,0,.12,o,c-.06,l-.12),u("maderaClara",-.08,c-.06,0,o+.16,.07,l+.12);let b=new Me(new Lt(l/2,l/2,c-.06,16),t.m("piedraBarra"));b.position.set(o,(c-.06)/2,l/2+.06),b.castShadow=!0,s.add(b);break}case"sillon":{u(h,0,.18,0,o,.22,l),u(h,0,.18,0,o,.75,.16),u(h,0,.18,0,.14,.52,l),u(h,o-.14,.18,0,.14,.52,l);for(let[b,w]of[[.04,.04],[o-.09,.04],[.04,l-.09],[o-.09,l-.09]])u("maderaOscura",b,0,w,.05,.18,.05);for(let b=0;b<5;b++)u("negro",.06+b*(o-.12)/5,.4,.01+0,.03,.01,l-.02);break}case"chimeneaPared":{let b=o;u("piedraGris",0,0,0,o,c,l),u("piedraGris",o-.03,0,-.75,.08,c+.1,l+1.5),u("negro",-.02,.35,.06,.04,.95,l*.47);for(let w=0;w<4;w++)for(let A=0;A<3;A++){let O=new Me(new Lt(.07,.07,.32,7),t.m(A%2?"tronco":"maderaClara"));O.rotation.z=Math.PI/2,O.position.set(.14,.45+w*.2,.12+A*.14),s.add(O)}u("negro",-.03,.55,l*.53,.05,.62,l*.42),u("fuego",-.035,.62,l*.57,.03,.34,l*.34),u("acero",-.04,1.3,l*.52,.05,.04,l*.44);break}case"escultura":{let b=(A,O,H,X)=>{let M=new Me(new Bi(1,.012,5,40),t.m("negro"));M.scale.set(A,O,1),M.rotation.x=Math.PI/2+X,M.position.set(o/2,H,l/2),s.add(M)};b(o/2,l/2,0,.1),b(o*.38,l*.4,.18,-.12),b(o*.24,l*.26,.34,.06),b(o*.42,l*.3,.55,.24),b(o*.3,l*.22,.78,-.2);let w=new Me(new Lt(.008,.008,1,4),t.m("negro"));w.position.set(o/2,.55+.5,l/2),s.add(w);break}case"barraCurva":{let b=X=>{let M=new ln;M.moveTo(-X,0),M.lineTo(o+X,0);for(let R=0;R<=24;R++){let G=R/24*Math.PI;M.lineTo(o/2+(o/2+X)*Math.cos(G),(l+X)*Math.sin(G))}return M.closePath(),M},w=new Tn(b(0),{depth:c-.06,bevelEnabled:!1,curveSegments:6});w.rotateX(Math.PI/2),w.translate(0,c-.06,0);let A=new Me(w,t.m("piedraBarra"));A.castShadow=!0,A.receiveShadow=!0,s.add(A);let O=new Tn(b(.07),{depth:.06,bevelEnabled:!1,curveSegments:6});O.rotateX(Math.PI/2),O.translate(0,c,0);let H=new Me(O,t.m("madera"));H.castShadow=!0,H.receiveShadow=!0,s.add(H);for(let X of[Math.PI*.22,Math.PI*.5,Math.PI*.78])u("maderaOscura",o/2+o/2*Math.cos(X)-.04,0,(l+.01)*Math.sin(X)-.04,.08,c-.06,.08);break}case"boveda":{let w=[],A=[];for(let M=0;M<=28;M++){let R=Math.PI*(1-M/28),G=o/2+o/2*Math.cos(R),V=c*Math.sin(R);w.push(G,V,0,G,V,l)}for(let M=0;M<28;M++){let R=M*2;A.push(R,R+1,R+2,R+1,R+3,R+2)}let O=new Ke;O.setAttribute("position",new Te(w,3)),O.setIndex(A),O.computeVertexNormals();let H=t.m("bovedaBlanca");H.side=yt;let X=new Me(O,H);X.receiveShadow=!0,s.add(X);break}case"tarima":{let b=(v=r.bulto)!=null?v:.7,w=new ln;w.moveTo(0,-l),w.lineTo(o,-l),b>0?w.quadraticCurveTo(o+2*b,-l/2,o,0):w.lineTo(o,0),w.lineTo(0,0),w.closePath();let A=new Tn(w,{depth:c,bevelEnabled:!1,curveSegments:14});A.rotateX(-Math.PI/2);let O=new Me(A,[t.m(h),t.m("maderaOscura")]);O.castShadow=!0,O.receiveShadow=!0,s.add(O);break}case"tabique":{u(h,0,0,0,o,c,l);break}case"mesita":{u("maderaOscura",0,c-.04,0,o,.04,l);for(let[b,w]of[[.02,.02],[o-.06,.02],[.02,l-.06],[o-.06,l-.06]])u("maderaOscura",b,0,w,.04,c-.04,.04);break}case"repisaPercha":{u("madera",0,.38,0,o,.04,l),u("maderaOscura",0,.3,l-.05,o,.1,.04),u("maderaOscura",.05,.18,l-.04,o-.1,.04,.04);for(let b=0;b<4;b++)u("negro",.12+b*(o-.24)/3,.12,l-.1,.025,.025,.06);break}case"chimeneaRasante":{u("piedraGris",0,0,0,o,c,l),u("piedraGris",0,c,0,o,.04,l),u("negro",-.012,.22,.2,.012,.8,.7);for(let b=0;b<4;b++)for(let w=0;w<4;w++){let A=new Me(new Lt(.075,.075,.14,8),t.m((b+w)%2?"tronco":"maderaClara"));A.rotation.z=Math.PI/2,A.position.set(-.07,.3+b*.18,.3+w*.15),s.add(A)}u("negro",-.02,.22,1.18,.02,.46,.72),u("fuego",-.028,.3,1.26,.01,.28,.56);break}case"mesaFila":{let b=(E=(m=r.nN)!=null?m:r.n)!=null?E:6,w=(g=(x=r.nS)!=null?x:r.n)!=null?g:6;u(h,0,.7,0,o,.06,l);for(let[A,O]of[[.06,.06],[o-.12,.06],[.06,l-.12],[o-.12,l-.12]])u("maderaOscura",A,0,O,.06,.7,.06);u("maderaOscura",.1,.55,l/2-.02,o-.2,.04,.04);for(let A of[-1,1]){let O=A<0?b:w,H=o/O;for(let X=0;X<O;X++){let M=(X+.5)*H-.21,R=A<0?-.3:l-.1;u("maderaOscura",M,.44,R,.42,.05,.4);for(let[G,V]of[[0,0],[.37,0],[0,.35],[.37,.35]])u("maderaOscura",M+G,0,R+V,.05,.44,.05);u("maderaOscura",M,.49,A<0?R:R+.35,.42,.5,.05),u("maderaOscura",M,.72,A<0?R:R+.35,.42,.05,.05)}}break}case"barraC":{let b=r.tN,w=r.tW,A=r.pw,O=r.pd,H=c-.06,X=(M,R,G,V)=>{u("piedraBarra",M,0,R,G,H,V),u("madera",M-.05,H,R-.05,G+.1,.06,V+.1)};X(0,0,o,b),X(0,0,w,l),X(0,l-O,A,O);for(let[M,R]of[[.02,l-.06],[A*.5,l-.06],[A-.08,l-.06],[.02,l*.5],[.02,b+.1]])u("maderaOscura",M,0,R,.08,H,.08);break}case"barraL":{let b=(C=r.e)!=null?C:.55,w=c-.06;u("piedraBarra",0,0,l-b,o,w,b),u("piedraBarra",0,0,0,b,w,l-b),u("madera",-.07,w,l-b-.03,o+.07,.06,b+.1),u("madera",-.07,w,-.03,b+.1,.06,l-b+.03);for(let A of[.02,o*.36,o*.68,o-.08])u("maderaOscura",A,0,l-.06,.08,w,.08);for(let A of[.1,(l-b)*.5])u("maderaOscura",-.02,0,A,.08,w,.08);u("maderaOscura",0,0,l-b-.02,.5,.02,.02);break}case"repisa":{u(h,0,0,0,o,c,l),u("madera",-.02,c,-.02,o+.04,.04,l+.04);break}case"puertaCocina":{let b=l,w=(H,X,M,R,G,V,ee)=>u(ee,H,X,M,R,G,V);w(0,0,0,.07,2.1,b,"maderaOscura"),w(o-.07,0,0,.07,2.1,b,"maderaOscura"),w(0,2.1,0,o,.07,b,"maderaOscura"),w(.07,0,b/2-.03,o-.14,2.03,.06,"puertaMadera"),w(o/2-.07,1.35,b/2-.04,.14,.2,.08,"vidrio"),w(o-.22,1,b/2-.07,.1,.04,.14,"acero"),w(0,2.17,0,o,.48,b,"crema");let A=2.65,O=1;w(0,A,0,o,.06,b,"maderaOscura"),w(0,A+O,0,o,.06,b,"maderaOscura"),w(0,A,0,.06,O,b,"maderaOscura"),w(o-.06,A,0,.06,O,b,"maderaOscura"),w(o/2-.03,A,0,.06,O,b,"maderaOscura"),w(.06,A+.06,b/2-.01,o/2-.09,O-.06,.02,"vidrio"),w(o/2+.03,A+.06,b/2-.01,o/2-.09,O-.06,.02,"vidrio"),w(0,A+O+.06,0,o,3.95-(A+O+.06),b,"crema");break}case"puertaInterior":{let b=l,w=(A,O,H,X,M,R,G)=>u(G,A,O,H,X,M,R);w(.07,0,b/2-.03,o-.14,2.03,.06,"puertaMadera"),w(o/2-.07,1.35,b/2-.04,.14,.2,.08,"vidrio"),w(o-.22,1,b/2-.07,.1,.04,.14,"acero");break}case"libreria":{u("libreria",0,0,0,o,.85,l),u("maderaOscura",o*.5-.01,.1,l-.01,.02,.65,.02),u("libreria",0,.85,0,.04,c-.85,l),u("libreria",o-.04,.85,0,.04,c-.85,l),u("libreria",0,.85,0,o,c-.85,.03);for(let b=0;b<=4;b++)u("libreria",0,.85+b*(c-.88)/4,0,o,.03,l);for(let b=0;b<4;b++)for(let w=0;w<6;w++)u(["rojoLibro","azulLibro","madera"][(b+w)%3]||"madera",.06+w*.11,.88+b*(c-.88)/4,.06,.07,.22,.2);break}case"sillaMimbre":{u("mimbre",0,.42,0,o,.06,l);for(let[b,w]of[[0,0],[o-.05,0],[0,l-.05],[o-.05,l-.05]])u("mimbre",b,0,w,.05,.42,.05);u("mimbre",0,.48,0,o,.52,.06),u("mimbre",0,.48,0,.05,.28,l),u("mimbre",o-.05,.48,0,.05,.28,l);break}case"taburete":{let b=new Me(new Lt(.18,.18,.06,12),t.m("maderaOscura"));b.position.set(.2,.75,.2),b.castShadow=!0,s.add(b);for(let[w,A]of[[.06,.06],[.3,.06],[.06,.3],[.3,.3]])u("maderaOscura",w,0,A,.04,.72,.04);break}case"estanteria":{u(h,0,0,0,.04,c,l),u(h,o-.04,0,0,.04,c,l),u(h,0,0,0,o,c,.03);for(let b=0;b<=4;b++)u(h,0,b*(c-.03)/4,0,o,.03,l);break}case"chimenea":{u("pizarra",0,0,0,o,c,l),u("negro",-.03,.45,l*.3,.05,.6,l*.4),u("fuego",-.035,.5,l*.36,.03,.22,l*.28),u("granito",-.25,0,-.1,.25,.15,l+.2);break}case"lenero":{u("maderaOscura",0,0,0,o,.04,l),u("maderaOscura",0,c-.04,0,o,.04,l);for(let b=0;b<6;b++)for(let w=0;w<4;w++){let A=new Me(new Lt(.08,.08,o*.9,7),t.m(w%2?"tronco":"maderaClara"));A.rotation.z=Math.PI/2,A.position.set(o/2,.12+b*.25,.12+w*(l-.2)/3),s.add(A)}break}case"sofa":{u(h,0,.1,0,o,.32,l),u(h,0,.1,0,o,.8,.2),r.sinBrazos||(u(h,0,.1,0,.18,.6,l),u(h,o-.18,.1,0,.18,.6,l)),u("maderaClara",0,0,0,o,.1,l);break}case"cama":{let b=r.cabecero||"N";if(u("madera",0,0,0,o,.32,l),u(r.sabana||"colchaBlanca",.03,.32,.03,o-.06,.2,l-.06),b==="N"||b==="S"?u(h,0,.5,b==="N"?l*.3:0,o,.04,l*.7):u(h,b==="W"?o*.3:0,.5,0,o*.7,.04,l),r.mesillas){let A=r.mesillas===!0?"madera":r.mesillas;if(b==="W"||b==="E"){let O=b==="W"?0:o-.45;u(A,O,0,-.5,.45,.55,.42),u(A,O,0,l+.08,.45,.55,.42);let H=b==="W"?-.1:o-.02;u("maderaOscura",H,1.35,-.35,.12,.08,.12),u("luz",H,1.43,-.35,.12,.12,.12),u("maderaOscura",H,1.35,l+.2,.12,.08,.12),u("luz",H,1.43,l+.2,.12,.12,.12)}else{let O=b==="N"?0:l-.42;u(A,-.5,0,O,.42,.55,.45),u(A,o+.08,0,O,.42,.55,.45)}}if(r.panel&&(b==="W"||b==="E"?u("maderaOscura",b==="W"?-.06:o,0,-r.panel/2+l/2,.05,1.15,r.panel):u("maderaOscura",-r.panel/2+o/2,0,b==="N"?-.06:l,r.panel,1.15,.05)),b==="N"||b==="S"){let A=b==="N"?-.05:l-.03;u("madera",-.03,0,A,o+.06,1.05,.08),u("blanco",.1,.52,b==="N"?.08:l-.42,o-.2,.12,.34)}else{let A=b==="W"?-.05:o-.03;u("madera",A,0,-.03,.08,1.05,l+.06);let O=b==="W"?.08:o-.45;u("blanco",O,.52,.1,.36,.12,l/2-.15),u("blanco",O,.52,l/2+.05,.36,.12,l/2-.15)}break}case"silla":{u(h,0,.44,0,.42,.05,.42);for(let[b,w]of[[0,0],[.37,0],[0,.37],[.37,.37]])u(h,b,0,w,.05,.44,.05);u(h,0,.49,0,.42,.5,.05);break}case"aplique":{u("maderaOscura",0,0,0,.12,.08,.12),u("luz",.01,.08,.01,.1,.12,.1);break}case"armario":{u(h,0,0,0,o,c,l);let b=Math.max(o,l),w=Math.max(2,Math.round(b/.55));for(let A=1;A<w;A++)o>=l?u("maderaClara",A*o/w-.01,.05,l,.02,c-.1,.01):u("maderaClara",-.01,.05,A*l/w-.01,.01,c-.1,.02);break}case"encimera":{u(h,0,0,0,o,c-.04,l),u(h==="acero"?"acero":"negro",-.01,c-.04,-.01,o+.02,.04,l+.02),r.azulejo&&(l>o?(u(r.azulejo,o-.02,c,0,.02,.7,l),u("acero",0,1.7,l*.55,o,.3,.7)):u(r.azulejo,0,c,-.02,o,.7,.02));break}case"fogones":{u("acero",0,0,0,o,c-.03,l),u("negro",0,c-.03,0,o,.03,l);for(let b=0;b<2;b++)for(let w=0;w<2;w++)u("acero",.2+b*(o/2),c,.15+w*.3,.25,.03,.2);break}case"ducha":{u("blanco",0,0,0,o,.08,l),u("vidrio",o-.02,.08,0,.02,1.9,l);break}case"inodoro":{u("blanco",0,0,.15,.38,.4,.45),u("blanco",0,.4,0,.38,.38,.16);break}case"placa":{u("negro",0,0,0,o,.025,l);let b=l>=o;for(let w=0;w<2;w++){let A=.25+.5*w;u("acero",b?o/2-.09:o*A-.09,.025,b?l*A-.09:l/2-.09,.18,.015,.18)}break}case"fregadero":{u("acero",0,0,0,o,.03,l),u("negro",.06,.03,.06,o-.12,.012,l-.12),u("acero",o/2-.02,.03,.01,.04,.22,.04);break}case"lavabo":{u("blanco",.15,0,.1,.16,.75,.16),u("blanco",0,.75,0,.5,.12,.42),u("madera",.02,1.15,-.02,.46,.6,.03);break}case"banera":{u("blanco",0,0,0,o,.55,l),u("agua",.08,.5,.08,o-.16,.06,l-.16);break}default:u(h,0,0,0,o,c,l)}n.add(a)}function Ud(r,e,t,i){let n=r.peldanos,a=r.largo/n,s=r.sube/n,o=r.dir[0]==="-"?-1:1,l=r.dir[1]==="x",c=t+(r.y||0);for(let u=0;u<n;u++){let d=o>0?u*a:-(u+1)*a;l?we(i,e,r.m,r.x+d,c+u*s,r.z,a+.02,s,r.ancho):we(i,e,r.m,r.x,c+u*s,r.z+d,r.ancho,s,a+.02)}let h=(u,d,p)=>l?[r.x+u,p,r.z+d]:[r.x+d,p,r.z+u];if(ft(i,e,r.zancaM||r.m,h(0,r.ancho/2,c-.12),h(o*r.largo,r.ancho/2,c+r.sube-.12),r.ancho,.2),r.barandilla){let u=r.barandilla==="S"||r.barandilla==="E"?r.ancho-.04:.04;en(i,e,r.barandaM||"maderaOscura",h(0,u,c+s),h(o*r.largo,u,c+r.sube),.95,.16,.035)}}function Zc(r,e,t,i){var O,H,X;let n=e.group,a=r.nivel,s=r.altura,o=.15,l=t.x,c=t.x+t.w,h=t.z,u=t.z+t.d,d=r.habitaciones,p=(M,R)=>M!==R&&R.tipo!=="vacio"&&R.tipo!=="desconocido"&&M.x>=R.x-1e-6&&M.z>=R.z-1e-6&&M.x+M.w<=R.x+R.w+1e-6&&M.z+M.d<=R.z+R.d+1e-6,f=[];for(let M of d.concat(r.habitacionesHuecos||[]))for(let R of M.huecos||[]){let{s:G,top:V}=Nd(R);G+=M.elevacion||0,V+=M.elevacion||0;let ee,Y,J;R.lado==="S"&&(ee="x",Y=M.z+M.d,J=M.x),R.lado==="N"&&(ee="x",Y=M.z,J=M.x),R.lado==="E"&&(ee="z",Y=M.x+M.w,J=M.z),R.lado==="W"&&(ee="z",Y=M.x,J=M.z),f.push({eje:ee,linea:Y,a0:J+R.pos,a1:J+R.pos+R.ancho,s:G,top:V,tipo:R.tipo,panel:R.panel,retr:R.retranqueo,enrasadoPilares:!!R.enrasadoPilares,peto:!!R.peto,jI:R.jambaI!==!1,jD:R.jambaD!==!1})}r.soportal&&f.push({eje:"x",linea:t.z+t.d,a0:r.soportal.x0,a1:r.soportal.x1,s:-.54,top:r.soportal.alto,tipo:"paso"});let v=(M,R)=>f.filter(G=>G.eje===M&&Math.abs(G.linea-R)<.03),m=.35,E=a===0?-.54:a-r.losa,x=a+s-E,g=[{lado:"S",eje:"x",fijo:u+m/2,a0:l-m,a1:c+m,linea:u},{lado:"N",eje:"x",fijo:h-m/2,a0:l-m,a1:c+m,linea:h},{lado:"E",eje:"z",fijo:c+m/2,a0:h,a1:u,linea:c},{lado:"W",eje:"z",fijo:l-m/2,a0:h,a1:u,linea:l}];for(let M of r.sinCascara?[]:g){let R=r.fachada[M.lado],G=M.lado==="S"?e.frontal:n,V=v(M.eje,M.linea).map(Y=>({...Y,s:Y.s+(a-E),top:Y.top+(a-E)})),ee=M.lado==="S"?V.map(Y=>Y.enrasadoPilares?{...Y,s:0,top:Math.max(Y.top,x-.32)}:Y):V;if(M.lado==="S"){let Y=ee.filter(J=>J.enrasadoPilares).sort((J,Z)=>J.a0-Z.a0);for(let J=1;J<Y.length;J++)Y[J].a0-Y[J-1].a1>.05&&(ee=ee.concat([{...Y[J],a0:Y[J-1].a1,a1:Y[J].a0,tipo:"paso",enrasadoPilares:!1}]))}cn(G,e,R,M.eje,M.fijo,M.a0,M.a1,E,x,m,ee);for(let Y of V)Y.enrasadoPilares||Sr(G,e,M.eje,M.fijo,Y,E,m,!0,R)}for(let M of d){let R=d.some(F=>p(M,F)),G=R?.1:0,V=a+(M.elevacion||0),ee=(O=M.alto)!=null?O:s-(M.elevacion||0),Y={data:M,planta:r,capa:e,nivel:V,alto:ee};if(i.push(Y),M.tipo!=="vacio"){let F=V===0?.08:M.elevacion?.2:r.losa,q=M.tipo==="desconocido"?"desconocido":M.suelo||"pizarra",S=we(n,e,q,M.x,V-F+(R?.012:0)+(M.tipo==="sub"?.006:0),M.z,M.w,F,M.d,!1);S.userData.hab=Y,e.pick.push(S),Y.suelo=S}if(M.tipo==="desconocido"){let F=we(n,e,"desconocido",M.x+.05,V,M.z+.05,M.w-.1,ee*.98,M.d-.1,!1);F.material=F.material.clone(),F.material.transparent=!0,F.material.opacity=.28,F.material.depthWrite=!1,F.material.userData={opacidad:.28,transparente:!0},e.mats["desconocido-vol-"+M.id]=F.material,F.userData.hab=Y,e.pick.push(F);continue}if(M.tipo==="sub"){(M.muebles||[]).forEach(F=>Yc(F,M,e,V,n));continue}let J=M.abiertos||[],Z=[{lado:"S",eje:"x",linea:M.z+M.d,fijo:M.z+M.d-G-o/2,a0:M.x+G,a1:M.x+M.w-G,dir:-1},{lado:"N",eje:"x",linea:M.z,fijo:M.z+G+o/2,a0:M.x+G,a1:M.x+M.w-G,dir:1},{lado:"E",eje:"z",linea:M.x+M.w,fijo:M.x+M.w-G-o/2,a0:M.z+G+o,a1:M.z+M.d-G-o,dir:-1},{lado:"W",eje:"z",linea:M.x,fijo:M.x+G+o/2,a0:M.z+G+o,a1:M.z+M.d-G-o,dir:1}];for(let F of Z){if(J.includes(F.lado))continue;let q=!!r.soportal&&F.lado==="S"&&Math.abs(F.linea-r.soportal.zMuro)<.03,z=F.lado==="S"&&Math.abs(F.linea-u)<.03||q?e.frontal:n,_=v(F.eje,F.linea).map(L=>({...L,s:L.s-(M.elevacion||0),top:L.top-(M.elevacion||0)})),y=M.acento&&M.acento.lado===F.lado?M.acento.m:M.pared||"crema";cn(z,e,y,F.eje,F.fijo,F.a0,F.a1,V,ee,o,_);let P=[h,u].some(L=>F.eje==="x"&&Math.abs(F.linea-L)<.03)||[l,c].some(L=>F.eje==="z"&&Math.abs(F.linea-L)<.03);for(let L of _)(!P||L.tipo==="puerta"||L.tipo==="puertaNegra"||q&&L.tipo==="puertaExterior")&&Sr(z,e,F.eje,F.fijo,L,V,o,q&&L.tipo==="puertaExterior",null);let k=F.fijo+F.dir*(o/2+.012);if(M.zocalo&&cn(z,e,M.zocalo===!0?"zocalo":M.zocalo,F.eje,k,F.a0,F.a1,V,1,.024,_),M.banda){let L=_.map(W=>({...W,s:W.s-M.banda.y,top:W.top-M.banda.y}));cn(z,e,M.banda.m,F.eje,k,F.a0,F.a1,V+M.banda.y,.09,.02,L)}}for(let F of M.barandillas||[]){let q={S:["x",M.z+M.d-.05,M.x],N:["x",M.z+.05,M.x],E:["z",M.x+M.w-.05,M.z],W:["z",M.x+.05,M.z]}[F.lado];q[0]==="x"?en(n,e,"maderaOscura",[q[2]+F.desde,V,q[1]],[q[2]+F.hasta,V,q[1]],.95,.16,.035):en(n,e,"maderaOscura",[q[1],V,q[2]+F.desde],[q[1],V,q[2]+F.hasta],.95,.16,.035)}(M.muebles||[]).forEach(F=>Yc(F,M,e,V,n)),M.numero!=null&&Od(e,M,V,u)}for(let M of r.tabiques||[]){let R=M.frontal?e.frontal:n;if(M.caja){we(n,e,M.m||"crema",M.caja[0],a,M.caja[1],M.caja[2],s,M.caja[3]);continue}let G=M.e||o,V=M.linea==null?[]:v(M.eje,M.linea).filter(ee=>ee.a1>M.a0&&ee.a0<M.a1);cn(R,e,M.m||"crema",M.eje,M.fijo,M.a0,M.a1,a,s,G,V);for(let ee of V)(!M.exterior||ee.tipo==="puerta"||ee.tipo==="puertaNegra")&&Sr(R,e,M.eje,M.fijo,ee,a,G,!1,null)}(r.escaleras||[]).forEach(M=>Ud(M,e,a,n)),(r.barandillas||[]).forEach(M=>en(n,e,"maderaOscura",[M.x0,a+M.y,M.z0],[M.x1,a+M.y,M.z1],.95,.16,.035)),(r.losas||[]).forEach(M=>we(n,e,M.m||"granito",M.x,a+M.y-(M.grueso||.2),M.z,M.w,M.grueso||.2,M.d));let C=r.exterior||{};if(C.pilares){let M=(H=C.pilares.alto)!=null?H:s;for(let R of C.pilares.xs)we(e.frontal,e,C.pilares.m,R-C.pilares.lado/2,0,C.pilares.z-C.pilares.lado/2,C.pilares.lado,M,C.pilares.lado)}let b=.175,w=null,A=f.filter(M=>M.enrasadoPilares&&M.eje==="x");if(A.length&&C.pilares){let M=window.CASA&&window.CASA.vueloSur||1.5,R=C.pilares.lado||.55,G=M-R,V=G-m/2,ee=Math.min(...A.map(Z=>Z.a0))-.4,Y=Math.max(...A.map(Z=>Z.a1))+.4,J=A.map(Z=>({...Z,s:Z.s+(a-E),top:Z.top+(a-E)}));cn(e.frontal,e,r.fachada.S,"x",V,ee,Y,E,x,m,J);for(let Z of J)Sr(e.frontal,e,"x",V,Z,E,m,!0,r.fachada.S);we(e.frontal,e,r.fachada.S,ee-m,E,0,m,x,G),we(e.frontal,e,r.fachada.S,Y,E,0,m,x,G),we(n,e,"pizarra",ee,-b-.2,u,Y-ee,.2,G-m-u,!1),w={xa:ee,xb:Y,zi:G-m};for(let Z of A){we(e.frontal,e,"ladrilloAntepecho",Z.a0,0,G-.1,Z.a1-Z.a0,Math.max(.12,Z.s),.14);let F=10,q=(Z.a1-Z.a0-.1)/F;for(let S=0;S<F;S++)we(e.frontal,e,"cortina",Z.a0+.05+S*q,.85,G-m-.3+S%2*.04,q*.92,2.95,.03,!1)}}for(let M of C.bajantes||[])we(e.frontal,e,"bandaGris",M.x,M.y0||0,M.z,.07,(M.h||4.4)-(M.y0||0),.07);if(r.soportal){let M=r.soportal,R=-.175,G=((X=M.altoMuro)!=null?X:M.alto)-R;we(e.frontal,e,"pizarra",M.x0,-.08,M.zMuro,M.x1-M.x0,.08,-M.zMuro,!1);let V=f.filter(ee=>ee.eje==="x"&&Math.abs(ee.linea-M.zMuro)<.03).map(ee=>({...ee,s:ee.s-R,top:ee.top-R}));cn(e.frontal,e,r.fachada.S,"x",M.zMuro+.03,M.x0,M.x1,R,G,.06,V),we(e.frontal,e,r.fachada.S,M.x1,-.08,M.zMuro,.35,M.alto+.08,-M.zMuro-m)}if(r.muroRetr){let M=r.muroRetr,R=M.y1-M.y0,G=f.filter(V=>V.eje==="x"&&Math.abs(V.linea-M.zMuro)<.03).map(V=>({...V,s:V.s-M.y0,top:V.top-M.y0}));cn(e.frontal,e,r.fachada.S,"x",M.zMuro+.03,M.x0,M.x1,M.y0,R,.06,G);for(let V of G)V.tipo==="ventana"&&Sr(e.frontal,e,"x",M.zMuro+.03,V,M.y0,.06,!0,null);M.xLleno<M.x1&&cn(e.frontal,e,"crema","x",M.zMuro-.075,M.xLleno,M.x1,M.y0,R,.15,[])}if(C.suelo){let M=C.suelo,R=w;R&&R.xa>M.x&&R.xb<M.x+M.w?(we(e.frontal,e,M.m,M.x,-.06,M.z,R.xa-M.x,.1,M.d,!1),we(e.frontal,e,M.m,R.xa,-.06,R.zi,R.xb-R.xa,.1,M.z+M.d-R.zi,!1),we(e.frontal,e,M.m,R.xb,-.06,M.z,M.x+M.w-R.xb,.1,M.d,!1)):we(e.frontal,e,M.m,M.x,-.06,M.z,M.w,.1,M.d,!1)}if(C.bancoVerde){let M=C.bancoVerde,R=M.x,G=M.z,V=M.ancho,ee=M.fondo,Y=M.altoAsiento||.43,J=M.altoRespaldo||.82,Z=(F,q,S,z,_,y,P)=>we(e.frontal,e,F,q,S,z,_,y,P);for(let[F,q]of[[.06,.05],[V-.12,.05],[.06,ee-.1],[V-.12,ee-.1]])Z("verdeBanco",R+F,0,G+q,.06,Y,.05);for(let F=0;F<5;F++)Z("verdeBanco",R+.04,Y-.04,G+.04+F*(ee-.12)/4,V-.08,.04,.05);Z("verdeBanco",R+.04,Y,G+.02,V-.08,.05,ee-.08),Z("verdeBanco",R+.04,Y,G+.02,V-.08,J-Y,.05),Z("verdeBanco",R,0,G,.06,J,.08),Z("verdeBanco",R+V-.06,0,G,.06,J,.08)}for(let M of C.balcones||[]){let R=u+m,G=R+M.fondo,V=M.m||"techoPorche",ee=M.canto||"maderaBarniz";we(e.frontal,e,[V,V,"hormigon",V,V,V],M.x0,a-.28,R-.05,M.x1-M.x0,.28,M.fondo+.05),we(e.frontal,e,ee,M.x0-.04,a-.32,G-.09,M.x1-M.x0+.08,.36,.1),we(e.frontal,e,ee,M.x0-.04,a-.32,R,.08,.36,M.fondo),we(e.frontal,e,ee,M.x1-.04,a-.32,R,.08,.36,M.fondo),en(e.frontal,e,"hierro",[M.x0+.04,a,G-.05],[M.x1-.04,a,G-.05],1,.13);for(let Y of[M.x0+.04,M.x1-.04,...M.divisiones||[]])en(e.frontal,e,"hierro",[Y,a,R+.05],[Y,a,G-.05],1,.13)}}function Jc(r,e,t){var ee;let i=e.group,n=t.x-.35-r.vueloLados,a=t.x+t.w+.35+r.vueloLados,s=t.z+t.d+.35,o=t.z-.35,l=r.cumbreraZ,c=r.alturaAlero,h=r.alturaCumbrera,u=r.espesor||.3,d=c+((ee=r.sobreAlero)!=null?ee:.1),p=c+r.norteAlto,f=(h-d)/(s-l),v=(h-p)/(l-o),m=Y=>d+(s-Y)*f,E=Y=>h-(l-Y)*v,x=[r.alero,r.alero,r.m,r.alero,r.alero,r.alero].map(Y=>e.m(Y)),g=(Y,J,Z,F,q)=>{if(J-Y<.01||F-Z<.01)return;let S=q(Z),z=q(F),_=Math.atan2(S-z,F-Z),y=Math.hypot(F-Z,S-z),P=new Me(Qt(J-Y,u,y),x);P.position.set((Y+J)/2,(S+z)/2-Math.cos(_)*u/2,(Z+F)/2-Math.sin(_)*u/2),P.rotation.x=_,P.castShadow=!0,P.receiveShadow=!0,i.add(P)},C=o-r.vueloDetras,b=r.buhardilla,w=null,A=null,O=null,H=null;b&&(w=b.zFrente-.12,A=b.zFrente-b.fondo+.12,O=b.x-b.ancho/2+.12,H=b.x+b.ancho/2-.12),b?(g(n,a,w,s,m),g(n,a,l,A,m),g(n,O,A,w,m),g(H,a,A,w,m)):g(n,a,l,s,m),g(n,a,C,l,Y=>E(Math.max(Y,C))),we(i,e,r.m,n,h-.1,l-.2,a-n,.14,.4);let X=new ln;X.moveTo(s,c-.01),X.lineTo(o,c-.01),X.lineTo(o,c+r.muroNorte),X.lineTo(l,h-.16),X.lineTo(s,c-.01);let M=new Tn(X,{depth:.35,bevelEnabled:!1});for(let Y of[t.x-.35,t.x+t.w]){let J=new Me(M,e.m(r.hastial||"enfoscadoRosa"));J.rotation.y=-Math.PI/2,J.position.set(Y+.35,0,0),J.castShadow=!0,i.add(J)}if(r.desvan){let Y=r.desvan,J=Y.hueco,Z=t.x,F=t.x+t.w,q=t.z,S=t.z+t.d,z=Y.y-Y.grueso;we(i,e,Y.m,Z,z,q,J.x0-Z,Y.grueso,S-q),we(i,e,Y.m,J.x1,z,q,F-J.x1,Y.grueso,S-q),we(i,e,Y.m,J.x0,z,J.z1,J.x1-J.x0,Y.grueso,S-J.z1),we(i,e,"enfoscadoRosa",Z-.35,r.alturaAlero,o,F-Z+.7,r.muroNorte,.35);for(let _ of Y.barandillas)en(i,e,"maderaOscura",[_.x0,Y.y,_.z0],[_.x1,Y.y,_.z1],.95,.16,.035)}let R=s,G=R+r.vueloDelante,V=r.canto||"maderaBarniz";if(we(e.frontal,e,[r.alero,r.alero,r.alero,r.alero,r.alero,r.alero],n,c-.22,R,a-n,.22,r.vueloDelante),we(e.frontal,e,V,n-.04,c-.26,G-.1,a-n+.08,.3,.12),we(e.frontal,e,"hormigon",n+.08,c,R+.04,a-n-.16,.04,r.vueloDelante-.14,!1),en(e.frontal,e,"hierro",[n+.15,c+.04,G-.08],[a-.15,c+.04,G-.08],.9,.18,.025),en(e.frontal,e,"hierro",[n+.15,c+.04,R+.08],[n+.15,c+.04,G-.08],.9,.18,.025),en(e.frontal,e,"hierro",[a-.15,c+.04,R+.08],[a-.15,c+.04,G-.08],.9,.18,.025),r.paneles){let F=a-n-2,q=Math.atan(f);for(let S=0;S<4;S++){let z=n+1+S*(F/4),_=l+(s-l)*.45,y=new Me(Qt(1.6,.05,1),e.m("panelSolar"));y.position.set(z+1.6/2,m(_)+Math.cos(q)*.045,_+Math.sin(q)*.045),y.rotation.x=q,y.castShadow=!0,i.add(y)}}if(r.chimenea){let Y=r.chimenea;we(i,e,r.hastial||"enfoscadoRosa",Y.x,h-1,Y.z,.7,1.9,.6),we(i,e,"teja",Y.x-.08,h+.9,Y.z-.08,.86,.12,.76)}if(b){let Y=b,J=Y.x-Y.ancho/2,Z=Y.x+Y.ancho/2,F=Y.zFrente,q=F-Y.fondo,S=.12,z=m(F)-.12,_=m(q)-.12,y=m(F)+Y.alto,P=y+Y.caida,k=m(F)+Y.antepecho-z,L=Y.ventana[0],W=Y.ventana[1],D=Y.x-L/2;cn(i,e,"blanco","x",F-S/2,J,Z,z,y-z,S,[{a0:D,a1:D+L,s:k,top:k+W}]);let B=.06,j=z+k;we(i,e,"vidrio",D,j,F-S/2-.01,L,W,.02,!1),we(i,e,"negro",D-B,j-B,F-S-.02,L+2*B,B,S+.04),we(i,e,"negro",D-B,j+W,F-S-.02,L+2*B,B,S+.04),we(i,e,"negro",D-B,j,F-S-.02,B,W,S+.04),we(i,e,"negro",D+L,j,F-S-.02,B,W,S+.04);for(let me=1;me<(Y.hojas||1);me++)we(i,e,"negro",D+L*me/Y.hojas-.02,j,F-S-.02,.04,W,S+.04);we(i,e,"blanco",J,_,q,Z-J,P-_,S);let Q=new ln;Q.moveTo(q,_),Q.lineTo(F,z),Q.lineTo(F,y),Q.lineTo(q,P),Q.closePath();let te=new Tn(Q,{depth:S,bevelEnabled:!1});for(let me of[J+S,Z]){let he=new Me(te,e.m("blanco"));he.rotation.y=-Math.PI/2,he.position.set(me,0,0),he.castShadow=!0,he.receiveShadow=!0,i.add(he)}let T=.25,ne=.06,K=.22,$=Y.fondo+T+ne,re=Math.atan2(P-y,Y.fondo),se=(F+T+(q-ne))/2,le=y+(P-y)*((F-se)/Y.fondo)+.04,ue=new Me(Qt(Y.ancho+2*K,.08,$/Math.cos(re)),e.m("hierro"));ue.position.set(Y.x,le,se),ue.rotation.x=re,ue.castShadow=!0,ue.receiveShadow=!0,i.add(ue)}}function Kc(r,e,t){let i=e.group,n=(S,z,_,y,P,k,L,W=!0)=>we(i,e,S,z,_,y,P,k,L,W),a=window.CASA||{},s=15.25,o=8.5,l=4.725,c=7.525,h=10.325,u=r.jardin,d=u.altura,p=a.vueloSur||1.5,f=u.poligono||[[u.x0,u.z0],[u.x1,u.z0],[u.x1,u.z1],[u.x0,u.z1]],v=f.map(S=>S[0]),m=f.map(S=>S[1]),E=Math.min(...v),x=Math.max(...v),g=Math.min(...m),C=Math.max(...m),b=(S,z)=>{let _=!1;for(let y=0,P=f.length-1;y<f.length;P=y++){let k=f[y][0],L=f[y][1],W=f[P][0],D=f[P][1];L>z!=D>z&&S<(W-k)*(z-L)/(D-L||1e-9)+k&&(_=!_)}return _};n("tierraParda",-80,-1.25,-80,160,.25,160,!1),n("tierraParda",-80,-.2,-80,80,.12,80+g,!1),n("tierraParda",s,-.2,-80,80,.12,80+g,!1),n("tierraParda",0,-.2,-80,s,.12,80-o,!1);let w=r.huecoSalon;if(w?(n("tierraParda",0,-.2,0,w.x0,.12,g,!1),n("tierraParda",w.x0,-.2,w.z1,w.x1-w.x0,.12,g-w.z1,!1),n("tierraParda",w.x1,-.2,0,s-w.x1,.12,g,!1)):n("tierraParda",0,-.2,0,s,.12,g,!1),n("tierraParda",-80,-.2,C,160,.12,80,!1),n("tierraParda",x,-.2,g,80-x,.12,C-g,!1),n("tierraParda",-80,-.2,g,E+80,.12,C-g,!1),function(){let y=p-.02,P=f.filter((W,D)=>W[1]<=g+5.2);P.sort((W,D)=>W[0]-D[0]);let k=W=>{if(!P.length)return y+5;if(W<=P[0][0])return P[0][1];if(W>=P[P.length-1][0])return Math.min(y+8,P[P.length-1][1]+(W-P[P.length-1][0])*.15);for(let D=0;D<P.length-1;D++){let B=P[D],j=P[D+1];if(W>=B[0]&&W<=j[0]){let Q=(W-B[0])/Math.max(1e-6,j[0]-B[0]);return B[1]+Q*(j[1]-B[1])}}return y+5},L=1.2;for(let W=-12;W<34;W+=L){let D=Math.min(L,34-W),B=Math.max(y+.4,k(W+D/2)-.08);B>y+.15&&n("hormigonCalle",W,-.1,y,D,.1,B-y,!1)}n("hormigon",-12,-.02,y-.08,46,.08,.1,!1)}(),r.calleNorte){let S=r.calleNorte,z=S.y||3.4;n(S.m,-16,z-.08,S.z0,48,.1,S.z1-S.z0,!1)}if(r.carreteraSur){let S=r.carreteraSur,z=S.angulo||0,_=S.largo||80,y=S.ancho||8.14,P=(k,L,W,D,B,j,Q)=>{let te=new Me(Qt(D,Q,B),e.m(k)),T=S.cx+L*Math.cos(z)-W*Math.sin(z),ne=S.cz+L*Math.sin(z)+W*Math.cos(z);te.position.set(T,j+Q/2,ne),te.rotation.y=-z,te.receiveShadow=!0,i.add(te)};P(S.m,0,0,_,y,0,.14),P("hormigon",0,-(y/2+.6),_,1.2,.02,.08),P("hormigon",0,y/2+.6,_,1.2,.02,.08),P("#ddd",0,0,_,.14,.14,.01)}((S,z,_,y,P,k)=>{let L=z-S,W=y-_,D=new Me(Qt(L,.4,W),e.m(r.ladera.m));D.position.set((S+z)/2,(P+k)/2,(_+y)/2),D.rotation.z=Math.atan2(P-k,L),D.receiveShadow=!0,i.add(D)})(-45,-8.4,-o-8,24,r.ladera.alturaLejos,0),n("tierraParda",E-.5,d-.55,g-.5,x-E+1,.55,C-g+1,!1),function(){let z=new ln;z.moveTo(f[0][0],f[0][1]);for(let k=1;k<f.length;k++)z.lineTo(f[k][0],f[k][1]);z.closePath();let _=new Mr(z),y=e.m(u.m).clone();y.side=bc;let P=new Me(_,y);P.rotation.x=Math.PI/2,P.position.y=d+.03,P.receiveShadow=!0,P.castShadow=!1,i.add(P)}(),function(){for(let _=E-.2;_<x+.2;_+=1.1)for(let y=g-.2;y<C+.2;y+=1.1){let P=_+.55,k=y+1.1/2;if(b(P,k))continue;let L=Math.min(1.1,x+.2-_),W=Math.min(1.1,C+.2-y);n("tierraParda",_,-.16,y,L,.12,W,!1)}}();let O=u.puertaMadera,H=u.escalonesJardin,X=(S,z)=>H&&H.dir==="e"&&S>H.x-.5&&S<H.x+H.peldanos*H.huella-.5&&z>H.z-.5&&z<H.z+H.ancho,M=(S,z)=>!O||O.eje==="x"?!1:Math.abs(S-O.x)<O.ancho/2+.08&&Math.abs(z-O.z)<1.2;for(let S=0;S<f.length;S++){let z=f[S],_=f[(S+1)%f.length],y=_[0]-z[0],P=_[1]-z[1],k=Math.hypot(y,P);if(k<.15)continue;let L=(z[0]+_[0])/2,W=(z[1]+_[1])/2;if(X(L,W))continue;if(M(L,W)){let B=y/k,j=P/k,Q=O.ancho+.06,te=(k-Q)/2;if(te>.12){let T=te,ne=te,K=new Me(Qt(.32,1.15,T),e.m(u.muro));K.position.set(z[0]+B*T/2,d+1.15/2,z[1]+j*T/2),K.rotation.y=Math.atan2(y,P),K.castShadow=!0,K.receiveShadow=!0,i.add(K);let $=new Me(Qt(.32,1.15,ne),e.m(u.muro));$.position.set(_[0]-B*ne/2,d+1.15/2,_[1]-j*ne/2),$.rotation.y=Math.atan2(y,P),$.castShadow=!0,$.receiveShadow=!0,i.add($)}continue}let D=new Me(Qt(.32,1.15,k),e.m(u.muro));D.position.set(L,d+1.15/2,W),D.rotation.y=Math.atan2(y,P),D.castShadow=!0,D.receiveShadow=!0,i.add(D)}if(O&&O.eje==="x"){let S=O.x,z=O.z,_=O.ancho;n("maderaClara",S,-.2,z-.06,.1,1.35,.1),n("maderaClara",S+_-.1,-.2,z-.06,.1,1.35,.1),n("maderaClara",S,1.05,z-.07,_,.08,.08);let y=5,P=(_-.2)/y;for(let k=0;k<y;k++)n("valla",S+.1+k*P,.08,z-.05,.07,.95,.05);n(u.muro,14.6,d,5.02,.4,1.15,.36)}else if(O){let S=O.x,z=O.z,_=O.ancho,y=0;n("maderaClara",S-_/2,y,z-.06,.1,1.15,.1),n("maderaClara",S+_/2-.1,y,z-.06,.1,1.15,.1),n("maderaClara",S-_/2,y+1.05,z-.07,_,.08,.08);let P=7,k=(_-.16)/P;for(let L=0;L<P;L++)n("valla",S-_/2+.1+L*k,y+.08,z-.05,.07,.95,.05)}if(u.escalonesJardin){let S=u.escalonesJardin,z=S.peldanos,_=S.huella,y=S.tabica,P=g;if(S.dir==="e")for(let k=0;k<z;k++){let L=-y*k;n("muroGranito",S.x+k*_,d,S.z,_+.01,L-d+.006,S.ancho)}else{S.z>P+.05&&n("muroGranito",S.x,d,P,S.ancho,-d,S.z-P+.01);for(let k=0;k<z;k++){let L=-y*k;n("muroGranito",S.x,d,S.z+k*_,S.ancho,L-d,_+.01)}}}if(u.piscina&&u.piscina.radio>.2){let S=u.piscina,z=d,_=new Me(new Lt(S.radio,S.radio,S.alto,32,1,!0),e.m("piscina"));_.position.set(S.x,z+S.alto/2,S.z),_.castShadow=!0,_.receiveShadow=!0,i.add(_);let y=new Me(new fr(S.radio-.02,32),e.m("piscina"));y.rotation.x=-Math.PI/2,y.position.set(S.x,z+.03,S.z),i.add(y);let P=new Me(new Lt(S.radio-.06,S.radio-.06,.06,32),e.m("agua"));P.position.set(S.x,z+S.alto-.16,S.z),i.add(P);let k=new Me(new Bi(S.radio,.05,8,32),e.m("blanco"));k.rotation.x=Math.PI/2,k.position.set(S.x,z+S.alto,S.z),i.add(k);let L=S.x,W=S.z-S.radio-.15;n("blanco",L-.35,z,W,.06,S.alto+.25,.06),n("blanco",L+.29,z,W,.06,S.alto+.25,.06);for(let Q=0;Q<5;Q++)n("blanco",L-.35,z+.15+Q*(S.alto/5),W,.7,.04,.22);n("maderaClara",S.x+S.radio-.2,z,S.z-.55,1.3,.12,1.1),n("maderaClara",S.x+S.radio+.15,z+.12,S.z-.45,.9,.1,.85);let D=[S.x-1.6,S.z+S.radio+.7],B=[S.x+2.4,S.z+S.radio+.7],j=[S.x+2.4,S.z-.4];for(let Q of[[D,B],[B,j]]){let[te,T]=Q[0],[ne,K]=Q[1],$=Math.hypot(ne-te,K-T),re=Math.max(2,Math.round($/.16));for(let se=0;se<=re;se++){let le=se/re;n("valla",te+(ne-te)*le-.02,z,T+(K-T)*le-.02,.04,1.05,.04)}ft(i,e,"valla",[te,z+1,T],[ne,z+1,K],.04,.06)}}let R=u.cenadores||(u.sombrilla?[u.sombrilla]:[]);for(let S of R){let z=S.lado,_=d;for(let[y,P]of[[0,0],[z,0],[0,z],[z,z]])n("tronco",S.x-z/2+y-.04,_,S.z-z/2+P-.04,.08,2.35,.08);n("lonaBeige",S.x-z/2-.15,_+2.3,S.z-z/2-.15,z+.3,.06,z+.3),n("maderaClara",S.x-.9,_+.72,S.z-.45,1.8,.05,.9),n("maderaOscura",S.x-.08,_,S.z-.08,.16,.72,.16),n("maderaClara",S.x-.9,_+.42,S.z-.85,1.8,.08,.28),n("maderaClara",S.x-.9,_+.42,S.z+.55,1.8,.08,.28)}for(let S of u.vallaTablas||[])for(let z=0;z<S.length-1;z++){let[_,y]=S[z],[P,k]=S[z+1];en(i,e,"valla",[_,d,y],[P,d,k],1.15,.13,.09)}for(let S of u.vallaListones||[])for(let z=0;z<S.length-1;z++){let[_,y]=S[z],[P,k]=S[z+1],L=Math.hypot(P-_,k-y),W=Math.max(1,Math.round(L/2));for(let D=0;D<=W;D++){let B=D/W;n("valla",_+(P-_)*B-.06,d,y+(k-y)*B-.06,.12,1,.12)}ft(i,e,"valla",[_,d+.9,y],[P,d+.9,k],.08,.14),ft(i,e,"valla",[_,d+.5,y],[P,d+.5,k],.08,.14)}for(let[S,z]of u.arbustos||[]){let _=new Me(new ai(.65,1),e.m("hoja"));_.scale.set(1,.85,1),_.position.set(S,d+.45,z),_.castShadow=!0,i.add(_)}let G=new vr(1,0);for(let[S,z]of u.rocas||[]){let _=new Me(G,e.m("roca"));_.scale.set(1.5,.7,1.15),_.rotation.y=S,_.position.set(S,d+.45,z),_.castShadow=!0,i.add(_)}let V=(S,z,_,y=1)=>{};for(let[S,z]of u.arboles||[])V(S,d,z);for(let[S,z,_]of r.arbolesSueltos||[])V(S,0,z,_||1);for(let[S,z,_]of r.rocasSueltas||[]){let y=new Me(G,e.m("roca"));y.scale.set(1.3*(_||1),.85*(_||1),1.05*(_||1)),y.rotation.y=S*3,y.position.set(S,.35*(_||1),z),y.castShadow=!0,i.add(y)}if(function(){let z=r.calleNorte;if(!z)return;let _=z.y||3.4,y=z.z1,P=r.escaleraEste||{},k=P.huella||.3,L=P.peldanos1||11,W=P.peldanos2||9,D=P.x0||15.2,B=P.z0||1.32,j=P.ancho||1.22,Q=P.xRellano||D+L*k,te=B-W*k,T=Fo(91),ne=e.m("roca"),K=(se,le,ue,me,he,ge,be,Fe,xe)=>{let Ce=Math.max(.25,(_-.04-le)/1.65);ue<y+.8&&(he=Math.min(he,Ce));let Se=new Me(G,ne);Se.scale.set(me,he,ge),Se.rotation.set(be,Fe,xe),Se.position.set(se,le+he*.68,ue),Se.castShadow=!0,Se.receiveShadow=!0,i.add(Se)},$=(se,le,ue)=>{let me=ue||1;if(se<15.45+me*.4&&le>-8.7&&le<2||se>D-.5&&se<Q+j+.45&&le>B-.35&&le<B+j+.45||se>Q-.35&&se<Q+j+.45&&le>te-.45&&le<B+.4)return!0;for(let he of u.cenadores||[])if(Math.abs(se-he.x)<he.lado/2+me*.5&&Math.abs(le-he.z)<he.lado/2+me*.5)return!0;return le>3.2&&se<17};for(let se=0;se<85;se++){let le=15.6+T()*8,ue=y-1.2+T()*10,me=.7+T()*1.15,he=.65+T()*1.15;if($(le,ue,Math.max(me,he)))continue;let ge=ue-y,be=_-Math.max(0,ge)*.22;be=Math.max(.9,Math.min(_,be+(T()-.5)*.5));let Fe=Math.max(.5,be/1.5);K(le,-.08,ue,me,Fe,he,(T()-.5)*.8,T()*6.3,(T()-.5)*.5)}for(let se=0;se<22;se++){let le=16+T()*6.8,ue=y+.3+T()*6.8,me=1.1+T()*1.3,he=.9+T()*1.1;$(le,ue,Math.max(me,he)*.6)||K(le,-.05,ue,me,.28+T()*.3,he,(T()-.5)*.35,T()*6.3,(T()-.5)*.25)}let re=te-.5;for(let se=0;se<28;se++){let le=16.4+T()*5.6,ue=re-.6+T()*1.6,me=.85+T()*1,he=.7+T()*.9;if($(le,ue,Math.max(me,he)))continue;let ge=1.3+T()*1.1;K(le,-.08,ue,me,ge,he,(T()-.5)*.7,T()*6.3,(T()-.5)*.4)}for(let se=0;se<32;se++){let le=-3+T()*26,ue=y-.25-T()*2;if(le>-.3&&le<15.6&&ue>-8.85)continue;let me=.8+T()*1.05,he=.7+T()*.95,ge=1.4+T()*.6;K(le,-.08,ue,me,ge,he,(T()-.5)*.6,T()*6.3,(T()-.5)*.4)}}(),r.escaleraEste){let S=r.escaleraEste,z=S.huella||.3,_=S.tabica||.17,y=S.ancho||1.2,P=S.y0||0,k=S.peldanos1||6,L=S.peldanos2||4,W=S.xRellano?(S.xRellano-S.x0)/k:z,D={e:[1,0],n:[0,-1],s:[0,1],w:[-1,0]},B={e:[0,1],n:[1,0],s:[1,0],w:[0,1]},j=-.02,Q=($e,je,Ue,Qe,I,pe)=>{let[_e,ye]=D[Ue],Ye=[];for(let ke=0;ke<Qe;ke++){let Xe=$e+_e*ke*pe,nt=je+ye*ke*pe,gt=I+ke*_,st=_e<0?Xe+_e*pe:Xe,St=ye<0?nt+ye*pe:nt,Et=_e!==0?pe+.01:y,tn=ye!==0?pe+.01:y,Er=gt+_-j;n("muroGranito",st,j,St,Et,Er,tn),n("granito",st,gt+_,St,Et,.03,tn),Ye.push({x:Xe,z:nt,y:gt,dir:Ue})}let Ve=$e+_e*Qe*pe,He=je+ye*Qe*pe,ot=I+Qe*_;return{xEnd:Ve,zEnd:He,yEnd:ot,x0:$e,z0:je,y0:I,dir:Ue,n:Qe,pts:Ye}},te=($e,je,Ue,Qe,I,pe,_e)=>{let[ye,Ye]=D[Ue],[Ve,He]=B[Ue],ot=.07+pe*(y-.14),ke=1.05,Xe=[];for(let st=0;st<=Qe;st++){let St=$e+ye*st*_e+Ve*ot,Et=je+Ye*st*_e+He*ot,tn=I+st*_;n("maderaClara",St-.04,tn,Et-.04,.08,ke,.08),Xe.push({x:St,z:Et,y:tn})}let nt=Xe[0],gt=Xe[Xe.length-1];ft(i,e,"maderaClara",[nt.x,nt.y+ke-.02,nt.z],[gt.x,gt.y+ke-.02,gt.z],.07,.08),ft(i,e,"maderaClara",[nt.x,nt.y+.5,nt.z],[gt.x,gt.y+.5,gt.z],.05,.05);for(let st=0;st<Xe.length-1;st++){let St=Xe[st],Et=Xe[st+1];ft(i,e,"maderaClara",[St.x,St.y+.12,St.z],[Et.x,Et.y+ke-.1,Et.z],.04,.04),ft(i,e,"maderaClara",[St.x,St.y+ke-.1,St.z],[Et.x,Et.y+.12,Et.z],.04,.04)}},T=($e,je,Ue,Qe,I,pe={})=>{let ye=Math.hypot(Ue-$e,Qe-je);if(ye<.08)return;let Ye=Math.max(1,Math.round(ye/.4)),Ve=[];for(let ke=0;ke<=Ye;ke++){let Xe=ke/Ye,nt=$e+(Ue-$e)*Xe,gt=je+(Qe-je)*Xe;pe.sinPrimero&&ke===0||pe.sinUltimo&&ke===Ye||n("maderaClara",nt-.04,I,gt-.04,.08,1.05,.08),Ve.push({x:nt,z:gt,y:I})}let He=Ve[0],ot=Ve[Ve.length-1];ft(i,e,"maderaClara",[He.x,He.y+1.05-.02,He.z],[ot.x,ot.y+1.05-.02,ot.z],.07,.08),ft(i,e,"maderaClara",[He.x,He.y+.5,He.z],[ot.x,ot.y+.5,ot.z],.05,.05);for(let ke=0;ke<Ve.length-1;ke++){let Xe=Ve[ke],nt=Ve[ke+1];ft(i,e,"maderaClara",[Xe.x,Xe.y+.12,Xe.z],[nt.x,nt.y+1.05-.1,nt.z],.04,.04),ft(i,e,"maderaClara",[Xe.x,Xe.y+1.05-.1,Xe.z],[nt.x,nt.y+.12,nt.z],.04,.04)}},ne=Q(S.x0,S.z0,S.dir1||"e",k,P,W);te(S.x0,S.z0,S.dir1||"e",k,P,0,W),te(S.x0,S.z0,S.dir1||"e",k,P,1,W);let K=ne.yEnd,$=ne.xEnd,re=S.z0,se=K,le=Math.min(ne.xEnd-.05,$),ue=Math.max(ne.xEnd+.15,$+y),me=Math.min(S.z0,ne.zEnd)-(S.xRellano?0:.1),he=Math.max(S.z0+y,ne.zEnd+.15);n("muroGranito",le,j,me,Math.max(.5,ue-le),K-j,Math.max(.5,he-me)),n("muroGranito",le,K,me,Math.max(.5,ue-le),.1,Math.max(.5,he-me));let ge=Q($,re,S.dir2||"n",L,se,z);S.xRellano||te($,re,S.dir2||"n",L,se,0,z),te($,re,S.dir2||"n",L,se,1,z);let be=.07+(y-.14),Fe=$+be,xe=S.z0+be,Ce=ne.xEnd,Se=re;T(Ce,xe,Fe,xe,K,{sinPrimero:!0,sinUltimo:!1}),T(Fe,xe,Fe,Se,K,{sinPrimero:!0,sinUltimo:!0});let Dt=ge.yEnd,Ct=ge.zEnd;if(S.llegaCalleAlta){let $e=r.calleNorte&&r.calleNorte.z1||-o-.6,je=r.calleNorte&&r.calleNorte.y||Dt,Qe=Ct-.1,I=S.xRellano||16.55,pe=S.xRellano?21.75-I:5.2,_e=Qe-$e;_e>.3&&(n("hormigon",I,je-.08,$e,pe,.1,_e,!1),S.xRellano&&n("muroGranito",I,j,$e,y,je-.08-j,_e))}n("enfoscadoRosa",S.x0-.02,P,S.z0-.04,.1,.1,y+.08)}(function(){let z=r.letrero||{x:16.55,z:2.72,y:0};n("muroGranito",z.x,z.y,z.z,.18,.62,.7);let _=document.createElement("canvas");_.width=512,_.height=384;let y=_.getContext("2d");y.fillStyle="#c5c0b4",y.fillRect(0,0,512,384),y.fillStyle="#2a2a28",y.font="bold 64px Georgia, serif",y.textAlign="center",y.fillText("HOYO de los",256,140),y.font="bold 86px Georgia, serif",y.fillText("LOBOS",256,250),y.beginPath(),y.moveTo(150,340),y.lineTo(220,280),y.lineTo(260,320),y.lineTo(310,260),y.lineTo(370,340),y.closePath(),y.strokeStyle="#2a2a28",y.lineWidth=8,y.stroke();let P=new Hn(_);P.colorSpace=tt;let k=new ni({map:P}),L=new Me(new Oi(.68,.52),k);L.position.set(z.x-.01,z.y+.36,z.z+.35),L.rotation.y=-Math.PI/2,i.add(L)})();for(let S of r.bajantes||[])n("bandaGris",S.x,S.y0||0,S.z,.07,(S.h||4.4)-(S.y0||0),.07);(function(){for(let[z,_,y]of[[14.55,1.55,.45],[14.85,1.62,.38]]){let P=new Me(new ai(y,1),e.m("hoja"));P.scale.set(1,1.3,1),P.position.set(z,y*.7,_),P.castShadow=!0,i.add(P)}for(let z=0;z<5;z++)n("valla",14.45+z*.1,0,1.72,.03,.28,.03);ft(i,e,"valla",[14.45,.26,1.73],[14.9,.26,1.73],.02,.02)})(),function(){let z=r.barbacoa;if(!z)return;let _=z.x,y=z.z,P=z.y||0,k=z.ancho,L=z.fondo,W=z.altoCuerpo||.85,D=z.altoChimenea||2.15;n("muroGranito",_,P,y,k,W,L),n("negro",_+.18,P+.28,y-.02,k-.36,W-.4,.1),n("ladrilloAntepecho",_+.15,P+W-.1,y-.03,k-.3,.1,L+.04);let B=_+k*.55,j=y+L*.35,Q=.42,te=.38;n("ladrilloAntepecho",B,P+W,j,Q,D-W-.28,te),n("muroGranito",B-.1,P+D-.28,j-.08,Q+.2,.14,te+.16),n("muroGranito",B-.04,P+D-.14,j-.02,.18,.18,.16),n("muroGranito",B+Q-.14,P+D-.14,j+.06,.16,.16,.14);let T=z.valla;if(T){let ne=T.x0,K=T.z0,$=T.x1,re=T.z1,se=T.alto||1.3,le=Math.hypot($-ne,re-K),ue=Math.max(4,Math.round(le/.11));for(let me=0;me<=ue;me++){let he=me/ue,ge=ne+($-ne)*he,be=K+(re-K)*he;n("valla",ge-.02,P,be-.02,.04,se,.04)}ft(i,e,"valla",[ne,P+se-.04,K],[$,P+se-.04,re],.05,.05),ft(i,e,"valla",[ne,P+se*.55,K],[$,P+se*.55,re],.04,.04)}}();for(let S of r.vecinos||[]){let z=S.m||"piedraFachada",_=S.techo||"tejaRoja";n(z,S.x,0,S.z,S.w,S.h,S.d);let y=S.x-.25,P=S.w+.5,k=S.z-.25,L=S.d+.5,W=S.h,D=S.h+1.35,B=k+L/2,j=(Q,te,T,ne)=>{let K=Math.hypot(T-Q,ne-te),$=new Me(Qt(P,.18,K),e.m(_));$.position.set(y+P/2,(te+ne)/2+.09,(Q+T)/2),$.rotation.x=Math.atan2(ne-te,Q-T),$.castShadow=!0,$.receiveShadow=!0,i.add($)};j(k,W,B,D),j(B,D,k+L,W),n(z,S.x-.04,S.h,B-.2,.22,1.35,.4)}let ee=(S,z,_,y,P,k)=>n("bandaGris",S,z,_,y,P,k,!1),Y=.04;for(let S of[l-.12,c-.12,h-.18])ee(-Y,S,-o-Y,s+2*Y,.22,Y),ee(-Y,S,-o,Y,.22,o+Y),ee(s,S,-o,Y,.22,o+Y);let J=(S,z,_,y,P)=>{S==="n"?(n("maderaOscura",_,z,-o-.05,y,P,.07),n("negro",_+.06,z+.06,-o-.06,y-.12,P-.12,.04)):S==="w"?(n("maderaOscura",-.06,z,_,.07,P,y),n("negro",-.07,z+.06,_+.06,.04,P-.12,y-.12)):S==="e"&&(n("maderaOscura",s-.01,z,_,.07,P,y),n("negro",s+.03,z+.06,_+.06,.04,P-.12,y-.12))},Z=[{y:1.15,h:.95},{y:l+1.05,h:.95},{y:c+1.05,h:.95}];for(let S of Z)for(let z=0;z<5;z++)J("n",S.y,1.4+z*2.6,.85,S.h);for(let S of Z)J("w",S.y,-6.4,.85,S.h),J("w",S.y,-3.2,.85,S.h);for(let S of Z)J("e",S.y,-6.2,.85,S.h),J("e",S.y,-2.4,.85,S.h);let F=Fo(42);for(let S=0;S<16;S++){let z=-40+F()*28,_=-10+F()*30;V(z,-1.2-Math.max(0,(-8-z)*.08),_,.8+F()*.6)}for(let S=0;S<12;S++){let z=E-2+F()*(x-E+8),_=C+1.5+F()*8;b(z,_)||V(z,-.4,_,.7+F()*.6)}for(let S=0;S<8;S++){let z=22+F()*25,_=8+F()*20;V(z,-.4,_,.7+F()*.5)}for(let[S,z,_,y]of[[-80,-40,50,28],[-30,-90,65,36],[40,-100,45,24]]){let P=new Me(new gr(_,y,7),new Fi({color:"#93a8a3",roughness:1,flatShading:!0}));P.position.set(S,y/2-8,z),i.add(P)}let q=[];for(let S of r.zonas||[]){let z=we(i,e,u.m,S.x,S.y+.001,S.z,S.w,.01,S.d,!1);z.material=new ni({transparent:!0,opacity:0,depthWrite:!1});let _={data:S,planta:{id:"ext",nombre:"Exterior",nivel:S.y},capa:e,nivel:S.y,alto:1,suelo:z,exterior:!0};z.userData.hab=_,e.pick.push(z),q.push(_)}return q}function $c(r){for(let e of[r.group,r.frontal]){e.updateMatrixWorld(!0);let t=new Re().copy(e.matrixWorld).invert(),i=new Map,n=[];e.traverse(a=>{if(a===e||e===r.group&&Dd(a,r.frontal)||!(a.isMesh||a.isInstancedMesh)||Array.isArray(a.material)||a.userData.hab||!a.material.isMeshStandardMaterial||!Object.values(r.mats).includes(a.material))return;let s=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let c of Object.keys(s.attributes))["position","normal","uv"].includes(c)||s.deleteAttribute(c);let o=new Re().multiplyMatrices(t,a.matrixWorld),l=i.get(a.material)||[];if(i.set(a.material,l),a.isInstancedMesh){let c=new Re;for(let h=0;h<a.count;h++)a.getMatrixAt(h,c),l.push(s.clone().applyMatrix4(new Re().multiplyMatrices(o,c)))}else l.push(s.applyMatrix4(o));n.push(a)}),n.forEach(a=>a.parent.remove(a));for(let[a,s]of i){let o=qc(s,!1);if(!o)continue;let l=new Me(o,a);l.castShadow=!0,l.receiveShadow=!0,e.add(l),s.forEach(c=>c.dispose())}}}function Dd(r,e){for(let t=r.parent;t;t=t.parent)if(t===e)return!0;return!1}function Od(r,e,t,i){var u,d,p;let n=document.createElement("canvas");n.width=n.height=128;let a=n.getContext("2d");a.fillStyle="#263d32",a.beginPath(),a.arc(64,64,58,0,Math.PI*2),a.fill(),a.lineWidth=6,a.strokeStyle="#fffaf1",a.stroke(),a.fillStyle="#fffaf1",a.font="bold 72px Georgia, serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(e.numero),64,70);let s=new Hn(n);s.colorSpace=tt;let o=new ur({map:s,depthTest:!0,transparent:!0});o.userData={opacidad:1,transparente:!0},r.mats["numero-"+e.id]=o;let l=new Ca(o);l.scale.set(.85,.85,1);let c=e.etiqueta||{},h=window.CASA&&window.CASA.vueloSur||1.5;l.position.set((u=c.x)!=null?u:e.x+e.w/2,t+((d=c.y)!=null?d:1.9),(p=c.z)!=null?p:i+.35+h+.2),l.renderOrder=5,l.userData.numero=e.numero,r.group.add(l),r.numeros=r.numeros||[],r.numeros.push(l)}var Ho={nombre:"Hoyo de los Lobos",version:"web-scroll 1",vueloSur:1.5,materiales:{pizarra:{color:"#625c56",textura:"pizarra",escala:.6},tarima:{color:"#a8794a",textura:"tablas",escala:1},crema:{color:"#efe1c3"},zocalo:{color:"#9a6232",textura:"tablas",escala:.9},madera:{color:"#9a6232",textura:"tablas",escala:1.2},maderaOscura:{color:"#5e3a1f",textura:"tablas",escala:1},maderaClara:{color:"#c08a4e",textura:"tablas",escala:1},puertaMadera:{color:"#b5822f",textura:"tablas",escala:.8},desconocido:{color:"#b9b2a6",textura:"rayado",escala:1},granito:{color:"#3c3e41"},piedraBarra:{color:"#7d7466",textura:"lajas",escala:.8},azulejoBlanco:{color:"#f2f1ec",textura:"azulejo",escala:.3},azulejoNaranja:{color:"#d5683a",textura:"azulejo",escala:.3},azulejoBeige:{color:"#d9cbb8",textura:"azulejo",escala:.3},azulejoAzul:{color:"#6a93b0",textura:"azulejo",escala:.3},azulejoGris:{color:"#9ea3a6",textura:"azulejo",escala:.4},terrazo:{color:"#8f8a80",textura:"pizarra",escala:.4},acero:{color:"#c4c8cc",metal:.6},blanco:{color:"#f4f4f1"},negro:{color:"#26282a"},colchaBlanca:{color:"#f1efe9"},luz:{color:"#fff3c8",emisivo:"#ffd98a"},enfoscadoRosa:{color:"#cf8273",textura:"enfoscado",escala:2},ocre:{color:"#c9a483"},piedraFachada:{color:"#b3a68f",textura:"sillares",escala:1.6},sofito:{color:"#8e4f2a",textura:"tablas",escala:1},maderaBarniz:{color:"#c56a2a",textura:"tablas",escala:.8},pilarRosa:{color:"#d7b09e",textura:"enfoscado",escala:2},techoPorche:{color:"#e0c4b4"},hierro:{color:"#2e3236",metal:.4},asfalto:{color:"#4a4a4a"},bandaGris:{color:"#8a8b8d"},panelSolar:{color:"#1a1c22",metal:.35},tejaRoja:{color:"#8a4a32",textura:"tejas",escala:.5},lonaBeige:{color:"#e6d3b0"},vidrio:{color:"#9cc2d4",vidrio:!0},teja:{color:"#2a2c2e",textura:"tejas",escala:.5},cesped:{color:"#5e8e3a",textura:"cesped",escala:2},tierra:{color:"#8a8a55",textura:"cesped",escala:4},tierraParda:{color:"#a39472"},cubiertaBlanca:{color:"#e8e4da"},hormigon:{color:"#b8b4aa",textura:"enfoscado",escala:3},hormigonCalle:{color:"#c9c6bc",textura:"enfoscado",escala:3.5},ladrilloAntepecho:{color:"#b56a48"},muroGranito:{color:"#9c968a",textura:"sillares",escala:1.2},roca:{color:"#8f8b84"},agua:{color:"#5fc8ea"},piscina:{color:"#3b3e43"},valla:{color:"#b9814a"},verdeBanco:{color:"#1c3f2c"},futon:{color:"#c98a63"},mimbre:{color:"#b88a4e"},rojoLibro:{color:"#8a2f2a"},azulLibro:{color:"#2f4a7a"},libreria:{color:"#7a3f22"},sillonRayas:{color:"#d8cfb6"},piedraGris:{color:"#9aa1a3",textura:"lajas",escala:.7},cortina:{color:"#f3f1ea"},bovedaBlanca:{color:"#f1eee6"},lona:{color:"#f2efe6"},hoja:{color:"#4f7f34"},hojaOscura:{color:"#3c6a2a"},tronco:{color:"#6b5641"},vecino:{color:"#e3d6bf",textura:"enfoscado",escala:2}},contorno:{x:.35,z:-8.15,w:14.55,d:7.8},plantas:[{id:"pb",nombre:"Planta baja",corto:"Baja",nivel:0,altura:4.725,losa:.325,fachada:{S:"enfoscadoRosa",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-5.55,w:3.4,d:4.55,id:"pb-almacen",nombre:"Almac\xE9n",tipo:"estancia",suelo:"terrazo",pared:"crema",elevacion:-.175,alto:2.425,huecos:[{lado:"N",pos:2.2,ancho:.9,tipo:"puerta",alto:2.05},{lado:"S",pos:.2,ancho:.85,tipo:"puertaNegra",antepecho:.175,alto:2}],muebles:[{t:"puertaInterior",x:2.2,z:-.075,w:.9,d:.3}]},{x:.35,z:-8.15,w:2,d:2.6,id:"pb-aseos",nombre:"Aseos p\xFAblicos",tipo:"estancia",suelo:"terrazo",pared:"azulejoBeige",elevacion:-.175,alto:2.425,huecos:[{lado:"E",pos:.25,ancho:.8,tipo:"puerta",alto:2.05},{lado:"E",pos:1.55,ancho:.8,tipo:"puerta",alto:2.05}],muebles:[{t:"inodoro",x:.2,z:.2},{t:"inodoro",x:.2,z:1.2},{t:"tabique",x:0,z:1.26,w:2,d:.06,h:2,m:"azulejoBeige"}]},{x:2.35,z:-8.15,w:3.1999999999999997,d:2.6,id:"pb-hall-aseos",nombre:"Hall de los aseos",tipo:"estancia",suelo:"terrazo",pared:"crema",zocalo:!0,abiertos:["S","E","W"],elevacion:-.175},{x:3.75,z:-5.55,w:3.85,d:4.55,id:"pb-acceso",nombre:"Acceso y escalera",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,elevacion:-.175,alto:2.425,abiertos:["E","N"],huecos:[{lado:"S",pos:1.1449999999999996,ancho:1.8,tipo:"puertaExterior",antepecho:.175,alto:2.25,retranqueo:.09}],muebles:[{t:"tarima",x:0,z:3.33,w:2.85,d:1.22,h:.175,bulto:0,m:"pizarra"}]},{x:7.6,z:-5.55,w:7.3,d:5.2,id:"pb-salon-comedor",nombre:"Sal\xF3n y comedor",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,elevacion:-.175,alto:4.574999999999999,abiertos:["W","S"],acento:{lado:"E",m:"ocre"},huecos:[{lado:"S",pos:.4,ancho:3,tipo:"ventana",antepecho:.32499999999999996,alto:3.7,enrasadoPilares:!0},{lado:"S",pos:4.05,ancho:3,tipo:"ventana",antepecho:.32499999999999996,alto:3.7,enrasadoPilares:!0},{lado:"N",pos:0,ancho:2.89,tipo:"paso",alto:4.9}],muebles:[{t:"chimeneaRasante",x:7.110000000000001,z:1.5,w:.04,d:1.92,h:1.25},{t:"aplique",x:7.030000000000001,z:1.79,y:2},{t:"aplique",x:7.030000000000001,z:2.54,y:2},{t:"aplique",x:7.030000000000001,z:3.29,y:2},{t:"sofa",x:4.76,z:.14999999999999947,w:2.39,d:.85,m:"futon"},{t:"sofa",x:6.245000000000001,z:4.3149999999999995,w:.95,d:.66,m:"futon",giro:90,sinBrazos:!0},{t:"sofa",x:4.880000000000001,z:5.12,w:1.51,d:.68,m:"futon",giro:180,sinBrazos:!0},{t:"sofa",x:6.390000000000001,z:5.12,w:.66,d:.68,m:"futon",giro:180,sinBrazos:!0},{t:"mesaFila",x:.9500000000000011,z:1.83,w:4.1,d:1.01,nN:6,nS:7,m:"madera"},{t:"mesaFila",x:1,z:3.6399999999999997,w:4.04,d:.74,nN:6,nS:7,m:"madera"},{t:"escultura",x:3.4000000000000004,z:2.2,w:2.6,d:1.3,y:3.375}]},{x:8.89,z:-8.15,w:1.6,d:2.6,id:"pb-bar",nombre:"Recepci\xF3n y bar",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,abiertos:["W","S"],elevacion:-.175,acento:{lado:"E",m:"ocre"},huecos:[{lado:"E",pos:1,ancho:.9,tipo:"puerta",alto:2.05}],muebles:[{t:"puertaInterior",x:1.1499999999999997,z:1.3000000000000003,w:.9,d:.3,giro:90},{t:"barraC",x:-1.0100000000000007,z:.15000000000000036,w:2.46,d:2.67,h:1.05,tN:.62,tW:.72,pw:2.05,pd:.71},{t:"taburete",x:-.5899999999999999,z:3.0300000000000002,w:.4,d:.4},{t:"taburete",x:.05999999999999872,z:3.0300000000000002,w:.4,d:.4}]},{x:10.49,z:-8.15,w:4.41,d:2.6,id:"pb-cocina",nombre:"Cocina",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",elevacion:-.175,huecos:[{lado:"E",pos:.8,ancho:1,tipo:"ventana",antepecho:1.2750000000000001,alto:1},{lado:"S",pos:.608,ancho:1.2,tipo:"paso",alto:3.95},{lado:"W",pos:1,ancho:.9,tipo:"puerta",alto:2.05}],muebles:[{t:"encimera",x:.1,z:.1,w:2.4,d:.65,h:.9,m:"acero",azulejo:"azulejoBlanco"},{t:"fogones",x:2.5,z:.1,w:1.1,d:.7,h:.9},{t:"puertaCocina",x:.608,z:2.45,w:1.2,d:.3}]},{x:5.55,z:-8.15,w:3.3400000000000007,d:2.6,id:"pb-rellano",nombre:"Sal\xF3n norte y rellano de la escalera",tipo:"estancia",suelo:"pizarra",pared:"crema",zocalo:!0,abiertos:["S","E","W"],elevacion:-.175,muebles:[{t:"sillaMimbre",x:.27000000000000046,z:.20999999999999996,w:.62,d:.62},{t:"sillaMimbre",x:1.1800000000000006,z:.20999999999999996,w:.62,d:.62},{t:"sofa",x:-1.2249999999999996,z:4.425000000000001,w:2.15,d:.86,m:"futon",giro:-90}]}],escaleras:[{x:3.93,z:-2.2199999999999998,largo:4.42,ancho:1,dir:"-z",sube:2.45,peldanos:14,m:"granito",barandilla:"E",barandaM:"hierro"}],soportal:{x0:.35,x1:7.25,alto:4.3999999999999995,altoMuro:2.25,zMuro:-1},exterior:{bancoVerde:{x:3.55,z:-.94,ancho:1.2,fondo:.42,altoAsiento:.43,altoRespaldo:.82},pilares:{z:1.225,lado:.55,xs:[.325,3.975,7.625,11.274999999999999,14.924999999999999],m:"pilarRosa",alto:4.725},suelo:{x:-.15,z:0,w:15.55,d:1.5,m:"hormigon"}}},{id:"ent",nombre:"Entreplanta",corto:"Ent.",nivel:0,nivelCamara:2.45,altura:4.725,losa:.325,sinCascara:!0,muroRetr:{zMuro:-1,x0:.35,x1:7.6,xLleno:3.93,y0:2.25,y1:4.3999999999999995},fachada:{S:"enfoscadoRosa",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-8.15,w:3.58,d:7.15,id:"hab-1",numero:1,nombre:"Habitaci\xF3n 1 \xB7 dormitorio de la entreplanta",tipo:"estancia",terraza:!1,suelo:"tarima",pared:"crema",elevacion:2.45,alto:1.9499999999999995,huecos:[{lado:"S",pos:.78,ancho:.6,tipo:"ventana",antepecho:.8,alto:1.1},{lado:"S",pos:1.95,ancho:1.15,tipo:"ventana",antepecho:.8,alto:1},{lado:"E",pos:0,ancho:1.5,tipo:"paso",alto:1.95}],etiqueta:{y:.2,z:5.6,x:2.4},muebles:[{t:"tarima",x:.15,z:.15,w:2.47,d:2.49,h:.012,y:.004,bulto:0,m:"terrazo"},{t:"tabique",x:2.62,z:0,w:.1,d:2.74,h:1.95,m:"azulejoBlanco"},{t:"tabique",x:1.92,z:2.64,w:.78,d:.1,h:1.95,m:"azulejoBlanco"},{t:"banera",x:1.85,z:.15,w:.77,d:2.47,h:.55},{t:"inodoro",x:.25,z:.65,w:.4,d:.6,giro:-90},{t:"lavabo",x:1.05,z:.17,w:.5,d:.42},{t:"armario",x:.15,z:1.67,w:1.06,d:.97,h:1.95,m:"madera"},{t:"tabique",x:2.72,z:1.465,w:.71,d:.1,h:.15,y:1.8,m:"crema"},{t:"tabique",x:2.72,z:1.44,w:.05,d:.15,h:1.8,m:"maderaOscura"},{t:"tabique",x:3.38,z:1.44,w:.05,d:.15,h:1.8,m:"maderaOscura"},{t:"cama",x:.17,z:4.18,w:2,d:1.6,m:"colchaBlanca",cabecero:"W"}]},{x:4.2,z:-6.64,w:3.4,d:5.64,id:"pb-ent-hueco-escalera",nombre:"Hueco de la escalera en la entreplanta",tipo:"vacio",pared:"crema",abiertos:["N","S","E","W"],elevacion:2.45,alto:1.9499999999999995},{x:7.6,z:-8.15,w:7.3,d:7.8,id:"pb-ent-vacio-salon",nombre:"Doble altura sobre el sal\xF3n",tipo:"vacio",pared:"crema",abiertos:["N","S","E","W"],elevacion:2.45,alto:1.9499999999999995},{x:3.93,z:-8.15,w:1,d:1.51,id:"pb-ent-descansillo",nombre:"Descansillo de la escalera en la entreplanta",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["W","S","E"],elevacion:2.45,alto:1.9499999999999995}],escaleras:[{x:5.5,z:-8.15,largo:3.4799999999999995,ancho:1,dir:"+x",y:2.45,sube:2.2749999999999995,peldanos:13,m:"granito",barandilla:"S"}],barandillas:[{x0:4.88,z0:-6.64,x1:4.88,z1:-7.19,y:2.45},{x0:4.88,z0:-7.19,x1:5.5,z1:-7.19,y:2.45}],losas:[{x:4.3,z:-8.15,w:1.3,d:.96,y:2.45,m:"granito"}]},{id:"p1",nombre:"Planta primera",corto:"1\xAA",nivel:4.725,altura:2.8000000000000007,losa:.325,fachada:{S:"piedraFachada",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-8.15,w:2.52,d:2.8500000000000005,id:"p1-apt-o-dorm",numero:null,banoDe:5,nombre:"Dormitorio del apartamento 5",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"N",pos:.4,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:.345,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"},{t:"cama",x:1.405,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:.35,z:-5.3,w:2.52,d:1.3699999999999997,id:"p1-apt-o-bano",numero:null,banoDe:5,nombre:"Ba\xF1o del apartamento 5",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"banera",x:.17,z:.1,w:.65,d:1.15},{t:"inodoro",x:.99,z:.7,w:.38,d:.61,giro:180},{t:"lavabo",x:1.77,z:.89,w:.5,d:.42,giro:180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:2.87,z:-8.15,w:1.455,d:2.7,id:"p1-apt-o-vest",numero:null,banoDe:5,nombre:"Vest\xEDbulo del apartamento 5",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.03,z:.15,w:1.3,d:.55,h:2.1,m:"madera"}]},{x:2.87,z:-5.45,w:1.455,d:1.52,id:"p1-apt-o-cocina",numero:null,banoDe:5,nombre:"Cocina del apartamento 5",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.73,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja"},{t:"placa",x:.75,z:.05,w:.56,d:.55,y:.9},{t:"fregadero",x:.75,z:.67,w:.56,d:.6,y:.9}],zocalo:!1,acento:null},{x:.35,z:-3.93,w:3.975,d:3.58,id:"p1-apt-o-salon",numero:5,nombre:"Habitaci\xF3n 5 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:0,ancho:1.35,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:1.35,ancho:.8,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:2.15,ancho:.65,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:.17,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"cama",x:.17,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"mesa",x:3.01,z:1.63,w:.84,d:1.28,h:.75,m:"madera"},{t:"silla",x:2.76,z:1.73,w:.42,d:.42,m:"madera",giro:-90},{t:"silla",x:2.76,z:2.36,w:.42,d:.42,m:"madera",giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:1.8125}},{x:12.379999999999999,z:-8.15,w:2.5200000000000014,d:2.8500000000000005,id:"p1-apt-e-dorm",numero:null,banoDe:2,nombre:"Dormitorio del apartamento 2",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"E",pos:.3,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:1.425,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0},{t:"cama",x:.365,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:12.379999999999999,z:-5.3,w:2.5200000000000014,d:1.3699999999999997,id:"p1-apt-e-bano",numero:null,banoDe:2,nombre:"Ba\xF1o del apartamento 2",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",huecos:[{lado:"E",pos:0,ancho:.8,tipo:"ventana",antepecho:1.1,alto:.8}],muebles:[{t:"banera",x:1.7,z:.1,w:.65,d:1.15,giro:0},{t:"inodoro",x:1.15,z:.7,w:.38,d:.61,giro:-180},{t:"lavabo",x:.25,z:.89,w:.5,d:.42,giro:-180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:10.925,z:-8.15,w:1.4549999999999983,d:2.7,id:"p1-apt-e-vest",numero:null,banoDe:2,nombre:"Vest\xEDbulo del apartamento 2",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.125,z:.15,w:1.3,d:.55,h:2.1,m:"madera",giro:0}]},{x:10.925,z:-5.45,w:1.4549999999999983,d:1.52,id:"p1-apt-e-cocina",numero:null,banoDe:2,nombre:"Cocina del apartamento 2",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.125,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja",giro:180},{t:"placa",x:.145,z:.05,w:.56,d:.55,y:.9,giro:0},{t:"fregadero",x:.145,z:.67,w:.56,d:.6,y:.9,giro:0}],zocalo:!1,acento:null},{x:10.925,z:-3.93,w:3.9749999999999996,d:3.58,id:"p1-apt-e-salon",numero:2,nombre:"Habitaci\xF3n 2 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:1.175,ancho:1,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:2.175,ancho:.8,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:2.975,ancho:1,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:1.855,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"cama",x:1.855,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"mesa",x:.125,z:1.63,w:.84,d:1.28,h:.75,m:"madera",giro:0},{t:"silla",x:.795,z:1.73,w:.42,d:.42,m:"madera",giro:90},{t:"silla",x:.795,z:2.36,w:.42,d:.42,m:"madera",giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:13.4375}},{x:4.325,z:-3.3,w:3.3,d:2.9499999999999997,id:"p1-hab-4",numero:4,nombre:"Habitaci\xF3n 4 \xB7 dormitorio doble",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.475,ancho:.65,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:1.125,ancho:.8,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:1.925,ancho:.65,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:1.345,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"E"},{t:"mesita",x:2.795,z:.35,w:.4,d:.42,h:.45},{t:"mesita",x:2.795,z:2.23,w:.4,d:.42,h:.45}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-5.78,w:1.125,d:2.4800000000000004,id:"p1-hab-4-vest",numero:null,banoDe:4,nombre:"Vest\xEDbulo de la habitaci\xF3n 4",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-4.79,w:2.175,d:1.4900000000000002,id:"p1-hab-4-bano",numero:null,banoDe:4,nombre:"Ba\xF1o de la habitaci\xF3n 4",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:0,z:.075,w:.5,d:.665,h:2.1,m:"madera"},{t:"banera",x:.58,z:.09,w:1.43,d:.67},{t:"lavabo",x:1.64,z:1.08,w:.5,d:.42,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-5.78,w:2.175,d:.9900000000000002,id:"p1-hab-4-aseo",numero:null,banoDe:4,nombre:"Aseo de la habitaci\xF3n 4",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:1.31,z:.19,w:.38,d:.61,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-3.3,w:3.3000000000000007,d:2.9499999999999997,id:"p1-hab-3",numero:3,nombre:"Habitaci\xF3n 3 \xB7 dormitorio doble",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.725,ancho:.8,jambaI:!0,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:1.525,ancho:1.3,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:.105,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"W",giro:0},{t:"mesita",x:.105,z:.35,w:.4,d:.42,h:.45,giro:0},{t:"mesita",x:.105,z:2.23,w:.4,d:.42,h:.45,giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:9.8,z:-5.78,w:1.125,d:2.4800000000000004,id:"p1-hab-3-vest",numero:null,banoDe:3,nombre:"Vest\xEDbulo de la habitaci\xF3n 3",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-4.79,w:2.1750000000000007,d:1.4900000000000002,id:"p1-hab-3-bano",numero:null,banoDe:3,nombre:"Ba\xF1o de la habitaci\xF3n 3",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:1.675,z:.075,w:.5,d:.665,h:2.1,m:"madera",giro:180},{t:"banera",x:.165,z:.09,w:1.43,d:.67,giro:0},{t:"lavabo",x:.035,z:1.08,w:.5,d:.42,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-5.78,w:2.1750000000000007,d:.9900000000000002,id:"p1-hab-3-aseo",numero:null,banoDe:3,nombre:"Aseo de la habitaci\xF3n 3",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:.485,z:.19,w:.38,d:.61,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-8.15,w:6.6000000000000005,d:2.37,id:"p1-pasillo",nombre:"Pasillo y escalera de la planta 1\xAA",tipo:"estancia",suelo:"tarima",pared:"crema",zocalo:!1,abiertos:["N","S","E","W"],acento:null,muebles:[]}],tabiques:[{eje:"x",fijo:-8.075000000000001,a0:.35,a1:14.9,e:.15,m:"crema",linea:-8.15,exterior:!0},{eje:"x",fijo:-.425,a0:.35,a1:14.9,e:.15,m:"crema",linea:-.35,exterior:!0,frontal:!0},{eje:"z",fijo:.425,a0:-8,a1:-5.3,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:14.825,a0:-8,a1:-5.3,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:4.325,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:4.325,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:.5,a1:2.87,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:.5,a1:2.9,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:2.85,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[.5,-3.93,.45,.28],m:"crema"},{eje:"z",fijo:10.925,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:10.925,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:12.379999999999999,a1:14.75,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:12.35,a1:14.75,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:12.4,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[14.3,-3.93,.45,.28],m:"crema"},{eje:"x",fijo:-5.78,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-5.78,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{caja:[7.285,-5.78,.68,.99],m:"crema"},{eje:"z",fijo:7.625,a0:-4.79,a1:-.5,e:.15,m:"crema"}],escaleras:[{x:5.45,z:-8,largo:4.35,ancho:1,dir:"+x",sube:2.8,peldanos:16,m:"granito",barandilla:"S"}],exterior:{balcones:[{x0:-.08,x1:15.33,fondo:1.5,m:"techoPorche",canto:"maderaBarniz",divisiones:[4.325,7.625,10.925]}]}},{id:"p2",nombre:"Planta segunda",corto:"2\xAA",nivel:7.525,altura:2.799999999999999,losa:.325,fachada:{S:"piedraFachada",N:"enfoscadoRosa",E:"enfoscadoRosa",W:"enfoscadoRosa"},habitaciones:[{x:.35,z:-8.15,w:2.52,d:2.8500000000000005,id:"p2-apt-o-dorm",numero:null,banoDe:9,nombre:"Dormitorio del apartamento 9",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"N",pos:.4,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:.345,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"},{t:"cama",x:1.405,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N"}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:.35,z:-5.3,w:2.52,d:1.3699999999999997,id:"p2-apt-o-bano",numero:null,banoDe:9,nombre:"Ba\xF1o del apartamento 9",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"banera",x:.17,z:.1,w:.65,d:1.15},{t:"inodoro",x:.99,z:.7,w:.38,d:.61,giro:180},{t:"lavabo",x:1.77,z:.89,w:.5,d:.42,giro:180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:2.87,z:-8.15,w:1.455,d:2.7,id:"p2-apt-o-vest",numero:null,banoDe:9,nombre:"Vest\xEDbulo del apartamento 9",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.03,z:.15,w:1.3,d:.55,h:2.1,m:"madera"}]},{x:2.87,z:-5.45,w:1.455,d:1.52,id:"p2-apt-o-cocina",numero:null,banoDe:9,nombre:"Cocina del apartamento 9",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.73,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja"},{t:"placa",x:.75,z:.05,w:.56,d:.55,y:.9},{t:"fregadero",x:.75,z:.67,w:.56,d:.6,y:.9}],zocalo:!1,acento:null},{x:.35,z:-3.93,w:3.975,d:3.58,id:"p2-apt-o-salon",numero:9,nombre:"Habitaci\xF3n 9 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:0,ancho:.85,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:.85,ancho:1.1,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:1.95,ancho:.85,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:.17,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"cama",x:.17,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"W"},{t:"mesa",x:3.01,z:1.63,w:.84,d:1.28,h:.75,m:"madera"},{t:"silla",x:2.76,z:1.73,w:.42,d:.42,m:"madera",giro:-90},{t:"silla",x:2.76,z:2.36,w:.42,d:.42,m:"madera",giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:1.8125}},{x:12.379999999999999,z:-8.15,w:2.5200000000000014,d:2.8500000000000005,id:"p2-apt-e-dorm",numero:null,banoDe:6,nombre:"Dormitorio del apartamento 6",tipo:"estancia",suelo:"tarima",pared:"crema",huecos:[{lado:"E",pos:.3,ancho:.8,tipo:"ventana",antepecho:.9,alto:1.1}],muebles:[{t:"cama",x:1.425,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0},{t:"cama",x:.365,z:.22,w:.75,d:2,m:"colchaBlanca",cabecero:"N",giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:12.379999999999999,z:-5.3,w:2.5200000000000014,d:1.3699999999999997,id:"p2-apt-e-bano",numero:null,banoDe:6,nombre:"Ba\xF1o del apartamento 6",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",huecos:[{lado:"E",pos:0,ancho:.8,tipo:"ventana",antepecho:1.1,alto:.8}],muebles:[{t:"banera",x:1.7,z:.1,w:.65,d:1.15,giro:0},{t:"inodoro",x:1.15,z:.7,w:.38,d:.61,giro:-180},{t:"lavabo",x:.25,z:.89,w:.5,d:.42,giro:-180}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:10.925,z:-8.15,w:1.4549999999999983,d:2.7,id:"p2-apt-e-vest",numero:null,banoDe:6,nombre:"Vest\xEDbulo del apartamento 6",tipo:"estancia",suelo:"tarima",pared:"crema",abiertos:["N","S","E","W"],zocalo:!1,acento:null,muebles:[{t:"armario",x:.125,z:.15,w:1.3,d:.55,h:2.1,m:"madera",giro:0}]},{x:10.925,z:-5.45,w:1.4549999999999983,d:1.52,id:"p2-apt-e-cocina",numero:null,banoDe:6,nombre:"Cocina del apartamento 6",tipo:"estancia",suelo:"terrazo",pared:"azulejoNaranja",abiertos:["N","S","E","W"],muebles:[{t:"encimera",x:.125,z:0,w:.6,d:1.9,h:.9,m:"acero",azulejo:"azulejoNaranja",giro:180},{t:"placa",x:.145,z:.05,w:.56,d:.55,y:.9,giro:0},{t:"fregadero",x:.145,z:.67,w:.56,d:.6,y:.9,giro:0}],zocalo:!1,acento:null},{x:10.925,z:-3.93,w:3.9749999999999996,d:3.58,id:"p2-apt-e-salon",numero:6,nombre:"Habitaci\xF3n 6 \xB7 sal\xF3n del apartamento",tipo:"estancia",terraza:!0,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:1.175,ancho:.85,jambaI:!0,jambaD:!1,tipo:"ventana",antepecho:1,alto:1.15,peto:!0},{lado:"S",pos:2.025,ancho:1.1,jambaI:!1,jambaD:!1,tipo:"balconera",antepecho:0,alto:2.15},{lado:"S",pos:3.125,ancho:.85,jambaI:!1,jambaD:!0,tipo:"ventana",antepecho:1,alto:1.15,peto:!0}],muebles:[{t:"cama",x:1.855,z:.775,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"cama",x:1.855,z:1.945,w:1.95,d:.75,m:"colchaBlanca",cabecero:"E",giro:0},{t:"mesa",x:.125,z:1.63,w:.84,d:1.28,h:.75,m:"madera",giro:0},{t:"silla",x:.795,z:1.73,w:.42,d:.42,m:"madera",giro:90},{t:"silla",x:.795,z:2.36,w:.42,d:.42,m:"madera",giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null,etiqueta:{x:13.4375}},{x:4.325,z:-3.3,w:3.3,d:2.9499999999999997,id:"p2-hab-8",numero:8,nombre:"Habitaci\xF3n 8 \xB7 dormitorio doble",tipo:"estancia",terraza:!1,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.475,ancho:2.1,tipo:"ventanaPanel",alto:2.15}],muebles:[{t:"cama",x:1.345,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"E"},{t:"mesita",x:2.795,z:.35,w:.4,d:.42,h:.45},{t:"mesita",x:2.795,z:2.23,w:.4,d:.42,h:.45}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-5.78,w:1.125,d:2.4800000000000004,id:"p2-hab-8-vest",numero:null,banoDe:8,nombre:"Vest\xEDbulo de la habitaci\xF3n 8",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-4.79,w:2.175,d:1.4900000000000002,id:"p2-hab-8-bano",numero:null,banoDe:8,nombre:"Ba\xF1o de la habitaci\xF3n 8",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:0,z:.075,w:.5,d:.665,h:2.1,m:"madera"},{t:"banera",x:.58,z:.09,w:1.43,d:.67},{t:"lavabo",x:1.64,z:1.08,w:.5,d:.42,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:5.45,z:-5.78,w:2.175,d:.9900000000000002,id:"p2-hab-8-aseo",numero:null,banoDe:8,nombre:"Aseo de la habitaci\xF3n 8",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:1.31,z:.19,w:.38,d:.61,giro:90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-3.3,w:3.3000000000000007,d:2.9499999999999997,id:"p2-hab-7",numero:7,nombre:"Habitaci\xF3n 7 \xB7 dormitorio doble",tipo:"estancia",terraza:!1,suelo:"tarima",pared:"crema",huecos:[{lado:"S",pos:.725,ancho:2.1,tipo:"ventanaPanel",alto:2.15}],muebles:[{t:"cama",x:.105,z:.8,w:1.85,d:1.4,m:"colchaBlanca",cabecero:"W",giro:0},{t:"mesita",x:.105,z:.35,w:.4,d:.42,h:.45,giro:0},{t:"mesita",x:.105,z:2.23,w:.4,d:.42,h:.45,giro:0}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:9.8,z:-5.78,w:1.125,d:2.4800000000000004,id:"p2-hab-7-vest",numero:null,banoDe:7,nombre:"Vest\xEDbulo de la habitaci\xF3n 7",tipo:"estancia",suelo:"tarima",pared:"crema",muebles:[],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-4.79,w:2.1750000000000007,d:1.4900000000000002,id:"p2-hab-7-bano",numero:null,banoDe:7,nombre:"Ba\xF1o de la habitaci\xF3n 7",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"armario",x:1.675,z:.075,w:.5,d:.665,h:2.1,m:"madera",giro:180},{t:"banera",x:.165,z:.09,w:1.43,d:.67,giro:0},{t:"lavabo",x:.035,z:1.08,w:.5,d:.42,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:7.625,z:-5.78,w:2.1750000000000007,d:.9900000000000002,id:"p2-hab-7-aseo",numero:null,banoDe:7,nombre:"Aseo de la habitaci\xF3n 7",tipo:"estancia",suelo:"terrazo",pared:"azulejoBlanco",muebles:[{t:"inodoro",x:.485,z:.19,w:.38,d:.61,giro:-90}],abiertos:["N","S","E","W"],zocalo:!1,acento:null},{x:4.325,z:-8.15,w:6.6000000000000005,d:2.37,id:"p2-pasillo",nombre:"Pasillo y escalera de la planta 2\xAA",tipo:"estancia",suelo:"tarima",pared:"crema",zocalo:!1,abiertos:["N","S","E","W"],acento:null,muebles:[]}],tabiques:[{eje:"x",fijo:-8.075000000000001,a0:.35,a1:14.9,e:.15,m:"crema",linea:-8.15,exterior:!0},{eje:"x",fijo:-.425,a0:.35,a1:14.9,e:.15,m:"crema",linea:-.35,exterior:!0,frontal:!0},{eje:"z",fijo:.425,a0:-8,a1:-5.3,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:.35,exterior:!0},{eje:"z",fijo:.425,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:.35,exterior:!0},{eje:"z",fijo:14.825,a0:-8,a1:-5.3,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-5.3,a1:-3.93,e:.15,m:"azulejoBlanco",linea:14.9,exterior:!0},{eje:"z",fijo:14.825,a0:-3.93,a1:-.5,e:.15,m:"crema",linea:14.9,exterior:!0},{eje:"z",fijo:4.325,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:4.325,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:.5,a1:2.87,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:.5,a1:2.9,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:2.85,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[.5,-3.93,.45,.28],m:"crema"},{eje:"z",fijo:10.925,a0:-8,a1:-6.8,e:.25,m:"crema"},{eje:"z",fijo:10.925,a0:-5.88,a1:-.5,e:.25,m:"crema"},{eje:"x",fijo:-5.3,a0:12.379999999999999,a1:14.75,e:.15,m:"crema"},{eje:"x",fijo:-3.93,a0:12.35,a1:14.75,e:.12,m:"azulejoBlanco"},{eje:"z",fijo:12.4,a0:-4.55,a1:-3.87,e:.1,m:"azulejoBlanco"},{caja:[14.3,-3.93,.45,.28],m:"crema"},{eje:"x",fijo:-5.78,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:5.45,a1:7.285,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-5.78,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{eje:"x",fijo:-4.79,a0:7.965,a1:9.8,e:.15,m:"azulejoBlanco"},{caja:[7.285,-5.78,.68,.99],m:"crema"},{eje:"z",fijo:7.625,a0:-4.79,a1:-.5,e:.15,m:"crema"}],escaleras:[{x:5.45,z:-8,largo:4.35,ancho:1,dir:"+x",sube:2.8,peldanos:16,m:"granito",barandilla:"S"}],exterior:{balcones:[{x0:.53,x1:3.57,fondo:1.5,m:"sofito",canto:"maderaBarniz",habitacion:9},{x0:11.680000000000001,x1:14.72,fondo:1.5,m:"sofito",canto:"maderaBarniz",habitacion:6}]}}],tejado:{id:"tejado",nombre:"Tejado",alturaAlero:10.325,alturaCumbrera:13.174999999999999,cumbreraZ:-5.75,espesor:.3,desvan:{y:10.328999999999999,grueso:.325,m:"hormigon",hueco:{x0:6.3,x1:9.8,z0:-8.15,z1:-7},barandillas:[{x0:6.3,z0:-6.96,x1:9.8,z1:-6.96},{x0:6.34,z0:-8.15,x1:6.34,z1:-6.96}]},muroNorte:1.5,norteAlto:1.7,vueloDelante:1.5,vueloDetras:.4,vueloLados:.3,chimenea:{x:12.5,z:-6.05},paneles:!0,buhardilla:{x:7.625,ancho:4,zFrente:-.55,fondo:1.65,alto:1.2,caida:.45,ventana:[1.8,.65],hojas:3,antepecho:.3},m:"teja",alero:"sofito",canto:"maderaBarniz",hastial:"enfoscadoRosa"},exterior:{huecoSalon:{x0:7.6,x1:15.05,z1:.6},calleNorte:{z0:-16.5,z1:-8.5,y:3.4,m:"hormigon"},carreteraSur:{cx:9,cz:33.4,largo:90,ancho:8.14,angulo:.143,y:-.22,m:"asfalto"},ladera:{alturaJunto:.4,alturaLejos:-6,m:"tierra"},jardin:{altura:-1,m:"cesped",muro:"muroGranito",poligono:[[-.23,13.49],[.7,11.74],[3.84,9.88],[7.91,9.42],[10.81,8.49],[13.14,6.74],[14.65,5.23],[16.4,4.77],[19.53,4.77],[22.09,5.93],[24.77,7.91],[27.67,9.65],[29.77,10.23],[29.77,13.37],[29.07,16.05],[27.09,16.05],[23.02,16.05],[20.7,14.3],[18.14,14.3],[16.05,18.02],[14.07,19.07],[9.07,18.02],[4.42,16.05],[.93,15.47],[0,14.88]],piscina:{x:14.65,z:15.7,radio:2.25,alto:1.1},cenadores:[{x:18.37,z:9.07,lado:4.5},{x:24.42,z:11.51,lado:4.5}],puertaMadera:{x:15,z:4.95,ancho:.72,eje:"x"},escalonesJardin:{x:15,z:4.95,ancho:1.25,peldanos:6,huella:.36,tabica:.16666666666666666,dir:"e"},arbustos:[[8.2,11.2],[12.2,17.4],[3.4,13.6],[22.8,13.8],[26.4,11.8],[10.8,16.8]],rocas:[[13.4,7.8]],arboles:[[23.1,8.4],[8.6,17.6],[2.2,15.8],[25.5,15.2],[12.8,18.5]],vallaListones:[],vallaTablas:[]},escaleraEste:{x0:11.55,z0:1.5,ancho:1.22,xRellano:15.25,peldanos1:11,dir1:"e",peldanos2:9,dir2:"n",huella:.3,tabica:.17,y0:0,llegaCalleAlta:!0},barbacoa:{x:19.05,z:5.75,ancho:1.4,fondo:.75,y:-.4,altoCuerpo:.85,altoChimenea:2.15,valla:{x0:18.55,z0:5.2,x1:20.4,z1:5.35,alto:1.3}},letrero:{x:11.05,z:1.75,y:0,cara:"o"},bajantes:[{x:14.58,z:.97,h:4.45}],vecinos:[{x:-8.4,z:-8.5,w:8.4,d:8.9,h:6.3,m:"piedraFachada",techo:"tejaRoja",piedra:0}],arbolesSueltos:[[22.8,8.2,1.35],[5.2,11.8,1.15],[-5.5,5,1],[28,22,1],[4,24,.95],[18,23,1.1]],rocasSueltas:[[12.35,3.75,.8],[14.3,3.9,.9],[16.15,3.55,1],[19.2,4.4,.9],[23.6,6.1,.85],[25.3,7.3,.9],[27,8.5,.9],[28.6,9.4,.8]],zonas:[{id:"ext-fachada",nombre:"Fachada sur",planta:"Exterior",x:0,z:0,w:15.25,d:1.5,y:0},{id:"ext-jardin",nombre:"Jard\xEDn (al otro lado de la calle)",planta:"Exterior",x:-.23,z:4.77,w:30,d:14.3,y:-1}]}};window.CASA=Ho;var hn=r=>r*Math.PI/180,Ut=(r,e,t)=>Math.min(t,Math.max(e,r)),Qc=r=>(r=Ut(r,0,1),r*r*(3-2*r)),Go=[4.8,4,3.2,1.8,.6],Fd=r=>{let e=Math.min(3,Math.floor(r)),t=r-e;return Go[e]+(Go[e+1]-Go[e])*t},eh=hn(3),th=hn(84),nh=7,ih=125,ko=4,Hd=12;function Gd(r,e={}){let t=!!e.movil,i;try{let I=document.createElement("canvas"),pe=I.getContext("webgl2")||I.getContext("webgl");if(!pe)throw new Error("WebGL no disponible");let _e=pe.getExtension("WEBGL_lose_context");_e&&_e.loseContext(),i=new cr({canvas:r,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.conservar})}catch(I){return e.alFallar&&e.alFallar(I),null}i.shadowMap.enabled=!0,i.shadowMap.type=Lo,i.shadowMap.autoUpdate=!1,i.toneMapping=Io,i.toneMappingExposure=1.08,i.outputColorSpace=tt;let n=i.capabilities.maxTextureSize,a=Math.min(8,i.capabilities.getMaxAnisotropy()),s=new Aa,o=document.createElement("canvas");o.width=4,o.height=256;{let I=o.getContext("2d"),pe=I.createLinearGradient(0,0,0,256);pe.addColorStop(0,"#8fbbdc"),pe.addColorStop(.55,"#cfe1ec"),pe.addColorStop(1,"#e6eef1"),I.fillStyle=pe,I.fillRect(0,0,4,256)}let l=new Hn(o);l.colorSpace=tt,s.background=l,s.fog=new Ta("#d3e3ec",150,340);let c=new Rt(t?48:38,1,.15,600);s.add(new Fa("#e4f0fa","#a08c6e",1));let h=new br("#fff1da",2.7);h.position.set(38,44,32),h.target.position.set(10,0,0),s.add(h.target),h.castShadow=!0;let u=Math.min(n,t?2048:4096);h.shadow.mapSize.set(u,u),Object.assign(h.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:150}),h.shadow.bias=-3e-4,h.shadow.normalBias=.025,s.add(h);let d=new br("#c3d6f2",.55);d.position.set(-22,20,-26),s.add(d);let p=Ho,f=[],v=[],m=new ki("ext","Exterior",0);s.add(m.group),Kc(p.exterior,m,p.contorno),p.plantas.forEach(I=>{let pe=new ki(I.id,I.nombre,I.nivel);pe.nivelCamara=I.nivelCamara,Zc(I,pe,p.contorno,v),f.push(pe),s.add(pe.group)});let E=new ki("tejado","Tejado",p.tejado.alturaAlero);Jc(p.tejado,E,p.contorno),f.push(E),s.add(E.group),[m,...f].forEach($c),s.traverse(I=>{(I.material?Array.isArray(I.material)?I.material:[I.material]:[]).forEach(_e=>{_e.map&&(_e.map.anisotropy=a)})});let x={az:hn(-28),el:hn(19),tx:11.5,tz:1.5},g=40,C={az:x.az,el:x.el,lnd:Math.log(g),tx:x.tx,tz:x.tz},b={...C},w=0,A=0,O=!1,H=!e.sinAuto,X=0,M=0,R=0,G=1,V=1,ee=1,Y=1,J=1,Z=!1,F=!0,q=!0,S=()=>{q=!0};function z(){let I=window.devicePixelRatio||1,pe=t?3:2.5,_e=t?43e5:55e5;Y=Math.max(1,Math.min(e.dpr||I,pe,Math.sqrt(_e/Math.max(1,G*V)))),J=Math.min(Y,t?2:1.75)}function _(I){i.setPixelRatio(I),i.setSize(G,V,!1)}function y(){let I=Math.tan(hn(c.fov/2)),pe=ee<1?30:40;return Math.max(22,pe/2/(I*Math.min(ee,2.2)))}function P(){let I=r.getBoundingClientRect();G=Math.max(2,Math.round(I.width)),V=Math.max(2,Math.round(I.height)),ee=G/V,c.aspect=ee,c.updateProjectionMatrix(),z(),_(Z?Y:J),g=y(),O||(C.lnd=b.lnd=Math.log(g)),F=!0}function k(){f.forEach((pe,_e)=>{let ye=Ut(A-(4-_e),0,1),Ye=ye<=0?1:Ut(1-ye*1.08,0,1);pe.group.position.y=Hd*Qc(ye),pe.ponerOpacidad(Ye),pe.group.visible=Ye>.02;let Ve=ye<.35;pe.__cs!==Ve&&(pe.__cs=Ve,pe.group.traverse(He=>{He.isMesh&&(He.castShadow=Ve)}))});let I=A<.55;f.forEach(pe=>{pe.frontal.visible=I}),S()}let L=new N,W=new N;function D(){let I=Qc(A/1.5),pe=b.tx-3.6*I,_e=b.tz-4.6*I,ye=Fd(A),Ye=Math.exp(b.lnd),Ve=Math.cos(b.el);c.position.set(pe+Ye*Ve*Math.sin(b.az),ye+Ye*Math.sin(b.el),_e+Ye*Ve*Math.cos(b.az)),c.lookAt(pe,ye,_e)}let B=!1,j=new Map,Q=0,te=0,T=0,ne={t:0,x:0,y:0},K=0,$=I=>I.pointerType==="touch"||I.pointerType==="pen";function re(){H=!1,O||(O=!0,e.alInteractuar&&e.alInteractuar())}function se(I){B!==I&&(B=I,K=window.scrollY,r.style.touchAction=I?"none":"pan-y",r.classList.toggle("is-activo",I),e.alActivar&&e.alActivar(I))}r.style.touchAction="pan-y";let le=t?.0062:.0052;function ue(I,pe){let _e=Math.exp(b.lnd),ye=2*_e*Math.tan(hn(c.fov/2))/V,Ye=Math.cos(b.az),Ve=-Math.sin(b.az),He=-Math.sin(b.az),ot=-Math.cos(b.az);C.tx=Ut(C.tx-(I*Ye-pe*He)*ye,-8,38),C.tz=Ut(C.tz-(I*Ve-pe*ot)*ye,-22,28)}r.addEventListener("pointerdown",I=>{try{r.setPointerCapture(I.pointerId)}catch{}if(j.set(I.pointerId,{x:I.clientX,y:I.clientY,x0:I.clientX,y0:I.clientY,t:performance.now(),mov:0}),$(I)||se(!0),re(),M=R=0,j.size===2){let[pe,_e]=[...j.values()];Q=Math.hypot(pe.x-_e.x,pe.y-_e.y)||1,te=(pe.x+_e.x)/2,T=(pe.y+_e.y)/2}Ue()}),r.addEventListener("pointermove",I=>{var Ye;let pe=j.get(I.pointerId);if(!pe)return;let _e=I.clientX-pe.x,ye=I.clientY-pe.y;if(pe.x=I.clientX,pe.y=I.clientY,pe.mov+=Math.abs(_e)+Math.abs(ye),j.size===1)if(!$(I)&&(I.buttons&2||I.shiftKey))ue(_e,ye);else{let Ve=$(I)&&!B,He=Math.max(8,I.timeStamp-((Ye=pe.tp)!=null?Ye:I.timeStamp-16))/1e3;C.az-=_e*le,M+=(-_e*le/He-M)*.5,Ve?R=0:(C.el=Ut(C.el+ye*le,eh,th),R+=(ye*le/He-R)*.5),pe.tp=I.timeStamp}else if(j.size===2){let[Ve,He]=[...j.values()],ot=Math.hypot(Ve.x-He.x,Ve.y-He.y)||1,ke=(Ve.x+He.x)/2,Xe=(Ve.y+He.y)/2;C.lnd=Ut(C.lnd-Math.log(ot/Q),Math.log(nh),Math.log(ih)),ue(ke-te,Xe-T),Q=ot,te=ke,T=Xe,M=R=0}I.preventDefault(),Ue()});function me(I,pe){let _e=j.get(I.pointerId);if(_e){j.delete(I.pointerId);try{r.releasePointerCapture(I.pointerId)}catch{}if(j.size===1){let ye=[...j.values()][0];ye.tp=void 0}if(!pe&&_e.mov<10&&performance.now()-_e.t<380){let ye=performance.now();ye-ne.t<340&&Math.hypot(I.clientX-ne.x,I.clientY-ne.y)<36?(he(),ne.t=0):(ne={t:ye,x:I.clientX,y:I.clientY},$(I)&&se(!0))}(j.size>0||pe||!_e.tp||I.timeStamp-_e.tp>90)&&(M=R=0),Ue()}}r.addEventListener("pointerup",I=>me(I,!1)),r.addEventListener("pointercancel",I=>me(I,!0)),r.addEventListener("lostpointercapture",I=>{j.has(I.pointerId)&&me(I,!0)}),r.addEventListener("contextmenu",I=>I.preventDefault()),r.addEventListener("wheel",I=>{if(!B&&!I.ctrlKey)return;I.preventDefault(),re();let pe=I.deltaMode===1?I.deltaY*16:I.deltaMode===2?I.deltaY*400:I.deltaY;C.lnd=Ut(C.lnd+Ut(pe,-240,240)*(I.ctrlKey?.009:.0014),Math.log(nh),Math.log(ih)),Ue()},{passive:!1}),r.addEventListener("mouseleave",()=>{B&&j.size===0&&se(!1)}),window.addEventListener("keydown",I=>{I.key==="Escape"&&B&&se(!1)}),document.addEventListener("pointerdown",I=>{B&&!(I.target.closest&&I.target.closest(".casa3d"))&&se(!1)},!0),window.addEventListener("scroll",()=>{B&&Math.abs(window.scrollY-K)>14&&j.size===0&&se(!1)},{passive:!0});function he(){C.az=b.az+Math.round((x.az-b.az)/(2*Math.PI))*2*Math.PI,C.el=x.el,C.lnd=Math.log(g),C.tx=x.tx,C.tz=x.tz,M=R=0,Ue()}function ge(I,pe){if(w=Ut(I,0,ko),F=!0,pe)A=w,k();else if(w>0){let _e=hn(22+w*9);C.el<_e&&(C.el=_e)}Ue()}function be(I,pe,_e,ye){C.az=hn(I),C.el=hn(pe),C.lnd=Math.log(_e),ye&&Object.assign(b,C),F=!0,Ue()}let Fe=!0,xe=0,Ce=0,Se=0,Dt=16,Ct=0,$e=0;function je(I){if(xe=0,!Fe)return;let pe=Math.min(.05,(I-Ce)/1e3||.016);Ce=I;let _e=j.size>0;if(H&&(X||(X=I),I-X>26e3?H=!1:(C.az+=hn(4.5)*pe,_e=!0)),j.size===0&&(Math.abs(M)>.002||Math.abs(R)>.002)){C.az+=Ut(M,-6,6)*pe,C.el=Ut(C.el+Ut(R,-4,4)*pe,eh,th);let ke=Math.exp(-pe*3.4);M*=ke,R*=ke,_e=!0}let ye=1-Math.exp(-pe*15),Ye=1-Math.exp(-pe*11),Ve=1-Math.exp(-pe*7),He=[b.az,b.el,b.lnd,b.tx,b.tz,A];if(b.az+=(C.az-b.az)*ye,b.el+=(C.el-b.el)*ye,b.lnd+=(C.lnd-b.lnd)*Ye,b.tx+=(C.tx-b.tx)*Ye,b.tz+=(C.tz-b.tz)*Ye,A+=(w-A)*Ve,Math.abs(w-A)<.002&&(A=w),Math.abs(b.az-He[0])+Math.abs(b.el-He[1])+Math.abs(b.lnd-He[2])+Math.abs(b.tx-He[3])+Math.abs(b.tz-He[4])+Math.abs(A-He[5])>1e-5&&(_e=!0),A!==He[5]&&k(),_e?(Se=I,Z&&(Z=!1,_(J)),Dt+=(pe*1e3-Dt)*.1,Dt>26?($e++,Ct=0):Dt<18.5?(Ct++,$e=0):$e=Ct=0,$e>12&&J>1?(J=Math.max(1,J-.25),_(J),$e=0,Dt=16):Ct>90&&J<Math.min(Y,2.25)&&(J=Math.min(Y,J+.25),_(J),Ct=0),F=!0):!Z&&I-Se>220&&(Z=!0,_(Y),F=!0),F&&(F=!1,D(),q&&(i.shadowMap.needsUpdate=!0,q=!1),i.render(s,c),e.alPintar)){let ke=e.alPintar;e.alPintar=null,ke()}(_e||F||!Z)&&(xe=requestAnimationFrame(je))}function Ue(){!xe&&Fe&&(Ce=performance.now(),xe=requestAnimationFrame(je))}r.addEventListener("webglcontextlost",I=>{I.preventDefault(),Fe=!1,e.alFallar&&e.alFallar(new Error("contexto perdido"))});let Qe=typeof ResizeObserver!="undefined"?new ResizeObserver(()=>{P(),Ue()}):null;return Qe?Qe.observe(r):window.addEventListener("resize",()=>{P(),Ue()}),P(),k(),D(),Ue(),{capas:ge,camara:be,restablecer:he,soltar:()=>se(!1),explorar:()=>se(!0),valorCapas:()=>w,estaActivo:()=>B,pausar(){Fe=!1,xe&&(cancelAnimationFrame(xe),xe=0)},reanudar(){Fe||(Fe=!0,F=!0,S(),Ue())},destruir(){Fe=!1,xe&&cancelAnimationFrame(xe),Qe&&Qe.disconnect(),i.dispose()},renderer:i,camera:c,CAPAS_MAX:ko}}window.hdlCasa3D={iniciar:Gd,CAPAS_MAX:ko};})();
