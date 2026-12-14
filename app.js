(()=>{var Ot=(i,e)=>()=>(i&&(e=i(i=0)),e);var W0=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Zt(i,e,t){return Math.max(e,Math.min(t,i))}function Yu(i,e){return(i%e+e)%e}function Dg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ug(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function Ng(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function Fg(i,e=1){return e-Math.abs(Yu(i,e*2)-e)}function Og(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Bg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kg(i,e){return i+Math.random()*(e-i)}function Vg(i){return i*(.5-Math.random())}function Hg(i){i!==void 0&&(Td=i);let e=Td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gg(i){return i*ea}function Wg(i){return i*lo}function Xg(i){return(i&i-1)===0&&i!==0}function qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function Zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kg(){let i=aa("canvas");return i.style.display="block",i}function Jo(i){i in wd||(wd[i]=!0,console.warn(i))}function jg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $g(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?iu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Vc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function hx(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===bi,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ja);return c<t.near||c>t.far?null:{distance:c,point:Ja.clone(),object:i}}function $a(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ya),i.getVertexPosition(l,Za),i.getVertexPosition(c,Ka);let h=hx(i,e,t,n,Ya,Za,Ka,Hd);if(h){let u=new L;Es.getBarycoord(Hd,Ya,Za,Ka,u),s&&(h.uv=Es.getInterpolatedAttribute(s,a,l,c,u,new pe)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,l,c,u,new pe)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Es.getNormal(Ya,Za,Ka,f.normal),h.face=f,h.barycoord=u}return h}function ho(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=ho(i[t]);for(let s in n)e[s]=n[s]}return e}function ux(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}function Jp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function $_(i,e,t,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function x(y){let b=!1,_=g(y);_===null?d(a,l):_&&_.isColor&&(d(_,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){let _=g(b);_&&(_.isCubeTexture||_.mapping===Jl)?(h===void 0&&(h=new Ze(new an(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ho(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),lr.copy(b.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(lr)),h.material.toneMapped=je.getTransfer(_.colorSpace)!==dt,(u!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ze(new Gt(2,2),new gt({name:"BackgroundMaterial",uniforms:ho(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=je.getTransfer(_.colorSpace)!==dt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,b){y.getRGB(el,jp(i)),n.buffers.color.setClear(el.r,el.g,el.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:m}}function Q_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,A,I,U,H){let F=!1,G=u(U,I,A);r!==G&&(r=G,c(r.object)),F=p(v,U,I,H),F&&g(v,U,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(v,A,I,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,A,I){let U=I.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let F=H[A.id];F===void 0&&(F={},H[A.id]=F);let G=F[U];return G===void 0&&(G=f(l()),F[U]=G),G}function f(v){let A=[],I=[],U=[];for(let H=0;H<t;H++)A[H]=0,I[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function p(v,A,I,U){let H=r.attributes,F=A.attributes,G=0,k=I.getAttributes();for(let B in k)if(k[B].location>=0){let ne=H[B],ie=F[B];if(ie===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ne===void 0||ne.attribute!==ie||ie&&ne.data!==ie.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(v,A,I,U){let H={},F=A.attributes,G=0,k=I.getAttributes();for(let B in k)if(k[B].location>=0){let ne=F[B];ne===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor));let ie={};ie.attribute=ne,ne&&ne.data&&(ie.data=ne.data),H[B]=ie,G++}r.attributes=H,r.attributesNum=G,r.index=U}function x(){let v=r.newAttributes;for(let A=0,I=v.length;A<I;A++)v[A]=0}function m(v){d(v,0)}function d(v,A){let I=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;I[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),H[v]!==A&&(i.vertexAttribDivisor(v,A),H[v]=A)}function y(){let v=r.newAttributes,A=r.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==v[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function b(v,A,I,U,H,F,G){G===!0?i.vertexAttribIPointer(v,A,I,H,F):i.vertexAttribPointer(v,A,I,U,H,F)}function _(v,A,I,U){x();let H=U.attributes,F=I.getAttributes(),G=A.defaultAttributeValues;for(let k in F){let B=F[k];if(B.location>=0){let N=H[k];if(N===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(N=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(N=v.instanceColor)),N!==void 0){let ne=N.normalized,ie=N.itemSize,Y=e.get(N);if(Y===void 0)continue;let $=Y.buffer,O=Y.type,j=Y.bytesPerElement,Q=O===i.INT||O===i.UNSIGNED_INT||N.gpuType===zu;if(N.isInterleavedBufferAttribute){let D=N.data,z=D.stride,W=N.offset;if(D.isInstancedInterleavedBuffer){for(let X=0;X<B.locationSize;X++)d(B.location+X,D.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let X=0;X<B.locationSize;X++)m(B.location+X);i.bindBuffer(i.ARRAY_BUFFER,$);for(let X=0;X<B.locationSize;X++)b(B.location+X,ie/B.locationSize,O,ne,z*j,(W+ie/B.locationSize*X)*j,Q)}else{if(N.isInstancedBufferAttribute){for(let D=0;D<B.locationSize;D++)d(B.location+D,N.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let D=0;D<B.locationSize;D++)m(B.location+D);i.bindBuffer(i.ARRAY_BUFFER,$);for(let D=0;D<B.locationSize;D++)b(B.location+D,ie/B.locationSize,O,ne,ie*j,ie/B.locationSize*D*j,Q)}}else if(G!==void 0){let ne=G[k];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(B.location,ne);break;case 3:i.vertexAttrib3fv(B.location,ne);break;case 4:i.vertexAttrib4fv(B.location,ne);break;default:i.vertexAttrib1fv(B.location,ne)}}}}y()}function w(){R();for(let v in n){let A=n[v];for(let I in A){let U=A[I];for(let H in U)h(U[H].object),delete U[H];delete A[I]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let I in A){let U=A[I];for(let H in U)h(U[H].object),delete U[H];delete A[I]}delete n[v.id]}function C(v){for(let A in n){let I=n[A];if(I[v.id]===void 0)continue;let U=I[v.id];for(let H in U)h(U[H].object),delete U[H];delete I[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ev(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==qi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ui&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:w,maxSamples:S}}function nv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,_=d.clippingState||null;l.value=_,_=h(g,f,b,p);for(let w=0;w!==b;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=p;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function iv(i){let e=new WeakMap;function t(o,a){return a===Rh?o.mapping=no:a===Ch&&(o.mapping=io),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rh||a===Ch)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new au(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function sv(i){let e=[],t=[],n=[],s=i,r=i-Jr+1+Xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Jr?l=Xd[o-i+Jr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),b=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let S=0;S<p;S++){let C=S%3*2/3-1,R=S>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];y.set(M,x*g*S),b.set(f,m*g*S);let v=[S,S,S,S,S,S];_.set(v,d*g*S)}let w=new st;w.setAttribute("position",new Lt(y,x)),w.setAttribute("uv",new Lt(b,m)),w.setAttribute("faceIndex",new Lt(_,d)),e.push(w),s>Jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zd(i,e,t){let n=new An(i,e,t);return n.texture.mapping=Jl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rv(i,e,t){let n=new Float32Array(fr),s=new L(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Kd(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function jd(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cs,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function ov(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rh||l===Ch,h=l===no||l===io;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new El(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new El(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function av(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let b=0,_=y.length;b<_;b+=3){let w=y[b+0],S=y[b+1],C=y[b+2];f.push(w,S,S,C,C,w)}}else if(g!==void 0){let y=g.array;x=g.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let w=b+0,S=b+1,C=b+2;f.push(w,S,S,C,C,w)}}else return;let m=new(Zp(f)?Tl:Sl)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,e,t){let n=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*w*4*u),C=new Ml(S,_,w,u);C.type=ui,C.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let A=m[v],I=d[v],U=y[v],H=_*w*4*v;for(let F=0;F<A.count;F++){let G=F*R;p===!0&&(s.fromBufferAttribute(A,F),S[H+G+0]=s.x,S[H+G+1]=s.y,S[H+G+2]=s.z,S[H+G+3]=0),g===!0&&(s.fromBufferAttribute(I,F),S[H+G+4]=s.x,S[H+G+5]=s.y,S[H+G+6]=s.z,S[H+G+7]=0),x===!0&&(s.fromBufferAttribute(U,F),S[H+G+8]=s.x,S[H+G+9]=s.y,S[H+G+10]=s.z,S[H+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new pe(_,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function fv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=Qd[e];t===void 0&&(t=new Int32Array(e),Qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;np.set(n),i.uniformMatrix2fv(this.addr,!1,np),jt(t,n)}}function _v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;tp.set(n),i.uniformMatrix3fv(this.addr,!1,tp),jt(t,n)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),jt(t,n)}}function yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Rv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jd.compareFunction=Yp,r=Jd):r=$p,t.setTexture2D(e||r,s)}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||em,s)}function Iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||tm,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qp,s)}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return bv;case 35669:case 35673:return Sv;case 5125:return Tv;case 36294:return wv;case 36295:return Av;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(i,e){i.uniform1fv(this.addr,e)}function Uv(i,e){let t=yo(e,this.size,2);i.uniform2fv(this.addr,t)}function Nv(i,e){let t=yo(e,this.size,3);i.uniform3fv(this.addr,t)}function Fv(i,e){let t=yo(e,this.size,4);i.uniform4fv(this.addr,t)}function Ov(i,e){let t=yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bv(i,e){let t=yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zv(i,e){let t=yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function kv(i,e){i.uniform1iv(this.addr,e)}function Vv(i,e){i.uniform2iv(this.addr,e)}function Hv(i,e){i.uniform3iv(this.addr,e)}function Gv(i,e){i.uniform4iv(this.addr,e)}function Wv(i,e){i.uniform1uiv(this.addr,e)}function Xv(i,e){i.uniform2uiv(this.addr,e)}function qv(i,e){i.uniform3uiv(this.addr,e)}function Yv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||$p,r[o])}function Kv(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||em,r[o])}function jv(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||tm,r[o])}function Jv(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qp,r[o])}function $v(i){switch(i){case 5126:return Dv;case 35664:return Uv;case 35665:return Nv;case 35666:return Fv;case 35674:return Ov;case 35675:return Bv;case 35676:return zv;case 5124:case 35670:return kv;case 35667:case 35671:return Vv;case 35668:case 35672:return Hv;case 35669:case 35673:return Gv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Jv}}function ip(i,e){i.seq.push(e),i.map[e.id]=e}function Qv(i,e,t){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),o=ch.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ip(t,c===void 0?new lu(a,i,e):new cu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hu(a),ip(t,u)),t=u}}}function sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function ny(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function iy(i){je._getMatrix(rp,je.workingColorSpace,i);let e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case ec:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(e),o)}else return s}function sy(i,e){let t=iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ry(i,e){let t;switch(e){case pg:t="Linear";break;case mg:t="Reinhard";break;case gg:t="Cineon";break;case xg:t="ACESFilmic";break;case vg:t="AgX";break;case yg:t="Neutral";break;case _g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function oy(){je.getLuminanceCoefficients(nl);let i=nl.x.toFixed(4),e=nl.y.toFixed(4),t=nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function ly(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function uu(i){return i.replace(hy,fy)}function fy(i,e){let t=Ye[e];if(t===void 0){let n=uy.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uu(t)}function cp(i){return i.replace(dy,py)}function py(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function my(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Y0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case Jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case io:e="ENVMAP_MODE_REFRACTION";break}return e}function _y(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case fg:e="ENVMAP_BLENDING_MIX";break;case dg:e="ENVMAP_BLENDING_ADD";break}return e}function vy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function yy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=my(t),c=gy(t),h=xy(t),u=_y(t),f=vy(t),p=ay(t),g=ly(r),x=s.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($o).join(`
`),d.length>0&&(d+=`
`)):(m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),d=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ps?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,sy("linearToOutputTexel",t.outputColorSpace),oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=uu(o),o=ap(o,t),o=lp(o,t),a=uu(a),a=ap(a,t),a=lp(a,t),o=cp(o),a=cp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=y+m+o,_=y+d+a,w=sp(s,s.VERTEX_SHADER,b),S=sp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(w).trim(),H=s.getShaderInfoLog(S).trim(),F=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,S);else{let k=op(s,w,"vertex"),B=op(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+k+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||H==="")&&(G=!1);G&&(A.diagnostics={runnable:F,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(w),s.deleteShader(S),R=new eo(s,x),M=cy(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,ey)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ty++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=S,this}function by(i,e,t,n,s,r,o){let a=new bl,l=new fu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,A,I,U){let H=I.fog,F=U.geometry,G=M.isMeshStandardMaterial?I.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),B=k&&k.mapping===Jl?k.image.height:null,N=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=ne!==void 0?ne.length:0,Y=0;F.morphAttributes.position!==void 0&&(Y=1),F.morphAttributes.normal!==void 0&&(Y=2),F.morphAttributes.color!==void 0&&(Y=3);let $,O,j,Q;if(N){let ct=Mi[N];$=ct.vertexShader,O=ct.fragmentShader}else $=M.vertexShader,O=M.fragmentShader,l.update(M),j=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);let D=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),W=U.isInstancedMesh===!0,X=U.isBatchedMesh===!0,se=!!M.map,oe=!!M.matcap,ye=!!k,V=!!M.aoMap,It=!!M.lightMap,De=!!M.bumpMap,ze=!!M.normalMap,Ae=!!M.displacementMap,nt=!!M.emissiveMap,Ue=!!M.metalnessMap,P=!!M.roughnessMap,T=M.anisotropy>0,J=M.clearcoat>0,ce=M.dispersion>0,ue=M.iridescence>0,ae=M.sheen>0,Ie=M.transmission>0,xe=T&&!!M.anisotropyMap,Se=J&&!!M.clearcoatMap,tt=J&&!!M.clearcoatNormalMap,fe=J&&!!M.clearcoatRoughnessMap,Te=ue&&!!M.iridescenceMap,Oe=ue&&!!M.iridescenceThicknessMap,Be=ae&&!!M.sheenColorMap,we=ae&&!!M.sheenRoughnessMap,$e=!!M.specularMap,qe=!!M.specularColorMap,Mt=!!M.specularIntensityMap,q=Ie&&!!M.transmissionMap,ge=Ie&&!!M.thicknessMap,re=!!M.gradientMap,he=!!M.alphaMap,Me=M.alphaTest>0,_e=!!M.alphaHash,He=!!M.extensions,Ft=Ps;M.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let hn={shaderID:N,shaderType:M.type,shaderName:M.name,vertexShader:$,fragmentShader:O,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:X,batchingColor:X&&U._colorsTexture!==null,instancing:W,instancingColor:W&&U.instanceColor!==null,instancingMorph:W&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gn,alphaToCoverage:!!M.alphaToCoverage,map:se,matcap:oe,envMap:ye,envMapMode:ye&&k.mapping,envMapCubeUVHeight:B,aoMap:V,lightMap:It,bumpMap:De,normalMap:ze,displacementMap:f&&Ae,emissiveMap:nt,normalMapObjectSpace:ze&&M.normalMapType===wg,normalMapTangentSpace:ze&&M.normalMapType===Ql,metalnessMap:Ue,roughnessMap:P,anisotropy:T,anisotropyMap:xe,clearcoat:J,clearcoatMap:Se,clearcoatNormalMap:tt,clearcoatRoughnessMap:fe,dispersion:ce,iridescence:ue,iridescenceMap:Te,iridescenceThicknessMap:Oe,sheen:ae,sheenColorMap:Be,sheenRoughnessMap:we,specularMap:$e,specularColorMap:qe,specularIntensityMap:Mt,transmission:Ie,transmissionMap:q,thicknessMap:ge,gradientMap:re,opaque:M.transparent===!1&&M.blending===Is&&M.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:_e,combine:M.combine,mapUv:se&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:It&&x(M.lightMap.channel),bumpMapUv:De&&x(M.bumpMap.channel),normalMapUv:ze&&x(M.normalMap.channel),displacementMapUv:Ae&&x(M.displacementMap.channel),emissiveMapUv:nt&&x(M.emissiveMap.channel),metalnessMapUv:Ue&&x(M.metalnessMap.channel),roughnessMapUv:P&&x(M.roughnessMap.channel),anisotropyMapUv:xe&&x(M.anisotropyMap.channel),clearcoatMapUv:Se&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(M.sheenRoughnessMap.channel),specularMapUv:$e&&x(M.specularMap.channel),specularColorMapUv:qe&&x(M.specularColorMap.channel),specularIntensityMapUv:Mt&&x(M.specularIntensityMap.channel),transmissionMapUv:q&&x(M.transmissionMap.channel),thicknessMapUv:ge&&x(M.thicknessMap.channel),alphaMapUv:he&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ze||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(se||he),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:z,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Y,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:se&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:nt&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Et,flipSided:M.side===dn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function d(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)v.push(A),v.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(y(v,M),b(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=g[M.type],A;if(v){let I=Mi[v];A=fx.clone(I.uniforms)}else A=M.uniforms;return A}function w(M,v){let A;for(let I=0,U=h.length;I<U;I++){let H=h[I];if(H.cacheKey===v){A=H,++A.usedTimes;break}}return A===void 0&&(A=new yy(i,v,M,r),h.push(A)),A}function S(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:R}}function Sy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ty(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function a(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=o(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||Ty),n.length>1&&n.sort(f||up),s.length>1&&s.sort(f||up)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fp,i.set(n,[o])):s>=r.length?(o=new fp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new be};break;case"SpotLight":t={position:new L,direction:new L,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Cy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iy(i){let e=new Ay,t=Ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Ne,o=new Ne;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,b=0,_=0,w=0,S=0,C=0;c.sort(Cy);for(let M=0,v=c.length;M<v;M++){let A=c[M],I=A.color,U=A.intensity,H=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],U);C++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,B=t.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=A.shadow.matrix,y++}n.directional[p]=G,p++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(I).multiplyScalar(U),G.distance=H,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[x]=G;let k=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,k.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[x]=k.matrix,A.castShadow){let B=t.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=F,_++}x++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(I).multiplyScalar(U),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=G,m++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let k=A.shadow,B=t.get(A);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=G,g++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(U),G.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[d]=G,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==w||R.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=w,R.numLightProbes=C,n.version=Ry++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let b=c[d];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function dp(i){let e=new Iy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Py(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dp(i),e.set(s,[a])):r>=o.length?(a=new dp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Uy(i,e,t){let n=new Zi,s=new pe,r=new pe,o=new Qe,a=new pu({depthPacking:Tg}),l=new mu,c={},h=t.maxTextureSize,u={[bi]:dn,[dn]:bi,[Et]:Et},f=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let d=this.type;this.render=function(S,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Cs),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=d!==Hi&&this.type===Hi,H=d===Hi&&this.type!==Hi;for(let F=0,G=S.length;F<G;F++){let k=S[F],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let N=B.getFrameExtents();if(s.multiply(N),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,B.mapSize.y=r.y)),B.map===null||U===!0||H===!0){let ie=this.type!==Hi?{minFilter:pn,magFilter:pn}:{};B.map!==null&&B.map.dispose(),B.map=new An(s.x,s.y,ie),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ne=B.getViewportCount();for(let ie=0;ie<ne;ie++){let Y=B.getViewport(ie);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(o),B.updateMatrices(k,ie),n=B.getFrustum(),_(C,R,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===Hi&&y(B,R),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,A)};function y(S,C){let R=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new An(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,R,p,x,null)}function b(S,C,R,M){let v=null,A=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)v=A;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let I=v.uuid,U=C.uuid,H=c[I];H===void 0&&(H={},c[I]=H);let F=H[U];F===void 0&&(F=v.clone(),H[U]=F,C.addEventListener("dispose",w)),v=F}if(v.visible=C.visible,v.wireframe=C.wireframe,M===Hi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=R}return v}function _(S,C,R,M,v){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Hi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),H=S.material;if(Array.isArray(H)){let F=U.groups;for(let G=0,k=F.length;G<k;G++){let B=F[G],N=H[B.materialIndex];if(N&&N.visible){let ne=b(S,N,M,v);S.onBeforeShadow(i,S,C,R,U,ne,B),i.renderBufferDirect(R,null,U,ne,S,B),S.onAfterShadow(i,S,C,R,U,ne,B)}}}else if(H.visible){let F=b(S,H,M,v);S.onBeforeShadow(i,S,C,R,U,F,null),i.renderBufferDirect(R,null,U,F,S,null),S.onAfterShadow(i,S,C,R,U,F,null)}}let I=S.children;for(let U=0,H=I.length;U<H;U++)_(I[U],C,R,M,v)}function w(S){S.target.removeEventListener("dispose",w);for(let R in c){let M=c[R],v=S.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}function Fy(i,e){function t(){let q=!1,ge=new Qe,re=null,he=new Qe(0,0,0,0);return{setMask:function(Me){re!==Me&&!q&&(i.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){q=Me},setClear:function(Me,_e,He,Ft,hn){hn===!0&&(Me*=Ft,_e*=Ft,He*=Ft),ge.set(Me,_e,He,Ft),he.equals(ge)===!1&&(i.clearColor(Me,_e,He,Ft),he.copy(ge))},reset:function(){q=!1,re=null,he.set(-1,0,0,0)}}}function n(){let q=!1,ge=!1,re=null,he=null,Me=null;return{setReversed:function(_e){if(ge!==_e){let He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let Ft=Me;Me=null,this.setClear(Ft)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?D(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(_e){re!==_e&&!q&&(i.depthMask(_e),re=_e)},setFunc:function(_e){if(ge&&(_e=Ny[_e]),he!==_e){switch(_e){case Mh:i.depthFunc(i.NEVER);break;case bh:i.depthFunc(i.ALWAYS);break;case Sh:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case Th:i.depthFunc(i.EQUAL);break;case wh:i.depthFunc(i.GEQUAL);break;case Ah:i.depthFunc(i.GREATER);break;case Eh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=_e}},setLocked:function(_e){q=_e},setClear:function(_e){Me!==_e&&(ge&&(_e=1-_e),i.clearDepth(_e),Me=_e)},reset:function(){q=!1,re=null,he=null,Me=null,ge=!1}}}function s(){let q=!1,ge=null,re=null,he=null,Me=null,_e=null,He=null,Ft=null,hn=null;return{setTest:function(ct){q||(ct?D(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(ct){ge!==ct&&!q&&(i.stencilMask(ct),ge=ct)},setFunc:function(ct,si,Ui){(re!==ct||he!==si||Me!==Ui)&&(i.stencilFunc(ct,si,Ui),re=ct,he=si,Me=Ui)},setOp:function(ct,si,Ui){(_e!==ct||He!==si||Ft!==Ui)&&(i.stencilOp(ct,si,Ui),_e=ct,He=si,Ft=Ui)},setLocked:function(ct){q=ct},setClear:function(ct){hn!==ct&&(i.clearStencil(ct),hn=ct)},reset:function(){q=!1,ge=null,re=null,he=null,Me=null,_e=null,He=null,Ft=null,hn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,b=null,_=null,w=null,S=null,C=new be(0,0,0),R=0,M=!1,v=null,A=null,I=null,U=null,H=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,k=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=k>=2);let N=null,ne={},ie=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),$=new Qe().fromArray(ie),O=new Qe().fromArray(Y);function j(q,ge,re,he){let Me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(q,_e),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<re;He++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ge+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return _e}let Q={};Q[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(to),De(!1),ze(md),D(i.CULL_FACE),V(Cs);function D(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function z(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function W(q,ge){return u[q]!==ge?(i.bindFramebuffer(q,ge),u[q]=ge,q===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),q===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function X(q,ge){let re=p,he=!1;if(q){re=f.get(ge),re===void 0&&(re=[],f.set(ge,re));let Me=q.textures;if(re.length!==Me.length||re[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,He=Me.length;_e<He;_e++)re[_e]=i.COLOR_ATTACHMENT0+_e;re.length=Me.length,he=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,he=!0);he&&i.drawBuffers(re)}function se(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let oe={[ur]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[j0]:i.FUNC_REVERSE_SUBTRACT};oe[J0]=i.MIN,oe[$0]=i.MAX;let ye={[Q0]:i.ZERO,[eg]:i.ONE,[tg]:i.SRC_COLOR,[vh]:i.SRC_ALPHA,[ag]:i.SRC_ALPHA_SATURATE,[rg]:i.DST_COLOR,[ig]:i.DST_ALPHA,[ng]:i.ONE_MINUS_SRC_COLOR,[yh]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[cg]:i.ONE_MINUS_CONSTANT_COLOR,[hg]:i.CONSTANT_ALPHA,[ug]:i.ONE_MINUS_CONSTANT_ALPHA};function V(q,ge,re,he,Me,_e,He,Ft,hn,ct){if(q===Cs){x===!0&&(z(i.BLEND),x=!1);return}if(x===!1&&(D(i.BLEND),x=!0),q!==Z0){if(q!==m||ct!==M){if((d!==ur||_!==ur)&&(i.blendEquation(i.FUNC_ADD),d=ur,_=ur),ct)switch(q){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,b=null,w=null,S=null,C.set(0,0,0),R=0,m=q,M=ct}return}Me=Me||ge,_e=_e||re,He=He||he,(ge!==d||Me!==_)&&(i.blendEquationSeparate(oe[ge],oe[Me]),d=ge,_=Me),(re!==y||he!==b||_e!==w||He!==S)&&(i.blendFuncSeparate(ye[re],ye[he],ye[_e],ye[He]),y=re,b=he,w=_e,S=He),(Ft.equals(C)===!1||hn!==R)&&(i.blendColor(Ft.r,Ft.g,Ft.b,hn),C.copy(Ft),R=hn),m=q,M=!1}function It(q,ge){q.side===Et?z(i.CULL_FACE):D(i.CULL_FACE);let re=q.side===dn;ge&&(re=!re),De(re),q.blending===Is&&q.transparent===!1?V(Cs):V(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let he=q.stencilWrite;a.setTest(he),he&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),nt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(q){v!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),v=q)}function ze(q){q!==X0?(D(i.CULL_FACE),q!==A&&(q===md?i.cullFace(i.BACK):q===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),A=q}function Ae(q){q!==I&&(G&&i.lineWidth(q),I=q)}function nt(q,ge,re){q?(D(i.POLYGON_OFFSET_FILL),(U!==ge||H!==re)&&(i.polygonOffset(ge,re),U=ge,H=re)):z(i.POLYGON_OFFSET_FILL)}function Ue(q){q?D(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function P(q){q===void 0&&(q=i.TEXTURE0+F-1),N!==q&&(i.activeTexture(q),N=q)}function T(q,ge,re){re===void 0&&(N===null?re=i.TEXTURE0+F-1:re=N);let he=ne[re];he===void 0&&(he={type:void 0,texture:void 0},ne[re]=he),(he.type!==q||he.texture!==ge)&&(N!==re&&(i.activeTexture(re),N=re),i.bindTexture(q,ge||Q[q]),he.type=q,he.texture=ge)}function J(){let q=ne[N];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(q){$.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),$.copy(q))}function we(q){O.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),O.copy(q))}function $e(q,ge){let re=c.get(ge);re===void 0&&(re=new WeakMap,c.set(ge,re));let he=re.get(q);he===void 0&&(he=i.getUniformBlockIndex(ge,q.name),re.set(q,he))}function qe(q,ge){let he=c.get(ge).get(q);l.get(ge)!==he&&(i.uniformBlockBinding(ge,he,q.__bindingPointIndex),l.set(ge,he))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},N=null,ne={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,b=null,_=null,w=null,S=null,C=new be(0,0,0),R=0,M=!1,v=null,A=null,I=null,U=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:z,bindFramebuffer:W,drawBuffers:X,useProgram:se,setBlending:V,setMaterial:It,setFlipSided:De,setCullFace:ze,setLineWidth:Ae,setPolygonOffset:nt,setScissorTest:Ue,activeTexture:P,bindTexture:T,unbindTexture:J,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:Te,texImage3D:Oe,updateUBOMapping:$e,uniformBlockBinding:qe,texStorage2D:tt,texStorage3D:fe,texSubImage2D:ae,texSubImage3D:Ie,compressedTexSubImage2D:xe,compressedTexSubImage3D:Se,scissor:Be,viewport:we,reset:Mt}}function pp(i,e,t,n){let s=Oy(n);switch(t){case kp:return i*e;case Hp:return i*e;case Gp:return i*e*2;case Hu:return i*e/s.components*s.byteLength;case Gu:return i*e/s.components*s.byteLength;case Wp:return i*e*2/s.components*s.byteLength;case Wu:return i*e*2/s.components*s.byteLength;case Vp:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Xu:return i*e*4/s.components*s.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ph:case Dh:return Math.max(i,16)*Math.max(e,8)/4;case Ih:case Lh:return Math.max(i,8)*Math.max(e,8)/2;case Uh:case Nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case Jh:case $h:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xp:case Qh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case eu:case tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oy(i){switch(i){case qi:case Op:return{byteLength:1,components:1};case oa:case Bp:case da:return{byteLength:2,components:1};case ku:case Vu:return{byteLength:2,components:4};case Yi:case zu:case ui:return{byteLength:4,components:1};case zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function By(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return p?new OffscreenCanvas(P,T):aa("canvas")}function x(P,T,J){let ce=1,ue=Ue(P);if((ue.width>J||ue.height>J)&&(ce=J/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ae=Math.floor(ce*ue.width),Ie=Math.floor(ce*ue.height);u===void 0&&(u=g(ae,Ie));let xe=T?g(ae,Ie):u;return xe.width=ae,xe.height=Ie,xe.getContext("2d").drawImage(P,0,0,ae,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Ie+")."),xe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,T,J,ce,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ae=T;if(T===i.RED&&(J===i.FLOAT&&(ae=i.R32F),J===i.HALF_FLOAT&&(ae=i.R16F),J===i.UNSIGNED_BYTE&&(ae=i.R8)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.R8UI),J===i.UNSIGNED_SHORT&&(ae=i.R16UI),J===i.UNSIGNED_INT&&(ae=i.R32UI),J===i.BYTE&&(ae=i.R8I),J===i.SHORT&&(ae=i.R16I),J===i.INT&&(ae=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ae=i.RG32F),J===i.HALF_FLOAT&&(ae=i.RG16F),J===i.UNSIGNED_BYTE&&(ae=i.RG8)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RG8UI),J===i.UNSIGNED_SHORT&&(ae=i.RG16UI),J===i.UNSIGNED_INT&&(ae=i.RG32UI),J===i.BYTE&&(ae=i.RG8I),J===i.SHORT&&(ae=i.RG16I),J===i.INT&&(ae=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),J===i.UNSIGNED_INT&&(ae=i.RGB32UI),J===i.BYTE&&(ae=i.RGB8I),J===i.SHORT&&(ae=i.RGB16I),J===i.INT&&(ae=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),J===i.UNSIGNED_INT&&(ae=i.RGBA32UI),J===i.BYTE&&(ae=i.RGBA8I),J===i.SHORT&&(ae=i.RGBA16I),J===i.INT&&(ae=i.RGBA32I)),T===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),T===i.RGBA){let Ie=ue?ec:je.getTransfer(ce);J===i.FLOAT&&(ae=i.RGBA32F),J===i.HALF_FLOAT&&(ae=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ae=Ie===dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(P,T){let J;return P?T===null||T===Yi||T===so?J=i.DEPTH24_STENCIL8:T===ui?J=i.DEPTH32F_STENCIL8:T===oa&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yi||T===so?J=i.DEPTH_COMPONENT24:T===ui?J=i.DEPTH_COMPONENT32F:T===oa&&(J=i.DEPTH_COMPONENT16),J}function w(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==Qt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&h.delete(T)}function C(P){let T=P.target;T.removeEventListener("dispose",C),v(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let J=P.source,ce=f.get(J);if(ce){let ue=ce[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(P),Object.keys(ce).length===0&&f.delete(J)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let J=P.source,ce=f.get(J);delete ce[T.__cacheKey],o.memory.textures--}function v(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let ue=0;ue<T.__webglFramebuffer[ce].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[ce][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let J=P.textures;for(let ce=0,ue=J.length;ce<ue;ce++){let ae=n.get(J[ce]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(J[ce])}n.remove(P)}let A=0;function I(){A=0}function U(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function H(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function F(P,T){let J=n.get(P);if(P.isVideoTexture&&Ae(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){let ce=P.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(J,P,T);return}}t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function G(P,T){let J=n.get(P);if(P.version>0&&J.__version!==P.version){O(J,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function k(P,T){let J=n.get(P);if(P.version>0&&J.__version!==P.version){O(J,P,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function B(P,T){let J=n.get(P);if(P.version>0&&J.__version!==P.version){j(J,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let N={[en]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[ra]:i.MIRRORED_REPEAT},ne={[pn]:i.NEAREST,[Bu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},ie={[Ag]:i.NEVER,[Lg]:i.ALWAYS,[Eg]:i.LESS,[Yp]:i.LEQUAL,[Rg]:i.EQUAL,[Pg]:i.GEQUAL,[Cg]:i.GREATER,[Ig]:i.NOTEQUAL};function Y(P,T){if(T.type===ui&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qt||T.magFilter===Qo||T.magFilter===jr||T.magFilter===qn||T.minFilter===Qt||T.minFilter===Qo||T.minFilter===jr||T.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,N[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ne[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ne[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==jr&&T.minFilter!==qn||T.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(P,T){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let ce=T.source,ue=f.get(ce);ue===void 0&&(ue={},f.set(ce,ue));let ae=H(T);if(ae!==P.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[ae].usedTimes++;let Ie=ue[P.__cacheKey];Ie!==void 0&&(ue[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&M(T)),P.__cacheKey=ae,P.__webglTexture=ue[ae].texture}return J}function O(P,T,J){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);let ue=$(P,T),ae=T.source;t.bindTexture(ce,P.__webglTexture,i.TEXTURE0+J);let Ie=n.get(ae);if(ae.version!==Ie.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);let xe=je.getPrimaries(je.workingColorSpace),Se=T.colorSpace===As?null:je.getPrimaries(T.colorSpace),tt=T.colorSpace===As||xe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let fe=x(T.image,!1,s.maxTextureSize);fe=nt(T,fe);let Te=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),Be=b(T.internalFormat,Te,Oe,T.colorSpace,T.isVideoTexture);Y(ce,T);let we,$e=T.mipmaps,qe=T.isVideoTexture!==!0,Mt=Ie.__version===void 0||ue===!0,q=ae.dataReady,ge=w(T,fe);if(T.isDepthTexture)Be=_(T.format===ro,T.type),Mt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Be,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Be,fe.width,fe.height,0,Te,Oe,null));else if(T.isDataTexture)if($e.length>0){qe&&Mt&&t.texStorage2D(i.TEXTURE_2D,ge,Be,$e[0].width,$e[0].height);for(let re=0,he=$e.length;re<he;re++)we=$e[re],qe?q&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,we.width,we.height,Te,Oe,we.data):t.texImage2D(i.TEXTURE_2D,re,Be,we.width,we.height,0,Te,Oe,we.data);T.generateMipmaps=!1}else qe?(Mt&&t.texStorage2D(i.TEXTURE_2D,ge,Be,fe.width,fe.height),q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Te,Oe,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Be,fe.width,fe.height,0,Te,Oe,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qe&&Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Be,$e[0].width,$e[0].height,fe.depth);for(let re=0,he=$e.length;re<he;re++)if(we=$e[re],T.format!==Yn)if(Te!==null)if(qe){if(q)if(T.layerUpdates.size>0){let Me=pp(we.width,we.height,T.format,T.type);for(let _e of T.layerUpdates){let He=we.data.subarray(_e*Me/we.data.BYTES_PER_ELEMENT,(_e+1)*Me/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,_e,we.width,we.height,1,Te,He)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,we.width,we.height,fe.depth,Te,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Be,we.width,we.height,fe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,we.width,we.height,fe.depth,Te,Oe,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Be,we.width,we.height,fe.depth,0,Te,Oe,we.data)}else{qe&&Mt&&t.texStorage2D(i.TEXTURE_2D,ge,Be,$e[0].width,$e[0].height);for(let re=0,he=$e.length;re<he;re++)we=$e[re],T.format!==Yn?Te!==null?qe?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Be,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?q&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,we.width,we.height,Te,Oe,we.data):t.texImage2D(i.TEXTURE_2D,re,Be,we.width,we.height,0,Te,Oe,we.data)}else if(T.isDataArrayTexture)if(qe){if(Mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,Be,fe.width,fe.height,fe.depth),q)if(T.layerUpdates.size>0){let re=pp(fe.width,fe.height,T.format,T.type);for(let he of T.layerUpdates){let Me=fe.data.subarray(he*re/fe.data.BYTES_PER_ELEMENT,(he+1)*re/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,Te,Oe,Me)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,Oe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,fe.width,fe.height,fe.depth,0,Te,Oe,fe.data);else if(T.isData3DTexture)qe?(Mt&&t.texStorage3D(i.TEXTURE_3D,ge,Be,fe.width,fe.height,fe.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,Oe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Be,fe.width,fe.height,fe.depth,0,Te,Oe,fe.data);else if(T.isFramebufferTexture){if(Mt)if(qe)t.texStorage2D(i.TEXTURE_2D,ge,Be,fe.width,fe.height);else{let re=fe.width,he=fe.height;for(let Me=0;Me<ge;Me++)t.texImage2D(i.TEXTURE_2D,Me,Be,re,he,0,Te,Oe,null),re>>=1,he>>=1}}else if($e.length>0){if(qe&&Mt){let re=Ue($e[0]);t.texStorage2D(i.TEXTURE_2D,ge,Be,re.width,re.height)}for(let re=0,he=$e.length;re<he;re++)we=$e[re],qe?q&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Te,Oe,we):t.texImage2D(i.TEXTURE_2D,re,Be,Te,Oe,we);T.generateMipmaps=!1}else if(qe){if(Mt){let re=Ue(fe);t.texStorage2D(i.TEXTURE_2D,ge,Be,re.width,re.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Oe,fe)}else t.texImage2D(i.TEXTURE_2D,0,Be,Te,Oe,fe);m(T)&&d(ce),Ie.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function j(P,T,J){if(T.image.length!==6)return;let ce=$(P,T),ue=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let ae=n.get(ue);if(ue.version!==ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+J);let Ie=je.getPrimaries(je.workingColorSpace),xe=T.colorSpace===As?null:je.getPrimaries(T.colorSpace),Se=T.colorSpace===As||Ie===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let tt=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!tt&&!fe?Te[he]=x(T.image[he],!0,s.maxCubemapSize):Te[he]=fe?T.image[he].image:T.image[he],Te[he]=nt(T,Te[he]);let Oe=Te[0],Be=r.convert(T.format,T.colorSpace),we=r.convert(T.type),$e=b(T.internalFormat,Be,we,T.colorSpace),qe=T.isVideoTexture!==!0,Mt=ae.__version===void 0||ce===!0,q=ue.dataReady,ge=w(T,Oe);Y(i.TEXTURE_CUBE_MAP,T);let re;if(tt){qe&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,$e,Oe.width,Oe.height);for(let he=0;he<6;he++){re=Te[he].mipmaps;for(let Me=0;Me<re.length;Me++){let _e=re[Me];T.format!==Yn?Be!==null?qe?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,0,0,_e.width,_e.height,Be,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,$e,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,0,0,_e.width,_e.height,Be,we,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,$e,_e.width,_e.height,0,Be,we,_e.data)}}}else{if(re=T.mipmaps,qe&&Mt){re.length>0&&ge++;let he=Ue(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,$e,he.width,he.height)}for(let he=0;he<6;he++)if(fe){qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,Be,we,Te[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,$e,Te[he].width,Te[he].height,0,Be,we,Te[he].data);for(let Me=0;Me<re.length;Me++){let He=re[Me].image[he].image;qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,0,0,He.width,He.height,Be,we,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,$e,He.width,He.height,0,Be,we,He.data)}}else{qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Be,we,Te[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,$e,Be,we,Te[he]);for(let Me=0;Me<re.length;Me++){let _e=re[Me];qe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,0,0,Be,we,_e.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,$e,Be,we,_e.image[he])}}}m(T)&&d(i.TEXTURE_CUBE_MAP),ae.__version=ue.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Q(P,T,J,ce,ue,ae){let Ie=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),Se=b(J.internalFormat,Ie,xe,J.colorSpace),tt=n.get(T),fe=n.get(J);if(fe.__renderTarget=T,!tt.__hasExternalTextures){let Te=Math.max(1,T.width>>ae),Oe=Math.max(1,T.height>>ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Se,Te,Oe,T.depth,0,Ie,xe,null):t.texImage2D(ue,ae,Se,Te,Oe,0,Ie,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ze(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ue,fe.__webglTexture,0,De(T)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ue,fe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(P,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let ce=T.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,ae=_(T.stencilBuffer,ue),Ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=De(T);ze(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ae,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,P)}else{let ce=T.textures;for(let ue=0;ue<ce.length;ue++){let ae=ce[ue],Ie=r.convert(ae.format,ae.colorSpace),xe=r.convert(ae.type),Se=b(ae.internalFormat,Ie,xe,ae.colorSpace),tt=De(T);J&&ze(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,Se,T.width,T.height):ze(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,Se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let ue=ce.__webglTexture,ae=De(T);if(T.depthTexture.format===$r)ze(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(T.depthTexture.format===ro)ze(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function W(P){let T=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");z(T.__webglFramebuffer,P)}else if(J){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),D(T.__webglDepthbuffer[ce],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),D(T.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(P,T,J){let ce=n.get(P);T!==void 0&&Q(ce.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&W(P)}function se(P){let T=P.texture,J=n.get(P),ce=n.get(T);P.addEventListener("dispose",C);let ue=P.textures,ae=P.isWebGLCubeRenderTarget===!0,Ie=ue.length>1;if(Ie||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,o.memory.textures++),ae){J.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[xe]=[];for(let Se=0;Se<T.mipmaps.length;Se++)J.__webglFramebuffer[xe][Se]=i.createFramebuffer()}else J.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let xe=0;xe<T.mipmaps.length;xe++)J.__webglFramebuffer[xe]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let xe=0,Se=ue.length;xe<Se;xe++){let tt=n.get(ue[xe]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ze(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let xe=0;xe<ue.length;xe++){let Se=ue[xe];J.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[xe]);let tt=r.convert(Se.format,Se.colorSpace),fe=r.convert(Se.type),Te=b(Se.internalFormat,tt,fe,Se.colorSpace,P.isXRRenderTarget===!0),Oe=De(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Te,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,J.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),D(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Y(i.TEXTURE_CUBE_MAP,T);for(let xe=0;xe<6;xe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)Q(J.__webglFramebuffer[xe][Se],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Se);else Q(J.__webglFramebuffer[xe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(T)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let xe=0,Se=ue.length;xe<Se;xe++){let tt=ue[xe],fe=n.get(tt);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),Y(i.TEXTURE_2D,tt),Q(J.__webglFramebuffer,P,tt,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(tt)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ce.__webglTexture),Y(xe,T),T.mipmaps&&T.mipmaps.length>0)for(let Se=0;Se<T.mipmaps.length;Se++)Q(J.__webglFramebuffer[Se],P,T,i.COLOR_ATTACHMENT0,xe,Se);else Q(J.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,xe,0);m(T)&&d(xe),t.unbindTexture()}P.depthBuffer&&W(P)}function oe(P){let T=P.textures;for(let J=0,ce=T.length;J<ce;J++){let ue=T[J];if(m(ue)){let ae=y(P),Ie=n.get(ue).__webglTexture;t.bindTexture(ae,Ie),d(ae),t.unbindTexture()}}}let ye=[],V=[];function It(P){if(P.samples>0){if(ze(P)===!1){let T=P.textures,J=P.width,ce=P.height,ue=i.COLOR_BUFFER_BIT,ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(P),xe=T.length>1;if(xe)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);let tt=n.get(T[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,J,ce,0,0,J,ce,ue,i.NEAREST),l===!0&&(ye.length=0,V.length=0,ye.push(i.COLOR_ATTACHMENT0+Se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ye.push(ae),V.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Se]);let tt=n.get(T[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(P){return Math.min(s.maxSamples,P.samples)}function ze(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function nt(P,T){let J=P.colorSpace,ce=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==gn&&J!==As&&(je.getTransfer(J)===dt?(ce!==Yn||ue!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=G,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=X,this.setupRenderTarget=se,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=ze}function zy(i,e){function t(n,s=As){let r,o=je.getTransfer(s);if(n===qi)return i.UNSIGNED_BYTE;if(n===ku)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Op)return i.BYTE;if(n===Bp)return i.SHORT;if(n===oa)return i.UNSIGNED_SHORT;if(n===zu)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===da)return i.HALF_FLOAT;if(n===kp)return i.ALPHA;if(n===Vp)return i.RGB;if(n===Yn)return i.RGBA;if(n===Hp)return i.LUMINANCE;if(n===Gp)return i.LUMINANCE_ALPHA;if(n===$r)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===Hu)return i.RED;if(n===Gu)return i.RED_INTEGER;if(n===Wp)return i.RG;if(n===Wu)return i.RG_INTEGER;if(n===Xu)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===xl)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ih||n===Ph||n===Lh||n===Dh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uh||n===Nh||n===Fh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uh||n===Nh)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oh||n===Bh||n===zh||n===kh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===Zh||n===Kh||n===jh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jh)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===Jh||n===$h)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xp||n===Qh||n===eu||n===tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Wy(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,jp(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===dn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===dn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,cr.copy(_),cr.x*=-1,cr.y*=-1,cr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),m.envMapRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(cr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===dn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let _=b.program;n.uniformBlockBinding(y,_)}function c(y,b){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(y,w);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let b=u();y.__bindingPointIndex=b;let _=i.createBuffer(),w=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let b=s[y.id],_=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,C=_.length;S<C;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,v=R.length;M<v;M++){let A=R[M];if(p(A,S,M,w)===!0){let I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],H=0;for(let F=0;F<U.length;F++){let G=U[F],k=x(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,I+H,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,H),H+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,_,w){let S=y.value,C=b+"_"+_;if(w[C]===void 0)return typeof S=="number"||typeof S=="boolean"?w[C]=S:w[C]=S.clone(),!0;{let R=w[C];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[C]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(y){let b=y.uniforms,_=0,w=16;for(let C=0,R=b.length;C<R;C++){let M=Array.isArray(b[C])?b[C]:[b[C]];for(let v=0,A=M.length;v<A;v++){let I=M[v],U=Array.isArray(I.value)?I.value:[I.value];for(let H=0,F=U.length;H<F;H++){let G=U[H],k=x(G),B=_%w,N=B%k.boundary,ne=B+N;_+=N,ne!==0&&w-ne<k.storage&&(_+=w-ne),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=k.storage}}}let S=_%w;return S>0&&(_+=w-S),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){let b=y.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}function rl(i,e,t,n,s,r){Zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xo.x=r*Zr.x-s*Zr.y,Xo.y=s*Zr.x+r*Zr.y):Xo.copy(Zr),i.copy(e),i.x+=Xo.x,i.y+=Xo.y,i.applyMatrix4(nm)}function cl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),Dl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ll,Dl,dh,Ap)>n)return;dh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(dh);if(!(l<e.near||l>e.far))return{distance:l,point:Ap.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Ip(i,e,t,n,s,r,o){let a=vu.distanceSqToPoint(i);if(a<t){let l=new L;vu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ku(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Pp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ky(i,e){let t=1-i;return t*t*e}function jy(i,e){return 2*(1-i)*i*e}function Jy(i,e){return i*i*e}function ia(i,e,t,n){return Ky(i,e)+jy(i,t)+Jy(i,n)}function $y(i,e){let t=1-i;return t*t*t*e}function Qy(i,e){let t=1-i;return 3*t*t*i*e}function eM(i,e){return 3*(1-i)*i*i*e}function tM(i,e){return i*i*i*e}function sa(i,e,t,n,s){return $y(i,e)+Qy(i,t)+eM(i,n)+tM(i,s)}function dl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function iM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function im(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function rM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return $i;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return Gl;case"quaternion":return Qi;case"bool":case"boolean":return zs;case"string":return ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function oM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=rM(i.type);if(i.times===void 0){let t=[],n=[];im(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var X0,md,q0,Kl,Y0,Hi,bi,dn,Et,Cs,Is,On,gd,xd,Z0,ur,K0,j0,J0,$0,Q0,eg,tg,ng,vh,yh,ig,sg,rg,og,ag,lg,cg,hg,ug,Mh,bh,Sh,to,Th,wh,Ah,Eh,jl,fg,dg,Ps,pg,mg,gg,xg,_g,vg,yg,_d,Mg,Fp,no,io,Rh,Ch,Jl,en,Gi,ra,pn,Bu,jr,Qt,Qo,qn,qi,Op,Bp,oa,zu,Yi,ui,da,ku,Vu,so,zp,kp,Vp,Yn,Hp,Gp,$r,ro,Hu,Gu,Wp,Wu,Xu,pl,ml,gl,xl,Ih,Ph,Lh,Dh,Uh,Nh,Fh,Oh,Bh,zh,kh,Vh,Hh,Gh,Wh,Xh,qh,Yh,Zh,Kh,jh,_l,Jh,$h,Xp,Qh,eu,tu,oo,ao,Oc,vd,yd,Md,bg,qp,$l,pa,Sg,Tg,Ql,wg,As,Pt,gn,ec,dt,Pr,bd,Ag,Eg,Rg,Yp,Cg,Ig,Pg,Lg,nu,qu,Sd,Wi,vl,Ls,un,Td,ea,lo,Jt,pe,We,Bc,wd,je,Ad,Ed,Rd,Cd,Id,Lr,iu,Qg,yl,ex,tn,Qe,su,An,Ml,ru,Bn,L,kc,Pd,on,Fi,oi,Oa,Dr,Ur,Nr,ys,Ms,sr,ko,Ba,za,rr,tx,Vo,Hc,vn,Oi,Gc,ka,bs,Wc,Va,Xc,co,Ne,Fr,ai,nx,ix,Ss,Ha,Nn,Ld,Dd,Zn,bl,sx,Ud,Or,Bi,Ga,Ho,rx,ox,Nd,Fd,Od,Bd,ax,Br,qc,et,li,zi,Yc,ki,zr,kr,zd,Zc,Kc,jc,Jc,$c,Qc,Es,Kp,Ts,Wa,be,fn,lx,mn,lt,Ht,Xa,Lt,Sl,Tl,Fe,cx,Xn,th,Vr,Fn,Go,$t,st,kd,or,qa,Vd,Ya,Za,Ka,nh,ja,Hd,Ja,Ze,an,fx,dx,px,gt,wl,ws,Gd,Wd,zt,Hr,Gr,ou,Al,au,ih,mx,gx,ci,ar,Qa,Zi,Gt,_x,vx,yx,Mx,bx,Sx,Tx,wx,Ax,Ex,Rx,Cx,Ix,Px,Lx,Dx,Ux,Nx,Fx,Ox,Bx,zx,kx,Vx,Hx,Gx,Wx,Xx,qx,Yx,Zx,Kx,jx,Jx,$x,Qx,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,v1,y1,M1,b1,S1,T1,w1,A1,E1,R1,C1,I1,P1,L1,D1,U1,N1,F1,O1,B1,z1,k1,V1,H1,G1,W1,X1,q1,Y1,Z1,K1,j1,J1,$1,Q1,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,T_,w_,A_,E_,R_,C_,I_,P_,L_,D_,U_,N_,F_,O_,B_,z_,k_,V_,H_,G_,W_,X_,q_,Y_,Z_,K_,j_,Ye,me,Mi,el,lr,J_,Ds,Jr,Xd,fr,sh,qd,rh,oh,ah,lh,hr,Wr,Yd,El,uo,$p,Jd,Qp,em,tm,$d,Qd,ep,tp,np,lu,cu,hu,ch,eo,ey,ty,rp,nl,hy,uy,dy,My,fu,du,Ry,pu,mu,Ly,Dy,Ny,gu,pt,ky,na,Vy,Hy,xu,_u,cr,Gy,Rl,Cl,fo,po,xn,dr,Us,Xr,Wo,qr,Yr,Zr,Xo,nm,il,qo,sl,mp,hh,gp,Ki,xp,_p,vp,qy,yp,ol,uh,Mp,fh,Il,la,Ns,bp,Yy,Pl,pr,Kr,Sp,al,Tp,Zy,Yo,Zo,yn,ca,Ll,Dl,wp,Ko,ll,dh,Ap,mo,Ep,Rp,Ul,Nl,ji,Cp,vu,hl,ul,Si,Fl,di,Ol,yu,fl,ph,mh,gh,ha,Mu,bu,Su,Tu,wu,Bl,Au,nM,Fs,go,Kn,zl,kl,Vl,Mn,Os,Hl,xo,zn,Ji,kt,Bs,Eu,Ru,Cu,jn,zs,Gl,$i,Iu,Qi,ks,es,Wl,Rs,Pu,aM,ts,Vi,Lu,ua,Du,Xl,_o,ql,xh,Dp,Up,fa,Uu,Yl,Np,jo,_h,Nu,ns,Fu,vo,Vs,Zl,ju,lM,Ju,cM,hM,uM,fM,dM,pM,mM,Ou,St,_b,nn=Ot(()=>{X0=0,md=1,q0=2,Kl=1,Y0=2,Hi=3,bi=0,dn=1,Et=2,Cs=0,Is=1,On=2,gd=3,xd=4,Z0=5,ur=100,K0=101,j0=102,J0=103,$0=104,Q0=200,eg=201,tg=202,ng=203,vh=204,yh=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,hg=213,ug=214,Mh=0,bh=1,Sh=2,to=3,Th=4,wh=5,Ah=6,Eh=7,jl=0,fg=1,dg=2,Ps=0,pg=1,mg=2,gg=3,xg=4,_g=5,vg=6,yg=7,_d="attached",Mg="detached",Fp=300,no=301,io=302,Rh=303,Ch=304,Jl=306,en=1e3,Gi=1001,ra=1002,pn=1003,Bu=1004,jr=1005,Qt=1006,Qo=1007,qn=1008,qi=1009,Op=1010,Bp=1011,oa=1012,zu=1013,Yi=1014,ui=1015,da=1016,ku=1017,Vu=1018,so=1020,zp=35902,kp=1021,Vp=1022,Yn=1023,Hp=1024,Gp=1025,$r=1026,ro=1027,Hu=1028,Gu=1029,Wp=1030,Wu=1031,Xu=1033,pl=33776,ml=33777,gl=33778,xl=33779,Ih=35840,Ph=35841,Lh=35842,Dh=35843,Uh=36196,Nh=37492,Fh=37496,Oh=37808,Bh=37809,zh=37810,kh=37811,Vh=37812,Hh=37813,Gh=37814,Wh=37815,Xh=37816,qh=37817,Yh=37818,Zh=37819,Kh=37820,jh=37821,_l=36492,Jh=36494,$h=36495,Xp=36283,Qh=36284,eu=36285,tu=36286,oo=2300,ao=2301,Oc=2302,vd=2400,yd=2401,Md=2402,bg=2500,qp=0,$l=1,pa=2,Sg=3200,Tg=3201,Ql=0,wg=1,As="",Pt="srgb",gn="srgb-linear",ec="linear",dt="srgb",Pr=7680,bd=519,Ag=512,Eg=513,Rg=514,Yp=515,Cg=516,Ig=517,Pg=518,Lg=519,nu=35044,qu=35048,Sd="300 es",Wi=2e3,vl=2001,Ls=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,ea=Math.PI/180,lo=180/Math.PI;Jt={DEG2RAD:ea,RAD2DEG:lo,generateUUID:fi,clamp:Zt,euclideanModulo:Yu,mapLinear:Dg,inverseLerp:Ug,lerp:ta,damp:Ng,pingpong:Fg,smoothstep:Og,smootherstep:Bg,randInt:zg,randFloat:kg,randFloatSpread:Vg,seededRandom:Hg,degToRad:Gg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:qg,floorPowerOfTwo:Yg,setQuaternionFromProperEuler:Zg,normalize:ht,denormalize:hi},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],b=s[4],_=s[7],w=s[2],S=s[5],C=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*b+l*S,r[6]=o*d+a*_+l*C,r[1]=c*x+h*y+u*w,r[4]=c*m+h*b+u*S,r[7]=c*d+h*_+u*C,r[2]=f*x+p*y+g*w,r[5]=f*m+p*b+g*S,r[8]=f*d+p*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new We;wd={};je={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===dt&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===dt&&(i.r=Qr(i.r),i.g=Qr(i.g),i.b=Qr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===As?ec:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Ad=[.64,.33,.3,.6,.15,.06],Ed=[.2126,.7152,.0722],Rd=[.3127,.329],Cd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);je.define({[gn]:{primaries:Ad,whitePoint:Rd,transfer:ec,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:Ed,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:Ad,whitePoint:Rd,transfer:dt,toXYZ:Cd,fromXYZ:Id,luminanceCoefficients:Ed,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});iu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Lr===void 0&&(Lr=aa("canvas")),Lr.width=e.width,Lr.height=e.height;let n=Lr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qg=0,yl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};ex=0,tn=class i extends Ls{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Qt,o=qn,a=Yn,l=qi,c=i.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=fi(),this.name="",this.source=new yl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Fp;tn.DEFAULT_ANISOTROPY=1;Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(p+1)/2,w=(d+1)/2,S=(h+f)/4,C=(u+x)/4,R=(g+m)/4;return b>_&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=C/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends Ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new yl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ml=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ru=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*x,y=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let w=Math.sqrt(b),S=Math.atan2(w,d*y);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let _=a*y;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new L,Pd=new Bn,on=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(e.matrixWorld),this.union(Oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Ba.subVectors(this.max,ko),Dr.subVectors(e.a,ko),Ur.subVectors(e.b,ko),Nr.subVectors(e.c,ko),ys.subVectors(Ur,Dr),Ms.subVectors(Nr,Ur),sr.subVectors(Dr,Nr);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-sr.z,sr.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,sr.z,0,-sr.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-sr.y,sr.x,0];return!Vc(t,Dr,Ur,Nr,Ba)||(t=[1,0,0,0,1,0,0,0,1],!Vc(t,Dr,Ur,Nr,Ba))?!1:(za.crossVectors(ys,Ms),t=[za.x,za.y,za.z],Vc(t,Dr,Ur,Nr,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fi=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,Oa=new on,Dr=new L,Ur=new L,Nr=new L,ys=new L,Ms=new L,sr=new L,ko=new L,Ba=new L,za=new L,rr=new L;tx=new on,Vo=new L,Hc=new L,vn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Hc)),this.expandByPoint(Vo.copy(e.center).sub(Hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new L,Gc=new L,ka=new L,bs=new L,Wc=new L,Va=new L,Xc=new L,co=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gc.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=bs.dot(this.direction),l=-bs.dot(ka),c=bs.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Gc).addScaledVector(ka,f),p}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){Wc.subVectors(t,e),Va.subVectors(n,e),Xc.crossVectors(Wc,Va);let o=this.direction.dot(Xc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let l=a*this.direction.dot(Va.crossVectors(bs,Va));if(l<0)return null;let c=a*this.direction.dot(Wc.cross(bs));if(c<0||l+c>o)return null;let h=-a*bs.dot(Xc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fr.setFromMatrixColumn(e,0).length(),r=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nx,e,ix)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ss.crossVectors(n,Nn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ss.crossVectors(n,Nn)),Ss.normalize(),Ha.crossVectors(Nn,Ss),s[0]=Ss.x,s[4]=Ha.x,s[8]=Nn.x,s[1]=Ss.y,s[5]=Ha.y,s[9]=Nn.y,s[2]=Ss.z,s[6]=Ha.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],b=n[7],_=n[11],w=n[15],S=s[0],C=s[4],R=s[8],M=s[12],v=s[1],A=s[5],I=s[9],U=s[13],H=s[2],F=s[6],G=s[10],k=s[14],B=s[3],N=s[7],ne=s[11],ie=s[15];return r[0]=o*S+a*v+l*H+c*B,r[4]=o*C+a*A+l*F+c*N,r[8]=o*R+a*I+l*G+c*ne,r[12]=o*M+a*U+l*k+c*ie,r[1]=h*S+u*v+f*H+p*B,r[5]=h*C+u*A+f*F+p*N,r[9]=h*R+u*I+f*G+p*ne,r[13]=h*M+u*U+f*k+p*ie,r[2]=g*S+x*v+m*H+d*B,r[6]=g*C+x*A+m*F+d*N,r[10]=g*R+x*I+m*G+d*ne,r[14]=g*M+x*U+m*k+d*ie,r[3]=y*S+b*v+_*H+w*B,r[7]=y*C+b*A+_*F+w*N,r[11]=y*R+b*I+_*G+w*ne,r[15]=y*M+b*U+_*k+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=u*m*c-x*f*c+x*l*p-a*m*p-u*l*d+a*f*d,b=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,_=h*x*c-g*u*c+g*a*p-o*x*p-h*a*d+o*u*d,w=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,S=t*y+n*b+s*_+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=y*C,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*C,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*C,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*C,e[4]=b*C,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*C,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*C,e[8]=_*C,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*d+t*a*d)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*C,e[12]=w*C,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*C,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,x=o*h,m=o*u,d=a*u,y=l*c,b=l*h,_=l*u,w=n.x,S=n.y,C=n.z;return s[0]=(1-(x+d))*w,s[1]=(p+_)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(f+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+b)*C,s[9]=(m-y)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ai.copy(this);let c=1/r,h=1/o,u=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,t.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Wi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(a===Wi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vl)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,p=(n+s)*h,g,x;if(a===Wi)g=(o+r)*u,x=-2*u;else if(a===vl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new L,ai=new Ne,nx=new L(0,0,0),ix=new L(1,1,1),Ss=new L,Ha=new L,Nn=new L,Ld=new Ne,Dd=new Bn,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";bl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sx=0,Ud=new L,Or=new Bn,Bi=new Ne,Ga=new L,Ho=new L,rx=new L,ox=new Bn,Nd=new L(1,0,0),Fd=new L(0,1,0),Od=new L(0,0,1),Bd={type:"added"},ax={type:"removed"},Br={type:"childadded",child:null},qc={type:"childremoved",child:null},et=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Zn,n=new Bn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new We}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Od,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ho,Ga,this.up):Bi.lookAt(Ga,Ho,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Bi),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bd),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bd),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};et.DEFAULT_UP=new L(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;li=new L,zi=new L,Yc=new L,ki=new L,zr=new L,kr=new L,zd=new L,Zc=new L,Kc=new L,jc=new L,Jc=new Qe,$c=new Qe,Qc=new Qe,Es=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),zi.subVectors(n,t),Yc.subVectors(e,t);let o=li.dot(li),a=li.dot(zi),l=li.dot(Yc),c=zi.dot(zi),h=zi.dot(Yc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jc.setScalar(0),$c.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),zi.subVectors(e,t),li.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;zr.subVectors(s,n),kr.subVectors(r,n),Zc.subVectors(e,n);let l=zr.dot(Zc),c=kr.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Kc.subVectors(e,s);let h=zr.dot(Kc),u=kr.dot(Kc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(zr,o);jc.subVectors(e,r);let p=zr.dot(jc),g=kr.dot(jc);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(kr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return zd.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(zd,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(zr,o).addScaledVector(kr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Wa={h:0,s:0,l:0};be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Yu(e,1),t=Zt(t,0,1),n=Zt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eh(o,r,e+1/3),this.g=eh(o,r,e),this.b=eh(o,r,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return je.fromWorkingColorSpace(fn.copy(this),e),Math.round(Zt(fn.r*255,0,255))*65536+Math.round(Zt(fn.g*255,0,255))*256+Math.round(Zt(fn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Pt){je.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+t,Ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ts),e.getHSL(Wa);let n=ta(Ts.h,Wa.h,t),s=ta(Ts.s,Wa.s,t),r=ta(Ts.l,Wa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new be;be.NAMES=Kp;lx=0,mn=class extends Ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=fi(),this.name="",this.blending=Is,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=yh,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vh&&(n.blendSrc=this.blendSrc),this.blendDst!==yh&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},lt=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ht=new L,Xa=new pe,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nu&&(e.usage=this.usage),e}},Sl=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tl=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Fe=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},cx=0,Xn=new Ne,th=new et,Vr=new L,Fn=new on,Go=new on,$t=new L,st=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zp(e)?Tl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Fn.min,Go.min),Fn.expandByPoint($t),$t.addVectors(Fn.max,Go.max),Fn.expandByPoint($t)):(Fn.expandByPoint(Go.min),Fn.expandByPoint(Go.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(Vr.fromBufferAttribute(e,c),$t.add(Vr)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,f=new pe,p=new pe,g=new pe,x=new L,m=new L;function d(R,M,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),a[R].add(x),a[M].add(x),a[v].add(x),l[R].add(m),l[M].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,M=y.length;R<M;++R){let v=y[R],A=v.start,I=v.count;for(let U=A,H=A+I;U<H;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new L,_=new L,w=new L,S=new L;function C(R){w.fromBufferAttribute(s,R),S.copy(w);let M=a[R];b.copy(M),b.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(S,M);let A=_.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,A)}for(let R=0,M=y.length;R<M;++R){let v=y[R],A=v.start,I=v.count;for(let U=A,H=A+I;U<H;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kd=new Ne,or=new co,qa=new vn,Vd=new L,Ya=new L,Za=new L,Ka=new L,nh=new L,ja=new L,Hd=new L,Ja=new L,Ze=class extends et{constructor(e=new st,t=new lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ja.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nh.fromBufferAttribute(u,e),o?ja.addScaledVector(nh,h):ja.addScaledVector(nh.sub(t),h))}t.add(ja)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),or.copy(e.ray).recast(e.near),!(qa.containsPoint(or.origin)===!1&&(or.intersectSphere(qa,Vd)===null||or.origin.distanceToSquared(Vd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),or.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=b;_<w;_+=3){let S=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=$a(this,d,e,n,c,h,u,S,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=$a(this,o,e,n,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,w=b;_<w;_+=3){let S=_,C=_+1,R=_+2;s=$a(this,d,e,n,c,h,u,S,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,b=m+1,_=m+2;s=$a(this,o,e,n,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};an=class i extends st{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2));function g(x,m,d,y,b,_,w,S,C,R,M){let v=_/C,A=w/R,I=_/2,U=w/2,H=S/2,F=C+1,G=R+1,k=0,B=0,N=new L;for(let ne=0;ne<G;ne++){let ie=ne*A-U;for(let Y=0;Y<F;Y++){let $=Y*v-I;N[x]=$*y,N[m]=ie*b,N[d]=H,c.push(N.x,N.y,N.z),N[x]=0,N[m]=0,N[d]=S>0?1:-1,h.push(N.x,N.y,N.z),u.push(Y/C),u.push(1-ne/R),k+=1}}for(let ne=0;ne<R;ne++)for(let ie=0;ie<C;ie++){let Y=f+ie+F*ne,$=f+ie+F*(ne+1),O=f+(ie+1)+F*(ne+1),j=f+(ie+1)+F*ne;l.push(Y,$,j),l.push($,O,j),B+=6}a.addGroup(p,B,M),p+=B,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};fx={clone:ho,merge:_n},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wl=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new L,Gd=new pe,Wd=new pe,zt=class extends wl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Wd),t.subVectors(Wd,Gd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Gr=1,ou=class extends et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Hr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new zt(Hr,Gr,e,t);r.layers=this.layers,this.add(r);let o=new zt(Hr,Gr,e,t);o.layers=this.layers,this.add(o);let a=new zt(Hr,Gr,e,t);a.layers=this.layers,this.add(a);let l=new zt(Hr,Gr,e,t);l.layers=this.layers,this.add(l);let c=new zt(Hr,Gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Al=class extends tn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:no,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},au=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Al(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Cs});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=Qt),new ou(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ih=new L,mx=new L,gx=new We,ci=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ih),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gx.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ar=new vn,Qa=new L,Zi=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],y=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-p,_-d).normalize(),n[1].setComponents(l+r,f+c,m+p,_+d).normalize(),n[2].setComponents(l+o,f+h,m+g,_+y).normalize(),n[3].setComponents(l-o,f-h,m-g,_-y).normalize(),n[4].setComponents(l-a,f-u,m-x,_-b).normalize(),t===Wi)n[5].setComponents(l+a,f+u,m+x,_+b).normalize();else if(t===vl)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(e){return ar.center.set(0,0,0),ar.radius=.7071067811865476,ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Gt=class i extends st{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*f-o;for(let b=0;b<c;b++){let _=b*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let b=y+c*d,_=y+c*(d+1),w=y+1+c*(d+1),S=y+1+c*d;p.push(b,_,S),p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},_x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`struct PhysicalMaterial {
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
}`,x1=`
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,R1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,U1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k1=`#ifdef USE_NORMALMAP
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
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,T_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,k_=`#define PHONG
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
}`,V_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:_x,alphahash_pars_fragment:vx,alphamap_fragment:yx,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:Sx,aomap_fragment:Tx,aomap_pars_fragment:wx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Ix,iridescence_fragment:Px,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Fx,color_fragment:Ox,color_pars_fragment:Bx,color_pars_vertex:zx,color_vertex:kx,common:Vx,cube_uv_reflection_fragment:Hx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:Kx,envmap_fragment:jx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:$x,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:h1,envmap_vertex:e1,fog_vertex:t1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:s1,gradientmap_pars_fragment:r1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:l1,lights_pars_begin:c1,lights_toon_fragment:u1,lights_toon_pars_fragment:f1,lights_phong_fragment:d1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:x1,lights_fragment_maps:_1,lights_fragment_end:v1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:b1,logdepthbuf_vertex:S1,map_fragment:T1,map_pars_fragment:w1,map_particle_fragment:A1,map_particle_pars_fragment:E1,metalnessmap_fragment:R1,metalnessmap_pars_fragment:C1,morphinstance_vertex:I1,morphcolor_vertex:P1,morphnormal_vertex:L1,morphtarget_pars_vertex:D1,morphtarget_vertex:U1,normal_fragment_begin:N1,normal_fragment_maps:F1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:z1,normalmap_pars_fragment:k1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:H1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:Y1,project_vertex:Z1,dithering_fragment:K1,dithering_pars_fragment:j1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:Q1,shadowmap_pars_vertex:e_,shadowmap_vertex:t_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:o_,specularmap_fragment:a_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:__,backgroundCube_vert:v_,backgroundCube_frag:y_,cube_vert:M_,cube_frag:b_,depth_vert:S_,depth_frag:T_,distanceRGBA_vert:w_,distanceRGBA_frag:A_,equirect_vert:E_,equirect_frag:R_,linedashed_vert:C_,linedashed_frag:I_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:U_,meshmatcap_vert:N_,meshmatcap_frag:F_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:z_,meshphong_frag:k_,meshphysical_vert:V_,meshphysical_frag:H_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:K_,sprite_frag:j_},me={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Mi={basic:{uniforms:_n([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:_n([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:_n([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:_n([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:_n([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:_n([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:_n([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:_n([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:_n([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:_n([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:_n([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:_n([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:_n([me.lights,me.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Mi.physical={uniforms:_n([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};el={r:0,b:0,g:0},lr=new Zn,J_=new Ne;Ds=class extends wl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jr=4,Xd=[.125,.215,.35,.446,.526,.582],fr=20,sh=new Ds,qd=new be,rh=null,oh=0,ah=0,lh=!1,hr=(1+Math.sqrt(5))/2,Wr=1/hr,Yd=[new L(-hr,Wr,0),new L(hr,Wr,0),new L(-Wr,0,hr),new L(Wr,0,hr),new L(0,hr,-Wr),new L(0,hr,Wr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],El=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,oh,ah),this._renderer.xr.enabled=lh,e.scissorTest=!1,tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),oh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:da,format:Yn,colorSpace:gn,depthBuffer:!1},s=Zd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sv(r)),this._blurMaterial=rv(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,sh)}_sceneToCubeUV(e,t,n,s){let a=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(qd),h.toneMapping=Ps,h.autoClear=!1;let p=new lt({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Ze(new an,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(qd),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):y===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let b=this._cubeSize;tl(s,y*b,d>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===no||e.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;tl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yd[(s-r-1)%Yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):fr;m>fr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fr}`);let d=[],y=0;for(let C=0;C<fr;++C){let R=C/x,M=Math.exp(-R*R/2);d.push(M),C===0?y+=M:C<m&&(y+=2*M)}for(let C=0;C<d.length;C++)d[C]=d[C]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let _=this._sizeLods[s],w=3*_*(s>b-Jr?s-b+Jr:0),S=4*(this._cubeSize-_);tl(t,w,S,3*_,2*_),l.setRenderTarget(t),l.render(u,sh)}};uo=class extends tn{constructor(e,t,n,s,r,o,a,l,c,h=$r){if(h!==$r&&h!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$r&&(n=Yi),n===void 0&&h===ro&&(n=so),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$p=new tn,Jd=new uo(1,1),Qp=new Ml,em=new ru,tm=new Al,$d=[],Qd=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lv(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Qv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};ey=37297,ty=0;rp=new We;nl=new L;hy=/^[ \t]*#include +<([\w\d./]+)>/gm;uy=new Map;dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;My=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};Ry=0;pu=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mu=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;Ny={[Mh]:bh,[Sh]:Ah,[Th]:Eh,[to]:wh,[bh]:Mh,[Ah]:Sh,[Eh]:Th,[wh]:to};gu=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},pt=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}},ky={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ky)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:Vy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends Ls{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new xu,m=t.getContextAttributes(),d=null,y=null,b=[],_=[],w=new pe,S=null,C=new zt;C.viewport=new Qe;let R=new zt;R.viewport=new Qe;let M=[C,R],v=new gu,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let j=b[O];return j===void 0&&(j=new na,b[O]=j),j.getTargetRaySpace()},this.getControllerGrip=function(O){let j=b[O];return j===void 0&&(j=new na,b[O]=j),j.getGripSpace()},this.getHand=function(O){let j=b[O];return j===void 0&&(j=new na,b[O]=j),j.getHandSpace()};function U(O){let j=_.indexOf(O.inputSource);if(j===-1)return;let Q=b[j];Q!==void 0&&(Q.update(O.inputSource,O.frame,c||o),Q.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",F);for(let O=0;O<b.length;O++){let j=_[O];j!==null&&(_[O]=null,b[O].disconnect(j))}A=null,I=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,y=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new An(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,Q=null,D=null;m.depth&&(D=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?ro:$r,Q=m.stencil?so:Yi);let z={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(z),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new An(f.textureWidth,f.textureHeight,{format:Yn,type:qi,depthTexture:new uo(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(O){for(let j=0;j<O.removed.length;j++){let Q=O.removed[j],D=_.indexOf(Q);D>=0&&(_[D]=null,b[D].disconnect(Q))}for(let j=0;j<O.added.length;j++){let Q=O.added[j],D=_.indexOf(Q);if(D===-1){for(let W=0;W<b.length;W++)if(W>=_.length){_.push(Q),D=W;break}else if(_[W]===null){_[W]=Q,D=W;break}if(D===-1)break}let z=b[D];z&&z.connect(Q)}}let G=new L,k=new L;function B(O,j,Q){G.setFromMatrixPosition(j.matrixWorld),k.setFromMatrixPosition(Q.matrixWorld);let D=G.distanceTo(k),z=j.projectionMatrix.elements,W=Q.projectionMatrix.elements,X=z[14]/(z[10]-1),se=z[14]/(z[10]+1),oe=(z[9]+1)/z[5],ye=(z[9]-1)/z[5],V=(z[8]-1)/z[0],It=(W[8]+1)/W[0],De=X*V,ze=X*It,Ae=D/(-V+It),nt=Ae*-V;if(j.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(nt),O.translateZ(Ae),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),z[10]===-1)O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ue=X+Ae,P=se+Ae,T=De-nt,J=ze+(D-nt),ce=oe*se/P*Ue,ue=ye*se/P*Ue;O.projectionMatrix.makePerspective(T,J,ce,ue,Ue,P),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function N(O,j){j===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(j.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let j=O.near,Q=O.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),v.near=R.near=C.near=j,v.far=R.far=C.far=Q,(A!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,I=v.far),C.layers.mask=O.layers.mask|2,R.layers.mask=O.layers.mask|4,v.layers.mask=C.layers.mask|R.layers.mask;let D=O.parent,z=v.cameras;N(v,D);for(let W=0;W<z.length;W++)N(z[W],D);z.length===2?B(v,C,R):v.projectionMatrix.copy(C.projectionMatrix),ne(O,v,D)};function ne(O,j,Q){Q===null?O.matrix.copy(j.matrixWorld):(O.matrix.copy(Q.matrixWorld),O.matrix.invert(),O.matrix.multiply(j.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=lo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ie=null;function Y(O,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let Q=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let D=!1;Q.length!==v.cameras.length&&(v.cameras.length=0,D=!0);for(let W=0;W<Q.length;W++){let X=Q[W],se=null;if(p!==null)se=p.getViewport(X);else{let ye=u.getViewSubImage(f,X);se=ye.viewport,W===0&&(e.setRenderTargetTextures(y,ye.colorTexture,f.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(y))}let oe=M[W];oe===void 0&&(oe=new zt,oe.layers.enable(W),oe.viewport=new Qe,M[W]=oe),oe.matrix.fromArray(X.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(X.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(se.x,se.y,se.width,se.height),W===0&&(v.matrix.copy(oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),D===!0&&v.cameras.push(oe)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")){let W=u.getDepthInformation(Q[0]);W&&W.isValid&&W.texture&&x.init(e,W,s.renderState)}}for(let Q=0;Q<b.length;Q++){let D=_[Q],z=b[Q];D!==null&&z!==void 0&&z.update(D,j,c||o)}ie&&ie(O,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let $=new Jp;$.setAnimationLoop(Y),this.setAnimationLoop=function(O){ie=O},this.dispose=function(){}}},cr=new Zn,Gy=new Ne;Rl=class{constructor(e={}){let{canvas:t=Kg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Ps,this.toneMappingExposure=1;let _=this,w=!1,S=0,C=0,R=null,M=-1,v=null,A=new Qe,I=new Qe,U=null,H=new be(0),F=0,G=t.width,k=t.height,B=1,N=null,ne=null,ie=new Qe(0,0,G,k),Y=new Qe(0,0,G,k),$=!1,O=new Zi,j=!1,Q=!1,D=new Ne,z=new Ne,W=new L,X=new Qe,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ye(){return R===null?B:1}let V=n;function It(E,Z){return t.getContext(E,Z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),V===null){let Z="webgl2";if(V=It(Z,E),V===null)throw It(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let De,ze,Ae,nt,Ue,P,T,J,ce,ue,ae,Ie,xe,Se,tt,fe,Te,Oe,Be,we,$e,qe,Mt,q;function ge(){De=new av(V),De.init(),qe=new zy(V,De),ze=new tv(V,De,e,qe),Ae=new Fy(V,De),ze.reverseDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),nt=new hv(V),Ue=new Sy,P=new By(V,De,Ae,Ue,ze,qe,nt),T=new iv(_),J=new ov(_),ce=new xx(V),Mt=new Q_(V,ce),ue=new lv(V,ce,nt,Mt),ae=new fv(V,ue,ce,nt),Be=new uv(V,ze,P),fe=new nv(Ue),Ie=new by(_,T,J,De,ze,Mt,fe),xe=new Wy(_,Ue),Se=new wy,tt=new Py(De),Oe=new $_(_,T,J,Ae,ae,p,l),Te=new Uy(_,ae,ze),q=new Xy(V,nt,ze,Ae),we=new ev(V,De,nt),$e=new cv(V,De,nt),nt.programs=Ie.programs,_.capabilities=ze,_.extensions=De,_.properties=Ue,_.renderLists=Se,_.shadowMap=Te,_.state=Ae,_.info=nt}ge();let re=new _u(_,V);this.xr=re,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let E=De.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=De.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(G,k,!1))},this.getSize=function(E){return E.set(G,k)},this.setSize=function(E,Z,ee=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,k=Z,t.width=Math.floor(E*B),t.height=Math.floor(Z*B),ee===!0&&(t.style.width=E+"px",t.style.height=Z+"px"),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(G*B,k*B).floor()},this.setDrawingBufferSize=function(E,Z,ee){G=E,k=Z,B=ee,t.width=Math.floor(E*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,E,Z)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,Z,ee,te){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,Z,ee,te),Ae.viewport(A.copy(ie).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Y)},this.setScissor=function(E,Z,ee,te){E.isVector4?Y.set(E.x,E.y,E.z,E.w):Y.set(E,Z,ee,te),Ae.scissor(I.copy(Y).multiplyScalar(B).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(E){Ae.setScissorTest($=E)},this.setOpaqueSort=function(E){N=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(E=!0,Z=!0,ee=!0){let te=0;if(E){let K=!1;if(R!==null){let de=R.texture.format;K=de===Xu||de===Wu||de===Gu}if(K){let de=R.texture.type,ve=de===qi||de===Yi||de===oa||de===so||de===ku||de===Vu,Ee=Oe.getClearColor(),Re=Oe.getClearAlpha(),ke=Ee.r,Ge=Ee.g,Ce=Ee.b;ve?(g[0]=ke,g[1]=Ge,g[2]=Ce,g[3]=Re,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=ke,x[1]=Ge,x[2]=Ce,x[3]=Re,V.clearBufferiv(V.COLOR,0,x))}else te|=V.COLOR_BUFFER_BIT}Z&&(te|=V.DEPTH_BUFFER_BIT),ee&&(te|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Se.dispose(),tt.dispose(),Ue.dispose(),T.dispose(),J.dispose(),ae.dispose(),Mt.dispose(),q.dispose(),Ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",ad),re.removeEventListener("sessionend",ld),ir.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=nt.autoReset,Z=Te.enabled,ee=Te.autoUpdate,te=Te.needsUpdate,K=Te.type;ge(),nt.autoReset=E,Te.enabled=Z,Te.autoUpdate=ee,Te.needsUpdate=te,Te.type=K}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function He(E){let Z=E.target;Z.removeEventListener("dispose",He),Ft(Z)}function Ft(E){hn(E),Ue.remove(E)}function hn(E){let Z=Ue.get(E).programs;Z!==void 0&&(Z.forEach(function(ee){Ie.releaseProgram(ee)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ee,te,K,de){Z===null&&(Z=se);let ve=K.isMesh&&K.matrixWorld.determinant()<0,Ee=V0(E,Z,ee,te,K);Ae.setMaterial(te,ve);let Re=ee.index,ke=1;if(te.wireframe===!0){if(Re=ue.getWireframeAttribute(ee),Re===void 0)return;ke=2}let Ge=ee.drawRange,Ce=ee.attributes.position,it=Ge.start*ke,bt=(Ge.start+Ge.count)*ke;de!==null&&(it=Math.max(it,de.start*ke),bt=Math.min(bt,(de.start+de.count)*ke)),Re!==null?(it=Math.max(it,0),bt=Math.min(bt,Re.count)):Ce!=null&&(it=Math.max(it,0),bt=Math.min(bt,Ce.count));let wt=bt-it;if(wt<0||wt===1/0)return;Mt.setup(K,te,Ee,ee,Re);let wn,ot=we;if(Re!==null&&(wn=ce.get(Re),ot=$e,ot.setIndex(wn)),K.isMesh)te.wireframe===!0?(Ae.setLineWidth(te.wireframeLinewidth*ye()),ot.setMode(V.LINES)):ot.setMode(V.TRIANGLES);else if(K.isLine){let Pe=te.linewidth;Pe===void 0&&(Pe=1),Ae.setLineWidth(Pe*ye()),K.isLineSegments?ot.setMode(V.LINES):K.isLineLoop?ot.setMode(V.LINE_LOOP):ot.setMode(V.LINE_STRIP)}else K.isPoints?ot.setMode(V.POINTS):K.isSprite&&ot.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)ot.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(De.get("WEBGL_multi_draw"))ot.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Pe=K._multiDrawStarts,Ni=K._multiDrawCounts,at=K._multiDrawCount,ri=Re?ce.get(Re).bytesPerElement:1,Ir=Ue.get(te).currentProgram.getUniforms();for(let Un=0;Un<at;Un++)Ir.setValue(V,"_gl_DrawID",Un),ot.render(Pe[Un]/ri,Ni[Un])}else if(K.isInstancedMesh)ot.renderInstances(it,wt,K.count);else if(ee.isInstancedBufferGeometry){let Pe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ni=Math.min(ee.instanceCount,Pe);ot.renderInstances(it,wt,Ni)}else ot.render(it,wt)};function ct(E,Z,ee){E.transparent===!0&&E.side===Et&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,Fa(E,Z,ee),E.side=bi,E.needsUpdate=!0,Fa(E,Z,ee),E.side=Et):Fa(E,Z,ee)}this.compile=function(E,Z,ee=null){ee===null&&(ee=E),d=tt.get(ee),d.init(Z),b.push(d),ee.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),E!==ee&&E.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(d.pushLight(K),K.castShadow&&d.pushShadow(K))}),d.setupLights();let te=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let de=K.material;if(de)if(Array.isArray(de))for(let ve=0;ve<de.length;ve++){let Ee=de[ve];ct(Ee,ee,K),te.add(Ee)}else ct(de,ee,K),te.add(de)}),b.pop(),d=null,te},this.compileAsync=function(E,Z,ee=null){let te=this.compile(E,Z,ee);return new Promise(K=>{function de(){if(te.forEach(function(ve){Ue.get(ve).currentProgram.isReady()&&te.delete(ve)}),te.size===0){K(E);return}setTimeout(de,10)}De.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let si=null;function Ui(E){si&&si(E)}function ad(){ir.stop()}function ld(){ir.start()}let ir=new Jp;ir.setAnimationLoop(Ui),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(E){si=E,re.setAnimationLoop(E),E===null?ir.stop():ir.start()},re.addEventListener("sessionstart",ad),re.addEventListener("sessionend",ld),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(Z),Z=re.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,Z,R),d=tt.get(E,b.length),d.init(Z),b.push(d),z.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O.setFromProjectionMatrix(z),Q=this.localClippingEnabled,j=fe.init(this.clippingPlanes,Q),m=Se.get(E,y.length),m.init(),y.push(m),re.enabled===!0&&re.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Fc(de,Z,-1/0,_.sortObjects)}Fc(E,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(N,ne),oe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,oe&&Oe.addToRenderList(m,E),this.info.render.frame++,j===!0&&fe.beginShadows();let ee=d.state.shadowsArray;Te.render(ee,E,Z),j===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,K=m.transmissive;if(d.setupLights(),Z.isArrayCamera){let de=Z.cameras;if(K.length>0)for(let ve=0,Ee=de.length;ve<Ee;ve++){let Re=de[ve];hd(te,K,E,Re)}oe&&Oe.render(E);for(let ve=0,Ee=de.length;ve<Ee;ve++){let Re=de[ve];cd(m,E,Re,Re.viewport)}}else K.length>0&&hd(te,K,E,Z),oe&&Oe.render(E),cd(m,E,Z);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,Z),Mt.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(d=b[b.length-1],j===!0&&fe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Fc(E,Z,ee,te){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||O.intersectsSprite(E)){te&&X.setFromMatrixPosition(E.matrixWorld).applyMatrix4(z);let ve=ae.update(E),Ee=E.material;Ee.visible&&m.push(E,ve,Ee,ee,X.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||O.intersectsObject(E))){let ve=ae.update(E),Ee=E.material;if(te&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),X.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),X.copy(ve.boundingSphere.center)),X.applyMatrix4(E.matrixWorld).applyMatrix4(z)),Array.isArray(Ee)){let Re=ve.groups;for(let ke=0,Ge=Re.length;ke<Ge;ke++){let Ce=Re[ke],it=Ee[Ce.materialIndex];it&&it.visible&&m.push(E,ve,it,ee,X.z,Ce)}}else Ee.visible&&m.push(E,ve,Ee,ee,X.z,null)}}let de=E.children;for(let ve=0,Ee=de.length;ve<Ee;ve++)Fc(de[ve],Z,ee,te)}function cd(E,Z,ee,te){let K=E.opaque,de=E.transmissive,ve=E.transparent;d.setupLightsView(ee),j===!0&&fe.setGlobalState(_.clippingPlanes,ee),te&&Ae.viewport(A.copy(te)),K.length>0&&Na(K,Z,ee),de.length>0&&Na(de,Z,ee),ve.length>0&&Na(ve,Z,ee),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function hd(E,Z,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[te.id]===void 0&&(d.state.transmissionRenderTarget[te.id]=new An(1,1,{generateMipmaps:!0,type:De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float")?da:qi,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let de=d.state.transmissionRenderTarget[te.id],ve=te.viewport||A;de.setSize(ve.z,ve.w);let Ee=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(H),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Oe.render(ee);let Re=_.toneMapping;_.toneMapping=Ps;let ke=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),d.setupLightsView(te),j===!0&&fe.setGlobalState(_.clippingPlanes,te),Na(E,ee,te),P.updateMultisampleRenderTarget(de),P.updateRenderTargetMipmap(de),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ce=0,it=Z.length;Ce<it;Ce++){let bt=Z[Ce],wt=bt.object,wn=bt.geometry,ot=bt.material,Pe=bt.group;if(ot.side===Et&&wt.layers.test(te.layers)){let Ni=ot.side;ot.side=dn,ot.needsUpdate=!0,ud(wt,ee,te,wn,ot,Pe),ot.side=Ni,ot.needsUpdate=!0,Ge=!0}}Ge===!0&&(P.updateMultisampleRenderTarget(de),P.updateRenderTargetMipmap(de))}_.setRenderTarget(Ee),_.setClearColor(H,F),ke!==void 0&&(te.viewport=ke),_.toneMapping=Re}function Na(E,Z,ee){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,de=E.length;K<de;K++){let ve=E[K],Ee=ve.object,Re=ve.geometry,ke=te===null?ve.material:te,Ge=ve.group;Ee.layers.test(ee.layers)&&ud(Ee,Z,ee,Re,ke,Ge)}}function ud(E,Z,ee,te,K,de){E.onBeforeRender(_,Z,ee,te,K,de),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(_,Z,ee,te,E,de),K.transparent===!0&&K.side===Et&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,_.renderBufferDirect(ee,Z,te,K,E,de),K.side=bi,K.needsUpdate=!0,_.renderBufferDirect(ee,Z,te,K,E,de),K.side=Et):_.renderBufferDirect(ee,Z,te,K,E,de),E.onAfterRender(_,Z,ee,te,K,de)}function Fa(E,Z,ee){Z.isScene!==!0&&(Z=se);let te=Ue.get(E),K=d.state.lights,de=d.state.shadowsArray,ve=K.state.version,Ee=Ie.getParameters(E,K.state,de,Z,ee),Re=Ie.getProgramCacheKey(Ee),ke=te.programs;te.environment=E.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(E.isMeshStandardMaterial?J:T).get(E.envMap||te.environment),te.envMapRotation=te.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",He),ke=new Map,te.programs=ke);let Ge=ke.get(Re);if(Ge!==void 0){if(te.currentProgram===Ge&&te.lightsStateVersion===ve)return dd(E,Ee),Ge}else Ee.uniforms=Ie.getUniforms(E),E.onBeforeCompile(Ee,_),Ge=Ie.acquireProgram(Ee,Re),ke.set(Re,Ge),te.uniforms=Ee.uniforms;let Ce=te.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=fe.uniform),dd(E,Ee),te.needsLights=G0(E),te.lightsStateVersion=ve,te.needsLights&&(Ce.ambientLightColor.value=K.state.ambient,Ce.lightProbe.value=K.state.probe,Ce.directionalLights.value=K.state.directional,Ce.directionalLightShadows.value=K.state.directionalShadow,Ce.spotLights.value=K.state.spot,Ce.spotLightShadows.value=K.state.spotShadow,Ce.rectAreaLights.value=K.state.rectArea,Ce.ltc_1.value=K.state.rectAreaLTC1,Ce.ltc_2.value=K.state.rectAreaLTC2,Ce.pointLights.value=K.state.point,Ce.pointLightShadows.value=K.state.pointShadow,Ce.hemisphereLights.value=K.state.hemi,Ce.directionalShadowMap.value=K.state.directionalShadowMap,Ce.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ce.spotShadowMap.value=K.state.spotShadowMap,Ce.spotLightMatrix.value=K.state.spotLightMatrix,Ce.spotLightMap.value=K.state.spotLightMap,Ce.pointShadowMap.value=K.state.pointShadowMap,Ce.pointShadowMatrix.value=K.state.pointShadowMatrix),te.currentProgram=Ge,te.uniformsList=null,Ge}function fd(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=eo.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function dd(E,Z){let ee=Ue.get(E);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.batchingColor=Z.batchingColor,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function V0(E,Z,ee,te,K){Z.isScene!==!0&&(Z=se),P.resetTextureUnits();let de=Z.fog,ve=te.isMeshStandardMaterial?Z.environment:null,Ee=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gn,Re=(te.isMeshStandardMaterial?J:T).get(te.envMap||ve),ke=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ge=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ce=!!ee.morphAttributes.position,it=!!ee.morphAttributes.normal,bt=!!ee.morphAttributes.color,wt=Ps;te.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(wt=_.toneMapping);let wn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ot=wn!==void 0?wn.length:0,Pe=Ue.get(te),Ni=d.state.lights;if(j===!0&&(Q===!0||E!==v)){let Wn=E===v&&te.id===M;fe.setState(te,E,Wn)}let at=!1;te.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Ni.state.version||Pe.outputColorSpace!==Ee||K.isBatchedMesh&&Pe.batching===!1||!K.isBatchedMesh&&Pe.batching===!0||K.isBatchedMesh&&Pe.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Pe.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Pe.instancing===!1||!K.isInstancedMesh&&Pe.instancing===!0||K.isSkinnedMesh&&Pe.skinning===!1||!K.isSkinnedMesh&&Pe.skinning===!0||K.isInstancedMesh&&Pe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Pe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Pe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Pe.instancingMorph===!1&&K.morphTexture!==null||Pe.envMap!==Re||te.fog===!0&&Pe.fog!==de||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==fe.numPlanes||Pe.numIntersection!==fe.numIntersection)||Pe.vertexAlphas!==ke||Pe.vertexTangents!==Ge||Pe.morphTargets!==Ce||Pe.morphNormals!==it||Pe.morphColors!==bt||Pe.toneMapping!==wt||Pe.morphTargetsCount!==ot)&&(at=!0):(at=!0,Pe.__version=te.version);let ri=Pe.currentProgram;at===!0&&(ri=Fa(te,Z,K));let Ir=!1,Un=!1,Bo=!1,At=ri.getUniforms(),yi=Pe.uniforms;if(Ae.useProgram(ri.program)&&(Ir=!0,Un=!0,Bo=!0),te.id!==M&&(M=te.id,Un=!0),Ir||v!==E){Ae.buffers.depth.getReversed()?(D.copy(E.projectionMatrix),Jg(D),$g(D),At.setValue(V,"projectionMatrix",D)):At.setValue(V,"projectionMatrix",E.projectionMatrix),At.setValue(V,"viewMatrix",E.matrixWorldInverse);let _s=At.map.cameraPosition;_s!==void 0&&_s.setValue(V,W.setFromMatrixPosition(E.matrixWorld)),ze.logarithmicDepthBuffer&&At.setValue(V,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&At.setValue(V,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Un=!0,Bo=!0)}if(K.isSkinnedMesh){At.setOptional(V,K,"bindMatrix"),At.setOptional(V,K,"bindMatrixInverse");let Wn=K.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),At.setValue(V,"boneTexture",Wn.boneTexture,P))}K.isBatchedMesh&&(At.setOptional(V,K,"batchingTexture"),At.setValue(V,"batchingTexture",K._matricesTexture,P),At.setOptional(V,K,"batchingIdTexture"),At.setValue(V,"batchingIdTexture",K._indirectTexture,P),At.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&At.setValue(V,"batchingColorTexture",K._colorsTexture,P));let zo=ee.morphAttributes;if((zo.position!==void 0||zo.normal!==void 0||zo.color!==void 0)&&Be.update(K,ee,ri),(Un||Pe.receiveShadow!==K.receiveShadow)&&(Pe.receiveShadow=K.receiveShadow,At.setValue(V,"receiveShadow",K.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(yi.envMap.value=Re,yi.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(yi.envMapIntensity.value=Z.environmentIntensity),Un&&(At.setValue(V,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&H0(yi,Bo),de&&te.fog===!0&&xe.refreshFogUniforms(yi,de),xe.refreshMaterialUniforms(yi,te,B,k,d.state.transmissionRenderTarget[E.id]),eo.upload(V,fd(Pe),yi,P)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(eo.upload(V,fd(Pe),yi,P),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&At.setValue(V,"center",K.center),At.setValue(V,"modelViewMatrix",K.modelViewMatrix),At.setValue(V,"normalMatrix",K.normalMatrix),At.setValue(V,"modelMatrix",K.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){let Wn=te.uniformsGroups;for(let _s=0,vs=Wn.length;_s<vs;_s++){let pd=Wn[_s];q.update(pd,ri),q.bind(pd,ri)}}return ri}function H0(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function G0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,Z,ee){Ue.get(E.texture).__webglTexture=Z,Ue.get(E.depthTexture).__webglTexture=ee;let te=Ue.get(E);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ee===void 0,te.__autoAllocateDepthBuffer||De.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Z){let ee=Ue.get(E);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,ee=0){R=E,S=Z,C=ee;let te=!0,K=null,de=!1,ve=!1;if(E){let Re=Ue.get(E);if(Re.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(V.FRAMEBUFFER,null),te=!1;else if(Re.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Re.__hasExternalTextures)P.rebindTextures(E,Ue.get(E.texture).__webglTexture,Ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ce=E.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&Ue.has(Ce)&&(E.width!==Ce.image.width||E.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);let Ge=Ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[Z])?K=Ge[Z][ee]:K=Ge[Z],de=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?K=Ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?K=Ge[ee]:K=Ge,A.copy(E.viewport),I.copy(E.scissor),U=E.scissorTest}else A.copy(ie).multiplyScalar(B).floor(),I.copy(Y).multiplyScalar(B).floor(),U=$;if(Ae.bindFramebuffer(V.FRAMEBUFFER,K)&&te&&Ae.drawBuffers(E,K),Ae.viewport(A),Ae.scissor(I),Ae.setScissorTest(U),de){let Re=Ue.get(E.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Re.__webglTexture,ee)}else if(ve){let Re=Ue.get(E.texture),ke=Z||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Re.__webglTexture,ee||0,ke)}M=-1},this.readRenderTargetPixels=function(E,Z,ee,te,K,de,ve){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee){Ae.bindFramebuffer(V.FRAMEBUFFER,Ee);try{let Re=E.texture,ke=Re.format,Ge=Re.type;if(!ze.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-te&&ee>=0&&ee<=E.height-K&&V.readPixels(Z,ee,te,K,qe.convert(ke),qe.convert(Ge),de)}finally{let Re=R!==null?Ue.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(V.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ee,te,K,de,ve){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee){let Re=E.texture,ke=Re.format,Ge=Re.type;if(!ze.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=E.width-te&&ee>=0&&ee<=E.height-K){Ae.bindFramebuffer(V.FRAMEBUFFER,Ee);let Ce=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ce),V.bufferData(V.PIXEL_PACK_BUFFER,de.byteLength,V.STREAM_READ),V.readPixels(Z,ee,te,K,qe.convert(ke),qe.convert(Ge),0);let it=R!==null?Ue.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(V.FRAMEBUFFER,it);let bt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await jg(V,bt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ce),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,de),V.deleteBuffer(Ce),V.deleteSync(bt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Z=null,ee=0){E.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1]);let te=Math.pow(2,-ee),K=Math.floor(E.image.width*te),de=Math.floor(E.image.height*te),ve=Z!==null?Z.x:0,Ee=Z!==null?Z.y:0;P.setTexture2D(E,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,ve,Ee,K,de),Ae.unbindTexture()},this.copyTextureToTexture=function(E,Z,ee=null,te=null,K=0){E.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,E=arguments[1],Z=arguments[2],K=arguments[3]||0,ee=null);let de,ve,Ee,Re,ke,Ge,Ce,it,bt,wt=E.isCompressedTexture?E.mipmaps[K]:E.image;ee!==null?(de=ee.max.x-ee.min.x,ve=ee.max.y-ee.min.y,Ee=ee.isBox3?ee.max.z-ee.min.z:1,Re=ee.min.x,ke=ee.min.y,Ge=ee.isBox3?ee.min.z:0):(de=wt.width,ve=wt.height,Ee=wt.depth||1,Re=0,ke=0,Ge=0),te!==null?(Ce=te.x,it=te.y,bt=te.z):(Ce=0,it=0,bt=0);let wn=qe.convert(Z.format),ot=qe.convert(Z.type),Pe;Z.isData3DTexture?(P.setTexture3D(Z,0),Pe=V.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),Pe=V.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),Pe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let Ni=V.getParameter(V.UNPACK_ROW_LENGTH),at=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ri=V.getParameter(V.UNPACK_SKIP_PIXELS),Ir=V.getParameter(V.UNPACK_SKIP_ROWS),Un=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,wt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Re),V.pixelStorei(V.UNPACK_SKIP_ROWS,ke),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ge);let Bo=E.isDataArrayTexture||E.isData3DTexture,At=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let yi=Ue.get(E),zo=Ue.get(Z),Wn=Ue.get(yi.__renderTarget),_s=Ue.get(zo.__renderTarget);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,_s.__webglFramebuffer);for(let vs=0;vs<Ee;vs++)Bo&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(E).__webglTexture,K,Ge+vs),E.isDepthTexture?(At&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(Z).__webglTexture,K,bt+vs),V.blitFramebuffer(Re,ke,de,ve,Ce,it,de,ve,V.DEPTH_BUFFER_BIT,V.NEAREST)):At?V.copyTexSubImage3D(Pe,K,Ce,it,bt+vs,Re,ke,de,ve):V.copyTexSubImage2D(Pe,K,Ce,it,bt+vs,Re,ke,de,ve);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else At?E.isDataTexture||E.isData3DTexture?V.texSubImage3D(Pe,K,Ce,it,bt,de,ve,Ee,wn,ot,wt.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Pe,K,Ce,it,bt,de,ve,Ee,wn,wt.data):V.texSubImage3D(Pe,K,Ce,it,bt,de,ve,Ee,wn,ot,wt):E.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,K,Ce,it,de,ve,wn,ot,wt.data):E.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,K,Ce,it,wt.width,wt.height,wn,wt.data):V.texSubImage2D(V.TEXTURE_2D,K,Ce,it,de,ve,wn,ot,wt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ni),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,at),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ri),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ir),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Un),K===0&&Z.generateMipmaps&&V.generateMipmap(Pe),Ae.unbindTexture()},this.copyTextureToTexture3D=function(E,Z,ee=null,te=null,K=0){return E.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,te=arguments[1]||null,E=arguments[2],Z=arguments[3],K=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Z,ee,te,K)},this.initRenderTarget=function(E){Ue.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){S=0,C=0,R=null,Ae.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}},Cl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},fo=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new L,dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Us=class extends mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wo=new L,qr=new L,Yr=new L,Zr=new pe,Xo=new pe,nm=new Ne,il=new L,qo=new L,sl=new L,mp=new pe,hh=new pe,gp=new pe,Ki=class extends et{constructor(e=new Us){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new po(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new dr(n,3,0,!1)),Xr.setAttribute("uv",new dr(n,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qr.setFromMatrixScale(this.matrixWorld),nm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qr.multiplyScalar(-Yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;rl(il.set(-.5,-.5,0),Yr,o,qr,s,r),rl(qo.set(.5,-.5,0),Yr,o,qr,s,r),rl(sl.set(.5,.5,0),Yr,o,qr,s,r),mp.set(0,0),hh.set(1,0),gp.set(1,1);let a=e.ray.intersectTriangle(il,qo,sl,!1,Wo);if(a===null&&(rl(qo.set(-.5,.5,0),Yr,o,qr,s,r),hh.set(0,1),a=e.ray.intersectTriangle(il,sl,qo,!1,Wo),a===null))return;let l=e.ray.origin.distanceTo(Wo);l<e.near||l>e.far||t.push({distance:l,point:Wo.clone(),uv:Es.getInterpolation(Wo,il,qo,sl,mp,hh,gp,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};xp=new L,_p=new Qe,vp=new Qe,qy=new L,yp=new Ne,ol=new L,uh=new vn,Mp=new Ne,fh=new co,Il=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_d,this.bindMatrix=new Ne,this.bindMatrixInverse=new Ne,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uh.copy(this.boundingSphere),uh.applyMatrix4(s),e.ray.intersectsSphere(uh)!==!1&&(Mp.copy(s).invert(),fh.copy(e.ray).applyMatrix4(Mp),!(this.boundingBox!==null&&fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;_p.fromBufferAttribute(s.attributes.skinIndex,e),vp.fromBufferAttribute(s.attributes.skinWeight,e),xp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=vp.getComponent(r);if(o!==0){let a=_p.getComponent(r);yp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(qy.copy(xp).applyMatrix4(yp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},la=class extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ns=class extends tn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bp=new Ne,Yy=new Ne,Pl=class i{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ne)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ne;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yy;bp.multiplyMatrices(a,t[r]),bp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ns(t,e,e,Yn,ui);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new la),this.bones.push(o),this.boneInverses.push(new Ne().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},pr=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new Ne,Sp=new Ne,al=[],Tp=new on,Zy=new Ne,Yo=new Ze,Zo=new vn,yn=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Zy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Tp.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Tp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),Zo.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(n),e.ray.intersectsSphere(Zo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Sp.multiplyMatrices(n,Kr),Yo.matrixWorld=Sp,Yo.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=r,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,Hu,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ca=class extends mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ll=new L,Dl=new L,wp=new Ne,Ko=new co,ll=new vn,dh=new L,Ap=new L,mo=class extends et{constructor(e=new st,t=new ca){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ll.fromBufferAttribute(t,s-1),Dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;wp.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(wp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),y=h.getX(x+1),b=cl(this,e,Ko,l,d,y);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=cl(this,e,Ko,l,x,m);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=cl(this,e,Ko,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=cl(this,e,Ko,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ep=new L,Rp=new L,Ul=class extends mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ep.fromBufferAttribute(t,s),Rp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ep.distanceTo(Rp);e.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nl=class extends mo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ji=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cp=new Ne,vu=new co,hl=new vn,ul=new L,Si=class extends et{constructor(e=new st,t=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,e.ray.intersectsSphere(hl)===!1)return;Cp.copy(s).invert(),vu.copy(e.ray).applyMatrix4(Cp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);ul.fromBufferAttribute(u,m),Ip(ul,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,x=p;g<x;g++)ul.fromBufferAttribute(u,g),Ip(ul,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Fl=class extends tn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,s=[],r=[],o=[],a=new L,l=new Ne;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Zt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Zt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ol=class extends di{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yu=class extends Ol{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};fl=new L,ph=new Ku,mh=new Ku,gh=new Ku,ha=class extends di{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fl.subVectors(s[0],s[1]).add(s[0]),c=fl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ph.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),mh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),gh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Mu=class extends di{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,s.x,r.x,o.x,a.x),sa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends di{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(sa(e,s.x,r.x,o.x,a.x),sa(e,s.y,r.y,o.y,a.y),sa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Su=class extends di{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tu=class extends di{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wu=class extends di{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,s.x,r.x,o.x),ia(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends di{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ia(e,s.x,r.x,o.x),ia(e,s.y,r.y,o.y),ia(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pp(a,l.x,c.x,h.x,u.x),Pp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},nM=Object.freeze({__proto__:null,ArcCurve:yu,CatmullRomCurve3:ha,CubicBezierCurve:Mu,CubicBezierCurve3:bu,EllipseCurve:Ol,LineCurve:Su,LineCurve3:Tu,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Bl,SplineCurve:Au}),Fs=class i extends st{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Zt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new pe,p=new L,g=new L,x=new L,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let b=n+y*h*s,_=Math.sin(b),w=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*w,o.push(u.x,u.y,u.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let C=l[3*S+0]*_,R=l[3*S+1],M=l[3*S+0]*w;c.push(C,R,M)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,w=_,S=_+e.length,C=_+e.length+1,R=_+1;r.push(w,S,R),r.push(C,R,S)}this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},go=class i extends st{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Kn=class i extends st{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function y(){let _=new L,w=new L,S=0,C=(t-e)/n;for(let R=0;R<=r;R++){let M=[],v=R/r,A=v*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,H=U*l+a,F=Math.sin(H),G=Math.cos(H);w.x=A*F,w.y=-v*n+m,w.z=A*G,u.push(w.x,w.y,w.z),_.set(F,C,G).normalize(),f.push(_.x,_.y,_.z),p.push(U,1-v),M.push(g++)}x.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let v=x[M][R],A=x[M+1][R],I=x[M+1][R+1],U=x[M][R+1];(e>0||M!==0)&&(h.push(v,A,U),S+=3),(t>0||M!==r-1)&&(h.push(A,I,U),S+=3)}c.addGroup(d,S,0),d+=S}function b(_){let w=g,S=new pe,C=new L,R=0,M=_===!0?e:t,v=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let H=I/s*l+a,F=Math.cos(H),G=Math.sin(H);C.x=M*G,C.y=m*v,C.z=M*F,u.push(C.x,C.y,C.z),f.push(0,v,0),S.x=F*.5+.5,S.y=G*.5*v+.5,p.push(S.x,S.y),g++}for(let I=0;I<s;I++){let U=w+I,H=A+I;_===!0?h.push(H,H+1,U):h.push(H+1,H,U),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zl=class i extends st{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(r.slice(),3)),this.setAttribute("uv",new Fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new L,_=new L,w=new L;for(let S=0;S<t.length;S+=3)p(t[S+0],b),p(t[S+1],_),p(t[S+2],w),l(b,_,w,y)}function l(y,b,_,w){let S=w+1,C=[];for(let R=0;R<=S;R++){C[R]=[];let M=y.clone().lerp(_,R/S),v=b.clone().lerp(_,R/S),A=S-R;for(let I=0;I<=A;I++)I===0&&R===S?C[R][I]=M:C[R][I]=M.clone().lerp(v,I/A)}for(let R=0;R<S;R++)for(let M=0;M<2*(S-R)-1;M++){let v=Math.floor(M/2);M%2===0?(f(C[R][v+1]),f(C[R+1][v]),f(C[R][v])):(f(C[R][v+1]),f(C[R+1][v+1]),f(C[R+1][v]))}}function c(y){let b=new L;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,w=d(y)/Math.PI+.5;o.push(_,1-w)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],w=o[y+4],S=Math.max(b,_,w),C=Math.min(b,_,w);S>.9&&C<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function g(){let y=new L,b=new L,_=new L,w=new L,S=new pe,C=new pe,R=new pe;for(let M=0,v=0;M<r.length;M+=9,v+=6){y.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),S.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),w.copy(y).add(b).add(_).divideScalar(3);let A=m(w);x(S,v+0,y,A),x(C,v+2,b,A),x(R,v+4,_,A)}}function x(y,b,_,w){w<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},kl=class i extends zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vl=class i extends zl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mn=class i extends st{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],b=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(S+_,1-b),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let b=h[d][y+1],_=h[d][y],w=h[d+1][y],S=h[d+1][y+1];(d!==0||o>0)&&p.push(b,_,S),(d!==n-1||l<Math.PI)&&p.push(_,w,S)}this.setIndex(p),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Os=class i extends st{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Hl=class i extends st{constructor(e=new Bl(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new pe,h=new L,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(p,2));function x(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),d()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],w=o.binormals[b];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,R=Math.sin(C),M=-Math.cos(C);l.x=M*_.x+R*w.x,l.y=M*_.y+R*w.y,l.z=M*_.z+R*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let w=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),C=(s+1)*b+_,R=(s+1)*(b-1)+_;g.push(w,S,R),g.push(S,C,R)}}function y(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)c.x=b/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nM[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},xo=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends xo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ji=class extends mn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends mn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};Bs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends Bs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vd,endingEnd:vd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yd:r=e,a=2*t-n;break;case Md:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yd:o=e,l=2*n-t;break;case Md:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+y*o[c+w]+b*o[l+w]+_*o[u+w];return r}},Ru=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Cu=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=dl(t,this.TimeBufferType),this.values=dl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dl(e.times,Array),values:dl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&iM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=ao;zs=class extends jn{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=oo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;Gl=class extends jn{};Gl.prototype.ValueTypeName="color";$i=class extends jn{};$i.prototype.ValueTypeName="number";Iu=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qi=class extends jn{InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}};Qi.prototype.ValueTypeName="quaternion";Qi.prototype.InterpolantFactoryMethodSmooth=void 0;ks=class extends jn{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=oo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;es=class extends jn{};es.prototype.ValueTypeName="vector";Wl=class{constructor(e="",t=-1,n=[],s=bg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=fi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(oM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=sM(l);l=Lp(l,1,h),c=Lp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new $i(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,g,x){if(p.length!==0){let m=[],d=[];im(p,m,d,g),m.length!==0&&x.push(new u(f,m,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],d=[];for(let y=0;y!==f[g].morphTargets.length;++y){let b=f[g];m.push(b.time),d.push(b.morphTarget===x?1:0)}s.push(new $i(".morphTargetInfluence["+x+"]",m,d))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(es,p+".position",f,"pos",s),n(Qi,p+".quaternion",f,"rot",s),n(es,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Rs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Pu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},aM=new Pu,ts=class{constructor(e){this.manager=e!==void 0?e:aM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";Vi={},Lu=class extends Error{constructor(e,t){super(e),this.response=t}},ua=class extends ts{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Rs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){y();function y(){u.read().then(({done:b,value:_})=>{if(b)d.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let S=0,C=h.length;S<C;S++){let R=h[S];R.onProgress&&R.onProgress(w)}d.enqueue(_),y()}},b=>{d.error(b)})}}});return new Response(m)}else throw new Lu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Rs.add(e,c);let h=Vi[e];delete Vi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Du=class extends ts{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Rs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=aa("img");function l(){h(),Rs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Xl=class extends ts{constructor(e){super(e)}load(e,t,n,s){let r=new tn,o=new Du(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_o=class extends et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ql=class extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xh=new Ne,Dp=new L,Up=new L,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dp),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uu=class extends fa{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=lo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Yl=class extends _o{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Uu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Np=new Ne,jo=new L,_h=new L,Nu=class extends fa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(jo),_h.copy(n.position),_h.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_h),n.updateMatrixWorld(),s.makeTranslation(-jo.x,-jo.y,-jo.z),Np.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np)}},ns=class extends _o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fu=class extends fa{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new Fu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Zl=class extends ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Rs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Rs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Rs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Rs.add(e,l),r.manager.itemStart(e)}},ju="\\[\\]\\.:\\/",lM=new RegExp("["+ju+"]","g"),Ju="[^"+ju+"]",cM="[^"+ju.replace("\\.","")+"]",hM=/((?:WC+[\/:])*)/.source.replace("WC",Ju),uM=/(WCOD+)?/.source.replace("WCOD",cM),fM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),dM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),pM=new RegExp("^"+hM+uM+fM+dM+"$"),mM=["material","materials","bones","map"],Ou=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lM,"")}static parseTrackName(e){let t=pM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ou;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];_b=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function ic(i,e=!1){let t=[],n=[],s=[],r=[[.33,.007],[.294,.045],[.22,.079],[.08,.092],[-.056,.076],[-.19,.039],[-.258,.018]];for(let f=0;f<r.length;f++){let[p,g]=r[f];for(let x=0;x<=16;x++){let m=Math.PI*x/8,d=t.length/3;t.push(p,Math.cos(m)*g,.78*Math.sin(m)*g),s.push(f/7,x/16),x&&f&&n.push(d-18,d-1,d,d-18,d,d-17)}}function o(f){let p=t.length/3;for(let g of f)t.push(...g),s.push(.95,.5);for(let g=2;g<f.length;g++)n.push(p,p+g-1,p+g)}for(let f of[-1,1])o([[-.231,0,0],[-.37,.096*f,.01],[-.35,.053*f,.002],[-.31,0,-.01]]),o([[.18,-.01,f*.05],[.093,-.043,.145*f],[.028,-.03,f*.152],[.055,-.018,f*.063]]);o([[.1,.086,0],[-.07,.123,0],[-.18,.045,0]]);let a=new st;a.setIndex(n),a.setAttribute("position",new Fe(t,3)),a.setAttribute("uv",new Fe(s,2));let l={value:0},c=new gt({defines:e?{TANK:1}:{},side:Et,uniforms:{time:l},vertexShader:`uniform float time;
   varying vec3 fish;
   varying vec2 st;
   flat out float seed;
   void main(){
    seed=float(gl_InstanceID);
    vec3 p=position;
    p.z+=sin(time*(5.+sin(seed))+seed*9.+p.x*9.)*pow(max(.0,.29-p.x),2.)*.31;
    vec4 w=modelMatrix*instanceMatrix*vec4(p,1.);
    #ifdef TANK
    w.xz+=.003*sin(w.zx*32.+time*3.);
    #else
    w.xz+=.009*sin(w.zx*13.+time*2.);
    #endif
    gl_Position=projectionMatrix*viewMatrix*w;
    fish=position;st=uv;
   }`,fragmentShader:`
   varying vec3 fish;
   varying vec2 st;
   flat in float seed;
   void main(){
    float spots=sin(31.*fish.x+seed*4.+2.*sin(fish.z*32.))+cos(fish.z*62.-fish.x*6.);
    vec3 pigment=mix(vec3(.55,.51,.385),vec3(.91,.083,.019),smoothstep(.08,.29,spots));
    if(mod(seed,3.)<.2)pigment*=vec3(.98,.48,.13);
    #ifdef TANK
    if(mod(seed,4.)<.2)pigment=vec3(.018,.012,.025);
    else if(mod(seed,2.)<.2)pigment=vec3(.94,.047,.008);
    if(st.x>.8)pigment+=vec3(.12,.04,.01);
    #endif
    if(distance(vec3(fish.xy,abs(fish.z)),vec3(.256,.027,.041))<.013)pigment=vec3(.009);
    float scales=sin(189.*st.x+sin(st.y*62.))*sin(st.y*64.);
    gl_FragColor=vec4((.68+.09*scales+fish.y*2.)*pigment+vec3(.003,.035,.052),1.);
    #include <colorspace_fragment>
   }`}),h=new yn(a,c,12),u=new et;return h.frustumCulled=!1,i.add(h),f=>{l.value=f;for(let p=0;p<12;p++){if(e){let d=f*(.27+.034*(p%4))+p*2.4,y=2*d+p*.83;u.position.set(-3.22+.292*nc(y),1.092+.013*nc(f+p),12+1.239*nc(d)),u.rotation.set(.04*nc(p+f),Math.atan2(-1.239*Math.cos(d),.584*Math.cos(y)),0),u.scale.set(.25,.341,.37).multiplyScalar(.79+p%5*.065),u.updateMatrix(),h.setMatrixAt(p,u.matrix);continue}let g=f*(.093+.008*(p%4))+p*2.4,x=-23-12*Math.floor(p/4)+4.35*Math.sin(g),m=29.77+.91*Math.cos(g)+.24*Math.sin(p*45);u.position.set(x,3.76+.072*Math.sin(g*3+p),m),u.rotation.set(.07*Math.sin(f+p),Math.atan2(.91*Math.sin(g),4.35*Math.cos(g)),0),u.scale.setScalar(.61+p%4*.122),u.updateMatrix(),h.setMatrixAt(p,u.matrix)}h.instanceMatrix.needsUpdate=!0}}var nc,$u=Ot(()=>{nn();({sin:nc}=Math)});function Jn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ma.copy(e),ma[n]=0,ma.normalize();let c=.5*o/(o+a),h=1-ma.angleTo(i)/l;return Math.sign(ma[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ma,sc,sm=Ot(()=>{nn();ma=new L;sc=class extends an{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,c=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new L,x=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Jn(g,l,"z","y",r,n),f[d+1]=1-Jn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[d+0]=1-Jn(g,l,"z","y",r,n),f[d+1]=1-Jn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[d+0]=1-Jn(g,l,"x","z",r,e),f[d+1]=Jn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-Jn(g,l,"x","z",r,e),f[d+1]=1-Jn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-Jn(g,l,"x","y",r,e),f[d+1]=1-Jn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[d+0]=Jn(g,l,"x","y",r,e),f[d+1]=1-Jn(g,l,"y","x",r,t);break}}}});function om(i){let e=new Ze(new Mn(208,60,40),new gt({side:dn,depthWrite:!1,uniforms:{field:{value:bn},clock:$n,dusk:is},vertexShader:`varying vec3 dir;
   void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;
  uniform sampler2D field;
  uniform float clock,dusk;
  float clouds(vec2 p){
   vec4 a=texture2D(field,p*.0039);
   mat2 r=mat2(1.69,1.22,-1.22,1.69);
   p=r*p;float f=.49*a.r+.26*texture2D(field,p*.0039).g;
   p=r*p;f+=.14*texture2D(field,p*.0039).b;
   p=r*p;f+=.073*texture2D(field,p*.0039).a;
   return f+.037*texture2D(field,r*p*.0039).r;
  }
  void main(){
   vec3 d=normalize(dir);
   float y=max(.0,d.y);
   vec3 sun=normalize(vec3(-1.,.148,-.33));
   float h=length(d-sun);
   vec3 col=mix(vec3(1.,.366,.152),vec3(.47,.115,.178),smoothstep(.035,.21,y));
   col=mix(col,vec3(.062,.077,.218),smoothstep(.14,.42,y));
   col=mix(col,vec3(.009,.019,.076),smoothstep(.35,.88,y));
   col+=vec3(.74,.31,.07)*exp(-3.9*h);
   vec3 dark=mix(vec3(.074,.064,.158),vec3(.002,.006,.032),smoothstep(.01,.47,y));
   col=mix(col,dark,dusk);
   vec2 uv=d.xz/(y+.045)*vec2(1.55,2.8)+vec2(clock*.026,0.);
   float n=clouds(uv);
   float veil=smoothstep(.47,.67,n)*smoothstep(.015,.12,y);
   float silver=smoothstep(.47,.59,n)*(1.-smoothstep(.52,.67,n));
   vec3 cloud=mix(vec3(.21,.074,.136),vec3(.035,.041,.109),smoothstep(.1,.42,y));
   cloud=mix(cloud,vec3(.016,.022,.065),dusk);
   col=mix(col,cloud,.81*veil);
   col+=silver*vec3(.52,.15,.05)*exp(-4.*y)*(1.-dusk);
   col+=vec3(1.,.64,.26)*(1.-dusk)*(1.-veil)*(.34*exp(-15.*h)+1.-smoothstep(.026,.028,h));
   vec2 stars=d.xz/(y+1.)*210.;
   vec4 rnd=texture2D(field,(floor(stars)+.5)/256.);
   float glint=smoothstep(.979,1.,rnd.r)*exp(-110.*dot(fract(stars)-.5,fract(stars)-.5));
   col+=glint*vec3(.76,.81,1.)*(.83+.17*sin(clock*1.7+rnd.b*61.))*smoothstep(.12,.48,y)*(.24+dusk)*(1.-veil);
   vec3 m=d-normalize(vec3(-.23,.24+.065*dusk,-1.));
   float r=length(m);
   col+=vec3(1.,.78,.5)*(.6+.5*dusk)*(1.-veil*.68)*(.42*exp(-23.*r)+
     (1.-smoothstep(.031,.032,r))*(1.02+.34*clouds(m.xy*240.)));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`}));e.renderOrder=-20,i.add(e);for(let t=0;t<3;t++){let s=new Gt(1,1,1536,5),r=s.attributes.position;for(let a=0;a<=1536;a++){let l=a/1536*Math.PI*2,c=16+t*4+5*Math.sin(l*6+t)+2*Math.sin(15*l+5*t)+1.1*Math.sin(42*l)+.5*Math.cos(131*l)+Hs()*.85;for(let h=0;h<=5;h++){let u=119+16*t-6*h+3*Math.sin(29*l);r.setX(h*1537+a,Math.sin(l)*u),r.setY(h*1537+a,c-(c+8)*h/5),r.setZ(h*1537+a,Math.cos(l)*u)}}let o=new Ze(s,new gt({side:Et,uniforms:{dusk:is,id:{value:t}},vertexShader:"varying float altitude;void main(){altitude=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float altitude; uniform float id,dusk;
    void main(){
     float haze=.12+id*.29+.23*(1.-smoothstep(1.,24.,altitude));
     vec3 rgb=mix(vec3(.051,.042,.109),vec3(.67,.19,.217),haze);
     gl_FragColor=vec4(mix(rgb,vec3(.012,.018,.061)+.04*haze,dusk),1.);
     #include <colorspace_fragment>
    }`}));o.layers.enable(1),o.layers.enable(2),i.add(o)}return e}function am(){let i=[],e=[];function t(r,o,a,l){i.push(r,o,a),e.push(l*.82,l,l*.87)}for(let r=0;r<58;r++){let o=r*2.39996,a=Math.sqrt(Hs()),l=a*Math.sin(o),c=a*Math.cos(o),h=(Hs()-.43)*1.25*Math.sqrt(1-a*a),u=.045+.067*Hs(),f=.14+Hs()*.24,p=Math.sin(o)*f,g=Math.cos(o)*f,x=Math.cos(o)*u,m=-Math.sin(o)*u,d=(Hs()-.48)*.35,y=.59+.42*Hs()+.43*h;for(let b of[-1,1])t(l,h,c,y*.52),t(l+.48*p+b*x,h+d*.6+.048,c+.48*g+b*m,y),t(l+p,h+d,c+g,y*1.3)}let n=new st;n.setAttribute("position",new Fe(i,3)),n.setAttribute("color",new Fe(e,3)),n.computeVertexNormals();let s=new kt({side:Et,vertexColors:!0,emissive:397326});return s.onBeforeCompile=r=>{r.uniforms.wind=$n,r.vertexShader=`uniform float wind;
`+r.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float gust=sin(anchor.x*.7+anchor.z*.33+wind*1.57);
   transformed.x+=.052*gust+.023*sin(wind*3.8+anchor.y+position.x*4.);
   transformed.y+=.033*sin(anchor.z+wind*2.3+position.z*4.);
  `)},[n,s]}var rm,Hs,$n,is,Qu,bn,Mo=Ot(()=>{nn();rm=113,Hs=()=>(rm=rm*16807%2147483647)/2147483647,$n={value:0},is={value:0},Qu=new Uint8Array(256*256*4);for(let i=0;i<Qu.length;i++)Qu[i]=Hs()*256;bn=new Ns(Qu,256,256);bn.wrapS=bn.wrapT=en;bn.magFilter=bn.minFilter=Qt;bn.needsUpdate=!0});function ef(i){let e=Gs(5518118,56);return e.customProgramCacheKey=()=>String(i),e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float line=exp(-135.*pow(abs(r.y-.74),2.))*(.32+.68*smoothstep(.2,.8,abs(r.x)));
   float pin=pow(max(0.,dot(r,normalize(vec3(-.21,.62,.78)))),90.);
   float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=vec3(1.,.82,.61)*(line*.69+pin+.23*fres)*${i.toFixed(2)};
   #include <opaque_fragment>
  `)},e}function bo(i,e=32){let t=new Fs(i.map(([n,s])=>new pe(n,s)),e);return t.computeVertexNormals(),t}function gM(i,e){return new Hl(new ha(i.map(t=>new L(...t))),i.length*3,e,6,!1)}function tf(i){let e=new Mn(1,32,22),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+i*(kn(s*12+r*7)*pi(o*19)+kn(r*18+s*21)*.48+pi(o*39+r*29)*.24);t.setXYZ(n,a*s,a*r,a*o)}return e.computeVertexNormals(),e}function hm(i,e,t,n){let s=44,r=()=>(s=s*16807%2147483647)/2147483647,o=Gs(1249036,13),a=ef(.85),l=ef(.36),c=ef(.65),h=Gs(3284492,27,{bumpMap:bn,bumpScale:.0016}),u=Gs(7891317,36,{bumpMap:bn,bumpScale:.003}),f=new an,p=new sc(1,1,1,2,.12),g=new Gt,x=new Mn(1,18,12),m=new Mn(1,9,6),d=new Kn(1,1,1,26),y=new Os(1,.035,6,36),b=tf(.008),_=tf(.038),w=tf(.064),S=t(512,256,k=>{k.fillStyle="#1c3048",k.fillRect(0,0,512,256),k.strokeStyle="#f5e5ad",k.lineWidth=4;for(let B of[12,24,232,244])k.beginPath(),k.moveTo(0,B),k.lineTo(512,B),k.stroke();k.beginPath(),k.arc(256,128,81,0,ut*2),k.stroke(),k.fillStyle="#fff0ba",k.font="bold 116px serif",k.textAlign="center",k.fillText("\u796D",256,168);for(let B of[58,121,391,454])for(let N=0;N<5;N++)k.save(),k.translate(B,128),k.rotate(N*ut*.4),k.beginPath(),k.ellipse(0,13,6,13,0,0,7),k.fill(),k.restore()}),C=Gs(1578017,9,{map:S}),R={};function M(k){if(R[k])return R[k];let B=t(144,544,N=>{N.fillStyle="#ffebb9",N.fillRect(0,0,144,544);for(let ne=0;ne<3200;ne++)N.fillStyle="#693e201a",N.fillRect(r()*144,r()*544,2,1);N.strokeStyle="#a2321c",N.lineWidth=3,N.strokeRect(7,7,130,530),N.textAlign="center",N.font="bold "+Math.min(95,410/k.length)+"px serif",N.fillStyle="#39211d",Array.from(k).forEach((ne,ie)=>N.fillText(ne,72,266+(ie-(k.length-1)/2)*Math.min(101,421/k.length))),N.fillStyle="#ad3227",N.fillRect(48,463,48,48),N.fillStyle="#fff0bc",N.font="bold 37px serif",N.fillText("\u5BB5",72,501)});return R[k]=new kt({map:B,emissiveMap:B,emissive:9464386})}let v=new Map;function A(k){if(!v.has(k)){let B=t(384,128,N=>{N.fillStyle="#fff2cc",N.fillRect(0,0,384,128),N.textAlign="center",N.fillStyle=N.strokeStyle=k==="\u30E9\u30E0\u30CD"?"#184686":"#972d27",N.lineWidth=5,N.strokeRect(6,6,372,116),N.font="bold 81px serif",N.fillText(k,192,94,314)});v.set(k,Gs(1381136,12,{map:B}))}return v.get(k)}let I=new Kn(.096,.096,.112,32,1,!0,-ut/2-1.26,2.52),U=[],H=new et,F=bo([[0,0],[.079,0],[.084,.022],[.126,.105],[.151,.159],[.151,.167],[.142,.169],[.134,.157],[.109,.11]]),G=bo([[0,0],[.078,0],[.09,.016],[.09,.292],[.087,.34],[.046,.404],[.04,.48],[0,.48]]);for(let{s:k,z:B,id:N}of e){let Y=function(D,z,W,X,se,oe,ye=1,V=1,It=1,De=0,ze=0,Ae=0){let nt=D.id+"_"+z.id;ie.has(nt)||ie.set(nt,{g:D,m:z,items:[]}),H.position.set(X,se,oe),H.rotation.set(De,ze,Ae,"YXZ"),H.scale.set(ye,V,It),H.updateMatrix(),ie.get(nt).items.push([H.matrix.clone(),new be(W)])},ne=new pt,ie=new Map;i.add(ne),ne.position.set(0,0,B),ne.rotation.y=k<0?ut:0,U.push({root:ne,z:B,s:k});let $=(D,z,W,X,se,oe,ye,V=o)=>Y(f,V,D,z,W,X,se,oe,ye),O=(D,z,W,X,se,oe=c)=>Y(y,oe,se,D,z,W,X,X,X,-ut/2),j=(D,z,W,X)=>Y(g,n,16777215,D,z,W,X,X,1,-ut/2),Q=(D,z,W,X,se,oe)=>Y(g,M(D),16777215,z,W,X,se,oe,1,0,-ut/2);for(let D=-9;D<=9;D++)$(4334363,5.21,1.8,D*.222,.045,1.36,.025);for(let D=-2;D<=2;D++)Y(g,C,N%2?16773857:16240300,5.1,2.222,D*.774,.757,.455,1,0,-ut/2,D*.013),$(12222524,5.075,2.47,D*.774,.038,.039,.78);for(let D of[-1,1]){for(let X=0;X<2;X++){let se=D*(.8+X*.302);$(9855291,5.064,1.654,se,.038,.74,.214),Q(D===-1?lm[N][1+X]:[N===0?"\u91D1\u9B5A":N===7?"\u6E05\u6DBC":N<8&&N!==2?"\u540D\u7269":"\u8155\u3060\u3081\u3057","\u5BB5\u796D\u308A"][X],5.041,1.655,se,.192,.714),Y(d,o,12622689,5.06,2.047,se,.005,.154,.005)}let z=2.763,W=D*2.09;for(let X=0;X<7;X++)Y(d,o,X%2?11107655:12817760,z,1.27+X*.012,W,.063,.011,.063);Y(x,c,13535554,2.713,1.11,W,.02,.02,.02);for(let X=0;X<6;X++){let se=1.149+X*.024;Y(F,a,X%2?3298944:16244138,4.976,se,1.52*D,.82,.42,.82),O(4.976,se+.069,1.52*D,.124,16309442)}$(10377518,4.99,1.115,D*1.52,.43,.069,.74)}if(Q(lm[N][0],2.68,1.609,-2.083,.183,.65),$(7157532,2.7,1.609,-2.083,.035,.69,.207),N===0){$(1394002,3.22,.991,0,.94,.06,2.98);let D=new gt({transparent:!0,depthWrite:!1,uniforms:{time:$n,noiseMap:{value:bn}},vertexShader:`varying vec2 v;
     void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;uniform float time;uniform sampler2D noiseMap;
     void main(){
      vec2 p=v*vec2(.94,2.96);
      vec2 w=texture2D(noiseMap,p*.079+vec2(.003*time,0.)).rg-.5;
      vec2 q=p+.076*w;
      float a=length(q-vec2(.4,1.2)),b=length(q-vec2(.71,2.3));
      float light=pow(max(.0,sin(a*70.-time*4.)*.42+.27*sin(45.*b-time*6.)+w.g),6.);
      float stripe=exp(-2300.*pow(abs(q.x-.57),2.))*smoothstep(.28,.71,v.y);
      gl_FragColor=vec4(vec3(.021,.28,.35)+vec3(.71,.53,.26)*(light+stripe),.24+.36*stripe);
      #include <colorspace_fragment>
     }`});Y(g,D,16777215,3.22,1.146,0,.94,2.96,1,-ut/2);for(let z=0;z<4;z++){let W=3.43+.095*z;O(W,1.029,1.683,.098,14435622),Y(d,o,15060635,W,1.026,1.683,.098,.004,.098),$(10368544,W,1.029,1.883,.014,.014,.217)}}if(N===2){let D=bo([[.23,0],[.26,.035],[.283,.108],[.297,.22],[.289,.35],[.264,.423],[.254,.435]]),z=t(256,256,se=>{se.fillStyle="#f3d296",se.fillRect(0,0,256,256);for(let oe=0;oe<7e3;oe++)se.fillStyle="#77391318",se.fillRect(r()*256,r()*256,2,2);se.translate(128,128),se.strokeStyle=se.fillStyle="#64332a",se.lineWidth=3;for(let oe of[118,112,77])se.beginPath(),se.arc(0,0,oe,0,2*ut),se.stroke();for(let oe=0;oe<3;oe++)se.rotate(2*ut/3),se.beginPath(),se.arc(0,-42,26,0,ut*2),se.fill(),se.beginPath(),se.moveTo(-24,-51),se.quadraticCurveTo(50,-104,68,0),se.quadraticCurveTo(46,-51,12,-24),se.fill()}),W=Gs(3614747,18,{map:z}),X=new go(.262,48);for(let se=-2;se<=2;se++){let oe=se*.746,ye=se===0?1.13:.95,V=3.31;j(V,.977,oe,.93),Y(D,l,9970199,V,.977,oe,ye,ye,ye);for(let De of[.034,.407]){Y(d,o,1643298,V,.977+De*ye,oe,.275*ye,.067*ye,.275*ye);for(let ze=0;ze<24;ze++){let Ae=ut*ze/12;Y(m,c,13668678,V+.275*ye*kn(Ae),.977+De*ye,oe+.275*ye*pi(Ae),.015,.015,.015)}}let It=.977+.445*ye;O(V,It,oe,.264*ye,15118707),Y(X,W,16777215,V,It,oe,ye,ye,ye,-ut/2);for(let De of[-1,1])Y(d,o,14588504,V,It+.035,oe+.047*De,.017,.53,.017,0,De*.44,ut/2)}}if(N===5){let D=bo([[0,0],[.279,0],[.343,.1],[.425,.24],[.451,.336],[.448,.371],[.435,.381],[.421,.36],[.387,.25],[.306,.145],[0,.122]],56);Y(D,c,9343637,3.27,.976,0),O(3.27,1.344,0,.445,14991512),Y(d,c,2434612,3.27,1.164,0,.103,.149,.103),O(3.27,1.235,0,.104,13677411);for(let z=0;z<10;z++)O(3.27,1.22+z*.01,0,.351+.005*z,16041935,o);for(let z of[-1,1])Y(p,o,11881044,3.28,1.083,z*1.31,.64,.22,1.42)}if(N===7)for(let D of[-1,1]){Y(p,c,1466480,3.24,1.112,D*.97,.984,.274,1.82),Y(p,a,2129029,3.24,1.251,D*.97,.945,.036,1.744);for(let z=0;z<44;z++){let W=r();Y(p,a,11983070,2.879+.109*r(),1.257+.018*W,D*(.173+z*.037),.062+W*.037,.044+.038*r(),.068,.22*W,z,r()-.5)}}if(N===15){let D=t(512,256,W=>{W.fillStyle="#eee7ce",W.fillRect(0,0,512,256);for(let X=0;X<12;X++)W.strokeStyle=X%2?"#87573c":"#401d32",W.lineWidth=2,W.beginPath(),W.moveTo(X*43,0),W.bezierCurveTo(X*43+47,91,X*43-47,160,X*43,256),W.stroke();for(let X of[119,126,133])W.fillStyle="#fed67c",W.fillRect(0,X,512,4)}),z=Gs(3487800,22,{map:D});for(let W=-4;W<=4;W++)for(let X=0;X<2;X++){let se=2.95+X*.48,oe=W*.41;Y(d,o,2693157,se,1.035,oe,.151,.116,.151),O(se,1.083,oe,.151,12817746),Y(b,z,[10823210,1533584,15181362,2516058,13984626][(W+X+5)%5],se,1.246,oe,.186,.186,.186,0,X+W),Y(d,c,10711345,se,1.445,oe,.046,.065,.046),Y(y,c,13147238,se,1.491,oe,.05,.05,.05,0,ut/2)}}if(N===12||N===14||N===16)for(let D=-5;D<=5;D++){let z=D*.342,W=1.99+.073*(D%2),X=.05+r()*.024;Y(d,o,13075795,3.48,(W+2.54)/2,z,.004,2.54-W,.004);for(let se=0;se<5;se++)Y(m,c,se%2?16104530:12929589,3.48,W+X*.55*pi(se*1.257),z+X*.55*kn(se*1.257),X*.37,X*.54,X*.39,-se*1.257)}if(N===4){let D=gM(Array.from({length:26},(z,W)=>{let X=W/25*2.18-1.09,se=.071*kn(X),oe=.032*pi(W*.83);return[se,.071*Math.sqrt(Math.max(0,1-(se*se+oe*oe)/.0065))+.008,oe]}),.0039);for(let z=-5;z<=5;z++)for(let W=0;W<4;W++){let X=2.94+W*.212,se=z*.21,oe=1.126,ye=.95+r()*.068;Y(d,c,2168864,X,oe,se,.098,.009,.098),O(X,oe+.005,se,.093,4732206),Y(_,h,[12743722,15112003,12147484][(W+z+6)%3],X,oe,se,.088*ye,.082*ye,.088*ye,0,r()*6),Y(_,l,6889993,X,oe+.025,se,.082*ye,.059*ye,.081*ye,.1*r(),r()*5),Y(D,o,16771515,X,oe+.024,se,ye,ye,ye,0,r()*.72+.23);for(let V=0;V<29;V++){let It=r()*6.28,De=.066*Math.sqrt(r()),ze=.025+.061*Math.sqrt(1-De*De/.00672),Ae=V%3===0;Y(f,o,Ae?15050089:r()<.6?4415783:2443801,X+pi(It)*De,oe+ze+(Ae?.007:.002),se+kn(It)*De,Ae?.026:.009,.002,Ae?.008:.005,r()-.5,r()*6,r()-.5)}}}if(N===3){let D=bo([[0,-.079],[.047,-.1],[.074,-.094],[.096,-.076],[.113,-.031],[.118,.023],[.112,.067],[.094,.092],[.064,.106],[.032,.096],[.011,.075],[0,.073]],44),z=D.attributes.position;for(let W=0;W<z.count;W++){let X=Math.atan2(z.getZ(W),z.getX(W)),se=1+.026*kn(X*5);z.setXYZ(W,z.getX(W)*se,z.getY(W)*se,z.getZ(W)*se)}D.computeVertexNormals();for(let W=0;W<3;W++)for(let X=0;X<11;X++){let se=2.9+.36*W,oe=(X-5)*.342,ye=.7+r()*.27,V=1.086+.13*W,It=(r()-.5)*.2,De=(r()-.5)*.18;Y(d,o,15516277,se,V+.122,oe,.009,.26,.009);let ze=[11537428,15147026,12124939,14157603][(W+X)%4];Y(D,a,ze,se,V+.29,oe,ye,ye,ye,It,X*2,De),Y(d,a,5381640,se,V+.29+.1*ye,oe,.008,.055,.008,It,0,De),j(se,V+.002,oe,.247);for(let Ae=0;Ae<9;Ae++){let nt=r()*2*ut;Y(m,a,16759925,se+.115*ye*pi(nt),V+.29+.055*r(),oe+.115*ye*kn(nt),.0025,.003,.002)}}}if(N===1){Y(p,c,1596504,3.36,1.02,0,.68,.097,.856);for(let D of[-1,1]){Y(d,a,1530189,3.43,1.401,D*.339,.05,.722,.05);for(let z of[1.11,1.48,1.728])Y(d,c,14195523,3.43,z,D*.339,.074,.04,.074)}Y(p,a,1661015,3.43,1.796,0,.19,.15,.85),Y(d,c,11375210,3.43,1.55,0,.034,.97,.034);for(let D=0;D<14;D++)O(3.43,1.65+D*.026,0,.043,14403483);for(let D of[1.287,1.643])Y(d,c,2313801,3.43,D,0,.262,.066,.262);Y(d,u,11525355,3.43,1.47,0,.216,.318,.216),Y(y,a,10690064,3.02,1.55,0,.353,.353,.353,0,ut/2);for(let D=0;D<4;D++)Y(d,c,14459728,3.02,1.55,0,.012,.707,.012,D*ut/4);Y(d,c,10380575,3.02,1.55,0,.074,.14,.074,0,0,ut/2),Y(d,c,16366674,2.944,1.55,0,.038,.019,.038,0,0,ut/2),Y(g,A("\u6C37"),16777215,3.018,1.032,0,.16,.076,1,0,-ut/2);for(let D of[-1,1])Y(d,c,12158267,3.11,1.075,.31*D,.02,.023,.02);Y(d,a,6300440,2.94,1.801,.247,.024,.212,.024,0,0,ut/2);for(let D=0;D<8;D++){let z=(D<4?-1:1)*(.689+D%4*.374),W=[15603520,1025480,5676858,15832334][D%4];Y(G,a,W,3.68,.978,z),Y(d,o,16772822,3.68,1.18,z,.095,.127,.095),Y(I,A(["\u82FA","\u30D6\u30EB\u30FC","\u62B9\u8336","\u871C\u67D1"][D%4]),16777215,3.68,1.18,z),Y(d,c,11235632,3.68,1.457,z,.044,.043,.044),j(3.055,.978,z,.44),Y(F,a,14938099,3.055,.977,z);for(let X=0;X<3;X++)O(3.055,1.093+X*.021,z,.134+.009*X,1395331);Y(w,u,14937849,3.055,1.138,z,.142,.164,.142,0,D),Y(w,u,W,3.055,1.231,z,.12,.083,.12,.08,D);for(let X=0;X<87;X++){let se=r()*ut*2,oe=r(),ye=.14*Math.sqrt(1-oe*oe);Y(m,u,oe>.45+r()*.23?W:15400959,3.055+ye*pi(se),1.142+oe*.168,z+ye*kn(se),.013,.009,.012)}Y(d,o,16436371,3.126,1.255,z,.006,.345,.006,0,0,-.42)}}if(N===6)for(let D=-6;D<=6;D++){let z=D*.245;Y(d,o,12879683,3.2,1.247,z,.011,.886,.011,0,0,ut/2),Y(d,h,9917993,3.23,1.247,z,.056,.51,.056,0,0,ut/2);for(let W=0;W<14;W++)for(let X=0;X<11;X++){let se=X*ut*2/11+.035*W+r()*.043;Y(m,l,r()<.094?7811857:r()<.52?15110929:16696386,2.98+W*.038,1.247+.055*kn(se),z+.055*pi(se),.024,.03,.024,ut/2-se)}j(3.26,1.161,z,.29)}if(N===5)for(let D=0;D<8;D++){let z=(D<4?1:-1)*(.76+D%4*.36);Y(d,o,14724198,3.28,1.41,z,.009,.45,.009);for(let W=0;W<5;W++)Y(w,u,D<4?16166076:11724011,3.28+.025*kn(W+D),1.54+W*.069,z,.143,.157,.151,0,D+W)}if(N===7){let D=bo([[0,0],[.061,0],[.069,.022],[.072,.204],[.061,.253],[.035,.281],[.031,.292],[.056,.329],[.053,.355],[.031,.381],[.03,.437],[0,.437]]);for(let z=-9;z<=9;z++)if(z)for(let W=0;W<2;W++){let X=3.28+W*.21,se=z*.195;Y(D,a,1412769,X,1.145,se),Y(d,o,16772562,X,1.337,se,.075,.095,.075),Y(I,A("\u30E9\u30E0\u30CD"),16777215,X,1.337,se,.8,.78,.8),Y(d,a,1261971,X,1.572,se,.048,.047,.048);for(let oe of[1.301,1.376,1.51])O(X,oe,se,oe>1.4?.052:.076,16643283);for(let oe=0;oe<6;oe++)Y(m,a,9891060,X-.048,1.447+.06*r(),se+.024*(r()-.5),.006,.009,.006)}}if(N===13){Y(p,c,2186600,3.23,1.09,0,.982,.231,3.78),Y(p,a,2521217,3.23,1.204,0,.95,.03,3.74);for(let D=0;D<20;D++){let z=3+D%2*.43,W=-1.62+Math.floor(D/2)*.35+.1*(D%2);Y(b,a,[16733026,2991583,15575854,2459255,14707884][D%5],z,1.281,W,.165,.184,.165);for(let X=-1;X<=1;X++)Y(y,o,X===0?16773078:16763990,z,1.28+X*.026,W,.166,.166,.166,-ut/2+.08*X,D*.37,.13);Y(y,o,16770492,z,1.512,W,.054,.054,.054,.27,D*.72),Y(d,o,15585434,z,1.481,W,.006,.052,.006)}}if([1,4,5,6,7].includes(N))for(let D of[-1,1]){let W=D*1.893;Y(d,l,4596261,3.832,1.074,W,.068,.2,.068),O(3.832,1.174,W,.068,12486460);for(let X=0;X<18;X++){let se=X*2.4,oe=.05*Math.sqrt(X/18);Y(d,o,14264934,3.832+oe*kn(se),1.192,W+oe*pi(se),.005,.24+.09*r(),.005,.18*pi(se),0,-.18*kn(se))}}for(let{g:D,m:z,items:W}of ie.values()){let X=new yn(D,z,W.length);W.forEach(([se,oe],ye)=>{X.setMatrixAt(ye,se),X.setColorAt(ye,oe)}),X.receiveShadow=!1,ne.add(X)}}return k=>{for(let B of U)B.root.visible=Math.abs(k.position.z-B.z)<19&&Math.abs(k.position.x)<13}}var kn,pi,ut,lm,cm,Gs,um=Ot(()=>{nn();sm();Mo();({sin:kn,cos:pi,PI:ut}=Math),lm={0:["\u91D1\u9B5A\u3059\u304F\u3044","\u51FA\u76EE\u91D1","\u7409\u91D1"],1:["\u304B\u304D\u6C37","\u3044\u3061\u3054","\u5B87\u6CBB\u91D1\u6642"],2:["\u592A\u9F13\u904A\u3073","\u304A\u56C3\u5B50","\u65E9\u6253\u3061"],3:["\u308A\u3093\u3054\u98F4","\u7D05\u7389","\u59EB\u308A\u3093\u3054"],4:["\u305F\u3053\u713C\u304D","\u821F\u76DB\u308A","\u306D\u304E\u3060\u3053"],5:["\u7DBF\u3042\u3081","\u3044\u3061\u3054","\u7A7A\u8272"],6:["\u713C\u304D\u3082\u308D\u3053\u3057","\u7126\u304C\u3057\u91A4\u6CB9","\u30D0\u30BF\u30FC"],7:["\u30E9\u30E0\u30CD","\u51B7\u3048\u3066\u307E\u3059","\u74F6\u30E9\u30E0\u30CD"],12:["\u8F2A\u6295\u3052","\u4E09\u672C\u52DD\u8CA0","\u7279\u8CDE"],13:["\u30E8\u30FC\u30E8\u30FC\u91E3\u308A","\u6C34\u98A8\u8239","\u304A\u597D\u304D\u306A\u8272"],14:["\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB","\u5927\u5F53\u308A","\u666F\u54C1"],15:["\u82B1\u706B\u5408\u308F\u305B","\u83CA\u82B1","\u67F3"],16:["\u5C04\u7684","\u7279\u7B49","\u5927\u5F53\u308A"]},cm=i=>/^(Ringo|Tako|Kibi|Cloud|YoYo|Soda|Kakigori|Taiko|Wata|Cooler|Hanabi)(_|$)/.test(i),Gs=(i,e,t={})=>new Ji({specular:i,shininess:e,...t})});function fm(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/i,u=n.length/3;n.push(...t((c-.5)*rs*2,h)),s.push(c,h),l*a&&r.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}let o=new st;return o.setAttribute("position",new Fe(n,3)),o.setAttribute("uv",new Fe(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function vM(i,e,t,n){i.fillStyle="#fff3ea",i.fillRect(0,0,e,t),i.translate(e*.5,t*.164/.31),i.scale(e/(2*rs),t/.31/1e3);function s(o,a,l,c,h){i.save(),i.translate(o,a),i.scale(l,c);let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,h),u.addColorStop(1,h.slice(0,7)+"00"),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}let r=(o,a,l,c,h)=>{i.fillStyle=h,i.beginPath(),i.ellipse(o,a,l,c,0,0,rs*2),i.fill()};s(0,34,.164,16,"#e5746866"),s(0,87,.28,12,"#a85b463b");for(let o of[-1,1]){i.save(),i.scale(o,1),s(.65,38,.36,26,n?"#ed816c64":"#e4505468"),s(.425,-3,.29,24,"#8a423e94"),s(.17,29,.048,17,"#b770494e"),r(.084,42,.038,2.1,"#884537"),i.beginPath(),i.moveTo(.196,2),i.quadraticCurveTo(.4,-14,.65,-4),i.quadraticCurveTo(.48,15,.196,2),i.fillStyle="#fff8e5",i.fill(),i.save(),i.clip(),r(.411,0,.105,12,"#211824"),r(.411,2,.077,9,"#7a4837"),r(.411,-1,.058,8,"#171225"),r(.38,-3,.022,2.5,"#fff8ea"),i.restore(),i.beginPath(),i.moveTo(.19,2),i.quadraticCurveTo(.41,-19,.7,-5),i.lineTo(.61,-2),i.quadraticCurveTo(.41,-11,.19,2),i.fillStyle="#321e25",i.fill();let a=n?-26:-31;i.beginPath(),i.moveTo(.17,-20),i.quadraticCurveTo(.48,a-12,.756,a+5),i.quadraticCurveTo(.5,a-4,.21,-14),i.fillStyle=n?"#412525":"#593535",i.fill(),i.restore()}i.beginPath(),i.moveTo(-.306,65),i.bezierCurveTo(-.12,70,-.06,60,0,65),i.bezierCurveTo(.08,60,.14,70,.306,65),i.quadraticCurveTo(0,89,-.306,65),i.fillStyle=n?"#b46151":"#c94e53",i.fill(),i.beginPath(),i.moveTo(-.306,65),i.quadraticCurveTo(0,73,.306,65),i.lineWidth=.017,i.strokeStyle="#632c2c",i.stroke()}function yM(i){return fm(19,76,(e,t)=>{let n=Jt.smoothstep(nf(e),.69,1.55),r=(.067+.034*Ti(3*e+i*2)+.009*mr(13*e)+.005*Ti(26*e))*(1-n)+n*(i===2?-.188+.014*mr(e*17):-.08+.023*mr(e*4)),o=t*rs*.5,a=r+(.182-r)*Ti(o),l=e+(1-t)*(.25*Ti(e+i)+.066*mr(e*3)),c=Math.sqrt(Math.max(0,1-((Math.max(-.035,a)-.028)/.154)**2));return a<-.04&&(c*=1+(a+.04)*(i===2?.68:3.2)),c*=1+.029*Ti(18*l)+.016*Ti(38*l),[.138*c*Ti(e),a,.162*c*mr(e)-.013]})}function dm(i){let e=[0,1,2].map(yM),t=i(512,256,r=>{r.fillStyle="#b6a2a2",r.fillRect(0,0,512,256);for(let o=-20;o<540;o++)r.strokeStyle=o%3?"#180b1c68":"#ffe5c455",r.lineWidth=.45+Ti(o*43)*.25,r.beginPath(),r.moveTo(o,0),r.bezierCurveTo(o+12,100,o-12,170,o+17,256),r.stroke()}),n=new Ji({map:t,side:Et,specular:4204593,shininess:21}),s=[0,1].map(r=>{let o=new kt({map:i(1024,512,(a,l,c)=>vM(a,l,c,r)),emissive:1772554});return o.onBeforeCompile=a=>{a.uniforms.now=$n,a.vertexShader=`varying float blink;uniform float now;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float k=fract(now*.241+instanceMatrix[3].x*.051+instanceMatrix[3].z*.016);
    blink=1.-smoothstep(.0,.019,abs(k-.5));
   `),a.fragmentShader=`varying float blink;
`+a.fragmentShader.replace("#include <map_fragment>",`
    vec2 uvEye=vMapUv;
    float lid=blink*(1.-smoothstep(.025,.055,abs(uvEye.y-.471)))*smoothstep(.027,.045,abs(uvEye.x-.5));
    uvEye.y+=lid*sign(uvEye.y-.471)*.037;
    diffuseColor*=texture2D(map,uvEye);
   `)},o});return{face:_M,faces:s,hairGeo:e,hairMat:n}}function pm(i){return[0,1,2,3].map(e=>{let t=i(512,512,n=>{n.fillStyle="#f4eae3",n.fillRect(0,0,512,512),n.strokeStyle=e===2?"#754120":"#483f64aa",n.lineWidth=1.6;for(let s=-1;s<14;s++)for(let r=-1;r<10;r++){if(n.save(),n.translate(r*64+s%2*32,42.667*s),e===0||e===2)for(let o=6;o<=31;o+=6)n.beginPath(),n.arc(0,0,o,rs,rs*2),n.stroke();else if(e===1){n.rotate(r+s);for(let o=0;o<5;o++)n.rotate(rs*.4),n.beginPath(),n.ellipse(0,9,5,9,0,0,7),n.fillStyle=(r+s)%2?"#755274":"#ffbf89",n.fill(),n.stroke()}else for(let o=0;o<6;o++)n.rotate(rs/3),n.beginPath(),n.moveTo(0,0),n.lineTo(9,13),n.lineTo(0,28),n.lineTo(0,0),n.stroke();n.restore()}n.fillStyle="#522c3b25";for(let s=0;s<512;s+=3)n.fillRect(s,0,1,512),n.fillRect(0,s,512,1)});return t.wrapS=t.wrapT=en,t.repeat.set(1,e===2?.44:1),new Ji({map:t,specular:e===2?6306325:1380371,shininess:14})})}function mm(){let i=new Gt(1,1,4,20),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=.5-e.getY(t),r=.073-.207*s+.048*n,o=1.39-.302*s-.023*n,a=.075+.079*Ti(Math.min(1,s*3)*rs*.5)-.068*s*s+.004*mr(n*6);e.setXYZ(t,r,o,a)}return i.computeVertexNormals(),i}var rs,mr,Ti,xM,nf,ss,_M,gm=Ot(()=>{nn();Mo();({PI:rs,cos:mr,sin:Ti,exp:xM,abs:nf}=Math),ss=(i,e,t,n)=>xM(-(i*i/(t*t)+e*e/(n*n)));_M=fm(42,56,(i,e)=>{let t=.31*e-.146,n=nf(i),s=.72+.28*Jt.smoothstep(t,-.128,-.02),r=Math.sqrt(Math.max(0,1-((t-.009)/.155)**2)),o=.116*r*s*Ti(i),a=nf(o),l=.127*r*mr(i)+.037*Jt.smoothstep(-t,.034,.14);return n<1.54&&(l+=.012*ss(a-.061,t+.036,.032,.031)-.009*ss(a-.047,t-.001,.027,.015),l+=.009*ss(a-.046,t-.023,.031,.014)+.016*ss(o,t+.013,.013,.037),l+=.022*ss(o,t+.034,.016,.013)+.006*ss(a-.013,t+.04,.009,.006),l+=.008*ss(o,t+.068,.027,.016)-.003*ss(o,t+.052,.004,.008),l+=.008*ss(o,t+.11,.039,.023)),[o,t,l]})});function xm(i,e){let t=l=>document.getElementById(l),n=0,s=-1,r=new L,o=new L,a=new L;return{start(){n=0,s=-1,t("film").hidden=!1,t("credits").hidden=!0},stop(){t("film").hidden=!0},get night(){return Jt.smoothstep(n,11,34)},get done(){return n>=54},tick(l,c){n+=c;let h=n,u=0;for(;u<rc.length-1&&h>=rc[u][0];)h-=rc[u++][0];s!==u&&(s=u,u===5&&i(),u===6&&(t("credits").hidden=!1,e()));let[f,p,g,x,m]=rc[u],d=Math.min(1,h/f),y=.47*d+.53*d*d*(3-2*d);r.fromArray(p).lerp(a.fromArray(g),y),o.fromArray(x).lerp(a.fromArray(m),y),l.position.copy(r),l.lookAt(o);let b=Math.min(h,f-h);t("curtain").style.opacity=u===6?.75+.25*d:u===5?Math.max(0,1-h/.44,d*5-4):1-Jt.smoothstep(b,0,.46)}}}var rc,_m=Ot(()=>{nn();rc=[[8,[-29,5.01,30],[-39,5.57,30.6],[-38,4.61,30.6],[-54,6.45,35.6]],[7,[2.1,16.3,52],[-.72,12.48,44.7],[11,13,15],[0,5,13]],[8,[-.34,1.29,16],[.28,1.72,5],[.78,1.92,9],[-.53,2.1,-2]],[6,[.18,2.77,3],[.5,2.64,-5],[2.18,2.95,0],[-.23,3.52,-11]],[7,[.14,13.47,73.87],[-.59,12.76,76.48],[0,12.53,77.76],[.33,13.7,78.7]],[10,[-.55,1.65,-23],[.19,4.3,-26],[0,4.7,-31],[0,24,-45]],[8,[.19,4.3,-26],[.41,5,-26.6],[0,24,-45],[0,24,-45]]]});function MM(i){let t=new Uint8Array(262144),n=Array.from({length:4096},i),s=(a,l)=>n[(a&63)+64*(l&63)],r=a=>a*a*(3-2*a);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l>>2,h=a>>2,u=l%4/4,f=a%4/4,p=s(c,h),g=s(c+1,h),x=s(c,h+1),m=s(c+1,h+1),d=(l+a*256)*4;t[d]=127+504*u*(1-u)*((g-p)*(1-r(f))+(m-x)*r(f)),t[d+1]=127+504*f*(1-f)*((x-p)*(1-r(u))+(m-g)*r(u)),t[d+2]=255*(p+(g-p)*r(u)+(x-p+(p-g-x+m)*r(u))*r(f)),t[d+3]=255}let o=new Ns(t,256,256);return o.wrapS=o.wrapT=en,o.generateMipmaps=!0,o.minFilter=qn,o.magFilter=Qt,o.needsUpdate=!0,o}function bM(i,e){let t=i(1024,1024,n=>{n.fillStyle="#39433c",n.fillRect(0,0,1024,1024);let s=["#827961","#61655e","#988778","#9f9781","#5c6667","#495253","#686253","#a99677"];for(let o=0;o<9200;o++){let a=e()*1024,l=e()*1024,c=2+e()**3*(o<8850?12:38),h=c*(.49+.46*e()),u=e()*Math.PI,f=s[Math.floor(e()*s.length)];for(let p of[0,a<50?1024:-1024])for(let g of[0,l<50?1024:-1024]){if(a+p<-c||l+g<-c||a+p>1024+c||l+g>1024+c)continue;n.save(),n.translate(a+p,l+g),n.rotate(u),n.fillStyle="#10141193",n.beginPath(),n.ellipse(1,2,c*1.13,h*1.15,0,0,7),n.fill(),n.scale(c,h);let x=n.createRadialGradient(-.34,-.32,.06,0,0,1);x.addColorStop(0,f),x.addColorStop(.52,f),x.addColorStop(1,"#232c2b"),n.fillStyle=x,n.beginPath(),n.arc(0,0,1,0,7),n.fill(),n.restore()}}let r=n.getImageData(0,0,1024,1024);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*41;for(let l=0;l<3;l++)r.data[o+l]+=a}n.putImageData(r,0,0)});return t.wrapS=t.wrapT=en,t}function ym(i,e,t){let n=[-i/2,-9.2,-7.8,7.8,9.2,i/2],s=new Gt(i,e,n.length-1,t);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=n[o%n.length],l=r.getZ(o);r.setX(o,a),Math.abs(a)<8&&l<0&&r.setZ(o,l*4.55/(e*.5))}return s}function Mm(i,e,t,n){let s=859,r=()=>(s=s*16807%2147483647)/2147483647,o=4.04,a=new L(500,0,0),l=new on(new L(-140,4,27.77),new L(140,4.08,44.23)),c=oc(i,1,o,l),h={waves:{value:MM(r)},clock:t,dusk:n,boat:{value:a}},u=ym(281,17,48),f=u.attributes.position;for(let m=0;m<f.count;m++)f.setY(m,-1.42+1.09*Jt.smoothstep(Math.abs(f.getZ(m)),3,8.45));let p=new Ze(u,new gt({uniforms:{...h,gravel:{value:bM(e,r)}},vertexShader:sf,fragmentShader:vm+`
  uniform sampler2D gravel;
  void main(){
   vec3 ray=p-cameraPosition;
   float depth=4.04-p.y;
   vec2 entry=p.xz-ray.xz*depth/max(.1,-ray.y);
   vec2 uv=entry+normalize(ray).xz*.83*depth;
   vec2 n=flow(entry);
   uv+=n*.142;
   float s=texture2D(waves,uv*.012).b;
   vec3 stones=texture2D(gravel,uv*.168+vec2(s*.08)).rgb;
   float sediment=texture2D(waves,uv*.007).b;
   stones=mix(stones,vec3(.075,.083,.065),smoothstep(.42,.91,sediment)*.77);
   float caustic=texture2D(waves,uv*.051+n*.009+vec2(.002*clock,0.)).b;
   float light=1.-smoothstep(.0,.128,abs(caustic-.53));
   vec3 trans=exp(-vec3(2.12,.82,.62)*depth);
   vec3 color=stones*trans*(.78+s*.63+light*.52)+vec3(.002,.041,.051)*(1.-trans);
   color=mix(color,vec3(.005,.033,.042),smoothstep(2.,10.,length(ray))*.88);
   color*=1.-.71*dusk;
   float d=distance(entry,boat.xz);
   color+=vec3(.49,.16,.032)*exp(-2.05*d)*(.46+stones);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`}));p.position.set(0,o,36),i.add(p);let g=new Ze(ym(280,16.45,2),new gt({uniforms:{...h,...c.uniforms},transparent:!0,depthWrite:!0,vertexShader:sf,fragmentShader:vm+`
   uniform sampler2D mirrorMap;
   uniform mat4 projector;
   void main(){
    vec3 eye=cameraPosition-p;
    float range=length(eye);
    vec3 v=eye/range;
    vec2 n=flow(p.xz);
    vec2 q=p.xz-boat.xz;
    float d=length(q);
    float wake=length(vec2(min(q.x,0.),q.y))-.24*max(q.x,0.);
    float arc=sin(34.*wake-clock*4.)*exp(-abs(wake)*3.8-d*.63);
    n+=q/max(.05,d)*(.32*arc+.16*sin(d*25.-clock*3.)*exp(-d*1.28));
    vec3 N=normalize(vec3(n.x*.15,1.,n.y*.18));
    float facing=clamp(dot(normalize(N),v),.0,1.);
    float fresnel=.064+.936*pow(1.-facing,3.8);
    fresnel=mix(fresnel,1.,.21*smoothstep(2.1,9.,range));
    vec4 proj=projector*vec4(p,1.);
    vec2 uv=.5+.5*proj.xy/proj.w;
    float ripple=.74+.26*smoothstep(0.,2.,d);
    vec2 shift=n*ripple*vec2(.041,.082)*(.55+.45*smoothstep(.2,2.,range));
    vec3 reflected=texture2D(mirrorMap,clamp(uv+shift,.002,.998)).rgb;
    vec3 tint=mix(vec3(.008,.05,.068),vec3(.008,.086,.081),edges(p.xz))*(1.-.67*dusk);
    float scatter=.144+.28*(1.-edges(p.xz));
    float bright=smoothstep(.44,.95,reflected.r);
    float reflection=mix(fresnel,1.,.49*bright);
    float alpha=reflection+(1.-reflection)*scatter;
    vec3 radiance=reflected*reflection+tint*(1.-reflection)*scatter;
    radiance+=vec3(.31,.096,.016)*exp(-2.55*d);
    radiance+=vec3(.25,.094,.012)*bright*bright*reflection;
    gl_FragColor=vec4(radiance/max(.001,alpha),alpha);
    #include <colorspace_fragment>
   }`}));g.position.set(0,o,36),g.renderOrder=-5,i.add(g);let x=new Ze(new an(5.8,5.7,2.9),new kt({color:3683137}));return x.position.set(0,1.46,32.54),x.layers.enable(1),i.add(x),(m,d,y)=>{y.visible?a.copy(y.position):a.set(500,0,0);let b=!y.visible&&Math.abs(d.position.z-36)>13;c.draw(m,d,t.value,b?.1:0)}}function oc(i,e,t,n){let s=new An(2,2,{colorSpace:Pt}),r=new zt,o=new Ne;r.layers.set(e);let a=new L,l=new pe,c=new ci,h=new Qe,u=new Qe,f=new L(0,1,0),p=new Ne,g=new Zi,x=new L(1e3,1e3,1e3),m=new Bn,d=-1;function y(b,_,w,S){if(_.updateMatrixWorld(),p.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),!g.setFromProjectionMatrix(p).intersectsBox(n)||w-d<S&&x.distanceToSquared(_.position)<.12&&m.angleTo(_.quaternion)<.045)return;x.copy(_.position),m.copy(_.quaternion),d=w,b.getDrawingBufferSize(l);let C=Math.min(.68,(e===3?420:640)/Math.max(l.x,l.y));s.setSize(Math.max(1,Math.round(l.x*C)),Math.max(1,Math.round(l.y*C))),r.position.copy(_.position),r.position.y=t*2-_.position.y,_.getWorldDirection(a).reflect(f),r.up.copy(f).applyQuaternion(_.quaternion).reflect(f),r.lookAt(a.add(r.position)),r.updateMatrixWorld();let R=r.projectionMatrix.copy(_.projectionMatrix),M=R.elements;M[0]*=.87,M[5]*=.87,o.multiplyMatrices(R,r.matrixWorldInverse),c.set(f,-t).applyMatrix4(r.matrixWorldInverse),h.set(...c.normal.toArray(),c.constant),u.set(Math.sign(h.x)/M[0],Math.sign(h.y)/M[5],-1,(1+M[10])/M[14]),h.multiplyScalar(2/h.dot(u)),M[2]=h.x,M[6]=h.y,M[10]=h.z+1,M[14]=h.w,r.projectionMatrixInverse.copy(R).invert();let v=b.getRenderTarget();b.setRenderTarget(s),b.render(i,r),b.setRenderTarget(v)}return{draw:y,uniforms:{mirrorMap:{value:s.texture},projector:{value:o}}}}function bm(i){let t=new on(new L(-4.1,12,74.7),new L(4.1,12.06,81)),n=oc(i,2,12.025,t),s={...n.uniforms,clock:{value:0},wave:{value:12},dusk:{value:0}},r=new Ze(new go(1,90),new gt({uniforms:s,vertexShader:sf,transparent:!0,depthWrite:!0,fragmentShader:`
   varying vec3 p;
   uniform float clock,wave,dusk;
   uniform sampler2D mirrorMap;
   uniform mat4 projector;
   void main(){
    vec2 q=p.xz-vec2(0.,77.86);
    float r=length(q);
    vec2 breeze=vec2(sin(q.y*14.+clock+sin(q.x*5.)),sin(q.x*7.+.77*clock+sin(q.y*9.)));
    float pulse=exp(-2.9*abs(r-wave));
    float ripple=pulse*sin(23.*(r-wave)+breeze.x*.22);
    vec4 proj=projector*vec4(p,1.);
    vec2 uv=.5+.5*proj.xy/proj.w;
    uv+=.003*breeze+.045*q/max(.01,r)*ripple;
    vec3 image=texture2D(mirrorMap,clamp(uv,.002,.998)).rgb;
    float facing=normalize(cameraPosition-p).y;
    float reflectivity=.19+.75*pow(1.-clamp(facing,0.,1.),2.8);
    reflectivity+=.45*smoothstep(.25,.83,image.g);
    vec3 color=vec3(.006,.051,.056)*(1.-dusk*.66)+image*reflectivity;
    color+=vec3(.076,.22,.165)*max(0.,ripple);
    gl_FragColor=vec4(color,.68+.28*min(1.,reflectivity));
    #include <colorspace_fragment>
   }`}));return r.rotation.x=-Math.PI/2,r.scale.set(4.08,3.11,1),r.position.set(0,12.025,77.86),r.renderOrder=-5,i.add(r),{tick(o,a,l){s.clock.value=o,s.wave.value=a,s.dusk.value=l},reflect(o,a){r.visible=a.position.z>62,r.visible&&n.draw(o,a,s.clock.value,1/24)}}}var vm,sf,ac=Ot(()=>{nn();vm=`
 varying vec3 p;
 uniform sampler2D waves;
 uniform float clock,dusk;
 uniform vec3 boat;
 vec2 flow(vec2 p){
  vec2 a=texture2D(waves,p*vec2(.037,.069)+clock*vec2(.012,.002)).rg-.5;
  vec2 b=texture2D(waves,mat2(.71,.7,-.7,.71)*p*.088+clock*vec2(.019,.015)).rg-.5;
  vec2 c=texture2D(waves,p*vec2(.13,.23)+clock*vec2(.049,-.011)).rg-.5;
  return a+.56*b+.28*c;
 }
 float edges(vec2 q){return smoothstep(4.1,8.3,abs(q.y-36.));}
`,sf=`varying vec3 p;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`});function Sm(i,e){let t=oc(i,3,.006,new on(new L(-6,0,-31),new L(6,.02,22))),n=new gt({uniforms:{...t.uniforms,noiseMap:{value:bn},stone:{value:e},dusk:is},vertexShader:`varying vec3 p;
  void main(){p=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`
   varying vec3 p;
   uniform sampler2D noiseMap,mirrorMap,stone;
   uniform mat4 projector;
   uniform float dusk;
   void main(){
    vec2 q=p.xz;
    vec3 V=cameraPosition-p;
    float dist=length(V);
    vec3 n=texture2D(noiseMap,q*.013).rgb;
    vec3 fine=texture2D(noiseMap,q*.19).rgb;
    vec2 st=q*vec2(1.6,3.2)+.044*(n.xy-.5);
    st.x+=.5*mod(floor(st.y),2.);
    vec2 tile=floor(st);
    vec2 edge=.5-abs(fract(st)-.5);
    float bevel=smoothstep(.005,.062,min(edge.x*2.,edge.y));
    float fill=mix(bevel,.94,smoothstep(7.,18.,dist));
    float pool=smoothstep(.34,.63,.71*texture2D(noiseMap,q*.0034).r+.23*n.g+.12*fine.g);
    float wet=mix(.13,.84,pool)*fill;
    vec3 slab=texture2D(stone,q*.2).rgb;
    vec4 clip=projector*vec4(p,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    vec2 slope=(n.xy-.5)*.009+(fine.xy-.5)*.018;
    uv+=slope*(1.24-pool*.8)+(texture2D(noiseMap,tile*.143).xz-.5)*.007;
    float rough=.0017+.006*(1.-pool);
    vec3 bounce=texture2D(mirrorMap,uv).rgb*.4;
    for(int j=0;j<3;j++){
     vec2 off=vec2(.12,1.)*(float(j)+1.)*rough;
     bounce+=.1*(texture2D(mirrorMap,uv+off).rgb+texture2D(mirrorMap,uv-off).rgb);
    }
    float fresnel=.094+.73*pow(1.-clamp(V.y/dist,0.,1.),3.);
    vec3 base=(slab+.018)*vec3(.92,.91,1.17)*(.57+.75*n.b)*(.34+.66*fill)*(1.-.48*dusk);
    vec2 lamp=vec2(abs(q.x)-2.54,mod(q.y+3.,6.)-3.);
    float attenuation=1./(1.2+dot(lamp,lamp));
    base+=vec3(.178,.052,.014)*attenuation*fill*(.3+fine.b);
    vec3 color=base*(1.-wet*.59)+bounce*wet*fresnel;
    color=mix(color,mix(vec3(.21,.119,.193),vec3(.024,.028,.081),dusk),1.-exp(-dist*dist*.000115));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`}),s=new Ze(new Gt(15,75),n);return s.rotation.x=-Math.PI/2,s.position.set(0,.006,-5),i.add(s),(r,o,a)=>{Math.abs(o.position.x)<19&&t.draw(r,o,a,.072)}}function Tm(i,e,t){let n=/Cedar|Cypress|Hinoki|Benigara|Shu|Deck|Urushi/.test(e),s=/Washi|Beni$|Shoji/.test(e),r=/Granite|Andesite|Ibushi|Kawara|Slope/.test(e),o=/Noren|Aizome|Akane/.test(e);if(!(n||s||r||o))return;let a=t.startsWith("Chochin");i.customProgramCacheKey=()=>[n,s,r,o,a].join("-"),i.onBeforeCompile=l=>{Object.assign(l.uniforms,{noiseMap:{value:bn},clock:$n,dusk:is}),l.vertexShader=`varying vec3 wp,localP; uniform float clock;
`+l.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 center=instanceMatrix[3].xyz;
   float wind=sin(clock*1.3+center.z*.4+center.x*.69)+.4*sin(clock*2.3+center.x);
   ${a?"transformed.x+=wind*.058*(.44-position.y);":""}
   ${o?"transformed.z+=sin(position.x*5.+clock*2.+center.z)*.017*wind;":""}
   localP=position;
   wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `),l.fragmentShader=`varying vec3 wp,localP;uniform sampler2D noiseMap;uniform float dusk,clock;
`+l.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 u=vec2(localP.x+localP.z*.61,localP.y+localP.z*.87)+floor(wp.xz*.001+.5);
   vec3 n=texture2D(noiseMap,u*.042).rgb;
   vec3 f=texture2D(noiseMap,u*.38).rgb;
   ${n?`
    float phase=u.y*380.+15.*n.x+3.*f.x;
    float grain=.83+.17*sin(phase)+.09*sin(phase*3.)+.24*(f.z-.5);
    diffuseColor.rgb*=grain*(.72+.54*n.z);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.127,.073),.32*smoothstep(.69,.93,n.g*.6+f.r*.4));
   `:""}
   ${r?"diffuseColor.rgb*=.57+.48*n.r+.32*f.b;":""}
   ${o?"diffuseColor.rgb*=.85+.22*f.g+.065*sin(u.x*620.);":""}
  `).replace("#include <opaque_fragment>",`
   ${s?`
    float paper=.82+.15*f.x+.11*n.y;
    float pulse=.97+.024*sin(clock*3.+wp.x)+.015*sin(clock*6.+wp.z);
    outgoingLight*=paper*pulse*vec3(.91,.76,.62);
    ${a?`
     // Five-petal crest printed on both faces of the lantern.
     vec2 crest=localP.xy;
     float radius=length(crest);
     float angle=atan(crest.y,crest.x);
     float petal=.059+.021*cos(5.*angle);
     float aa=clamp(fwidth(radius),.001,.022);
     float ink=1.-smoothstep(petal-aa,petal+aa,radius);
     ink*=smoothstep(.012,.021,radius);
     ink+=1.-smoothstep(.003,.003+aa,abs(radius-.099));
     outgoingLight*=1.-.82*clamp(ink,0.,1.)*(1.-smoothstep(.009,.027,aa));
    `:""}
   `:`
    vec3 toLamp=vec3(abs(wp.x)-2.54,wp.y-1.87,mod(wp.z+3.,6.)-3.);
    toLamp.z=abs(toLamp.z)-1.99;
    float localLight=(1.-smoothstep(18.,23.,abs(wp.z)))/(.68+dot(toLamp,toLamp));
    vec3 steps=vec3(abs(wp.x)-3.21,wp.y-1.3-clamp((wp.z-22.)*.5,0.,6.)-clamp((wp.z-38.)*.5,0.,6.),mod(wp.z-21.35,3.)-1.5);
    localLight+=smoothstep(21.,23.,wp.z)*(1.-smoothstep(49.,51.,wp.z))/(1.+dot(steps,steps));
    outgoingLight+=diffuseColor.rgb*vec3(2.3,.77,.18)*localLight;
    float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=vec3(.056,.041,.046)*rim*(.4+n.r);
   `}
   #include <opaque_fragment>
  `)}}var wm=Ot(()=>{nn();Mo();ac()});function rf(){return lc||(lc=fetch("score.wav?v=3").then(i=>{if(!i.ok)throw Error("score "+i.status);return i.arrayBuffer()}).catch(i=>{console.warn(i),lc=null})),lc}function ga(i,e,t,n,s,r=1){let o=Wt.createBufferSource(),a=Wt.createGain();o.buffer=os,o.playbackRate.value=r,o.connect(a),a.gain.value=t;let l=a;if(s){let c=Wt.createPanner();c.panningModel="equalpower",c.distanceModel="inverse",c.refDistance=3,c.setPosition(...s),a.connect(c),l=c}return l.connect(wi),n?(o.loop=!0,o.loopStart=i,o.loopEnd=i+e,o.start(0,i)):o.start(0,i,e),a.gain}async function Rm(i,e){Wt=i,wi=Wt.createGain(),wi.gain.value=e?1:0;let t=Wt.createDynamicsCompressor();wi.connect(t).connect(Wt.destination);try{let n=await rf();if(!n)return;os=await Wt.decodeAudioData(n),Am=ga(0,32,.36,!0),cc=Wt.createGain();let s=wi;cc.connect(s),wi=cc,ga(32,8,.095,!0);for(let[r,o,a,l,c]of[[40,-6,4,35,.32],[40,-31,4,30,.42],[40,11,4,37,.34],[40,-6,1,-24,.23],[48,5,13,73,.16],[48,-6,10,47,.1],[48,7,1,-21,.074],[56,22,7,36,.52],[56,-3,1,-10,.17],[64,3,1,0,.16],[64,-3,1,6,.18],[64,3,1,-12,.14]])ga(r,8,c,!0,[o,a,l],r===56?1:1+.004*o);wi=s}catch(n){console.warn("\u97F3\u306E\u8AAD\u307F\u8FBC\u307F",n)}}function Cm(i){wi?.gain.setTargetAtTime(i?1:0,Wt.currentTime,.025)}function Im(i,e){if(!os)return;let t=i.position,n=i.matrixWorld.elements,s=Wt.listener,r=Wt.currentTime;s.setPosition(t.x,t.y,t.z),s.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6]),cc.gain.setTargetAtTime(e?.24:1,r,.2),Am.setTargetAtTime(r<Em?.035:e?.16:.36,r,.4)}function Pm(i){os&&ga(i.z>34&&i.z<38?72:73,.38,.115,!1,[i.x+(SM++%2?.16:-.16),i.y,i.z],.9+Math.random()*.19)}function of(){os&&(Em=Wt.currentTime+8,ga(74,8,.48,!1))}function Lm(i,e,t,n){if(!os||document.hidden||t<=0)return;let s=Wt.createBufferSource(),r=Wt.createGain(),o=Wt.currentTime;s.buffer=os,s.loop=!0,s.loopStart=82,s.loopEnd=83,s.playbackRate.setValueAtTime(i/440,o),s.playbackRate.exponentialRampToValueAtTime(n/440,o+e),r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(t,o+.01),r.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(r).connect(wi),s.start(o,82),s.stop(o+e)}function Dm(i,e){if(!os||document.hidden)return;let t=Wt.createBufferSource(),n=Wt.createGain(),s=Wt.createPanner();t.buffer=os,t.playbackRate.value=.91+Math.random()*.17,s.setPosition(i.x,i.y,i.z),s.refDistance=31,n.gain.value=.57,t.connect(n).connect(s).connect(wi),t.start(Wt.currentTime+e/343,83,3)}var Wt,os,wi,Am,cc,lc,Em,SM,af=Ot(()=>{SM=0});function as(i,e=0){return Math.abs(e)>=19.36?6:Math.min(6,Math.max(0,(i-22)/2))+Math.min(6,Math.max(0,(i-38)/2))}function hc(i,e){let t=Math.abs(i);return e>=59.9?e<74.03&&Math.abs(i-gr(e))<1.19:e<-27.4?!1:e>50.34?t<6.36:t<2.38&&e>20.76||e>=34.38&&e<=37.62&&t<19.5?!0:t>=19.36&&t<26.12&&e>31.22&&e<40.76?!(i>20.64&&i<25.36&&Math.abs(e-36)<2.39):e>20.76?!1:e<-22.68&&e>-26.8&&t<5.02?Math.abs(t-3.55)>.61||Math.min(Math.abs(e+23),Math.abs(e+26))>.63:t<(e>19.19||e<-20.77?1.88:2.19)}function Um(i,e,t){let n=Math.max(1,Math.ceil(Math.hypot(e,t)/.15));for(let s=0;s<n;s++){hc(i.x+e/n,i.z)&&(i.x+=e/n);let r=i.z+t/n,o=i.x+gr(r)-gr(i.z);hc(o,r)&&(i.x=o,i.z=r)}i.y=as(i.z,i.x)}var uc,gr,fc=Ot(()=>{uc=(i,e=0)=>Math.abs(e)<19.36&&(i>22&&i<34||i>38&&i<50),gr=i=>i<60?0:1.35*Math.sin((i-60)*Math.PI/7.2)});function Nm(i,e,t,n){let s=bm(i),r=e(64,64,C=>{let R=C.createRadialGradient(32,32,0,32,32,32);for(let[M,v]of[[0,"#ffffde"],[.09,"#ffffa8"],[.22,"#caff7380"],[1,"#99ff5000"]])R.addColorStop(M,v);C.fillStyle=R,C.fillRect(0,0,64,64)}),o=new st,a=new Float32Array(468);o.setAttribute("position",new Lt(a,3));let l=new Si(o,new ji({map:r,transparent:!0,size:.235,blending:On,depthWrite:!1}));l.layers.enable(2),l.frustumCulled=!1,i.add(l);let c=[61,67.2,73.4],h=[1175,1397,1760],u=new et,f=27;function p(C,R){let M=new yn(C,R,f);return M.frustumCulled=!1,i.add(M),M}let g=p(new Mn(.123,16,10,0,cf*2,0,2.05),new Ji({shininess:96,transparent:!0,opacity:.76,side:Et,emissive:3285287})),x=p(new an(.099,.345,.006),new lt),m=p(new Kn(.005,.005,1,6),new lt({color:15848609}));for(let C=0;C<f;C++){let R=new be([10286847,16746102,16772524,10004991,10878936][C%5]);g.setColorAt(C,R),x.setColorAt(C,R)}for(let C=0;C<8;C++)for(let R of[-1,1])t(gr(60+C*2)+1.76*R,12.59,60+C*2,1.72);let d=10,y=50,b=0,_=0,w=[-5,-5,-5];function S(C){let R=h[C];n(R,1.52,.052,R*.998),n(R*2.68,.38,.009),w[C]=b}return{reflect:s.reflect,call(){d>3&&(d=0,_=0,S(2))},follow(C,R){if(d>=8||R.z<72.1)return!1;let M=Rn(cf*d/8)**2;return C.position.set(R.x+.36*Rn(d*.75),13.56+.45*M,R.z-.45),C.lookAt(0,12.76+2.9*M,77.86),!0},stop(){d=10},tick(C,R,M){b+=C;let v=b;if(R.z<49){y=R.z;return}d+=C,d<3&&R.z>71&&d>.41*(_+1)&&_<4&&S([1,0,1,2][_++]),s.tick(v,d,M);for(let I=0;I<3;I++){Math.abs(R.z-y)<1&&y<c[I]!=R.z<c[I]&&v-w[I]>.54&&S(I);let U=.19+.47*Math.exp(-1.7*(v-w[I]));for(let H=-4;H<=4;H++){let F=I*9+H+4,G=gr(c[I])+H*.333,k=c[I],B=14.76-.12*lf(H*2+I),N=U*Rn(3*v+.58*H+I);u.position.set(G,B,k),u.rotation.set(N,0,0),u.scale.setScalar(1),u.updateMatrix(),g.setMatrixAt(F,u.matrix),u.position.set(G,B-.35*lf(N),k-.35*Rn(N)),u.rotation.set(N,.83*Rn(2*v+F),0),u.updateMatrix(),x.setMatrixAt(F,u.matrix),u.position.set(G,(15.07+B-.19)/2,k),u.rotation.set(0,0,0),u.scale.y=15.07-B+.19,u.updateMatrix(),m.setMatrixAt(F,u.matrix)}}for(let I of[g,x,m])I.instanceMatrix.needsUpdate=!0;y=R.z;let A=d<8?Rn(cf*d/8)**2:0;for(let I=0;I<156;I++){let U=I*2.4+v*(I%2?.37:-.45)*(1+.36*Rn(I))+A*2.4,H=.36+3.15*(I*67%157)/157,F=60+I%15;a[3*I]=I<100?H*lf(U):gr(F)+(I%2?1:-1)*(1.75+.9*Rn(U)),a[3*I+1]=12.28+.7*(1+Rn(U*2+I)+.19*Rn(I*43+v*2.5))+A*(I<100?3+Rn(U):0),a[3*I+2]=I<100?77.82+H*.78*Rn(U):F+Rn(U)}o.attributes.position.needsUpdate=!0,l.material.opacity=.61+.29*M+.1*Rn(v*2)}}}var Rn,lf,cf,Ob,Fm=Ot(()=>{ac();nn();fc();({sin:Rn,cos:lf,PI:cf,hypot:Ob}=Math)});function Om(i,e,t){let n=ln("compose"),s=ln("print"),r=ln("message"),o=null,a=!1,l="",c=null;function h(){l&&URL.revokeObjectURL(l),l="",ln("shot").removeAttribute("src")}function u(){a||s.open||n.open||(t(),a=!0)}ln("take").onclick=ln("riverShot").onclick=u,ln("dismissShot").onclick=()=>s.close(),s.onclose=()=>{h(),t()},ln("cancelWish").onclick=()=>n.close(),n.onclose=()=>{r.value="",r.oninput(),o=null,t()};for(let f of n.querySelectorAll("[data-preset]"))f.onclick=()=>{r.value=f.textContent,r.dispatchEvent(new Event("input"))};return r.oninput=()=>{ln("previewText").textContent=Array.from(r.value.trim()).slice(0,12).join("")||"\u307E\u305F\u6765\u5E74\u3082"},ln("sendWish").onclick=()=>{let f=o,p=ln("previewText").textContent;n.close(),f?.(p)},{compose(f,p){t(),o=p,ln("wishHeading").textContent=f?"\u706F\u7C60\u306B\u9858\u3044\u3092":"\u7D75\u99AC\u306B\u9858\u3044\u3092",ln("sendWish").textContent=f?"\u5DDD\u3078\u6D41\u3059":"\u5949\u7D0D\u3059\u308B",r.value="",r.oninput(),n.showModal()},get busy(){return s.open||n.open||a},requestShot:u,afterRender(f){!a||c||(c=!0,e(630,.08,.05,225),i.toBlob(p=>{a=!1,c=null,p&&(h(),l=URL.createObjectURL(p),ln("shot").src=l,ln("saveShot").href=l,ln("saveShot").download="\u5BB5\u796D\u308A-"+f+"-"+Date.now()+".jpg",ln("shotTitle").textContent="\u5BB5\u796D\u308A\u3000\uFF0F\u3000"+f,s.showModal())},"image/jpeg",.95))}}}var ln,Bm=Ot(()=>{ln=i=>document.getElementById(i)});function zm(i,e,t){let n=new pt;i.add(n),n.visible=!1;let s=new Os(.319,.022,7,32),r=new Vl(.181,0),o=new lt({color:16763714,fog:!1}),a=new lt({color:16776151,fog:!1}),l=xa.map((C,R)=>{let M=new pt,v=45.6-R*4;M.position.set(C*1.49,as(v)+1.06,v),M.add(new Ze(s,o),new Ze(r,a));let A=new Ki(e);return A.scale.setScalar(2.75),M.add(A),n.add(M),M}),c="off",h=0,u=0,f=0,p=0,g=0,x=0,m=0,d=0,y=0;function b(C){h=Math.max(-1,Math.min(1,h+C))}Bt("left").onpointerdown=()=>b(-1),Bt("right").onpointerdown=()=>b(1),addEventListener("keydown",C=>{c!=="running"||C.repeat||(["ArrowLeft","KeyA"].includes(C.code)&&b(-1),["ArrowRight","KeyD"].includes(C.code)&&b(1),C.code==="Escape"&&Bt("stop").click())});function _(){c="running",n.visible=!0;for(let C of l)C.visible=!0;x=h=u=f=m=p=d=0,g=2.5,Bt("guide").hidden=!0,Bt("race").hidden=!1,Bt("result").hidden=!0,Bt("feedback").textContent="",Bt("raceStats").textContent="\u5DE6\u53F3\u306B\u79FB\u52D5\u3057\u3066\u3001\u91D1\u306E\u706F\u308A\u3092\u96C6\u3081\u3088\u3046";try{y=Number(localStorage.yoiBestRun)||0}catch{}}function w(){c="off",n.visible=!1,Bt("race").hidden=Bt("result").hidden=!0}function S(C,R){if(c!=="running")return 0;if(g>0){let I=Math.ceil(g);return g-=R,I!==Math.ceil(g)&&t(490,.18,.08),Bt("feedback").textContent=Math.ceil(g)||"\u51FA\u767A",0}d+=R;let M=3.77+x*.108;C.x+=(1.49*h-C.x)*(1-Math.exp(-R*13)),C.z-=M*R,C.y=as(C.z),d>.47&&x===0&&(Bt("feedback").textContent="");for(let I=x;I<l.length;I++){let U=l[I];U.children[1].rotation.y=d*4+I,U.position.y=as(U.position.z)+1.15+.092*Math.sin(5*d+I)}let v=Bt("guide");v.hidden=x>=xa.length,v.hidden||(v.textContent=xa[x]<h?"\u25C0\u3000\u5DE6\u3078":xa[x]>h?"\u53F3\u3078\u3000\u25B6":"\u25C6\u3000\u76F4\u9032",v.style.left=50+xa[x]*20+"%");let A=l[x];if(A&&C.z<=A.position.z+.17){let I=Math.abs(C.x-A.position.x)<.76;if(A.visible=!1,x++,I){p=Math.max(p,++f),m++;let U=100+10*f;u+=U,t(392*2**([0,2,4,7,9,12,14,16][(f-1)%8]/12),.42,.12),Bt("feedback").textContent="\uFF0B"+U+"\u3000"+f+" \u9023"}else f=0,t(170,.21,.08,98),Bt("feedback").textContent="\u60DC\u3057\u3044\uFF01";Bt("feedback").animate([{opacity:1,transform:"translateY(4px)"},{opacity:0,transform:"translateY(-22px)"}],{duration:600,fill:"forwards"})}if(Bt("raceStats").textContent="\u706F\u308A\u3000"+m+" / 18\u3000\u3000"+u+" \u70B9",C.z<-25.7){if(c="done",Bt("result").hidden=!1,Bt("race").hidden=!0,u>y)try{localStorage.yoiBestRun=u}catch{}return Bt("headline").textContent=m===18?"\u5341\u516B\u706F\u3001\u6E80\u958B":m>=12?"\u706F\u308A\u304C\u5C4A\u3044\u305F":"\u795E\u793E\u306B\u5230\u7740",Bt("rating").textContent=m+" / 18 \u706F\u3000\u30FB\u3000\u6700\u9577 "+p+" \u9023\u3000\u30FB\u3000"+u+" \u70B9",Bt("record").textContent=(u>y?"\u81EA\u5DF1\u65B0\u8A18\u9332\u3000":"\u6700\u9AD8\u8A18\u9332\u3000")+Math.max(u,y)+" \u70B9",t(523,1,.12,1046),0}return M}return{start:_,stop:w,update:S,get active(){return c!=="off"},get done(){return c==="done"}}}var Bt,xa,km=Ot(()=>{nn();fc();Bt=i=>document.getElementById(i),xa=[0,-1,-1,0,1,0,-1,0,1,1,0,-1,-1,0,1,0,-1,0]});function Vm(i){let e=new An(1,1,{colorSpace:Pt});e.depthTexture=new uo(1,1,Yi);let t=new An(1,1,{depthBuffer:!1}),n=t.clone(),s=new fo,r=new Ds(-1,1,1,-1,0,1),o=new Ze(new Gt(2,2));o.frustumCulled=!1,s.add(o);let a=new pe,l={depthMap:{value:e.depthTexture},inv:{value:new Ne},cam:{value:new L},mist:{value:bn},clock:$n,dusk:is,lamps:{value:Array.from({length:6},()=>new L)},frame:{value:e.texture},glow:{value:t.texture},stepSize:{value:new pe}},c=g=>new gt({uniforms:l,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame,glow; uniform vec2 stepSize; varying vec2 v;
`+g}),h=c(`void main(){
  vec3 c=vec3(0.);
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
    vec3 p=texture2D(frame,v+vec2(float(i),float(j))*stepSize).rgb;
    c+=max(p-.36,0.)*.04;
  }
  gl_FragColor=vec4(c,1.);
 }`),u=c(`void main(){
  vec3 c=texture2D(glow,v).rgb*.2;
  for(int i=1;i<=4;i++){
   vec2 delta=stepSize*float(i);
   c+=(texture2D(glow,v+delta).rgb+texture2D(glow,v-delta).rgb)*(.16-.024*float(i));
  }
  gl_FragColor=vec4(c,1.);
 }`),f=c(`
 uniform mat4 inv;
 uniform vec3 cam,lamps[6];
 uniform sampler2D depthMap,mist;
 uniform float clock,dusk;
 float metres(vec2 uv){
   return .047/(1.-texture2D(depthMap,uv).x*(1.-.047/235.));
 }
 void main(){
  float depth=metres(v);
  vec4 p=inv*vec4(v*2.-1.,texture2D(depthMap,v).x*2.-1.,1.);
  vec3 world=p.xyz/p.w;
  vec3 dir=normalize(world-cam);
  float path=min(92.,length(world-cam));
  vec3 color=texture2D(frame,v).rgb;
  // Opposite samples cancel plane slopes. Only nearby occluders darken seams.
  float shade=0.;
  for(int i=0;i<4;i++){
   vec2 q=vec2(cos(.7854*float(i)),sin(.7854*float(i)))*stepSize*clamp(58./depth,1.4,12.);
   float a=depth-metres(v+q), b=depth-metres(v-q);
   shade+=smoothstep(.012,.25,a+b)*(1.-smoothstep(.4,1.3,max(abs(a),abs(b))));
  }
  color*=1.-.105*shade*(1.-smoothstep(8.,22.,depth));
  // Integrate distance-falloff lighting along the visible portion of each ray.
  float scatter=0.;
  for(int i=0;i<6;i++){
   vec3 delta=lamps[i]-cam;
   float along=dot(delta,dir);
   float width=.074+max(0.,dot(delta,delta)-along*along);
   float inside=smoothstep(-.25,.45,along)*smoothstep(-.4,.6,path-along);
   scatter+=inside/(width*(1.+width*.62));
  }
  color+=vec3(.031,.012,.004)*scatter;
  vec3 haze=vec3(0.);
  for(int k=0;k<5;k++){
   float u=(float(k)+.5)*.2;
   vec3 w=cam+dir*(path*u);
   float elevation=clamp((w.z-22.)*.5,0.,6.)+clamp((w.z-38.)*.5,0.,6.);
   float band=exp(-.31*abs(w.y-elevation-1.));
   float density=texture2D(mist,w.xz*.00084+clock*vec2(.00011,.00007)).x;
   haze+=mix(vec3(.31,.179,.185),vec3(.054,.067,.155),dusk)*band*density;
  }
  color+=haze*.0021*path;
  color+=texture2D(glow,v).rgb*vec3(.89,.63,.52);
  // Filmic shoulder, cool shadows and fine luma grain.
  color*=vec3(1.01,.995,1.);
  color=color*(1.26+.26*color)/(1.+.73*color);
  color+=vec3(.0025,.0038,.011)*exp(-6.*color);
  color*=1.-.48*dot(v-.5,v-.5);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))+fract(clock*.034)))-.5;
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=grain*.014;
 }`);function p(g,x){o.material=g,i.setRenderTarget(x),i.render(s,r)}return function(x,m){i.getDrawingBufferSize(a);let d=a.x,y=a.y;e.setSize(d,y),t.setSize(Math.ceil(d/5),Math.ceil(y/5)),n.setSize(t.width,t.height),i.setRenderTarget(e),i.render(x,m),l.stepSize.value.set(1/d,1/y),p(h,t),l.stepSize.value.set(.97/t.width,0),l.glow.value=t.texture,p(u,n),l.stepSize.value.set(0,.97/t.height),l.glow.value=n.texture,p(u,t),l.inv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),l.cam.value.copy(m.position),l.stepSize.value.set(1/d,1/y);let b=Math.round((m.position.z+20)/7),_=-20+7*Math.min(6,Math.max(0,b));for(let w=0;w<6;w++){let S=(w%3-1)*1.7;l.lamps.value[w].set(S,3.59+S*S*.04,_+(w<3?0:_===-20?7:-7))}l.glow.value=t.texture,p(f,null)}}var Hm=Ot(()=>{Mo();nn()});function Gm(i,e,t,n,s){let r={value:0},o={value:0},a=ic(i),l=Mm(i,e,r,o),c=e(128,128,w=>{let S=w.createRadialGradient(64,64,0,64,64,64);for(let[R,M]of[[0,"#ffebaf"],[.28,"#ff762577"],[1,"#f5280000"]])S.addColorStop(R,M);w.fillStyle=S,w.fillRect(0,0,128,128);let C=w.createLinearGradient(0,63,0,77);C.addColorStop(0,"#ffffff"),C.addColorStop(1,"#ffffff00"),w.globalCompositeOperation="destination-in",w.fillStyle=C,w.fillRect(0,0,128,128)}),h=Array.from({length:62},(w,S)=>({x:(Math.floor(S/2)+.14+.72*t())*4-62,z:36+(S%2?1:-1)*(3.35+t()*(S%2?4.13:1.16)),speed:t()*.27+.26})),u=[],f=new et;function p(w,S,C,R,M,v,A){let I=new lt({color:v,map:A||null,transparent:!!A,depthWrite:!A,blending:A?On:Is,side:Et}),U=new yn(w,I,h.length);A||U.layers.enable(1),U.frustumCulled=!1,i.add(U),u.push({mesh:U,y:S,w:C,h:R,d:M,map:A}),S===.26&&h.forEach((H,F)=>U.setColorAt(F,new be([16766098,16738107,16756544][F%3])))}p(n,0,.57,.06,.57,3611432),p(n,.26,.344,.47,.344,16777215),p(n,.52,.405,.042,.405,8201776),p(s,.25,2,2,1,16777215,c);let g=new pt;i.add(g),g.visible=!1;function x(w,S,C,R,M,v,A){let I=new Ze(n,new lt({color:A}));g.add(I),I.position.set(w,S,C),I.scale.set(R,M,v)}x(0,0,0,.9,.063,.9,6628389),x(0,.04,0,.849,.029,.849,13337663),x(0,.854,0,.74,.052,.74,5839136),x(0,.82,0,.7,.02,.7,16231753);for(let w of[-1,1])for(let S of[-1,1])x(w*.32,.43,S*.32,.026,.81,.026,7743523);let m,d=e(512,640,w=>m=w),y=new lt({map:d});for(let w=0;w<4;w++){let S=new Ze(s,y);S.scale.set(.634,.761,1),S.rotation.y=w*uf/2,S.position.set(.319*xr(w*uf/2),.436,.319*hf(w*uf/2)),g.add(S)}g.traverse(w=>w.layers.enable(1));let b=new Ki(new Us({map:c,transparent:!0,opacity:.27,depthWrite:!1,blending:On}));b.position.set(0,.43,0),b.scale.setScalar(3.8),g.add(b);let _=0;return{reflect(w,S){l(w,S,g)},launch(w){_=0;let S=m,C=S.createRadialGradient(256,326,0,256,326,421);C.addColorStop(0,"#fffcd6"),C.addColorStop(.62,"#ffdc85"),C.addColorStop(1,"#f48143"),S.fillStyle=C,S.fillRect(0,0,512,640),S.strokeStyle="#b24a29",S.lineWidth=4,S.strokeRect(20,22,472,596),S.strokeRect(29,31,454,578),S.fillStyle="#862728",S.textAlign="center",S.textBaseline="middle",S.font="bold 35px serif",S.fillText("\u273F\u3000\u5BB5 \u796D \u308A\u3000\u273F",256,87);let R=Array.from(w),M=R.length<=6?[R]:[R.slice(0,6),R.slice(6)];S.font="bold 64px serif",S.fillStyle="#48232b",M.forEach((v,A)=>v.forEach((I,U)=>S.fillText(I,M.length===1?256:326-A*140,346+(U-(v.length-1)/2)*72,83))),d.needsUpdate=!0,g.visible=!0},get finished(){return _>43},watch(w){let S=Math.min(1,_/9),C=S*S*(3-2*S),R=g.position;w.position.set(R.x+2.35+C*3.7,5.25+C*1.8,R.z+.74+C*.17),w.lookAt(R.x-C*5.16,4.79+.57*C,R.z)},tick(w,S,C,R){r.value=w,o.value=R,a(w),h.forEach((M,v)=>{M.x-=C*M.speed,M.x<-62&&(M.x+=124);let A=M.z+Math.max(0,32.06-M.z)*(1-Jt.smoothstep(Math.abs(M.x),9.5,15)),I=4.069+.012*xr(1.9*w+v);for(let{mesh:U,y:H,w:F,h:G,d:k,map:B}of u)f.position.set(M.x,I+H,A),f.scale.set(F,G,k),B?f.rotation.y=Math.atan2(S.position.x-M.x,S.position.z-A):f.rotation.set(.025*xr(w+v),.13*w+v,.021*hf(w+v)),f.updateMatrix(),U.setMatrixAt(v,f.matrix)});for(let M of u)M.mesh.instanceMatrix.needsUpdate=!0;g.visible&&(_+=C,g.position.set(-23-_*.6,4.068+.015*xr(2*w),29.39+.16*xr(.74*_)),g.rotation.set(.027*xr(w*1.4),1.18+.138*xr(_),.033*hf(w)),_>43&&(g.visible=!1))}}}var xr,hf,uf,Wm=Ot(()=>{$u();ac();nn();({sin:xr,cos:hf,PI:uf}=Math)});function Xm({world:i,texture:e,gradient:t,rand:n,box:s,shape:r,ball:o,pole:a,cube:l,lit:c,glow:h,flat:u}){let f=om(i),p=[];for(let A=0;A<4;A++){let I=e(384,256,(U,H,F)=>{U.fillStyle=["#512c37","#462438","#332036","#312139"][A],U.fillRect(0,0,H,F);for(let k=0;k<H;k+=16)U.fillStyle="#1c1829",U.fillRect(k,0,3,F);for(let k of[23,146])for(let B=0;B<6;B++){let N=B*61+11;U.fillStyle="#160e1f",U.fillRect(N,k,61,91),G(U,N,k)}function G(k,B,N){let ne=k.createLinearGradient(B,N,B,N+88);n()<.33?(ne.addColorStop(0,"#312135"),ne.addColorStop(1,"#654047")):(ne.addColorStop(0,"#de6434"),ne.addColorStop(.68,"#ffc467"),ne.addColorStop(1,"#a64821")),k.fillStyle=ne,k.fillRect(B+3,N+6,55,74),k.fillStyle="#331c2a";for(let ie=1;ie<4;ie++)k.fillRect(B+ie*14,N,2,84);for(let ie of[20,53])k.fillRect(B,N+ie,60,3)}});p.push(new lt({map:I}))}let g=new kt({map:e(128,128,A=>{A.fillStyle="#aaa4b5",A.fillRect(0,0,128,128);for(let I=0;I<16;I++)A.fillStyle="#594968",A.fillRect(I*8,0,3,128),A.fillStyle="#d0c8df",A.fillRect(I*8+3,0,1,128)})});function x(A,I,U,H,F,G){r(l,p[Math.floor(n()*4)],16777215,A,U+G/2,I,H,G,F);for(let k of[-1,1])r(l,g,4668502,A,U+G+.42,I+k*F*.258,H+1,.23,F*.63,k*.38),s(2629172,A,U+G*.5,I+k*F*.49,H+.38,.16,.74,k*.19);s(2564924,A,U+G+.58+F*.094,I,H+1.14,.23,.29)}for(let A=-112;A<=112;A+=7)for(let I=-103;I<112;I+=7){if(pc(A)<12&&I>-41&&I<66||I>25&&I<47||pc(A)<25&&I>13&&I<24||pc(A)<11&&I>49)continue;let U=I>47?6+n()*4:0;x(A+n()*.66,I+n(),U,4.4+n()*1.7,4+n()*1.54,3+n()*5)}for(let A of[-1,1])for(let I=-4;I<=4;I++)for(let U of[-1,1])r(l,g,4076620,A*8.14+U*1.4,6.31,I*6,3.13,.21,6.01,0,0,-U*.35);s(1317422,0,-.26,0,310,.42,310),s(1645613,0,2.86,78,300,6.15,69);let[m,d]=am(),y=new kt,b=new kl(1,1);function _(A,I,U,H){let G=n()>.86?[9846322,12275761,12873527]:[1061182,1524545,2185293];a(3350312,A,I+H*.33,U,H*.027,H*.68);let k=pc(A)<14&&U>20;for(let B=0;B<(k?9:5);B++){let N=2.399*B,ne=B?(.08+n()*.216)*H:0,ie=A+ne*So(N),Y=U+ne*dc(N),$=I+H*.84-ne*.71+n()*.1*H,O=(.196+n()*.12)*H;if(r(b,y,G[B%3],ie,$,Y,O*.76,O*.48,O*.68,.2*So(B),N,.14*dc(B)),k){let j=$-I-H*.32;r(l,y,4794680,(A+ie)/2,I+H*.32+j*.5,(U+Y)/2,.088,Math.hypot(ne,j),.091,Math.atan2(ne,j),N);for(let Q=0;Q<6;Q++){let D=n()*6.28;r(m,d,G[(Q+B)%3],ie+dc(D)*O*.77,$+So(D*4)*O*.34,Y+So(D)*O*.78,O*.65,O*.56,O*.63,0,D)}}}}for(let A of[-1,1]){for(let I=0;I<92;I++){let U=n()*98-55,H=A*(10+n()*64);U>25||U>10&&A>0&&H<21||_(H,0,U,3+n()*6)}for(let I=0;I<31;I++)_(A*(4+n()*6),0,-36+n()*8,2+n()*6);for(let I=22;I<60;I+=1.41){if(I>28&&I<49)continue;let U=Math.min(12,(I-22)*.5);I>38&&(U=Math.min(12,6+(I-38)*.5)),_(A*(I>49?10+n()*6:6+n()*4),U-.59,I,2+n()*3)}}for(let A=0;A<43;A++)_(A*.65-14,10,84+n()*6,6+n()*11);for(let A of[-1,1]){for(let I of[22,38])for(let U=1;U<=11;U+=3)h(A*3.21,(I===22?0:6)+U*.5+1.43,I+U+.35,3);for(let I=0;I<16;I+=3)for(let U of[-1,1])h(A*(I+3.5),7.76,36+U*3.08,2)}let w=Gm(i,e,n,l,u);function S(){return S.value??=e(64,64,A=>{let I=A.createRadialGradient(32,32,1,32,32,32);I.addColorStop(0,"#ffc653cf"),I.addColorStop(.4,"#ff67303b"),I.addColorStop(1,"#ff561000"),A.fillStyle=I,A.fillRect(0,0,64,64)})}let C=new st,R=[];for(let A=0;A<1200;A++){let I=n()*93-35;R.push(n()*44-22,n()*10+Math.max(0,Math.min(12,(I-22)*.43)),I)}C.setAttribute("position",new Fe(R,3));let M=S(),v=new Si(C,new ji({map:M,size:.139,color:16766086,transparent:!0,opacity:.83,depthWrite:!1,blending:On}));return i.add(v),{sky:f,river:w,tick(A,I,U,H){is.value=H,f.position.copy(I.position),$n.value=A,v.position.set(So(A*.36),.43*dc(A*.72),So(.59*A)),v.material.opacity=.62+H*.37,w.tick(A,I,U,H)}}}var Kb,So,dc,pc,qm=Ot(()=>{Mo();Wm();nn();({PI:Kb,sin:So,cos:dc,abs:pc}=Math)});function Ym(i,e,t,n){let s=new pt,r=new pt,o=new pt,a=[],l=[];s.add(r),r.add(o),o.position.y=1.53,i.add(s);let c=e(512,512,F=>{F.fillStyle="#142e61",F.fillRect(0,0,512,512);for(let G=0;G<19;G++)for(let k=-1;k<7;k++){let B=k*90+G%2*45,N=G*29;for(let ne=9;ne<46;ne+=8)F.strokeStyle="#39849b83",F.lineWidth=3,F.beginPath(),F.arc(B,N,ne,ls,2*ls),F.stroke()}for(let G=0;G<33;G++){let k=G*173%512,B=G*117%512,N=5+G%5*2;F.save(),F.translate(k,B),F.rotate(G);for(let ne=0;ne<5;ne++)F.rotate(ls*.4),F.fillStyle=["#f7d89a","#f36758","#edb38b","#71d2ca"][G%4],F.beginPath(),F.ellipse(0,N,N*.49,N*.81,0,0,7),F.fill();F.restore()}}),h=new kt({map:c}),u=2167844,f=16758157,p=16760405,g=12263474,x=new Mn(1,20,14),m=new an,d=new Map;function y(F,G,k,B,N,ne,ie=1,Y=1,$=1){d.has(k)||d.set(k,k.isMaterial?k:new kt({color:k}));let O=new Ze(G,d.get(k));return O.position.set(B,N,ne),O.scale.set(ie,Y,$),F.add(O),O}let b=(F,G,...k)=>y(F,x,G,...k);function _(F,G,k,B,N,ne=0){let ie=new Fs(B.map(([$,O])=>new pe($,O)),40),Y=ie.attributes.position;for(let $=0;$<Y.count;$++){let O=Math.atan2(Y.getZ($),Y.getX($)),j=1+ne*mi(9*O+Y.getY($)*3);Y.setXYZ($,Y.getX($)*j,Y.getY($),Y.getZ($)*j)}return ie.computeVertexNormals(),y(F,ie,G,0,k,0,1,1,N)}let w=_(r,h,0,[[.225,.145],[.235,.18],[.202,.55],[.212,.87],[.163,1],[.2,1.23],[.218,1.315],[.185,1.36],[.078,1.407]],.744,.039);_(r,g,0,[[.208,.882],[.208,1.063],[.191,1.09]],.78);for(let F of[.905,.987,1.001,1.065])_(r,p,F,[[.211,0],[.211,.009]],.79);for(let F of[-1,1]){let G=b(r,15087665,F*.099,1.016,.186,.121,.11,.064);G.rotation.z=F*.3;let k=y(r,m,g,F*.071,.872,.191,.117,.205,.045);k.rotation.z=F*.28,y(r,m,p,F*.074,.804,.216,.114,.015,.009).rotation.z=F*.28,y(r,m,16773072,F*.058,1.247,-.147,.034,.288,.018).rotation.z=-F*.49;let B=new pt;r.add(B),l.push(B),B.position.set(F*.203,1.337,0);let N=_(B,h,0,[[.1,-.475],[.107,-.461],[.1,-.25],[.083,-.064],[.068,-.005],[0,.018]],1.39,.042);N.rotation.z=F*.15,b(B,f,F*.067,-.493,-.052,.047,.075,.045);let ne=new pt;s.add(ne),a.push(ne),ne.position.set(F*.096,.4,0),b(ne,f,0,-.222,0,.05,.157,.057),b(ne,f,0,-.322,-.037,.061,.036,.117),y(ne,m,5450021,0,-.36,-.028,.135,.048,.25),y(ne,m,g,0,-.291,-.067,.13,.017,.023)}b(r,p,0,1.013,.239,.06,.06,.042),b(r,f,0,1.408,0,.076,.111,.079);let S=new pt;o.add(S),S.rotation.y=ls;let C=n.faces[0].clone();C.color.setHex(f),y(S,n.face,C,0,0,0,1.12,1.1,1.08);let R=n.hairMat.clone();R.color.setHex(3482165),y(S,n.hairGeo[0],R,0,0,0,1.13,1.13,1.13);for(let F of[-1,1])b(o,f,F*.128,-.02,0,.022,.038,.024),b(o,p,F*.135,-.059,0,.009,.016,.009);y(o,x,R,0,.176,.106,.119,.098,.113);for(let F=0;F<10;F++){let G=y(o,x,R,.082*mc(F*.628),.188+.044*mi(F*.628),.155,.032,.059,.072);G.rotation.z=F*.628}y(o,m,p,-.056,.158,.172,.41,.012,.014).rotation.z=.21;for(let F=0;F<3;F++){let G=-.124+F*.052,k=.144-F*.036;for(let B=0;B<6;B++)b(o,F===1?16752747:16662849,G+.033*mc(B*ls/3),k+.033*mi(B*ls/3),.191,.023,.024,.019);b(o,p,G,k,.21,.02,.02,.02)}let M=new pt;l[1].add(M),M.position.set(.068,-.492,-.061);let v=new lt({color:16763753});for(let F of[-1,1])y(M,m,u,.04,-.083,F*.064,.011,.19,.011).rotation.x=-F*.65;b(M,v,.04,-.319,0,.148,.193,.148);for(let F=-5;F<=5;F++){let G=.149*Math.sqrt(1-(F*.175)**2);y(M,new Os(G,.004,5,24),14309153,.04,-.319+F*.034,0).rotation.x=ls/2}for(let F of[-.13,-.508])y(M,new Kn(.087,.087,.043,16),u,.04,F,0);let A=y(s,new Gt,t,0,.028,0,1.31,1.55,1);A.rotation.x=-ls/2;let I=new ns(16742443,1.68,2.4,1.5);I.position.set(.12,-.34,.14),M.add(I);let U=0,H=0;return{root:s,update(F,G,k,B,N){U+=G*k*4.34,H+=((k>.1?1:0)-H)*Math.min(G*12,1);let ne=mi(U)*H;s.rotation.y+=Math.atan2(mi(B-s.rotation.y),mc(B-s.rotation.y))*(1-Math.exp(-G*13)),r.position.y=.027*Math.abs(ne)+.005*mi(F*2),r.rotation.y=ne*.118,r.rotation.x=-.028*k,o.rotation.y=-ne*.15+.09*mi(.96*F),w.rotation.z=ne*.037,A.rotation.x=-ls/2+(N?-.464:0);for(let ie=0;ie<2;ie++){let Y=ie?1:-1;a[ie].rotation.x=Y*ne*.46,a[ie].position.y=.4+H*Math.max(0,Y*mc(U))*.081,l[ie].rotation.x=.13-Y*ne*(ie?.19:.43),l[ie].rotation.z=Y*(.08+.03*mi(F*2))}M.rotation.x=-.14+.31*H*mi(U-.6)+.04*mi(F*2),M.rotation.z=.06*mi(U)-.06}}}var mi,mc,ls,Zm=Ot(()=>{nn();({sin:mi,cos:mc,PI:ls}=Math)});function ff(i,e){if(e===qp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===pa||e===$l){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===pa)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Km=Ot(()=>{nn()});function TM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function EM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),i.DefaultMaterial}function _r(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function RM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function CM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function IM(i){let e,t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mf(t.attributes):e=i.indices+":"+mf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+mf(i.targets[n]);return e}function mf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function kf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function PM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function DM(i,e,t){let n=e.attributes,s=new on;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=kf(To[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=kf(To[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new vn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=zf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return je.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),cs(i,e),DM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?RM(i,e.targets,t):i})}var gc,Ke,gf,xf,_f,vf,yf,Mf,bf,Sf,Tf,wf,Af,Ef,Rf,Cf,If,Pf,Lf,Df,e0,_a,jm,Uf,Nf,Ff,Of,xc,wM,Bf,Qn,To,Jm,$m,df,zf,Ws,AM,pf,LM,Vf,t0=Ot(()=>{nn();Km();gc=class extends ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Vs.extractUrlBase(e);o=Vs.resolveURL(c,this.path)}else o=Vs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ua(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===e0){try{o[Ke.KHR_BINARY_GLTF]=new Uf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:o[u]=new xf;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[u]=new Nf(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[u]=new Ff;break;case Ke.KHR_MESH_QUANTIZATION:o[u]=new Of;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gf=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ns(h),c.distance=u;break;case"spot":c=new Yl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,cs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xf=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return lt}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Mf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Sf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Tf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},wf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},Ef=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Rf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},If=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Pf=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Lf=class{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},Df=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let g of u){let x=new Ne,m=new L,d=new Bn,y=new L(1,1,1),b=new yn(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,x.compose(m,d,y));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];b.instanceColor=new pr(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);et.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},e0="glTF",_a=12,jm={JSON:1313821514,BIN:5130562},Uf=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==e0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_a,r=new DataView(e,_a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===jm.JSON){let c=new Uint8Array(e,_a+o,a);this.content=n.decode(c)}else if(l===jm.BIN){let c=_a+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=zf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=zf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=To[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,gn,f)})})}},Ff=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Of=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},xc=class extends Bs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,p=f*u,g=e*c,x=g-c,m=-2*p+3*f,d=p-f,y=1-m,b=d-f+u;for(let _=0;_!==a;_++){let w=o[x+_+a],S=o[x+_+l]*h,C=o[g+_+a],R=o[g+_]*h;r[_]=y*w+b*S+m*C+d*R}return r}},wM=new Bn,Bf=class extends xc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return wM.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},To={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jm={9728:pn,9729:Qt,9984:Bu,9985:Qo,9986:jr,9987:qn},$m={33071:Gi,33648:ra,10497:en},df={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AM={CUBICSPLINE:void 0,LINEAR:ao,STEP:oo},pf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};LM=new Ne,Vf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Xl(this.options.manager):this.textureLoader=new Zl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ua(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return _r(r,a,s),cs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Vs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=df[s.type],a=To[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Lt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=df[s.type],c=To[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(p&&p!==u){let d=Math.floor(f/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,b=t.cache.get(y);b||(x=new c(a,d*p,s.count*p/h),b=new po(x,p/h),t.cache.add(y,b)),m=new dr(b,l,f%p/h,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new Lt(x,l,g);if(s.sparse!==void 0){let d=df.SCALAR,y=To[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new y(o[1],b,s.sparse.count*d),S=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,R=w.length;C<R;C++){let M=w[C];if(m.setX(M,S[C*l]),l>=2&&m.setY(M,S[C*l+1]),l>=3&&m.setZ(M,S[C*l+2]),l>=4&&m.setW(M,S[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jm[f.magFilter]||Qt,h.minFilter=Jm[f.minFilter]||qn,h.wrapS=$m[f.wrapS]||en,h.wrapT=$m[f.wrapT]||en,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new tn(x);m.needsUpdate=!0,f(m)}),t.load(Vs.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),cs(u,o),u.userData.mimeType=o.mimeType||PM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ji,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ca,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xo}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let u=s[Ke.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let h=r.alphaMode||pf.OPAQUE;if(h===pf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===pf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==lt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==lt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==lt){let u=r.emissiveFactor;a.emissive=new be().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==lt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),cs(u,r),t.associations.set(u,{materials:e}),r.extensions&&_r(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Qm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=IM(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Qm(new st,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?EM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],d,y=c[p];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Il(x,y):new Ze(x,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Qn.TRIANGLE_STRIP?d.geometry=ff(d.geometry,$l):m.mode===Qn.TRIANGLE_FAN&&(d.geometry=ff(d.geometry,pa));else if(m.mode===Qn.LINES)d=new Ul(x,y);else if(m.mode===Qn.LINE_STRIP)d=new mo(x,y);else if(m.mode===Qn.LINE_LOOP)d=new Nl(x,y);else if(m.mode===Qn.POINTS)d=new Si(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&CM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),cs(d,r),m.extensions&&_r(s,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&_r(s,u[0],r),u[0];let f=new pt;r.extensions&&_r(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=u.length;p<g;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Jt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ds(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ne;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Pl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],g=s.samplers[p.sampler],x=p.target,m=x.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],g=u[2],x=u[3],m=u[4],d=[];for(let y=0,b=f.length;y<b;y++){let _=f[y],w=p[y],S=g[y],C=x[y],R=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,w,S,C,R);if(M)for(let v=0;v<M.length;v++)d.push(M[v])}return new Wl(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,LM)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new la:c.length>1?h=new pt:c.length===1?h=c[0]:h=new et,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),cs(h,r),r.extensions&&_r(n,h,r),r.matrix!==void 0){let u=new Ne;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new pt;n.name&&(r.name=s.createUniqueName(n.name)),cs(r,n),n.extensions&&_r(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof mn||f instanceof tn)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ws[r.path]===Ws.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ws[r.path]){case Ws.weights:c=$i;break;case Ws.rotation:c=Qi;break;case Ws.position:case Ws.scale:c=es;break;default:switch(n.itemSize){case 1:c=$i;break;case 2:case 3:default:c=es;break}break}let h=s.interpolation!==void 0?AM[s.interpolation]:ao,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Ws[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=kf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Qi?Bf:xc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function n0(i,e){let{c:t,bg:n,rect:s,line:r,text:o,ring:a,oval:l,ball:c,pop:h,tone:u,award:f,finish:p,hard:g}=e,x=()=>e.time;function m(R,M){n(R,M);for(let v=0;v<6;v++)for(let A=0;A<7;A++)for(let I=24;I<=60;I+=12)a(120*A+v%2*60,136+v*120,I,"#ffeabb0e",2)}function d(R,M){s(0,0,720,84,"#0d1029de",0),o(R,176,44,31,xt),o(M,532,44,30,ei)}function y(R,M,v,A){for(let I=0;I<3;I++)t.beginPath(),t.ellipse(R,M+5-I*3,v-I,.49*v-I,0,0,2*vr),t.lineWidth=14-I*4,t.strokeStyle=["#55192a",A,"#fff5c6"][I],t.stroke()}function b(){let R=7,M,v,A=0,I=0,U=0,H=Array.from({length:9},(ne,ie)=>({i:ie,x:0,y:184+149*Math.floor(ie/3),value:[5,3,2][Math.floor(ie/3)],lit:0}));function F(ne,ie){return 144+ne.i%3*216+gi(ie*(g?2.15:1.35)+Math.floor(ne.i/3)*2)*(ne.i<3?76:g?51:ne.i<6?41:0)}function G(ne,ie){!v&&R&&(M={x:ne,y:ie,dx:0,dy:0})}function k(ne,ie){M&&(M.dx=Ai((M.x-ne)*1.95,-303,303),M.dy=Ai((ie-M.y)*2.65,0,594))}function B(){M&&(M.dy>80&&(v={start:x(),x:360+M.dx,y:710-M.dy},R--,u(315,.27,.06,805)),M=null)}function N(ne){m("#602438","#230f23");for(let ie=0;ie<3;ie++){let Y=184+ie*149;s(20,Y-34,680,110,"#461824"),s(20,Y-38,680,87,"#ae5634");for(let $=0;$<8;$++)r(26,Y-30+$*10,695,Y-30+$*10,"#ffdb8f28",2);r(26,Y+51,695,Y+51,"#efb767",5)}for(let ie of H){let Y=ie.x=F(ie,x()),$=ie.y;l(Y+10,$+5,62,29,"#1b0d225e"),l(Y,$,52,24,ie.lit>x()?va:"#742433"),s(Y-15,$-55,30,58,"#ffcf79"),r(Y-6,$-50,Y-6,$,"#fff4ca",5),c(Y,$-51,31,xt,_c[Math.floor(ie.i/3)],"#6b1a24"),o(ie.lit?"\u2713":ie.value,Y,$-51,31,hs),ie.lit&&y(Y,$,49,va)}if(v){let ie=Math.min(1,(x()-v.start)/.64),Y=360+(v.x-360)*ie,$=710+(v.y-710)*ie;if(l(Y,$,60,24,"#120c204d"),y(Y,$-154*gi(vr*ie),68-16*ie,ei),ie>=1){let O=H.find(j=>Xs(j.x-Y,(j.y-$)*1.45)<(g?40:54));if(O&&!O.lit){let j=O.value+Math.min(3,A++);U++,I=Math.max(I,A),O.lit=x()+.87,f(j),h(Y,$,A>1?A+"\u9023\u7D9A  +"+j:"\u5165\u3063\u305F\uFF01 +"+j),u(514+A*64,.32,.12,1210)}else A=0,h(Y,$,O?"\u7372\u5F97\u6E08\u307F":"\u306F\u305A\u308C",xt),u(212,.21,.06,88);v=null,R||p()}}else if(R){if(M){let ie=360+M.dx,Y=710-M.dy;for(let $=1;$<=18;$++){let O=$/18;l(360+M.dx*O,710-M.dy*O-154*gi(vr*O),4,4,xt)}y(ie,Y,51,va)}y(360,693,76,ei),o(M?"\u96E2\u3057\u3066\u6295\u3052\u308B":"\u753B\u9762\u3092\u4E0B\u306B\u5F15\u304F",360,604,29)}d("\u6B8B\u308A "+R+" \u6295",A+" \u9023\u7D9A\u3000\u6700\u9AD8 "+I)}return{draw:N,down:G,move:k,up:B,cancel(){M=null},result:()=>U+" / 7 \u6210\u529F\u3000\u6700\u9577 "+I+"\u9023\u7D9A\u3002\u5965\u306E\u8D64\u306F5\u70B9\u3002"}}function _(){let R=Array.from({length:12},(B,N)=>({i:N,x:0,y:0,k:N%5,phase:N*2.4})),M=null,v=3,A=0,I=0,U=0;function H(B,N){let ne=Y=>Xs(Y.x-B,Y.y-N),ie=R.filter(Y=>!Y.until&&ne(Y)<68).sort((Y,$)=>ne(Y)-ne($))[0];ie&&(M={item:ie,x:ie.x,y:ie.y,dx:B-ie.x,dy:N-ie.y},U=0,u(380,.1,.06,620))}function F(B,N){M&&(M.x=B-M.dx,M.y=N-M.dy)}function G(){M=null,U=0}function k(B){m("#12758d","#081739"),s(12,92,696,105,"#462235",22);for(let N=0;N<8;N++)r(32+N*93,109,32+N*93,181,"#8a4742",4);o("\u3053\u3053\u307E\u3067\u91E3\u308A\u4E0A\u3052\u308B",360,142,34,xt),r(25,197,695,197,ei,6);for(let N=0;N<28;N++)l(N*127%720+gi(x()+N)*22,227+N*211%570,24+10*gi(N+x()),2,"#adfff326");for(let N of R){if(N.until>x())continue;if(N.until=0,N===M?.item){let $=M.x-N.x,O=M.y-N.y,j=Xs($,O),D=Math.min(1,(g?280:350)*B/Math.max(j,.001));if(N.x=Ai(N.x+$*D,45,675),N.y=Ai(N.y+O*D,110,732),U=Ai(U+B*Ai((j-72)/65,-.65,g?3.8:2.8),0,1),U>=1)v--,h(N.x,N.y,"\u7CF8\u304C\u5207\u308C\u305F\uFF01","#ff9580"),u(180,.32,.08,64),G(),v||p();else if(N.y<197){let z=N.k===I?4:1;f(z),A++,z===4&&(I=(I+1+Math.floor(Gf()*4))%5),N.until=x()+1.15,G(),u(650,.21,.07,1300),h(N.x,256,z===4?"\u5F53\u305F\u308A\uFF01 +4":"+1");continue}}else{let $=x()*(g?1.88:1.14)+N.phase;N.x=108+N.i%4*166+gi($)*35,N.y=325+Math.floor(N.i/4)*166+Hf($*1.41)*38}let ie=N.x,Y=N.y;l(ie+6,Y+18,63,51,"#09193388"),N.k===I&&a(ie,Y,63+gi(x()*5)*3,ei,5),c(ie,Y,54,"#fff7df",_c[N.k],"#331445"),t.save(),t.translate(ie,Y),t.rotate(.48*gi(N.phase+x()));for(let $=-1;$<=1;$++)t.beginPath(),t.moveTo(-47,$*14),t.bezierCurveTo(-20,$*14+38,22,$*14-38,47,$*14),t.strokeStyle=$?"#fff0cebb":xt,t.lineWidth=$?3:6,t.stroke();t.restore(),l(ie-21,Y-27,14,7,"#ffffffc4",-.63),a(ie,Y-58,10,xt,4)}M&&(r(M.x,M.y-57,M.item.x,M.item.y-58,U>.5?"#ff5737":xt,5),s(145,738,430,46,hs),s(156,748,408*(1-U),25,U>.5?"#ff5737":va),o("\u7CF8\u306E\u5F37\u3055",360,760,22,hs)),d("\u7CF8 "+v+"\u3000\u672C\u3000"+Math.max(0,Math.ceil(32-x()))+" \u79D2","\u91D1\u306E\u8F2A\u306F 4 \u70B9"),x()>=32&&p()}return{draw:k,down:H,move:F,up:G,cancel:G,result:()=>A+"\u500B\u91E3\u308C\u305F\uFF01\u3000\u6B8B\u3063\u305F\u7CF8 "+v+"\u672C"}}function w(){let R=[],M=[2,5,1,8,1,5,2];for(let O=0;O<6;O++)for(let j=0;j<6+O%2;j++)R.push({x:125+j*94-O%2*47,y:214+O*75,r:(j+O)%4===2?23:11,lit:0});let v,A=360,I=6,U=0,H=0,F=0,G=[],k=!1,B=0;function N(O){v?U&&(v.vx+=O>360?213:-213,U--,u(218,.11,.08,455)):I&&(k=!0,A=Ai(O,53,667))}function ne(O){k&&(A=Ai(O,53,667))}function ie(){k&&(k=!1,I--,v={x:A,y:123,vx:0,vy:72,start:x()},U=g?1:2,H=F=0,G=[],u(410,.17,.09,166))}function Y(O){let j=v;j.vy+=1030*O,j.x+=j.vx*O,j.y+=j.vy*O,(j.x<46||j.x>674)&&(j.x=Ai(j.x,46,674),j.vx*=-.7),j.y<109&&(j.y=109,j.vy=Math.abs(j.vy));for(let Q of R){let D=j.x-Q.x,z=j.y-Q.y,W=Xs(D,z);if(W>=Q.r+15||!W)continue;D/=W,z/=W,j.x=Q.x+D*(Q.r+15),j.y=Q.y+z*(Q.r+15);let X=j.vx*D+j.vy*z;X>=0||(j.vx-=1.68*X*D,j.vy-=1.68*X*z,Math.abs(j.vx)<24&&(j.vx+=D<0?-49:49),Q.lit<=x()&&-X>40&&(Q.lit=x()+.4,u(Q.r===23?884:465,.09,.035,640),Q.r===23&&++H%3===0&&(F+=2,h(Q.x,Q.y,"\u53CD\u5C04 +2"))))}if(j.y>655||x()-j.start>8){let Q=Ai(Math.floor((j.x-31)/94),0,6),D=M[Q]+F,z=M[Q]===8;z&&B++,f(D),h(78+Q*94,685,(z?"\u5927\u5F53\u305F\u308A ":"")+"+"+D),u(370+D*60,.33,.1,1350),v=null,I?M.push(...M.splice(0,1+Math.floor(Gf()*6))):p()}}function $(O){m("#134548","#081832"),s(14,86,692,660,"#c98c51",23),s(30,90,660,638,"#10363b",17);for(let Q=0;Q<6;Q++){let D=177+Q*78;for(let z=0;z<7;z++){let W=78+z*94;for(let X=0;X<5;X++)l(W+gi(X*vr*.4)*16,D+Hf(X*vr*.4)*16,9,16,"#fed1800c",-X*vr*.4)}}for(let Q=0;Q<24;Q++)for(let D of[22,698])l(D,105+Q*27,5,5,(Q+Math.floor(x()*6))%4===0?xt:"#6d3f28");for(let Q=0;Q<7;Q++){let D=78+94*Q;s(D-45,657,90,67,M[Q]===8?"#b02d31":"#20152a"),o(M[Q],D,691,38,M[Q]===8?ei:xt)}for(let Q of R)l(Q.x+3,Q.y+6,Q.r+1,Q.r+1,"#091d29"),c(Q.x,Q.y,Q.r,xt,Q.lit>x()?va:Q.r===23?"#ef6247":"#dfa14e","#4f292d"),Q.r===23&&a(Q.x,Q.y,17,xt,2);let j=Math.max(1,Math.ceil(O*180));for(let Q=0;Q<j&&v;Q++)Y(O/j);v?(G.push([v.x,v.y]),G.length>9&&G.shift(),G.forEach(([Q,D],z)=>l(Q,D,z+2,z+2,"#a5fdff46")),c(v.x,v.y,16,"white","#cedaea","#264571")):I&&(r(A,142,A,189,ei,3),c(A,123,17,"white","#cedaea","#264571")),d("\u6B8B\u308A "+I+" \u7403","\u8D64\u91D8 "+H%3+" / 3\u3000+"+F),o(v?"\u25C0\u3000\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3067\u63FA\u3089\u3059\u3000\u6B8B\u308A "+U+"\u3000\u25B6":"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u3001\u96E2\u3057\u3066\u843D\u3068\u3059",360,772,28,xt)}return{draw:$,down:N,move:ne,up:ie,cancel(){k=!1},result:()=>"\u5927\u5F53\u305F\u308A "+B+"\u56DE\u3002\u8D64\u3044\u91D8\u306B3\u56DE\u5F53\u305F\u308B\u3068\u8FFD\u52A0\u70B9\u3002"}}function S(){let R=[],M=["\u6885","\u6CE2","\u6708","\u85E4","\u8449"],v=[],A=!1,I=12,U=[],H=0,F=0,G=()=>Math.floor(Gf()*(g?5:4));for(let D=0;D<6;D++)for(let z=0;z<6;z++)R.push({x:95+z*106,y:161+D*106,k:G(),i:z,j:D,dy:0});let k=(D,z)=>Math.abs(D.i-z.i)+Math.abs(D.j-z.j)===1;function B(){R.some(D=>R.filter(z=>z.k===D.k&&k(D,z)).length>=2)||(R[1].k=R[6].k=R[0].k)}B();function N(D,z){let W=R.find(se=>Xs(D-se.x,z-se.y)<47);if(!W||A)return;let X=v.at(-1);if(!X){v.push(W),u(390,.13,.05);return}if(!(!k(X,W)||W.k!==X.k)){if(v.at(-2)===W){v.pop();return}if(v.includes(W)){A=!0,u(1180,.43,.11,1570);return}v.push(W),u(390+v.length*58,.18,.06)}}function ne(){v=[],A=!1}function ie(){if(v.length<3){ne();return}let D=A?R.filter(W=>W.k===v[0].k):v,z=D.length+Math.max(0,v.length-3)*2;A&&F++,H=Math.max(H,v.length),I--,f(z),h(v.at(-1).x,v.at(-1).y,(A?"\u4E00\u6589\u958B\u82B1\uFF01 ":"")+"+"+z),u(180,.46,.12,52);for(let W of D)U.push({x:W.x,y:W.y,col:_c[W.k],age:0});for(let W=0;W<6;W++){let X=R.filter(oe=>oe.i===W),se=X.filter(oe=>!D.includes(oe)).map(oe=>({k:oe.k,j:oe.j}));for(let oe=5;oe>=0;oe--){let ye=se.pop();X[oe].k=ye?ye.k:G(),X[oe].dy=ye?(ye.j-oe)*106:-106*(oe+1)}}if(B(),ne(),!I){for(let W of R)W.dy=0;p()}}function Y(D){m("#211739","#07152e");for(let z of R){z.dy=Math.min(0,z.dy+D*1800);let W=z.x,X=z.y+z.dy;if(X<90)continue;let se=v.includes(z)||A&&v[0].k===z.k;l(W,X+5,46,46,hs),c(W,X,42,xt,_c[z.k],"#371535"),a(W,X,45,se?xt:"#fff7cd44",se?6:2),o(M[z.k],W,X,33,hs)}for(let z=1;z<v.length;z++){let W=v[z-1],X=v[z];r(W.x,W.y,X.x,X.y,"#fffad9b0",9)}U=U.filter(z=>(z.age+=D)<.48);for(let z of U)for(let W=0;W<14;W++){let X=z.age/.48,se=86*X,oe=W*vr/7;l(z.x+Hf(oe)*se,z.y+gi(oe)*se+X*X*24,5-4*X,5-4*X,W%2?xt:z.col)}d("\u6B8B\u308A "+I+" \u624B","\u6700\u9577 "+H+" \u7389"),o(A?"\u540C\u3058\u8272\u304C\u3059\u3079\u3066\u958B\u304F\uFF01":v.length?v.length+" \u7389\u3000\u3064\u306A\u304E\u4E2D":"\u56DB\u89D2\u304F\u56F2\u3093\u3067\u3001\u4E00\u6589\u958B\u82B1",360,767,30,ei)}let $,O;function j(D,z){$=D,O=z,N(D,z)}function Q(D,z){if(!v.length)return;let W=Math.ceil(Xs(D-$,z-O)/22);for(let X=1;X<=W;X++)N($+(D-$)*X/W,O+(z-O)*X/W);$=D,O=z}return{draw:Y,down:j,move:Q,up:ie,cancel:ne,result:()=>"\u6700\u9577 "+H+" \u7389\u3000\u4E00\u6589\u958B\u82B1 "+F+"\u56DE"}}function C(){let R=Array.from({length:12},($,O)=>({row:Math.floor(O/4),slot:O%4,tilt:0,fall:null,flash:0})),M=8,v,A,I=0,U=0,H=0,F=0,G=!1;function k($){let O=[2.05,1.42,.83][$.row]*(g?1.58:1);return[120+160*$.slot+gi(x()*O+$.row*2)*[62,43,g?35:0][$.row],200+$.row*190]}function B($,O,j){if(t.save(),t.translate(O,j),$.fall!==null){let Q=x()-$.fall;t.translate($.dir*Q*108,730*Q*Q-145*Q),t.rotate($.dir*5*Q),t.globalAlpha=Math.max(0,1-Q*1.7)}else t.rotate($.tilt*.37);if($.row===2){s(-49,-41,98,94,"#752334",8),s(-46,-39,92,84,"#148d9a",6),s(-51,-49,102,24,"#53c7c6",5),s(-8,-50,16,96,ei,1);for(let Q of[-1,1])l(14*Q,-51,18,9,ei,Q*-.47);s(-30,-14,60,34,xt,5),o("\u83D3\u5B50",0,4,21,hs)}else{let Q=$.row===0;c(0,5,53,xt,Q?"#ffa920":"#e44129",Q?"#ab460b":"#8b1326"),l(0,-10,42,29,"#fff0cc");for(let D of[-1,1])l(D*17,-10,8,9,hs),l(D*15,-13,2,3,"white"),r(9*D,-22,27*D,-25,hs,4),r(9*D,3,25*D,8,"#752334",3),r(31*D,25,36*D,15,xt,3);o(Q?"\u798F":"\u796D",0,32,23,xt)}$.flash>x()&&a(0,0,56,xt,5),t.restore()}function N($,O){M&&x()>=F&&(v={x:$,y:O})}function ne($,O){v&&(v={x:$,y:O})}function ie(){if(!v)return;let{x:$,y:O}=v;if(v=null,$<0||$>720||O<85||O>682)return;M--,F=x()+.34,A={x:$,y:O,start:x()};let j=R.find(X=>{let[se,oe]=k(X);return X.fall===null&&Xs($-se,O-oe)<56});if(!j){I=0,h($,O,"\u306F\u305A\u308C",xt),u(190,.14,.05,90);return}let[Q,D]=k(j);if(!j.tilt&&Xs($-Q,O-D)>(g?29:39)){j.tilt=$<Q?-1:1,j.flash=x()+.23,I=0,h(Q,D,"\u3042\u3068\u4E00\u56DE\uFF01",xt),u(312,.13,.08,163);return}j.dir=$<Q?-1:1,j.fall=x(),U++,I++,H=Math.max(I,H);let z=R.every(X=>X.row!==j.row||X.fall!==null),W=[5,3,2][j.row]+Math.min(2,I-1)+(z?5:0);f(W),h(Q,D,(z?"\u4E00\u6BB5\u5236\u8987\uFF01":I>1?I+"\u9023\u7D9A ":"\u7372\u5F97\uFF01")+" +"+W),u(490+I*68,.25,.1,1230)}function Y(){m("#832536","#220e24");for(let $=0;$<3;$++){let O=200+$*190;s(17,O-88,686,161,"#39172bc4",10);for(let Q=0;Q<15;Q++)r(27+Q*47,O-78,27+Q*47,O+57,"#fff2ad10",3);let j=t.createLinearGradient(0,O-87,0,O+50);j.addColorStop(0,"#ffb34860"),j.addColorStop(1,"#ff944400"),s(20,O-87,680,143,j),s(14,O+52,692,37,"#6c2b1c",6),s(14,O+52,692,9,"#e19a53",4),s(295,O+57,130,35,xt,4),o(["\u798F\u30005\u70B9","\u796D\u30003\u70B9","\u83D3\u5B50 2\u70B9"][$],360,O+75,23,hs)}for(let $ of R)($.fall===null||x()-$.fall<.6)&&B($,...k($));d("\u6B8B\u308A "+M+" \u56DE",I+" \u9023\u7D9A\u3000"+U+" \u500B\u7372\u5F97");for(let $=0;$<8;$++)l(178+52*$,715,14,14,$<M?ei:"#623343");o("\u4E00\u6BB5\u3059\u3079\u3066\u843D\u3068\u3059\u3068 \uFF0B5 \u70B9",360,764,28,xt),v&&(a(v.x,v.y,g?29:39,xt,4),l(v.x,v.y,5,5,xt)),A&&x()<F&&a(A.x,A.y,9+170*(x()-A.start),ei,4),!M&&!G&&x()>F+.32&&(G=!0,p())}return{draw:Y,down:N,move:ne,up:ie,cancel(){v=null},result:()=>U+"\u500B\u7372\u5F97\u3000\u6700\u9577 "+H+"\u9023\u7D9A"}}return{16:C,12:b,13:_,14:w,15:S}[i]()}var gi,Hf,vr,Xs,Gf,Ai,xt,ei,va,hs,_c,i0=Ot(()=>{({sin:gi,cos:Hf,PI:vr,hypot:Xs,random:Gf}=Math),Ai=(i,e,t)=>Math.min(t,Math.max(e,i)),xt="#fff1cd",ei="#ffcb62",va="#76f4d4",hs="#17162d",_c=["#f35750","#2caccd","#eea423","#9966cd","#21987d"]});function ft(i,e,t,n=i){yr&&Lm(i,e,t,n)}function qf(){if(window.AudioContext){if(qs){qs.resume();return}qs=new AudioContext,qs.resume(),Rm(qs,yr)}}function ya(){return n0(Rt,{c:Le,bg:Ro,rect:Dt,line:Ta,text:Ct,ring:Vn,oval:_t,ball:Ei,pop:ti,tone:ft,finish:js,hard:Vt,get time(){return Xe},award(i){vt+=i}})}function a0(i){let e=Mc("yoiBest"+i,0),t=Mc("yoiHard"+i,0);return(t>=o0[i]?"\u7686\u4F1D\u3000":"")+(e||t?"\u4E26 "+e+"\u3000\u4E0A "+t:"\u672A\u6311\u6226")}function Mc(i,e){try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}}function Xf(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}function _t(i,e,t,n,s,r=0){Le.fillStyle=s,Le.beginPath(),Le.ellipse(i,e,t,n,r,0,bc),Le.fill()}function Vn(i,e,t,n,s=4,r=1){Le.beginPath(),Le.arc(i,e,t,-wo/2,bc*r-wo/2),Le.strokeStyle=n,Le.lineWidth=s,Le.stroke()}function Dt(i,e,t,n,s,r=12){Le.fillStyle=s,Le.beginPath(),Le.roundRect(i,e,t,n,r),Le.fill()}function Ct(i,e,t,n=32,s=Tn){Le.fillStyle=s,Le.font="bold "+n+'px "Hiragino Sans",sans-serif',Le.textAlign="center",Le.textBaseline="middle",Le.fillText(i,e,t)}function Ta(i,e,t,n,s,r=5){Le.strokeStyle=s,Le.lineWidth=r,Le.lineCap="round",Le.beginPath(),Le.moveTo(i,e),Le.lineTo(t,n),Le.stroke()}function Ro(i,e){let t=Le.createLinearGradient(0,0,0,vc);t.addColorStop(0,i),t.addColorStop(1,e),Dt(0,0,Yf,vc,t,0)}function Ei(i,e,t,n,s,r){let o=Le.createRadialGradient(i-t*.35,e-t*.45,0,i,e,t);[n,s,r].forEach((a,l)=>o.addColorStop(l*.5,a)),_t(i,e,t,t,o)}function ti(i,e,t,n=ds){us={x:i,y:e,msg:t,color:n,t:.76};for(let s=0;s<13;s++){let r=s*2.4,o=60+Zs()*175;Ma.push({x:i,y:e,vx:o*xi(r),vy:o*Sn(r),t:.53,color:n})}}function js(){if(cn!=="play")return;cn="end",ps=null;let i=vt>=br(),e=!Cn.has(Rt);i&&(Cn.add(Rt),Xf("uribooStamps",[...Cn])),vt>Mr&&Xf((Vt?"yoiHard":"yoiBest")+Rt,vt),ft(i?523:247,.55,.1,i?1046:146);let t=vt>=br()*1.35?"\u7279\u7D1A":i?Vt?"\u7686\u4F1D":"\u5408\u683C":"\u3042\u3068"+(br()-vt)+"\u70B9";Ao.textContent=t+"\u3000"+vt+"\u70B9\u3000"+(vt>Mr?"\u65B0\u8A18\u9332\uFF01":"\u6700\u9AD8 "+Mr+"\u70B9"),Eo.hidden=!1,Eo.textContent="\u518D\u6311\u6226",sn("mode").hidden=!1,sn("rules").textContent=(i&&e?"\u796D\u308A\u5370 "+Cn.size+"/9\u3000":"")+(Sa.result?.()||"")}function FM(){let i=[],e=100,t=null,n=[],s=0,r=null,o=Vt?1:2,a=[0,0,0],l=0;function c(g){let x=Zs()*bc,m=g%7===0?3:g%3===0?2:1;return{x:78+Zs()*560,y:155+Zs()*560,a:x,r:m,phase:g*5,speed:(46+26*m+Zs()*24)*(Vt?1.38:1)}}for(let g=0;g<14;g++)i.push(c(g));function h(g,x){x<88||(t={x:g,y:x,start:Xe,pressed:performance.now()},n.push({x:g,y:x,t:0}),ft(310,.13,.05,480))}function u(g,x){t&&(e-=Ys(g-t.x,x-t.y)*.029,t.x=g,t.y=x)}function f(){if(!t)return;let{x:g,y:x,start:m,pressed:d}=t;t=null;let y=Math.max(Xe-m,(performance.now()-d)/1e3);if(y<.18&&o){o--,r={x:g,y:Math.max(138,x),until:Xe+2.55},n.push({x:g,y:x,t:0}),ft(810,.24,.07,460);return}let b=0,_=0;y>=.18&&e>0&&(i=i.filter(S=>Ys(S.x-g,S.y-x)>88?!0:(a[S.r-1]++,_+=S.r,b++,!1)));let w=Math.min(...a);w&&(l+=w,_+=w*3,a=a.map(S=>S-w)),e-=b?5+2*b:12,s+=b,_+=Math.max(0,b-1)*2,vt+=_,ti(g,x,b?(w?"\u4E09\u8272\u63C3\u3044\uFF01 ":b>1?b+"\u5339\u4E00\u7DD2\uFF01 ":"")+"+"+_:y<.18?"\u3082\u3046\u5C11\u3057\u9577\u62BC\u3057":"\u9003\u3052\u305F\u2026",b?ds:Tn),n.push({x:g,y:x,t:0}),ft(b?590:270,.21,.11,b?1190:105),(!i.length||e<=0)&&js()}function p(g){Ro("#13768a","#062137");for(let x=0;x<60;x++){let m=x*101%720,d=x*137%800;_t(m+Sn(Xe*2+x)*8,d,14+10*xi(Xe+x),2,"#96faff22")}if(r&&Xe>=r.until&&(r=null),r){let x=(r.until-Xe)/2.55;Vn(r.x,r.y,74,"#ffef995e",3,x);for(let m=0;m<17;m++){let d=m*2.4+Xe*.47,y=(m+1)*3.4*x;_t(r.x+xi(d)*y,r.y+Sn(d)*y,4,3,ds)}}if(t){e-=g*10;let{x,y:m}=t;Ta(x,m,x+65,m+211,"#b82324",20),_t(x,m,89,89,"#fff7df88"),Vn(x,m,90,"#f44732",10),Vn(x,m,99,Xe-t.start>.53?Ks:Xe-t.start>=.18?"#83ffce":"#fff7c3",7,Math.min(1,(Xe-t.start)/.18)),e<=0&&(t=null,js())}for(let x of i){x.a+=Sn(Xe*2+x.phase)*g*.69;let m=t?Ys(t.x-x.x,t.y-x.y):999;if(r){let _=r.x+xi(x.phase+Xe)*42-x.x,w=r.y+Sn(x.phase+Xe)*42-x.y;if(Ys(_,w)<267){let S=Math.atan2(w,_)-x.a;x.a+=Math.atan2(Sn(S),xi(S))*Math.min(1,g*6)}}t&&m<135&&Xe-t.start>.53&&(x.a=Math.atan2(x.y-t.y,x.x-t.x));let d=x.speed*g*(m<135&&Xe-t.start>.53?2.1:1);x.x+=xi(x.a)*d,x.y+=Sn(x.a)*d,(x.x<48||x.x>672)&&(x.a=wo-x.a,x.x=Math.max(48,Math.min(672,x.x))),(x.y<137||x.y>753)&&(x.a=-x.a,x.y=Math.max(137,Math.min(753,x.y)));let y=[0,"#fd512b","#222339","#ffc341"][x.r];Le.save(),Le.translate(x.x,x.y),Le.rotate(x.a),_t(-4,13,46,19,"#011c364d");for(let _ of[-1,1])_t(-42,_*11+9*Sn(Xe*10+x.phase),25,10,y,-_*.61),_t(1,_*19,17,7,y,-_*.75);let b=Le.createLinearGradient(0,-21,0,21);b.addColorStop(0,["","#ffca78","#787896","#fff6aa"][x.r]),b.addColorStop(.41,y),b.addColorStop(1,["","#a61d14","#101326","#be5016"][x.r]),_t(0,0,37,21,b),x.r===1&&_t(-9,-6,15,9,"#fff4d8");for(let _=-2;_<=2;_++)for(let w=-1;w<=1;w++)Le.beginPath(),Le.arc(_*7-4,w*9+2*(_%2),5,2,4.2),Le.lineWidth=1.25,Le.strokeStyle="#fff8dd66",Le.stroke();_t(5,-11,15,3,"#ffffff77");for(let _ of[-1,1])_t(24,11*_,6,6,Tn),_t(26,11*_,3.5,4,"#121321");Le.restore()}n=n.filter(x=>(x.t+=g)<.7);for(let x of n)Le.globalAlpha=1-x.t/.7,Vn(x.x,x.y,30+150*x.t,"#cfffff",4),Le.globalAlpha=1;Dt(0,0,720,88,"#071b2be8",0),Ct("\u990C \xD7 "+o,76,44,30,ds),Dt(142,33,295,22,"#425469"),Dt(142,33,Math.max(.1,e*2.95),22,e>30?"#6de6c4":Ks),Ct("\u30DD\u30A4",287,45,20,"#152942"),Ct(Math.max(0,Math.ceil(32-Xe))+" \u79D2",596,45,37),Dt(230,744,260,50,"#101728de",24),a.forEach((x,m)=>{Ei(258+m*84,768,14,Tn,[Ks,"#292336",ds][m],"#201721"),Ct(x,294+m*84,769,26)}),Xe>=32&&js()}return{draw:p,down:h,move:u,up:f,cancel(){t=null},result:()=>s+"\u5339\u3059\u304F\u3063\u305F\uFF01\u3000\u4E09\u8272\u63C3\u3044 "+l+"\u56DE"}}function OM(){let i=0,e=0,t=[],n=[],s=null,r=0,o=0,a=0,l=0,c=Vt?26:40,h=["#ef3858","#1976df","#159c69"],u=["\u82FA","\u30BD\u30FC\u30C0","\u62B9\u8336"];function f(){t=[],n=[],s=null;let m=Math.floor(Zs()*3);for(let d=0;d<3;d++)for(let y=0;y<4;y++){let b=227+y*88,_=360+(d-1)*(128+y*24)+Sn(y*2+i)*36;if(i===1&&([_,b]=[155+y*134,230+d*118+xi(y)*31]),i===2){let w=d*bc/3+y*.36;_=360+(85+y*51)*xi(w),b=362+(71+y*39)*Sn(w)}t.push({x:_,y:b,k:(d+m)%3})}}f();function p(m,d){if(!s||o)return;if(d<136||d>564||m<71||m>649){s=null;return}let y=Math.ceil(Ys(m-s.x,d-s.y)/10)||1;for(let b=1;b<=y;b++){let _=s.x+(m-s.x)*b/y,w=s.y+(d-s.y)*b/y;for(let S of t)S.done||Ys(S.x-_,S.y-w)>38||(S.k===e?(S.done=!0,vt++,++a===4&&(l++,vt+=3,ti(S.x,S.y,"\u3072\u3068\u7B46 +3")),ft(470+vt*12,.16,.05,690+vt*12)):S.hit||(a=0,S.hit=!0,r++,vt--,ti(S.x,S.y,"\u9055\u3046\u5473 \u22121",Ks),ft(165,.13,.06)))}Ys(s.x-m,s.y-d)>2&&(n.push({...s,u:m,v:d,k:e}),s={x:m,y:d}),t.every(b=>b.done)&&(o=.64,ti(360,330,"\u5B8C\u6210\uFF01"),ft(780,.38,.12,1560))}function g(m,d){if(d>660){e=Math.min(2,Math.max(0,Math.floor(m/240))),ft(540,.09,.05);return}a=0,s={x:m,y:d},p(m,d)}function x(m){o&&(o-=m,o<=0&&(o=0,i===2?js():(i++,f()))),Ro("#0c3853","#135d73");for(let d=0;d<8;d++)for(let y=0;y<7;y++)Vn(d*106+y%2*53,140+y*91,52,"#c9ffff13",4);Ct("\u6CE8\u6587 "+(i+1)+" / 3",157,58,36),Ct(Math.max(0,Math.ceil(c-Xe))+" \u79D2",578,58,36),_t(360,586,282,49,"#062c48"),_t(360,465,306,193,"#227698"),_t(360,376,307,244,"#edfaff");for(let d=0;d<130;d++){let y=d*2.4,b=Math.sqrt(d/130);_t(360+277*b*xi(y),373+216*b*Sn(y),24,18,d%2?"#d5f3ff":"#fbffff")}for(let d of n)Ta(d.x,d.y,d.u,d.v,h[d.k]+"a8",28);for(let d of t)_t(d.x,d.y,33,33,h[d.k]),Vn(d.x,d.y,33,"white",4),Ct(d.done?"\u2713":["\u82FA","\u30BD","\u8336"][d.k],d.x,d.y,31,"white");for(let d=0;d<3;d++)Dt(14+d*240,680,212,100,e===d?Tn:"#091f39",30),_t(57+d*240,730,19,19,h[d]),Ct(u[d],139+d*240,731,34,e===d?"#1e3441":Tn);Xe>=c&&(vt=Math.max(0,vt),js())}return{draw:x,down:g,move:p,up(){s=null},cancel(){s=null},result:()=>"\u3072\u3068\u7B46 "+l+"\u56DE\u3000\u5473\u306E\u9593\u9055\u3044 "+r+"\u56DE"}}function BM(){let i=[],e=-1,t=[0,0],n=0,s=0,r=["0.0.1.1.","0.1.0.1.","001.1.0.","1.001.1.","010.110.","1.0.011.","001.001.","1010101."],o=0,a=-1,l=Vt?.209:.254,c=1.8+64*l,h=Zs()<.5?1:0;for(let[p,g]of[...r.join("")].entries())(g!=="."||Vt&&p%5===1)&&i.push({t:1.8+p*l,k:(g==="."?p%2:Number(g))^h});function u(p){if(t[p]=.13,ft(p?430:160,.23,.18,p?175:45),Xe>=c){p!==a&&(a=p,o++,vt+=35,ti(360,445,"\u9023\u6253 \xD7 "+o));return}let g=i.find(m=>!m.done&&m.k===p&&Math.abs(m.t-Xe)<.168);if(!g){fs=0,vt=Math.max(0,vt-25),ti(180+p*360,540,"\u7A7A\u632F\u308A",Tn);return}g.done=!0,fs++,n=Math.max(n,fs);let x=Math.abs(g.t-Xe)<.089;x&&s++,vt+=(x?100:60)+Math.min(fs,20)*2,ti(180+360*p,544,x?"\u6975\uFF01":"\u826F",x?ds:Tn)}function f(p){Ro("#24132a","#612738");let g=Math.floor((Xe-1.8)/(l*2));g>=0&&g!==e&&(e=g,ft([392,440,523,587,659,587,523,440][g%8],.35,.042),ft(920,.09,.032));for(let x=0;x<2;x++){let m=180+x*360,d=x?s0:Ks;t[x]-=p,Dt(m-128,0,256,800,"#100e24a6",0);for(let y=0;y<6;y++)Ta(m-125,((Xe-1.8)*397+y*202+808)%1010,m+125,((Xe-1.8)*397+y*202+808)%1010,"#fff7d322",3);Vn(m,590,73,Tn,6),Vn(m,590,61,d,8),Dt(m-151,679,302,98,t[x]>0?Tn:d,36),Ct(x?"\u30AB\u30C3\u3000J":"\u30C9\u30F3\u3000F",m,729,38,"#26162a")}for(let x of i){if(x.done)continue;if(Xe>x.t+.168){x.done=!0,fs=0,ti(180+360*x.k,550,"\u60DC\u3057\u3044",Tn);continue}let m=590-(x.t-Xe)*397;if(m<-60)continue;let d=180+360*x.k;_t(d,m,43,43,x.k?s0:Ks),Vn(d,m,43,Tn,5),Ct(x.k?"\u53F3":"\u5DE6",d,m,29,"#271529")}Dt(243,18,234,62,"#201322e6"),Ct(fs+" \u9023\u6253",360,51,33,ds),Xe>=c&&(Dt(26,207,668,152,"#f9c053",24),Ct("\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",360,252,46,"#4e1622"),Ct(o+" \u6253\u3000\u3042\u3068 "+Math.max(0,c+3-Xe).toFixed(1)+" \u79D2",360,321,38,"#4e1622"),Xe>=c+3&&js())}return{draw:f,down:p=>u(p>=360?1:0),result:()=>"\u6975 "+s+"\u56DE\u3000\u6700\u9577 "+n+" \u9023\u6253\u3000\u4E71\u6253 "+o+"\u56DE"}}function zM(){let i=Array.from({length:9},(a,l)=>({x:144+l%3*216,y:218+Math.floor(l/3)*216,phase:0,heat:0})),e=0,t=0,n=0,s=Vt?.21:.35;function r(a,l){let c=i.find(h=>Ys(h.x-a,h.y-l)<102);if(c){if(c.phase===3){c.phase=0,c.heat=0,ft(125,.09,.09);return}if(c.phase&&c.heat<1){ti(c.x,c.y,"\u307E\u3060\uFF01",Tn);return}c.phase?c.heat>1+s&&(c.ideal=!1):c.ideal=!0,c.heat=0,++c.phase===3?(c.phase=0,t++,c.ideal&&n++,vt+=c.ideal?2:1,fs++,ti(c.x,c.y,c.ideal?"\u7D76\u54C1 +2":"\u713C\u3051\u305F +1"),ft(620,.2,.11,930)):(c.speed=(.33+Zs()*.15)*(1+Xe/100)*(Vt?1.33:1),ft(c.phase===1?210:440,.14,.09,153))}}function o(a){Ro("#512419","#221b1d"),Dt(18,110,684,650,"#282634",38),Ct("\u713C\u304D\u4E0A\u304C\u308A "+t+" \u500B",204,62,36),Ct(Math.max(0,Math.ceil(32-Xe))+" \u79D2",570,62,36);for(let l of i){let{x:c,y:h}=l;if(Ei(c,h,97,"#030409","#141015","#524340"),!l.phase){Ct("\uFF0B",c,h,56,"#baa486");continue}l.phase<3&&(l.heat+=a*l.speed)>1.83&&(l.phase=3,e++,fs=0,ti(c,h,"\u7126\u3052\u305F",Ks),ft(173,.26,.055,70));let u=l.heat>=1,f=l.phase===3;f?Ei(c,h,83,"#54312a","#341717","#170f13"):u?Ei(c,h,83,"#ffe28e","#e78321","#863215"):Ei(c,h,83,"#fffbce","#f8cc8c","#cd7f42");for(let p=0;p<14;p++)_t(c+Sn(p*8)*61,h+xi(p*17)*44,6,4,p%2?"#bd5428":"#648434",p);Vn(c,h,90,f?Ks:u?l.heat<=1+s?"#6dfed4":ds:Tn,9,f?1:u?Math.max(0,(1.83-l.heat)/.83):l.heat),Dt(c-62,h-25,124,50,"#281614cf",25),Ct(f?"\u6368\u3066\u308B":u?l.phase===1?"\u8FD4\u3059":"\u53D6\u308B":l.phase===1?"\u8868":"\u88CF",c,h,31,u?ds:Tn);for(let p=0;p<4;p++)_t(c+Sn(Xe*3+p*8)*42,h-43-(Xe*92+p*23)%87,9,19,"#fff4d62a")}Xe>=32&&js()}return{draw:o,down:r,result:()=>"\u5B8C\u6210 "+t+"\u500B\u3000\u7D76\u54C1 "+n+"\u500B\u3000\u7126\u3052 "+e+"\u500B"}}function kM(){let i=0,e={3:"\u30D1\u30EA\u30C3\u3002\u7518\u9178\u3063\u3071\u3044\u679C\u6C41\u304C\u5E83\u304C\u3063\u305F\u3002",5:"\u3075\u308F\u3063\u3068\u6EB6\u3051\u3066\u3001\u6307\u5148\u306B\u7802\u7CD6\u304C\u6B8B\u3063\u305F\u3002",6:"\u7126\u304C\u3057\u91A4\u6CB9\u306E\u9999\u308A\u304C\u9F3B\u306B\u629C\u3051\u305F\u3002",7:"\u30AB\u30E9\u30F3\u3002\u74F6\u306E\u4E2D\u3067\u30D3\u30FC\u7389\u304C\u9CF4\u3063\u305F\u3002"};function t(){Ro("#19172f","#8e3630");for(let s=0;s<32;s++)_t(s*79%728,80+s*157%668,8+s%6*6,8+s%6*6,"#ffb75c25");if(Le.save(),Le.translate(360,385+Sn(Xe*3)*9),Rt!==7&&Dt(-13,65,26,240,"#dfad69"),Le.beginPath(),Le.rect(-300,-320+i*185,600,550-i*185),Le.clip(),Rt===3)Ei(0,-11,185,"#ff9d67","#ed2821","#730c21"),_t(-76,-104,56,23,"#fff4d8cc",-.51),_t(-128,-54,10,15,"#ffea99");else if(Rt===5)for(let s=0;s<24;s++)Ei(Sn(s*4)*109,xi(s)*129-40,98,"#fff4ef","#ffc3cc","#eea5c7");else if(Rt===6)for(let s=-2;s<=2;s++)for(let r=0;r<10;r++)Ei(s*48,r*45-238,27,(s+r)%5?"#fff698":"#e0a451","#efaf15","#88380f");else Dt(-113,-99,226,301,"#64cccd",49),Dt(-48,-254,96,196,"#83e2dd"),_t(0,-90,111,67,"#64cccd"),Ei(0,-186,37,"#ffffff","#37adbe","#216583"),Dt(-70,-272,140,49,"#1b69a2"),Dt(-110,-25,220,130,"#fff5db"),Ct("\u30E9\u30E0\u30CD",0,42,48,"#185383"),Dt(-91,-98,17,232,"#ffffffaa");Le.restore(),Ct(i===3?"\u3054\u3061\u305D\u3046\u3055\u307E":Rt===7?"\u30BF\u30C3\u30D7\u3067\u98F2\u3080":"\u30BF\u30C3\u30D7\u3067\u3072\u3068\u53E3",360,742,35)}function n(){ft(Rt===7?1050:320,.16,.1,Rt===7?660:135),++i===3&&(ba.add(Rt),Xf("yoiSnacks",[...ba]),Ao.textContent=e[Rt],cn="eaten")}return{draw:t,down:n}}function Tc(i){Sa.draw(i);for(let e of Ma)e.t-=i,e.x+=e.vx*i,e.y+=e.vy*i,e.vy+=330*i,e.t>0&&_t(e.x,e.y,5,5,e.color);if(Ma=Ma.filter(e=>e.t>0),us&&(us.t-=i)>0){let e=Math.max(157,Math.min(563,us.x)),t=Math.max(60,us.y-90+us.t*36);Dt(e-153,t-30,306,60,"#0a1026e8",22),Ct(us.msg,e,t,31,us.color)}if(cn==="play"&&yc[Rt]){let e=vt+" / "+br()+" \u70B9\u3000\u3000\u6700\u9AD8 "+Mr+"\u70B9";Ao.textContent!==e&&(Ao.textContent=e)}}function l0(){let i=vt>=br(),e=vt>Mr;Dt(0,0,Yf,vc,"#09082383",0),Dt(72,201,576,398,"#261531",32),Dt(79,208,562,384,"#ffd184",29),Dt(83,212,554,376,"#fff1ce",26);for(let n=0;n<10;n++)for(let s=1;s<=4;s++)Le.beginPath(),Le.arc(96+n*59,578,s*7,wo,2*wo),Le.strokeStyle="#c3855566",Le.lineWidth=2,Le.stroke();let t="#452336";Ct(Vt?"\u4E0A\u3000\u7D1A\u3000\u306E\u3000\u8A18\u3000\u9332":"\u672C\u3000\u65E5\u3000\u306E\u3000\u8A18\u3000\u9332",360,276,31,t),Ta(143,315,577,315,"#be8a58",2),Ct(vt+" \u70B9",338,407,84,t),Ct(i?e?"\u81EA\u5DF1\u65B0\u8A18\u9332\uFF01":"\u304A\u898B\u4E8B\uFF01":"\u3042\u3068 "+(br()-vt)+" \u70B9\u3067"+(Vt?"\u7686\u4F1D":"\u796D\u308A\u5370"),360,507,34,"#963326"),i&&(Le.save(),Le.translate(559,374),Le.rotate(-.23),Vn(0,0,58,"#bb3722",6),Vn(0,0,50,"#bb3722",2),Ct(Vt?"\u7686\u4F1D":"\u5408\u683C",0,0,38,"#bb3722"),Le.restore())}function c0(i){if(cn!=="play"||!Ri)return;let e=Math.max(0,Math.min(.08,(i-Wf)/1e3));Wf=i,Xe+=e,Tc(e),cn==="end"&&l0(),cn==="play"&&(Sc=requestAnimationFrame(c0))}function h0(){cancelAnimationFrame(Sc),vt=fs=Xe=0,ps=us=null,Ma=[],Mr=Mc((Vt?"yoiHard":"yoiBest")+Rt,0),Sa=(yc[Rt]||kM)(),sn("rules").textContent=UM[Rt]||"\u5E97\u4E3B\u300C\u3044\u3089\u3063\u3057\u3083\u3044\u3001\u3072\u3068\u3064\u3069\u3046\u305E\uFF01\u300D"}function u0(){sn("mode").hidden=!0,cn!=="preview"&&h0(),cn="play",Eo.hidden=!0,Wf=performance.now(),Tc(0),Sc=requestAnimationFrame(c0)}function Zf(i,e){let t=Sr.getBoundingClientRect();Sa[i]?.((e.clientX-t.left)*Yf/t.width,(e.clientY-t.top)*vc/t.height),cn==="end"?l0():cn!=="play"&&Tc(0)}function VM(i){ps===i.pointerId&&(ps=null,cn==="play"&&Zf(i.type==="pointerup"?"up":"cancel",i))}function f0(i,e,t){Ri=!0,r0=t,Rt=i,sn("hud").hidden=!0,sn("overlay").hidden=!1,sn("title").textContent=e,Vt=!1,d0()}function d0(){if(sn("mode").hidden=!yc[Rt],sn("mode").textContent=Vt?"\u4E26\u306B\u623B\u3059":"\u4E0A\u7D1A\u306B\u6311\u6226",h0(),cn="preview",Tc(0),Eo.hidden=!1,Eo.textContent="\u904A\u3076",!yc[Rt]){Ao.textContent=ba.has(Rt)?"\u304A\u304B\u308F\u308A":"\u591C\u5E97\u306E\u5473\u898B",u0();return}Ao.textContent=(Vt?"\u4E0A\u7D1A\u3000":"\u4E26\u3000")+br()+"\u70B9\u3067"+(Vt?"\u7686\u4F1D":"\u796D\u308A\u5370")+"\u3000\u6700\u9AD8 "+Mr+"\u70B9"}var sn,Sr,Le,Ri,Cn,qs,yr,wo,Sn,xi,Ys,Zs,bc,Yf,vc,Tn,Ks,s0,ds,Ao,Eo,Rt,r0,Sc,cn,Xe,Wf,vt,fs,us,Ma,ps,Sa,Mr,Vt,yc,UM,NM,o0,br,ba,p0=Ot(()=>{af();i0();sn=i=>document.getElementById(i),Sr=sn("board"),Le=Sr.getContext("2d"),Ri=!1,Cn=new Set;try{for(let i of JSON.parse(localStorage.uribooStamps||"[]"))[0,1,2,4,12,13,14,15,16].includes(i)&&Cn.add(i)}catch{}yr=!0;sn("sound").onclick=()=>{yr=!yr,Cm(yr),sn("sound").textContent=yr?"\u97F3\u3000\u5165":"\u97F3\u3000\u5207",qs?.resume()};({PI:wo,sin:Sn,cos:xi,hypot:Ys,random:Zs}=Math),bc=2*wo,Yf=720,vc=800,Tn="#fff1c6",Ks="#f65040",s0="#49cedd",ds="#ffc153",Ao=sn("score"),Eo=sn("go"),Vt=!1;yc={0:FM,1:OM,2:BM,4:zM,12:ya,13:ya,14:ya,15:ya,16:ya},UM={16:"\u666F\u54C1\u3092\u30BF\u30C3\u30D7\u3002\u62BC\u3057\u305F\u307E\u307E\u52D5\u304B\u3057\u3066\u96E2\u3057\u3066\u3082OK\u3002\u771F\u3093\u4E2D\u306A\u3089\u4E00\u767A\u3001\u7AEF\u3067\u50BE\u3044\u305F\u3089\u6B21\u306E\u4E00\u56DE\u3067\u843D\u3061\u308B\uFF01",12:"\u4E0B\u306B\u5F15\u304D\u3001\u5DE6\u53F3\u3067\u65B9\u5411\u3092\u8ABF\u6574\u3002\u6C34\u8272\u306E\u8F2A\u304C\u7740\u5730\u70B9\u3002\u540C\u3058\u68D2\u306F\u4E00\u5EA6\u3060\u3051\u3002\u9023\u7D9A\u3067\u5165\u308C\u308B\u3068\u52A0\u70B9\uFF01",13:"\u98A8\u8239\u3092\u62BC\u3055\u3048\u3066\u4E0A\u306E\u6728\u67A0\u3078\u904B\u307C\u3046\u3002\u6025\u3050\u3068\u7CF8\u304C\u5207\u308C\u308B\u3002\u91D1\u306E\u8F2A\u306F4\u70B9\u3001\u307B\u304B\u306F1\u70B9\u3002",14:"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u96E2\u3059\u3068\u7389\u304C\u843D\u3061\u308B\u3002\u843D\u4E0B\u4E2D\u306F\u753B\u9762\u306E\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3057\u3066\u63FA\u3089\u305B\u308B\u30028\u70B9\u306E\u4F4D\u7F6E\u306F\u6BCE\u56DE\u5909\u5316\u3002",15:"\u540C\u3058\u5B57\u3092\u7E26\u6A2A\u306B3\u3064\u4EE5\u4E0A\u306A\u305E\u308B\u3002\u56DB\u89D2\u304F\u4E00\u5468\u3057\u3066\u6700\u521D\u306E\u7389\u306B\u623B\u308B\u3068\u3001\u540C\u3058\u5B57\u304C\u5168\u90E8\u6D88\u3048\u308B\uFF01",0:"\u30BF\u30C3\u30D7\u3067\u990C\u3002\u9577\u62BC\u3057\u3057\u3066\u7DD1\u306E\u8F2A\u3067\u96E2\u305D\u3046\u3002\u8D64\u30FB\u9ED2\u30FB\u91D1\u3092\u63C3\u3048\u308B\u305F\u3073\u306B3\u70B9\u8FFD\u52A0\u3002",1:"\u5473\u3092\u9078\u3073\u540C\u3058\u5370\u3092\u306A\u305E\u308B\u3002\u3072\u3068\u7B46\u30674\u500B\u3064\u306A\u3050\u3068\uFF0B3\u70B9\u3002\u5225\u306E\u5473\u306B\u89E6\u308C\u308B\u3068\u6E1B\u70B9\u3002",2:"\u8F2A\u3067\u8D64\u306F\u5DE6\u3001\u9752\u306F\u53F3\u3002PC\u306F F\u30FBJ\u3002\u91D1\u306E\u5E2F\u304C\u6765\u305F\u3089\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",4:"\u7A74\u306B\u6D41\u3057\u3001\u9EC4\u91D1\u8272\u3067\u8FD4\u3057\u3066\u53D6\u308B\u3002\u4E21\u9762\u3068\u3082\u7DD1\u306E\u76EE\u76DB\u308A\u3067\uFF0B1\u70B9\u3002\u7126\u3052\u305F\u3089\u6368\u3066\u3088\u3046\u3002"},NM={0:14,1:32,2:2300,4:13,12:13,13:20,14:22,15:79,16:22},o0={0:25,1:51,2:3850,4:24,12:23,13:39,14:32,15:100,16:35},br=()=>(Vt?o0:NM)[Rt];ba=new Set(Mc("yoiSnacks",[]));Sr.onpointerdown=i=>{cn!=="play"||ps!==null&&Rt!==2||(Rt!==2&&(ps=i.pointerId,Sr.setPointerCapture(ps)),Zf("down",i))};Sr.onpointermove=i=>{cn==="play"&&ps===i.pointerId&&Zf("move",i)};Sr.onpointerup=Sr.onpointercancel=VM;addEventListener("keydown",i=>{!i.repeat&&Ri&&cn==="play"&&Rt===2&&["KeyF","KeyJ"].includes(i.code)&&Sa.down(i.code==="KeyF"?150:570)});Eo.onclick=u0;sn("back").onclick=()=>{Ri=!1,cn="closed",ps=null,cancelAnimationFrame(Sc),sn("overlay").hidden=!0,sn("hud").hidden=!1,r0()};sn("mode").onclick=()=>{Vt=!Vt,d0()};document.addEventListener("visibilitychange",()=>{document.hidden?qs?.suspend():yr&&qs?.resume()})});var gb=W0(()=>{$u();um();gm();_m();wm();af();Fm();Bm();km();Hm();qm();Zm();fc();t0();nn();p0();var le=i=>document.getElementById(i),Nt=Math.PI,{sin:rt,cos:Yt}=Math,m0=72,Ut=()=>(m0=m0*16807%2147483647)/2147483647,Ln=new Rl({canvas:le("view"),antialias:!1}),mt=new fo,Ve=new zt(66,1,.047,235);function T0(){Ln.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(144e4/(innerWidth*innerHeight)))),Ln.setSize(innerWidth,innerHeight,!1),Ve.aspect=innerWidth/innerHeight,Ve.fov=Ve.aspect<.85?72:57,Ve.updateProjectionMatrix()}T0();addEventListener("resize",T0);mt.fog=new Cl(8807564,.0108);var rd=new ql(16770801,9864932,1.42);mt.add(rd);var ii=new vo(16760971,1.94);ii.position.set(-3,4,-4);mt.add(ii);Ln.shadowMap.enabled=!0;Ln.shadowMap.type=Kl;Ln.shadowMap.autoUpdate=!1;Ln.shadowMap.needsUpdate=!0;ii.position.set(-28,35,-17);ii.castShadow=!0;Object.assign(ii.shadow.camera,{left:-31,right:31,top:33,bottom:-33,near:1,far:105});ii.shadow.camera.updateProjectionMatrix();ii.shadow.mapSize.set(1536,1536);ii.shadow.normalBias=.025;ii.shadow.bias=-24e-5;function rn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Fl(n);return s.colorSpace=Pt,s.anisotropy=2,s}function HM(i,e,t){let n=i.createLinearGradient(0,0,0,e);for(let[s,r]of t)n.addColorStop(s,r);i.fillStyle=n,i.fillRect(0,0,i.canvas.width,e)}var w0=new an,Jf=new Mn(1,16,11),Io=new Kn(1,1,1,20),No=new Gt,Ci=new kt,GM=new lt,Ra=new Map,wa=new et,Ca=mt;function Tt(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){wa.position.set(n,s,r),wa.rotation.set(c,h,u,"YXZ"),wa.scale.set(o,a,l),wa.updateMatrix();let f=i.uuid+e.uuid+Ca.uuid;Ra.has(f)||Ra.set(f,{g:i,m:e,parent:Ca,list:[]}),Ra.get(f).list.push([wa.matrix.clone(),new be(t)])}var A0=(i,e,t,n,s,r,o,a,l,c,h=Ci)=>Tt(w0,h,i,e,t,n,s,r,o,a,l,c),In=(i,e,t,n,s,r,o,a=Ci)=>Tt(Jf,a,i,e,t,n,s,r,o),Js=(i,e,t,n,s,r,o,a)=>Tt(Io,Ci,i,e,t,n,s,r,s,o,0,a);function E0(i,e,t,n,s,r,o=0,a=0){Tt(No,new lt({map:i,side:Et,alphaTest:.4}),16777215,e,t,n,s,r,1,a,o)}var R0=new Us({map:rn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#ffb45bbb"),e.addColorStop(.28,"#ff632d44"),e.addColorStop(1,"#ef551100"),i.fillStyle=e,i.fillRect(0,0,128,128)}),blending:On,depthWrite:!1,transparent:!0});function Cr(i,e,t,n){let s=new Ki(R0);s.position.set(i,e,t),s.scale.setScalar(n),mt.add(s)}for(let i=-20;i<=22;i+=7)for(let e=-6;e<=6;e++)Cr(e*.85,3.59+e*e*.029,i,1.68);var Pa=rn(1024,1024,(i,e,t)=>{i.fillStyle="#242030",i.fillRect(0,0,e,t);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let o=r*128+s%2*64,a=s*64,l=40+Ut()*12;i.fillStyle="#95868a",i.beginPath(),i.roundRect(o+1,a+1,126,62,4),i.fill(),i.fillStyle="rgb("+l+","+(l+2)+","+(l+14)+")",i.beginPath(),i.roundRect(o+1,a+2,126,61,3),i.fill()}let n=i.getImageData(0,0,e,t);for(let s=0;s<n.data.length;s+=4){let r=Ut()*24-12;for(let o=0;o<3;o++)n.data[s+o]+=r}i.putImageData(n,0,0)});Pa.wrapS=Pa.wrapT=en;Pa.repeat.set(3,15);var WM=Sm(mt,Pa),XM=new lt({map:rn(512,512,(i,e,t)=>{let n=i.createRadialGradient(256,256,0,256,256,256);n.addColorStop(0,"#ff9b47bc"),n.addColorStop(.48,"#ff803a56"),n.addColorStop(1,"#ff742000"),i.fillStyle=n,i.fillRect(0,0,e,t),i.globalCompositeOperation="destination-out";for(let s=0;s<8e3;s++)i.fillStyle="rgba(0,0,0,"+Ut()*.55+")",i.fillRect(Ut()*e,Ut()*t,Ut()*35,2)}),transparent:!0,depthWrite:!1,blending:On});function $f(i,e,t,n){Tt(No,XM,5649702,i,.012,e,t,n,1,-Nt/2)}var qM=["\u5949\u7D0D","\u5BB5\u796D\u308A","\u7D0D\u6DBC"].map(i=>rn(128,448,e=>{e.textAlign="center",e.textBaseline="middle",e.fillStyle=e.strokeStyle="#ffedbf",e.lineWidth=4,e.beginPath(),e.arc(64,66,44,0,2*Nt),e.stroke(),e.font="bold 67px serif",e.fillText("\u796D",64,68),e.font="bold 96px serif",Array.from(i).forEach((t,n)=>e.fillText(t,64,265+(n-(i.length-1)/2)*109)),e.fillRect(10,428,108,4),e.fillRect(10,440,108,4)}));for(let i of[-1,1])for(let e=0;e<6;e++)E0(qM[(e+1+i)%3],i*3.224,2.17,e*6-15,.53,1.81,-i*Nt/2);var Dc=[],YM=[],Uc=["\u91D1\u9B5A\u3059\u304F\u3044","\u304B\u304D\u6C37","\u592A\u9F13\u904A\u3073","\u308A\u3093\u3054\u98F4","\u305F\u3053\u713C\u304D","\u7DBF\u3042\u3081","\u713C\u304D\u3082\u308D\u3053\u3057","\u30E9\u30E0\u30CD"],Nc=new lt({map:rn(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#0b0614ee"),e.addColorStop(.55,"#10081277"),e.addColorStop(1,"#16091300"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),C0=[],Lo=[],ZM=ic(mt,!0),Po=dm(rn),Co=pm(rn),KM=mm(),jM=new kt({side:Et,map:rn(64,256,i=>{i.fillStyle="#343044",i.fillRect(0,0,64,256),i.fillStyle="#fff5d5",i.fillRect(0,0,14,256),i.fillRect(55,0,3,256),i.fillStyle="#dbac63";for(let e=0;e<256;e+=14)i.fillRect(20,e,2,7)})}),g0=new kt({map:rn(512,64,i=>{i.fillStyle="#fff3d2",i.fillRect(0,0,512,64),i.fillStyle="#302d56";for(let e=0;e<512;e+=12)for(let t=6;t<64;t+=12)i.beginPath(),i.arc(e+(t%24===6?5:0),t,2.7,0,7),i.fill()})}),JM=new Kn(.143,.143,.035,40,1,!0),x0=new Mn(1,8,6);function I0(i){let e=new Fs(i.map(([n,s])=>new pe(n,s)),32),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=Math.atan2(t.getX(n),t.getZ(n)),r=t.getY(n),o=1+.047*rt(9*s+3*r)+.017*Yt(13*s-5*r);t.setXYZ(n,t.getX(n)*o,r,t.getZ(n)*o)}return e.computeVertexNormals(),e}var $M=I0([[.173,.17],[.206,.21],[.189,.66],[.194,.94],[.158,1.09],[.211,1.3],[.205,1.345],[.108,1.396],[.05,1.398]]),wc=I0([[.066,-.48],[.102,-.45],[.087,-.26],[.092,-.08],[.078,-.016],[.045,.014],[0,.02]]);function Cc(i,e,t,n=!1,s=!1,r=!1){let o=new pt;mt.add(o),Ca=o,o.position.set(i,0,e),o.rotation.y=t,Tt(No,Nc,16777215,0,.025,0,1.06,1.26,1,-Nt/2);let a=r?1849189:s?[2706793,7612465,2247243,3748692,2835292][Lo.length%5]:[3430017,6563668,3367774,11747927,4206926,12684669][Math.floor(Ut()*6)],l=s?15655099:Ut()>.5?15373874:11742764,c=Ut()>.5?16104080:13997426,h=Ut()>.5?2431522:5058598,u=(w,S,C)=>{let R=new pt;return R.position.set(w,S,C),o.add(R),Ca=R,R},f=Lo.length,p=Co[f%3===2?3:f%3],g=u(0,0,0),x=[],m=[];Tt($M,s||r?Co[3]:p,a,0,r?.62:0,0,1,r?.56:1,.69);for(let w of[-1,1])Tt(KM,jM,16777215,0,0,w===1?.008:0,w,1,1);Tt(Io,Co[2],l,0,.999,0,.211,.198,.155);for(let w of[.909,1.087])Tt(Io,Ci,16764807,0,w,0,.212,.006,.157);if(Tt(Io,Ci,16108932,0,.997,0,.214,.014,.161),In(16500087,0,.997,.163,.032,.019,.012),r)Tt(Io,Ci,16777215,0,1,.01,.207,.12,.152),Tt(Io,Ci,11675940,0,1,.01,.21,.045,.155);else if(s)A0(15458765,0,.822,.143,.326,.41,.021);else{for(let w of[-1,1])Tt(Jf,Co[2],l,w*.082,1.022,-.176,.112,.088,.061,.14,0,w*.39),Tt(wc,Co[2],l,w*.062,.99,-.189,.82,.49,.32,.13,0,w*.21);In(16756814,0,1,-.205,.051,.055,.046)}for(let w of[-1,1]){if(x.push(u(.177*w,1.319,0)),r)Tt(wc,Ci,a,0,0,0,1,.61,1.18,-.97,0,.024*w),Js(16313312,0,-.02,.258,.047,.25,.146),In(c,0,.107,.283,.055,.059,.05);else{Tt(wc,s?Co[3]:p,a,0,0,0,1,1,1.29,0,0,.084*w),In(c,w*.038,-.476,.036,.036,.054,.044);for(let S=0;S<4;S++)Tt(x0,Ci,c,w*.039,-.519,.009+S*.017,.012,.036-.004*Math.abs(S-1),.01,-.16,0,-w*.14);Tt(x0,Ci,c,w*.018,-.479,.076,.014,.034,.014,-.61,0,.35*w),!s&&w===1&&Lo.length%3===1&&(Js(12684626,.04,-.44,.11,.012,.18),In(16771524,.04,-.277,.11,.128,.127,.015),In(14563629,.04,-.277,.125,.073,.072,.009))}m.push(u(.083*w,.39,0)),r?(Js(1515576,0,.135,0,.081,.485),Js(15852248,0,-.19,0,.061,.243),Js(2503248,0,-.113,0,.067,.052)):Js(13736822,0,-.2,0,.048,.254),In(4532258,0,-.335,.026,.065,.031,.127),In(15719878,0,-.302,.03,.05,.029,.091)}let d=u(0,1.544,0);Js(c,0,-.132,0,.069,.125);let y=r||s&&f%3!==0?1:f%4===0?2:0,b=.93+.047*(f%4);Tt(Po.face,Po.faces[y===1?1:0],c,0,0,0,b,1,1),Tt(Po.hairGeo[y],Po.hairMat,h,0,0,0,b,1,1);for(let w of[-1,1])In(c,w*.114*b,-.015,.001,.019,.034,.022),In(12020308,w*.122*b,-.015,.016,.01,.022,.008),y!==1&&In(16767647,w*.121*b,-.052,.014,.008,.012,.008);if(r||s&&y===1){Tt(JM,g0,16777215,0,.069,-.013,b,1,1.173,.06,0,.038);for(let w of[-1,1])Tt(wc,g0,16777215,.062,.064,-.169,.197,.38,.08,.21,0,w*.46)}else if(y===0){Tt(Jf,Po.hairMat,h,0,.144,-.107,.084,.076,.094);for(let w=0;w<6;w++)In(16745572,.12,.101+.027*rt(w*1.047),.03+.027*Yt(w*1.047),.017,.018,.018);In(16435269,.137,.101,.03,.012,.012,.012)}o.scale.setScalar(s?.966+.023*(f%5):.88+Ut()*.14),r&&o.scale.setScalar(1);let _={carry:r,p:o,body:g,head:d,arms:x,legs:m,vendor:s,walk:n,pause:0,visit:0,speed:.58+.29*Ut(),dir:Yt(t),start:i,seed:Ut()*12};return Lo.push(_),n&&YM.push(_),Ca=mt,_}var QM=new Us({map:rn(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#ffedd6bb"),e.addColorStop(1,"#fff6f200"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1});function eb(i,e){for(let t of Lo){if(t.carry)continue;let{p:n,body:s,arms:r,legs:o,walk:a,vendor:l,speed:c,dir:h,start:u,head:f,seed:p}=t,g=rt(i*c*8.6+p);if(a){let m=n.position.z;t.pause=Math.max(0,t.pause-e),t.visit-=e,t.pause||((m>18&&h>0||m<-21&&h<0)&&(t.dir=-h),t.visit<0&&Math.abs(m)<17&&Math.abs(m-Math.round(m/6)*6)<.16&&(t.pause=1.85+p*.22,t.visit=12+p)),t.pause?g=0:n.position.z+=c*e*t.dir;let d=(t.pause?Math.sign(u)*Nt/2:t.dir>0?0:Nt)-n.rotation.y;n.rotation.y+=Math.atan2(rt(d),Yt(d))*Math.min(1,e*5);let y=n.position.z-yt.z,b=Math.sign(u),w=Math.abs(y)<1.55&&Math.abs(u-yt.x)<.56?(yt.x*b>1.32?.67:1.91)*b:t.pause?1.83*b:b*(t.dir>0?.97:1.59);n.position.x+=(w-n.position.x)*Math.min(1,e*4),s.position.y=.022*Math.abs(g),s.rotation.y=.09*g;for(let S=0;S<2;S++)o[S].rotation.x=(S?1:-1)*g*.36}if(n.visible=!a||Math.hypot(n.position.x-yt.x,n.position.z-yt.z)>.58,Dn.active&&!l&&(n.visible=!1),!l){let m=yt.x-Ve.position.x,d=yt.z-Ve.position.z,y=Jt.clamp(((n.position.x-Ve.position.x)*m+(n.position.z-Ve.position.z)*d)/(m*m+d*d+1e-4),0,1);Math.hypot(n.position.x-Ve.position.x-m*y,n.position.z-Ve.position.z-d*y)<.59&&(n.visible=!1)}let x=l&&Math.abs(n.position.z-yt.z)<2.45;if(f.rotation.y=x?Math.atan((yt.z-n.position.z)/(n.position.x-yt.x)):.25*rt(i*.76+p),f.rotation.x=l&&!x?.23+.06*rt(3*i+p):.043*rt(i*2+p),a||(s.position.y=.005*rt(i*2+p)),s.rotation.z=.014*rt(i*1.7+p),l){s.rotation.y=.13*rt(i*1.5+p);for(let m=0;m<2;m++)r[m].rotation.z=(m?-.16:.16)*(.74+.4*Yt(i*2+p)),r[m].position.z=(m?1:-1)*.033*rt(1.6*i+p)}f.position.y=1.544+s.position.y,r[0].rotation.x=l?-1.05+.26*rt(i*1.76+p):a?g*.29:-.41,r[1].rotation.x=l?-1.01+.17*Yt(i*1.76+p):a?-g*.29:-.52}for(let{sprite:t,x:n,z:s,k:r}of C0){let o=(i*.63+r*.317)%1;t.position.set(n+.116*rt(i*2+r),1.17+.81*o,s+.15*Yt(i+r)),t.scale.set(.082+.22*o,.16+.46*o,1),t.material.opacity=.109*rt(Nt*o)}ZM(i)}function P0(i,e,t){Dc.push({s:i,z:e,id:t});for(let n of[-1,1])Cr(i*2.54,1.87,e+n*1.99,1.8),Cr(i*3.72,1.95,e+n*1.27,2.7),$f(i*2.48,e+n*1.9,3.5,4);if(Tt(No,Nc,16777215,i*2.95,.02,e,1.9,6,1,-Nt/2),$f(i*2.9,e,6.5,6),Cc(i*4.47,e,-i*Nt/2,!1,!0),t===4||t===6)for(let n=0;n<14;n++){let s=new Ki(QM.clone());mt.add(s),C0.push({sprite:s,k:n,x:3.2*i,z:e+(Ut()-.5)*2})}}for(let i of[-1,1]){(i<0?[0,4,2,5,7,12]:[3,1,6,13,14,15]).forEach((e,t)=>P0(i,12-t*6,e));for(let e=0;e<6;e++)Cc(i*(1.05+e%2*.57),11-e*5.6,e%2?0:Nt,!0);for(let e=0;e<4;e++)Cc(i*2.12,6-e*6+Ut(),i*Nt/2)}P0(-1,17.38,16);var tb=hm(mt,Dc,rn,Nc);for(let i of[-22,20]){let e=i<0?1:-1;E0(rn(128,192,t=>{t.fillStyle="#ffe3a3",t.font="bold 72px serif",t.fillText("\u5949",28,80),t.fillText("\u7D0D",28,164)}),0,5.02,i+e*.24,.71,1,e>0?0:Nt)}for(let i=-4;i<=4;i++)Cr(i,3.65,-29.43,2);for(let i of[-1,1])for(let e of[-26,-23,18])e===18&&i<0||(Cr(i*3.55,1.82,e,3),$f(i*3.55,e,5,5));var Qs=Nm(mt,rn,Cr,ft),L0=[];for(let i of[-1,1])for(let e of[-1.98,-1.24,1.24,1.98]){let t=Cc(e,35,Nt/2,!1,!1,!0);L0.push({actor:t,offset:e,side:i})}var Ii,_0=-5,v0=-1,Li=!1,Uo=0,Ac=0;function nb(i){_0+=i;let e=_0,t=e*.075,n=15.87*rt(t),s=34.78+.056*rt(4*e),r=Yt(t)>0?1:-1,o=e*Nt/.48,a=.047*rt(2*o)+Ac*.105;Ac=Math.max(0,Ac-i*2.3),Ii.visible=!Dn.active,Ii.position.set(n,6+a,s),Ii.rotation.set(.046*rt(o),0,.018*Yt(o));for(let{actor:h,offset:u,side:f}of L0){let{p,body:g,arms:x,legs:m,head:d}=h;p.visible=Ii.visible,p.position.set(n+u,6,s+.676*f);let y=r*Nt/2;p.rotation.y+=(y-p.rotation.y)*Math.min(1,i*7);let b=rt(o+.2*u)*(.12+.35*Math.abs(Yt(t))),_=a+u*Ii.rotation.z-f*.49*Ii.rotation.x;g.position.y=_,d.position.y=1.544+_,d.rotation.y=.15*rt(o+u),d.rotation.x=.08*Yt(o);for(let w=0;w<2;w++){m[w].rotation.x=w?b:-b,x[w].position.y=1.339+_;let S=(w?1:-1)===f*r;x[w].rotation.x=S?0:1.38+.22*b,x[w].rotation.y=S?0:.16*(w?1:-1)}}let l=Math.floor(e/.48);if(l!==v0){v0=l;let h=Li?1:Math.max(0,1-Math.hypot(yt.x-n,yt.z-s)/15);Di&&!Dn.active&&!er&&h>.01&&(ft(l%2?161:108,.31,.15*h,49),l%4===0&&ft(1440,.53,.034*h,1430))}if(!Li)return;let c=Ve.aspect<.85?1.65:1;Uo===0&&Ve.position.set(n+3.95*c,8.54,s+3.54),Uo===1&&Ve.position.set(n+6.38*c,7.44,s+1.11),Uo===2&&Ve.position.set(n-5.52*c,12.51,s+6.85*c),Ve.lookAt(n,7.86,s)}var Tr=Xm({world:mt,texture:rn,gradient:HM,rand:Ut,box:A0,shape:Tt,ball:In,pole:Js,cube:w0,lit:GM,glow:Cr,flat:No}),Ec=new Map;for(let{g:i,m:e,parent:t,list:n}of Ra.values()){let s=i.uuid+e.uuid+(t===mt?"fixed":"live");Ec.has(s)||Ec.set(s,{g:i,m:e,instances:[]});let r=Ec.get(s).instances;for(let[o,a]of n)r.push({matrix:o,col:a,parent:t})}Ra.clear();var D0=[],y0=new Ne,Kf=new vn(new L,1.63),M0=new Zi;for(let{g:i,m:e,instances:t}of Ec.values()){let n=new yn(i,e,t.length);e.isMeshLambertMaterial&&(n.receiveShadow=!0),t[0].parent!==mt&&!e.transparent&&n.layers.enable(3),t.forEach(({matrix:s,col:r},o)=>{n.setMatrixAt(o,s),n.setColorAt(o,r)}),t[0].parent!==mt&&(D0.push({mesh:n,instances:t}),n.frustumCulled=!1,n.instanceMatrix.setUsage(qu),n.instanceColor.setUsage(qu)),mt.add(n)}function ib(){M0.setFromProjectionMatrix(y0.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse));for(let{p:i}of Lo)Kf.center.copy(i.position),Kf.center.y+=.86,i.userData.draw=i.visible&&M0.intersectsSphere(Kf),i.userData.draw&&i.updateMatrixWorld();for(let{mesh:i,instances:e}of D0){let t=0;for(let{matrix:n,parent:s,col:r}of e)!(s.parent===mt?s:s.parent).userData.draw||!s.visible||(i.setMatrixAt(t,y0.multiplyMatrices(s.matrixWorld,n)),i.setColorAt(t++,r));i.count=t,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}var jf=Array.from({length:6},()=>{let i=new st,e=new Float32Array(1080*3),t=new Float32Array(e.length);i.setAttribute("position",new Lt(e,3)),i.setAttribute("color",new Lt(t,3));let n=new Si(i,new gt({vertexColors:!0,transparent:!0,blending:On,depthWrite:!1,uniforms:{life:{value:0},pixels:{value:1}},vertexShader:`varying vec3 flame;uniform float life,pixels;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    float id=floor(float(gl_VertexID)/6.);
    float k=fract(id*.618034);
    float fade=1.-smoothstep(1.06+k*.82,2.14+.66*k,life);
    float spark=.74+.26*sin(life*21.+id*73.);
    flame=color*fade*spark+vec3(.72,.48,.22)*exp(-life*6.)*fade;
    gl_PointSize=clamp(pixels*(.23+.23*k)/max(1.,-p.z),2.2,13.);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 flame;
   void main(){
    vec2 q=gl_PointCoord-.5;
    float d=dot(q,q);
    gl_FragColor=vec4(flame*(1.6*exp(-64.*d)+.21*exp(-14.*d)),1.);
    #include <colorspace_fragment>
   }`}));return n.frustumCulled=!1,n.visible=!1,mt.add(n),{mesh:n,geo:i,pos:e,rgb:t,t:6}}),Ar=10,_i=0,Aa=0;function sb(i){if(Ar+=i,_i=Math.max(0,_i-i),Ar>(_i?_i<4?.43:.86:6.5)){Ar=0;let e=jf[Aa++%jf.length];e.mesh.position.set(_i?rt(Aa*2.4)*(ni?Math.min(11,Ve.aspect*12):15):Ut()*24-12,21+Ut()*9,-45),e.t=Di||ni?0:.81,e.radius=_i?6+Ut()*5:7,e.shape=_i&&Cn.size>=8&&Aa%2===0?3:Aa%3;let t=new be([16761941,16737692,6683391,11240703,16744504][Aa%5]);for(let n=0;n<180;n++){let s=n%6===0?new be(16772029):t;for(let r=0;r<6;r++)s.clone().multiplyScalar((1-r/6)**2).toArray(e.rgb,18*n+r*3)}e.geo.attributes.color.needsUpdate=!0,(Di||ni)&&!Ri&&Dm(e.mesh.position,Ve.position.distanceTo(e.mesh.position))}for(let e of jf)if(e.t+=i,e.mesh.visible=e.t<2.8,!!e.mesh.visible){for(let t=0;t<180;t++){let n=t/90-1,s=t*2.39996,r=Math.sqrt(1-n*n);for(let o=0;o<6;o++){let a=Math.max(0,e.t-o*.042),l=e.radius*(.935+.084*rt(87.43*t)+.032*Yt(t*33.1))*(1-Math.exp(-a*1.86))*(e.shape===1&&t%2?.59:1),c=t*18+o*3;if(e.shape===3){let h=l*(.74+.26*Yt(5*s));e.pos[c]=h*Yt(s),e.pos[c+1]=h*rt(s)-a*a*.69,e.pos[c+2]=0;continue}e.pos[c]=l*Yt(s)*(e.shape===2?1:r),e.pos[c+1]=(e.shape===2?rt(s):n)*l-a*a*1.02,e.pos[c+2]=e.shape===2?0:l*r*rt(s)}}e.mesh.material.uniforms.life.value=e.t,e.mesh.material.uniforms.pixels.value=Ln.domElement.height,e.geo.attributes.position.needsUpdate=!0}}var ms=Ym(mt,rn,Nc,Po),yt=ms.root.position;yt.set(0,12,50.61);var Di=!1,Xt=0,qt=-.207,Rc=0,Ic=0,Pc=0,Pn=null,Lc=null,Je=null,Fo=0,Er=0,Rr=0,Pi=!1,Hn=!1,Do=!1,b0=0;Ve.rotation.order="YXZ";var Gn=new Set,Qf=le("stick"),ed=le("view");function gs(i,e=3600){clearTimeout(b0),le("hint").textContent=i,le("hint").hidden=!1,b0=setTimeout(()=>le("hint").hidden=!0,e)}function U0(){if(!Di||Dn.active||Ri||xs.open)return;let i=le("hud").classList.toggle("clear");le("scenic").setAttribute("aria-pressed",String(i)),tr(),Gn.clear()}le("scenic").onclick=U0;function N0(){Pi=!Pi,le("lens").textContent=Pi?"\u8FFD\u5F93":"\u4E3B\u89B3",qt=Pi?0:-.154,Hn=!1}le("lens").onclick=N0;le("run").onclick=()=>{Do=!Do,le("run").textContent=Do?"\u6B69\u304F":"\u8D70\u308B",le("run").classList.toggle("fast",Do)};function F0(i){if(i.pointerId===Lc){let e=Qf.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,s=Math.max(34,Math.hypot(t,n));Ic=t/s,Pc=n/s,le("knob").style.transform="translate("+Ic*34+"px,"+Pc*34+"px)"}else if(Pn&&Pn.id===i.pointerId){if(!Pn.dragging&&Math.hypot(i.clientX-Pn.x,i.clientY-Pn.y)<6)return;Pn.dragging=!0,Xt-=(i.clientX-Pn.x)*.0054,qt=Jt.clamp(qt-(i.clientY-Pn.y)*.0045,-1.13,1.22),Hn=!0,Pn.x=i.clientX,Pn.y=i.clientY}}Qf.onpointerdown=i=>{Qf.setPointerCapture(i.pointerId),Lc=i.pointerId,F0(i)};ed.onpointerdown=i=>{Pn||(Qs.stop(),ed.setPointerCapture(i.pointerId),Pn={id:i.pointerId,x:i.clientX,y:i.clientY})};addEventListener("pointermove",F0);function tr(i){(!i||i.pointerId===Lc)&&(Lc=null,Ic=Pc=0,le("knob").style.transform=""),(!i||Pn?.id===i.pointerId)&&(Pn=null)}for(let i of["pointerup","pointercancel"])addEventListener(i,tr);addEventListener("blur",()=>{Gn.clear(),tr()});addEventListener("keydown",i=>{if(ni&&i.code==="Escape"){le("exitFilm").click();return}if(!(!Di||xs.open||Dn.active||wr.busy)){if(Li){i.code==="Escape"&&le("leaveParade").click(),i.code==="KeyP"&&wr.requestShot(),i.code==="Space"&&!i.repeat&&(i.preventDefault(),le("cheer").click());return}if(er){i.code==="Escape"&&le("bank").click(),i.code==="KeyP"&&wr.requestShot();return}if(Ri){i.code==="Escape"&&le("back").click();return}Gn.add(i.code),!i.repeat&&(i.code==="KeyE"&&Je&&le("action").click(),i.code==="KeyV"&&N0(),i.code==="KeyP"&&wr.requestShot(),i.code==="KeyT"&&le("clock").click(),i.code==="KeyH"&&U0(),i.code==="KeyM"&&le("place").click(),i.code==="KeyR"&&Ua())}});function Ua(){Qs.stop(),tr(),Pi=!1,le("lens").textContent="\u4E3B\u89B3",Xt=0,Hn=!1,qt=-.12}le("north").onclick=Ua;addEventListener("keyup",i=>Gn.delete(i.code));le("start").onclick=()=>{Di=!0,le("intro").hidden=!0,le("hud").hidden=!1,qf(),gs(matchMedia("(pointer:fine)").matches?"WASD \u79FB\u52D5\u3000Shift \u8D70\u308B\u3000\u30C9\u30E9\u30C3\u30B0 \u8996\u70B9\u3000E \u8ABF\u3079\u308B\u3000M \u5730\u56F3":"\u5DE6\u4E0B\u3067\u6B69\u304F\u3000\u53F3\u5074\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059",5500)};var ni=!1,vi=0,$s=0,er=!1,La=xm(()=>{Ar=9,_i=9},of);le("tour").onclick=()=>{qf(),Oo(),ni=!0,La.start(),le("intro").hidden=!0};le("exitFilm").onclick=()=>{ni=!1,La.stop(),Qs.stop(),Ua(),_i=0,$s=vi>.5?1:0,le("clock").textContent=$s?"\u5915\u3078":"\u591C\u3078",le("start").click()};var rb=new be(8807564),ob=new be(2369357),ab=new be(16760971),lb=new be(10270975);function Oo(){tr(),Gn.clear(),Er=Rr=0}var wr=Om(ed,ft,Oo);le("clock").onclick=()=>{$s=1-$s,le("clock").textContent=$s?"\u5915\u3078":"\u591C\u3078",gs($s?"\u591C\u306E\u5E33\u304C\u4E0B\u308A\u308B\u3002":"\u5915\u66AE\u308C\u306E\u753A\u3078\u3002",1900)};le("leaveParade").onclick=()=>{Oo(),Li=!1,le("parade").hidden=!0,le("hud").hidden=!1};le("cheer").onclick=()=>{Ac=1,ft(228,.23,.08,66),ft(1260,.52,.039,1310)};le("paradeShot").onclick=wr.requestShot;le("switchView").onclick=()=>{Uo=(Uo+1)%3};le("bank").onclick=()=>{Oo(),er=!1,le("watch").hidden=!0,le("hud").hidden=!1};function cb(i){vi+=($s-vi)*(1-Math.exp(-i*1.64)),rd.intensity=1.42-.71*vi,ii.color.copy(ab).lerp(lb,vi),ii.intensity=1.94-.97*vi,mt.fog.color.copy(rb).lerp(ob,vi),Ia.intensity=3.85+vi*1.35}var od=!1;try{od=localStorage.yoiRiver==="1"}catch{}le("action").onclick=()=>{if(Je){if(tr(),Gn.clear(),Er=Rr=0,le("hint").hidden=!0,Je.id===17){Li=!0,Uo=0,le("parade").hidden=!1,le("hud").hidden=!0;return}if(Je.id===18){Qs.call(),le("hint").hidden=!0,Xt=Nt,qt=-.25,Hn=!0;return}if(Je.id===19){Xt=Fo=Nt,Hn=!1,qt=-.12,gs("\u7AF9\u6797\u306E\u5148\u306B\u3001\u86CD\u306E\u6C60\u304C\u3042\u308A\u307E\u3059\u3002");return}if(Je.id===11||Je.id===9){let i=Je.id===11;wr.compose(i,e=>{if(i){od=er=!0;try{localStorage.yoiRiver="1"}catch{}Tr.river.launch(e),le("watch").hidden=!1,le("hud").hidden=!0,ft(880,1.8,.06,650)}else{k0(e),nr.visible=!0;try{localStorage.yoiWish="1"}catch{}yt.z=-24.69,yt.x=4.91,Xt=-Nt/2,qt=-.214,Hn=!0,Pi=!0,le("lens").textContent="\u8FFD\u5F93",gs("\u9858\u3044\u3092\u7D75\u99AC\u306B\u8A17\u3057\u305F\u3002",2300),ft(1180,.65,.085,790)}});return}if(Je.id===10){Xt=Nt/2,qt=-.39,Hn=!0,Pi=!0,le("lens").textContent="\u8FFD\u5F93",gs("\u3072\u3093\u3084\u308A\u3057\u305F\u6C34\u304C\u3001\u6307\u5148\u3092\u4F1D\u3063\u305F\u3002"),ft(380,.65,.085,1150);return}if(Je.id===8){Xt=0,qt=yt.z>30?.118:.66,Hn=!0,Ar=10,Cn.size>=4&&(_i=Cn.size>=8?36:18),ft(980,1.5,.07);return}f0(Je.id,Uc[Je.id],()=>{Gn.clear(),Cn.size>=4&&(Ar=5)})}};Object.assign(Uc,{16:"\u5C04\u7684",12:"\u8F2A\u6295\u3052",13:"\u30E8\u30FC\u30E8\u30FC\u91E3\u308A",14:"\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB",15:"\u82B1\u706B\u5408\u308F\u305B"});var O0=["\u990C\u3067\u96C6\u3081\u3066\u3001\u4E00\u6C17\u306B\u3059\u304F\u304A\u3046","\u4E09\u676F\u3001\u304D\u308C\u3044\u306B\u4ED5\u4E0A\u3052\u3066\u306D","\u592A\u9F13\u306E\u97F3\u306B\u5408\u308F\u305B\u3066\u304A\u3044\u3067","\u3071\u308A\u3063\u3068\u3001\u3072\u3068\u53E3\u3069\u3046\u305E","\u713C\u304D\u305F\u3066\u304C\u4E00\u756A\u3060\u3088","\u3075\u308F\u3075\u308F\u3001\u3067\u304D\u305F\u3066\u3060\u3088","\u91A4\u6CB9\u306E\u7126\u3052\u305F\u3044\u3044\u5302\u3044","\u51B7\u3048\u3066\u308B\u3088\u3001\u4E00\u672C\u3069\u3046\u305E"];Object.assign(O0,{16:"\u91D1\u306E\u3060\u308B\u307E\u306F\u4E94\u70B9\u3060\u3088",12:"\u52D5\u304F\u7684\u3092\u72D9\u3063\u3066\u4E03\u6295\u52DD\u8CA0",13:"\u7D19\u3072\u3082\u304C\u5207\u308C\u306A\u3044\u3088\u3046\u306B\u306D",14:"\u771F\u3093\u4E2D\u306B\u843D\u3061\u305F\u3089\u516B\u70B9\u3060\u3088",15:"\u56DB\u89D2\u304F\u3064\u306A\u3044\u3067\u4E00\u6589\u958B\u82B1"});var Da="",xs=le("book");le("place").onclick=()=>{tr(),Gn.clear(),Er=Rr=0,le("list").replaceChildren();let i=yt,e=(t,n,s)=>{let r=document.createElement("div");return r.textContent=(n?"\u6E08\u3000":"\u25CB\u3000")+t+"\u3000"+s,n&&(r.className="collected"),le("list").appendChild(r),r};for(let t of[16,12,13,14,15,0,1,2,4,3,5,6,7]){let n=Dc.filter(c=>c.id===t).sort((c,h)=>Math.abs(c.z-i.z)-Math.abs(h.z-i.z))[0],s=n.z-i.z,r=Cn.has(t)||ba.has(t),o=document.createElement("button");o.className="shopLink"+(r?" collected":"");let a=document.createElement("b"),l=document.createElement("span");a.textContent=(r?"\u6E08\u3000":"")+Uc[t],l.textContent=(n.s<0?"\u897F":"\u6771")+Math.round(Math.hypot(n.s*2.76-i.x,s))+"m\u3000"+([3,5,6,7].includes(t)?"\u5473\u898B":a0(t))+" \u3009",o.append(a,l),o.onclick=()=>{xs.close(),Oo(),yt.set(n.s*.84,0,n.z),Fo=Xt=-n.s*Nt/2,Hn=!1,qt=-.09,Je=n,le("hud").classList.remove("clear"),le("action").click()},le("list").appendChild(o)}e("\u706F\u7C60\u6D41\u3057",od,"\u6A4B\u306E\u897F\u7AEF"),e("\u7D75\u99AC",nr.visible,"\u5883\u5185\u306E\u6771"),xs.showModal()};le("arcades").onclick=()=>{Di||le("start").click(),le("place").click()};function B0(i,e,t){xs.close(),Oo(),le("hud").classList.remove("clear"),yt.set(i,as(e,i),e),ms.root.rotation.y=Xt=Fo=t,Hn=!1,qt=-.12,Je=null,le("hint").hidden=!0,Da=""}le("toGrove").onclick=()=>B0(0,57.8,Nt);le("toBridge").onclick=()=>{B0(0,36.94,0),Je={id:17},le("action").click()};le("closeBook").onclick=()=>xs.close();var Dn=zm(mt,R0,ft);function hb(){Di||le("start").click(),le("hud").classList.remove("clear"),Gn.clear(),tr(),Ua(),Pi=!1,Do=!1,le("run").classList.remove("fast"),le("run").textContent="\u8D70\u308B",le("lens").textContent="\u4E3B\u89B3",yt.set(0,12,50.61),Fo=Er=Rr=0,ms.root.rotation.y=0,qt=-.27,le("feedback").getAnimations().forEach(i=>i.cancel()),le("hud").hidden=!0,le("hint").hidden=!0,xs.open&&xs.close(),Dn.start()}le("challenge").onclick=le("again").onclick=le("raceBook").onclick=hb;le("stop").onclick=le("free").onclick=()=>{Dn.stop(),le("hud").hidden=!1,Ua(),Gn.clear(),Da=""};function ub(i){let e=p=>+Gn.has(p);Xt+=i*1.93*(e("ArrowLeft")-e("ArrowRight"));let t=Ic+e("KeyD")-e("KeyA"),n=Pc+e("KeyS")+e("ArrowDown")-e("KeyW")-e("ArrowUp"),s=(Do||e("ShiftLeft")||e("ShiftRight")?5.48:2.86)/Math.max(1,Math.hypot(t,n)),r=1-Math.exp(-i*13);Er+=((t*Yt(Xt)+n*rt(Xt))*s-Er)*r,Rr+=((n*Yt(Xt)-t*rt(Xt))*s-Rr)*r;let o=yt,a=o.x,l=o.z;Um(o,Er*i,Rr*i);let c=Math.hypot(a-o.x,l-o.z);c>.001&&(Fo=Math.atan2(a-o.x,l-o.z));let h=Rc;Rc+=c*4.9,Math.floor(h/Nt)!==Math.floor(Rc/Nt)&&Pm(o),Je=null;let u=4;for(let p of Dc){let g=p.s*2.76-o.x,x=p.z-o.z,m=Math.hypot(g,x),d=(-g*rt(Xt)-x*Yt(Xt))/m;m<3.6&&Math.abs(x)<2.67&&d>-.16&&m-d<u&&(Je=p,u=m-d)}o.z<-23&&(Je={id:o.x>4?9:o.x<-4?10:8}),o.z>50.3&&o.z<56&&(Je={id:8}),o.z>=56&&o.z<59.9&&Yt(Xt)>0&&(Je={id:19}),o.z>72.1&&(Je={id:18}),o.z>34&&o.z<38&&(Je={id:17}),o.x<-19.5&&(Je={id:11}),o.x>18.5&&(Je={id:2});let f=o.z>72.1?"\u86CD\u306E\u6C60":o.z>59.9?"\u98A8\u9234\u306E\u5C0F\u5F84":o.z>50?"\u6708\u898B\u53F0":o.x<-19?"\u706F\u7C60\u6CB3\u5CB8":o.x>19?"\u6AD3\u5E83\u5834":o.z>33.94&&o.z<38.06?"\u6731\u306E\u6A4B":o.z>21?"\u6708\u898B\u5742":o.z<-21?"\u5883\u5185":o.z<-9?"\u9CE5\u5C45\u524D":o.z<7?"\u591C\u5E97\u901A\u308A":"\u8868\u53C2\u9053";if(Da!==f&&(Da=f,f==="\u98A8\u9234\u306E\u5C0F\u5F84"&&gs("\u98A8\u9234\u306E\u97F3\u3092\u305F\u3069\u3063\u3066\u3001\u5965\u306E\u6C60\u3078\u3002"),f==="\u86CD\u306E\u6C60"&&gs("\u8DB3\u3092\u6B62\u3081\u3066\u3001\u86CD\u3092\u547C\u3093\u3067\u307F\u3088\u3046\u3002"),f==="\u6731\u306E\u6A4B"&&gs("\u2190 \u706F\u7C60\u6D41\u3057\u3000\u3000\u2191 \u591C\u5E97\u901A\u308A\u3000\u3000\u592A\u9F13\u6AD3 \u2192",5100),f==="\u8868\u53C2\u9053"&&gs("\u884C\u304D\u305F\u3044\u5C4B\u53F0\u306E\u65B9\u3092\u5411\u304F\u3068\u3001\u5E97\u306B\u5165\u308C\u307E\u3059\u3002")),le("where").textContent=f,le("count").textContent="\u796D\u308A\u5E33\u3000"+Cn.size+" / 9",le("action").hidden=!Je,Je){let p=Je.id===17?"\u795E\u8F3F\u3092\u8FFD\u3046":Je.id===18?"\u86CD\u3092\u547C\u3076":Je.id===19?"\u7AF9\u6797\u3092\u5411\u304F":Je.id===11?"\u706F\u7C60\u3092\u6D41\u3059":Je.id===9?"\u7D75\u99AC\u3092\u5949\u7D0D":Je.id===10?"\u624B\u3092\u6E05\u3081\u308B":Je.id===8?Cn.size>=8?"\u82B1\u706B\u5927\u4F1A\u3092\u59CB\u3081\u308B":Cn.size>=4?"\u5927\u82B1\u706B\u3092\u4E0A\u3052\u308B":"\u82B1\u706B\u3092\u773A\u3081\u308B":Uc[Je.id]+"\u3000\u3009",g=O0[Je.id]||"";le("action").dataset.call!==g&&(le("action").dataset.call=g),le("action").textContent!==p&&(le("action").textContent=p)}return c/Math.max(.001,i)}function fb(i,e,t){let n=yt,s=as(n.z,n.x);if(!Hn){let u=uc(n.z,n.x),f=Di?Pi?u?-.29:0:u?-.375:n.z>50?-.25:-.135:-.207;qt+=(f-qt)*(1-Math.exp(-i*4))}let r=qt>.31,a=Pi||r?0:n.z>=59?2.05:n.z>21?4.56:3.61,l=Yt(Xt),c=rt(Xt);for(let u=.18;u<a;u+=.16)if(!hc(n.x+c*u,n.z+l*u)){a=u-.13;break}a<1.56&&(a=0);let h=s+(Dn.active?1.47:1.17)-(a?a*Math.tan(qt):-.51);Ve.position.set(n.x+a*c,Math.max(h,as(n.z+a*l,n.x+a*c)+1.01)+(a?0:.018*rt(Rc)),n.z+a*l),Ve.rotation.set(qt,Xt,0,"YXZ"),ms.root.visible=a>1,ms.update(e,i,t,Fo,uc(n.z,n.x)),nb(i),Li&&(ms.root.visible=!1),ni&&(La.tick(Ve,i),ms.root.visible=!1,vi=$s=La.night),Qs.tick(i,ni?Ve.position:n,vi),n.z>72.1&&(t>.14||Gn.has("ArrowLeft")||Gn.has("ArrowRight"))&&Qs.stop(),!Li&&!ni&&Qs.follow(Ve,n)&&(ms.root.visible=!1),cb(i),Tr.tick(e,Ve,i,vi),er&&Tr.river.finished&&le("bank").click(),er&&(ms.root.visible=!1,Tr.river.watch(Ve),Tr.sky.position.copy(Ve.position))}var db=Vm(Ln),S0=performance.now(),Ea=0;function z0(i){let e=Math.min(ni?.5:.1,Math.max(0,(i-S0)/1e3));if(S0=i,ni&&La.done&&le("exitFilm").click(),!Ri&&e>.045?Ea++:Ea=Math.max(0,Ea-1),Ea>25&&Ln.getPixelRatio()>.83&&(Ln.setPixelRatio(Math.max(.82,Ln.getPixelRatio()*.79)),Ea=0),!Ri&&!xs.open&&!le("compose").open&&!le("print").open){let t=Dn.done,n=Dn.active?Dn.update(yt,e):Di&&!er&&!Li?ub(e):0;Dn.active&&(Dn.done?t||(of(),Ar=12,_i=18,qt=.71,Hn=!0):(qt+=(-.28-(uc(yt.z)?.23:0)-qt)*Math.min(1,5*e),Hn=!0)),fb(e,i/1e3,n||0),Ve.updateMatrixWorld(),Im(Ve,Dn.done),eb(i/1e3,e),Li?Ia.position.set(Ii.position.x+1,8.4,36.38):ni?Ia.position.set(Ve.position.x,Ve.position.y+1.1,Ve.position.z-.8):Ia.position.set(yt.x,yt.y+2.39,yt.z-.9),tb(Ve);let s=Ve.position.x<0?-1:1,r=s<0&&Ve.position.z>14.7?17.38:Math.round(Ve.position.z/6)*6;id.position.set(s*3.34,2.25,r),id.intensity=r>=-18&&r<=17.38?3.8*(1-Jt.smoothstep(Math.abs(r-Ve.position.z),1.54,2.67))*Jt.smoothstep(Math.abs(Ve.position.x),.26,1.6):0,ib(),sb(e),WM(Ln,Ve,i/1e3),Tr.river.reflect(Ln,Ve),Qs.reflect(Ln,Ve),db(mt,Ve),wr.afterRender(Li?"\u795E\u8F3F\u6E21\u5FA1":er?"\u706F\u7C60\u6D41\u3057":Da)}requestAnimationFrame(z0)}var td=rn(256,256,i=>{i.fillStyle="#eacdb2",i.fillRect(0,0,256,256);for(let e=0;e<3400;e++)i.fillStyle=Ut()<.52?"#47221c36":"#ffdfb82b",i.fillRect(Ut()*256,Ut()*256,Ut()*72,1+Ut()*2)});td.wrapS=td.wrapT=en;var nd=rn(512,256,i=>{let e=103,t=()=>(e=e*16807%2147483647)/2147483647;i.fillStyle="#6f625e",i.fillRect(0,0,512,256);for(let n=0;n<6e4;n++){let s=1+Math.pow(1-n/6e4,11)*22;i.fillStyle=t()<.5?"#b8b3a525":"#161e282c",i.fillRect(512*t(),256*t(),s*1.5,s)}});nd.wrapS=nd.wrapT=en;function pb(i,e,t,n){if(n.startsWith("Kawadoko")&&["Andesite","Granite"].includes(e.name)){let s=i.getAttribute("position"),r=[],o=[];for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=Jt.smoothstep(c,.48,.85);r.push(l*.48,c),o.push(.24+.43*h,.38+.32*h,.44+.28*h)}i.setAttribute("uv",new Fe(r,2)),i.setAttribute("color",new Fe(o,3)),t.color.set(16777215),t.map=nd,t.vertexColors=!0;return}if(e.name==="Andesite"||e.name==="Deck"){let s=i.getAttribute("position"),r=[];for(let a=0;a<s.count;a++)r.push(s.getX(a)/5,s.getZ(a)/5+s.getY(a)*.1);let o=Pa.clone();o.repeat.set(1,1),o.needsUpdate=!0,i.setAttribute("uv",new Fe(r,2)),t.map=o,t.color.set(16772590)}if(["Cedar","Cypress","Hinoki","Shimenawa"].includes(e.name)){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o);r.push(l*.26+c*.43,a*2+l*.15+.04*rt(c*10+l*4))}i.setAttribute("uv",new Fe(r,2)),t.map=td}if(e.name==="Washi"||e.name==="Beni"){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),l=Math.max(0,1-19*a*a);r.push(.38+.62*l,.24+.76*l,.19+.81*l)}i.setAttribute("color",new Fe(r,3)),t.vertexColors=!0}}var id=new ns(16768689,0,4,1.8);mt.add(id);var Ia=new ns(16749128,3.85,5.9,1.6);mt.add(Ia);var sd=rn(512,300,()=>{});function k0(i){let e=sd.image.getContext("2d");e.fillStyle="#eab06a",e.fillRect(0,0,512,300),e.strokeStyle="#813722",e.lineWidth=6,e.strokeRect(12,12,488,276),e.font="bold 54px serif",e.fillStyle="#361d15",e.textAlign="center";let t=Array.from(i);e.fillText(t.slice(0,6).join(""),256,t.length>6?132:170,458),t.length>6&&e.fillText(t.slice(6).join(""),256,209,458),sd.needsUpdate=!0}k0("\u5949 \u7D0D");var nr=new Ze(No,new lt({map:sd}));nr.position.set(6.25,1.38,-24.688);nr.rotation.y=-Nt/2;nr.scale.set(.402,.236,1);nr.visible=!1;try{nr.visible=!!localStorage.yoiWish}catch{}mt.add(nr);async function mb(){le("progress").value=18;let{scene:i}=await new gc().loadAsync("sando.glb?v=9",t=>{le("progress").value=18+Math.min(70,t.loaded/(t.total||2560376)*70)});Ii=i.getObjectByName("Mikoshi"),mt.add(Ii);for(let t of[rd,ii,Tr.sky])t.layers.enable(1),t.layers.enable(2),t.layers.enable(3);Ii.traverse(t=>t.layers.enable(1));let e=new Map;i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,s=t.material;if(!(cm(t.name)||t.name.startsWith("Kingyo_Minamo"))){if(!e.has(n)){let r=s.emissiveIntensity,o=new kt({color:s.color,map:s.map,side:s.side,emissive:s.emissive,emissiveMap:s.emissiveMap,emissiveIntensity:r});pb(n,s,o,t.name),Tm(o,s.name,t.name),o.map&&(o.map.anisotropy=4),e.set(n,{m:o,matrices:[],street:Math.abs(t.matrixWorld.elements[14])<32||t.name.startsWith("Chochin"),pond:/^(Bamboo|HotaruIke|Andon)/.test(t.name),reflective:/^(Kawadoko|Machiya|Chochin|Taikobashi|Hashi|Crossing|Tsukimi|Yagura|Andon)/.test(t.name)})}e.get(n).matrices.push(t.matrixWorld)}});for(let[t,{m:n,matrices:s,reflective:r,pond:o,street:a}]of e){let l=new yn(t,n,s.length);l.castShadow=!n.emissive.getHex(),l.receiveShadow=!0,a&&l.layers.enable(3),r&&l.layers.enable(1),o&&l.layers.enable(2),s.forEach((c,h)=>l.setMatrixAt(h,c)),mt.add(l)}le("progress").value=95,z0(performance.now()),le("progress").value=100,le("start").textContent="\u796D\u308A\u3078\u884C\u304F\u3000\u2192",le("start").disabled=le("challenge").disabled=le("arcades").disabled=le("tour").disabled=!1,document.body.classList.add("ready")}rf();mb().catch(i=>{console.error(i),le("loading").hidden=!0,le("start").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u518D\u8A66\u884C",le("start").onclick=()=>location.reload(),le("start").disabled=!1})});gb();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
