(()=>{var Lt=(i,e)=>()=>(i&&(e=i(i=0)),e);var _g=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function ax(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function lx(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function cx(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function hx(i,e=1){return e-Math.abs(cf(i,e*2)-e)}function ux(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function px(i,e){return i+Math.random()*(e-i)}function mx(i){return i*(.5-Math.random())}function gx(i){i!==void 0&&(Xd=i);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xx(i){return i*ca}function _x(i){return i*xo}function vx(i){return(i&i-1)===0&&i!==0}function yx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function mm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sx(){let i=ga("canvas");return i.style.display="block",i}function oa(i){i in qd||(qd[i]=!0,console.warn(i))}function wx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Tx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ax(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ao(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ih(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fr.fromArray(i,r);let a=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=e.dot(fr),c=t.dot(fr),h=n.dot(fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Bx(i,e,t,n,s,r,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ll);return c<t.near||c>t.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let h=Bx(i,e,t,n,sl,rl,ol,cp);if(h){let u=new P;Ds.getBarycoord(cp,sl,rl,ol,u),s&&(h.uv=Ds.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=Ds.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Ds.getNormal(sl,rl,ol,f.normal),h.face=f,h.barycoord=u}return h}function vo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=vo(i[t]);for(let s in n)e[s]=n[s]}return e}function zx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}function _m(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Av(i,e,t,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function x(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function g(M){let b=!1,_=x(M);_===null?p(a,l):_&&_.isColor&&(p(_,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let _=x(b);_&&(_.isCubeTexture||_.mapping===ac)?(h===void 0&&(h=new Ke(new cn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:vo(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mr.copy(b.backgroundRotation),mr.x*=-1,mr.y*=-1,mr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(mr)),h.material.toneMapped=Je.getTransfer(_.colorSpace)!==_t,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ke(new Ht(2,2),new yt({name:"BackgroundMaterial",uniforms:vo(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Je.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(ul,xm(i)),n.buffers.color.setClear(ul.r,ul.g,ul.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m}}function Ev(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,A,I,U,k){let Q=!1,J=u(U,I,A);r!==J&&(r=J,c(r.object)),Q=d(v,U,I,k),Q&&x(v,U,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,_(v,A,I,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,A,I){let U=I.wireframe===!0,k=n[v.id];k===void 0&&(k={},n[v.id]=k);let Q=k[A.id];Q===void 0&&(Q={},k[A.id]=Q);let J=Q[U];return J===void 0&&(J=f(l()),Q[U]=J),J}function f(v){let A=[],I=[],U=[];for(let k=0;k<t;k++)A[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,A,I,U){let k=r.attributes,Q=A.attributes,J=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let se=k[G],ie=Q[G];if(ie===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),se===void 0||se.attribute!==ie||ie&&se.data!==ie.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function x(v,A,I,U){let k={},Q=A.attributes,J=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let se=Q[G];se===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));let ie={};ie.attribute=se,se&&se.data&&(ie.data=se.data),k[G]=ie,J++}r.attributes=k,r.attributesNum=J,r.index=U}function g(){let v=r.newAttributes;for(let A=0,I=v.length;A<I;A++)v[A]=0}function m(v){p(v,0)}function p(v,A){let I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),k[v]!==A&&(i.vertexAttribDivisor(v,A),k[v]=A)}function M(){let v=r.newAttributes,A=r.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==v[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function b(v,A,I,U,k,Q,J){J===!0?i.vertexAttribIPointer(v,A,I,k,Q):i.vertexAttribPointer(v,A,I,U,k,Q)}function _(v,A,I,U){g();let k=U.attributes,Q=I.getAttributes(),J=A.defaultAttributeValues;for(let q in Q){let G=Q[q];if(G.location>=0){let F=k[q];if(F===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(F=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(F=v.instanceColor)),F!==void 0){let se=F.normalized,ie=F.itemSize,Y=e.get(F);if(Y===void 0)continue;let V=Y.buffer,N=Y.type,W=Y.bytesPerElement,j=N===i.INT||N===i.UNSIGNED_INT||F.gpuType===tf;if(F.isInterleavedBufferAttribute){let L=F.data,O=L.stride,H=F.offset;if(L.isInstancedInterleavedBuffer){for(let z=0;z<G.locationSize;z++)p(G.location+z,L.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let z=0;z<G.locationSize;z++)m(G.location+z);i.bindBuffer(i.ARRAY_BUFFER,V);for(let z=0;z<G.locationSize;z++)b(G.location+z,ie/G.locationSize,N,se,O*W,(H+ie/G.locationSize*z)*W,j)}else{if(F.isInstancedBufferAttribute){for(let L=0;L<G.locationSize;L++)p(G.location+L,F.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let L=0;L<G.locationSize;L++)m(G.location+L);i.bindBuffer(i.ARRAY_BUFFER,V);for(let L=0;L<G.locationSize;L++)b(G.location+L,ie/G.locationSize,N,se,ie*W,ie/G.locationSize*L*W,j)}}else if(J!==void 0){let se=J[q];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(G.location,se);break;case 3:i.vertexAttrib3fv(G.location,se);break;case 4:i.vertexAttrib4fv(G.location,se);break;default:i.vertexAttrib1fv(G.location,se)}}}}M()}function T(){R();for(let v in n){let A=n[v];for(let I in A){let U=A[I];for(let k in U)h(U[k].object),delete U[k];delete A[I]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let I in A){let U=A[I];for(let k in U)h(U[k].object),delete U[k];delete A[I]}delete n[v.id]}function w(v){for(let A in n){let I=n[A];if(I[v.id]===void 0)continue;let U=I[v.id];for(let k in U)h(U[k].object),delete U[k];delete I[v.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Rv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Jn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===Ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ji&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pi&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:T,maxSamples:S}}function Iv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fi,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,_=p.clippingState||null;l.value=_,_=h(x,f,b,d);for(let T=0;T!==b;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=d+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=d;b!==g;++b,_+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Pv(i){let e=new WeakMap;function t(o,a){return a===Wh?o.mapping=ho:a===Xh&&(o.mapping=uo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wh||a===Xh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Su(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Lv(i){let e=[],t=[],n=[],s=i,r=i-ro+1+fp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ro?l=fp[o-i+ro-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,m=2,p=1,M=new Float32Array(g*x*d),b=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,R=S>2?0:-1,y=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];M.set(y,g*x*S),b.set(f,m*x*S);let v=[S,S,S,S,S,S];_.set(v,p*x*S)}let T=new $e;T.setAttribute("position",new Ut(M,g)),T.setAttribute("uv",new Ut(b,m)),T.setAttribute("faceIndex",new Ut(_,p)),e.push(T),s>ro&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mp(i,e,t){let n=new In(i,e,t);return n.texture.mapping=ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Dv(i,e,t){let n=new Float32Array(vr),s=new P(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function gp(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function xp(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ns,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function Uv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wh||l===Xh,h=l===ho||l===uo;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Bl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Bl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let g=f.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)e.update(f[x],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let x in d){let g=d[x];for(let m=0,p=g.length;m<p;m++)e.update(g[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,x=u.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let b=0,_=M.length;b<_;b+=3){let T=M[b+0],S=M[b+1],w=M[b+2];f.push(T,S,S,w,w,T)}}else if(x!==void 0){let M=x.array;g=x.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let T=b+0,S=b+1,w=b+2;f.push(T,S,S,w,w,T)}}else return;let m=new(mm(f)?Nl:Ul)(f,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ov(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),t.update(d,n,x))}function h(f,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function u(f,d,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,x);let p=0;for(let M=0;M<x;M++)p+=d[M]*g[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zv(i,e,t){let n=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;d===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*u),w=new Ll(S,_,T,u);w.type=pi,w.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let A=m[v],I=p[v],U=M[v],k=_*T*4*v;for(let Q=0;Q<A.count;Q++){let J=Q*R;d===!0&&(s.fromBufferAttribute(A,Q),S[k+J+0]=s.x,S[k+J+1]=s.y,S[k+J+2]=s.z,S[k+J+3]=0),x===!0&&(s.fromBufferAttribute(I,Q),S[k+J+4]=s.x,S[k+J+5]=s.y,S[k+J+6]=s.z,S[k+J+7]=0),g===!0&&(s.fromBufferAttribute(U,Q),S[k+J+8]=s.x,S[k+J+9]=s.y,S[k+J+10]=s.z,S[k+J+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new fe(_,T)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function kv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function Ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fc(i,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),en(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;bp.set(n),i.uniformMatrix3fv(this.addr,!1,bp),en(t,n)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Mp.set(n),i.uniformMatrix4fv(this.addr,!1,Mp),en(t,n)}}function Zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_p.compareFunction=pm,r=_p):r=vm,t.setTexture2D(e||r,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mm,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bm,s)}function ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ym,s)}function oy(i){switch(i){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Kv;case 35668:case 35672:return jv;case 35669:case 35673:return Jv;case 5125:return $v;case 36294:return Qv;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function ay(i,e){i.uniform1fv(this.addr,e)}function ly(i,e){let t=Ro(e,this.size,2);i.uniform2fv(this.addr,t)}function cy(i,e){let t=Ro(e,this.size,3);i.uniform3fv(this.addr,t)}function hy(i,e){let t=Ro(e,this.size,4);i.uniform4fv(this.addr,t)}function uy(i,e){let t=Ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fy(i,e){let t=Ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dy(i,e){let t=Ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function py(i,e){i.uniform1iv(this.addr,e)}function my(i,e){i.uniform2iv(this.addr,e)}function gy(i,e){i.uniform3iv(this.addr,e)}function xy(i,e){i.uniform4iv(this.addr,e)}function _y(i,e){i.uniform1uiv(this.addr,e)}function vy(i,e){i.uniform2uiv(this.addr,e)}function yy(i,e){i.uniform3uiv(this.addr,e)}function My(i,e){i.uniform4uiv(this.addr,e)}function by(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||vm,r[o])}function Sy(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mm,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||bm,r[o])}function Ty(i,e,t){let n=this.cache,s=e.length,r=fc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ym,r[o])}function Ay(i){switch(i){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return _y;case 36294:return vy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function wp(i,e){i.seq.push(e),i.map[e.id]=e}function Ey(i,e,t){let n=i.name,s=n.length;for(Th.lastIndex=0;;){let r=Th.exec(n),o=Th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wp(t,c===void 0?new wu(a,i,e):new Tu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Au(a),wp(t,u)),t=u}}}function Tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Iy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Py(i){Je._getMatrix(Ap,Je.workingColorSpace,i);let e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case hc:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Iy(i.getShaderSource(e),o)}else return s}function Ly(i,e){let t=Py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dy(i,e){let t;switch(e){case Hg:t="Linear";break;case Gg:t="Reinhard";break;case Wg:t="Cineon";break;case Xg:t="ACESFilmic";break;case Yg:t="AgX";break;case Zg:t="Neutral";break;case qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Uy(){Je.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function aa(i){return i!==""}function Rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Eu(i){return i.replace(By,ky)}function ky(i,e){let t=He[e];if(t===void 0){let n=zy.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eu(t)}function Ip(i){return i.replace(Vy,Hy)}function Hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Gy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Wy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ho:case uo:e="ENVMAP_TYPE_CUBE";break;case ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function qy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oc:e="ENVMAP_BLENDING_MULTIPLY";break;case kg:e="ENVMAP_BLENDING_MIX";break;case Vg:e="ENVMAP_BLENDING_ADD";break}return e}function Yy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gy(t),c=Wy(t),h=Xy(t),u=qy(t),f=Yy(t),d=Ny(t),x=Fy(r),g=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(m=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[Pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Os?"#define TONE_MAPPING":"",t.toneMapping!==Os?He.tonemapping_pars_fragment:"",t.toneMapping!==Os?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Eu(o),o=Rp(o,t),o=Cp(o,t),a=Eu(a),a=Rp(a,t),a=Cp(a,t),o=Ip(o),a=Ip(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,_=M+p+a,T=Tp(s,s.VERTEX_SHADER,b),S=Tp(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(S).trim(),Q=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,S);else{let q=Ep(s,T,"vertex"),G=Ep(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+q+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||k==="")&&(J=!1);J&&(A.diagnostics={runnable:Q,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(S),R=new lo(s,g),y=Oy(s,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,Ry)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}function jy(i,e,t,n,s,r,o){let a=new Dl,l=new Ru,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,A,I,U){let k=I.fog,Q=U.geometry,J=y.isMeshStandardMaterial?I.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||J),G=q&&q.mapping===ac?q.image.height:null,F=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let se=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ie=se!==void 0?se.length:0,Y=0;Q.morphAttributes.position!==void 0&&(Y=1),Q.morphAttributes.normal!==void 0&&(Y=2),Q.morphAttributes.color!==void 0&&(Y=3);let V,N,W,j;if(F){let ft=Ai[F];V=ft.vertexShader,N=ft.fragmentShader}else V=y.vertexShader,N=y.fragmentShader,l.update(y),W=l.getVertexShaderID(y),j=l.getFragmentShaderID(y);let L=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),H=U.isInstancedMesh===!0,z=U.isBatchedMesh===!0,$=!!y.map,re=!!y.matcap,ge=!!q,B=!!y.aoMap,rt=!!y.lightMap,Pe=!!y.bumpMap,Oe=!!y.normalMap,Ae=!!y.displacementMap,ot=!!y.emissiveMap,Ne=!!y.metalnessMap,D=!!y.roughnessMap,E=y.anisotropy>0,ee=y.clearcoat>0,ce=y.dispersion>0,ue=y.iridescence>0,ae=y.sheen>0,Le=y.transmission>0,_e=E&&!!y.anisotropyMap,Se=ee&&!!y.clearcoatMap,it=ee&&!!y.clearcoatNormalMap,de=ee&&!!y.clearcoatRoughnessMap,we=ue&&!!y.iridescenceMap,Be=ue&&!!y.iridescenceThicknessMap,ke=ae&&!!y.sheenColorMap,Te=ae&&!!y.sheenRoughnessMap,tt=!!y.specularMap,Ye=!!y.specularColorMap,wt=!!y.specularIntensityMap,X=Le&&!!y.transmissionMap,xe=Le&&!!y.thicknessMap,oe=!!y.gradientMap,he=!!y.alphaMap,Me=y.alphaTest>0,ve=!!y.alphaHash,Ge=!!y.extensions,Vt=Os;y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let fn={shaderID:F,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:N,defines:y.defines,customVertexShaderID:W,customFragmentShaderID:j,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:z,batchingColor:z&&U._colorsTexture!==null,instancing:H,instancingColor:H&&U.instanceColor!==null,instancingMorph:H&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_n,alphaToCoverage:!!y.alphaToCoverage,map:$,matcap:re,envMap:ge,envMapMode:ge&&q.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:rt,bumpMap:Pe,normalMap:Oe,displacementMap:f&&Ae,emissiveMap:ot,normalMapObjectSpace:Oe&&y.normalMapType===Qg,normalMapTangentSpace:Oe&&y.normalMapType===cc,metalnessMap:Ne,roughnessMap:D,anisotropy:E,anisotropyMap:_e,clearcoat:ee,clearcoatMap:Se,clearcoatNormalMap:it,clearcoatRoughnessMap:de,dispersion:ce,iridescence:ue,iridescenceMap:we,iridescenceThicknessMap:Be,sheen:ae,sheenColorMap:ke,sheenRoughnessMap:Te,specularMap:tt,specularColorMap:Ye,specularIntensityMap:wt,transmission:Le,transmissionMap:X,thicknessMap:xe,gradientMap:oe,opaque:y.transparent===!1&&y.blending===Fs&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:ve,combine:y.combine,mapUv:$&&g(y.map.channel),aoMapUv:B&&g(y.aoMap.channel),lightMapUv:rt&&g(y.lightMap.channel),bumpMapUv:Pe&&g(y.bumpMap.channel),normalMapUv:Oe&&g(y.normalMap.channel),displacementMapUv:Ae&&g(y.displacementMap.channel),emissiveMapUv:ot&&g(y.emissiveMap.channel),metalnessMapUv:Ne&&g(y.metalnessMap.channel),roughnessMapUv:D&&g(y.roughnessMap.channel),anisotropyMapUv:_e&&g(y.anisotropyMap.channel),clearcoatMapUv:Se&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&g(y.sheenRoughnessMap.channel),specularMapUv:tt&&g(y.specularMap.channel),specularColorMapUv:Ye&&g(y.specularColorMap.channel),specularIntensityMapUv:wt&&g(y.specularIntensityMap.channel),transmissionMapUv:X&&g(y.transmissionMap.channel),thicknessMapUv:xe&&g(y.thicknessMap.channel),alphaMapUv:he&&g(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Oe||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Q.attributes.uv&&($||he),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:O,skinning:U.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Y,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:$&&y.map.isVideoTexture===!0&&Je.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:ot&&y.emissiveMap.isVideoTexture===!0&&Je.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pt,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ge&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&y.extensions.multiDraw===!0||z)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return fn.vertexUv1s=c.has(1),fn.vertexUv2s=c.has(2),fn.vertexUv3s=c.has(3),c.clear(),fn}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)v.push(A),v.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(M(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let v=x[y.type],A;if(v){let I=Ai[v];A=kx.clone(I.uniforms)}else A=y.uniforms;return A}function T(y,v){let A;for(let I=0,U=h.length;I<U;I++){let k=h[I];if(k.cacheKey===v){A=k,++A.usedTimes;break}}return A===void 0&&(A=new Zy(i,v,y,r),h.push(A)),A}function S(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:R}}function Jy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,x,g,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function a(u,f,d,x,g,m){let p=o(u,f,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,x,g,m){let p=o(u,f,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||$y),n.length>1&&n.sort(f||Lp),s.length>1&&s.sort(f||Lp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Qy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Dp,i.set(n,[o])):s>=r.length?(o=new Dp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function eM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new be};break;case"SpotLight":t={position:new P,direction:new P,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function tM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function iM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sM(i){let e=new eM,t=tM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Fe,o=new Fe;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,M=0,b=0,_=0,T=0,S=0,w=0;c.sort(iM);for(let y=0,v=c.length;y<v;y++){let A=c[y],I=A.color,U=A.intensity,k=A.distance,Q=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(A.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(A.sh.coefficients[J],U);w++}else if(A.isDirectionalLight){let J=e.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,G=t.get(A);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=Q,n.directionalShadowMatrix[d]=A.shadow.matrix,M++}n.directional[d]=J,d++}else if(A.isSpotLight){let J=e.get(A);J.position.setFromMatrixPosition(A.matrixWorld),J.color.copy(I).multiplyScalar(U),J.distance=k,J.coneCos=Math.cos(A.angle),J.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),J.decay=A.decay,n.spot[g]=J;let q=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,q.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[g]=q.matrix,A.castShadow){let G=t.get(A);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=Q,_++}g++}else if(A.isRectAreaLight){let J=e.get(A);J.color.copy(I).multiplyScalar(U),J.halfWidth.set(A.width*.5,0,0),J.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=J,m++}else if(A.isPointLight){let J=e.get(A);if(J.color.copy(A.color).multiplyScalar(A.intensity),J.distance=A.distance,J.decay=A.decay,A.castShadow){let q=A.shadow,G=t.get(A);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=Q,n.pointShadowMatrix[x]=A.shadow.matrix,b++}n.point[x]=J,x++}else if(A.isHemisphereLight){let J=e.get(A);J.skyColor.copy(A.color).multiplyScalar(U),J.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[p]=J,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,R.directionalLength=d,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=w,n.version=nM++)}function l(c,h){let u=0,f=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Up(i){let e=new sM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function rM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Up(i),e.set(s,[a])):r>=o.length?(a=new Up(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function lM(i,e,t){let n=new $i,s=new fe,r=new fe,o=new Ze,a=new Iu({depthPacking:$g}),l=new Pu,c={},h=t.maxTextureSize,u={[Ei]:mn,[mn]:Ei,[pt]:pt},f=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:oM,fragmentShader:aM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new $e;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ke(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(S,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ns),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==qi&&this.type===qi,k=p===qi&&this.type!==qi;for(let Q=0,J=S.length;Q<J;Q++){let q=S[Q],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let F=G.getFrameExtents();if(s.multiply(F),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,G.mapSize.y=r.y)),G.map===null||U===!0||k===!0){let ie=this.type!==qi?{minFilter:gn,magFilter:gn}:{};G.map!==null&&G.map.dispose(),G.map=new In(s.x,s.y,ie),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let se=G.getViewportCount();for(let ie=0;ie<se;ie++){let Y=G.getViewport(ie);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),I.viewport(o),G.updateMatrices(q,ie),n=G.getFrustum(),_(w,R,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===qi&&M(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,A)};function M(S,w){let R=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new In(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,R,d,g,null)}function b(S,w,R,y){let v=null,A=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)v=A;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=v.uuid,U=w.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let Q=k[U];Q===void 0&&(Q=v.clone(),k[U]=Q,w.addEventListener("dispose",T)),v=Q}if(v.visible=w.visible,v.wireframe=w.wireframe,y===qi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=R}return v}function _(S,w,R,y,v){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===qi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),k=S.material;if(Array.isArray(k)){let Q=U.groups;for(let J=0,q=Q.length;J<q;J++){let G=Q[J],F=k[G.materialIndex];if(F&&F.visible){let se=b(S,F,y,v);S.onBeforeShadow(i,S,w,R,U,se,G),i.renderBufferDirect(R,null,U,se,S,G),S.onAfterShadow(i,S,w,R,U,se,G)}}}else if(k.visible){let Q=b(S,k,y,v);S.onBeforeShadow(i,S,w,R,U,Q,null),i.renderBufferDirect(R,null,U,Q,S,null),S.onAfterShadow(i,S,w,R,U,Q,null)}}let I=S.children;for(let U=0,k=I.length;U<k;U++)_(I[U],w,R,y,v)}function T(S){S.target.removeEventListener("dispose",T);for(let R in c){let y=c[R],v=S.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}function hM(i,e){function t(){let X=!1,xe=new Ze,oe=null,he=new Ze(0,0,0,0);return{setMask:function(Me){oe!==Me&&!X&&(i.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){X=Me},setClear:function(Me,ve,Ge,Vt,fn){fn===!0&&(Me*=Vt,ve*=Vt,Ge*=Vt),xe.set(Me,ve,Ge,Vt),he.equals(xe)===!1&&(i.clearColor(Me,ve,Ge,Vt),he.copy(xe))},reset:function(){X=!1,oe=null,he.set(-1,0,0,0)}}}function n(){let X=!1,xe=!1,oe=null,he=null,Me=null;return{setReversed:function(ve){if(xe!==ve){let Ge=e.get("EXT_clip_control");xe?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);let Vt=Me;Me=null,this.setClear(Vt)}xe=ve},getReversed:function(){return xe},setTest:function(ve){ve?L(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(ve){oe!==ve&&!X&&(i.depthMask(ve),oe=ve)},setFunc:function(ve){if(xe&&(ve=cM[ve]),he!==ve){switch(ve){case Oh:i.depthFunc(i.NEVER);break;case Bh:i.depthFunc(i.ALWAYS);break;case zh:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case kh:i.depthFunc(i.EQUAL);break;case Vh:i.depthFunc(i.GEQUAL);break;case Hh:i.depthFunc(i.GREATER);break;case Gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ve}},setLocked:function(ve){X=ve},setClear:function(ve){Me!==ve&&(xe&&(ve=1-ve),i.clearDepth(ve),Me=ve)},reset:function(){X=!1,oe=null,he=null,Me=null,xe=!1}}}function s(){let X=!1,xe=null,oe=null,he=null,Me=null,ve=null,Ge=null,Vt=null,fn=null;return{setTest:function(ft){X||(ft?L(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(ft){xe!==ft&&!X&&(i.stencilMask(ft),xe=ft)},setFunc:function(ft,ai,Bi){(oe!==ft||he!==ai||Me!==Bi)&&(i.stencilFunc(ft,ai,Bi),oe=ft,he=ai,Me=Bi)},setOp:function(ft,ai,Bi){(ve!==ft||Ge!==ai||Vt!==Bi)&&(i.stencilOp(ft,ai,Bi),ve=ft,Ge=ai,Vt=Bi)},setLocked:function(ft){X=ft},setClear:function(ft){fn!==ft&&(i.clearStencil(ft),fn=ft)},reset:function(){X=!1,xe=null,oe=null,he=null,Me=null,ve=null,Ge=null,Vt=null,fn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,M=null,b=null,_=null,T=null,S=null,w=new be(0,0,0),R=0,y=!1,v=null,A=null,I=null,U=null,k=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),J=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),J=q>=2);let F=null,se={},ie=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),V=new Ze().fromArray(ie),N=new Ze().fromArray(Y);function W(X,xe,oe,he){let Me=new Uint8Array(4),ve=i.createTexture();i.bindTexture(X,ve),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<oe;Ge++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(xe+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ve}let j={};j[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(co),Pe(!1),Oe(Fd),L(i.CULL_FACE),B(Ns);function L(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function O(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function H(X,xe){return u[X]!==xe?(i.bindFramebuffer(X,xe),u[X]=xe,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function z(X,xe){let oe=d,he=!1;if(X){oe=f.get(xe),oe===void 0&&(oe=[],f.set(xe,oe));let Me=X.textures;if(oe.length!==Me.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ge=Me.length;ve<Ge;ve++)oe[ve]=i.COLOR_ATTACHMENT0+ve;oe.length=Me.length,he=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,he=!0);he&&i.drawBuffers(oe)}function $(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let re={[_r]:i.FUNC_ADD,[Sg]:i.FUNC_SUBTRACT,[wg]:i.FUNC_REVERSE_SUBTRACT};re[Tg]=i.MIN,re[Ag]=i.MAX;let ge={[Eg]:i.ZERO,[Rg]:i.ONE,[Cg]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[Ng]:i.SRC_ALPHA_SATURATE,[Dg]:i.DST_COLOR,[Pg]:i.DST_ALPHA,[Ig]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Ug]:i.ONE_MINUS_DST_COLOR,[Lg]:i.ONE_MINUS_DST_ALPHA,[Fg]:i.CONSTANT_COLOR,[Og]:i.ONE_MINUS_CONSTANT_COLOR,[Bg]:i.CONSTANT_ALPHA,[zg]:i.ONE_MINUS_CONSTANT_ALPHA};function B(X,xe,oe,he,Me,ve,Ge,Vt,fn,ft){if(X===Ns){g===!0&&(O(i.BLEND),g=!1);return}if(g===!1&&(L(i.BLEND),g=!0),X!==bg){if(X!==m||ft!==y){if((p!==_r||_!==_r)&&(i.blendEquation(i.FUNC_ADD),p=_r,_=_r),ft)switch(X){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.ONE,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,b=null,T=null,S=null,w.set(0,0,0),R=0,m=X,y=ft}return}Me=Me||xe,ve=ve||oe,Ge=Ge||he,(xe!==p||Me!==_)&&(i.blendEquationSeparate(re[xe],re[Me]),p=xe,_=Me),(oe!==M||he!==b||ve!==T||Ge!==S)&&(i.blendFuncSeparate(ge[oe],ge[he],ge[ve],ge[Ge]),M=oe,b=he,T=ve,S=Ge),(Vt.equals(w)===!1||fn!==R)&&(i.blendColor(Vt.r,Vt.g,Vt.b,fn),w.copy(Vt),R=fn),m=X,y=!1}function rt(X,xe){X.side===pt?O(i.CULL_FACE):L(i.CULL_FACE);let oe=X.side===mn;xe&&(oe=!oe),Pe(oe),X.blending===Fs&&X.transparent===!1?B(Ns):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let he=X.stencilWrite;a.setTest(he),he&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ot(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(X){v!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),v=X)}function Oe(X){X!==vg?(L(i.CULL_FACE),X!==A&&(X===Fd?i.cullFace(i.BACK):X===yg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),A=X}function Ae(X){X!==I&&(J&&i.lineWidth(X),I=X)}function ot(X,xe,oe){X?(L(i.POLYGON_OFFSET_FILL),(U!==xe||k!==oe)&&(i.polygonOffset(xe,oe),U=xe,k=oe)):O(i.POLYGON_OFFSET_FILL)}function Ne(X){X?L(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function D(X){X===void 0&&(X=i.TEXTURE0+Q-1),F!==X&&(i.activeTexture(X),F=X)}function E(X,xe,oe){oe===void 0&&(F===null?oe=i.TEXTURE0+Q-1:oe=F);let he=se[oe];he===void 0&&(he={type:void 0,texture:void 0},se[oe]=he),(he.type!==X||he.texture!==xe)&&(F!==oe&&(i.activeTexture(oe),F=oe),i.bindTexture(X,xe||j[X]),he.type=X,he.texture=xe)}function ee(){let X=se[F];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(X){V.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),V.copy(X))}function Te(X){N.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),N.copy(X))}function tt(X,xe){let oe=c.get(xe);oe===void 0&&(oe=new WeakMap,c.set(xe,oe));let he=oe.get(X);he===void 0&&(he=i.getUniformBlockIndex(xe,X.name),oe.set(X,he))}function Ye(X,xe){let he=c.get(xe).get(X);l.get(xe)!==he&&(i.uniformBlockBinding(xe,he,X.__bindingPointIndex),l.set(xe,he))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,se={},u={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,M=null,b=null,_=null,T=null,S=null,w=new be(0,0,0),R=0,y=!1,v=null,A=null,I=null,U=null,k=null,V.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:O,bindFramebuffer:H,drawBuffers:z,useProgram:$,setBlending:B,setMaterial:rt,setFlipSided:Pe,setCullFace:Oe,setLineWidth:Ae,setPolygonOffset:ot,setScissorTest:Ne,activeTexture:D,bindTexture:E,unbindTexture:ee,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:we,texImage3D:Be,updateUBOMapping:tt,uniformBlockBinding:Ye,texStorage2D:it,texStorage3D:de,texSubImage2D:ae,texSubImage3D:Le,compressedTexSubImage2D:_e,compressedTexSubImage3D:Se,scissor:ke,viewport:Te,reset:wt}}function Np(i,e,t,n){let s=uM(n);switch(t){case am:return i*e;case cm:return i*e;case hm:return i*e*2;case rf:return i*e/s.components*s.byteLength;case of:return i*e/s.components*s.byteLength;case um:return i*e*2/s.components*s.byteLength;case af:return i*e*2/s.components*s.byteLength;case lm:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case lf:return i*e*4/s.components*s.byteLength;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yh:case Kh:return Math.max(i,16)*Math.max(e,8)/4;case qh:case Zh:return Math.max(i,8)*Math.max(e,8)/2;case jh:case Jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $h:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ou:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case au:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fm:case mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function uM(i){switch(i){case ji:case sm:return{byteLength:1,components:1};case ma:case rm:case Ma:return{byteLength:2,components:1};case nf:case sf:return{byteLength:2,components:4};case Ji:case tf:case pi:return{byteLength:4,components:1};case om:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,E){return d?new OffscreenCanvas(D,E):ga("canvas")}function g(D,E,ee){let ce=1,ue=Ne(D);if((ue.width>ee||ue.height>ee)&&(ce=ee/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ae=Math.floor(ce*ue.width),Le=Math.floor(ce*ue.height);u===void 0&&(u=x(ae,Le));let _e=E?x(ae,Le):u;return _e.width=ae,_e.height=Le,_e.getContext("2d").drawImage(D,0,0,ae,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Le+")."),_e}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,E,ee,ce,ue=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=E;if(E===i.RED&&(ee===i.FLOAT&&(ae=i.R32F),ee===i.HALF_FLOAT&&(ae=i.R16F),ee===i.UNSIGNED_BYTE&&(ae=i.R8)),E===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.R8UI),ee===i.UNSIGNED_SHORT&&(ae=i.R16UI),ee===i.UNSIGNED_INT&&(ae=i.R32UI),ee===i.BYTE&&(ae=i.R8I),ee===i.SHORT&&(ae=i.R16I),ee===i.INT&&(ae=i.R32I)),E===i.RG&&(ee===i.FLOAT&&(ae=i.RG32F),ee===i.HALF_FLOAT&&(ae=i.RG16F),ee===i.UNSIGNED_BYTE&&(ae=i.RG8)),E===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RG16UI),ee===i.UNSIGNED_INT&&(ae=i.RG32UI),ee===i.BYTE&&(ae=i.RG8I),ee===i.SHORT&&(ae=i.RG16I),ee===i.INT&&(ae=i.RG32I)),E===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),ee===i.UNSIGNED_INT&&(ae=i.RGB32UI),ee===i.BYTE&&(ae=i.RGB8I),ee===i.SHORT&&(ae=i.RGB16I),ee===i.INT&&(ae=i.RGB32I)),E===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ae=i.RGBA32UI),ee===i.BYTE&&(ae=i.RGBA8I),ee===i.SHORT&&(ae=i.RGBA16I),ee===i.INT&&(ae=i.RGBA32I)),E===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),E===i.RGBA){let Le=ue?hc:Je.getTransfer(ce);ee===i.FLOAT&&(ae=i.RGBA32F),ee===i.HALF_FLOAT&&(ae=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ae=Le===_t?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(D,E){let ee;return D?E===null||E===Ji||E===fo?ee=i.DEPTH24_STENCIL8:E===pi?ee=i.DEPTH32F_STENCIL8:E===ma&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ji||E===fo?ee=i.DEPTH_COMPONENT24:E===pi?ee=i.DEPTH_COMPONENT32F:E===ma&&(ee=i.DEPTH_COMPONENT16),ee}function T(D,E){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function w(D){let E=D.target;E.removeEventListener("dispose",w),v(E)}function R(D){let E=n.get(D);if(E.__webglInit===void 0)return;let ee=D.source,ce=f.get(ee);if(ce){let ue=ce[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&y(D),Object.keys(ce).length===0&&f.delete(ee)}n.remove(D)}function y(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let ee=D.source,ce=f.get(ee);delete ce[E.__cacheKey],o.memory.textures--}function v(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let ue=0;ue<E.__webglFramebuffer[ce].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ce][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ce]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ee=D.textures;for(let ce=0,ue=ee.length;ce<ue;ce++){let ae=n.get(ee[ce]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(ee[ce])}n.remove(D)}let A=0;function I(){A=0}function U(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function k(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function Q(D,E){let ee=n.get(D);if(D.isVideoTexture&&Ae(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){let ce=D.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(ee,D,E);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+E)}function J(D,E){let ee=n.get(D);if(D.version>0&&ee.__version!==D.version){N(ee,D,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+E)}function q(D,E){let ee=n.get(D);if(D.version>0&&ee.__version!==D.version){N(ee,D,E);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+E)}function G(D,E){let ee=n.get(D);if(D.version>0&&ee.__version!==D.version){W(ee,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+E)}let F={[sn]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},se={[gn]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},ie={[ex]:i.NEVER,[ox]:i.ALWAYS,[tx]:i.LESS,[pm]:i.LEQUAL,[nx]:i.EQUAL,[rx]:i.GEQUAL,[ix]:i.GREATER,[sx]:i.NOTEQUAL};function Y(D,E){if(E.type===pi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===nn||E.magFilter===la||E.magFilter===so||E.magFilter===jn||E.minFilter===nn||E.minFilter===la||E.minFilter===so||E.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,F[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,F[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,F[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==so&&E.minFilter!==jn||E.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function V(D,E){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let ce=E.source,ue=f.get(ce);ue===void 0&&(ue={},f.set(ce,ue));let ae=k(E);if(ae!==D.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[ae].usedTimes++;let Le=ue[D.__cacheKey];Le!==void 0&&(ue[D.__cacheKey].usedTimes--,Le.usedTimes===0&&y(E)),D.__cacheKey=ae,D.__webglTexture=ue[ae].texture}return ee}function N(D,E,ee){let ce=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ce=i.TEXTURE_3D);let ue=V(D,E),ae=E.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+ee);let Le=n.get(ae);if(ae.version!==Le.__version||ue===!0){t.activeTexture(i.TEXTURE0+ee);let _e=Je.getPrimaries(Je.workingColorSpace),Se=E.colorSpace===Ls?null:Je.getPrimaries(E.colorSpace),it=E.colorSpace===Ls||_e===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let de=g(E.image,!1,s.maxTextureSize);de=ot(E,de);let we=r.convert(E.format,E.colorSpace),Be=r.convert(E.type),ke=b(E.internalFormat,we,Be,E.colorSpace,E.isVideoTexture);Y(ce,E);let Te,tt=E.mipmaps,Ye=E.isVideoTexture!==!0,wt=Le.__version===void 0||ue===!0,X=ae.dataReady,xe=T(E,de);if(E.isDepthTexture)ke=_(E.format===po,E.type),wt&&(Ye?t.texStorage2D(i.TEXTURE_2D,1,ke,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ke,de.width,de.height,0,we,Be,null));else if(E.isDataTexture)if(tt.length>0){Ye&&wt&&t.texStorage2D(i.TEXTURE_2D,xe,ke,tt[0].width,tt[0].height);for(let oe=0,he=tt.length;oe<he;oe++)Te=tt[oe],Ye?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,we,Be,Te.data):t.texImage2D(i.TEXTURE_2D,oe,ke,Te.width,Te.height,0,we,Be,Te.data);E.generateMipmaps=!1}else Ye?(wt&&t.texStorage2D(i.TEXTURE_2D,xe,ke,de.width,de.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,we,Be,de.data)):t.texImage2D(i.TEXTURE_2D,0,ke,de.width,de.height,0,we,Be,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ye&&wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ke,tt[0].width,tt[0].height,de.depth);for(let oe=0,he=tt.length;oe<he;oe++)if(Te=tt[oe],E.format!==Jn)if(we!==null)if(Ye){if(X)if(E.layerUpdates.size>0){let Me=Np(Te.width,Te.height,E.format,E.type);for(let ve of E.layerUpdates){let Ge=Te.data.subarray(ve*Me/Te.data.BYTES_PER_ELEMENT,(ve+1)*Me/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ve,Te.width,Te.height,1,we,Ge)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Te.width,Te.height,de.depth,we,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,ke,Te.width,Te.height,de.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Te.width,Te.height,de.depth,we,Be,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,ke,Te.width,Te.height,de.depth,0,we,Be,Te.data)}else{Ye&&wt&&t.texStorage2D(i.TEXTURE_2D,xe,ke,tt[0].width,tt[0].height);for(let oe=0,he=tt.length;oe<he;oe++)Te=tt[oe],E.format!==Jn?we!==null?Ye?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Te.width,Te.height,we,Be,Te.data):t.texImage2D(i.TEXTURE_2D,oe,ke,Te.width,Te.height,0,we,Be,Te.data)}else if(E.isDataArrayTexture)if(Ye){if(wt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ke,de.width,de.height,de.depth),X)if(E.layerUpdates.size>0){let oe=Np(de.width,de.height,E.format,E.type);for(let he of E.layerUpdates){let Me=de.data.subarray(he*oe/de.data.BYTES_PER_ELEMENT,(he+1)*oe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,de.width,de.height,1,we,Be,Me)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,we,Be,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,de.width,de.height,de.depth,0,we,Be,de.data);else if(E.isData3DTexture)Ye?(wt&&t.texStorage3D(i.TEXTURE_3D,xe,ke,de.width,de.height,de.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,we,Be,de.data)):t.texImage3D(i.TEXTURE_3D,0,ke,de.width,de.height,de.depth,0,we,Be,de.data);else if(E.isFramebufferTexture){if(wt)if(Ye)t.texStorage2D(i.TEXTURE_2D,xe,ke,de.width,de.height);else{let oe=de.width,he=de.height;for(let Me=0;Me<xe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ke,oe,he,0,we,Be,null),oe>>=1,he>>=1}}else if(tt.length>0){if(Ye&&wt){let oe=Ne(tt[0]);t.texStorage2D(i.TEXTURE_2D,xe,ke,oe.width,oe.height)}for(let oe=0,he=tt.length;oe<he;oe++)Te=tt[oe],Ye?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we,Be,Te):t.texImage2D(i.TEXTURE_2D,oe,ke,we,Be,Te);E.generateMipmaps=!1}else if(Ye){if(wt){let oe=Ne(de);t.texStorage2D(i.TEXTURE_2D,xe,ke,oe.width,oe.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Be,de)}else t.texImage2D(i.TEXTURE_2D,0,ke,we,Be,de);m(E)&&p(ce),Le.__version=ae.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function W(D,E,ee){if(E.image.length!==6)return;let ce=V(D,E),ue=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ee);let ae=n.get(ue);if(ue.version!==ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+ee);let Le=Je.getPrimaries(Je.workingColorSpace),_e=E.colorSpace===Ls?null:Je.getPrimaries(E.colorSpace),Se=E.colorSpace===Ls||Le===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let it=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,we=[];for(let he=0;he<6;he++)!it&&!de?we[he]=g(E.image[he],!0,s.maxCubemapSize):we[he]=de?E.image[he].image:E.image[he],we[he]=ot(E,we[he]);let Be=we[0],ke=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),tt=b(E.internalFormat,ke,Te,E.colorSpace),Ye=E.isVideoTexture!==!0,wt=ae.__version===void 0||ce===!0,X=ue.dataReady,xe=T(E,Be);Y(i.TEXTURE_CUBE_MAP,E);let oe;if(it){Ye&&wt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,tt,Be.width,Be.height);for(let he=0;he<6;he++){oe=we[he].mipmaps;for(let Me=0;Me<oe.length;Me++){let ve=oe[Me];E.format!==Jn?ke!==null?Ye?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,tt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,0,0,ve.width,ve.height,ke,Te,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,tt,ve.width,ve.height,0,ke,Te,ve.data)}}}else{if(oe=E.mipmaps,Ye&&wt){oe.length>0&&xe++;let he=Ne(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,tt,he.width,he.height)}for(let he=0;he<6;he++)if(de){Ye?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,we[he].width,we[he].height,ke,Te,we[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,we[he].width,we[he].height,0,ke,Te,we[he].data);for(let Me=0;Me<oe.length;Me++){let Ge=oe[Me].image[he].image;Ye?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,0,0,Ge.width,Ge.height,ke,Te,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,tt,Ge.width,Ge.height,0,ke,Te,Ge.data)}}else{Ye?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ke,Te,we[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,ke,Te,we[he]);for(let Me=0;Me<oe.length;Me++){let ve=oe[Me];Ye?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,0,0,ke,Te,ve.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,tt,ke,Te,ve.image[he])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),ae.__version=ue.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function j(D,E,ee,ce,ue,ae){let Le=r.convert(ee.format,ee.colorSpace),_e=r.convert(ee.type),Se=b(ee.internalFormat,Le,_e,ee.colorSpace),it=n.get(E),de=n.get(ee);if(de.__renderTarget=E,!it.__hasExternalTextures){let we=Math.max(1,E.width>>ae),Be=Math.max(1,E.height>>ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Se,we,Be,E.depth,0,Le,_e,null):t.texImage2D(ue,ae,Se,we,Be,0,Le,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Oe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ue,de.__webglTexture,0,Pe(E)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ue,de.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(D,E,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let ce=E.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,ae=_(E.stencilBuffer,ue),Le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Pe(E);Oe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ae,E.width,E.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ae,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,D)}else{let ce=E.textures;for(let ue=0;ue<ce.length;ue++){let ae=ce[ue],Le=r.convert(ae.format,ae.colorSpace),_e=r.convert(ae.type),Se=b(ae.internalFormat,Le,_e,ae.colorSpace),it=Pe(E);ee&&Oe(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Se,E.width,E.height):Oe(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,Se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Se,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(E.depthTexture);ce.__renderTarget=E,(!ce.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q(E.depthTexture,0);let ue=ce.__webglTexture,ae=Pe(E);if(E.depthTexture.format===oo)Oe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(E.depthTexture.format===po)Oe(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function H(D){let E=n.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ce=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ce){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=ce}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");O(E.__webglFramebuffer,D)}else if(ee){E.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ce]),E.__webglDepthbuffer[ce]===void 0)E.__webglDepthbuffer[ce]=i.createRenderbuffer(),L(E.__webglDepthbuffer[ce],D,!1);else{let ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),L(E.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function z(D,E,ee){let ce=n.get(D);E!==void 0&&j(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&H(D)}function $(D){let E=D.texture,ee=n.get(D),ce=n.get(E);D.addEventListener("dispose",w);let ue=D.textures,ae=D.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=E.version,o.memory.textures++),ae){ee.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer[_e]=[];for(let Se=0;Se<E.mipmaps.length;Se++)ee.__webglFramebuffer[_e][Se]=i.createFramebuffer()}else ee.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){ee.__webglFramebuffer=[];for(let _e=0;_e<E.mipmaps.length;_e++)ee.__webglFramebuffer[_e]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Le)for(let _e=0,Se=ue.length;_e<Se;_e++){let it=n.get(ue[_e]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Oe(D)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let _e=0;_e<ue.length;_e++){let Se=ue[_e];ee.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[_e]);let it=r.convert(Se.format,Se.colorSpace),de=r.convert(Se.type),we=b(Se.internalFormat,it,de,Se.colorSpace,D.isXRRenderTarget===!0),Be=Pe(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,we,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ee.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),L(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Y(i.TEXTURE_CUBE_MAP,E);for(let _e=0;_e<6;_e++)if(E.mipmaps&&E.mipmaps.length>0)for(let Se=0;Se<E.mipmaps.length;Se++)j(ee.__webglFramebuffer[_e][Se],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Se);else j(ee.__webglFramebuffer[_e],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let _e=0,Se=ue.length;_e<Se;_e++){let it=ue[_e],de=n.get(it);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),Y(i.TEXTURE_2D,it),j(ee.__webglFramebuffer,D,it,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(it)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),Y(_e,E),E.mipmaps&&E.mipmaps.length>0)for(let Se=0;Se<E.mipmaps.length;Se++)j(ee.__webglFramebuffer[Se],D,E,i.COLOR_ATTACHMENT0,_e,Se);else j(ee.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,_e,0);m(E)&&p(_e),t.unbindTexture()}D.depthBuffer&&H(D)}function re(D){let E=D.textures;for(let ee=0,ce=E.length;ee<ce;ee++){let ue=E[ee];if(m(ue)){let ae=M(D),Le=n.get(ue).__webglTexture;t.bindTexture(ae,Le),p(ae),t.unbindTexture()}}}let ge=[],B=[];function rt(D){if(D.samples>0){if(Oe(D)===!1){let E=D.textures,ee=D.width,ce=D.height,ue=i.COLOR_BUFFER_BIT,ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(D),_e=E.length>1;if(_e)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);let it=n.get(E[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,ee,ce,0,0,ee,ce,ue,i.NEAREST),l===!0&&(ge.length=0,B.length=0,ge.push(i.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ge.push(ae),B.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Se]);let it=n.get(E[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Pe(D){return Math.min(s.maxSamples,D.samples)}function Oe(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ae(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function ot(D,E){let ee=D.colorSpace,ce=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==_n&&ee!==Ls&&(Je.getTransfer(ee)===_t?(ce!==Jn||ue!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),E}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=Q,this.setTexture2DArray=J,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=z,this.setupRenderTarget=$,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Oe}function dM(i,e){function t(n,s=Ls){let r,o=Je.getTransfer(s);if(n===ji)return i.UNSIGNED_BYTE;if(n===nf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===om)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sm)return i.BYTE;if(n===rm)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===tf)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===Ma)return i.HALF_FLOAT;if(n===am)return i.ALPHA;if(n===lm)return i.RGB;if(n===Jn)return i.RGBA;if(n===cm)return i.LUMINANCE;if(n===hm)return i.LUMINANCE_ALPHA;if(n===oo)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===rf)return i.RED;if(n===of)return i.RED_INTEGER;if(n===um)return i.RG;if(n===af)return i.RG_INTEGER;if(n===lf)return i.RGBA_INTEGER;if(n===Tl||n===Al||n===El||n===Rl)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qh||n===Yh||n===Zh||n===Kh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jh||n===Jh||n===$h)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jh||n===Jh)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$h)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qh||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===hu||n===uu||n===fu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===iu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===su)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ru)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ou)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===au)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===du||n===pu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===du)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fm||n===mu||n===gu||n===xu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function _M(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,gr.copy(_),gr.x*=-1,gr.y*=-1,gr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),m.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(gr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(x(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function h(M){let b=u();M.__bindingPointIndex=b;let _=i.createBuffer(),T=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,w=_.length;S<w;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,v=R.length;y<v;y++){let A=R[y];if(d(A,S,y,T)===!0){let I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],k=0;for(let Q=0;Q<U.length;Q++){let J=U[Q],q=g(J);typeof J=="number"||typeof J=="boolean"?(A.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,I+k,A.__data)):J.isMatrix3?(A.__data[0]=J.elements[0],A.__data[1]=J.elements[1],A.__data[2]=J.elements[2],A.__data[3]=0,A.__data[4]=J.elements[3],A.__data[5]=J.elements[4],A.__data[6]=J.elements[5],A.__data[7]=0,A.__data[8]=J.elements[6],A.__data[9]=J.elements[7],A.__data[10]=J.elements[8],A.__data[11]=0):(J.toArray(A.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,b,_,T){let S=M.value,w=b+"_"+_;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let R=T[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function x(M){let b=M.uniforms,_=0,T=16;for(let w=0,R=b.length;w<R;w++){let y=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,A=y.length;v<A;v++){let I=y[v],U=Array.isArray(I.value)?I.value:[I.value];for(let k=0,Q=U.length;k<Q;k++){let J=U[k],q=g(J),G=_%T,F=G%q.boundary,se=G+F;_+=F,se!==0&&T-se<q.storage&&(_+=T-se),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=q.storage}}}let S=_%T;return S>0&&(_+=T-S),M.__size=_,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function gl(i,e,t,n,s,r){no.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*no.x-s*no.y,ea.y=s*no.x+r*no.y):ea.copy(no),i.copy(e),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(Sm)}function yl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Gl.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),t.distanceSqToSegment(Gl,Wl,Ch,Yp)>n)return;Ch.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ch);if(!(l<e.near||l>e.far))return{distance:l,point:Yp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Jp(i,e,t,n,s,r,o){let a=Nu.distanceSqToPoint(i);if(a<t){let l=new P;Nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function uf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function $p(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function SM(i,e){let t=1-i;return t*t*e}function wM(i,e){return 2*(1-i)*i*e}function TM(i,e){return i*i*e}function fa(i,e,t,n){return SM(i,e)+wM(i,t)+TM(i,n)}function AM(i,e){let t=1-i;return t*t*t*e}function EM(i,e){let t=1-i;return 3*t*t*i*e}function RM(i,e){return 3*(1-i)*i*i*e}function CM(i,e){return i*i*i*e}function da(i,e,t,n,s){return AM(i,e)+EM(i,t)+RM(i,n)+CM(i,s)}function wl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function PM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function LM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function wm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function DM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return rs;case"color":return Ql;case"quaternion":return ss;case"bool":case"boolean":return Xs;case"string":return qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function UM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=DM(i.type);if(i.times===void 0){let t=[],n=[];wm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var vg,Fd,yg,rc,Mg,qi,Ei,mn,pt,Ns,Fs,kn,Od,Bd,bg,_r,Sg,wg,Tg,Ag,Eg,Rg,Cg,Ig,Nh,Fh,Pg,Lg,Dg,Ug,Ng,Fg,Og,Bg,zg,Oh,Bh,zh,co,kh,Vh,Hh,Gh,oc,kg,Vg,Os,Hg,Gg,Wg,Xg,qg,Yg,Zg,zd,Kg,im,ho,uo,Wh,Xh,ac,sn,Yi,pa,gn,ef,so,nn,la,jn,ji,sm,rm,ma,tf,Ji,pi,Ma,nf,sf,fo,om,am,lm,Jn,cm,hm,oo,po,rf,of,um,af,lf,Tl,Al,El,Rl,qh,Yh,Zh,Kh,jh,Jh,$h,Qh,eu,tu,nu,iu,su,ru,ou,au,lu,cu,hu,uu,fu,Cl,du,pu,fm,mu,gu,xu,mo,go,Qc,kd,Vd,Hd,jg,dm,lc,ba,Jg,$g,cc,Qg,Ls,Dt,_n,hc,_t,zr,Gd,ex,tx,nx,pm,ix,sx,rx,ox,_u,uc,Wd,Zi,Il,Bs,dn,Xd,ca,xo,vt,fe,Xe,eh,qd,Je,Yd,Zd,Kd,jd,Jd,kr,vu,Ex,Pl,Rx,rn,Ze,yu,In,Ll,Mu,Vn,P,nh,$d,ln,ki,ci,Za,Vr,Hr,Gr,As,Es,ur,Ko,Ka,ja,fr,Cx,jo,sh,Sn,Vi,rh,Ja,Rs,oh,$a,ah,_o,Fe,Wr,hi,Ix,Px,Cs,Qa,Bn,Qd,ep,$n,Dl,Lx,tp,Xr,Hi,el,Jo,Dx,Ux,np,ip,sp,rp,Nx,qr,lh,nt,ui,Gi,ch,Wi,Yr,Zr,op,hh,uh,fh,dh,ph,mh,Ds,gm,Is,tl,be,pn,Fx,xn,ut,qt,nl,Ut,Ul,Nl,Ie,Ox,Kn,xh,Kr,zn,$o,tn,$e,ap,dr,il,lp,sl,rl,ol,_h,al,cp,ll,Ke,cn,kx,Vx,Hx,yt,Fl,Ps,hp,up,Wt,jr,Jr,bu,Ol,Su,vh,Gx,Wx,fi,pr,hl,$i,Ht,qx,Yx,Zx,Kx,jx,Jx,$x,Qx,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,v1,y1,M1,b1,S1,w1,T1,A1,E1,R1,C1,I1,P1,L1,D1,U1,N1,F1,O1,B1,z1,k1,V1,H1,G1,W1,X1,q1,Y1,Z1,K1,j1,J1,$1,Q1,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,U_,N_,F_,O_,B_,z_,k_,V_,H_,G_,W_,X_,q_,Y_,Z_,K_,j_,J_,$_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,_v,vv,yv,Mv,bv,Sv,wv,He,me,Ai,ul,mr,Tv,zs,ro,fp,vr,yh,dp,Mh,bh,Sh,wh,xr,$r,pp,Bl,yo,vm,_p,ym,Mm,bm,vp,yp,Mp,bp,Sp,wu,Tu,Au,Th,lo,Ry,Cy,Ap,dl,By,zy,Vy,Ky,Ru,Cu,nM,Iu,Pu,oM,aM,cM,Lu,ht,pM,ua,mM,gM,Du,Uu,gr,xM,zl,kl,Mo,bo,Mn,yr,ks,Qr,Qo,eo,to,no,ea,Sm,pl,ta,ml,Fp,Ah,Op,Qi,Bp,zp,kp,yM,Vp,xl,Eh,Hp,Rh,Vl,xa,Vs,Gp,MM,Hl,es,io,Wp,_l,Xp,bM,na,ia,wn,_a,Gl,Wl,qp,sa,vl,Ch,Yp,So,Zp,Kp,Xl,ql,ts,jp,Nu,Ml,bl,Ri,Yl,gi,Zl,Fu,Sl,Ih,Ph,Lh,ns,Ou,Bu,zu,ku,Vu,Kl,Hu,IM,Ci,wo,Qn,jl,Jl,$l,Tn,Hs,Gs,To,Hn,ei,zt,Ws,Gu,Wu,Xu,ti,Xs,Ql,is,qu,ss,qs,rs,ec,Us,Yu,NM,os,Xi,Zu,va,Ku,tc,Ao,nc,Dh,em,tm,ya,ju,ic,nm,ra,Uh,Ju,as,$u,Eo,Ys,sc,ff,FM,df,OM,BM,zM,kM,VM,HM,GM,Qu,At,eb,Yt=Lt(()=>{vg=0,Fd=1,yg=2,rc=1,Mg=2,qi=3,Ei=0,mn=1,pt=2,Ns=0,Fs=1,kn=2,Od=3,Bd=4,bg=5,_r=100,Sg=101,wg=102,Tg=103,Ag=104,Eg=200,Rg=201,Cg=202,Ig=203,Nh=204,Fh=205,Pg=206,Lg=207,Dg=208,Ug=209,Ng=210,Fg=211,Og=212,Bg=213,zg=214,Oh=0,Bh=1,zh=2,co=3,kh=4,Vh=5,Hh=6,Gh=7,oc=0,kg=1,Vg=2,Os=0,Hg=1,Gg=2,Wg=3,Xg=4,qg=5,Yg=6,Zg=7,zd="attached",Kg="detached",im=300,ho=301,uo=302,Wh=303,Xh=304,ac=306,sn=1e3,Yi=1001,pa=1002,gn=1003,ef=1004,so=1005,nn=1006,la=1007,jn=1008,ji=1009,sm=1010,rm=1011,ma=1012,tf=1013,Ji=1014,pi=1015,Ma=1016,nf=1017,sf=1018,fo=1020,om=35902,am=1021,lm=1022,Jn=1023,cm=1024,hm=1025,oo=1026,po=1027,rf=1028,of=1029,um=1030,af=1031,lf=1033,Tl=33776,Al=33777,El=33778,Rl=33779,qh=35840,Yh=35841,Zh=35842,Kh=35843,jh=36196,Jh=37492,$h=37496,Qh=37808,eu=37809,tu=37810,nu=37811,iu=37812,su=37813,ru=37814,ou=37815,au=37816,lu=37817,cu=37818,hu=37819,uu=37820,fu=37821,Cl=36492,du=36494,pu=36495,fm=36283,mu=36284,gu=36285,xu=36286,mo=2300,go=2301,Qc=2302,kd=2400,Vd=2401,Hd=2402,jg=2500,dm=0,lc=1,ba=2,Jg=3200,$g=3201,cc=0,Qg=1,Ls="",Dt="srgb",_n="srgb-linear",hc="linear",_t="srgb",zr=7680,Gd=519,ex=512,tx=513,nx=514,pm=515,ix=516,sx=517,rx=518,ox=519,_u=35044,uc=35048,Wd="300 es",Zi=2e3,Il=2001,Bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,ca=Math.PI/180,xo=180/Math.PI;vt={DEG2RAD:ca,RAD2DEG:xo,generateUUID:mi,clamp:$t,euclideanModulo:cf,mapLinear:ax,inverseLerp:lx,lerp:ha,damp:cx,pingpong:hx,smoothstep:ux,smootherstep:fx,randInt:dx,randFloat:px,randFloatSpread:mx,seededRandom:gx,degToRad:xx,radToDeg:_x,isPowerOfTwo:vx,ceilPowerOfTwo:yx,floorPowerOfTwo:Mx,setQuaternionFromProperEuler:bx,normalize:dt,denormalize:di},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],M=s[1],b=s[4],_=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*g+a*M+l*T,r[3]=o*m+a*b+l*S,r[6]=o*p+a*_+l*w,r[1]=c*g+h*M+u*T,r[4]=c*m+h*b+u*S,r[7]=c*p+h*_+u*w,r[2]=f*g+d*M+x*T,r[5]=f*m+d*b+x*S,r[8]=f*p+d*_+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,x=t*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(eh.makeScale(e,t)),this}rotate(e){return this.premultiply(eh.makeRotation(-e)),this}translate(e,t){return this.premultiply(eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eh=new Xe;qd={};Je={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=ao(i.r),i.g=ao(i.g),i.b=ao(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ls?hc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Yd=[.64,.33,.3,.6,.15,.06],Zd=[.2126,.7152,.0722],Kd=[.3127,.329],jd=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[_n]:{primaries:Yd,whitePoint:Kd,transfer:hc,toXYZ:jd,fromXYZ:Jd,luminanceCoefficients:Zd,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:Yd,whitePoint:Kd,transfer:_t,toXYZ:jd,fromXYZ:Jd,luminanceCoefficients:Zd,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});vu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{kr===void 0&&(kr=ga("canvas")),kr.width=e.width,kr.height=e.height;let n=kr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=kr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ex=0,Pl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(th(s[o].image)):r.push(th(s[o]))}else r=th(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Rx=0,rn=class i extends Bs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=nn,o=jn,a=Jn,l=ji,c=i.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=mi(),this.name="",this.source=new Pl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=im;rn.DEFAULT_ANISOTROPY=1;Ze=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,T=(p+1)/2,S=(h+f)/4,w=(u+g)/4,R=(x+m)/4;return b>_&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=w/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yu=class extends Bs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Pl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends yu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ll=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mu=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==f||c!==d||h!==x){let m=1-a,p=l*f+c*d+h*x+u*g,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,p*M);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let _=a*M;if(l=l*m+f*_,c=c*m+d*_,h=h*m+x*_,u=u*m+g*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*d-c*f,e[t+1]=l*x+h*f+c*u-a*d,e[t+2]=c*x+h*d+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new P,$d=new Vn,ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),Ka.subVectors(this.max,Ko),Vr.subVectors(e.a,Ko),Hr.subVectors(e.b,Ko),Gr.subVectors(e.c,Ko),As.subVectors(Hr,Vr),Es.subVectors(Gr,Hr),ur.subVectors(Vr,Gr);let t=[0,-As.z,As.y,0,-Es.z,Es.y,0,-ur.z,ur.y,As.z,0,-As.x,Es.z,0,-Es.x,ur.z,0,-ur.x,-As.y,As.x,0,-Es.y,Es.x,0,-ur.y,ur.x,0];return!ih(t,Vr,Hr,Gr,Ka)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,Vr,Hr,Gr,Ka))?!1:(ja.crossVectors(As,Es),t=[ja.x,ja.y,ja.z],ih(t,Vr,Hr,Gr,Ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ki=[new P,new P,new P,new P,new P,new P,new P,new P],ci=new P,Za=new ln,Vr=new P,Hr=new P,Gr=new P,As=new P,Es=new P,ur=new P,Ko=new P,Ka=new P,ja=new P,fr=new P;Cx=new ln,jo=new P,sh=new P,Sn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(sh)),this.expandByPoint(jo.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new P,rh=new P,Ja=new P,Rs=new P,oh=new P,$a=new P,ah=new P,_o=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rh.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Rs.copy(this.origin).sub(rh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ja),a=Rs.dot(this.direction),l=-Rs.dot(Ja),c=Rs.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(Ja,f),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){oh.subVectors(t,e),$a.subVectors(n,e),ah.crossVectors(oh,$a);let o=this.direction.dot(ah),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,e);let l=a*this.direction.dot($a.crossVectors(Rs,$a));if(l<0)return null;let c=a*this.direction.dot(oh.cross(Rs));if(c<0||l+c>o)return null;let h=-a*Rs.dot(ah);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,x,g,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+x*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,x=c*h,g=c*u;t[0]=f+g*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,x=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+x,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ix,e,Px)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Cs.crossVectors(n,Bn),Cs.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Cs.crossVectors(n,Bn)),Cs.normalize(),Qa.crossVectors(Bn,Cs),s[0]=Cs.x,s[4]=Qa.x,s[8]=Bn.x,s[1]=Cs.y,s[5]=Qa.y,s[9]=Bn.y,s[2]=Cs.z,s[6]=Qa.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],M=n[3],b=n[7],_=n[11],T=n[15],S=s[0],w=s[4],R=s[8],y=s[12],v=s[1],A=s[5],I=s[9],U=s[13],k=s[2],Q=s[6],J=s[10],q=s[14],G=s[3],F=s[7],se=s[11],ie=s[15];return r[0]=o*S+a*v+l*k+c*G,r[4]=o*w+a*A+l*Q+c*F,r[8]=o*R+a*I+l*J+c*se,r[12]=o*y+a*U+l*q+c*ie,r[1]=h*S+u*v+f*k+d*G,r[5]=h*w+u*A+f*Q+d*F,r[9]=h*R+u*I+f*J+d*se,r[13]=h*y+u*U+f*q+d*ie,r[2]=x*S+g*v+m*k+p*G,r[6]=x*w+g*A+m*Q+p*F,r[10]=x*R+g*I+m*J+p*se,r[14]=x*y+g*U+m*q+p*ie,r[3]=M*S+b*v+_*k+T*G,r[7]=M*w+b*A+_*Q+T*F,r[11]=M*R+b*I+_*J+T*se,r[15]=M*y+b*U+_*q+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+g*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],M=u*m*c-g*f*c+g*l*d-a*m*d-u*l*p+a*f*p,b=x*f*c-h*m*c-x*l*d+o*m*d+h*l*p-o*f*p,_=h*g*c-x*u*c+x*a*d-o*g*d-h*a*p+o*u*p,T=x*u*l-h*g*l-x*a*f+o*g*f+h*a*m-o*u*m,S=t*M+n*b+s*_+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=M*w,e[1]=(g*f*r-u*m*r-g*s*d+n*m*d+u*s*p-n*f*p)*w,e[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*w,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*w,e[4]=b*w,e[5]=(h*m*r-x*f*r+x*s*d-t*m*d-h*s*p+t*f*p)*w,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*p-t*l*p)*w,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*w,e[8]=_*w,e[9]=(x*u*r-h*g*r-x*n*d+t*g*d+h*n*p-t*u*p)*w,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*w,e[12]=T*w,e[13]=(h*g*s-x*u*s+x*n*f-t*g*f-h*n*m+t*u*m)*w,e[14]=(x*a*s-o*g*s-x*n*l+t*g*l+o*n*m-t*a*m)*w,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,x=r*u,g=o*h,m=o*u,p=a*u,M=l*c,b=l*h,_=l*u,T=n.x,S=n.y,w=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+_)*T,s[2]=(x-b)*T,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+b)*w,s[9]=(m-M)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wr.set(s[0],s[1],s[2]).length(),o=Wr.set(s[4],s[5],s[6]).length(),a=Wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],hi.copy(this);let c=1/r,h=1/o,u=1/a;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,t.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Zi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,x;if(a===Zi)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Il)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Zi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,x,g;if(a===Zi)x=(o+r)*u,g=-2*u;else if(a===Il)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new P,hi=new Fe,Ix=new P(0,0,0),Px=new P(1,1,1),Cs=new P,Qa=new P,Bn=new P,Qd=new Fe,ep=new Vn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ep.setFromEuler(this),this.setFromQuaternion(ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";Dl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lx=0,tp=new P,Xr=new Vn,Hi=new Fe,el=new P,Jo=new P,Dx=new P,Ux=new Vn,np=new P(1,0,0),ip=new P(0,1,0),sp=new P(0,0,1),rp={type:"added"},Nx={type:"removed"},qr={type:"childadded",child:null},lh={type:"childremoved",child:null},nt=class i extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new $n,n=new Vn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Xe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(np,e)}rotateY(e){return this.rotateOnAxis(ip,e)}rotateZ(e){return this.rotateOnAxis(sp,e)}translateOnAxis(e,t){return tp.copy(e).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(np,e)}translateY(e){return this.translateOnAxis(ip,e)}translateZ(e){return this.translateOnAxis(sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?el.copy(e):el.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Jo,el,this.up):Hi.lookAt(el,Jo,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rp),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nx),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rp),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Dx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};nt.DEFAULT_UP=new P(0,1,0);nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ui=new P,Gi=new P,ch=new P,Wi=new P,Yr=new P,Zr=new P,op=new P,hh=new P,uh=new P,fh=new P,dh=new Ze,ph=new Ze,mh=new Ze,Ds=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Gi.subVectors(n,t),ch.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Gi),l=ui.dot(ch),c=Gi.dot(Gi),h=Gi.dot(ch),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,n),mh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Gi.subVectors(e,t),ui.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ui.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,n),Zr.subVectors(r,n),hh.subVectors(e,n);let l=Yr.dot(hh),c=Zr.dot(hh);if(l<=0&&c<=0)return t.copy(n);uh.subVectors(e,s);let h=Yr.dot(uh),u=Zr.dot(uh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Yr,o);fh.subVectors(e,r);let d=Yr.dot(fh),x=Zr.dot(fh);if(x>=0&&d<=x)return t.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Zr,a);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return op.subVectors(r,s),a=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(op,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},tl={h:0,s:0,l:0};be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=cf(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=gh(o,r,e+1/3),this.g=gh(o,r,e),this.b=gh(o,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Je.fromWorkingColorSpace(pn.copy(this),e),Math.round($t(pn.r*255,0,255))*65536+Math.round($t(pn.g*255,0,255))*256+Math.round($t(pn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Dt){Je.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(tl);let n=ha(Is.h,tl.h,t),s=ha(Is.s,tl.s,t),r=ha(Is.l,tl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new be;be.NAMES=gm;Fx=0,xn=class extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=mi(),this.name="",this.blending=Fs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Fh,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nh&&(n.blendSrc=this.blendSrc),this.blendDst!==Fh&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ut=class extends xn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qt=new P,nl=new fe,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_u,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_u&&(e.usage=this.usage),e}},Ul=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Nl=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ie=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ox=0,Kn=new Fe,xh=new nt,Kr=new P,zn=new ln,$o=new ln,tn=new P,$e=class i extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?Nl:Ul)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return xh.lookAt(e),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(zn.min,$o.min),zn.expandByPoint(tn),tn.addVectors(zn.max,$o.max),zn.expandByPoint(tn)):(zn.expandByPoint($o.min),zn.expandByPoint($o.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Kr.fromBufferAttribute(e,c),tn.add(Kr)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,f=new fe,d=new fe,x=new fe,g=new P,m=new P;function p(R,y,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,y),x.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),x.sub(f);let A=1/(d.x*x.y-x.x*d.y);isFinite(A)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(A),a[R].add(g),a[y].add(g),a[v].add(g),l[R].add(m),l[y].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,y=M.length;R<y;++R){let v=M[R],A=v.start,I=v.count;for(let U=A,k=A+I;U<k;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new P,_=new P,T=new P,S=new P;function w(R){T.fromBufferAttribute(s,R),S.copy(T);let y=a[R];b.copy(y),b.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(S,y);let A=_.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,A)}for(let R=0,y=M.length;R<y;++R){let v=M[R],A=v.start,I=v.count;for(let U=A,k=A+I;U<k;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[x++]=c[d++]}return new Ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ap=new Fe,dr=new _o,il=new Sn,lp=new P,sl=new P,rl=new P,ol=new P,_h=new P,al=new P,cp=new P,ll=new P,Ke=class extends nt{constructor(e=new $e,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(_h.fromBufferAttribute(u,e),o?al.addScaledVector(_h,h):al.addScaledVector(_h.sub(t),h))}t.add(al)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(il.containsPoint(dr.origin)===!1&&(dr.intersectSphere(il,lp)===null||dr.origin.distanceToSquared(lp)>(e.far-e.near)**2))&&(ap.copy(r).invert(),dr.copy(e.ray).applyMatrix4(ap),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,T=b;_<T;_+=3){let S=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=cl(this,p,e,n,c,h,u,S,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=cl(this,o,e,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,T=b;_<T;_+=3){let S=_,w=_+1,R=_+2;s=cl(this,p,e,n,c,h,u,S,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let M=m,b=m+1,_=m+2;s=cl(this,o,e,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};cn=class i extends $e{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(u,2));function x(g,m,p,M,b,_,T,S,w,R,y){let v=_/w,A=T/R,I=_/2,U=T/2,k=S/2,Q=w+1,J=R+1,q=0,G=0,F=new P;for(let se=0;se<J;se++){let ie=se*A-U;for(let Y=0;Y<Q;Y++){let V=Y*v-I;F[g]=V*M,F[m]=ie*b,F[p]=k,c.push(F.x,F.y,F.z),F[g]=0,F[m]=0,F[p]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push(Y/w),u.push(1-se/R),q+=1}}for(let se=0;se<R;se++)for(let ie=0;ie<w;ie++){let Y=f+ie+Q*se,V=f+ie+Q*(se+1),N=f+(ie+1)+Q*(se+1),W=f+(ie+1)+Q*se;l.push(Y,V,W),l.push(V,N,W),G+=6}a.addGroup(d,G,y),d+=G,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};kx={clone:vo,merge:bn},Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends xn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=zx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fl=class extends nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ps=new P,hp=new fe,up=new fe,Wt=class extends Fl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,hp,up),t.subVectors(up,hp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Jr=1,bu=class extends nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(jr,Jr,e,t);s.layers=this.layers,this.add(s);let r=new Wt(jr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new Wt(jr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Wt(jr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new Wt(jr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Wt(jr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Il)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ol=class extends rn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ho,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Su=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ol(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ns});r.uniforms.tEquirect.value=t;let o=new Ke(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=nn),new bu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},vh=new P,Gx=new P,Wx=new Xe,fi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vh.subVectors(n,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wx.getNormalMatrix(e),s=this.coplanarPoint(vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new Sn,hl=new P,$i=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],x=s[9],g=s[10],m=s[11],p=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+h,m+x,_+M).normalize(),n[3].setComponents(l-o,f-h,m-x,_-M).normalize(),n[4].setComponents(l-a,f-u,m-g,_-b).normalize(),t===Zi)n[5].setComponents(l+a,f+u,m+g,_+b).normalize();else if(t===Il)n[5].setComponents(a,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){return pr.center.set(0,0,0),pr.radius=.7071067811865476,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hl.x=s.normal.x>0?e.max.x:e.min.x,hl.y=s.normal.y>0?e.max.y:e.min.y,hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ht=class i extends $e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let b=0;b<c;b++){let _=b*u-r;x.push(_,-M,0),g.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,_=M+c*(p+1),T=M+1+c*(p+1),S=M+1+c*p;d.push(b,_,S),d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yx=`#ifdef USE_ALPHAHASH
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
#endif`,Zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$x=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O1=`uniform bool receiveShadow;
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
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,W1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,h_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,ev=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,fv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,_v=`#define TOON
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
}`,vv=`uniform float size;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:qx,alphahash_pars_fragment:Yx,alphamap_fragment:Zx,alphamap_pars_fragment:Kx,alphatest_fragment:jx,alphatest_pars_fragment:Jx,aomap_fragment:$x,aomap_pars_fragment:Qx,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:o1,clipping_planes_fragment:a1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:h1,color_fragment:u1,color_pars_fragment:f1,color_pars_vertex:d1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:x1,displacementmap_pars_vertex:_1,displacementmap_vertex:v1,emissivemap_fragment:y1,emissivemap_pars_fragment:M1,colorspace_fragment:b1,colorspace_pars_fragment:S1,envmap_fragment:w1,envmap_common_pars_fragment:T1,envmap_pars_fragment:A1,envmap_pars_vertex:E1,envmap_physical_pars_fragment:B1,envmap_vertex:R1,fog_vertex:C1,fog_pars_vertex:I1,fog_fragment:P1,fog_pars_fragment:L1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:U1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:F1,lights_pars_begin:O1,lights_toon_fragment:z1,lights_toon_pars_fragment:k1,lights_phong_fragment:V1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:W1,lights_fragment_begin:X1,lights_fragment_maps:q1,lights_fragment_end:Y1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:J1,map_fragment:$1,map_pars_fragment:Q1,map_particle_fragment:e_,map_particle_pars_fragment:t_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:r_,morphnormal_vertex:o_,morphtarget_pars_vertex:a_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:h_,normal_pars_fragment:u_,normal_pars_vertex:f_,normal_vertex:d_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:__,opaque_fragment:v_,packing:y_,premultiplied_alpha_fragment:M_,project_vertex:b_,dithering_fragment:S_,dithering_pars_fragment:w_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:R_,shadowmap_vertex:C_,shadowmask_pars_fragment:I_,skinbase_vertex:P_,skinning_pars_vertex:L_,skinning_vertex:D_,skinnormal_vertex:U_,specularmap_fragment:N_,specularmap_pars_fragment:F_,tonemapping_fragment:O_,tonemapping_pars_fragment:B_,transmission_fragment:z_,transmission_pars_fragment:k_,uv_pars_fragment:V_,uv_pars_vertex:H_,uv_vertex:G_,worldpos_vertex:W_,background_vert:X_,background_frag:q_,backgroundCube_vert:Y_,backgroundCube_frag:Z_,cube_vert:K_,cube_frag:j_,depth_vert:J_,depth_frag:$_,distanceRGBA_vert:Q_,distanceRGBA_frag:ev,equirect_vert:tv,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:ov,meshlambert_vert:av,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:hv,meshnormal_vert:uv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:xv,meshtoon_frag:_v,points_vert:vv,points_frag:yv,shadow_vert:Mv,shadow_frag:bv,sprite_vert:Sv,sprite_frag:wv},me={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ai={basic:{uniforms:bn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:bn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:bn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:bn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:bn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:bn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:bn([me.points,me.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:bn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:bn([me.common,me.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:bn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:bn([me.sprite,me.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:bn([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:bn([me.lights,me.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Ai.physical={uniforms:bn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};ul={r:0,b:0,g:0},mr=new $n,Tv=new Fe;zs=class extends Fl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ro=4,fp=[.125,.215,.35,.446,.526,.582],vr=20,yh=new zs,dp=new be,Mh=null,bh=0,Sh=0,wh=!1,xr=(1+Math.sqrt(5))/2,$r=1/xr,pp=[new P(-xr,$r,0),new P(xr,$r,0),new P(-$r,0,xr),new P($r,0,xr),new P(0,xr,-$r),new P(0,xr,$r),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Mh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,bh,Sh),this._renderer.xr.enabled=wh,e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ho||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Ma,format:Jn,colorSpace:_n,depthBuffer:!1},s=mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(r)),this._blurMaterial=Dv(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,yh)}_sceneToCubeUV(e,t,n,s){let a=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(dp),h.toneMapping=Os,h.autoClear=!1;let d=new ut({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),x=new Ke(new cn,d),g=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(dp),g=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;fl(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ho||e.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;fl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pp[(s-r-1)%pp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ke(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vr-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):vr;m>vr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vr}`);let p=[],M=0;for(let w=0;w<vr;++w){let R=w/g,y=Math.exp(-R*R/2);p.push(y),w===0?M+=y:w<m&&(M+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-n;let _=this._sizeLods[s],T=3*_*(s>b-ro?s-b+ro:0),S=4*(this._cubeSize-_);fl(t,T,S,3*_,2*_),l.setRenderTarget(t),l.render(u,yh)}};yo=class extends rn{constructor(e,t,n,s,r,o,a,l,c,h=oo){if(h!==oo&&h!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===oo&&(n=Ji),n===void 0&&h===po&&(n=fo),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vm=new rn,_p=new yo(1,1),ym=new Ll,Mm=new Mu,bm=new Ol,vp=[],yp=[],Mp=new Float32Array(16),bp=new Float32Array(9),Sp=new Float32Array(4);wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},Tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},Au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ey(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Ry=37297,Cy=0;Ap=new Xe;dl=new P;By=/^[ \t]*#include +<([\w\d./]+)>/gm;zy=new Map;Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ky=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cu(e),t.set(e,n)),n}},Cu=class{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}};nM=0;Iu=class extends xn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pu=class extends xn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`;cM={[Oh]:Bh,[zh]:Hh,[kh]:Gh,[co]:Vh,[Bh]:Oh,[Hh]:zh,[Gh]:kh,[Vh]:co};Lu=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ht=class extends nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pM={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Bs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,g=new Du,m=t.getContextAttributes(),p=null,M=null,b=[],_=[],T=new fe,S=null,w=new Wt;w.viewport=new Ze;let R=new Wt;R.viewport=new Ze;let y=[w,R],v=new Lu,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let W=b[N];return W===void 0&&(W=new ua,b[N]=W),W.getTargetRaySpace()},this.getControllerGrip=function(N){let W=b[N];return W===void 0&&(W=new ua,b[N]=W),W.getGripSpace()},this.getHand=function(N){let W=b[N];return W===void 0&&(W=new ua,b[N]=W),W.getHandSpace()};function U(N){let W=_.indexOf(N.inputSource);if(W===-1)return;let j=b[W];j!==void 0&&(j.update(N.inputSource,N.frame,c||o),j.dispatchEvent({type:N.type,data:N.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let N=0;N<b.length;N++){let W=_[N];W!==null&&(_[N]=null,b[N].disconnect(W))}A=null,I=null,g.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new In(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,j=null,L=null;m.depth&&(L=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?po:oo,j=m.stencil?fo:Ji);let O={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(O),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new In(f.textureWidth,f.textureHeight,{format:Jn,type:ji,depthTexture:new yo(f.textureWidth,f.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(N){for(let W=0;W<N.removed.length;W++){let j=N.removed[W],L=_.indexOf(j);L>=0&&(_[L]=null,b[L].disconnect(j))}for(let W=0;W<N.added.length;W++){let j=N.added[W],L=_.indexOf(j);if(L===-1){for(let H=0;H<b.length;H++)if(H>=_.length){_.push(j),L=H;break}else if(_[H]===null){_[H]=j,L=H;break}if(L===-1)break}let O=b[L];O&&O.connect(j)}}let J=new P,q=new P;function G(N,W,j){J.setFromMatrixPosition(W.matrixWorld),q.setFromMatrixPosition(j.matrixWorld);let L=J.distanceTo(q),O=W.projectionMatrix.elements,H=j.projectionMatrix.elements,z=O[14]/(O[10]-1),$=O[14]/(O[10]+1),re=(O[9]+1)/O[5],ge=(O[9]-1)/O[5],B=(O[8]-1)/O[0],rt=(H[8]+1)/H[0],Pe=z*B,Oe=z*rt,Ae=L/(-B+rt),ot=Ae*-B;if(W.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ot),N.translateZ(Ae),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),O[10]===-1)N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ne=z+Ae,D=$+Ae,E=Pe-ot,ee=Oe+(L-ot),ce=re*$/D*Ne,ue=ge*$/D*Ne;N.projectionMatrix.makePerspective(E,ee,ce,ue,Ne,D),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function F(N,W){W===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(W.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let W=N.near,j=N.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(j=g.depthFar)),v.near=R.near=w.near=W,v.far=R.far=w.far=j,(A!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),A=v.near,I=v.far),w.layers.mask=N.layers.mask|2,R.layers.mask=N.layers.mask|4,v.layers.mask=w.layers.mask|R.layers.mask;let L=N.parent,O=v.cameras;F(v,L);for(let H=0;H<O.length;H++)F(O[H],L);O.length===2?G(v,w,R):v.projectionMatrix.copy(w.projectionMatrix),se(N,v,L)};function se(N,W,j){j===null?N.matrix.copy(W.matrixWorld):(N.matrix.copy(j.matrixWorld),N.matrix.invert(),N.matrix.multiply(W.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(W.projectionMatrix),N.projectionMatrixInverse.copy(W.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=xo*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let ie=null;function Y(N,W){if(h=W.getViewerPose(c||o),x=W,h!==null){let j=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let L=!1;j.length!==v.cameras.length&&(v.cameras.length=0,L=!0);for(let H=0;H<j.length;H++){let z=j[H],$=null;if(d!==null)$=d.getViewport(z);else{let ge=u.getViewSubImage(f,z);$=ge.viewport,H===0&&(e.setRenderTargetTextures(M,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(M))}let re=y[H];re===void 0&&(re=new Wt,re.layers.enable(H),re.viewport=new Ze,y[H]=re),re.matrix.fromArray(z.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(z.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set($.x,$.y,$.width,$.height),H===0&&(v.matrix.copy(re.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),L===!0&&v.cameras.push(re)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")){let H=u.getDepthInformation(j[0]);H&&H.isValid&&H.texture&&g.init(e,H,s.renderState)}}for(let j=0;j<b.length;j++){let L=_[j],O=b[j];L!==null&&O!==void 0&&O.update(L,W,c||o)}ie&&ie(N,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let V=new _m;V.setAnimationLoop(Y),this.setAnimationLoop=function(N){ie=N},this.dispose=function(){}}},gr=new $n,xM=new Fe;zl=class{constructor(e={}){let{canvas:t=Sx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=Os,this.toneMappingExposure=1;let _=this,T=!1,S=0,w=0,R=null,y=-1,v=null,A=new Ze,I=new Ze,U=null,k=new be(0),Q=0,J=t.width,q=t.height,G=1,F=null,se=null,ie=new Ze(0,0,J,q),Y=new Ze(0,0,J,q),V=!1,N=new $i,W=!1,j=!1,L=new Fe,O=new Fe,H=new P,z=new Ze,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ge(){return R===null?G:1}let B=n;function rt(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ve,!1),B===null){let Z="webgl2";if(B=rt(Z,C),B===null)throw rt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Pe,Oe,Ae,ot,Ne,D,E,ee,ce,ue,ae,Le,_e,Se,it,de,we,Be,ke,Te,tt,Ye,wt,X;function xe(){Pe=new Nv(B),Pe.init(),Ye=new dM(B,Pe),Oe=new Cv(B,Pe,e,Ye),Ae=new hM(B,Pe),Oe.reverseDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),ot=new Bv(B),Ne=new Jy,D=new fM(B,Pe,Ae,Ne,Oe,Ye,ot),E=new Pv(_),ee=new Uv(_),ce=new Xx(B),wt=new Ev(B,ce),ue=new Fv(B,ce,ot,wt),ae=new kv(B,ue,ce,ot),ke=new zv(B,Oe,D),de=new Iv(Ne),Le=new jy(_,E,ee,Pe,Oe,wt,de),_e=new _M(_,Ne),Se=new Qy,it=new rM(Pe),Be=new Av(_,E,ee,Ae,ae,d,l),we=new lM(_,ae,Oe),X=new vM(B,ot,Oe,Ae),Te=new Rv(B,Pe,ot),tt=new Ov(B,Pe,ot),ot.programs=Le.programs,_.capabilities=Oe,_.extensions=Pe,_.properties=Ne,_.renderLists=Se,_.shadowMap=we,_.state=Ae,_.info=ot}xe();let oe=new Uu(_,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=Pe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(J,q,!1))},this.getSize=function(C){return C.set(J,q)},this.setSize=function(C,Z,te=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,q=Z,t.width=Math.floor(C*G),t.height=Math.floor(Z*G),te===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(J*G,q*G).floor()},this.setDrawingBufferSize=function(C,Z,te){J=C,q=Z,G=te,t.width=Math.floor(C*te),t.height=Math.floor(Z*te),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,Z,te,ne){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,Z,te,ne),Ae.viewport(A.copy(ie).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(Y)},this.setScissor=function(C,Z,te,ne){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,Z,te,ne),Ae.scissor(I.copy(Y).multiplyScalar(G).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(C){Ae.setScissorTest(V=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(C=!0,Z=!0,te=!0){let ne=0;if(C){let K=!1;if(R!==null){let pe=R.texture.format;K=pe===lf||pe===af||pe===of}if(K){let pe=R.texture.type,ye=pe===ji||pe===Ji||pe===ma||pe===fo||pe===nf||pe===sf,Ee=Be.getClearColor(),Re=Be.getClearAlpha(),Ve=Ee.r,We=Ee.g,Ce=Ee.b;ye?(x[0]=Ve,x[1]=We,x[2]=Ce,x[3]=Re,B.clearBufferuiv(B.COLOR,0,x)):(g[0]=Ve,g[1]=We,g[2]=Ce,g[3]=Re,B.clearBufferiv(B.COLOR,0,g))}else ne|=B.COLOR_BUFFER_BIT}Z&&(ne|=B.DEPTH_BUFFER_BIT),te&&(ne|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Se.dispose(),it.dispose(),Ne.dispose(),E.dispose(),ee.dispose(),ae.dispose(),wt.dispose(),X.dispose(),Le.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Rd),oe.removeEventListener("sessionend",Cd),hr.stop()};function he(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=ot.autoReset,Z=we.enabled,te=we.autoUpdate,ne=we.needsUpdate,K=we.type;xe(),ot.autoReset=C,we.enabled=Z,we.autoUpdate=te,we.needsUpdate=ne,we.type=K}function ve(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ge(C){let Z=C.target;Z.removeEventListener("dispose",Ge),Vt(Z)}function Vt(C){fn(C),Ne.remove(C)}function fn(C){let Z=Ne.get(C).programs;Z!==void 0&&(Z.forEach(function(te){Le.releaseProgram(te)}),C.isShaderMaterial&&Le.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,te,ne,K,pe){Z===null&&(Z=$);let ye=K.isMesh&&K.matrixWorld.determinant()<0,Ee=mg(C,Z,te,ne,K);Ae.setMaterial(ne,ye);let Re=te.index,Ve=1;if(ne.wireframe===!0){if(Re=ue.getWireframeAttribute(te),Re===void 0)return;Ve=2}let We=te.drawRange,Ce=te.attributes.position,at=We.start*Ve,Tt=(We.start+We.count)*Ve;pe!==null&&(at=Math.max(at,pe.start*Ve),Tt=Math.min(Tt,(pe.start+pe.count)*Ve)),Re!==null?(at=Math.max(at,0),Tt=Math.min(Tt,Re.count)):Ce!=null&&(at=Math.max(at,0),Tt=Math.min(Tt,Ce.count));let Rt=Tt-at;if(Rt<0||Rt===1/0)return;wt.setup(K,ne,Ee,te,Re);let Cn,lt=Te;if(Re!==null&&(Cn=ce.get(Re),lt=tt,lt.setIndex(Cn)),K.isMesh)ne.wireframe===!0?(Ae.setLineWidth(ne.wireframeLinewidth*ge()),lt.setMode(B.LINES)):lt.setMode(B.TRIANGLES);else if(K.isLine){let De=ne.linewidth;De===void 0&&(De=1),Ae.setLineWidth(De*ge()),K.isLineSegments?lt.setMode(B.LINES):K.isLineLoop?lt.setMode(B.LINE_LOOP):lt.setMode(B.LINE_STRIP)}else K.isPoints?lt.setMode(B.POINTS):K.isSprite&&lt.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)lt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))lt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let De=K._multiDrawStarts,zi=K._multiDrawCounts,ct=K._multiDrawCount,li=Re?ce.get(Re).bytesPerElement:1,Br=Ne.get(ne).currentProgram.getUniforms();for(let On=0;On<ct;On++)Br.setValue(B,"_gl_DrawID",On),lt.render(De[On]/li,zi[On])}else if(K.isInstancedMesh)lt.renderInstances(at,Rt,K.count);else if(te.isInstancedBufferGeometry){let De=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,zi=Math.min(te.instanceCount,De);lt.renderInstances(at,Rt,zi)}else lt.render(at,Rt)};function ft(C,Z,te){C.transparent===!0&&C.side===pt&&C.forceSinglePass===!1?(C.side=mn,C.needsUpdate=!0,Ya(C,Z,te),C.side=Ei,C.needsUpdate=!0,Ya(C,Z,te),C.side=pt):Ya(C,Z,te)}this.compile=function(C,Z,te=null){te===null&&(te=C),p=it.get(te),p.init(Z),b.push(p),te.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),C!==te&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ne=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let pe=K.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){let Ee=pe[ye];ft(Ee,te,K),ne.add(Ee)}else ft(pe,te,K),ne.add(pe)}),b.pop(),p=null,ne},this.compileAsync=function(C,Z,te=null){let ne=this.compile(C,Z,te);return new Promise(K=>{function pe(){if(ne.forEach(function(ye){Ne.get(ye).currentProgram.isReady()&&ne.delete(ye)}),ne.size===0){K(C);return}setTimeout(pe,10)}Pe.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ai=null;function Bi(C){ai&&ai(C)}function Rd(){hr.stop()}function Cd(){hr.start()}let hr=new _m;hr.setAnimationLoop(Bi),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(C){ai=C,oe.setAnimationLoop(C),C===null?hr.stop():hr.start()},oe.addEventListener("sessionstart",Rd),oe.addEventListener("sessionend",Cd),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Z),Z=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Z,R),p=it.get(C,b.length),p.init(Z),b.push(p),O.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),N.setFromProjectionMatrix(O),j=this.localClippingEnabled,W=de.init(this.clippingPlanes,j),m=Se.get(C,M.length),m.init(),M.push(m),oe.enabled===!0&&oe.isPresenting===!0){let pe=_.xr.getDepthSensingMesh();pe!==null&&$c(pe,Z,-1/0,_.sortObjects)}$c(C,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(F,se),re=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,re&&Be.addToRenderList(m,C),this.info.render.frame++,W===!0&&de.beginShadows();let te=p.state.shadowsArray;we.render(te,C,Z),W===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,K=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let pe=Z.cameras;if(K.length>0)for(let ye=0,Ee=pe.length;ye<Ee;ye++){let Re=pe[ye];Pd(ne,K,C,Re)}re&&Be.render(C);for(let ye=0,Ee=pe.length;ye<Ee;ye++){let Re=pe[ye];Id(m,C,Re,Re.viewport)}}else K.length>0&&Pd(ne,K,C,Z),re&&Be.render(C),Id(m,C,Z);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,Z),wt.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],W===!0&&de.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function $c(C,Z,te,ne){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||N.intersectsSprite(C)){ne&&z.setFromMatrixPosition(C.matrixWorld).applyMatrix4(O);let ye=ae.update(C),Ee=C.material;Ee.visible&&m.push(C,ye,Ee,te,z.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||N.intersectsObject(C))){let ye=ae.update(C),Ee=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),z.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),z.copy(ye.boundingSphere.center)),z.applyMatrix4(C.matrixWorld).applyMatrix4(O)),Array.isArray(Ee)){let Re=ye.groups;for(let Ve=0,We=Re.length;Ve<We;Ve++){let Ce=Re[Ve],at=Ee[Ce.materialIndex];at&&at.visible&&m.push(C,ye,at,te,z.z,Ce)}}else Ee.visible&&m.push(C,ye,Ee,te,z.z,null)}}let pe=C.children;for(let ye=0,Ee=pe.length;ye<Ee;ye++)$c(pe[ye],Z,te,ne)}function Id(C,Z,te,ne){let K=C.opaque,pe=C.transmissive,ye=C.transparent;p.setupLightsView(te),W===!0&&de.setGlobalState(_.clippingPlanes,te),ne&&Ae.viewport(A.copy(ne)),K.length>0&&qa(K,Z,te),pe.length>0&&qa(pe,Z,te),ye.length>0&&qa(ye,Z,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Pd(C,Z,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new In(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Ma:ji,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let pe=p.state.transmissionRenderTarget[ne.id],ye=ne.viewport||A;pe.setSize(ye.z,ye.w);let Ee=_.getRenderTarget();_.setRenderTarget(pe),_.getClearColor(k),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),re&&Be.render(te);let Re=_.toneMapping;_.toneMapping=Os;let Ve=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),W===!0&&de.setGlobalState(_.clippingPlanes,ne),qa(C,te,ne),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ce=0,at=Z.length;Ce<at;Ce++){let Tt=Z[Ce],Rt=Tt.object,Cn=Tt.geometry,lt=Tt.material,De=Tt.group;if(lt.side===pt&&Rt.layers.test(ne.layers)){let zi=lt.side;lt.side=mn,lt.needsUpdate=!0,Ld(Rt,te,ne,Cn,lt,De),lt.side=zi,lt.needsUpdate=!0,We=!0}}We===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}_.setRenderTarget(Ee),_.setClearColor(k,Q),Ve!==void 0&&(ne.viewport=Ve),_.toneMapping=Re}function qa(C,Z,te){let ne=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,pe=C.length;K<pe;K++){let ye=C[K],Ee=ye.object,Re=ye.geometry,Ve=ne===null?ye.material:ne,We=ye.group;Ee.layers.test(te.layers)&&Ld(Ee,Z,te,Re,Ve,We)}}function Ld(C,Z,te,ne,K,pe){C.onBeforeRender(_,Z,te,ne,K,pe),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(_,Z,te,ne,C,pe),K.transparent===!0&&K.side===pt&&K.forceSinglePass===!1?(K.side=mn,K.needsUpdate=!0,_.renderBufferDirect(te,Z,ne,K,C,pe),K.side=Ei,K.needsUpdate=!0,_.renderBufferDirect(te,Z,ne,K,C,pe),K.side=pt):_.renderBufferDirect(te,Z,ne,K,C,pe),C.onAfterRender(_,Z,te,ne,K,pe)}function Ya(C,Z,te){Z.isScene!==!0&&(Z=$);let ne=Ne.get(C),K=p.state.lights,pe=p.state.shadowsArray,ye=K.state.version,Ee=Le.getParameters(C,K.state,pe,Z,te),Re=Le.getProgramCacheKey(Ee),Ve=ne.programs;ne.environment=C.isMeshStandardMaterial?Z.environment:null,ne.fog=Z.fog,ne.envMap=(C.isMeshStandardMaterial?ee:E).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",Ge),Ve=new Map,ne.programs=Ve);let We=Ve.get(Re);if(We!==void 0){if(ne.currentProgram===We&&ne.lightsStateVersion===ye)return Ud(C,Ee),We}else Ee.uniforms=Le.getUniforms(C),C.onBeforeCompile(Ee,_),We=Le.acquireProgram(Ee,Re),Ve.set(Re,We),ne.uniforms=Ee.uniforms;let Ce=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ce.clippingPlanes=de.uniform),Ud(C,Ee),ne.needsLights=xg(C),ne.lightsStateVersion=ye,ne.needsLights&&(Ce.ambientLightColor.value=K.state.ambient,Ce.lightProbe.value=K.state.probe,Ce.directionalLights.value=K.state.directional,Ce.directionalLightShadows.value=K.state.directionalShadow,Ce.spotLights.value=K.state.spot,Ce.spotLightShadows.value=K.state.spotShadow,Ce.rectAreaLights.value=K.state.rectArea,Ce.ltc_1.value=K.state.rectAreaLTC1,Ce.ltc_2.value=K.state.rectAreaLTC2,Ce.pointLights.value=K.state.point,Ce.pointLightShadows.value=K.state.pointShadow,Ce.hemisphereLights.value=K.state.hemi,Ce.directionalShadowMap.value=K.state.directionalShadowMap,Ce.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ce.spotShadowMap.value=K.state.spotShadowMap,Ce.spotLightMatrix.value=K.state.spotLightMatrix,Ce.spotLightMap.value=K.state.spotLightMap,Ce.pointShadowMap.value=K.state.pointShadowMap,Ce.pointShadowMatrix.value=K.state.pointShadowMatrix),ne.currentProgram=We,ne.uniformsList=null,We}function Dd(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=lo.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Ud(C,Z){let te=Ne.get(C);te.outputColorSpace=Z.outputColorSpace,te.batching=Z.batching,te.batchingColor=Z.batchingColor,te.instancing=Z.instancing,te.instancingColor=Z.instancingColor,te.instancingMorph=Z.instancingMorph,te.skinning=Z.skinning,te.morphTargets=Z.morphTargets,te.morphNormals=Z.morphNormals,te.morphColors=Z.morphColors,te.morphTargetsCount=Z.morphTargetsCount,te.numClippingPlanes=Z.numClippingPlanes,te.numIntersection=Z.numClipIntersection,te.vertexAlphas=Z.vertexAlphas,te.vertexTangents=Z.vertexTangents,te.toneMapping=Z.toneMapping}function mg(C,Z,te,ne,K){Z.isScene!==!0&&(Z=$),D.resetTextureUnits();let pe=Z.fog,ye=ne.isMeshStandardMaterial?Z.environment:null,Ee=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_n,Re=(ne.isMeshStandardMaterial?ee:E).get(ne.envMap||ye),Ve=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,We=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ce=!!te.morphAttributes.position,at=!!te.morphAttributes.normal,Tt=!!te.morphAttributes.color,Rt=Os;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=_.toneMapping);let Cn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,lt=Cn!==void 0?Cn.length:0,De=Ne.get(ne),zi=p.state.lights;if(W===!0&&(j===!0||C!==v)){let Zn=C===v&&ne.id===y;de.setState(ne,C,Zn)}let ct=!1;ne.version===De.__version?(De.needsLights&&De.lightsStateVersion!==zi.state.version||De.outputColorSpace!==Ee||K.isBatchedMesh&&De.batching===!1||!K.isBatchedMesh&&De.batching===!0||K.isBatchedMesh&&De.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&De.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&De.instancing===!1||!K.isInstancedMesh&&De.instancing===!0||K.isSkinnedMesh&&De.skinning===!1||!K.isSkinnedMesh&&De.skinning===!0||K.isInstancedMesh&&De.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&De.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&De.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&De.instancingMorph===!1&&K.morphTexture!==null||De.envMap!==Re||ne.fog===!0&&De.fog!==pe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==de.numPlanes||De.numIntersection!==de.numIntersection)||De.vertexAlphas!==Ve||De.vertexTangents!==We||De.morphTargets!==Ce||De.morphNormals!==at||De.morphColors!==Tt||De.toneMapping!==Rt||De.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,De.__version=ne.version);let li=De.currentProgram;ct===!0&&(li=Ya(ne,Z,K));let Br=!1,On=!1,Yo=!1,Ct=li.getUniforms(),Ti=De.uniforms;if(Ae.useProgram(li.program)&&(Br=!0,On=!0,Yo=!0),ne.id!==y&&(y=ne.id,On=!0),Br||v!==C){Ae.buffers.depth.getReversed()?(L.copy(C.projectionMatrix),Tx(L),Ax(L),Ct.setValue(B,"projectionMatrix",L)):Ct.setValue(B,"projectionMatrix",C.projectionMatrix),Ct.setValue(B,"viewMatrix",C.matrixWorldInverse);let ws=Ct.map.cameraPosition;ws!==void 0&&ws.setValue(B,H.setFromMatrixPosition(C.matrixWorld)),Oe.logarithmicDepthBuffer&&Ct.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ct.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,On=!0,Yo=!0)}if(K.isSkinnedMesh){Ct.setOptional(B,K,"bindMatrix"),Ct.setOptional(B,K,"bindMatrixInverse");let Zn=K.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),Ct.setValue(B,"boneTexture",Zn.boneTexture,D))}K.isBatchedMesh&&(Ct.setOptional(B,K,"batchingTexture"),Ct.setValue(B,"batchingTexture",K._matricesTexture,D),Ct.setOptional(B,K,"batchingIdTexture"),Ct.setValue(B,"batchingIdTexture",K._indirectTexture,D),Ct.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&Ct.setValue(B,"batchingColorTexture",K._colorsTexture,D));let Zo=te.morphAttributes;if((Zo.position!==void 0||Zo.normal!==void 0||Zo.color!==void 0)&&ke.update(K,te,li),(On||De.receiveShadow!==K.receiveShadow)&&(De.receiveShadow=K.receiveShadow,Ct.setValue(B,"receiveShadow",K.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Ti.envMap.value=Re,Ti.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Z.environment!==null&&(Ti.envMapIntensity.value=Z.environmentIntensity),On&&(Ct.setValue(B,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&gg(Ti,Yo),pe&&ne.fog===!0&&_e.refreshFogUniforms(Ti,pe),_e.refreshMaterialUniforms(Ti,ne,G,q,p.state.transmissionRenderTarget[C.id]),lo.upload(B,Dd(De),Ti,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(lo.upload(B,Dd(De),Ti,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ct.setValue(B,"center",K.center),Ct.setValue(B,"modelViewMatrix",K.modelViewMatrix),Ct.setValue(B,"normalMatrix",K.normalMatrix),Ct.setValue(B,"modelMatrix",K.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Zn=ne.uniformsGroups;for(let ws=0,Ts=Zn.length;ws<Ts;ws++){let Nd=Zn[ws];X.update(Nd,li),X.bind(Nd,li)}}return li}function gg(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function xg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Z,te){Ne.get(C.texture).__webglTexture=Z,Ne.get(C.depthTexture).__webglTexture=te;let ne=Ne.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){let te=Ne.get(C);te.__webglFramebuffer=Z,te.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,te=0){R=C,S=Z,w=te;let ne=!0,K=null,pe=!1,ye=!1;if(C){let Re=Ne.get(C);if(Re.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(B.FRAMEBUFFER,null),ne=!1;else if(Re.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Re.__hasExternalTextures)D.rebindTextures(C,Ne.get(C.texture).__webglTexture,Ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ce=C.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&Ne.has(Ce)&&(C.width!==Ce.image.width||C.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ye=!0);let We=Ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(We[Z])?K=We[Z][te]:K=We[Z],pe=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?K=Ne.get(C).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[te]:K=We,A.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else A.copy(ie).multiplyScalar(G).floor(),I.copy(Y).multiplyScalar(G).floor(),U=V;if(Ae.bindFramebuffer(B.FRAMEBUFFER,K)&&ne&&Ae.drawBuffers(C,K),Ae.viewport(A),Ae.scissor(I),Ae.setScissorTest(U),pe){let Re=Ne.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Re.__webglTexture,te)}else if(ye){let Re=Ne.get(C.texture),Ve=Z||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.__webglTexture,te||0,Ve)}y=-1},this.readRenderTargetPixels=function(C,Z,te,ne,K,pe,ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){Ae.bindFramebuffer(B.FRAMEBUFFER,Ee);try{let Re=C.texture,Ve=Re.format,We=Re.type;if(!Oe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ne&&te>=0&&te<=C.height-K&&B.readPixels(Z,te,ne,K,Ye.convert(Ve),Ye.convert(We),pe)}finally{let Re=R!==null?Ne.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(B.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(C,Z,te,ne,K,pe,ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Ee=Ee[ye]),Ee){let Re=C.texture,Ve=Re.format,We=Re.type;if(!Oe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=C.width-ne&&te>=0&&te<=C.height-K){Ae.bindFramebuffer(B.FRAMEBUFFER,Ee);let Ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.bufferData(B.PIXEL_PACK_BUFFER,pe.byteLength,B.STREAM_READ),B.readPixels(Z,te,ne,K,Ye.convert(Ve),Ye.convert(We),0);let at=R!==null?Ne.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(B.FRAMEBUFFER,at);let Tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await wx(B,Tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pe),B.deleteBuffer(Ce),B.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,te=0){C.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1]);let ne=Math.pow(2,-te),K=Math.floor(C.image.width*ne),pe=Math.floor(C.image.height*ne),ye=Z!==null?Z.x:0,Ee=Z!==null?Z.y:0;D.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,ye,Ee,K,pe),Ae.unbindTexture()},this.copyTextureToTexture=function(C,Z,te=null,ne=null,K=0){C.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,C=arguments[1],Z=arguments[2],K=arguments[3]||0,te=null);let pe,ye,Ee,Re,Ve,We,Ce,at,Tt,Rt=C.isCompressedTexture?C.mipmaps[K]:C.image;te!==null?(pe=te.max.x-te.min.x,ye=te.max.y-te.min.y,Ee=te.isBox3?te.max.z-te.min.z:1,Re=te.min.x,Ve=te.min.y,We=te.isBox3?te.min.z:0):(pe=Rt.width,ye=Rt.height,Ee=Rt.depth||1,Re=0,Ve=0,We=0),ne!==null?(Ce=ne.x,at=ne.y,Tt=ne.z):(Ce=0,at=0,Tt=0);let Cn=Ye.convert(Z.format),lt=Ye.convert(Z.type),De;Z.isData3DTexture?(D.setTexture3D(Z,0),De=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(D.setTexture2DArray(Z,0),De=B.TEXTURE_2D_ARRAY):(D.setTexture2D(Z,0),De=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);let zi=B.getParameter(B.UNPACK_ROW_LENGTH),ct=B.getParameter(B.UNPACK_IMAGE_HEIGHT),li=B.getParameter(B.UNPACK_SKIP_PIXELS),Br=B.getParameter(B.UNPACK_SKIP_ROWS),On=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Re),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ve),B.pixelStorei(B.UNPACK_SKIP_IMAGES,We);let Yo=C.isDataArrayTexture||C.isData3DTexture,Ct=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Ti=Ne.get(C),Zo=Ne.get(Z),Zn=Ne.get(Ti.__renderTarget),ws=Ne.get(Zo.__renderTarget);Ae.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,ws.__webglFramebuffer);for(let Ts=0;Ts<Ee;Ts++)Yo&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(C).__webglTexture,K,We+Ts),C.isDepthTexture?(Ct&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(Z).__webglTexture,K,Tt+Ts),B.blitFramebuffer(Re,Ve,pe,ye,Ce,at,pe,ye,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ct?B.copyTexSubImage3D(De,K,Ce,at,Tt+Ts,Re,Ve,pe,ye):B.copyTexSubImage2D(De,K,Ce,at,Tt+Ts,Re,Ve,pe,ye);Ae.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ct?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(De,K,Ce,at,Tt,pe,ye,Ee,Cn,lt,Rt.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(De,K,Ce,at,Tt,pe,ye,Ee,Cn,Rt.data):B.texSubImage3D(De,K,Ce,at,Tt,pe,ye,Ee,Cn,lt,Rt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,K,Ce,at,pe,ye,Cn,lt,Rt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,K,Ce,at,Rt.width,Rt.height,Cn,Rt.data):B.texSubImage2D(B.TEXTURE_2D,K,Ce,at,pe,ye,Cn,lt,Rt);B.pixelStorei(B.UNPACK_ROW_LENGTH,zi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),B.pixelStorei(B.UNPACK_SKIP_PIXELS,li),B.pixelStorei(B.UNPACK_SKIP_ROWS,Br),B.pixelStorei(B.UNPACK_SKIP_IMAGES,On),K===0&&Z.generateMipmaps&&B.generateMipmap(De),Ae.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,te=null,ne=null,K=0){return C.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,C=arguments[2],Z=arguments[3],K=arguments[4]||0),oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,te,ne,K)},this.initRenderTarget=function(C){Ne.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,Ae.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}},kl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Mo=class extends nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_u,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new P,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ks=class extends xn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qo=new P,eo=new P,to=new P,no=new fe,ea=new fe,Sm=new Fe,pl=new P,ta=new P,ml=new P,Fp=new fe,Ah=new fe,Op=new fe,Qi=class extends nt{constructor(e=new ks){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new yr(n,3,0,!1)),Qr.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),Sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;gl(pl.set(-.5,-.5,0),to,o,eo,s,r),gl(ta.set(.5,-.5,0),to,o,eo,s,r),gl(ml.set(.5,.5,0),to,o,eo,s,r),Fp.set(0,0),Ah.set(1,0),Op.set(1,1);let a=e.ray.intersectTriangle(pl,ta,ml,!1,Qo);if(a===null&&(gl(ta.set(-.5,.5,0),to,o,eo,s,r),Ah.set(0,1),a=e.ray.intersectTriangle(pl,ml,ta,!1,Qo),a===null))return;let l=e.ray.origin.distanceTo(Qo);l<e.near||l>e.far||t.push({distance:l,point:Qo.clone(),uv:Ds.getInterpolation(Qo,pl,ta,ml,Fp,Ah,Op,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Bp=new P,zp=new Ze,kp=new Ze,yM=new P,Vp=new Fe,xl=new P,Eh=new Sn,Hp=new Fe,Rh=new _o,Vl=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zd,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingSphere.expandByPoint(xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(s),e.ray.intersectsSphere(Eh)!==!1&&(Hp.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(Hp),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;zp.fromBufferAttribute(s.attributes.skinIndex,e),kp.fromBufferAttribute(s.attributes.skinWeight,e),Bp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=kp.getComponent(r);if(o!==0){let a=zp.getComponent(r);Vp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yM.copy(Bp).applyMatrix4(Vp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},xa=class extends nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vs=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,h=gn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gp=new Fe,MM=new Fe,Hl=class i{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:MM;Gp.multiplyMatrices(a,t[r]),Gp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vs(t,e,e,Jn,pi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xa),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},es=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},io=new Fe,Wp=new Fe,_l=[],Xp=new ln,bM=new Fe,na=new Ke,ia=new Sn,wn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),Xp.copy(e.boundingBox).applyMatrix4(io),this.boundingBox.union(Xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),ia.copy(e.boundingSphere).applyMatrix4(io),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),Wp.multiplyMatrices(n,io),na.matrixWorld=Wp,na.raycast(e,_l);for(let o=0,a=_l.length;o<a;o++){let l=_l[o];l.instanceId=r,l.object=this,t.push(l)}_l.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,rf,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},_a=class extends xn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gl=new P,Wl=new P,qp=new Fe,sa=new _o,vl=new Sn,Ch=new P,Yp=new P,So=class extends nt{constructor(e=new $e,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gl.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gl.distanceTo(Wl);e.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,e.ray.intersectsSphere(vl)===!1)return;qp.copy(s).invert(),sa.copy(e.ray).applyMatrix4(qp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=c){let p=h.getX(g),M=h.getX(g+1),b=yl(this,e,sa,l,p,M);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(d),p=yl(this,e,sa,l,g,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=c){let p=yl(this,e,sa,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){let g=yl(this,e,sa,l,x-1,d);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Zp=new P,Kp=new P,Xl=class extends So{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zp.fromBufferAttribute(t,s),Kp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zp.distanceTo(Kp);e.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ql=class extends So{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ts=class extends xn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jp=new Fe,Nu=new _o,Ml=new Sn,bl=new P,Ri=class extends nt{constructor(e=new $e,t=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;jp.copy(s).invert(),Nu.copy(e.ray).applyMatrix4(jp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,g=d;x<g;x++){let m=c.getX(x);bl.fromBufferAttribute(u,m),Jp(bl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,g=d;x<g;x++)bl.fromBufferAttribute(u,x),Jp(bl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Yl=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,l=new Fe;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos($t(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zl=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fu=class extends Zl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Sl=new P,Ih=new uf,Ph=new uf,Lh=new uf,ns=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sl.subVectors(s[0],s[1]).add(s[0]),c=Sl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Ih.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,g,m),Ph.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,g,m),Lh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Ih.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ph.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ih.calc(l),Ph.calc(l),Lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ou=class extends gi{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bu=class extends gi{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y),da(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zu=class extends gi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ku=class extends gi{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends gi{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,s.x,r.x,o.x),fa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends gi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,s.x,r.x,o.x),fa(e,s.y,r.y,o.y),fa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hu=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($p(a,l.x,c.x,h.x,u.x),$p(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},IM=Object.freeze({__proto__:null,ArcCurve:Fu,CatmullRomCurve3:ns,CubicBezierCurve:Ou,CubicBezierCurve3:Bu,EllipseCurve:Zl,LineCurve:zu,LineCurve3:ku,QuadraticBezierCurve:Vu,QuadraticBezierCurve3:Kl,SplineCurve:Hu}),Ci=class i extends $e{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$t(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new fe,d=new P,x=new P,g=new P,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(x)}for(let M=0;M<=t;M++){let b=n+M*h*s,_=Math.sin(b),T=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),f.x=M/t,f.y=S/(e.length-1),a.push(f.x,f.y);let w=l[3*S+0]*_,R=l[3*S+1],y=l[3*S+0]*T;c.push(w,R,y)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let _=b+M*e.length,T=_,S=_+e.length,w=_+e.length+1,R=_+1;r.push(T,S,R),r.push(w,R,S)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wo=class i extends $e{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qn=class i extends $e{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,g=[],m=n/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function M(){let _=new P,T=new P,S=0,w=(t-e)/n;for(let R=0;R<=r;R++){let y=[],v=R/r,A=v*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,k=U*l+a,Q=Math.sin(k),J=Math.cos(k);T.x=A*Q,T.y=-v*n+m,T.z=A*J,u.push(T.x,T.y,T.z),_.set(Q,w,J).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-v),y.push(x++)}g.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let v=g[y][R],A=g[y+1][R],I=g[y+1][R+1],U=g[y][R+1];(e>0||y!==0)&&(h.push(v,A,U),S+=3),(t>0||y!==r-1)&&(h.push(A,I,U),S+=3)}c.addGroup(p,S,0),p+=S}function b(_){let T=x,S=new fe,w=new P,R=0,y=_===!0?e:t,v=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),x++;let A=x;for(let I=0;I<=s;I++){let k=I/s*l+a,Q=Math.cos(k),J=Math.sin(k);w.x=y*J,w.y=m*v,w.z=y*Q,u.push(w.x,w.y,w.z),f.push(0,v,0),S.x=Q*.5+.5,S.y=J*.5*v+.5,d.push(S.x,S.y),x++}for(let I=0;I<s;I++){let U=T+I,k=A+I;_===!0?h.push(k,k+1,U):h.push(k+1,k,U),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jl=class i extends $e{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new P,_=new P,T=new P;for(let S=0;S<t.length;S+=3)d(t[S+0],b),d(t[S+1],_),d(t[S+2],T),l(b,_,T,M)}function l(M,b,_,T){let S=T+1,w=[];for(let R=0;R<=S;R++){w[R]=[];let y=M.clone().lerp(_,R/S),v=b.clone().lerp(_,R/S),A=S-R;for(let I=0;I<=A;I++)I===0&&R===S?w[R][I]=y:w[R][I]=y.clone().lerp(v,I/A)}for(let R=0;R<S;R++)for(let y=0;y<2*(S-R)-1;y++){let v=Math.floor(y/2);y%2===0?(f(w[R][v+1]),f(w[R+1][v]),f(w[R][v])):(f(w[R][v+1]),f(w[R+1][v+1]),f(w[R+1][v]))}}function c(M){let b=new P;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let M=new P;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(_,1-T)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],T=o[M+4],S=Math.max(b,_,T),w=Math.min(b,_,T);S>.9&&w<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,b){let _=M*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function x(){let M=new P,b=new P,_=new P,T=new P,S=new fe,w=new fe,R=new fe;for(let y=0,v=0;y<r.length;y+=9,v+=6){M.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),S.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),T.copy(M).add(b).add(_).divideScalar(3);let A=m(T);g(S,v+0,M,A),g(w,v+2,b,A),g(R,v+4,_,A)}}function g(M,b,_,T){T<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Jl=class i extends jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$l=class i extends jl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Tn=class i extends $e{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(S+_,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=h[p][M+1],_=h[p][M],T=h[p+1][M],S=h[p+1][M+1];(p!==0||o>0)&&d.push(b,_,S),(p!==n-1||l<Math.PI)&&d.push(_,T,S)}this.setIndex(d),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(g,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hs=class i extends $e{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,M=(s+1)*d+x;o.push(g,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Gs=class i extends $e{constructor(e=new Kl(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new fe,h=new P,u=[],f=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function g(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),p()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],T=o.binormals[b];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,R=Math.sin(w),y=-Math.cos(w);l.x=y*_.x+R*T.x,l.y=y*_.y+R*T.y,l.z=y*_.z+R*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let T=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),w=(s+1)*b+_,R=(s+1)*(b-1)+_;x.push(T,S,R),x.push(S,w,R)}}function M(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)c.x=b/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new IM[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},To=class extends xn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends To{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ei=class extends xn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zt=class extends xn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};Ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kd,endingEnd:kd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vd:r=e,a=2*t-n;break;case Hd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vd:o=e,l=2*n-t;break;case Hd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-f*m+2*f*g-f*x,M=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,b=(-1-d)*m+(1.5+d)*g+.5*x,_=d*m-d*g;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+M*o[c+T]+b*o[l+T]+_*o[u+T];return r}},Wu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Xu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wl(t,this.TimeBufferType),this.values=wl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wl(e.times,Array),values:wl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case Qc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&PM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[f+x]||g!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=go;Xs=class extends ti{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="bool";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=mo;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;Ql=class extends ti{};Ql.prototype.ValueTypeName="color";is=class extends ti{};is.prototype.ValueTypeName="number";qu=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ss=class extends ti{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;qs=class extends ti{constructor(e,t,n){super(e,t,n)}};qs.prototype.ValueTypeName="string";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=mo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;rs=class extends ti{};rs.prototype.ValueTypeName="vector";ec=class{constructor(e="",t=-1,n=[],s=jg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=mi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(UM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ti.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=LM(l);l=Qp(l,1,h),c=Qp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,x,g){if(d.length!==0){let m=[],p=[];wm(d,m,p,x),m.length!==0&&g.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let g=0;g<f[x].morphTargets.length;g++)d[f[x].morphTargets[g]]=-1;for(let g in d){let m=[],p=[];for(let M=0;M!==f[x].morphTargets.length;++M){let b=f[x];m.push(b.time),p.push(b.morphTarget===g?1:0)}s.push(new is(".morphTargetInfluence["+g+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(rs,d+".position",f,"pos",s),n(ss,d+".quaternion",f,"rot",s),n(rs,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Us={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},NM=new Yu,os=class{constructor(e){this.manager=e!==void 0?e:NM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";Xi={},Zu=class extends Error{constructor(e,t){super(e),this.response=t}},va=class extends os{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Us.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:s});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Xi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,x=d!==0,g=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:b,value:_})=>{if(b)p.close();else{g+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:d});for(let S=0,w=h.length;S<w;S++){let R=h[S];R.onProgress&&R.onProgress(T)}p.enqueue(_),M()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Zu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(x=>d.decode(x))}}}).then(c=>{Us.add(e,c);let h=Xi[e];delete Xi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Ku=class extends os{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Us.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ga("img");function l(){h(),Us.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},tc=class extends os{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new Ku(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ao=class extends nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nc=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dh=new Fe,em=new P,tm=new P,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;em.setFromMatrixPosition(e.matrixWorld),t.position.copy(em),tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tm),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ju=class extends ya{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=xo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ic=class extends Ao{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nt.DEFAULT_UP),this.updateMatrix(),this.target=new nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},nm=new Fe,ra=new P,Uh=new P,Ju=class extends ya{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(ra),Uh.copy(n.position),Uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uh),n.updateMatrixWorld(),s.makeTranslation(-ra.x,-ra.y,-ra.z),nm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nm)}},as=class extends Ao{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ju}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$u=class extends ya{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nt.DEFAULT_UP),this.updateMatrix(),this.target=new nt,this.shadow=new $u}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ys=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},sc=class extends os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Us.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Us.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Us.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Us.add(e,l),r.manager.itemStart(e)}},ff="\\[\\]\\.:\\/",FM=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",OM="[^"+ff.replace("\\.","")+"]",BM=/((?:WC+[\/:])*)/.source.replace("WC",df),zM=/(WCOD+)?/.source.replace("WCOD",OM),kM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),VM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),HM=new RegExp("^"+BM+zM+kM+VM+"$"),GM=["material","materials","bones","map"],Qu=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(FM,"")}static parseTrackName(e){let t=HM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);GM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Qu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];eb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function Io(i,e=!1,t=1){let n=[],s=[],r=[];function o(l,c){let h=l.map(([u,f,d])=>new Sa(u*i,f,d*t).multiplyScalar(.001));for(let u=0;u<l.length;u++){let f=h[Math.min(u+1,l.length-1)].clone().sub(h[Math.max(0,u-1)]).normalize(),d=new Sa().crossVectors(f,new Sa(0,0,1)).normalize(),x=new Sa().crossVectors(f,d),[,,,g,m,p=1]=l[u],M=n.length/3;for(let b=0;b<c;b++){let _=2*pf*b/c,T=h[u].clone().addScaledVector(d,.001*g*Co(_)).addScaledVector(x,.001*m*xi(_));if(n.push(T.x,T.y,T.z),r.push(p,p*.97,p*.93),u){let S=M+b,w=M+(b+1)%c;s.push(S-c,w-c,S,S,w-c,w)}}}}o([[0,31,0,23,29,.67],[0,4,0,20,28,.8],[0,-16,1,21,36],[-2,-37,0,17,37],[-4,-48,0,13,33,.94],[-6,-53,0,1,1,.78]],16);for(let l=0;l<4;l++){let c=25-l*16.8,h=[51,56,52,42][l],u=8.6-l*.38,f=[[-1,-36,c,10,u,.88],[-1,-46,c,9,u]],d=-1,x=-46;for(let[g,m,p]of[[.41,.15,1],[.1,.38,.94],[.24,.55,.85],[.16,.85,.77],[.09,.91,.16]]){let M=m*(e?3.36:1+l*.17);d-=h*g*xi(M),x-=h*g*Co(M),f.push([d,x,c+.022*(x+46)*(l-1.5),u*p,u*p,p===.94?.82:1])}o(f,9)}o([[-2,0,19,14,12],[-12,-17,26,15,13],[-23,-29,32,12,11],[-31,-40,e?22:36,10,10],[-34,-50,e?11:35,8,9],[-34,-54,e?7:33,1,1]],10);let a=new $e;for(let[l,c]of[["position",n],["color",r]])a.setAttribute(l,new Ie(c,3));return a.setIndex(s),a.computeVertexNormals(),a}function dc(i,e,t,n){let s=i.velocity??=new fe,r=i.lag??=new fe,o=.012*xi(2.31*t)+.006*xi(4.37*t);for(let a=Math.min(n,.12);a>0;a-=1/120){let l=Math.min(a,.008333333333333333);for(let c=0;c<2;c++){let h=e.feet[c].z*.84+o,u=r.getComponent(c),f=s.getComponent(c),d=f+l*(195*(h-u)-17*f);s.setComponent(c,d),r.setComponent(c,u+l*d)}}for(let a=0;a<2;a++){let l=e.feet[a].z;i.setComponent(a,l+vt.clamp(r.getComponent(a)-l,-.032,.032))}i.z=Math.max(0,e.feet[0].y),i.w=Math.max(0,e.feet[1].y)}function pc(i,e){let t=i.clone();return t.customProgramCacheKey=()=>e?"soloCotton":"streetCotton",t.onBeforeCompile=n=>{e&&(n.uniforms.folds={value:e}),n.vertexShader=(e?"uniform":"attribute")+` vec4 folds;
`+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float footMix=smoothstep(-.060,.060,position.x);
    float offset=mix(folds.x,folds.y,footMix);
    float lift=mix(folds.z,folds.w,footMix);
    float loose=1.-smoothstep(.12,.845,position.y);
    float ridge=sin(32.*position.x+16.*position.y+offset*8.);
    // Push the outer panel over the calf, leaving enough width at the seam.
    float calf=1.-smoothstep(.11,.56,position.y);
    float reach=mix(min(folds.x,folds.y),max(folds.x,folds.y),smoothstep(-.09,.09,position.z));
    transformed.z+=calf*(.58*offset+.42*reach)+loose*(.038*offset+.006*ridge);
    transformed.y+=loose*(.78*lift+.048*abs(ridge*offset));
    transformed.x*=1.+loose*(.042*ridge+.12*abs(folds.y-folds.x));
  `).replace("#include <beginnormal_vertex>",`
    #include <beginnormal_vertex>
    float lean=mix(folds.x,folds.y,smoothstep(-.060,.060,position.x));
    objectNormal.y+=normal.z*lean*1.6*(1.-smoothstep(.3,.85,position.y));
    objectNormal.x-=normal.z*(folds.y-folds.x)*3.*(1.-smoothstep(.01,.06,abs(position.x)))*(1.-smoothstep(.12,.85,position.y));
  `)},t}function Tm(i){let e=[],t=[],n=[];for(let r=0;r<=24;r++)for(let o=0;o<=36;o++){let a=r/24,l=2*pf*o/36,c=e.length/3,h=r===22||r===23,u=.024+.079*xi(1.81*a),f=xi(10*l+3*a);e.push(i*(.012+.199*a+.012*xi(l*3)*a),.014+.048*a+u*Co(l),.035*a+(.023+.026*a)*xi(l)+.012*f);let d=.67+.3*a+.095*f;n.push(...h?[1,.53,.112]:[d,.029*d,.057*d]),r*o&&t.push(c-38,c-37,c,c-38,c,c-1)}let s=new $e;return s.setAttribute("position",new Ie(e,3)),s.setAttribute("color",new Ie(n,3)),s.setIndex(t),s.computeVertexNormals(),s}function Am(i){let e=new Ht(1,1,20,28),t=e.attributes.position,n=[];for(let s=0;s<t.count;s++){let r=t.getX(s),o=.5-t.getY(s),a=o===25/28||o===23/28,l=xi(12*r+o*3);t.setXYZ(s,i*(.021+o*.074+r*(.064+.087*o)),1.009-o*.235+r*.032*o+.008*l*o,.198+.024*o+.012*l+.007*Co(23*r)),n.push(...a?[1,.58,.126]:[.52+.09*l,.011,.038])}return e.setAttribute("color",new Ie(n,3)),e.computeVertexNormals(),e}function Em(){let i=[];for(let e=0;e<180;e++){let t=e*pf/90,n=.041+.023*Co(5*t);i.push(new Sa(n*Co(t),n*xi(t),.01*xi(10*t)))}return new Gs(new ns(i,!0),180,.006,7,!0)}var xi,Co,pf,Sa,mf=Lt(()=>{Yt();({sin:xi,cos:Co,PI:pf}=Math),Sa=P});function ls(i,e=0){return Math.abs(e)>=19.36?6:Math.min(6,Math.max(0,(i-22)/2))+Math.min(6,Math.max(0,(i-38)/2))}function mc(i,e){let t=Math.abs(i);return e>=59.9?e<74.03&&Math.abs(i-Mr(e))<1.19:e<-27.4?!1:e>50.34?t<6.36:t<2.38&&e>20.76||e>=34.38&&e<=37.62&&t<19.5?!0:t>=19.36&&t<26.12&&e>31.22&&e<40.76?!(i>20.64&&i<25.36&&Math.abs(e-36)<2.39):e>20.76?!1:e<-22.68&&e>-26.8&&t<5.02?Math.abs(t-3.55)>.61||Math.min(Math.abs(e+23),Math.abs(e+26))>.63:t<(e>19.19||e<-20.77?1.88:2.19)}function Rm(i,e,t){let n=Math.max(1,Math.ceil(Math.hypot(e,t)/.15));for(let s=0;s<n;s++){mc(i.x+e/n,i.z)&&(i.x+=e/n);let r=i.z+t/n,o=i.x+Mr(r)-Mr(i.z);mc(o,r)&&(i.x=o,i.z=r)}i.y=ls(i.z,i.x)}var Po,Mr,wa=Lt(()=>{Po=(i,e=0)=>Math.abs(e)<19.36&&(i>22&&i<34||i>38&&i<50),Mr=i=>i<60?0:1.35*Math.sin((i-60)*Math.PI/7.2)});function XM(i,e){if(Im(i)>=19.36)return 6;let t=n=>gf(Math.ceil((e-n)*3),0,36)/6;return t(22)+t(38)}function gc(i=0){let e=()=>({x:0,y:0,z:0,pitch:0,stance:!1,wx:0,wz:0,wy:0});return{feet:[e(),e()],phase:i%1,weight:0,run:0,lift:0,shift:0,swing:0,land:!1}}function xc(i,e,t,n,s,r){let o=i.x===void 0,a=o?0:e.x-i.x,l=o?0:e.z-i.z,c=Cm(a,l),h=o||c>Math.max(.8,r*7),u=r>0&&!h?c/r:0,f=h?0:Im(WM(t-i.yaw)),d=Po(e.z,e.x),x=d?(u>1.85?2:1)/3:gf(.312*n+u*.108,.31,.88),g=u>.045||f>.008,m=i.phase;i.phase=(m+(h?0:(c+.134*f)/(2*x)))%1,i.weight=h?0:Do(i.weight,g?1:0,g?22:13,r),i.run=Do(i.run,vt.smoothstep(u,2.95,4.6),10,r),i.land=!1;let p=br(t),M=Zs(t),b=.56-.17*i.run;for(let _=0;_<2;_++){let T=i.feet[_],S=_?1:-1,w=(i.phase+_*.5)%1,R=gf((w-b)/(1-b),0,1),y=Zs(Lo*R),v=S*.088*n,A=x*b,I=w<b?A-2*x*w:-A*br(Lo*R),U=s*I*i.weight,k=e.x+p*v+M*U,Q=e.z-M*v+p*U,J=w<b&&g&&!h;if(J&&!T.stance&&i.weight>.3&&(i.land=!0),!J||!T.stance||Cm(T.wx-k,T.wz-Q)>.23){let q=h||g?1:1-Pm(-16*r);T.wx+=(k-T.wx)*q,T.wz+=(Q-T.wz)*q,T.wy=XM(T.wx,T.wz)}T.stance=J,T.x=((T.wx-e.x)*p-(T.wz-e.z)*M)/n,T.z=((T.wx-e.x)*M+(T.wz-e.z)*p)/n,T.y=(T.wy-e.y)/n+y*(d?.168:.084+.11*i.run)*i.weight,T.pitch=s*(.33*Zs(2*Lo*R)+.085*y)*i.weight}return i.swing=br(2*Lo*i.phase)*i.weight,i.shift=-.025*Zs(2*Lo*i.phase)*i.weight,i.lift=(.013+.017*i.run)*(1-br(4*Lo*i.phase))*i.weight+(d?.075:0),i.x=e.x,i.z=e.z,i.yaw=t,i}function _c(){let i=[[.069,-.484],[.081,-.478],[.089,-.462],[.086,-.432],[.086,-.38],[.088,-.32],[.087,-.29],[.085,-.265],[.082,-.243],[.082,-.213],[.087,-.175],[.091,-.132],[.094,-.08],[.094,-.035],[.087,0],[.071,.031],[.042,.055],[.001,.061]],e=new Ci(i.map(([n,s])=>new fe(n,s)),28),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=Math.atan2(o,s),l=vt.smoothstep(-r,.1,.48),c=1+.048*Zs(7*a+5*r)+.021*br(12*a-8*r);t.setXYZ(n,s*c,r+.004*Zs(a*6)*l,o*c*(1.05+l*.49)-.016*l)}return e.computeVertexNormals(),e}function vc(i,e){let t=i.clone();return t.side=pt,t.customProgramCacheKey=()=>e?"sleeveSolo":"sleeveCrowd",t.onBeforeCompile=n=>{e&&(n.uniforms.elbow=e),n.vertexShader=(e?"uniform float elbow;":"attribute float elbow;")+`
   mat2 elbowTurn(float y){
    float a=elbow*(1.-smoothstep(-.34,-.174,y));
    return mat2(cos(a),sin(a),-sin(a),cos(a));
   }
  `+n.vertexShader.replace("#include <beginnormal_vertex>",`
    #include <beginnormal_vertex>
    objectNormal.yz=elbowTurn(position.y)*objectNormal.yz;
  `).replace("#include <begin_vertex>",`
    #include <begin_vertex>
    transformed.yz=elbowTurn(position.y)*(position.yz+vec2(.26,0.))-vec2(.26,0.);
    transformed.x*=1.+.08*abs(elbow)*exp(-800.*pow(abs(position.y+.26),2.));
  `)},t}function yc(i,e,t){i.position.set(0,-.26-.235*br(e),-.235*Zs(e)),i.rotation.set(e+t,0,.32*t)}var Zs,br,Lo,Im,Cm,Pm,gf,Do,WM,xf=Lt(()=>{Yt();wa();({sin:Zs,cos:br,PI:Lo,abs:Im,hypot:Cm,exp:Pm}=Math),gf=vt.clamp,Do=(i,e,t,n)=>i+(e-i)*(1-Pm(-t*n)),WM=i=>Math.atan2(Zs(i),br(i))});function bc(i,e=!1){let t=[],n=[],s=[],r=[[.33,.007],[.294,.045],[.22,.079],[.08,.092],[-.056,.076],[-.19,.039],[-.258,.018]];for(let f=0;f<r.length;f++){let[d,x]=r[f];for(let g=0;g<=16;g++){let m=Math.PI*g/8,p=t.length/3;t.push(d,Math.cos(m)*x,.78*Math.sin(m)*x),s.push(f/7,g/16),g&&f&&n.push(p-18,p-1,p,p-18,p,p-17)}}function o(f){let d=t.length/3;for(let x of f)t.push(...x),s.push(.95,.5);for(let x=2;x<f.length;x++)n.push(d,d+x-1,d+x)}for(let f of[-1,1])o([[-.231,0,0],[-.37,.096*f,.01],[-.35,.053*f,.002],[-.31,0,-.01]]),o([[.18,-.01,f*.05],[.093,-.043,.145*f],[.028,-.03,f*.152],[.055,-.018,f*.063]]);o([[.1,.086,0],[-.07,.123,0],[-.18,.045,0]]);let a=new $e;a.setIndex(n),a.setAttribute("position",new Ie(t,3)),a.setAttribute("uv",new Ie(s,2));let l={value:0},c=new yt({defines:e?{TANK:1}:{},side:pt,uniforms:{time:l},vertexShader:`uniform float time;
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
   }`}),h=new wn(a,c,12),u=new nt;return h.frustumCulled=!1,i.add(h),f=>{l.value=f;for(let d=0;d<12;d++){if(e){let p=f*(.27+.034*(d%4))+d*2.4,M=2*p+d*.83;u.position.set(-3.22+.292*Mc(M),1.092+.013*Mc(f+d),12+1.239*Mc(p)),u.rotation.set(.04*Mc(d+f),Math.atan2(-1.239*Math.cos(p),.584*Math.cos(M)),0),u.scale.set(.25,.341,.37).multiplyScalar(.79+d%5*.065),u.updateMatrix(),h.setMatrixAt(d,u.matrix);continue}let x=f*(.093+.008*(d%4))+d*2.4,g=-23-12*Math.floor(d/4)+4.35*Math.sin(x),m=29.77+.91*Math.cos(x)+.24*Math.sin(d*45);u.position.set(g,3.76+.072*Math.sin(x*3+d),m),u.rotation.set(.07*Math.sin(f+d),Math.atan2(.91*Math.sin(x),4.35*Math.cos(x)),0),u.scale.setScalar(.61+d%4*.122),u.updateMatrix(),h.setMatrixAt(d,u.matrix)}h.instanceMatrix.needsUpdate=!0}}var Mc,_f=Lt(()=>{Yt();({sin:Mc}=Math)});function ni(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ta.copy(e),Ta[n]=0,Ta.normalize();let c=.5*o/(o+a),h=1-Ta.angleTo(i)/l;return Math.sign(Ta[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ta,Sc,Lm=Lt(()=>{Yt();Ta=new P;Sc=class extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,l=new P,c=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,x=new P,g=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:x.set(1,0,0),f[p+0]=ni(x,l,"z","y",r,n),f[p+1]=1-ni(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[p+0]=1-ni(x,l,"z","y",r,n),f[p+1]=1-ni(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[p+0]=1-ni(x,l,"x","z",r,e),f[p+1]=ni(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[p+0]=1-ni(x,l,"x","z",r,e),f[p+1]=1-ni(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[p+0]=1-ni(x,l,"x","y",r,e),f[p+1]=1-ni(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[p+0]=ni(x,l,"x","y",r,e),f[p+1]=1-ni(x,l,"y","x",r,t);break}}}});function Um(i){let e=new Ke(new Tn(208,60,40),new yt({side:mn,depthWrite:!1,uniforms:{field:{value:An},clock:Ii,dusk:cs},vertexShader:`varying vec3 dir;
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
  }`}));e.renderOrder=-20,i.add(e);for(let t=0;t<3;t++){let s=new Ht(1,1,1536,5),r=s.attributes.position;for(let a=0;a<=1536;a++){let l=a/1536*Math.PI*2,c=16+t*4+5*Math.sin(l*6+t)+2*Math.sin(15*l+5*t)+1.1*Math.sin(42*l)+.5*Math.cos(131*l)+Ks()*.85;for(let h=0;h<=5;h++){let u=119+16*t-6*h+3*Math.sin(29*l);r.setX(h*1537+a,Math.sin(l)*u),r.setY(h*1537+a,c-(c+8)*h/5),r.setZ(h*1537+a,Math.cos(l)*u)}}let o=new Ke(s,new yt({side:pt,uniforms:{dusk:cs,id:{value:t}},vertexShader:"varying float altitude;void main(){altitude=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float altitude; uniform float id,dusk;
    void main(){
     float haze=.12+id*.29+.23*(1.-smoothstep(1.,24.,altitude));
     vec3 rgb=mix(vec3(.051,.042,.109),vec3(.67,.19,.217),haze);
     gl_FragColor=vec4(mix(rgb,vec3(.012,.018,.061)+.04*haze,dusk),1.);
     #include <colorspace_fragment>
    }`}));o.layers.enable(1),o.layers.enable(2),i.add(o)}return e}function Nm(){let i=[],e=[];function t(r,o,a,l){i.push(r,o,a),e.push(l*.82,l,l*.87)}for(let r=0;r<58;r++){let o=r*2.39996,a=Math.sqrt(Ks()),l=a*Math.sin(o),c=a*Math.cos(o),h=(Ks()-.43)*1.25*Math.sqrt(1-a*a),u=.045+.067*Ks(),f=.14+Ks()*.24,d=Math.sin(o)*f,x=Math.cos(o)*f,g=Math.cos(o)*u,m=-Math.sin(o)*u,p=(Ks()-.48)*.35,M=.59+.42*Ks()+.43*h;for(let b of[-1,1])t(l,h,c,M*.52),t(l+.48*d+b*g,h+p*.6+.048,c+.48*x+b*m,M),t(l+d,h+p,c+x,M*1.3)}let n=new $e;n.setAttribute("position",new Ie(i,3)),n.setAttribute("color",new Ie(e,3)),n.computeVertexNormals();let s=new zt({side:pt,vertexColors:!0,emissive:397326});return s.onBeforeCompile=r=>{r.uniforms.wind=Ii,r.vertexShader=`uniform float wind;
`+r.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float gust=sin(anchor.x*.7+anchor.z*.33+wind*1.57);
   transformed.x+=.052*gust+.023*sin(wind*3.8+anchor.y+position.x*4.);
   transformed.y+=.033*sin(anchor.z+wind*2.3+position.z*4.);
  `)},[n,s]}var Dm,Ks,Ii,cs,vf,An,Aa=Lt(()=>{Yt();Dm=113,Ks=()=>(Dm=Dm*16807%2147483647)/2147483647,Ii={value:0},cs={value:0},vf=new Uint8Array(256*256*4);for(let i=0;i<vf.length;i++)vf[i]=Ks()*256;An=new Vs(vf,256,256);An.wrapS=An.wrapT=sn;An.magFilter=An.minFilter=nn;An.needsUpdate=!0});function yf(i){let e=js(5518118,56);return e.customProgramCacheKey=()=>String(i),e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float line=exp(-135.*pow(abs(r.y-.74),2.))*(.32+.68*smoothstep(.2,.8,abs(r.x)));
   float pin=pow(max(0.,dot(r,normalize(vec3(-.21,.62,.78)))),90.);
   float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=vec3(1.,.82,.61)*(line*.69+pin+.23*fres)*${i.toFixed(2)};
   #include <opaque_fragment>
  `)},e}function Uo(i,e=32){let t=new Ci(i.map(([n,s])=>new fe(n,s)),e);return t.computeVertexNormals(),t}function qM(i,e){return new Gs(new ns(i.map(t=>new P(...t))),i.length*3,e,6,!1)}function Mf(i){let e=new Tn(1,32,22),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+i*(Gn(s*12+r*7)*_i(o*19)+Gn(r*18+s*21)*.48+_i(o*39+r*29)*.24);t.setXYZ(n,a*s,a*r,a*o)}return e.computeVertexNormals(),e}function Bm(i,e,t,n){let s=44,r=()=>(s=s*16807%2147483647)/2147483647,o=js(1249036,13),a=yf(.85),l=yf(.36),c=yf(.65),h=js(3284492,27,{bumpMap:An,bumpScale:.0016}),u=js(7891317,36,{bumpMap:An,bumpScale:.003}),f=new cn,d=new Sc(1,1,1,2,.12),x=new Ht,g=new Tn(1,18,12),m=new Tn(1,9,6),p=new Qn(1,1,1,26),M=new Hs(1,.035,6,36),b=Mf(.008),_=Mf(.038),T=Mf(.064),S=t(512,256,q=>{q.fillStyle="#1c3048",q.fillRect(0,0,512,256),q.strokeStyle="#f5e5ad",q.lineWidth=4;for(let G of[12,24,232,244])q.beginPath(),q.moveTo(0,G),q.lineTo(512,G),q.stroke();q.beginPath(),q.arc(256,128,81,0,mt*2),q.stroke(),q.fillStyle="#fff0ba",q.font="bold 116px serif",q.textAlign="center",q.fillText("\u796D",256,168);for(let G of[58,121,391,454])for(let F=0;F<5;F++)q.save(),q.translate(G,128),q.rotate(F*mt*.4),q.beginPath(),q.ellipse(0,13,6,13,0,0,7),q.fill(),q.restore()}),w=js(1578017,9,{map:S}),R={};function y(q){if(R[q])return R[q];let G=t(144,544,F=>{F.fillStyle="#ffebb9",F.fillRect(0,0,144,544);for(let se=0;se<3200;se++)F.fillStyle="#693e201a",F.fillRect(r()*144,r()*544,2,1);F.strokeStyle="#a2321c",F.lineWidth=3,F.strokeRect(7,7,130,530),F.textAlign="center",F.font="bold "+Math.min(95,410/q.length)+"px serif",F.fillStyle="#39211d",Array.from(q).forEach((se,ie)=>F.fillText(se,72,266+(ie-(q.length-1)/2)*Math.min(101,421/q.length))),F.fillStyle="#ad3227",F.fillRect(48,463,48,48),F.fillStyle="#fff0bc",F.font="bold 37px serif",F.fillText("\u5BB5",72,501)});return R[q]=new zt({map:G,emissiveMap:G,emissive:9464386})}let v=new Map;function A(q){if(!v.has(q)){let G=t(384,128,F=>{F.fillStyle="#fff2cc",F.fillRect(0,0,384,128),F.textAlign="center",F.fillStyle=F.strokeStyle=q==="\u30E9\u30E0\u30CD"?"#184686":"#972d27",F.lineWidth=5,F.strokeRect(6,6,372,116),F.font="bold 81px serif",F.fillText(q,192,94,314)});v.set(q,js(1381136,12,{map:G}))}return v.get(q)}let I=new Qn(.096,.096,.112,32,1,!0,-mt/2-1.26,2.52),U=[],k=new nt,Q=Uo([[0,0],[.079,0],[.084,.022],[.126,.105],[.151,.159],[.151,.167],[.142,.169],[.134,.157],[.109,.11]]),J=Uo([[0,0],[.078,0],[.09,.016],[.09,.292],[.087,.34],[.046,.404],[.04,.48],[0,.48]]);for(let{s:q,z:G,id:F}of e){let Y=function(L,O,H,z,$,re,ge=1,B=1,rt=1,Pe=0,Oe=0,Ae=0){let ot=L.id+"_"+O.id;ie.has(ot)||ie.set(ot,{g:L,m:O,items:[]}),k.position.set(z,$,re),k.rotation.set(Pe,Oe,Ae,"YXZ"),k.scale.set(ge,B,rt),k.updateMatrix(),ie.get(ot).items.push([k.matrix.clone(),new be(H)])},se=new ht,ie=new Map;i.add(se),se.position.set(0,0,G),se.rotation.y=q<0?mt:0,U.push({root:se,z:G,s:q});let V=(L,O,H,z,$,re,ge,B=o)=>Y(f,B,L,O,H,z,$,re,ge),N=(L,O,H,z,$,re=c)=>Y(M,re,$,L,O,H,z,z,z,-mt/2),W=(L,O,H,z)=>Y(x,n,16777215,L,O,H,z,z,1,-mt/2),j=(L,O,H,z,$,re)=>Y(x,y(L),16777215,O,H,z,$,re,1,0,-mt/2);for(let L=-9;L<=9;L++)V(4334363,5.21,1.8,L*.222,.045,1.36,.025);for(let L=-2;L<=2;L++)Y(x,w,F%2?16773857:16240300,5.1,2.222,L*.774,.757,.455,1,0,-mt/2,L*.013),V(12222524,5.075,2.47,L*.774,.038,.039,.78);for(let L of[-1,1]){for(let z=0;z<2;z++){let $=L*(.8+z*.302);V(9855291,5.064,1.654,$,.038,.74,.214),j(L===-1?Fm[F][1+z]:[F===0?"\u91D1\u9B5A":F===7?"\u6E05\u6DBC":F<8&&F!==2?"\u540D\u7269":"\u8155\u3060\u3081\u3057","\u5BB5\u796D\u308A"][z],5.041,1.655,$,.192,.714),Y(p,o,12622689,5.06,2.047,$,.005,.154,.005)}let O=2.763,H=L*2.09;for(let z=0;z<7;z++)Y(p,o,z%2?11107655:12817760,O,1.27+z*.012,H,.063,.011,.063);Y(g,c,13535554,2.713,1.11,H,.02,.02,.02);for(let z=0;z<6;z++){let $=1.149+z*.024;Y(Q,a,z%2?3298944:16244138,4.976,$,1.52*L,.82,.42,.82),N(4.976,$+.069,1.52*L,.124,16309442)}V(10377518,4.99,1.115,L*1.52,.43,.069,.74)}if(j(Fm[F][0],2.68,1.609,-2.083,.183,.65),V(7157532,2.7,1.609,-2.083,.035,.69,.207),F===0){V(1394002,3.22,.991,0,.94,.06,2.98);let L=new yt({transparent:!0,depthWrite:!1,uniforms:{time:Ii,noiseMap:{value:An}},vertexShader:`varying vec2 v;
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
     }`});Y(x,L,16777215,3.22,1.146,0,.94,2.96,1,-mt/2);for(let O=0;O<4;O++){let H=3.43+.095*O;N(H,1.029,1.683,.098,14435622),Y(p,o,15060635,H,1.026,1.683,.098,.004,.098),V(10368544,H,1.029,1.883,.014,.014,.217)}}if(F===2){let L=Uo([[.23,0],[.26,.035],[.283,.108],[.297,.22],[.289,.35],[.264,.423],[.254,.435]]),O=t(256,256,$=>{$.fillStyle="#f3d296",$.fillRect(0,0,256,256);for(let re=0;re<7e3;re++)$.fillStyle="#77391318",$.fillRect(r()*256,r()*256,2,2);$.translate(128,128),$.strokeStyle=$.fillStyle="#64332a",$.lineWidth=3;for(let re of[118,112,77])$.beginPath(),$.arc(0,0,re,0,2*mt),$.stroke();for(let re=0;re<3;re++)$.rotate(2*mt/3),$.beginPath(),$.arc(0,-42,26,0,mt*2),$.fill(),$.beginPath(),$.moveTo(-24,-51),$.quadraticCurveTo(50,-104,68,0),$.quadraticCurveTo(46,-51,12,-24),$.fill()}),H=js(3614747,18,{map:O}),z=new wo(.262,48);for(let $=-2;$<=2;$++){let re=$*.746,ge=$===0?1.13:.95,B=3.31;W(B,.977,re,.93),Y(L,l,9970199,B,.977,re,ge,ge,ge);for(let Pe of[.034,.407]){Y(p,o,1643298,B,.977+Pe*ge,re,.275*ge,.067*ge,.275*ge);for(let Oe=0;Oe<24;Oe++){let Ae=mt*Oe/12;Y(m,c,13668678,B+.275*ge*Gn(Ae),.977+Pe*ge,re+.275*ge*_i(Ae),.015,.015,.015)}}let rt=.977+.445*ge;N(B,rt,re,.264*ge,15118707),Y(z,H,16777215,B,rt,re,ge,ge,ge,-mt/2);for(let Pe of[-1,1])Y(p,o,14588504,B,rt+.035,re+.047*Pe,.017,.53,.017,0,Pe*.44,mt/2)}}if(F===5){let L=Uo([[0,0],[.279,0],[.343,.1],[.425,.24],[.451,.336],[.448,.371],[.435,.381],[.421,.36],[.387,.25],[.306,.145],[0,.122]],56);Y(L,c,9343637,3.27,.976,0),N(3.27,1.344,0,.445,14991512),Y(p,c,2434612,3.27,1.164,0,.103,.149,.103),N(3.27,1.235,0,.104,13677411);for(let O=0;O<10;O++)N(3.27,1.22+O*.01,0,.351+.005*O,16041935,o);for(let O of[-1,1])Y(d,o,11881044,3.28,1.083,O*1.31,.64,.22,1.42)}if(F===7)for(let L of[-1,1]){Y(d,c,1466480,3.24,1.112,L*.97,.984,.274,1.82),Y(d,a,2129029,3.24,1.251,L*.97,.945,.036,1.744);for(let O=0;O<44;O++){let H=r();Y(d,a,11983070,2.879+.109*r(),1.257+.018*H,L*(.173+O*.037),.062+H*.037,.044+.038*r(),.068,.22*H,O,r()-.5)}}if(F===15){let L=t(512,256,H=>{H.fillStyle="#eee7ce",H.fillRect(0,0,512,256);for(let z=0;z<12;z++)H.strokeStyle=z%2?"#87573c":"#401d32",H.lineWidth=2,H.beginPath(),H.moveTo(z*43,0),H.bezierCurveTo(z*43+47,91,z*43-47,160,z*43,256),H.stroke();for(let z of[119,126,133])H.fillStyle="#fed67c",H.fillRect(0,z,512,4)}),O=js(3487800,22,{map:L});for(let H=-4;H<=4;H++)for(let z=0;z<2;z++){let $=2.95+z*.48,re=H*.41;Y(p,o,2693157,$,1.035,re,.151,.116,.151),N($,1.083,re,.151,12817746),Y(b,O,[10823210,1533584,15181362,2516058,13984626][(H+z+5)%5],$,1.246,re,.186,.186,.186,0,z+H),Y(p,c,10711345,$,1.445,re,.046,.065,.046),Y(M,c,13147238,$,1.491,re,.05,.05,.05,0,mt/2)}}if(F===12||F===14||F===16)for(let L=-5;L<=5;L++){let O=L*.342,H=1.99+.073*(L%2),z=.05+r()*.024;Y(p,o,13075795,3.48,(H+2.54)/2,O,.004,2.54-H,.004);for(let $=0;$<5;$++)Y(m,c,$%2?16104530:12929589,3.48,H+z*.55*_i($*1.257),O+z*.55*Gn($*1.257),z*.37,z*.54,z*.39,-$*1.257)}if(F===4){let L=qM(Array.from({length:26},(O,H)=>{let z=H/25*2.18-1.09,$=.071*Gn(z),re=.032*_i(H*.83);return[$,.071*Math.sqrt(Math.max(0,1-($*$+re*re)/.0065))+.008,re]}),.0039);for(let O=-5;O<=5;O++)for(let H=0;H<4;H++){let z=2.94+H*.212,$=O*.21,re=1.126,ge=.95+r()*.068;Y(p,c,2168864,z,re,$,.098,.009,.098),N(z,re+.005,$,.093,4732206),Y(_,h,[12743722,15112003,12147484][(H+O+6)%3],z,re,$,.088*ge,.082*ge,.088*ge,0,r()*6),Y(_,l,6889993,z,re+.025,$,.082*ge,.059*ge,.081*ge,.1*r(),r()*5),Y(L,o,16771515,z,re+.024,$,ge,ge,ge,0,r()*.72+.23);for(let B=0;B<29;B++){let rt=r()*6.28,Pe=.066*Math.sqrt(r()),Oe=.025+.061*Math.sqrt(1-Pe*Pe/.00672),Ae=B%3===0;Y(f,o,Ae?15050089:r()<.6?4415783:2443801,z+_i(rt)*Pe,re+Oe+(Ae?.007:.002),$+Gn(rt)*Pe,Ae?.026:.009,.002,Ae?.008:.005,r()-.5,r()*6,r()-.5)}}}if(F===3){let L=Uo([[0,-.079],[.047,-.1],[.074,-.094],[.096,-.076],[.113,-.031],[.118,.023],[.112,.067],[.094,.092],[.064,.106],[.032,.096],[.011,.075],[0,.073]],44),O=L.attributes.position;for(let H=0;H<O.count;H++){let z=Math.atan2(O.getZ(H),O.getX(H)),$=1+.026*Gn(z*5);O.setXYZ(H,O.getX(H)*$,O.getY(H)*$,O.getZ(H)*$)}L.computeVertexNormals();for(let H=0;H<3;H++)for(let z=0;z<11;z++){let $=2.9+.36*H,re=(z-5)*.342,ge=.7+r()*.27,B=1.086+.13*H,rt=(r()-.5)*.2,Pe=(r()-.5)*.18;Y(p,o,15516277,$,B+.122,re,.009,.26,.009);let Oe=[11537428,15147026,12124939,14157603][(H+z)%4];Y(L,a,Oe,$,B+.29,re,ge,ge,ge,rt,z*2,Pe),Y(p,a,5381640,$,B+.29+.1*ge,re,.008,.055,.008,rt,0,Pe),W($,B+.002,re,.247);for(let Ae=0;Ae<9;Ae++){let ot=r()*2*mt;Y(m,a,16759925,$+.115*ge*_i(ot),B+.29+.055*r(),re+.115*ge*Gn(ot),.0025,.003,.002)}}}if(F===1){Y(d,c,1596504,3.36,1.02,0,.68,.097,.856);for(let L of[-1,1]){Y(p,a,1530189,3.43,1.401,L*.339,.05,.722,.05);for(let O of[1.11,1.48,1.728])Y(p,c,14195523,3.43,O,L*.339,.074,.04,.074)}Y(d,a,1661015,3.43,1.796,0,.19,.15,.85),Y(p,c,11375210,3.43,1.55,0,.034,.97,.034);for(let L=0;L<14;L++)N(3.43,1.65+L*.026,0,.043,14403483);for(let L of[1.287,1.643])Y(p,c,2313801,3.43,L,0,.262,.066,.262);Y(p,u,11525355,3.43,1.47,0,.216,.318,.216),Y(M,a,10690064,3.02,1.55,0,.353,.353,.353,0,mt/2);for(let L=0;L<4;L++)Y(p,c,14459728,3.02,1.55,0,.012,.707,.012,L*mt/4);Y(p,c,10380575,3.02,1.55,0,.074,.14,.074,0,0,mt/2),Y(p,c,16366674,2.944,1.55,0,.038,.019,.038,0,0,mt/2),Y(x,A("\u6C37"),16777215,3.018,1.032,0,.16,.076,1,0,-mt/2);for(let L of[-1,1])Y(p,c,12158267,3.11,1.075,.31*L,.02,.023,.02);Y(p,a,6300440,2.94,1.801,.247,.024,.212,.024,0,0,mt/2);for(let L=0;L<8;L++){let O=(L<4?-1:1)*(.689+L%4*.374),H=[15603520,1025480,5676858,15832334][L%4];Y(J,a,H,3.68,.978,O),Y(p,o,16772822,3.68,1.18,O,.095,.127,.095),Y(I,A(["\u82FA","\u30D6\u30EB\u30FC","\u62B9\u8336","\u871C\u67D1"][L%4]),16777215,3.68,1.18,O),Y(p,c,11235632,3.68,1.457,O,.044,.043,.044),W(3.055,.978,O,.44),Y(Q,a,14938099,3.055,.977,O);for(let z=0;z<3;z++)N(3.055,1.093+z*.021,O,.134+.009*z,1395331);Y(T,u,14937849,3.055,1.138,O,.142,.164,.142,0,L),Y(T,u,H,3.055,1.231,O,.12,.083,.12,.08,L);for(let z=0;z<87;z++){let $=r()*mt*2,re=r(),ge=.14*Math.sqrt(1-re*re);Y(m,u,re>.45+r()*.23?H:15400959,3.055+ge*_i($),1.142+re*.168,O+ge*Gn($),.013,.009,.012)}Y(p,o,16436371,3.126,1.255,O,.006,.345,.006,0,0,-.42)}}if(F===6)for(let L=-6;L<=6;L++){let O=L*.245;Y(p,o,12879683,3.2,1.247,O,.011,.886,.011,0,0,mt/2),Y(p,h,9917993,3.23,1.247,O,.056,.51,.056,0,0,mt/2);for(let H=0;H<14;H++)for(let z=0;z<11;z++){let $=z*mt*2/11+.035*H+r()*.043;Y(m,l,r()<.094?7811857:r()<.52?15110929:16696386,2.98+H*.038,1.247+.055*Gn($),O+.055*_i($),.024,.03,.024,mt/2-$)}W(3.26,1.161,O,.29)}if(F===5)for(let L=0;L<8;L++){let O=(L<4?1:-1)*(.76+L%4*.36);Y(p,o,14724198,3.28,1.41,O,.009,.45,.009);for(let H=0;H<5;H++)Y(T,u,L<4?16166076:11724011,3.28+.025*Gn(H+L),1.54+H*.069,O,.143,.157,.151,0,L+H)}if(F===7){let L=Uo([[0,0],[.061,0],[.069,.022],[.072,.204],[.061,.253],[.035,.281],[.031,.292],[.056,.329],[.053,.355],[.031,.381],[.03,.437],[0,.437]]);for(let O=-9;O<=9;O++)if(O)for(let H=0;H<2;H++){let z=3.28+H*.21,$=O*.195;Y(L,a,1412769,z,1.145,$),Y(p,o,16772562,z,1.337,$,.075,.095,.075),Y(I,A("\u30E9\u30E0\u30CD"),16777215,z,1.337,$,.8,.78,.8),Y(p,a,1261971,z,1.572,$,.048,.047,.048);for(let re of[1.301,1.376,1.51])N(z,re,$,re>1.4?.052:.076,16643283);for(let re=0;re<6;re++)Y(m,a,9891060,z-.048,1.447+.06*r(),$+.024*(r()-.5),.006,.009,.006)}}if(F===13){Y(d,c,2186600,3.23,1.09,0,.982,.231,3.78),Y(d,a,2521217,3.23,1.204,0,.95,.03,3.74);for(let L=0;L<20;L++){let O=3+L%2*.43,H=-1.62+Math.floor(L/2)*.35+.1*(L%2);Y(b,a,[16733026,2991583,15575854,2459255,14707884][L%5],O,1.281,H,.165,.184,.165);for(let z=-1;z<=1;z++)Y(M,o,z===0?16773078:16763990,O,1.28+z*.026,H,.166,.166,.166,-mt/2+.08*z,L*.37,.13);Y(M,o,16770492,O,1.512,H,.054,.054,.054,.27,L*.72),Y(p,o,15585434,O,1.481,H,.006,.052,.006)}}if([1,4,5,6,7].includes(F))for(let L of[-1,1]){let H=L*1.893;Y(p,l,4596261,3.832,1.074,H,.068,.2,.068),N(3.832,1.174,H,.068,12486460);for(let z=0;z<18;z++){let $=z*2.4,re=.05*Math.sqrt(z/18);Y(p,o,14264934,3.832+re*Gn($),1.192,H+re*_i($),.005,.24+.09*r(),.005,.18*_i($),0,-.18*Gn($))}}for(let{g:L,m:O,items:H}of ie.values()){let z=new wn(L,O,H.length);H.forEach(([$,re],ge)=>{z.setMatrixAt(ge,$),z.setColorAt(ge,re)}),z.receiveShadow=!1,se.add(z)}}return q=>{for(let G of U)G.root.visible=Math.abs(q.position.z-G.z)<19&&Math.abs(q.position.x)<13}}var Gn,_i,mt,Fm,Om,js,zm=Lt(()=>{Yt();Lm();Aa();({sin:Gn,cos:_i,PI:mt}=Math),Fm={0:["\u91D1\u9B5A\u3059\u304F\u3044","\u51FA\u76EE\u91D1","\u7409\u91D1"],1:["\u304B\u304D\u6C37","\u3044\u3061\u3054","\u5B87\u6CBB\u91D1\u6642"],2:["\u592A\u9F13\u904A\u3073","\u304A\u56C3\u5B50","\u65E9\u6253\u3061"],3:["\u308A\u3093\u3054\u98F4","\u7D05\u7389","\u59EB\u308A\u3093\u3054"],4:["\u305F\u3053\u713C\u304D","\u821F\u76DB\u308A","\u306D\u304E\u3060\u3053"],5:["\u7DBF\u3042\u3081","\u3044\u3061\u3054","\u7A7A\u8272"],6:["\u713C\u304D\u3082\u308D\u3053\u3057","\u7126\u304C\u3057\u91A4\u6CB9","\u30D0\u30BF\u30FC"],7:["\u30E9\u30E0\u30CD","\u51B7\u3048\u3066\u307E\u3059","\u74F6\u30E9\u30E0\u30CD"],12:["\u8F2A\u6295\u3052","\u4E09\u672C\u52DD\u8CA0","\u7279\u8CDE"],13:["\u30E8\u30FC\u30E8\u30FC\u91E3\u308A","\u6C34\u98A8\u8239","\u304A\u597D\u304D\u306A\u8272"],14:["\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB","\u5927\u5F53\u308A","\u666F\u54C1"],15:["\u82B1\u706B\u5408\u308F\u305B","\u83CA\u82B1","\u67F3"],16:["\u5C04\u7684","\u7279\u7B49","\u5927\u5F53\u308A"]},Om=i=>/^(Ringo|Tako|Kibi|Cloud|YoYo|Soda|Kakigori|Taiko|Wata|Cooler|Hanabi)(_|$)/.test(i),js=(i,e,t={})=>new ei({specular:i,shininess:e,...t})});function bf(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/i,u=n.length/3;n.push(...t((c-.5)*Nt*2,h)),s.push(c,h),l*a&&r.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}let o=new $e;return o.setAttribute("position",new Ie(n,3)),o.setAttribute("uv",new Ie(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Tc(i,e){let t=Math.sqrt(Math.max(0,1-((e-.009)/.155)**2)),n=vt.smoothstep(-e,.018,.142);return[.114*t*(1-.148*n)*Qe(i),e,.129*t*vi(i)+.055*n]}function KM(i,e,t,n){i.fillStyle="#fff3ea",i.fillRect(0,0,e,t),i.translate(e*.5,t*.164/.31),i.scale(e/(2*Nt),t/.31/1e3);function s(o,a,l,c,h){i.save(),i.translate(o,a),i.scale(l,c);let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,h),u.addColorStop(1,h.slice(0,7)+"00"),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}let r=(o,a,l,c,h)=>{i.fillStyle=h,i.beginPath(),i.ellipse(o,a,l,c,0,0,Nt*2),i.fill()};s(0,-81,1.74,59,"#59312a81"),s(0,133,1.48,42,"#6b322862");for(let o=0;o<950;o++){let a=1.15*Qe(o*73.13),l=27+62*Qe(o*3.781);r(a,l,.002+o%4*.001,.49,o%2?"#a1473215":"#ffe8c52a")}s(0,34,.164,16,"#e5746866"),s(0,87,.28,12,"#a85b463b");for(let o of[-1,1]){i.save(),i.scale(o,1),s(.57,26,.38,24,n?"#ef907b4d":"#f0787967"),s(.4,-8,.31,15,"#aa665055"),s(.124,40,.074,7,"#c46d5459"),r(.092,44,.032,1.6,"#985443");let a=n?16:20;i.beginPath(),i.moveTo(.158,2),i.bezierCurveTo(.275,-a*.81,.51,-a*.72,.612,0),i.bezierCurveTo(.502,12,.295,12,.158,2),i.fillStyle="#fffaf1",i.fill(),i.save(),i.clip(),r(.378,0,.115,12,"#271724"),r(.378,1,.092,10,"#774335"),r(.378,3,.079,8,"#a06942"),r(.378,-1,.059,7,"#211421"),r(.378-o*.04,-3,.031,3.1,"#ffffff"),r(.378+o*.055,4,.012,1.1,"#ffe7c6"),i.restore(),i.beginPath(),i.moveTo(.158,2),i.bezierCurveTo(.26,-a,.54,-a*.94,.649,-3),i.lineTo(.602,-.4),i.bezierCurveTo(.5,-a*.7,.282,-a*.66,.158,2),i.fillStyle="#362026",i.fill(),i.beginPath(),i.moveTo(.202,-7),i.quadraticCurveTo(.387,-25,.608,-8),i.quadraticCurveTo(.375,-22,.202,-7),i.fillStyle="#97594e87",i.fill();let l=n?-30:-32;i.beginPath(),i.moveTo(.165,l-1),i.bezierCurveTo(.31,l-4,.54,l-6,.706,l+10),i.bezierCurveTo(.52,l-1,.38,l+1,.18,l+(n?6:4)),i.fillStyle=n?"#523130ce":"#653c37c0",i.fill(),i.restore()}s(0,69,.31,13,"#db6f6c65"),i.beginPath(),i.moveTo(-.268,66),i.bezierCurveTo(-.14,67,-.09,61,0,64),i.bezierCurveTo(.09,61,.14,67,.268,66),i.quadraticCurveTo(0,85,-.268,66),i.fillStyle=n?"#ca8170":"#db726f",i.fill(),i.beginPath(),i.moveTo(-.268,66),i.quadraticCurveTo(0,70,.268,66),i.quadraticCurveTo(0,74,-.268,66),i.fillStyle="#883e40",i.fill(),r(0,72,.064,.87,"#ffbb9f")}function jM(i){let e=i===2,t=i===1;function n(f){let d=wc(f),x=vt.smoothstep(d,.54,1.42),g=vt.smoothstep(d,1.65,2.56);return .077-.06*x-.024*Pn(d-.79,0,.38,1)-.119*g-.034*Pn(d-1.22,0,.111,1)+.002*Qe(7*f)+.001*Qe(23*f)}function s(f,d){let x=n(f),g=Math.asin((x-.009)/.155),m=.009+.155*Qe(g+(Nt/2-g)*d),[p,,M]=Tc(f,m),b=vt.smoothstep(d,0,.18),_=(t?.095:.123)*b+.009*Qe(17*f+2*d)*b;return[p*(.996+_),m+.017*d,M*(.996+_)-.012*b*(1-vi(f))]}let r=bf(22,88,s),o=Array.from(r.attributes.position.array),a=Array.from(r.attributes.uv.array),l=Array.from(r.index.array);function c(f,d,x){for(let m=0;m<=14;m++){let p=m/14,[M,b,_]=f(p),T=d*(.026+.974*Math.pow(Qe(Nt*p),.61));for(let S=-2;S<=2;S++){let w=S*.5,R=M+w*T,[y,,v]=Tc(R,Math.max(b,e?-.026:-.112)),A=_+(.006*(1-w*w)+.001*Qe(12*p+x))*Qe(Nt*p),I=t?A*(1-.72*Pn(b-.069,0,.038,1)):A,U=o.length/3;o.push(y+Qe(R)*I,b,v+vi(R)*I),a.push(.5+.32*Qe(x*81)+w*d*.19,1-p),m&&S>-2&&l.push(U-6,U,U-5,U-6,U-1,U)}}}let h=t?-.24:e?-.13:.34;for(let f of[-1,1]){for(let d=0;d<13;d++){let x=d/12,g=f*((e?.055:.49)+(e?1.3:.88)*x+.043*Qe(d*7)),m=e?.035+.006*Qe(21*x+f)-.06*x**5:(t?.023:.032)+.023*Qe(x*Nt)-.048*x*x+.009*Qe(d*13+f);c(p=>{let M=h+(g-h)*p**1.05+f*.042*Qe(Nt*p),b=.146+.005*x-(.146+.005*x-m)*p+.008*Qe(Nt*p);return[M,b,.004+.013*Qe(Nt*p)+.002*vi(d*3)+.002*p]},d%4?.139:.024,f*d)}for(let d=0;d<9;d++){let x=1.08+.028*d;c(g=>[f*(x+.11*Qe(Nt*g)+.029*Qe(7*g+d)),.085-((t?.088:.126)+.024*vi(d*8))*g,.009+.008*Qe(Nt*g)+.004*g],d<3?.046:.009,f*d)}if(!e)for(let d=0;d<25;d++){let x=f*(1.85+d*.052);c(g=>[x+f*.094*Qe(Nt*g),.034+(n(x)-.046-.009*Qe(d*43))*g,.008+.006*Qe(Nt*g)],d%3?.015:.047,d)}if(e)for(let d=0;d<23;d++){let x=1.27+d*.084;c(g=>[f*(x+.07*Qe(g*5+d)),.118-(.315+.012*Qe(d*5))*g,.014+.016*Qe(Nt*g)-.013*g**7],.136,d)}}let u=new $e;return u.setAttribute("position",new Ie(o,3)),u.setAttribute("uv",new Ie(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function JM(){let i=[];for(let s=0;s<=130;s++){let r=s/130,o=r*Nt*5.6,a=.063-.046*r;i.push(new P(a*vi(o),.82*a*Qe(o),-.051*r+.007*Qe(3*o)))}let e=new Gs(new ns(i),128,.031,16),t=e.attributes.position,n=e.attributes.uv;for(let s=0;s<t.count;s++){let r=n.getX(s),o=n.getY(s),a=i[Math.round(r*130)],l=.035*Qe(Nt*(12*o+6*r))-.77*Math.pow(wc(r*2-1),16),c=new P().fromBufferAttribute(t,s);c.addScaledVector(c.clone().sub(a),l),t.setXYZ(s,c.x,c.y,c.z),n.setXY(s,o,r)}return e.computeVertexNormals(),e}function $M(){return bf(6,80,(i,e)=>{let t=.044+.035*e+.004*vi(i)+.003*Qe(i),[n,,s]=Tc(i,t),r=.002*Qe(Nt*e)+9e-4*vi(3*Nt*e);return[n*1.15+r*Qe(i),t,s*1.144+r*vi(i)-.012*(1-vi(i))+.005*Pn(i,0,.88,1)]})}function km(i){let e=[0,1,2].map(jM),t=i(512,256,a=>{a.fillStyle="#b6a2a2",a.fillRect(0,0,512,256);for(let l=-20;l<540;l++)a.strokeStyle=l%3?"#180b1c68":"#ffe5c455",a.lineWidth=.45+Qe(l*43)*.25,a.beginPath(),a.moveTo(l,0),a.bezierCurveTo(l+12,100,l-12,170,l+17,256),a.stroke()}),n=new ei({map:t,side:pt,specular:2168603,shininess:27}),s=He.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
    float mu=dot( geometryNormal, directLight.direction );
    vec3 wrap=vec3(.44,.21,.13);
    vec3 irradiance=mix(vec3(dotNL),max(vec3(0.),(mu+wrap)/(1.+wrap)),.58)*directLight.color;
    float h=saturate(dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
    float wet=(1.-smoothstep(.012,.03,abs(vMapUv.y-.471)))*
        (1.-smoothstep(.016,.044,abs(abs(vMapUv.x-.5)-.066)));
    reflectedLight.directDiffuse+=directLight.color*dotNL*(.012*pow(h,22.)+.115*wet*pow(h,92.));
  `),r=[0,1].map(a=>{let l=new zt({map:i(1024,512,(c,h,u)=>KM(c,h,u,a)),emissive:1772554});return l.onBeforeCompile=c=>{c.vertexShader=`attribute vec4 expression; varying vec4 mood;
`+c.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    mood=expression;
    float cheek=exp(-dot((position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026),
                         (position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026)));
    float lip=exp(-pow(abs(position.y+.069)/.018,2.)-pow(abs(position.x)/.037,2.));
    float front=smoothstep(.04,.088,position.z);
    transformed.y+=front*(mood.y*(.004*cheek+.002*lip*abs(position.x)/.030)-.002*lip*mood.w);
    transformed.z+=.004*front*cheek*mood.y;
   `),c.fragmentShader=`varying vec4 mood;
`+c.fragmentShader.replace("#include <lights_lambert_pars_fragment>",s).replace("#include <map_fragment>",`
    vec2 coord=vMapUv;
    float x=abs(coord.x-.5),eyeY=coord.y-.471;
    float eyeMask=smoothstep(.024,.043,x)*(1.-smoothstep(.085,.114,x));
    float opening=1.-smoothstep(.019,.044,abs(eyeY));
    float closeEye=min(.97,mood.x+.05*mood.y);
    coord.x-=.009*mood.z*opening*eyeMask;
    coord.y+=eyeY*closeEye*4.8*opening*eyeMask;
    coord.y-=.006*mood.y*eyeMask*(1.-smoothstep(.016,.055,abs(eyeY-.088)));
    float lipMask=(1.-smoothstep(.038,.057,x))*(1.-smoothstep(.014,.055,abs(coord.y-.251)));
    coord.y-=lipMask*(mood.y*.004*smoothstep(.0,.045,x)+mood.w*(coord.y-.251)*.31);
    vec4 skinTone=texture2D(map,coord);
    float mouth=lipMask*(1.-smoothstep(.002,.008,abs(coord.y-.249)))*(1.-smoothstep(.018,.035,x));
    skinTone.rgb=mix(skinTone.rgb,vec3(.084,.017,.016),mouth*mood.w);
    float crease=1.-smoothstep(.002,.007,abs(eyeY-.008*(x-.06)));
    skinTone.rgb=mix(skinTone.rgb,vec3(.063,.028,.019),eyeMask*crease*mood.x);
    diffuseColor*=skinTone;
    float whites=eyeMask*(1.-smoothstep(.014,.031,abs(eyeY)))*smoothstep(.55,.87,skinTone.g);
    diffuseColor.rgb=mix(diffuseColor.rgb,skinTone.rgb,whites*.84);
   `)},l}),o=r[0].clone();return o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <lights_lambert_pars_fragment>",s)},{face:ZM,faces:r,hairGeo:e,hairMat:n,solo:o,bun:JM(),band:$M()}}function Vm(i){return[0,1,2,3].map(e=>{let t=i(512,512,n=>{n.fillStyle="#f4eae3",n.fillRect(0,0,512,512),n.strokeStyle=e===2?"#754120":"#483f64aa",n.lineWidth=1.6;for(let s=-1;s<14;s++)for(let r=-1;r<10;r++){if(n.save(),n.translate(r*64+s%2*32,42.667*s),e===0||e===2)for(let o=6;o<=31;o+=6)n.beginPath(),n.arc(0,0,o,Nt,Nt*2),n.stroke();else if(e===1){n.rotate(r+s);for(let o=0;o<5;o++)n.rotate(Nt*.4),n.beginPath(),n.ellipse(0,9,5,9,0,0,7),n.fillStyle=(r+s)%2?"#755274":"#ffbf89",n.fill(),n.stroke()}else for(let o=0;o<6;o++)n.rotate(Nt/3),n.beginPath(),n.moveTo(0,0),n.lineTo(9,13),n.lineTo(0,28),n.lineTo(0,0),n.stroke();n.restore()}n.fillStyle="#522c3b25";for(let s=0;s<512;s+=3)n.fillRect(s,0,1,512),n.fillRect(0,s,512,1)});return t.wrapS=t.wrapT=sn,t.repeat.set(1,e===2?.44:1),new ei({map:t,specular:e===2?6306325:1380371,shininess:14})})}function Hm(){let i=new Ht(1,1,4,20),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=.5-e.getY(t),r=.073-.207*s+.048*n,o=1.39-.302*s-.023*n,a=.075+.079*Qe(Math.min(1,s*3)*Nt*.5)-.068*s*s+.004*vi(n*6);e.setXYZ(t,r,o,a)}return i.computeVertexNormals(),i}var Nt,vi,Qe,YM,wc,Pn,ZM,Gm=Lt(()=>{Yt();({PI:Nt,cos:vi,sin:Qe,exp:YM,abs:wc}=Math),Pn=(i,e,t,n)=>YM(-(i*i/(t*t)+e*e/(n*n)));ZM=bf(50,80,(i,e)=>{let t=.31*e-.146,[n,,s]=Tc(i,t);if(wc(i)<1.53){let r=wc(n);s+=.006*Pn(r-.065,t+.028,.037,.031),s-=.005*Pn(r-.042,t,.039,.022),s+=.006*Pn(r-.043,t,.023,.012)+.003*Pn(r-.045,t-.024,.04,.014),s+=.015*Pn(n,t+.014,.014,.038)+.014*Pn(n,t+.038,.015,.013),s+=.004*Pn(r-.014,t+.042,.009,.007),s+=.007*Pn(n,t+.068,.029,.014)-.0015*Pn(n,t+.055,.005,.009),s+=.008*Pn(n,t+.106,.038,.024)}return[n,t,s]})});function Wm(i,e){let t=l=>document.getElementById(l),n=0,s=-1,r=new P,o=new P,a=new P;return{start(){n=0,s=-1,t("film").hidden=!1,t("credits").hidden=!0},stop(){t("film").hidden=!0},get night(){return vt.smoothstep(n,11,34)},get done(){return n>=54},tick(l,c){n+=c;let h=n,u=0;for(;u<Ac.length-1&&h>=Ac[u][0];)h-=Ac[u++][0];s!==u&&(s=u,u===5&&i(),u===6&&(t("credits").hidden=!1,e()));let[f,d,x,g,m]=Ac[u],p=Math.min(1,h/f),M=.47*p+.53*p*p*(3-2*p);r.fromArray(d).lerp(a.fromArray(x),M),o.fromArray(g).lerp(a.fromArray(m),M),l.position.copy(r),l.lookAt(o);let b=Math.min(h,f-h);t("curtain").style.opacity=u===6?.75+.25*p:u===5?Math.max(0,1-h/.44,p*5-4):1-vt.smoothstep(b,0,.46)}}}var Ac,Xm=Lt(()=>{Yt();Ac=[[8,[-29,5.01,30],[-39,5.57,30.6],[-38,4.61,30.6],[-54,6.45,35.6]],[7,[2.1,16.3,52],[-.72,12.48,44.7],[11,13,15],[0,5,13]],[8,[-.34,1.29,16],[.28,1.72,5],[.78,1.92,9],[-.53,2.1,-2]],[6,[.18,2.77,3],[.5,2.64,-5],[2.18,2.95,0],[-.23,3.52,-11]],[7,[.14,13.47,73.87],[-.59,12.76,76.48],[0,12.53,77.76],[.33,13.7,78.7]],[10,[-.55,1.65,-23],[.19,4.3,-26],[0,4.7,-31],[0,24,-45]],[8,[.19,4.3,-26],[.41,5,-26.6],[0,24,-45],[0,24,-45]]]});function QM(i){let t=new Uint8Array(262144),n=Array.from({length:4096},i),s=(a,l)=>n[(a&63)+64*(l&63)],r=a=>a*a*(3-2*a);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l>>2,h=a>>2,u=l%4/4,f=a%4/4,d=s(c,h),x=s(c+1,h),g=s(c,h+1),m=s(c+1,h+1),p=(l+a*256)*4;t[p]=127+504*u*(1-u)*((x-d)*(1-r(f))+(m-g)*r(f)),t[p+1]=127+504*f*(1-f)*((g-d)*(1-r(u))+(m-x)*r(u)),t[p+2]=255*(d+(x-d)*r(u)+(g-d+(d-x-g+m)*r(u))*r(f)),t[p+3]=255}let o=new Vs(t,256,256);return o.wrapS=o.wrapT=sn,o.generateMipmaps=!0,o.minFilter=jn,o.magFilter=nn,o.needsUpdate=!0,o}function e2(i,e){let t=i(1024,1024,n=>{n.fillStyle="#39433c",n.fillRect(0,0,1024,1024);let s=["#827961","#61655e","#988778","#9f9781","#5c6667","#495253","#686253","#a99677"];for(let o=0;o<9200;o++){let a=e()*1024,l=e()*1024,c=2+e()**3*(o<8850?12:38),h=c*(.49+.46*e()),u=e()*Math.PI,f=s[Math.floor(e()*s.length)];for(let d of[0,a<50?1024:-1024])for(let x of[0,l<50?1024:-1024]){if(a+d<-c||l+x<-c||a+d>1024+c||l+x>1024+c)continue;n.save(),n.translate(a+d,l+x),n.rotate(u),n.fillStyle="#10141193",n.beginPath(),n.ellipse(1,2,c*1.13,h*1.15,0,0,7),n.fill(),n.scale(c,h);let g=n.createRadialGradient(-.34,-.32,.06,0,0,1);g.addColorStop(0,f),g.addColorStop(.52,f),g.addColorStop(1,"#232c2b"),n.fillStyle=g,n.beginPath(),n.arc(0,0,1,0,7),n.fill(),n.restore()}}let r=n.getImageData(0,0,1024,1024);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*41;for(let l=0;l<3;l++)r.data[o+l]+=a}n.putImageData(r,0,0)});return t.wrapS=t.wrapT=sn,t}function Ym(i,e,t){let n=[-i/2,-9.2,-7.8,7.8,9.2,i/2],s=new Ht(i,e,n.length-1,t);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=n[o%n.length],l=r.getZ(o);r.setX(o,a),Math.abs(a)<8&&l<0&&r.setZ(o,l*4.55/(e*.5))}return s}function Zm(i,e,t,n){let s=859,r=()=>(s=s*16807%2147483647)/2147483647,o=4.04,a=new P(500,0,0),l=new ln(new P(-140,4,27.77),new P(140,4.08,44.23)),c=Ec(i,1,o,l),h={waves:{value:QM(r)},clock:t,dusk:n,boat:{value:a}},u=Ym(281,17,48),f=u.attributes.position;for(let m=0;m<f.count;m++)f.setY(m,-1.42+1.09*vt.smoothstep(Math.abs(f.getZ(m)),3,8.45));let d=new Ke(u,new yt({uniforms:{...h,gravel:{value:e2(e,r)}},vertexShader:Sf,fragmentShader:qm+`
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
  }`}));d.position.set(0,o,36),i.add(d);let x=new Ke(Ym(280,16.45,2),new yt({uniforms:{...h,...c.uniforms},transparent:!0,depthWrite:!0,vertexShader:Sf,fragmentShader:qm+`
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
   }`}));x.position.set(0,o,36),x.renderOrder=-5,i.add(x);let g=new Ke(new cn(5.8,5.7,2.9),new zt({color:3683137}));return g.position.set(0,1.46,32.54),g.layers.enable(1),i.add(g),(m,p,M)=>{M.visible?a.copy(M.position):a.set(500,0,0);let b=!M.visible&&Math.abs(p.position.z-36)>13;c.draw(m,p,t.value,b?.1:0)}}function Ec(i,e,t,n){let s=new In(2,2,{colorSpace:Dt}),r=new Wt,o=new Fe;r.layers.set(e);let a=new P,l=new fe,c=new fi,h=new Ze,u=new Ze,f=new P(0,1,0),d=new Fe,x=new $i,g=new P(1e3,1e3,1e3),m=new Vn,p=-1;function M(b,_,T,S){if(_.updateMatrixWorld(),d.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),!x.setFromProjectionMatrix(d).intersectsBox(n)||T-p<S&&g.distanceToSquared(_.position)<.12&&m.angleTo(_.quaternion)<.045)return;g.copy(_.position),m.copy(_.quaternion),p=T,b.getDrawingBufferSize(l);let w=Math.min(.68,(e===3?420:640)/Math.max(l.x,l.y));s.setSize(Math.max(1,Math.round(l.x*w)),Math.max(1,Math.round(l.y*w))),r.position.copy(_.position),r.position.y=t*2-_.position.y,_.getWorldDirection(a).reflect(f),r.up.copy(f).applyQuaternion(_.quaternion).reflect(f),r.lookAt(a.add(r.position)),r.updateMatrixWorld();let R=r.projectionMatrix.copy(_.projectionMatrix),y=R.elements;y[0]*=.87,y[5]*=.87,o.multiplyMatrices(R,r.matrixWorldInverse),c.set(f,-t).applyMatrix4(r.matrixWorldInverse),h.set(...c.normal.toArray(),c.constant),u.set(Math.sign(h.x)/y[0],Math.sign(h.y)/y[5],-1,(1+y[10])/y[14]),h.multiplyScalar(2/h.dot(u)),y[2]=h.x,y[6]=h.y,y[10]=h.z+1,y[14]=h.w,r.projectionMatrixInverse.copy(R).invert();let v=b.getRenderTarget();b.setRenderTarget(s),b.render(i,r),b.setRenderTarget(v)}return{draw:M,uniforms:{mirrorMap:{value:s.texture},projector:{value:o}}}}function Km(i){let t=new ln(new P(-4.1,12,74.7),new P(4.1,12.06,81)),n=Ec(i,2,12.025,t),s={...n.uniforms,clock:{value:0},wave:{value:12},dusk:{value:0}},r=new Ke(new wo(1,90),new yt({uniforms:s,vertexShader:Sf,transparent:!0,depthWrite:!0,fragmentShader:`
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
   }`}));return r.rotation.x=-Math.PI/2,r.scale.set(4.08,3.11,1),r.position.set(0,12.025,77.86),r.renderOrder=-5,i.add(r),{tick(o,a,l){s.clock.value=o,s.wave.value=a,s.dusk.value=l},reflect(o,a){r.visible=a.position.z>62,r.visible&&n.draw(o,a,s.clock.value,1/24)}}}var qm,Sf,Rc=Lt(()=>{Yt();qm=`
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
`,Sf=`varying vec3 p;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`});function jm(i,e){let t=Ec(i,3,.006,new ln(new P(-6,0,-31),new P(6,.02,22))),n=new yt({uniforms:{...t.uniforms,noiseMap:{value:An},stone:{value:e},dusk:cs},vertexShader:`varying vec3 p;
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
   }`}),s=new Ke(new Ht(15,75),n);return s.rotation.x=-Math.PI/2,s.position.set(0,.006,-5),i.add(s),(r,o,a)=>{Math.abs(o.position.x)<19&&t.draw(r,o,a,.072)}}function Jm(i,e,t){let n=/Cedar|Cypress|Hinoki|Benigara|Shu|Deck|Urushi/.test(e),s=/Washi|Beni$|Shoji/.test(e),r=/Granite|Andesite|Ibushi|Kawara|Slope/.test(e),o=/Noren|Aizome|Akane/.test(e);if(!(n||s||r||o))return;let a=t.startsWith("Chochin");i.customProgramCacheKey=()=>[n,s,r,o,a].join("-"),i.onBeforeCompile=l=>{Object.assign(l.uniforms,{noiseMap:{value:An},clock:Ii,dusk:cs}),l.vertexShader=`varying vec3 wp,localP; uniform float clock;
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
  `)}}var $m=Lt(()=>{Yt();Aa();Rc()});function wf(){return Cc||(Cc=fetch("score.wav?v=3").then(i=>{if(!i.ok)throw Error("score "+i.status);return i.arrayBuffer()}).catch(i=>{console.warn(i),Cc=null})),Cc}function Ea(i,e,t,n,s,r=1){let o=Zt.createBufferSource(),a=Zt.createGain();o.buffer=hs,o.playbackRate.value=r,o.connect(a),a.gain.value=t;let l=a;if(s){let c=Zt.createPanner();c.panningModel="equalpower",c.distanceModel="inverse",c.refDistance=3,c.setPosition(...s),a.connect(c),l=c}return l.connect(Pi),n?(o.loop=!0,o.loopStart=i,o.loopEnd=i+e,o.start(0,i)):o.start(0,i,e),a.gain}async function t0(i,e){Zt=i,Pi=Zt.createGain(),Pi.gain.value=e?1:0;let t=Zt.createDynamicsCompressor();Pi.connect(t).connect(Zt.destination);try{let n=await wf();if(!n)return;hs=await Zt.decodeAudioData(n),Qm=Ea(0,32,.36,!0),Ic=Zt.createGain();let s=Pi;Ic.connect(s),Pi=Ic,Ea(32,8,.095,!0);for(let[r,o,a,l,c]of[[40,-6,4,35,.32],[40,-31,4,30,.42],[40,11,4,37,.34],[40,-6,1,-24,.23],[48,5,13,73,.16],[48,-6,10,47,.1],[48,7,1,-21,.074],[56,22,7,36,.52],[56,-3,1,-10,.17],[64,3,1,0,.16],[64,-3,1,6,.18],[64,3,1,-12,.14]])Ea(r,8,c,!0,[o,a,l],r===56?1:1+.004*o);Pi=s}catch(n){console.warn("\u97F3\u306E\u8AAD\u307F\u8FBC\u307F",n)}}function n0(i){Pi?.gain.setTargetAtTime(i?1:0,Zt.currentTime,.025)}function i0(i,e){if(!hs)return;let t=i.position,n=i.matrixWorld.elements,s=Zt.listener,r=Zt.currentTime;s.setPosition(t.x,t.y,t.z),s.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6]),Ic.gain.setTargetAtTime(e?.24:1,r,.2),Qm.setTargetAtTime(r<e0?.035:e?.16:.36,r,.4)}function s0(i){hs&&Ea(i.z>34&&i.z<38?72:73,.38,.115,!1,[i.x+(t2++%2?.16:-.16),i.y,i.z],.9+Math.random()*.19)}function Tf(){hs&&(e0=Zt.currentTime+8,Ea(74,8,.48,!1))}function r0(i,e,t,n){if(!hs||document.hidden||t<=0)return;let s=Zt.createBufferSource(),r=Zt.createGain(),o=Zt.currentTime;s.buffer=hs,s.loop=!0,s.loopStart=82,s.loopEnd=83,s.playbackRate.setValueAtTime(i/440,o),s.playbackRate.exponentialRampToValueAtTime(n/440,o+e),r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(t,o+.01),r.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(r).connect(Pi),s.start(o,82),s.stop(o+e)}function o0(i,e){if(!hs||document.hidden)return;let t=Zt.createBufferSource(),n=Zt.createGain(),s=Zt.createPanner();t.buffer=hs,t.playbackRate.value=.91+Math.random()*.17,s.setPosition(i.x,i.y,i.z),s.refDistance=31,n.gain.value=.57,t.connect(n).connect(s).connect(Pi),t.start(Zt.currentTime+e/343,83,3)}var Zt,hs,Pi,Qm,Ic,Cc,e0,t2,Af=Lt(()=>{t2=0});function a0(i,e,t,n){let s=Km(i),r=e(64,64,w=>{let R=w.createRadialGradient(32,32,0,32,32,32);for(let[y,v]of[[0,"#ffffde"],[.09,"#ffffa8"],[.22,"#caff7380"],[1,"#99ff5000"]])R.addColorStop(y,v);w.fillStyle=R,w.fillRect(0,0,64,64)}),o=new $e,a=new Float32Array(468);o.setAttribute("position",new Ut(a,3));let l=new Ri(o,new ts({map:r,transparent:!0,size:.235,blending:kn,depthWrite:!1}));l.layers.enable(2),l.frustumCulled=!1,i.add(l);let c=[61,67.2,73.4],h=[1175,1397,1760],u=new nt,f=27;function d(w,R){let y=new wn(w,R,f);return y.frustumCulled=!1,i.add(y),y}let x=d(new Tn(.123,16,10,0,Rf*2,0,2.05),new ei({shininess:96,transparent:!0,opacity:.76,side:pt,emissive:3285287})),g=d(new cn(.099,.345,.006),new ut),m=d(new Qn(.005,.005,1,6),new ut({color:15848609}));for(let w=0;w<f;w++){let R=new be([10286847,16746102,16772524,10004991,10878936][w%5]);x.setColorAt(w,R),g.setColorAt(w,R)}for(let w=0;w<8;w++)for(let R of[-1,1])t(Mr(60+w*2)+1.76*R,12.59,60+w*2,1.72);let p=10,M=50,b=0,_=0,T=[-5,-5,-5];function S(w){let R=h[w];n(R,1.52,.052,R*.998),n(R*2.68,.38,.009),T[w]=b}return{reflect:s.reflect,call(){p>3&&(p=0,_=0,S(2))},follow(w,R){if(p>=8||R.z<72.1)return!1;let y=Ln(Rf*p/8)**2;return w.position.set(R.x+.36*Ln(p*.75),13.56+.45*y,R.z-.45),w.lookAt(0,12.76+2.9*y,77.86),!0},stop(){p=10},tick(w,R,y){b+=w;let v=b;if(R.z<49){M=R.z;return}p+=w,p<3&&R.z>71&&p>.41*(_+1)&&_<4&&S([1,0,1,2][_++]),s.tick(v,p,y);for(let I=0;I<3;I++){Math.abs(R.z-M)<1&&M<c[I]!=R.z<c[I]&&v-T[I]>.54&&S(I);let U=.19+.47*Math.exp(-1.7*(v-T[I]));for(let k=-4;k<=4;k++){let Q=I*9+k+4,J=Mr(c[I])+k*.333,q=c[I],G=14.76-.12*Ef(k*2+I),F=U*Ln(3*v+.58*k+I);u.position.set(J,G,q),u.rotation.set(F,0,0),u.scale.setScalar(1),u.updateMatrix(),x.setMatrixAt(Q,u.matrix),u.position.set(J,G-.35*Ef(F),q-.35*Ln(F)),u.rotation.set(F,.83*Ln(2*v+Q),0),u.updateMatrix(),g.setMatrixAt(Q,u.matrix),u.position.set(J,(15.07+G-.19)/2,q),u.rotation.set(0,0,0),u.scale.y=15.07-G+.19,u.updateMatrix(),m.setMatrixAt(Q,u.matrix)}}for(let I of[x,g,m])I.instanceMatrix.needsUpdate=!0;M=R.z;let A=p<8?Ln(Rf*p/8)**2:0;for(let I=0;I<156;I++){let U=I*2.4+v*(I%2?.37:-.45)*(1+.36*Ln(I))+A*2.4,k=.36+3.15*(I*67%157)/157,Q=60+I%15;a[3*I]=I<100?k*Ef(U):Mr(Q)+(I%2?1:-1)*(1.75+.9*Ln(U)),a[3*I+1]=12.28+.7*(1+Ln(U*2+I)+.19*Ln(I*43+v*2.5))+A*(I<100?3+Ln(U):0),a[3*I+2]=I<100?77.82+k*.78*Ln(U):Q+Ln(U)}o.attributes.position.needsUpdate=!0,l.material.opacity=.61+.29*y+.1*Ln(v*2)}}}var Ln,Ef,Rf,Mb,l0=Lt(()=>{Rc();Yt();wa();({sin:Ln,cos:Ef,PI:Rf,hypot:Mb}=Math)});function c0(i,e,t){let n=hn("compose"),s=hn("print"),r=hn("message"),o=null,a=!1,l="",c=null;function h(){l&&URL.revokeObjectURL(l),l="",hn("shot").removeAttribute("src")}function u(){a||s.open||n.open||(t(),a=!0)}hn("take").onclick=hn("riverShot").onclick=u,hn("dismissShot").onclick=()=>s.close(),s.onclose=()=>{h(),t()},hn("cancelWish").onclick=()=>n.close(),n.onclose=()=>{r.value="",r.oninput(),o=null,t()};for(let f of n.querySelectorAll("[data-preset]"))f.onclick=()=>{r.value=f.textContent,r.dispatchEvent(new Event("input"))};return r.oninput=()=>{hn("previewText").textContent=Array.from(r.value.trim()).slice(0,12).join("")||"\u307E\u305F\u6765\u5E74\u3082"},hn("sendWish").onclick=()=>{let f=o,d=hn("previewText").textContent;n.close(),f?.(d)},{compose(f,d){t(),o=d,hn("wishHeading").textContent=f?"\u706F\u7C60\u306B\u9858\u3044\u3092":"\u7D75\u99AC\u306B\u9858\u3044\u3092",hn("sendWish").textContent=f?"\u5DDD\u3078\u6D41\u3059":"\u5949\u7D0D\u3059\u308B",r.value="",r.oninput(),n.showModal()},get busy(){return s.open||n.open||a},requestShot:u,afterRender(f){!a||c||(c=!0,e(630,.08,.05,225),i.toBlob(d=>{a=!1,c=null,d&&(h(),l=URL.createObjectURL(d),hn("shot").src=l,hn("saveShot").href=l,hn("saveShot").download="\u5BB5\u796D\u308A-"+f+"-"+Date.now()+".jpg",hn("shotTitle").textContent="\u5BB5\u796D\u308A\u3000\uFF0F\u3000"+f,s.showModal())},"image/jpeg",.95))}}}var hn,h0=Lt(()=>{hn=i=>document.getElementById(i)});function u0(i,e,t){let n=new ht;i.add(n),n.visible=!1;let s=new Hs(.319,.022,7,32),r=new $l(.181,0),o=new ut({color:16763714,fog:!1}),a=new ut({color:16776151,fog:!1}),l=Ra.map((w,R)=>{let y=new ht,v=45.6-R*4;y.position.set(w*1.49,ls(v)+1.06,v),y.add(new Ke(s,o),new Ke(r,a));let A=new Qi(e);return A.scale.setScalar(2.75),y.add(A),n.add(y),y}),c="off",h=0,u=0,f=0,d=0,x=0,g=0,m=0,p=0,M=0;function b(w){h=Math.max(-1,Math.min(1,h+w))}Gt("left").onpointerdown=()=>b(-1),Gt("right").onpointerdown=()=>b(1),addEventListener("keydown",w=>{c!=="running"||w.repeat||(["ArrowLeft","KeyA"].includes(w.code)&&b(-1),["ArrowRight","KeyD"].includes(w.code)&&b(1),w.code==="Escape"&&Gt("stop").click())});function _(){c="running",n.visible=!0;for(let w of l)w.visible=!0;g=h=u=f=m=d=p=0,x=2.5,Gt("guide").hidden=!0,Gt("race").hidden=!1,Gt("result").hidden=!0,Gt("feedback").textContent="",Gt("raceStats").textContent="\u5DE6\u53F3\u306B\u79FB\u52D5\u3057\u3066\u3001\u91D1\u306E\u706F\u308A\u3092\u96C6\u3081\u3088\u3046";try{M=Number(localStorage.yoiBestRun)||0}catch{}}function T(){c="off",n.visible=!1,Gt("race").hidden=Gt("result").hidden=!0}function S(w,R){if(c!=="running")return 0;if(x>0){let I=Math.ceil(x);return x-=R,I!==Math.ceil(x)&&t(490,.18,.08),Gt("feedback").textContent=Math.ceil(x)||"\u51FA\u767A",0}p+=R;let y=3.77+g*.108;w.x+=(1.49*h-w.x)*(1-Math.exp(-R*13)),w.z-=y*R,w.y=ls(w.z),p>.47&&g===0&&(Gt("feedback").textContent="");for(let I=g;I<l.length;I++){let U=l[I];U.children[1].rotation.y=p*4+I,U.position.y=ls(U.position.z)+1.15+.092*Math.sin(5*p+I)}let v=Gt("guide");v.hidden=g>=Ra.length,v.hidden||(v.textContent=Ra[g]<h?"\u25C0\u3000\u5DE6\u3078":Ra[g]>h?"\u53F3\u3078\u3000\u25B6":"\u25C6\u3000\u76F4\u9032",v.style.left=50+Ra[g]*20+"%");let A=l[g];if(A&&w.z<=A.position.z+.17){let I=Math.abs(w.x-A.position.x)<.76;if(A.visible=!1,g++,I){d=Math.max(d,++f),m++;let U=100+10*f;u+=U,t(392*2**([0,2,4,7,9,12,14,16][(f-1)%8]/12),.42,.12),Gt("feedback").textContent="\uFF0B"+U+"\u3000"+f+" \u9023"}else f=0,t(170,.21,.08,98),Gt("feedback").textContent="\u60DC\u3057\u3044\uFF01";Gt("feedback").animate([{opacity:1,transform:"translateY(4px)"},{opacity:0,transform:"translateY(-22px)"}],{duration:600,fill:"forwards"})}if(Gt("raceStats").textContent="\u706F\u308A\u3000"+m+" / 18\u3000\u3000"+u+" \u70B9",w.z<-25.7){if(c="done",Gt("result").hidden=!1,Gt("race").hidden=!0,u>M)try{localStorage.yoiBestRun=u}catch{}return Gt("headline").textContent=m===18?"\u5341\u516B\u706F\u3001\u6E80\u958B":m>=12?"\u706F\u308A\u304C\u5C4A\u3044\u305F":"\u795E\u793E\u306B\u5230\u7740",Gt("rating").textContent=m+" / 18 \u706F\u3000\u30FB\u3000\u6700\u9577 "+d+" \u9023\u3000\u30FB\u3000"+u+" \u70B9",Gt("record").textContent=(u>M?"\u81EA\u5DF1\u65B0\u8A18\u9332\u3000":"\u6700\u9AD8\u8A18\u9332\u3000")+Math.max(u,M)+" \u70B9",t(523,1,.12,1046),0}return y}return{start:_,stop:T,update:S,get active(){return c!=="off"},get done(){return c==="done"}}}var Gt,Ra,f0=Lt(()=>{Yt();wa();Gt=i=>document.getElementById(i),Ra=[0,-1,-1,0,1,0,-1,0,1,1,0,-1,-1,0,1,0,-1,0]});function d0(i){let e=new In(1,1,{colorSpace:Dt});e.depthTexture=new yo(1,1,Ji);let t=new In(1,1,{depthBuffer:!1}),n=t.clone(),s=new Mo,r=new zs(-1,1,1,-1,0,1),o=new Ke(new Ht(2,2));o.frustumCulled=!1,s.add(o);let a=new fe,l={depthMap:{value:e.depthTexture},inv:{value:new Fe},cam:{value:new P},mist:{value:An},clock:Ii,dusk:cs,lamps:{value:Array.from({length:6},()=>new P)},frame:{value:e.texture},glow:{value:t.texture},stepSize:{value:new fe}},c=x=>new yt({uniforms:l,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame,glow; uniform vec2 stepSize; varying vec2 v;
`+x}),h=c(`void main(){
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
 }`);function d(x,g){o.material=x,i.setRenderTarget(g),i.render(s,r)}return function(g,m){i.getDrawingBufferSize(a);let p=a.x,M=a.y;e.setSize(p,M),t.setSize(Math.ceil(p/5),Math.ceil(M/5)),n.setSize(t.width,t.height),i.setRenderTarget(e),i.render(g,m),l.stepSize.value.set(1/p,1/M),d(h,t),l.stepSize.value.set(.97/t.width,0),l.glow.value=t.texture,d(u,n),l.stepSize.value.set(0,.97/t.height),l.glow.value=n.texture,d(u,t),l.inv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),l.cam.value.copy(m.position),l.stepSize.value.set(1/p,1/M);let b=Math.round((m.position.z+20)/7),_=-20+7*Math.min(6,Math.max(0,b));for(let T=0;T<6;T++){let S=(T%3-1)*1.7;l.lamps.value[T].set(S,3.59+S*S*.04,_+(T<3?0:_===-20?7:-7))}l.glow.value=t.texture,d(f,null)}}var p0=Lt(()=>{Aa();Yt()});function m0(i,e,t,n,s){let r={value:0},o={value:0},a=bc(i),l=Zm(i,e,r,o),c=e(128,128,T=>{let S=T.createRadialGradient(64,64,0,64,64,64);for(let[R,y]of[[0,"#ffebaf"],[.28,"#ff762577"],[1,"#f5280000"]])S.addColorStop(R,y);T.fillStyle=S,T.fillRect(0,0,128,128);let w=T.createLinearGradient(0,63,0,77);w.addColorStop(0,"#ffffff"),w.addColorStop(1,"#ffffff00"),T.globalCompositeOperation="destination-in",T.fillStyle=w,T.fillRect(0,0,128,128)}),h=Array.from({length:62},(T,S)=>({x:(Math.floor(S/2)+.14+.72*t())*4-62,z:36+(S%2?1:-1)*(3.35+t()*(S%2?4.13:1.16)),speed:t()*.27+.26})),u=[],f=new nt;function d(T,S,w,R,y,v,A){let I=new ut({color:v,map:A||null,transparent:!!A,depthWrite:!A,blending:A?kn:Fs,side:pt}),U=new wn(T,I,h.length);A||U.layers.enable(1),U.frustumCulled=!1,i.add(U),u.push({mesh:U,y:S,w,h:R,d:y,map:A}),S===.26&&h.forEach((k,Q)=>U.setColorAt(Q,new be([16766098,16738107,16756544][Q%3])))}d(n,0,.57,.06,.57,3611432),d(n,.26,.344,.47,.344,16777215),d(n,.52,.405,.042,.405,8201776),d(s,.25,2,2,1,16777215,c);let x=new ht;i.add(x),x.visible=!1;function g(T,S,w,R,y,v,A){let I=new Ke(n,new ut({color:A}));x.add(I),I.position.set(T,S,w),I.scale.set(R,y,v)}g(0,0,0,.9,.063,.9,6628389),g(0,.04,0,.849,.029,.849,13337663),g(0,.854,0,.74,.052,.74,5839136),g(0,.82,0,.7,.02,.7,16231753);for(let T of[-1,1])for(let S of[-1,1])g(T*.32,.43,S*.32,.026,.81,.026,7743523);let m,p=e(512,640,T=>m=T),M=new ut({map:p});for(let T=0;T<4;T++){let S=new Ke(s,M);S.scale.set(.634,.761,1),S.rotation.y=T*If/2,S.position.set(.319*Sr(T*If/2),.436,.319*Cf(T*If/2)),x.add(S)}x.traverse(T=>T.layers.enable(1));let b=new Qi(new ks({map:c,transparent:!0,opacity:.27,depthWrite:!1,blending:kn}));b.position.set(0,.43,0),b.scale.setScalar(3.8),x.add(b);let _=0;return{reflect(T,S){l(T,S,x)},launch(T){_=0;let S=m,w=S.createRadialGradient(256,326,0,256,326,421);w.addColorStop(0,"#fffcd6"),w.addColorStop(.62,"#ffdc85"),w.addColorStop(1,"#f48143"),S.fillStyle=w,S.fillRect(0,0,512,640),S.strokeStyle="#b24a29",S.lineWidth=4,S.strokeRect(20,22,472,596),S.strokeRect(29,31,454,578),S.fillStyle="#862728",S.textAlign="center",S.textBaseline="middle",S.font="bold 35px serif",S.fillText("\u273F\u3000\u5BB5 \u796D \u308A\u3000\u273F",256,87);let R=Array.from(T),y=R.length<=6?[R]:[R.slice(0,6),R.slice(6)];S.font="bold 64px serif",S.fillStyle="#48232b",y.forEach((v,A)=>v.forEach((I,U)=>S.fillText(I,y.length===1?256:326-A*140,346+(U-(v.length-1)/2)*72,83))),p.needsUpdate=!0,x.visible=!0},get finished(){return _>43},watch(T){let S=Math.min(1,_/9),w=S*S*(3-2*S),R=x.position;T.position.set(R.x+2.35+w*3.7,5.25+w*1.8,R.z+.74+w*.17),T.lookAt(R.x-w*5.16,4.79+.57*w,R.z)},tick(T,S,w,R){r.value=T,o.value=R,a(T),h.forEach((y,v)=>{y.x-=w*y.speed,y.x<-62&&(y.x+=124);let A=y.z+Math.max(0,32.06-y.z)*(1-vt.smoothstep(Math.abs(y.x),9.5,15)),I=4.069+.012*Sr(1.9*T+v);for(let{mesh:U,y:k,w:Q,h:J,d:q,map:G}of u)f.position.set(y.x,I+k,A),f.scale.set(Q,J,q),G?f.rotation.y=Math.atan2(S.position.x-y.x,S.position.z-A):f.rotation.set(.025*Sr(T+v),.13*T+v,.021*Cf(T+v)),f.updateMatrix(),U.setMatrixAt(v,f.matrix)});for(let y of u)y.mesh.instanceMatrix.needsUpdate=!0;x.visible&&(_+=w,x.position.set(-23-_*.6,4.068+.015*Sr(2*T),29.39+.16*Sr(.74*_)),x.rotation.set(.027*Sr(T*1.4),1.18+.138*Sr(_),.033*Cf(T)),_>43&&(x.visible=!1))}}}var Sr,Cf,If,g0=Lt(()=>{_f();Rc();Yt();({sin:Sr,cos:Cf,PI:If}=Math)});function x0({world:i,texture:e,gradient:t,rand:n,box:s,shape:r,ball:o,pole:a,cube:l,lit:c,glow:h,flat:u}){let f=Um(i),d=[];for(let A=0;A<4;A++){let I=e(384,256,(U,k,Q)=>{U.fillStyle=["#512c37","#462438","#332036","#312139"][A],U.fillRect(0,0,k,Q);for(let q=0;q<k;q+=16)U.fillStyle="#1c1829",U.fillRect(q,0,3,Q);for(let q of[23,146])for(let G=0;G<6;G++){let F=G*61+11;U.fillStyle="#160e1f",U.fillRect(F,q,61,91),J(U,F,q)}function J(q,G,F){let se=q.createLinearGradient(G,F,G,F+88);n()<.33?(se.addColorStop(0,"#312135"),se.addColorStop(1,"#654047")):(se.addColorStop(0,"#de6434"),se.addColorStop(.68,"#ffc467"),se.addColorStop(1,"#a64821")),q.fillStyle=se,q.fillRect(G+3,F+6,55,74),q.fillStyle="#331c2a";for(let ie=1;ie<4;ie++)q.fillRect(G+ie*14,F,2,84);for(let ie of[20,53])q.fillRect(G,F+ie,60,3)}});d.push(new ut({map:I}))}let x=new zt({map:e(128,128,A=>{A.fillStyle="#aaa4b5",A.fillRect(0,0,128,128);for(let I=0;I<16;I++)A.fillStyle="#594968",A.fillRect(I*8,0,3,128),A.fillStyle="#d0c8df",A.fillRect(I*8+3,0,1,128)})});function g(A,I,U,k,Q,J){r(l,d[Math.floor(n()*4)],16777215,A,U+J/2,I,k,J,Q);for(let q of[-1,1])r(l,x,4668502,A,U+J+.42,I+q*Q*.258,k+1,.23,Q*.63,q*.38),s(2629172,A,U+J*.5,I+q*Q*.49,k+.38,.16,.74,q*.19);s(2564924,A,U+J+.58+Q*.094,I,k+1.14,.23,.29)}for(let A=-112;A<=112;A+=7)for(let I=-103;I<112;I+=7){if(Lc(A)<12&&I>-41&&I<66||I>25&&I<47||Lc(A)<25&&I>13&&I<24||Lc(A)<11&&I>49)continue;let U=I>47?6+n()*4:0;g(A+n()*.66,I+n(),U,4.4+n()*1.7,4+n()*1.54,3+n()*5)}for(let A of[-1,1])for(let I=-4;I<=4;I++)for(let U of[-1,1])r(l,x,4076620,A*8.14+U*1.4,6.31,I*6,3.13,.21,6.01,0,0,-U*.35);s(1317422,0,-.26,0,310,.42,310),s(1645613,0,2.86,78,300,6.15,69);let[m,p]=Nm(),M=new zt,b=new Jl(1,1);function _(A,I,U,k){let J=n()>.86?[9846322,12275761,12873527]:[1061182,1524545,2185293];a(3350312,A,I+k*.33,U,k*.027,k*.68);let q=Lc(A)<14&&U>20;for(let G=0;G<(q?9:5);G++){let F=2.399*G,se=G?(.08+n()*.216)*k:0,ie=A+se*No(F),Y=U+se*Pc(F),V=I+k*.84-se*.71+n()*.1*k,N=(.196+n()*.12)*k;if(r(b,M,J[G%3],ie,V,Y,N*.76,N*.48,N*.68,.2*No(G),F,.14*Pc(G)),q){let W=V-I-k*.32;r(l,M,4794680,(A+ie)/2,I+k*.32+W*.5,(U+Y)/2,.088,Math.hypot(se,W),.091,Math.atan2(se,W),F);for(let j=0;j<6;j++){let L=n()*6.28;r(m,p,J[(j+G)%3],ie+Pc(L)*N*.77,V+No(L*4)*N*.34,Y+No(L)*N*.78,N*.65,N*.56,N*.63,0,L)}}}}for(let A of[-1,1]){for(let I=0;I<92;I++){let U=n()*98-55,k=A*(10+n()*64);U>25||U>10&&A>0&&k<21||_(k,0,U,3+n()*6)}for(let I=0;I<31;I++)_(A*(4+n()*6),0,-36+n()*8,2+n()*6);for(let I=22;I<60;I+=1.41){if(I>28&&I<49)continue;let U=Math.min(12,(I-22)*.5);I>38&&(U=Math.min(12,6+(I-38)*.5)),_(A*(I>49?10+n()*6:6+n()*4),U-.59,I,2+n()*3)}}for(let A=0;A<43;A++)_(A*.65-14,10,84+n()*6,6+n()*11);for(let A of[-1,1]){for(let I of[22,38])for(let U=1;U<=11;U+=3)h(A*3.21,(I===22?0:6)+U*.5+1.43,I+U+.35,3);for(let I=0;I<16;I+=3)for(let U of[-1,1])h(A*(I+3.5),7.76,36+U*3.08,2)}let T=m0(i,e,n,l,u);function S(){return S.value??=e(64,64,A=>{let I=A.createRadialGradient(32,32,1,32,32,32);I.addColorStop(0,"#ffc653cf"),I.addColorStop(.4,"#ff67303b"),I.addColorStop(1,"#ff561000"),A.fillStyle=I,A.fillRect(0,0,64,64)})}let w=new $e,R=[];for(let A=0;A<1200;A++){let I=n()*93-35;R.push(n()*44-22,n()*10+Math.max(0,Math.min(12,(I-22)*.43)),I)}w.setAttribute("position",new Ie(R,3));let y=S(),v=new Ri(w,new ts({map:y,size:.139,color:16766086,transparent:!0,opacity:.83,depthWrite:!1,blending:kn}));return i.add(v),{sky:f,river:T,tick(A,I,U,k){cs.value=k,f.position.copy(I.position),Ii.value=A,v.position.set(No(A*.36),.43*Pc(A*.72),No(.59*A)),v.material.opacity=.62+k*.37,T.tick(A,I,U,k)}}}var Db,No,Pc,Lc,_0=Lt(()=>{Aa();g0();Yt();({PI:Db,sin:No,cos:Pc,abs:Lc}=Math)});function y0(i,e,t,n){let s=new ht,r=new ht,o=new ht,a=[],l=[],c=[],h=[],u=[];s.add(r),r.add(o),o.position.y=1.53,i.add(s);let f=e(512,512,V=>{V.fillStyle="#142e61",V.fillRect(0,0,512,512);for(let N=0;N<19;N++)for(let W=-1;W<7;W++){let j=W*90+N%2*45,L=N*29;for(let O=9;O<46;O+=8)V.strokeStyle="#39849b83",V.lineWidth=3,V.beginPath(),V.arc(j,L,O,fs,2*fs),V.stroke()}for(let N=0;N<33;N++){let W=N*173%512,j=N*117%512,L=5+N%5*2;V.save(),V.translate(W,j),V.rotate(N);for(let O=0;O<5;O++)V.rotate(fs*.4),V.fillStyle=["#f7d89a","#f36758","#edb38b","#71d2ca"][N%4],V.beginPath(),V.ellipse(0,L,L*.49,L*.81,0,0,7),V.fill();V.restore()}}),d=new zt({map:f}),x=2167844,g=16758157,m=16760405,p=12263474,M=new Tn(1,20,14),b=new cn,_=new Map;function T(V,N,W,j,L,O,H=1,z=1,$=1){_.has(W)||_.set(W,W.isMaterial?W:new zt({color:W}));let re=new Ke(N,_.get(W));return re.position.set(j,L,O),re.scale.set(H,z,$),V.add(re),re}let S=(V,N,...W)=>T(V,M,N,...W);function w(V,N,W,j,L,O=0){let H=new Ci(j.map(([$,re])=>new fe($,re)),40),z=H.attributes.position;for(let $=0;$<z.count;$++){let re=Math.atan2(z.getZ($),z.getX($)),ge=1+O*us(9*re+z.getY($)*3);z.setXYZ($,z.getX($)*ge,z.getY($),z.getZ($)*ge)}return H.computeVertexNormals(),T(V,H,N,0,W,0,1,1,L)}let R=new Ze,y=new zt({color:g,vertexColors:!0}),v=new ei({vertexColors:!0,side:pt,specular:6302744,shininess:24});w(r,pc(d,R),0,[[.225,.145],[.235,.18],[.23,.25],[.22,.34],[.208,.43],[.202,.55],[.204,.66],[.21,.76],[.212,.87],[.163,1],[.2,1.23],[.218,1.315],[.185,1.36],[.078,1.407]],.744,.039),w(r,p,0,[[.208,.882],[.208,1.063],[.191,1.09]],.78);for(let V of[.905,.987,1.001,1.065])w(r,m,V,[[.211,0],[.211,.009]],.79);for(let V of[-1,1]){T(r,Tm(V),v,0,.99,.193),T(r,Am(V),v,0,0,0),T(r,b,16773072,V*.058,1.247,-.147,.034,.288,.018).rotation.z=-V*.49;let N=new ht;r.add(N),l.push(N),N.position.set(V*.184,1.308,0);let W={value:0};h.push(W),T(N,_c(),vc(d,W),0,0,0);let j=new ht;c.push(j),N.add(j),T(j,Io(V,V===1,-1),y,0,0,0);let L=new ht;s.add(L),a.push(L),u.push(T(s,new Qn(.056,.043,1,16),g,0,0,0)),S(L,g,0,.052,-.037,.061,.036,.117),T(L,b,5450021,0,.027,-.028,.135,.048,.25),T(L,b,p,0,.083,-.067,.13,.017,.023)}S(r,p,0,1.013,.229,.051,.054,.035),T(r,Em(),new ei({color:m,specular:16761220,shininess:22}),0,1.013,.265),S(r,m,0,1.013,.269,.014,.014,.012),S(r,g,0,1.408,0,.076,.111,.079);let A=new ht;o.add(A),A.rotation.y=fs;let I=n.solo;I.color.setHex(g),T(A,n.face,I,0,0,0,1.12,1.1,1.08);let U=n.hairMat.clone();U.color.setHex(3482165),T(A,n.hairGeo[0],U,0,0,0,1.12,1.1,1.08);for(let V of[-1,1])S(o,g,V*.128,-.02,0,.022,.038,.024),S(o,m,V*.135,-.059,0,.009,.016,.009);T(A,n.bun,U,0,.133,-.117,1.17,1.14,1.14),T(o,b,m,-.046,.15,.157,.41,.012,.014).rotation.z=.21;for(let V=0;V<3;V++){let N=-.124+V*.052,W=.144-V*.036;for(let j=0;j<6;j++)S(o,V===1?16752747:16662849,N+.033*v0(j*fs/3),W+.033*us(j*fs/3),.181,.023,.024,.019);S(o,m,N,W,.198,.02,.02,.02)}let k=new ht;c[1].add(k),k.position.set(-.066,-.057,0);let Q=new ut({color:16763753});for(let V of[-1,1])T(k,b,x,.04,-.083,V*.064,.011,.19,.011).rotation.x=-V*.65;S(k,Q,.04,-.319,0,.148,.193,.148);for(let V=-5;V<=5;V++){let N=.149*Math.sqrt(1-(V*.175)**2);T(k,new Hs(N,.004,5,24),14309153,.04,-.319+V*.034,0).rotation.x=fs/2}for(let V of[-.13,-.508])T(k,new Qn(.087,.087,.043,16),x,.04,V,0);let J=T(s,new Ht,t,0,.028,0,1.31,1.55,1);J.rotation.x=-fs/2;let q=new as(16742443,1.68,2.4,1.5);q.position.set(.12,-.34,.14),k.add(q);let G=gc(),F=new P(0,1,0),se=new P,ie=0,Y=0;return{root:s,update(V,N,W,j,L){s.rotation.y+=Math.atan2(us(j-s.rotation.y),v0(j-s.rotation.y))*(1-Math.exp(-N*13));let{weight:O,swing:H,lift:z,shift:$,run:re,land:ge}=xc(G,s.position,s.rotation.y,1,-1,N);r.position.set($,z+.004*us(V*2),0),r.rotation.set(-.035*O-.05*re,H*.104,.36*$),o.rotation.y=.091*H+.068*us(.96*V),o.rotation.x=L?.095:.028*us(1.33*V),J.rotation.x=-fs/2+(L?-.464:0);for(let B=0;B<2;B++){let rt=B?1:-1,Pe=G.feet[B],Oe=u[B];a[B].position.set(Pe.x,Pe.y,Pe.z),a[B].rotation.x=Pe.pitch,se.set(rt*.091+$,.362+z,.39*Pe.z-.03*O).sub(a[B].position),Oe.position.copy(a[B].position).addScaledVector(se,.5),Oe.position.y+=.046,Oe.scale.y=se.length()-.054,Oe.quaternion.setFromUnitVectors(F,se.normalize()),l[B].rotation.set(rt*H*(B?.165:.36)-.094,0,rt*(B?.216:.123)+.019*us(V*2)),h[B].value=.19+.14*re+.06*rt*H,yc(c[B],h[B].value,.023*us(2*V))}dc(R,G,V,N);for(let B=Math.min(N,.1);B>0;B-=1/120){let rt=Math.min(B,.008333333333333333);Y+=(24*(.18*H-ie)-5*Y)*rt,ie+=Y*rt}return k.rotation.x=ie-l[1].rotation.x-c[1].rotation.x-r.rotation.x,k.rotation.z=-l[1].rotation.z+.035*us(V*2.1),ge}}}var us,v0,fs,M0=Lt(()=>{mf();xf();Yt();({sin:us,cos:v0,PI:fs}=Math)});function Pf(i,e){if(e===dm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ba||e===lc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ba)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var b0=Lt(()=>{Yt()});function n2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function r2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new To({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function wr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ds(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function a2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l2(i){let e,t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uf(t.attributes):e=i.indices+":"+Uf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Uf(i.targets[n]);return e}function Uf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function rd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function c2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function u2(i,e,t){let n=e.attributes,s=new ln;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let h=rd(Fo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,l=new P;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,x=f.max;if(d!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),f.normalized){let g=rd(Fo[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function A0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=sd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Je.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),ds(i,e),u2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o2(i,e.targets,t):i})}var Dc,je,Nf,Ff,Of,Bf,zf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,Kf,jf,Jf,$f,E0,Ca,S0,Qf,ed,td,nd,Uc,i2,id,ii,Fo,w0,T0,Lf,sd,Js,s2,Df,h2,od,R0=Lt(()=>{Yt();b0();Dc=class extends os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new $f(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ys.extractUrlBase(e);o=Ys.resolveURL(c,this.path)}else o=Ys.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new va(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===E0){try{o[je.KHR_BINARY_GLTF]=new Qf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new od(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new Ff;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new ed(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new td;break;case je.KHR_MESH_QUANTIZATION:o[u]=new nd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nf=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Eo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new as(h),c.distance=u;break;case"spot":c=new ic(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ds(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ff=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Vf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Zf=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Kf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},jf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Jf=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},$f=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ii.TRIANGLES&&c.mode!==ii.TRIANGLE_STRIP&&c.mode!==ii.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let x of u){let g=new Fe,m=new P,p=new Vn,M=new P(1,1,1),b=new wn(x.geometry,x.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,g.compose(m,p,M));for(let _ in l)if(_==="_COLOR_0"){let T=l[_];b.instanceColor=new es(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&x.geometry.setAttribute(_,l[_]);nt.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},E0="glTF",Ca=12,S0={JSON:1313821514,BIN:5130562},Qf=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==E0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ca,r=new DataView(e,Ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===S0.JSON){let c=new Uint8Array(e,Ca+o,a);this.content=n.decode(c)}else if(l===S0.BIN){let c=Ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ed=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=sd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=sd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Fo[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let x in d.attributes){let g=d.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}u(d)},a,c,_n,f)})})}},td=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},nd=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},Uc=class extends Ws{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,x=e*c,g=x-c,m=-2*d+3*f,p=d-f,M=1-m,b=p-f+u;for(let _=0;_!==a;_++){let T=o[g+_+a],S=o[g+_+l]*h,w=o[x+_+a],R=o[x+_]*h;r[_]=M*T+b*S+m*w+p*R}return r}},i2=new Vn,id=class extends Uc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return i2.fromArray(r).normalize().toArray(r),r}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},w0={9728:gn,9729:nn,9984:ef,9985:la,9986:so,9987:jn},T0={33071:Yi,33648:pa,10497:sn},Lf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},s2={CUBICSPLINE:void 0,LINEAR:go,STEP:mo},Df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};h2=new Fe,od=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new n2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new tc(this.options.manager):this.textureLoader=new sc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new va(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return wr(r,a,s),ds(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ys.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Lf[s.type],a=Fo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ut(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Lf[s.type],c=Fo[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,g,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(M);b||(g=new c(a,p*d,s.count*d/h),b=new bo(g,d/h),t.cache.add(M,b)),m=new yr(b,l,f%d/h,x)}else a===null?g=new c(s.count*l):g=new c(a,f,s.count*l),m=new Ut(g,l,x);if(s.sparse!==void 0){let p=Lf.SCALAR,M=Fo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new M(o[1],b,s.sparse.count*p),S=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new Ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=T.length;w<R;w++){let y=T[w];if(m.setX(y,S[w*l]),l>=2&&m.setY(y,S[w*l+1]),l>=3&&m.setZ(y,S[w*l+2]),l>=4&&m.setW(y,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=w0[f.magFilter]||nn,h.minFilter=w0[f.minFilter]||jn,h.wrapS=T0[f.wrapS]||sn,h.wrapT=T0[f.wrapT]||sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==gn&&h.minFilter!==nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new rn(g);m.needsUpdate=!0,f(m)}),t.load(Ys.resolveURL(u,r.path),x,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ds(u,o),u.userData.mimeType=o.mimeType||c2(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ts,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new _a,xn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return To}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){let u=s[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],_n),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pt);let h=r.alphaMode||Df.OPAQUE;if(h===Df.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Df.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ut){let u=r.emissiveFactor;a.emissive=new be().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&o!==ut&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ds(u,r),t.associations.set(u,{materials:e}),r.extensions&&wr(s,u,r),u})}createUniqueName(e){let t=At.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return A0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=l2(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=A0(new $e,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?r2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,x=h.length;d<x;d++){let g=h[d],m=o[d],p,M=c[d];if(m.mode===ii.TRIANGLES||m.mode===ii.TRIANGLE_STRIP||m.mode===ii.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Vl(g,M):new Ke(g,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ii.TRIANGLE_STRIP?p.geometry=Pf(p.geometry,lc):m.mode===ii.TRIANGLE_FAN&&(p.geometry=Pf(p.geometry,ba));else if(m.mode===ii.LINES)p=new Xl(g,M);else if(m.mode===ii.LINE_STRIP)p=new So(g,M);else if(m.mode===ii.LINE_LOOP)p=new ql(g,M);else if(m.mode===ii.POINTS)p=new Ri(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&a2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ds(p,r),m.extensions&&wr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,x=u.length;d<x;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&wr(s,u[0],r),u[0];let f=new ht;r.extensions&&wr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,x=u.length;d<x;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ds(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hl(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],x=s.samplers[d.sampler],g=d.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,M=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],x=u[2],g=u[3],m=u[4],p=[];for(let M=0,b=f.length;M<b;M++){let _=f[M],T=d[M],S=x[M],w=g[M],R=m[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let y=n._createAnimationTracks(_,T,S,w,R);if(y)for(let v=0;v<y.length;v++)p.push(y[v])}return new ec(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,h2)});for(let d=0,x=u.length;d<x;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new xa:c.length>1?h=new ht:c.length===1?h=c[0]:h=new nt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ds(h,r),r.extensions&&wr(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ht;n.name&&(r.name=s.createUniqueName(n.name)),ds(r,n),n.extensions&&wr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof xn||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Js[r.path]===Js.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Js[r.path]){case Js.weights:c=is;break;case Js.rotation:c=ss;break;case Js.position:case Js.scale:c=rs;break;default:switch(n.itemSize){case 1:c=is;break;case 2:case 3:default:c=rs;break}break}let h=s.interpolation!==void 0?s2[s.interpolation]:go,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let x=new c(l[f]+"."+Js[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=rd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ss?id:Uc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function C0(i,e){let{c:t,bg:n,rect:s,line:r,text:o,ring:a,oval:l,ball:c,pop:h,tone:u,award:f,finish:d,hard:x}=e,g=()=>e.time;function m(R,y){n(R,y);for(let v=0;v<6;v++)for(let A=0;A<7;A++)for(let I=24;I<=60;I+=12)a(120*A+v%2*60,136+v*120,I,"#ffeabb0e",2)}function p(R,y){s(0,0,720,84,"#0d1029de",0),o(R,176,44,31,Mt),o(y,532,44,30,si)}function M(R,y,v,A){for(let I=0;I<3;I++)t.beginPath(),t.ellipse(R,y+5-I*3,v-I,.49*v-I,0,0,2*Tr),t.lineWidth=14-I*4,t.strokeStyle=["#55192a",A,"#fff5c6"][I],t.stroke()}function b(){let R=7,y,v,A=0,I=0,U=0,k=Array.from({length:9},(se,ie)=>({i:ie,x:0,y:184+149*Math.floor(ie/3),value:[5,3,2][Math.floor(ie/3)],lit:0}));function Q(se,ie){return 144+se.i%3*216+yi(ie*(x?2.15:1.35)+Math.floor(se.i/3)*2)*(se.i<3?76:x?51:se.i<6?41:0)}function J(se,ie){!v&&R&&(y={x:se,y:ie,dx:0,dy:0})}function q(se,ie){y&&(y.dx=Li((y.x-se)*1.95,-303,303),y.dy=Li((ie-y.y)*2.65,0,594))}function G(){y&&(y.dy>80&&(v={start:g(),x:360+y.dx,y:710-y.dy},R--,u(315,.27,.06,805)),y=null)}function F(se){m("#602438","#230f23");for(let ie=0;ie<3;ie++){let Y=184+ie*149;s(20,Y-34,680,110,"#461824"),s(20,Y-38,680,87,"#ae5634");for(let V=0;V<8;V++)r(26,Y-30+V*10,695,Y-30+V*10,"#ffdb8f28",2);r(26,Y+51,695,Y+51,"#efb767",5)}for(let ie of k){let Y=ie.x=Q(ie,g()),V=ie.y;l(Y+10,V+5,62,29,"#1b0d225e"),l(Y,V,52,24,ie.lit>g()?Ia:"#742433"),s(Y-15,V-55,30,58,"#ffcf79"),r(Y-6,V-50,Y-6,V,"#fff4ca",5),c(Y,V-51,31,Mt,Nc[Math.floor(ie.i/3)],"#6b1a24"),o(ie.lit?"\u2713":ie.value,Y,V-51,31,ps),ie.lit&&M(Y,V,49,Ia)}if(v){let ie=Math.min(1,(g()-v.start)/.64),Y=360+(v.x-360)*ie,V=710+(v.y-710)*ie;if(l(Y,V,60,24,"#120c204d"),M(Y,V-154*yi(Tr*ie),68-16*ie,si),ie>=1){let N=k.find(W=>$s(W.x-Y,(W.y-V)*1.45)<(x?40:54));if(N&&!N.lit){let W=N.value+Math.min(3,A++);U++,I=Math.max(I,A),N.lit=g()+.87,f(W),h(Y,V,A>1?A+"\u9023\u7D9A  +"+W:"\u5165\u3063\u305F\uFF01 +"+W),u(514+A*64,.32,.12,1210)}else A=0,h(Y,V,N?"\u7372\u5F97\u6E08\u307F":"\u306F\u305A\u308C",Mt),u(212,.21,.06,88);v=null,R||d()}}else if(R){if(y){let ie=360+y.dx,Y=710-y.dy;for(let V=1;V<=18;V++){let N=V/18;l(360+y.dx*N,710-y.dy*N-154*yi(Tr*N),4,4,Mt)}M(ie,Y,51,Ia)}M(360,693,76,si),o(y?"\u96E2\u3057\u3066\u6295\u3052\u308B":"\u753B\u9762\u3092\u4E0B\u306B\u5F15\u304F",360,604,29)}p("\u6B8B\u308A "+R+" \u6295",A+" \u9023\u7D9A\u3000\u6700\u9AD8 "+I)}return{draw:F,down:J,move:q,up:G,cancel(){y=null},result:()=>U+" / 7 \u6210\u529F\u3000\u6700\u9577 "+I+"\u9023\u7D9A\u3002\u5965\u306E\u8D64\u306F5\u70B9\u3002"}}function _(){let R=Array.from({length:12},(G,F)=>({i:F,x:0,y:0,k:F%5,phase:F*2.4})),y=null,v=3,A=0,I=0,U=0;function k(G,F){let se=Y=>$s(Y.x-G,Y.y-F),ie=R.filter(Y=>!Y.until&&se(Y)<68).sort((Y,V)=>se(Y)-se(V))[0];ie&&(y={item:ie,x:ie.x,y:ie.y,dx:G-ie.x,dy:F-ie.y},U=0,u(380,.1,.06,620))}function Q(G,F){y&&(y.x=G-y.dx,y.y=F-y.dy)}function J(){y=null,U=0}function q(G){m("#12758d","#081739"),s(12,92,696,105,"#462235",22);for(let F=0;F<8;F++)r(32+F*93,109,32+F*93,181,"#8a4742",4);o("\u3053\u3053\u307E\u3067\u91E3\u308A\u4E0A\u3052\u308B",360,142,34,Mt),r(25,197,695,197,si,6);for(let F=0;F<28;F++)l(F*127%720+yi(g()+F)*22,227+F*211%570,24+10*yi(F+g()),2,"#adfff326");for(let F of R){if(F.until>g())continue;if(F.until=0,F===y?.item){let V=y.x-F.x,N=y.y-F.y,W=$s(V,N),L=Math.min(1,(x?280:350)*G/Math.max(W,.001));if(F.x=Li(F.x+V*L,45,675),F.y=Li(F.y+N*L,110,732),U=Li(U+G*Li((W-72)/65,-.65,x?3.8:2.8),0,1),U>=1)v--,h(F.x,F.y,"\u7CF8\u304C\u5207\u308C\u305F\uFF01","#ff9580"),u(180,.32,.08,64),J(),v||d();else if(F.y<197){let O=F.k===I?4:1;f(O),A++,O===4&&(I=(I+1+Math.floor(ld()*4))%5),F.until=g()+1.15,J(),u(650,.21,.07,1300),h(F.x,256,O===4?"\u5F53\u305F\u308A\uFF01 +4":"+1");continue}}else{let V=g()*(x?1.88:1.14)+F.phase;F.x=108+F.i%4*166+yi(V)*35,F.y=325+Math.floor(F.i/4)*166+ad(V*1.41)*38}let ie=F.x,Y=F.y;l(ie+6,Y+18,63,51,"#09193388"),F.k===I&&a(ie,Y,63+yi(g()*5)*3,si,5),c(ie,Y,54,"#fff7df",Nc[F.k],"#331445"),t.save(),t.translate(ie,Y),t.rotate(.48*yi(F.phase+g()));for(let V=-1;V<=1;V++)t.beginPath(),t.moveTo(-47,V*14),t.bezierCurveTo(-20,V*14+38,22,V*14-38,47,V*14),t.strokeStyle=V?"#fff0cebb":Mt,t.lineWidth=V?3:6,t.stroke();t.restore(),l(ie-21,Y-27,14,7,"#ffffffc4",-.63),a(ie,Y-58,10,Mt,4)}y&&(r(y.x,y.y-57,y.item.x,y.item.y-58,U>.5?"#ff5737":Mt,5),s(145,738,430,46,ps),s(156,748,408*(1-U),25,U>.5?"#ff5737":Ia),o("\u7CF8\u306E\u5F37\u3055",360,760,22,ps)),p("\u7CF8 "+v+"\u3000\u672C\u3000"+Math.max(0,Math.ceil(32-g()))+" \u79D2","\u91D1\u306E\u8F2A\u306F 4 \u70B9"),g()>=32&&d()}return{draw:q,down:k,move:Q,up:J,cancel:J,result:()=>A+"\u500B\u91E3\u308C\u305F\uFF01\u3000\u6B8B\u3063\u305F\u7CF8 "+v+"\u672C"}}function T(){let R=[],y=[2,5,1,8,1,5,2];for(let N=0;N<6;N++)for(let W=0;W<6+N%2;W++)R.push({x:125+W*94-N%2*47,y:214+N*75,r:(W+N)%4===2?23:11,lit:0});let v,A=360,I=6,U=0,k=0,Q=0,J=[],q=!1,G=0;function F(N){v?U&&(v.vx+=N>360?213:-213,U--,u(218,.11,.08,455)):I&&(q=!0,A=Li(N,53,667))}function se(N){q&&(A=Li(N,53,667))}function ie(){q&&(q=!1,I--,v={x:A,y:123,vx:0,vy:72,start:g()},U=x?1:2,k=Q=0,J=[],u(410,.17,.09,166))}function Y(N){let W=v;W.vy+=1030*N,W.x+=W.vx*N,W.y+=W.vy*N,(W.x<46||W.x>674)&&(W.x=Li(W.x,46,674),W.vx*=-.7),W.y<109&&(W.y=109,W.vy=Math.abs(W.vy));for(let j of R){let L=W.x-j.x,O=W.y-j.y,H=$s(L,O);if(H>=j.r+15||!H)continue;L/=H,O/=H,W.x=j.x+L*(j.r+15),W.y=j.y+O*(j.r+15);let z=W.vx*L+W.vy*O;z>=0||(W.vx-=1.68*z*L,W.vy-=1.68*z*O,Math.abs(W.vx)<24&&(W.vx+=L<0?-49:49),j.lit<=g()&&-z>40&&(j.lit=g()+.4,u(j.r===23?884:465,.09,.035,640),j.r===23&&++k%3===0&&(Q+=2,h(j.x,j.y,"\u53CD\u5C04 +2"))))}if(W.y>655||g()-W.start>8){let j=Li(Math.floor((W.x-31)/94),0,6),L=y[j]+Q,O=y[j]===8;O&&G++,f(L),h(78+j*94,685,(O?"\u5927\u5F53\u305F\u308A ":"")+"+"+L),u(370+L*60,.33,.1,1350),v=null,I?y.push(...y.splice(0,1+Math.floor(ld()*6))):d()}}function V(N){m("#134548","#081832"),s(14,86,692,660,"#c98c51",23),s(30,90,660,638,"#10363b",17);for(let j=0;j<6;j++){let L=177+j*78;for(let O=0;O<7;O++){let H=78+O*94;for(let z=0;z<5;z++)l(H+yi(z*Tr*.4)*16,L+ad(z*Tr*.4)*16,9,16,"#fed1800c",-z*Tr*.4)}}for(let j=0;j<24;j++)for(let L of[22,698])l(L,105+j*27,5,5,(j+Math.floor(g()*6))%4===0?Mt:"#6d3f28");for(let j=0;j<7;j++){let L=78+94*j;s(L-45,657,90,67,y[j]===8?"#b02d31":"#20152a"),o(y[j],L,691,38,y[j]===8?si:Mt)}for(let j of R)l(j.x+3,j.y+6,j.r+1,j.r+1,"#091d29"),c(j.x,j.y,j.r,Mt,j.lit>g()?Ia:j.r===23?"#ef6247":"#dfa14e","#4f292d"),j.r===23&&a(j.x,j.y,17,Mt,2);let W=Math.max(1,Math.ceil(N*180));for(let j=0;j<W&&v;j++)Y(N/W);v?(J.push([v.x,v.y]),J.length>9&&J.shift(),J.forEach(([j,L],O)=>l(j,L,O+2,O+2,"#a5fdff46")),c(v.x,v.y,16,"white","#cedaea","#264571")):I&&(r(A,142,A,189,si,3),c(A,123,17,"white","#cedaea","#264571")),p("\u6B8B\u308A "+I+" \u7403","\u8D64\u91D8 "+k%3+" / 3\u3000+"+Q),o(v?"\u25C0\u3000\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3067\u63FA\u3089\u3059\u3000\u6B8B\u308A "+U+"\u3000\u25B6":"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u3001\u96E2\u3057\u3066\u843D\u3068\u3059",360,772,28,Mt)}return{draw:V,down:F,move:se,up:ie,cancel(){q=!1},result:()=>"\u5927\u5F53\u305F\u308A "+G+"\u56DE\u3002\u8D64\u3044\u91D8\u306B3\u56DE\u5F53\u305F\u308B\u3068\u8FFD\u52A0\u70B9\u3002"}}function S(){let R=[],y=["\u6885","\u6CE2","\u6708","\u85E4","\u8449"],v=[],A=!1,I=12,U=[],k=0,Q=0,J=()=>Math.floor(ld()*(x?5:4));for(let L=0;L<6;L++)for(let O=0;O<6;O++)R.push({x:95+O*106,y:161+L*106,k:J(),i:O,j:L,dy:0});let q=(L,O)=>Math.abs(L.i-O.i)+Math.abs(L.j-O.j)===1;function G(){R.some(L=>R.filter(O=>O.k===L.k&&q(L,O)).length>=2)||(R[1].k=R[6].k=R[0].k)}G();function F(L,O){let H=R.find($=>$s(L-$.x,O-$.y)<47);if(!H||A)return;let z=v.at(-1);if(!z){v.push(H),u(390,.13,.05);return}if(!(!q(z,H)||H.k!==z.k)){if(v.at(-2)===H){v.pop();return}if(v.includes(H)){A=!0,u(1180,.43,.11,1570);return}v.push(H),u(390+v.length*58,.18,.06)}}function se(){v=[],A=!1}function ie(){if(v.length<3){se();return}let L=A?R.filter(H=>H.k===v[0].k):v,O=L.length+Math.max(0,v.length-3)*2;A&&Q++,k=Math.max(k,v.length),I--,f(O),h(v.at(-1).x,v.at(-1).y,(A?"\u4E00\u6589\u958B\u82B1\uFF01 ":"")+"+"+O),u(180,.46,.12,52);for(let H of L)U.push({x:H.x,y:H.y,col:Nc[H.k],age:0});for(let H=0;H<6;H++){let z=R.filter(re=>re.i===H),$=z.filter(re=>!L.includes(re)).map(re=>({k:re.k,j:re.j}));for(let re=5;re>=0;re--){let ge=$.pop();z[re].k=ge?ge.k:J(),z[re].dy=ge?(ge.j-re)*106:-106*(re+1)}}if(G(),se(),!I){for(let H of R)H.dy=0;d()}}function Y(L){m("#211739","#07152e");for(let O of R){O.dy=Math.min(0,O.dy+L*1800);let H=O.x,z=O.y+O.dy;if(z<90)continue;let $=v.includes(O)||A&&v[0].k===O.k;l(H,z+5,46,46,ps),c(H,z,42,Mt,Nc[O.k],"#371535"),a(H,z,45,$?Mt:"#fff7cd44",$?6:2),o(y[O.k],H,z,33,ps)}for(let O=1;O<v.length;O++){let H=v[O-1],z=v[O];r(H.x,H.y,z.x,z.y,"#fffad9b0",9)}U=U.filter(O=>(O.age+=L)<.48);for(let O of U)for(let H=0;H<14;H++){let z=O.age/.48,$=86*z,re=H*Tr/7;l(O.x+ad(re)*$,O.y+yi(re)*$+z*z*24,5-4*z,5-4*z,H%2?Mt:O.col)}p("\u6B8B\u308A "+I+" \u624B","\u6700\u9577 "+k+" \u7389"),o(A?"\u540C\u3058\u8272\u304C\u3059\u3079\u3066\u958B\u304F\uFF01":v.length?v.length+" \u7389\u3000\u3064\u306A\u304E\u4E2D":"\u56DB\u89D2\u304F\u56F2\u3093\u3067\u3001\u4E00\u6589\u958B\u82B1",360,767,30,si)}let V,N;function W(L,O){V=L,N=O,F(L,O)}function j(L,O){if(!v.length)return;let H=Math.ceil($s(L-V,O-N)/22);for(let z=1;z<=H;z++)F(V+(L-V)*z/H,N+(O-N)*z/H);V=L,N=O}return{draw:Y,down:W,move:j,up:ie,cancel:se,result:()=>"\u6700\u9577 "+k+" \u7389\u3000\u4E00\u6589\u958B\u82B1 "+Q+"\u56DE"}}function w(){let R=Array.from({length:12},(V,N)=>({row:Math.floor(N/4),slot:N%4,tilt:0,fall:null,flash:0})),y=8,v,A,I=0,U=0,k=0,Q=0,J=!1;function q(V){let N=[2.05,1.42,.83][V.row]*(x?1.58:1);return[120+160*V.slot+yi(g()*N+V.row*2)*[62,43,x?35:0][V.row],200+V.row*190]}function G(V,N,W){if(t.save(),t.translate(N,W),V.fall!==null){let j=g()-V.fall;t.translate(V.dir*j*108,730*j*j-145*j),t.rotate(V.dir*5*j),t.globalAlpha=Math.max(0,1-j*1.7)}else t.rotate(V.tilt*.37);if(V.row===2){s(-49,-41,98,94,"#752334",8),s(-46,-39,92,84,"#148d9a",6),s(-51,-49,102,24,"#53c7c6",5),s(-8,-50,16,96,si,1);for(let j of[-1,1])l(14*j,-51,18,9,si,j*-.47);s(-30,-14,60,34,Mt,5),o("\u83D3\u5B50",0,4,21,ps)}else{let j=V.row===0;c(0,5,53,Mt,j?"#ffa920":"#e44129",j?"#ab460b":"#8b1326"),l(0,-10,42,29,"#fff0cc");for(let L of[-1,1])l(L*17,-10,8,9,ps),l(L*15,-13,2,3,"white"),r(9*L,-22,27*L,-25,ps,4),r(9*L,3,25*L,8,"#752334",3),r(31*L,25,36*L,15,Mt,3);o(j?"\u798F":"\u796D",0,32,23,Mt)}V.flash>g()&&a(0,0,56,Mt,5),t.restore()}function F(V,N){y&&g()>=Q&&(v={x:V,y:N})}function se(V,N){v&&(v={x:V,y:N})}function ie(){if(!v)return;let{x:V,y:N}=v;if(v=null,V<0||V>720||N<85||N>682)return;y--,Q=g()+.34,A={x:V,y:N,start:g()};let W=R.find(z=>{let[$,re]=q(z);return z.fall===null&&$s(V-$,N-re)<56});if(!W){I=0,h(V,N,"\u306F\u305A\u308C",Mt),u(190,.14,.05,90);return}let[j,L]=q(W);if(!W.tilt&&$s(V-j,N-L)>(x?29:39)){W.tilt=V<j?-1:1,W.flash=g()+.23,I=0,h(j,L,"\u3042\u3068\u4E00\u56DE\uFF01",Mt),u(312,.13,.08,163);return}W.dir=V<j?-1:1,W.fall=g(),U++,I++,k=Math.max(I,k);let O=R.every(z=>z.row!==W.row||z.fall!==null),H=[5,3,2][W.row]+Math.min(2,I-1)+(O?5:0);f(H),h(j,L,(O?"\u4E00\u6BB5\u5236\u8987\uFF01":I>1?I+"\u9023\u7D9A ":"\u7372\u5F97\uFF01")+" +"+H),u(490+I*68,.25,.1,1230)}function Y(){m("#832536","#220e24");for(let V=0;V<3;V++){let N=200+V*190;s(17,N-88,686,161,"#39172bc4",10);for(let j=0;j<15;j++)r(27+j*47,N-78,27+j*47,N+57,"#fff2ad10",3);let W=t.createLinearGradient(0,N-87,0,N+50);W.addColorStop(0,"#ffb34860"),W.addColorStop(1,"#ff944400"),s(20,N-87,680,143,W),s(14,N+52,692,37,"#6c2b1c",6),s(14,N+52,692,9,"#e19a53",4),s(295,N+57,130,35,Mt,4),o(["\u798F\u30005\u70B9","\u796D\u30003\u70B9","\u83D3\u5B50 2\u70B9"][V],360,N+75,23,ps)}for(let V of R)(V.fall===null||g()-V.fall<.6)&&G(V,...q(V));p("\u6B8B\u308A "+y+" \u56DE",I+" \u9023\u7D9A\u3000"+U+" \u500B\u7372\u5F97");for(let V=0;V<8;V++)l(178+52*V,715,14,14,V<y?si:"#623343");o("\u4E00\u6BB5\u3059\u3079\u3066\u843D\u3068\u3059\u3068 \uFF0B5 \u70B9",360,764,28,Mt),v&&(a(v.x,v.y,x?29:39,Mt,4),l(v.x,v.y,5,5,Mt)),A&&g()<Q&&a(A.x,A.y,9+170*(g()-A.start),si,4),!y&&!J&&g()>Q+.32&&(J=!0,d())}return{draw:Y,down:F,move:se,up:ie,cancel(){v=null},result:()=>U+"\u500B\u7372\u5F97\u3000\u6700\u9577 "+k+"\u9023\u7D9A"}}return{16:w,12:b,13:_,14:T,15:S}[i]()}var yi,ad,Tr,$s,ld,Li,Mt,si,Ia,ps,Nc,I0=Lt(()=>{({sin:yi,cos:ad,PI:Tr,hypot:$s,random:ld}=Math),Li=(i,e,t)=>Math.min(t,Math.max(e,i)),Mt="#fff1cd",si="#ffcb62",Ia="#76f4d4",ps="#17162d",Nc=["#f35750","#2caccd","#eea423","#9966cd","#21987d"]});function gt(i,e,t,n=i){Ar&&r0(i,e,t,n)}function ud(){if(window.AudioContext){if(Qs){Qs.resume();return}Qs=new AudioContext,Qs.resume(),t0(Qs,Ar)}}function Pa(){return C0(It,{c:Ue,bg:ko,rect:Ft,line:Na,text:Pt,ring:Wn,oval:bt,ball:Di,pop:ri,tone:gt,finish:ir,hard:Xt,get time(){return qe},award(i){St+=i}})}function U0(i){let e=Bc("yoiBest"+i,0),t=Bc("yoiHard"+i,0);return(t>=D0[i]?"\u7686\u4F1D\u3000":"")+(e||t?"\u4E26 "+e+"\u3000\u4E0A "+t:"\u672A\u6311\u6226")}function Bc(i,e){try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}}function hd(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}function bt(i,e,t,n,s,r=0){Ue.fillStyle=s,Ue.beginPath(),Ue.ellipse(i,e,t,n,r,0,zc),Ue.fill()}function Wn(i,e,t,n,s=4,r=1){Ue.beginPath(),Ue.arc(i,e,t,-Oo/2,zc*r-Oo/2),Ue.strokeStyle=n,Ue.lineWidth=s,Ue.stroke()}function Ft(i,e,t,n,s,r=12){Ue.fillStyle=s,Ue.beginPath(),Ue.roundRect(i,e,t,n,r),Ue.fill()}function Pt(i,e,t,n=32,s=Rn){Ue.fillStyle=s,Ue.font="bold "+n+'px "Hiragino Sans",sans-serif',Ue.textAlign="center",Ue.textBaseline="middle",Ue.fillText(i,e,t)}function Na(i,e,t,n,s,r=5){Ue.strokeStyle=s,Ue.lineWidth=r,Ue.lineCap="round",Ue.beginPath(),Ue.moveTo(i,e),Ue.lineTo(t,n),Ue.stroke()}function ko(i,e){let t=Ue.createLinearGradient(0,0,0,Fc);t.addColorStop(0,i),t.addColorStop(1,e),Ft(0,0,fd,Fc,t,0)}function Di(i,e,t,n,s,r){let o=Ue.createRadialGradient(i-t*.35,e-t*.45,0,i,e,t);[n,s,r].forEach((a,l)=>o.addColorStop(l*.5,a)),bt(i,e,t,t,o)}function ri(i,e,t,n=xs){ms={x:i,y:e,msg:t,color:n,t:.76};for(let s=0;s<13;s++){let r=s*2.4,o=60+tr()*175;La.push({x:i,y:e,vx:o*Mi(r),vy:o*En(r),t:.53,color:n})}}function ir(){if(un!=="play")return;un="end",_s=null;let i=St>=Rr(),e=!Dn.has(It);i&&(Dn.add(It),hd("uribooStamps",[...Dn])),St>Er&&hd((Xt?"yoiHard":"yoiBest")+It,St),gt(i?523:247,.55,.1,i?1046:146);let t=St>=Rr()*1.35?"\u7279\u7D1A":i?Xt?"\u7686\u4F1D":"\u5408\u683C":"\u3042\u3068"+(Rr()-St)+"\u70B9";Bo.textContent=t+"\u3000"+St+"\u70B9\u3000"+(St>Er?"\u65B0\u8A18\u9332\uFF01":"\u6700\u9AD8 "+Er+"\u70B9"),zo.hidden=!1,zo.textContent="\u518D\u6311\u6226",on("mode").hidden=!1,on("rules").textContent=(i&&e?"\u796D\u308A\u5370 "+Dn.size+"/9\u3000":"")+(Ua.result?.()||"")}function p2(){let i=[],e=100,t=null,n=[],s=0,r=null,o=Xt?1:2,a=[0,0,0],l=0;function c(x){let g=tr()*zc,m=x%7===0?3:x%3===0?2:1;return{x:78+tr()*560,y:155+tr()*560,a:g,r:m,phase:x*5,speed:(46+26*m+tr()*24)*(Xt?1.38:1)}}for(let x=0;x<14;x++)i.push(c(x));function h(x,g){g<88||(t={x,y:g,start:qe,pressed:performance.now()},n.push({x,y:g,t:0}),gt(310,.13,.05,480))}function u(x,g){t&&(e-=er(x-t.x,g-t.y)*.029,t.x=x,t.y=g)}function f(){if(!t)return;let{x,y:g,start:m,pressed:p}=t;t=null;let M=Math.max(qe-m,(performance.now()-p)/1e3);if(M<.18&&o){o--,r={x,y:Math.max(138,g),until:qe+2.55},n.push({x,y:g,t:0}),gt(810,.24,.07,460);return}let b=0,_=0;M>=.18&&e>0&&(i=i.filter(S=>er(S.x-x,S.y-g)>88?!0:(a[S.r-1]++,_+=S.r,b++,!1)));let T=Math.min(...a);T&&(l+=T,_+=T*3,a=a.map(S=>S-T)),e-=b?5+2*b:12,s+=b,_+=Math.max(0,b-1)*2,St+=_,ri(x,g,b?(T?"\u4E09\u8272\u63C3\u3044\uFF01 ":b>1?b+"\u5339\u4E00\u7DD2\uFF01 ":"")+"+"+_:M<.18?"\u3082\u3046\u5C11\u3057\u9577\u62BC\u3057":"\u9003\u3052\u305F\u2026",b?xs:Rn),n.push({x,y:g,t:0}),gt(b?590:270,.21,.11,b?1190:105),(!i.length||e<=0)&&ir()}function d(x){ko("#13768a","#062137");for(let g=0;g<60;g++){let m=g*101%720,p=g*137%800;bt(m+En(qe*2+g)*8,p,14+10*Mi(qe+g),2,"#96faff22")}if(r&&qe>=r.until&&(r=null),r){let g=(r.until-qe)/2.55;Wn(r.x,r.y,74,"#ffef995e",3,g);for(let m=0;m<17;m++){let p=m*2.4+qe*.47,M=(m+1)*3.4*g;bt(r.x+Mi(p)*M,r.y+En(p)*M,4,3,xs)}}if(t){e-=x*10;let{x:g,y:m}=t;Na(g,m,g+65,m+211,"#b82324",20),bt(g,m,89,89,"#fff7df88"),Wn(g,m,90,"#f44732",10),Wn(g,m,99,qe-t.start>.53?nr:qe-t.start>=.18?"#83ffce":"#fff7c3",7,Math.min(1,(qe-t.start)/.18)),e<=0&&(t=null,ir())}for(let g of i){g.a+=En(qe*2+g.phase)*x*.69;let m=t?er(t.x-g.x,t.y-g.y):999;if(r){let _=r.x+Mi(g.phase+qe)*42-g.x,T=r.y+En(g.phase+qe)*42-g.y;if(er(_,T)<267){let S=Math.atan2(T,_)-g.a;g.a+=Math.atan2(En(S),Mi(S))*Math.min(1,x*6)}}t&&m<135&&qe-t.start>.53&&(g.a=Math.atan2(g.y-t.y,g.x-t.x));let p=g.speed*x*(m<135&&qe-t.start>.53?2.1:1);g.x+=Mi(g.a)*p,g.y+=En(g.a)*p,(g.x<48||g.x>672)&&(g.a=Oo-g.a,g.x=Math.max(48,Math.min(672,g.x))),(g.y<137||g.y>753)&&(g.a=-g.a,g.y=Math.max(137,Math.min(753,g.y)));let M=[0,"#fd512b","#222339","#ffc341"][g.r];Ue.save(),Ue.translate(g.x,g.y),Ue.rotate(g.a),bt(-4,13,46,19,"#011c364d");for(let _ of[-1,1])bt(-42,_*11+9*En(qe*10+g.phase),25,10,M,-_*.61),bt(1,_*19,17,7,M,-_*.75);let b=Ue.createLinearGradient(0,-21,0,21);b.addColorStop(0,["","#ffca78","#787896","#fff6aa"][g.r]),b.addColorStop(.41,M),b.addColorStop(1,["","#a61d14","#101326","#be5016"][g.r]),bt(0,0,37,21,b),g.r===1&&bt(-9,-6,15,9,"#fff4d8");for(let _=-2;_<=2;_++)for(let T=-1;T<=1;T++)Ue.beginPath(),Ue.arc(_*7-4,T*9+2*(_%2),5,2,4.2),Ue.lineWidth=1.25,Ue.strokeStyle="#fff8dd66",Ue.stroke();bt(5,-11,15,3,"#ffffff77");for(let _ of[-1,1])bt(24,11*_,6,6,Rn),bt(26,11*_,3.5,4,"#121321");Ue.restore()}n=n.filter(g=>(g.t+=x)<.7);for(let g of n)Ue.globalAlpha=1-g.t/.7,Wn(g.x,g.y,30+150*g.t,"#cfffff",4),Ue.globalAlpha=1;Ft(0,0,720,88,"#071b2be8",0),Pt("\u990C \xD7 "+o,76,44,30,xs),Ft(142,33,295,22,"#425469"),Ft(142,33,Math.max(.1,e*2.95),22,e>30?"#6de6c4":nr),Pt("\u30DD\u30A4",287,45,20,"#152942"),Pt(Math.max(0,Math.ceil(32-qe))+" \u79D2",596,45,37),Ft(230,744,260,50,"#101728de",24),a.forEach((g,m)=>{Di(258+m*84,768,14,Rn,[nr,"#292336",xs][m],"#201721"),Pt(g,294+m*84,769,26)}),qe>=32&&ir()}return{draw:d,down:h,move:u,up:f,cancel(){t=null},result:()=>s+"\u5339\u3059\u304F\u3063\u305F\uFF01\u3000\u4E09\u8272\u63C3\u3044 "+l+"\u56DE"}}function m2(){let i=0,e=0,t=[],n=[],s=null,r=0,o=0,a=0,l=0,c=Xt?26:40,h=["#ef3858","#1976df","#159c69"],u=["\u82FA","\u30BD\u30FC\u30C0","\u62B9\u8336"];function f(){t=[],n=[],s=null;let m=Math.floor(tr()*3);for(let p=0;p<3;p++)for(let M=0;M<4;M++){let b=227+M*88,_=360+(p-1)*(128+M*24)+En(M*2+i)*36;if(i===1&&([_,b]=[155+M*134,230+p*118+Mi(M)*31]),i===2){let T=p*zc/3+M*.36;_=360+(85+M*51)*Mi(T),b=362+(71+M*39)*En(T)}t.push({x:_,y:b,k:(p+m)%3})}}f();function d(m,p){if(!s||o)return;if(p<136||p>564||m<71||m>649){s=null;return}let M=Math.ceil(er(m-s.x,p-s.y)/10)||1;for(let b=1;b<=M;b++){let _=s.x+(m-s.x)*b/M,T=s.y+(p-s.y)*b/M;for(let S of t)S.done||er(S.x-_,S.y-T)>38||(S.k===e?(S.done=!0,St++,++a===4&&(l++,St+=3,ri(S.x,S.y,"\u3072\u3068\u7B46 +3")),gt(470+St*12,.16,.05,690+St*12)):S.hit||(a=0,S.hit=!0,r++,St--,ri(S.x,S.y,"\u9055\u3046\u5473 \u22121",nr),gt(165,.13,.06)))}er(s.x-m,s.y-p)>2&&(n.push({...s,u:m,v:p,k:e}),s={x:m,y:p}),t.every(b=>b.done)&&(o=.64,ri(360,330,"\u5B8C\u6210\uFF01"),gt(780,.38,.12,1560))}function x(m,p){if(p>660){e=Math.min(2,Math.max(0,Math.floor(m/240))),gt(540,.09,.05);return}a=0,s={x:m,y:p},d(m,p)}function g(m){o&&(o-=m,o<=0&&(o=0,i===2?ir():(i++,f()))),ko("#0c3853","#135d73");for(let p=0;p<8;p++)for(let M=0;M<7;M++)Wn(p*106+M%2*53,140+M*91,52,"#c9ffff13",4);Pt("\u6CE8\u6587 "+(i+1)+" / 3",157,58,36),Pt(Math.max(0,Math.ceil(c-qe))+" \u79D2",578,58,36),bt(360,586,282,49,"#062c48"),bt(360,465,306,193,"#227698"),bt(360,376,307,244,"#edfaff");for(let p=0;p<130;p++){let M=p*2.4,b=Math.sqrt(p/130);bt(360+277*b*Mi(M),373+216*b*En(M),24,18,p%2?"#d5f3ff":"#fbffff")}for(let p of n)Na(p.x,p.y,p.u,p.v,h[p.k]+"a8",28);for(let p of t)bt(p.x,p.y,33,33,h[p.k]),Wn(p.x,p.y,33,"white",4),Pt(p.done?"\u2713":["\u82FA","\u30BD","\u8336"][p.k],p.x,p.y,31,"white");for(let p=0;p<3;p++)Ft(14+p*240,680,212,100,e===p?Rn:"#091f39",30),bt(57+p*240,730,19,19,h[p]),Pt(u[p],139+p*240,731,34,e===p?"#1e3441":Rn);qe>=c&&(St=Math.max(0,St),ir())}return{draw:g,down:x,move:d,up(){s=null},cancel(){s=null},result:()=>"\u3072\u3068\u7B46 "+l+"\u56DE\u3000\u5473\u306E\u9593\u9055\u3044 "+r+"\u56DE"}}function g2(){let i=[],e=-1,t=[0,0],n=0,s=0,r=["0.0.1.1.","0.1.0.1.","001.1.0.","1.001.1.","010.110.","1.0.011.","001.001.","1010101."],o=0,a=-1,l=Xt?.209:.254,c=1.8+64*l,h=tr()<.5?1:0;for(let[d,x]of[...r.join("")].entries())(x!=="."||Xt&&d%5===1)&&i.push({t:1.8+d*l,k:(x==="."?d%2:Number(x))^h});function u(d){if(t[d]=.13,gt(d?430:160,.23,.18,d?175:45),qe>=c){d!==a&&(a=d,o++,St+=35,ri(360,445,"\u9023\u6253 \xD7 "+o));return}let x=i.find(m=>!m.done&&m.k===d&&Math.abs(m.t-qe)<.168);if(!x){gs=0,St=Math.max(0,St-25),ri(180+d*360,540,"\u7A7A\u632F\u308A",Rn);return}x.done=!0,gs++,n=Math.max(n,gs);let g=Math.abs(x.t-qe)<.089;g&&s++,St+=(g?100:60)+Math.min(gs,20)*2,ri(180+360*d,544,g?"\u6975\uFF01":"\u826F",g?xs:Rn)}function f(d){ko("#24132a","#612738");let x=Math.floor((qe-1.8)/(l*2));x>=0&&x!==e&&(e=x,gt([392,440,523,587,659,587,523,440][x%8],.35,.042),gt(920,.09,.032));for(let g=0;g<2;g++){let m=180+g*360,p=g?P0:nr;t[g]-=d,Ft(m-128,0,256,800,"#100e24a6",0);for(let M=0;M<6;M++)Na(m-125,((qe-1.8)*397+M*202+808)%1010,m+125,((qe-1.8)*397+M*202+808)%1010,"#fff7d322",3);Wn(m,590,73,Rn,6),Wn(m,590,61,p,8),Ft(m-151,679,302,98,t[g]>0?Rn:p,36),Pt(g?"\u30AB\u30C3\u3000J":"\u30C9\u30F3\u3000F",m,729,38,"#26162a")}for(let g of i){if(g.done)continue;if(qe>g.t+.168){g.done=!0,gs=0,ri(180+360*g.k,550,"\u60DC\u3057\u3044",Rn);continue}let m=590-(g.t-qe)*397;if(m<-60)continue;let p=180+360*g.k;bt(p,m,43,43,g.k?P0:nr),Wn(p,m,43,Rn,5),Pt(g.k?"\u53F3":"\u5DE6",p,m,29,"#271529")}Ft(243,18,234,62,"#201322e6"),Pt(gs+" \u9023\u6253",360,51,33,xs),qe>=c&&(Ft(26,207,668,152,"#f9c053",24),Pt("\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",360,252,46,"#4e1622"),Pt(o+" \u6253\u3000\u3042\u3068 "+Math.max(0,c+3-qe).toFixed(1)+" \u79D2",360,321,38,"#4e1622"),qe>=c+3&&ir())}return{draw:f,down:d=>u(d>=360?1:0),result:()=>"\u6975 "+s+"\u56DE\u3000\u6700\u9577 "+n+" \u9023\u6253\u3000\u4E71\u6253 "+o+"\u56DE"}}function x2(){let i=Array.from({length:9},(a,l)=>({x:144+l%3*216,y:218+Math.floor(l/3)*216,phase:0,heat:0})),e=0,t=0,n=0,s=Xt?.21:.35;function r(a,l){let c=i.find(h=>er(h.x-a,h.y-l)<102);if(c){if(c.phase===3){c.phase=0,c.heat=0,gt(125,.09,.09);return}if(c.phase&&c.heat<1){ri(c.x,c.y,"\u307E\u3060\uFF01",Rn);return}c.phase?c.heat>1+s&&(c.ideal=!1):c.ideal=!0,c.heat=0,++c.phase===3?(c.phase=0,t++,c.ideal&&n++,St+=c.ideal?2:1,gs++,ri(c.x,c.y,c.ideal?"\u7D76\u54C1 +2":"\u713C\u3051\u305F +1"),gt(620,.2,.11,930)):(c.speed=(.33+tr()*.15)*(1+qe/100)*(Xt?1.33:1),gt(c.phase===1?210:440,.14,.09,153))}}function o(a){ko("#512419","#221b1d"),Ft(18,110,684,650,"#282634",38),Pt("\u713C\u304D\u4E0A\u304C\u308A "+t+" \u500B",204,62,36),Pt(Math.max(0,Math.ceil(32-qe))+" \u79D2",570,62,36);for(let l of i){let{x:c,y:h}=l;if(Di(c,h,97,"#030409","#141015","#524340"),!l.phase){Pt("\uFF0B",c,h,56,"#baa486");continue}l.phase<3&&(l.heat+=a*l.speed)>1.83&&(l.phase=3,e++,gs=0,ri(c,h,"\u7126\u3052\u305F",nr),gt(173,.26,.055,70));let u=l.heat>=1,f=l.phase===3;f?Di(c,h,83,"#54312a","#341717","#170f13"):u?Di(c,h,83,"#ffe28e","#e78321","#863215"):Di(c,h,83,"#fffbce","#f8cc8c","#cd7f42");for(let d=0;d<14;d++)bt(c+En(d*8)*61,h+Mi(d*17)*44,6,4,d%2?"#bd5428":"#648434",d);Wn(c,h,90,f?nr:u?l.heat<=1+s?"#6dfed4":xs:Rn,9,f?1:u?Math.max(0,(1.83-l.heat)/.83):l.heat),Ft(c-62,h-25,124,50,"#281614cf",25),Pt(f?"\u6368\u3066\u308B":u?l.phase===1?"\u8FD4\u3059":"\u53D6\u308B":l.phase===1?"\u8868":"\u88CF",c,h,31,u?xs:Rn);for(let d=0;d<4;d++)bt(c+En(qe*3+d*8)*42,h-43-(qe*92+d*23)%87,9,19,"#fff4d62a")}qe>=32&&ir()}return{draw:o,down:r,result:()=>"\u5B8C\u6210 "+t+"\u500B\u3000\u7D76\u54C1 "+n+"\u500B\u3000\u7126\u3052 "+e+"\u500B"}}function _2(){let i=0,e={3:"\u30D1\u30EA\u30C3\u3002\u7518\u9178\u3063\u3071\u3044\u679C\u6C41\u304C\u5E83\u304C\u3063\u305F\u3002",5:"\u3075\u308F\u3063\u3068\u6EB6\u3051\u3066\u3001\u6307\u5148\u306B\u7802\u7CD6\u304C\u6B8B\u3063\u305F\u3002",6:"\u7126\u304C\u3057\u91A4\u6CB9\u306E\u9999\u308A\u304C\u9F3B\u306B\u629C\u3051\u305F\u3002",7:"\u30AB\u30E9\u30F3\u3002\u74F6\u306E\u4E2D\u3067\u30D3\u30FC\u7389\u304C\u9CF4\u3063\u305F\u3002"};function t(){ko("#19172f","#8e3630");for(let s=0;s<32;s++)bt(s*79%728,80+s*157%668,8+s%6*6,8+s%6*6,"#ffb75c25");if(Ue.save(),Ue.translate(360,385+En(qe*3)*9),It!==7&&Ft(-13,65,26,240,"#dfad69"),Ue.beginPath(),Ue.rect(-300,-320+i*185,600,550-i*185),Ue.clip(),It===3)Di(0,-11,185,"#ff9d67","#ed2821","#730c21"),bt(-76,-104,56,23,"#fff4d8cc",-.51),bt(-128,-54,10,15,"#ffea99");else if(It===5)for(let s=0;s<24;s++)Di(En(s*4)*109,Mi(s)*129-40,98,"#fff4ef","#ffc3cc","#eea5c7");else if(It===6)for(let s=-2;s<=2;s++)for(let r=0;r<10;r++)Di(s*48,r*45-238,27,(s+r)%5?"#fff698":"#e0a451","#efaf15","#88380f");else Ft(-113,-99,226,301,"#64cccd",49),Ft(-48,-254,96,196,"#83e2dd"),bt(0,-90,111,67,"#64cccd"),Di(0,-186,37,"#ffffff","#37adbe","#216583"),Ft(-70,-272,140,49,"#1b69a2"),Ft(-110,-25,220,130,"#fff5db"),Pt("\u30E9\u30E0\u30CD",0,42,48,"#185383"),Ft(-91,-98,17,232,"#ffffffaa");Ue.restore(),Pt(i===3?"\u3054\u3061\u305D\u3046\u3055\u307E":It===7?"\u30BF\u30C3\u30D7\u3067\u98F2\u3080":"\u30BF\u30C3\u30D7\u3067\u3072\u3068\u53E3",360,742,35)}function n(){gt(It===7?1050:320,.16,.1,It===7?660:135),++i===3&&(Da.add(It),hd("yoiSnacks",[...Da]),Bo.textContent=e[It],un="eaten")}return{draw:t,down:n}}function Vc(i){Ua.draw(i);for(let e of La)e.t-=i,e.x+=e.vx*i,e.y+=e.vy*i,e.vy+=330*i,e.t>0&&bt(e.x,e.y,5,5,e.color);if(La=La.filter(e=>e.t>0),ms&&(ms.t-=i)>0){let e=Math.max(157,Math.min(563,ms.x)),t=Math.max(60,ms.y-90+ms.t*36);Ft(e-153,t-30,306,60,"#0a1026e8",22),Pt(ms.msg,e,t,31,ms.color)}if(un==="play"&&Oc[It]){let e=St+" / "+Rr()+" \u70B9\u3000\u3000\u6700\u9AD8 "+Er+"\u70B9";Bo.textContent!==e&&(Bo.textContent=e)}}function N0(){let i=St>=Rr(),e=St>Er;Ft(0,0,fd,Fc,"#09082383",0),Ft(72,201,576,398,"#261531",32),Ft(79,208,562,384,"#ffd184",29),Ft(83,212,554,376,"#fff1ce",26);for(let n=0;n<10;n++)for(let s=1;s<=4;s++)Ue.beginPath(),Ue.arc(96+n*59,578,s*7,Oo,2*Oo),Ue.strokeStyle="#c3855566",Ue.lineWidth=2,Ue.stroke();let t="#452336";Pt(Xt?"\u4E0A\u3000\u7D1A\u3000\u306E\u3000\u8A18\u3000\u9332":"\u672C\u3000\u65E5\u3000\u306E\u3000\u8A18\u3000\u9332",360,276,31,t),Na(143,315,577,315,"#be8a58",2),Pt(St+" \u70B9",338,407,84,t),Pt(i?e?"\u81EA\u5DF1\u65B0\u8A18\u9332\uFF01":"\u304A\u898B\u4E8B\uFF01":"\u3042\u3068 "+(Rr()-St)+" \u70B9\u3067"+(Xt?"\u7686\u4F1D":"\u796D\u308A\u5370"),360,507,34,"#963326"),i&&(Ue.save(),Ue.translate(559,374),Ue.rotate(-.23),Wn(0,0,58,"#bb3722",6),Wn(0,0,50,"#bb3722",2),Pt(Xt?"\u7686\u4F1D":"\u5408\u683C",0,0,38,"#bb3722"),Ue.restore())}function F0(i){if(un!=="play"||!Ui)return;let e=Math.max(0,Math.min(.08,(i-cd)/1e3));cd=i,qe+=e,Vc(e),un==="end"&&N0(),un==="play"&&(kc=requestAnimationFrame(F0))}function O0(){cancelAnimationFrame(kc),St=gs=qe=0,_s=ms=null,La=[],Er=Bc((Xt?"yoiHard":"yoiBest")+It,0),Ua=(Oc[It]||_2)(),on("rules").textContent=f2[It]||"\u5E97\u4E3B\u300C\u3044\u3089\u3063\u3057\u3083\u3044\u3001\u3072\u3068\u3064\u3069\u3046\u305E\uFF01\u300D"}function B0(){on("mode").hidden=!0,un!=="preview"&&O0(),un="play",zo.hidden=!0,cd=performance.now(),Vc(0),kc=requestAnimationFrame(F0)}function dd(i,e){let t=Cr.getBoundingClientRect();Ua[i]?.((e.clientX-t.left)*fd/t.width,(e.clientY-t.top)*Fc/t.height),un==="end"?N0():un!=="play"&&Vc(0)}function v2(i){_s===i.pointerId&&(_s=null,un==="play"&&dd(i.type==="pointerup"?"up":"cancel",i))}function z0(i,e,t){Ui=!0,L0=t,It=i,on("hud").hidden=!0,on("overlay").hidden=!1,on("title").textContent=e,Xt=!1,k0()}function k0(){if(on("mode").hidden=!Oc[It],on("mode").textContent=Xt?"\u4E26\u306B\u623B\u3059":"\u4E0A\u7D1A\u306B\u6311\u6226",O0(),un="preview",Vc(0),zo.hidden=!1,zo.textContent="\u904A\u3076",!Oc[It]){Bo.textContent=Da.has(It)?"\u304A\u304B\u308F\u308A":"\u591C\u5E97\u306E\u5473\u898B",B0();return}Bo.textContent=(Xt?"\u4E0A\u7D1A\u3000":"\u4E26\u3000")+Rr()+"\u70B9\u3067"+(Xt?"\u7686\u4F1D":"\u796D\u308A\u5370")+"\u3000\u6700\u9AD8 "+Er+"\u70B9"}var on,Cr,Ue,Ui,Dn,Qs,Ar,Oo,En,Mi,er,tr,zc,fd,Fc,Rn,nr,P0,xs,Bo,zo,It,L0,kc,un,qe,cd,St,gs,ms,La,_s,Ua,Er,Xt,Oc,f2,d2,D0,Rr,Da,V0=Lt(()=>{Af();I0();on=i=>document.getElementById(i),Cr=on("board"),Ue=Cr.getContext("2d"),Ui=!1,Dn=new Set;try{for(let i of JSON.parse(localStorage.uribooStamps||"[]"))[0,1,2,4,12,13,14,15,16].includes(i)&&Dn.add(i)}catch{}Ar=!0;on("sound").onclick=()=>{Ar=!Ar,n0(Ar),on("sound").textContent=Ar?"\u97F3\u3000\u5165":"\u97F3\u3000\u5207",Qs?.resume()};({PI:Oo,sin:En,cos:Mi,hypot:er,random:tr}=Math),zc=2*Oo,fd=720,Fc=800,Rn="#fff1c6",nr="#f65040",P0="#49cedd",xs="#ffc153",Bo=on("score"),zo=on("go"),Xt=!1;Oc={0:p2,1:m2,2:g2,4:x2,12:Pa,13:Pa,14:Pa,15:Pa,16:Pa},f2={16:"\u666F\u54C1\u3092\u30BF\u30C3\u30D7\u3002\u62BC\u3057\u305F\u307E\u307E\u52D5\u304B\u3057\u3066\u96E2\u3057\u3066\u3082OK\u3002\u771F\u3093\u4E2D\u306A\u3089\u4E00\u767A\u3001\u7AEF\u3067\u50BE\u3044\u305F\u3089\u6B21\u306E\u4E00\u56DE\u3067\u843D\u3061\u308B\uFF01",12:"\u4E0B\u306B\u5F15\u304D\u3001\u5DE6\u53F3\u3067\u65B9\u5411\u3092\u8ABF\u6574\u3002\u6C34\u8272\u306E\u8F2A\u304C\u7740\u5730\u70B9\u3002\u540C\u3058\u68D2\u306F\u4E00\u5EA6\u3060\u3051\u3002\u9023\u7D9A\u3067\u5165\u308C\u308B\u3068\u52A0\u70B9\uFF01",13:"\u98A8\u8239\u3092\u62BC\u3055\u3048\u3066\u4E0A\u306E\u6728\u67A0\u3078\u904B\u307C\u3046\u3002\u6025\u3050\u3068\u7CF8\u304C\u5207\u308C\u308B\u3002\u91D1\u306E\u8F2A\u306F4\u70B9\u3001\u307B\u304B\u306F1\u70B9\u3002",14:"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u96E2\u3059\u3068\u7389\u304C\u843D\u3061\u308B\u3002\u843D\u4E0B\u4E2D\u306F\u753B\u9762\u306E\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3057\u3066\u63FA\u3089\u305B\u308B\u30028\u70B9\u306E\u4F4D\u7F6E\u306F\u6BCE\u56DE\u5909\u5316\u3002",15:"\u540C\u3058\u5B57\u3092\u7E26\u6A2A\u306B3\u3064\u4EE5\u4E0A\u306A\u305E\u308B\u3002\u56DB\u89D2\u304F\u4E00\u5468\u3057\u3066\u6700\u521D\u306E\u7389\u306B\u623B\u308B\u3068\u3001\u540C\u3058\u5B57\u304C\u5168\u90E8\u6D88\u3048\u308B\uFF01",0:"\u30BF\u30C3\u30D7\u3067\u990C\u3002\u9577\u62BC\u3057\u3057\u3066\u7DD1\u306E\u8F2A\u3067\u96E2\u305D\u3046\u3002\u8D64\u30FB\u9ED2\u30FB\u91D1\u3092\u63C3\u3048\u308B\u305F\u3073\u306B3\u70B9\u8FFD\u52A0\u3002",1:"\u5473\u3092\u9078\u3073\u540C\u3058\u5370\u3092\u306A\u305E\u308B\u3002\u3072\u3068\u7B46\u30674\u500B\u3064\u306A\u3050\u3068\uFF0B3\u70B9\u3002\u5225\u306E\u5473\u306B\u89E6\u308C\u308B\u3068\u6E1B\u70B9\u3002",2:"\u8F2A\u3067\u8D64\u306F\u5DE6\u3001\u9752\u306F\u53F3\u3002PC\u306F F\u30FBJ\u3002\u91D1\u306E\u5E2F\u304C\u6765\u305F\u3089\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",4:"\u7A74\u306B\u6D41\u3057\u3001\u9EC4\u91D1\u8272\u3067\u8FD4\u3057\u3066\u53D6\u308B\u3002\u4E21\u9762\u3068\u3082\u7DD1\u306E\u76EE\u76DB\u308A\u3067\uFF0B1\u70B9\u3002\u7126\u3052\u305F\u3089\u6368\u3066\u3088\u3046\u3002"},d2={0:14,1:32,2:2300,4:13,12:13,13:20,14:22,15:79,16:22},D0={0:25,1:51,2:3850,4:24,12:23,13:39,14:32,15:100,16:35},Rr=()=>(Xt?D0:d2)[It];Da=new Set(Bc("yoiSnacks",[]));Cr.onpointerdown=i=>{un!=="play"||_s!==null&&It!==2||(It!==2&&(_s=i.pointerId,Cr.setPointerCapture(_s)),dd("down",i))};Cr.onpointermove=i=>{un==="play"&&_s===i.pointerId&&dd("move",i)};Cr.onpointerup=Cr.onpointercancel=v2;addEventListener("keydown",i=>{!i.repeat&&Ui&&un==="play"&&It===2&&["KeyF","KeyJ"].includes(i.code)&&Ua.down(i.code==="KeyF"?150:570)});zo.onclick=B0;on("back").onclick=()=>{Ui=!1,un="closed",_s=null,cancelAnimationFrame(kc),on("overlay").hidden=!0,on("hud").hidden=!1,L0()};on("mode").onclick=()=>{Xt=!Xt,k0()};document.addEventListener("visibilitychange",()=>{document.hidden?Qs?.suspend():Ar&&Qs?.resume()})});var $2=_g(()=>{mf();xf();_f();zm();Gm();Xm();$m();Af();l0();h0();f0();p0();_0();M0();wa();R0();Yt();V0();var le=i=>document.getElementById(i),kt=Math.PI,{sin:st,cos:Jt}=Math,H0=72,Ot=()=>(H0=H0*16807%2147483647)/2147483647,Nn=new zl({canvas:le("view"),antialias:!1}),xt=new Mo,ze=new Wt(66,1,.047,235);function j0(){Nn.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(144e4/(innerWidth*innerHeight)))),Nn.setSize(innerWidth,innerHeight,!1),ze.aspect=innerWidth/innerHeight,ze.fov=ze.aspect<.85?72:57,ze.updateProjectionMatrix()}j0();addEventListener("resize",j0);xt.fog=new kl(8807564,.0108);var Ad=new nc(16770801,9864932,1.42);xt.add(Ad);var oi=new Eo(16760971,1.94);oi.position.set(-3,4,-4);xt.add(oi);Nn.shadowMap.enabled=!0;Nn.shadowMap.type=rc;Nn.shadowMap.autoUpdate=!1;Nn.shadowMap.needsUpdate=!0;oi.position.set(-28,35,-17);oi.castShadow=!0;Object.assign(oi.shadow.camera,{left:-31,right:31,top:33,bottom:-33,near:1,far:105});oi.shadow.camera.updateProjectionMatrix();oi.shadow.mapSize.set(1536,1536);oi.shadow.normalBias=.025;oi.shadow.bias=-24e-5;function an(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Yl(n);return s.colorSpace=Dt,s.anisotropy=2,s}function y2(i,e,t){let n=i.createLinearGradient(0,0,0,e);for(let[s,r]of t)n.addColorStop(s,r);i.fillStyle=n,i.fillRect(0,0,i.canvas.width,e)}var J0=new cn,$0=new Tn(1,16,11),Vo=new Qn(1,1,1,20),Wo=new Ht,ys=new zt,M2=new ut,za=new Map,Fa=new nt,Pr=xt;function Et(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){Fa.position.set(n,s,r),Fa.rotation.set(c,h,u,"YXZ"),Fa.scale.set(o,a,l),Fa.updateMatrix();let f=i.uuid+e.uuid+Pr.uuid;za.has(f)||za.set(f,{g:i,m:e,parent:Pr,list:[]}),za.get(f).list.push([Fa.matrix.clone(),new be(t)])}var Q0=(i,e,t,n,s,r,o,a,l,c,h=ys)=>Et(J0,h,i,e,t,n,s,r,o,a,l,c),yn=(i,e,t,n,s,r,o,a=ys)=>Et($0,a,i,e,t,n,s,r,o),Ir=(i,e,t,n,s,r,o,a)=>Et(Vo,ys,i,e,t,n,s,r,s,o,0,a);function eg(i,e,t,n,s,r,o=0,a=0){Et(Wo,new ut({map:i,side:pt,alphaTest:.4}),16777215,e,t,n,s,r,1,a,o)}var tg=new ks({map:an(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#ffb45bbb"),e.addColorStop(.28,"#ff632d44"),e.addColorStop(1,"#ef551100"),i.fillStyle=e,i.fillRect(0,0,128,128)}),blending:kn,depthWrite:!1,transparent:!0});function Or(i,e,t,n){let s=new Qi(tg);s.position.set(i,e,t),s.scale.setScalar(n),xt.add(s)}for(let i=-20;i<=22;i+=7)for(let e=-6;e<=6;e++)Or(e*.85,3.59+e*e*.029,i,1.68);var Ha=an(1024,1024,(i,e,t)=>{i.fillStyle="#242030",i.fillRect(0,0,e,t);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let o=r*128+s%2*64,a=s*64,l=40+Ot()*12;i.fillStyle="#95868a",i.beginPath(),i.roundRect(o+1,a+1,126,62,4),i.fill(),i.fillStyle="rgb("+l+","+(l+2)+","+(l+14)+")",i.beginPath(),i.roundRect(o+1,a+2,126,61,3),i.fill()}let n=i.getImageData(0,0,e,t);for(let s=0;s<n.data.length;s+=4){let r=Ot()*24-12;for(let o=0;o<3;o++)n.data[s+o]+=r}i.putImageData(n,0,0)});Ha.wrapS=Ha.wrapT=sn;Ha.repeat.set(3,15);var b2=jm(xt,Ha),S2=new ut({map:an(512,512,(i,e,t)=>{let n=i.createRadialGradient(256,256,0,256,256,256);n.addColorStop(0,"#ff9b47bc"),n.addColorStop(.48,"#ff803a56"),n.addColorStop(1,"#ff742000"),i.fillStyle=n,i.fillRect(0,0,e,t),i.globalCompositeOperation="destination-out";for(let s=0;s<8e3;s++)i.fillStyle="rgba(0,0,0,"+Ot()*.55+")",i.fillRect(Ot()*e,Ot()*t,Ot()*35,2)}),transparent:!0,depthWrite:!1,blending:kn});function _d(i,e,t,n){Et(Wo,S2,5649702,i,.012,e,t,n,1,-kt/2)}var w2=["\u5949\u7D0D","\u5BB5\u796D\u308A","\u7D0D\u6DBC"].map(i=>an(128,448,e=>{e.textAlign="center",e.textBaseline="middle",e.fillStyle=e.strokeStyle="#ffedbf",e.lineWidth=4,e.beginPath(),e.arc(64,66,44,0,2*kt),e.stroke(),e.font="bold 67px serif",e.fillText("\u796D",64,68),e.font="bold 96px serif",Array.from(i).forEach((t,n)=>e.fillText(t,64,265+(n-(i.length-1)/2)*109)),e.fillRect(10,428,108,4),e.fillRect(10,440,108,4)}));for(let i of[-1,1])for(let e=0;e<6;e++)eg(w2[(e+1+i)%3],i*3.224,2.17,e*6-15,.53,1.81,-i*kt/2);var Kc=[],T2=[],jc=["\u91D1\u9B5A\u3059\u304F\u3044","\u304B\u304D\u6C37","\u592A\u9F13\u904A\u3073","\u308A\u3093\u3054\u98F4","\u305F\u3053\u713C\u304D","\u7DBF\u3042\u3081","\u713C\u304D\u3082\u308D\u3053\u3057","\u30E9\u30E0\u30CD"],Jc=new ut({map:an(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#0b0614ee"),e.addColorStop(.55,"#10081277"),e.addColorStop(1,"#16091300"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),ng=[],ka=[],A2=bc(xt,!0),vs=km(an),sr=Vm(an),E2=Hm(),R2=new zt({side:pt,map:an(64,256,i=>{i.fillStyle="#343044",i.fillRect(0,0,64,256),i.fillStyle="#fff5d5",i.fillRect(0,0,14,256),i.fillRect(55,0,3,256),i.fillStyle="#dbac63";for(let e=0;e<256;e+=14)i.fillRect(20,e,2,7)})}),G0=new zt({map:an(512,64,i=>{i.fillStyle="#fff3d2",i.fillRect(0,0,512,64),i.fillStyle="#302d56";for(let e=0;e<512;e+=12)for(let t=6;t<64;t+=12)i.beginPath(),i.arc(e+(t%24===6?5:0),t,2.7,0,7),i.fill()})}),C2=new Tn(1,8,6);function ig(i){let e=new Ci(i.map(([n,s])=>new fe(n,s)),32),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=Math.atan2(t.getX(n),t.getZ(n)),r=t.getY(n),o=1+.047*st(9*s+3*r)+.017*Jt(13*s-5*r);t.setXYZ(n,t.getX(n)*o,r,t.getZ(n)*o)}return e.computeVertexNormals(),e}var Hc=_c(),I2=sr.map(i=>vc(i)),P2=sr.map(i=>pc(i)),L2=new zt({vertexColors:!0}),D2=[Io(-1),Io(1),Io(1,!0)],vd=ig([[.173,.17],[.206,.21],[.201,.29],[.196,.4],[.19,.53],[.189,.66],[.193,.78],[.194,.94],[.158,1.09],[.211,1.3],[.205,1.345],[.108,1.396],[.05,1.398]]),pd=ig([[.066,-.48],[.102,-.45],[.087,-.26],[.092,-.08],[.078,-.016],[.045,.014],[0,.02]]);function Xc(i,e,t,n=!1,s=!1,r=!1){let o=new ht;xt.add(o),Pr=o,o.position.set(i,0,e),o.rotation.y=t,Et(Wo,Jc,16777215,0,.025,0,1.06,1.26,1,-kt/2);let a=r?1849189:s?[2706793,7612465,2247243,3748692,2835292][ka.length%5]:[3430017,6563668,3367774,11747927,4206926,12684669][Math.floor(Ot()*6)],l=s?15655099:Ot()>.5?15373874:11742764,c=Ot()>.5?16104080:13997426,h=Ot()>.5?2431522:5058598,u=(w,R,y)=>{let v=new ht;return v.position.set(w,R,y),o.add(v),Pr=v,v},f=ka.length,d=sr[f%3===2?3:f%3],x=u(0,0,0),g=[],m=[],p=[],M=[];x.userData.folds=new Ze,Et(vd,P2[s||r?3:sr.indexOf(d)],a,0,r?.62:0,0,1,r?.56:1,.69);for(let w of[-1,1])Et(E2,R2,16777215,0,0,w===1?.008:0,w,1,1);Et(Vo,sr[2],l,0,.999,0,.211,.198,.155);for(let w of[.909,1.087])Et(Vo,ys,16764807,0,w,0,.212,.006,.157);if(Et(Vo,ys,16108932,0,.997,0,.214,.014,.161),yn(16500087,0,.997,.163,.032,.019,.012),r)Et(Vo,ys,16777215,0,1,.01,.207,.12,.152),Et(Vo,ys,11675940,0,1,.01,.21,.045,.155);else if(s)Q0(15458765,0,.822,.143,.326,.41,.021);else{for(let w of[-1,1])Et($0,sr[2],l,w*.082,1.022,-.176,.112,.088,.061,.14,0,w*.39),Et(pd,sr[2],l,w*.062,.99,-.189,.82,.49,.32,.13,0,w*.21);yn(16756814,0,1,-.205,.051,.055,.046)}for(let w of[-1,1]){if(g.push(u(.177*w,1.319,0)),r)Et(pd,ys,a,0,0,0,1,.61,1.18,-.97,0,.024*w),Ir(16313312,0,-.02,.258,.047,.25,.146),yn(c,0,.107,.283,.055,.059,.05);else{Et(Hc,I2[s?3:sr.indexOf(d)],a,0,0,0,1,1,1);let R=new ht;Pr.add(R),p.push(R),Pr=R;let y=!s&&w===1&&f%3===1;Et(D2[y?2:w===1?1:0],L2,c,0,0,0,1,1,1),y&&(Ir(12684626,-.025,.012,.038,.009,.225,.51),yn(16771524,-.025,.157,.13,.128,.127,.015),yn(14563629,-.025,.157,.145,.073,.072,.009))}if(m.push(u(.083*w,.39,0)),r)Ir(1515576,0,.135,0,.081,.485),Ir(15852248,0,-.19,0,.061,.243),Ir(2503248,0,-.113,0,.067,.052),yn(4532258,0,-.335,.026,.065,.031,.127),yn(15719878,0,-.302,.03,.05,.029,.091);else{Ir(c,0,.5,0,.042,1),M.push(u(w*.088,0,0)),yn(4532258,0,.032,.024,.061,.025,.121),yn(c,0,.067,.022,.052,.031,.098);for(let R of[-1,1])Et(C2,ys,l,R*.025,.092,.044,.01,.009,.05,0,-R*.52)}}let b=u(0,1.544,0);yn(c,0,-.132,-.011,.063,.102,.067);let _=r||s&&f%3!==0?1:f%4===0?2:0,T=.94+.033*(f%4);Et(vs.face,vs.faces[_===1?1:0],c,0,0,0,T,1,1),Et(vs.hairGeo[_],vs.hairMat,h,0,0,0,T,1,1);for(let w of[-1,1])yn(c,w*.114*T,-.015,.001,.019,.034,.022),yn(12020308,w*.122*T,-.015,.016,.01,.022,.008),_!==1&&yn(16767647,w*.121*T,-.052,.014,.008,.012,.008);if(r||s&&_===1){Et(vs.band,G0,16777215,0,0,0,T,1,1);for(let w of[-1,1])Et(pd,G0,16777215,.052,.057,-.151,.197,.38,.08,.21,0,w*.46)}else if(_===0){Et(vs.bun,vs.hairMat,h,0,.119,-.108,1,1,1);for(let w=0;w<6;w++)yn(16745572,.12,.101+.027*st(w*1.047),.03+.027*Jt(w*1.047),.017,.018,.018);yn(16435269,.137,.101,.03,.012,.012,.012)}o.scale.setScalar(s?.966+.023*(f%5):.88+Ot()*.14),r&&o.scale.setScalar(1),b.userData.expression=new Ze;let S={fan:f%3===1,carry:r,p:o,body:x,head:b,arms:g,legs:m,ankles:M,hands:p,gait:gc(f*.38196),watch:0,lookTime:0,vendor:s,walk:n,pause:0,visit:0,speed:.58+.29*Ot(),dir:Jt(t),start:i,seed:Ot()*12};return ka.push(S),n&&T2.push(S),Pr=xt,S}var U2=new ks({map:an(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#ffedd6bb"),e.addColorStop(1,"#fff6f200"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),N2=new P(0,1,0),md=new P;function F2(i,e){for(let t of ka){if(t.carry)continue;let{p:n,body:s,arms:r,legs:o,walk:a,vendor:l,speed:c,dir:h,start:u,head:f,seed:d}=t;if(a){let F=n.position.z;t.pause=Math.max(0,t.pause-e),t.visit-=e,t.pause||((F>18&&h>0||F<-21&&h<0)&&(t.dir=-h),t.visit<0&&Math.abs(F)<17&&Math.abs(F-Math.round(F/6)*6)<.16&&(t.pause=1.85+d*.22,t.visit=12+d)),t.pause||(n.position.z+=c*e*t.dir);let se=(t.pause?Math.sign(u)*kt/2:t.dir>0?0:kt)-n.rotation.y;n.rotation.y+=Math.atan2(st(se),Jt(se))*Math.min(1,e*5);let ie=n.position.z-Bt.z,Y=Math.sign(u),N=Math.abs(ie)<1.55&&Math.abs(u-Bt.x)<.56?(Bt.x*Y>1.32?.67:1.91)*Y:t.pause?1.83*Y:Y*(t.dir>0?.97:1.59);n.position.x+=(N-n.position.x)*Math.min(1,e*4)}if(n.visible=!a||Math.hypot(n.position.x-Bt.x,n.position.z-Bt.z)>.58,Fn.active&&!l&&(n.visible=!1),!l){let F=Bt.x-ze.position.x,se=Bt.z-ze.position.z,ie=vt.clamp(((n.position.x-ze.position.x)*F+(n.position.z-ze.position.z)*se)/(F*F+se*se+1e-4),0,1);Math.hypot(n.position.x-ze.position.x-F*ie,n.position.z-ze.position.z-se*ie)<.59&&(n.visible=!1)}let x=xc(t.gait,n.position,n.rotation.y,n.scale.x,1,e);dc(s.userData.folds,x,i+d,e);let{weight:g,swing:m,shift:p,lift:M}=x,b=st(i*1.87+d),_=ze.position.x-n.position.x,T=ze.position.z-n.position.z,S=Math.atan2(_,T)-n.rotation.y,w=Math.atan2(st(S),Jt(S)),R=Math.hypot(_,T),y=R<(l?3.65:2.85)&&Math.abs(w)<(l?1.18:.98);t.lookTime=y?t.lookTime+e:0;let v=y&&(l||t.lookTime<1.6||st(i*.94+d)>.7);t.watch=Do(t.watch,v?1:0,v?5:2.6,e);let A=t.watch,I=l&&t.lookTime<1.5?st(t.lookTime*kt/1.5)**2:0,U=st(i*(1.47+.046*d)+d),k=A*w*.71+(1-A)*(.13*U+(t.pause?.09:0));f.rotation.y=Do(f.rotation.y,k,6,e);let Q=Math.atan2(n.position.y+1.54*n.scale.y-ze.position.y,Math.max(.6,R));f.rotation.x=Do(f.rotation.x,(1-A)*(l?.29+.084*U:a?.028:.14)+A*vt.clamp(Q,-.23,.23)+I*.158,7,e),f.rotation.z=.032*st(.96*i+d)-A*.047;let J=Math.pow(Math.max(0,Jt(i*(1.39+.04*d)+d+st(i*.87+d)*.36)),190),q=(l?.13:.04)+A*(l?.83:.39)+.045*b,G=vt.clamp(1.9*(w-f.rotation.y),-1,1)*A+.085*st(i*3.3+d);f.userData.expression.set(J,q,G,I*(.5+.5*st(17*i))),s.rotation.y=-.091*m+(l?.12*U:0)+.19*A*w,s.rotation.x=l?.063+.07*I:.026*g,s.rotation.z=.014*b+.48*p,s.position.set(p,.0045*b+M,0),f.position.set(0,1.539,0).applyQuaternion(s.quaternion).add(s.position);for(let F=0;F<2;F++){let se=F?1:-1,ie=x.feet[F],Y=t.ankles[F];Y.position.set(ie.x,ie.y,ie.z),Y.rotation.x=ie.pitch;let V=o[F];V.position.copy(Y.position),V.position.y+=.071,md.set(se*.084+p,.35+M,.34*ie.z+.031*g).sub(V.position),V.scale.y=md.length(),V.quaternion.setFromUnitVectors(N2,md.normalize());let N=r[F];N.position.set(.179*se,1.311,.004).applyQuaternion(s.quaternion).add(s.position);let W=l?st(i*(1.47+.046*d)+d+F*2.13):0,j=!l&&t.fan&&F===1?(1-g)*(.5+.5*st(i*3.4+d)):0,L=l?-.89-.23*W+.24*I:-.23-.14*(1-g)-.64*j-.08*se*m;N.rotation.set(l?-.32-.21*W+.17*I:-.29*se*m-.085-.22*j,s.rotation.y-(l?.24*se:0),se*(.119+.043*b+(l?.09*W:0)),"YXZ"),N.userData.bend=L,yc(t.hands[F],L,.085*U+.44*j)}}for(let{sprite:t,x:n,z:s,k:r}of ng){let o=(i*.63+r*.317)%1;t.position.set(n+.116*st(i*2+r),1.17+.81*o,s+.15*Jt(i+r)),t.scale.set(.082+.22*o,.16+.46*o,1),t.material.opacity=.109*st(kt*o)}A2(i)}function sg(i,e,t){Kc.push({s:i,z:e,id:t});for(let n of[-1,1])Or(i*2.54,1.87,e+n*1.99,1.8),Or(i*3.72,1.95,e+n*1.27,2.7),_d(i*2.48,e+n*1.9,3.5,4);if(Et(Wo,Jc,16777215,i*2.95,.02,e,1.9,6,1,-kt/2),_d(i*2.9,e,6.5,6),Xc(i*4.47,e,-i*kt/2,!1,!0),t===4||t===6)for(let n=0;n<14;n++){let s=new Qi(U2.clone());xt.add(s),ng.push({sprite:s,k:n,x:3.2*i,z:e+(Ot()-.5)*2})}}for(let i of[-1,1]){(i<0?[0,4,2,5,7,12]:[3,1,6,13,14,15]).forEach((e,t)=>sg(i,12-t*6,e));for(let e=0;e<6;e++)Xc(i*(1.05+e%2*.57),11-e*5.6,e%2?0:kt,!0);for(let e=0;e<4;e++)Xc(i*2.12,6-e*6+Ot(),i*kt/2)}sg(-1,17.38,16);var O2=Bm(xt,Kc,an,Jc);for(let i of[-22,20]){let e=i<0?1:-1;eg(an(128,192,t=>{t.fillStyle="#ffe3a3",t.font="bold 72px serif",t.fillText("\u5949",28,80),t.fillText("\u7D0D",28,164)}),0,5.02,i+e*.24,.71,1,e>0?0:kt)}for(let i=-4;i<=4;i++)Or(i,3.65,-29.43,2);for(let i of[-1,1])for(let e of[-26,-23,18])e===18&&i<0||(Or(i*3.55,1.82,e,3),_d(i*3.55,e,5,5));var or=a0(xt,an,Or,gt),rg=[];for(let i of[-1,1])for(let e of[-1.98,-1.24,1.24,1.98]){let t=Xc(e,35,kt/2,!1,!1,!0);rg.push({actor:t,offset:e,side:i})}var Ni,W0=-5,X0=-1,Oi=!1,Go=0,Gc=0;function B2(i){W0+=i;let e=W0,t=e*.075,n=15.87*st(t),s=34.78+.056*st(4*e),r=Jt(t)>0?1:-1,o=e*kt/.48,a=.047*st(2*o)+Gc*.105;Gc=Math.max(0,Gc-i*2.3),Ni.visible=!Fn.active,Ni.position.set(n,6+a,s),Ni.rotation.set(.046*st(o),0,.018*Jt(o));for(let{actor:h,offset:u,side:f}of rg){let{p:d,body:x,arms:g,legs:m,head:p}=h;d.visible=Ni.visible,d.position.set(n+u,6,s+.676*f);let M=r*kt/2;d.rotation.y+=(M-d.rotation.y)*Math.min(1,i*7);let b=st(o+.2*u)*(.12+.35*Math.abs(Jt(t))),_=a+u*Ni.rotation.z-f*.49*Ni.rotation.x;x.position.y=_,p.position.y=1.544+_,p.rotation.y=.15*st(o+u),p.rotation.x=.08*Jt(o);for(let T=0;T<2;T++){m[T].rotation.x=T?b:-b,g[T].position.y=1.339+_;let S=(T?1:-1)===f*r;g[T].rotation.x=S?0:1.38+.22*b,g[T].rotation.y=S?0:.16*(T?1:-1)}}let l=Math.floor(e/.48);if(l!==X0){X0=l;let h=Oi?1:Math.max(0,1-Math.hypot(Bt.x-n,Bt.z-s)/15);wi&&!Fn.active&&!ar&&h>.01&&(gt(l%2?161:108,.31,.15*h,49),l%4===0&&gt(1440,.53,.034*h,1430))}if(!Oi)return;let c=ze.aspect<.85?1.65:1;Go===0&&ze.position.set(n+3.95*c,8.54,s+3.54),Go===1&&ze.position.set(n+6.38*c,7.44,s+1.11),Go===2&&ze.position.set(n-5.52*c,12.51,s+6.85*c),ze.lookAt(n,7.86,s)}var Lr=x0({world:xt,texture:an,gradient:y2,rand:Ot,box:Q0,shape:Et,ball:yn,pole:Ir,cube:J0,lit:M2,glow:Or,flat:Wo}),Wc=new Map;for(let{g:i,m:e,parent:t,list:n}of za.values()){let s=i.uuid+e.uuid+(t===xt?"fixed":"live");Wc.has(s)||Wc.set(s,{g:i,m:e,instances:[]});let r=Wc.get(s).instances,o=t;for(;o!==xt&&o.parent!==xt;)o=o.parent;for(let[a,l]of n)r.push({matrix:a,col:l,parent:t,actor:o})}za.clear();var og=[],q0=new Fe,gd=new Sn(new P,1.63),Y0=new $i;for(let{g:i,m:e,instances:t}of Wc.values()){let n=i===vd||i===vs.face||i===Hc,s=new wn(n?i.clone():i,e,t.length);if(n){let r=i===Hc?1:4;s.geometry.setAttribute(i===Hc?"elbow":i===vd?"folds":"expression",new es(new Float32Array(t.length*r),r).setUsage(uc))}e.isMeshLambertMaterial&&(s.receiveShadow=!0),t[0].parent!==xt&&!e.transparent&&s.layers.enable(3),t.forEach(({matrix:r,col:o},a)=>{s.setMatrixAt(a,r),s.setColorAt(a,o)}),t[0].parent!==xt&&(og.push({mesh:s,instances:t}),s.frustumCulled=!1,s.instanceMatrix.setUsage(uc),s.instanceColor.setUsage(uc)),xt.add(s)}function z2(){Y0.setFromProjectionMatrix(q0.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse));for(let{p:i}of ka)gd.center.copy(i.position),gd.center.y+=.86,i.userData.draw=i.visible&&Y0.intersectsSphere(gd),i.userData.draw&&i.updateMatrixWorld();for(let{mesh:i,instances:e}of og){let t=0,{elbow:n,expression:s,folds:r}=i.geometry.attributes;for(let{matrix:o,parent:a,col:l,actor:c}of e)!c.userData.draw||!a.visible||(r&&a.userData.folds.toArray(r.array,t*4),s&&a.userData.expression.toArray(s.array,t*4),n&&n.setX(t,a.userData.bend),i.setMatrixAt(t,q0.multiplyMatrices(a.matrixWorld,o)),i.setColorAt(t++,l));r&&(r.needsUpdate=!0),s&&(s.needsUpdate=!0),n&&(n.needsUpdate=!0),i.count=t,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}var xd=Array.from({length:6},()=>{let i=new $e,e=new Float32Array(1080*3),t=new Float32Array(e.length);i.setAttribute("position",new Ut(e,3)),i.setAttribute("color",new Ut(t,3));let n=new Ri(i,new yt({vertexColors:!0,transparent:!0,blending:kn,depthWrite:!1,uniforms:{life:{value:0},pixels:{value:1}},vertexShader:`varying vec3 flame;uniform float life,pixels;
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
   }`}));return n.frustumCulled=!1,n.visible=!1,xt.add(n),{mesh:n,geo:i,pos:e,rgb:t,t:6}}),Ur=10,bi=0,Oa=0;function k2(i){if(Ur+=i,bi=Math.max(0,bi-i),Ur>(bi?bi<4?.43:.86:6.5)){Ur=0;let e=xd[Oa++%xd.length];e.mesh.position.set(bi?st(Oa*2.4)*(qn?Math.min(11,ze.aspect*12):15):Ot()*24-12,21+Ot()*9,-45),e.t=wi||qn?0:.81,e.radius=bi?6+Ot()*5:7,e.shape=bi&&Dn.size>=8&&Oa%2===0?3:Oa%3;let t=new be([16761941,16737692,6683391,11240703,16744504][Oa%5]);for(let n=0;n<180;n++){let s=n%6===0?new be(16772029):t;for(let r=0;r<6;r++)s.clone().multiplyScalar((1-r/6)**2).toArray(e.rgb,18*n+r*3)}e.geo.attributes.color.needsUpdate=!0,(wi||qn)&&!Ui&&o0(e.mesh.position,ze.position.distanceTo(e.mesh.position))}for(let e of xd)if(e.t+=i,e.mesh.visible=e.t<2.8,!!e.mesh.visible){for(let t=0;t<180;t++){let n=t/90-1,s=t*2.39996,r=Math.sqrt(1-n*n);for(let o=0;o<6;o++){let a=Math.max(0,e.t-o*.042),l=e.radius*(.935+.084*st(87.43*t)+.032*Jt(t*33.1))*(1-Math.exp(-a*1.86))*(e.shape===1&&t%2?.59:1),c=t*18+o*3;if(e.shape===3){let h=l*(.74+.26*Jt(5*s));e.pos[c]=h*Jt(s),e.pos[c+1]=h*st(s)-a*a*.69,e.pos[c+2]=0;continue}e.pos[c]=l*Jt(s)*(e.shape===2?1:r),e.pos[c+1]=(e.shape===2?st(s):n)*l-a*a*1.02,e.pos[c+2]=e.shape===2?0:l*r*st(s)}}e.mesh.material.uniforms.life.value=e.t,e.mesh.material.uniforms.pixels.value=Nn.domElement.height,e.geo.attributes.position.needsUpdate=!0}}var Ms=y0(xt,an,Jc,vs),Bt=Ms.root.position;Bt.set(0,12,50.61);var wi=!1,Kt=0,jt=-.207,ag=0,qc=0,Yc=0,Un=null,Zc=null,et=null,Xo=0,Nr=0,Fr=0,Fi=!1,Xn=!1,Ho=!1,Z0=0;ze.rotation.order="YXZ";var Yn=new Set,yd=le("stick"),Md=le("view");function bs(i,e=3600){clearTimeout(Z0),le("hint").textContent=i,le("hint").hidden=!1,Z0=setTimeout(()=>le("hint").hidden=!0,e)}function lg(){if(!wi||Fn.active||Ui||Ss.open)return;let i=le("hud").classList.toggle("clear");le("scenic").setAttribute("aria-pressed",String(i)),lr(),Yn.clear()}le("scenic").onclick=lg;function cg(){Fi=!Fi,le("lens").textContent=Fi?"\u8FFD\u5F93":"\u4E3B\u89B3",jt=Fi?0:-.154,Xn=!1}le("lens").onclick=cg;le("run").onclick=()=>{Ho=!Ho,le("run").textContent=Ho?"\u6B69\u304F":"\u8D70\u308B",le("run").classList.toggle("fast",Ho)};function hg(i){if(i.pointerId===Zc){let e=yd.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,s=Math.max(34,Math.hypot(t,n));qc=t/s,Yc=n/s,le("knob").style.transform="translate("+qc*34+"px,"+Yc*34+"px)"}else if(Un&&Un.id===i.pointerId){if(!Un.dragging&&Math.hypot(i.clientX-Un.x,i.clientY-Un.y)<6)return;Un.dragging=!0,Kt-=(i.clientX-Un.x)*.0054,jt=vt.clamp(jt-(i.clientY-Un.y)*.0045,-1.13,1.22),Xn=!0,Un.x=i.clientX,Un.y=i.clientY}}yd.onpointerdown=i=>{yd.setPointerCapture(i.pointerId),Zc=i.pointerId,hg(i)};Md.onpointerdown=i=>{Un||(or.stop(),Md.setPointerCapture(i.pointerId),Un={id:i.pointerId,x:i.clientX,y:i.clientY})};addEventListener("pointermove",hg);function lr(i){(!i||i.pointerId===Zc)&&(Zc=null,qc=Yc=0,le("knob").style.transform=""),(!i||Un?.id===i.pointerId)&&(Un=null)}for(let i of["pointerup","pointercancel"])addEventListener(i,lr);addEventListener("blur",()=>{Yn.clear(),lr()});addEventListener("keydown",i=>{if(qn&&i.code==="Escape"){le("exitFilm").click();return}if(!(!wi||Ss.open||Fn.active||Dr.busy)){if(Oi){i.code==="Escape"&&le("leaveParade").click(),i.code==="KeyP"&&Dr.requestShot(),i.code==="Space"&&!i.repeat&&(i.preventDefault(),le("cheer").click());return}if(ar){i.code==="Escape"&&le("bank").click(),i.code==="KeyP"&&Dr.requestShot();return}if(Ui){i.code==="Escape"&&le("back").click();return}Yn.add(i.code),!i.repeat&&(i.code==="KeyE"&&et&&le("action").click(),i.code==="KeyV"&&cg(),i.code==="KeyP"&&Dr.requestShot(),i.code==="KeyT"&&le("clock").click(),i.code==="KeyH"&&lg(),i.code==="KeyM"&&le("place").click(),i.code==="KeyR"&&Xa())}});function Xa(){or.stop(),lr(),Fi=!1,le("lens").textContent="\u4E3B\u89B3",Kt=0,Xn=!1,jt=-.12}le("north").onclick=Xa;addEventListener("keyup",i=>Yn.delete(i.code));le("start").onclick=()=>{wi=!0,le("intro").hidden=!0,le("hud").hidden=!1,ud(),bs(matchMedia("(pointer:fine)").matches?"WASD \u79FB\u52D5\u3000Shift \u8D70\u308B\u3000\u30C9\u30E9\u30C3\u30B0 \u8996\u70B9\u3000E \u8ABF\u3079\u308B\u3000M \u5730\u56F3":"\u5DE6\u4E0B\u3067\u6B69\u304F\u3000\u53F3\u5074\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059",5500)};var qn=!1,Si=0,rr=0,ar=!1,Ga=Wm(()=>{Ur=9,bi=9},Tf);le("tour").onclick=()=>{ud(),qo(),qn=!0,Ga.start(),le("intro").hidden=!0};le("exitFilm").onclick=()=>{qn=!1,Ga.stop(),or.stop(),Xa(),bi=0,rr=Si>.5?1:0,le("clock").textContent=rr?"\u5915\u3078":"\u591C\u3078",le("start").click()};var V2=new be(8807564),H2=new be(2369357),G2=new be(16760971),W2=new be(10270975);function qo(){lr(),Yn.clear(),Nr=Fr=0}var Dr=c0(Md,gt,qo);le("clock").onclick=()=>{rr=1-rr,le("clock").textContent=rr?"\u5915\u3078":"\u591C\u3078",bs(rr?"\u591C\u306E\u5E33\u304C\u4E0B\u308A\u308B\u3002":"\u5915\u66AE\u308C\u306E\u753A\u3078\u3002",1900)};le("leaveParade").onclick=()=>{qo(),Oi=!1,le("parade").hidden=!0,le("hud").hidden=!1};le("cheer").onclick=()=>{Gc=1,gt(228,.23,.08,66),gt(1260,.52,.039,1310)};le("paradeShot").onclick=Dr.requestShot;le("switchView").onclick=()=>{Go=(Go+1)%3};le("bank").onclick=()=>{qo(),ar=!1,le("watch").hidden=!0,le("hud").hidden=!1};function X2(i){Si+=(rr-Si)*(1-Math.exp(-i*1.64)),Ad.intensity=1.42-.71*Si,oi.color.copy(G2).lerp(W2,Si),oi.intensity=1.94-.97*Si,xt.fog.color.copy(V2).lerp(H2,Si),Va.intensity=3.85+Si*1.35}var Ed=!1;try{Ed=localStorage.yoiRiver==="1"}catch{}le("action").onclick=()=>{if(et){if(lr(),Yn.clear(),Nr=Fr=0,le("hint").hidden=!0,et.id===17){Oi=!0,Go=0,le("parade").hidden=!1,le("hud").hidden=!0;return}if(et.id===18){or.call(),le("hint").hidden=!0,Kt=kt,jt=-.25,Xn=!0;return}if(et.id===19){Kt=Xo=kt,Xn=!1,jt=-.12,bs("\u7AF9\u6797\u306E\u5148\u306B\u3001\u86CD\u306E\u6C60\u304C\u3042\u308A\u307E\u3059\u3002");return}if(et.id===11||et.id===9){let i=et.id===11;Dr.compose(i,e=>{if(i){Ed=ar=!0;try{localStorage.yoiRiver="1"}catch{}Lr.river.launch(e),le("watch").hidden=!1,le("hud").hidden=!0,gt(880,1.8,.06,650)}else{pg(e),cr.visible=!0;try{localStorage.yoiWish="1"}catch{}Bt.z=-24.69,Bt.x=4.91,Kt=-kt/2,jt=-.214,Xn=!0,Fi=!0,le("lens").textContent="\u8FFD\u5F93",bs("\u9858\u3044\u3092\u7D75\u99AC\u306B\u8A17\u3057\u305F\u3002",2300),gt(1180,.65,.085,790)}});return}if(et.id===10){Kt=kt/2,jt=-.39,Xn=!0,Fi=!0,le("lens").textContent="\u8FFD\u5F93",bs("\u3072\u3093\u3084\u308A\u3057\u305F\u6C34\u304C\u3001\u6307\u5148\u3092\u4F1D\u3063\u305F\u3002"),gt(380,.65,.085,1150);return}if(et.id===8){Kt=0,jt=Bt.z>30?.118:.66,Xn=!0,Ur=10,Dn.size>=4&&(bi=Dn.size>=8?36:18),gt(980,1.5,.07);return}z0(et.id,jc[et.id],()=>{Yn.clear(),Dn.size>=4&&(Ur=5)})}};Object.assign(jc,{16:"\u5C04\u7684",12:"\u8F2A\u6295\u3052",13:"\u30E8\u30FC\u30E8\u30FC\u91E3\u308A",14:"\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB",15:"\u82B1\u706B\u5408\u308F\u305B"});var ug=["\u990C\u3067\u96C6\u3081\u3066\u3001\u4E00\u6C17\u306B\u3059\u304F\u304A\u3046","\u4E09\u676F\u3001\u304D\u308C\u3044\u306B\u4ED5\u4E0A\u3052\u3066\u306D","\u592A\u9F13\u306E\u97F3\u306B\u5408\u308F\u305B\u3066\u304A\u3044\u3067","\u3071\u308A\u3063\u3068\u3001\u3072\u3068\u53E3\u3069\u3046\u305E","\u713C\u304D\u305F\u3066\u304C\u4E00\u756A\u3060\u3088","\u3075\u308F\u3075\u308F\u3001\u3067\u304D\u305F\u3066\u3060\u3088","\u91A4\u6CB9\u306E\u7126\u3052\u305F\u3044\u3044\u5302\u3044","\u51B7\u3048\u3066\u308B\u3088\u3001\u4E00\u672C\u3069\u3046\u305E"];Object.assign(ug,{16:"\u91D1\u306E\u3060\u308B\u307E\u306F\u4E94\u70B9\u3060\u3088",12:"\u52D5\u304F\u7684\u3092\u72D9\u3063\u3066\u4E03\u6295\u52DD\u8CA0",13:"\u7D19\u3072\u3082\u304C\u5207\u308C\u306A\u3044\u3088\u3046\u306B\u306D",14:"\u771F\u3093\u4E2D\u306B\u843D\u3061\u305F\u3089\u516B\u70B9\u3060\u3088",15:"\u56DB\u89D2\u304F\u3064\u306A\u3044\u3067\u4E00\u6589\u958B\u82B1"});var Wa="",Ss=le("book");le("place").onclick=()=>{lr(),Yn.clear(),Nr=Fr=0,le("list").replaceChildren();let i=Bt,e=(t,n,s)=>{let r=document.createElement("div");return r.textContent=(n?"\u6E08\u3000":"\u25CB\u3000")+t+"\u3000"+s,n&&(r.className="collected"),le("list").appendChild(r),r};for(let t of[16,12,13,14,15,0,1,2,4,3,5,6,7]){let n=Kc.filter(c=>c.id===t).sort((c,h)=>Math.abs(c.z-i.z)-Math.abs(h.z-i.z))[0],s=n.z-i.z,r=Dn.has(t)||Da.has(t),o=document.createElement("button");o.className="shopLink"+(r?" collected":"");let a=document.createElement("b"),l=document.createElement("span");a.textContent=(r?"\u6E08\u3000":"")+jc[t],l.textContent=(n.s<0?"\u897F":"\u6771")+Math.round(Math.hypot(n.s*2.76-i.x,s))+"m\u3000"+([3,5,6,7].includes(t)?"\u5473\u898B":U0(t))+" \u3009",o.append(a,l),o.onclick=()=>{Ss.close(),qo(),Bt.set(n.s*.84,0,n.z),Xo=Kt=-n.s*kt/2,Xn=!1,jt=-.09,et=n,le("hud").classList.remove("clear"),le("action").click()},le("list").appendChild(o)}e("\u706F\u7C60\u6D41\u3057",Ed,"\u6A4B\u306E\u897F\u7AEF"),e("\u7D75\u99AC",cr.visible,"\u5883\u5185\u306E\u6771"),Ss.showModal()};le("arcades").onclick=()=>{wi||le("start").click(),le("place").click()};function fg(i,e,t){Ss.close(),qo(),le("hud").classList.remove("clear"),Bt.set(i,ls(e,i),e),Ms.root.rotation.y=Kt=Xo=t,Xn=!1,jt=-.12,et=null,le("hint").hidden=!0,Wa=""}le("toGrove").onclick=()=>fg(0,57.8,kt);le("toBridge").onclick=()=>{fg(0,36.94,0),et={id:17},le("action").click()};le("closeBook").onclick=()=>Ss.close();var Fn=u0(xt,tg,gt);function q2(){wi||le("start").click(),le("hud").classList.remove("clear"),Yn.clear(),lr(),Xa(),Fi=!1,Ho=!1,le("run").classList.remove("fast"),le("run").textContent="\u8D70\u308B",le("lens").textContent="\u4E3B\u89B3",Bt.set(0,12,50.61),Xo=Nr=Fr=0,Ms.root.rotation.y=0,jt=-.27,le("feedback").getAnimations().forEach(i=>i.cancel()),le("hud").hidden=!0,le("hint").hidden=!0,Ss.open&&Ss.close(),Fn.start()}le("challenge").onclick=le("again").onclick=le("raceBook").onclick=q2;le("stop").onclick=le("free").onclick=()=>{Fn.stop(),le("hud").hidden=!1,Xa(),Yn.clear(),Wa=""};function Y2(i){let e=f=>+Yn.has(f);Kt+=i*1.93*(e("ArrowLeft")-e("ArrowRight"));let t=qc+e("KeyD")-e("KeyA"),n=Yc+e("KeyS")+e("ArrowDown")-e("KeyW")-e("ArrowUp"),s=(Ho||e("ShiftLeft")||e("ShiftRight")?5.48:2.86)/Math.max(1,Math.hypot(t,n)),r=1-Math.exp(-i*13);Nr+=((t*Jt(Kt)+n*st(Kt))*s-Nr)*r,Fr+=((n*Jt(Kt)-t*st(Kt))*s-Fr)*r;let o=Bt,a=o.x,l=o.z;Rm(o,Nr*i,Fr*i);let c=Math.hypot(a-o.x,l-o.z);c>.001&&(Xo=Math.atan2(a-o.x,l-o.z)),ag+=c*4.9,et=null;let h=4;for(let f of Kc){let d=f.s*2.76-o.x,x=f.z-o.z,g=Math.hypot(d,x),m=(-d*st(Kt)-x*Jt(Kt))/g;g<3.6&&Math.abs(x)<2.67&&m>-.16&&g-m<h&&(et=f,h=g-m)}o.z<-23&&(et={id:o.x>4?9:o.x<-4?10:8}),o.z>50.3&&o.z<56&&(et={id:8}),o.z>=56&&o.z<59.9&&Jt(Kt)>0&&(et={id:19}),o.z>72.1&&(et={id:18}),o.z>34&&o.z<38&&(et={id:17}),o.x<-19.5&&(et={id:11}),o.x>18.5&&(et={id:2});let u=o.z>72.1?"\u86CD\u306E\u6C60":o.z>59.9?"\u98A8\u9234\u306E\u5C0F\u5F84":o.z>50?"\u6708\u898B\u53F0":o.x<-19?"\u706F\u7C60\u6CB3\u5CB8":o.x>19?"\u6AD3\u5E83\u5834":o.z>33.94&&o.z<38.06?"\u6731\u306E\u6A4B":o.z>21?"\u6708\u898B\u5742":o.z<-21?"\u5883\u5185":o.z<-9?"\u9CE5\u5C45\u524D":o.z<7?"\u591C\u5E97\u901A\u308A":"\u8868\u53C2\u9053";if(Wa!==u&&(Wa=u,u==="\u98A8\u9234\u306E\u5C0F\u5F84"&&bs("\u98A8\u9234\u306E\u97F3\u3092\u305F\u3069\u3063\u3066\u3001\u5965\u306E\u6C60\u3078\u3002"),u==="\u86CD\u306E\u6C60"&&bs("\u8DB3\u3092\u6B62\u3081\u3066\u3001\u86CD\u3092\u547C\u3093\u3067\u307F\u3088\u3046\u3002"),u==="\u6731\u306E\u6A4B"&&bs("\u2190 \u706F\u7C60\u6D41\u3057\u3000\u3000\u2191 \u591C\u5E97\u901A\u308A\u3000\u3000\u592A\u9F13\u6AD3 \u2192",5100),u==="\u8868\u53C2\u9053"&&bs("\u884C\u304D\u305F\u3044\u5C4B\u53F0\u306E\u65B9\u3092\u5411\u304F\u3068\u3001\u5E97\u306B\u5165\u308C\u307E\u3059\u3002")),le("where").textContent=u,le("count").textContent="\u796D\u308A\u5E33\u3000"+Dn.size+" / 9",le("action").hidden=!et,et){let f=et.id===17?"\u795E\u8F3F\u3092\u8FFD\u3046":et.id===18?"\u86CD\u3092\u547C\u3076":et.id===19?"\u7AF9\u6797\u3092\u5411\u304F":et.id===11?"\u706F\u7C60\u3092\u6D41\u3059":et.id===9?"\u7D75\u99AC\u3092\u5949\u7D0D":et.id===10?"\u624B\u3092\u6E05\u3081\u308B":et.id===8?Dn.size>=8?"\u82B1\u706B\u5927\u4F1A\u3092\u59CB\u3081\u308B":Dn.size>=4?"\u5927\u82B1\u706B\u3092\u4E0A\u3052\u308B":"\u82B1\u706B\u3092\u773A\u3081\u308B":jc[et.id]+"\u3000\u3009",d=ug[et.id]||"";le("action").dataset.call!==d&&(le("action").dataset.call=d),le("action").textContent!==f&&(le("action").textContent=f)}return c/Math.max(.001,i)}function Z2(i,e,t){let n=Bt,s=ls(n.z,n.x);if(!Xn){let u=Po(n.z,n.x),f=wi?Fi?u?-.29:0:u?-.375:n.z>50?-.25:-.135:-.207;jt+=(f-jt)*(1-Math.exp(-i*4))}let r=jt>.31,a=Fi||r?0:n.z>=59?2.05:n.z>21?4.56:3.61,l=Jt(Kt),c=st(Kt);for(let u=.18;u<a;u+=.16)if(!mc(n.x+c*u,n.z+l*u)){a=u-.13;break}a<1.56&&(a=0);let h=s+(Fn.active?1.47:1.17)-(a?a*Math.tan(jt):-.51);ze.position.set(n.x+a*c,Math.max(h,ls(n.z+a*l,n.x+a*c)+1.01)+(a?0:.018*st(ag)),n.z+a*l),ze.rotation.set(jt,Kt,0,"YXZ"),Ms.root.visible=a>1,Ms.update(e,i,t,Xo,Po(n.z,n.x))&&wi&&!qn&&s0(n),B2(i),Oi&&(Ms.root.visible=!1),qn&&(Ga.tick(ze,i),Ms.root.visible=!1,Si=rr=Ga.night),or.tick(i,qn?ze.position:n,Si),n.z>72.1&&(t>.14||Yn.has("ArrowLeft")||Yn.has("ArrowRight"))&&or.stop(),!Oi&&!qn&&or.follow(ze,n)&&(Ms.root.visible=!1),X2(i),Lr.tick(e,ze,i,Si),ar&&Lr.river.finished&&le("bank").click(),ar&&(Ms.root.visible=!1,Lr.river.watch(ze),Lr.sky.position.copy(ze.position))}var K2=d0(Nn),K0=performance.now(),Ba=0;function dg(i){let e=Math.min(qn?.5:.1,Math.max(0,(i-K0)/1e3));if(K0=i,qn&&Ga.done&&le("exitFilm").click(),!Ui&&e>.045?Ba++:Ba=Math.max(0,Ba-1),Ba>25&&Nn.getPixelRatio()>.83&&(Nn.setPixelRatio(Math.max(.82,Nn.getPixelRatio()*.79)),Ba=0),!Ui&&!Ss.open&&!le("compose").open&&!le("print").open){let t=Fn.done,n=Fn.active?Fn.update(Bt,e):wi&&!ar&&!Oi?Y2(e):0;Fn.active&&(Fn.done?t||(Tf(),Ur=12,bi=18,jt=.71,Xn=!0):(jt+=(-.28-(Po(Bt.z)?.23:0)-jt)*Math.min(1,5*e),Xn=!0)),Z2(e,i/1e3,n||0),ze.updateMatrixWorld(),i0(ze,Fn.done),F2(i/1e3,e),Oi?Va.position.set(Ni.position.x+1,8.4,36.38):qn?Va.position.set(ze.position.x,ze.position.y+1.1,ze.position.z-.8):Va.position.set(Bt.x,Bt.y+2.39,Bt.z-.9),O2(ze);let s=ze.position.x<0?-1:1,r=s<0&&ze.position.z>14.7?17.38:Math.round(ze.position.z/6)*6;wd.position.set(s*3.34,2.25,r),wd.intensity=r>=-18&&r<=17.38?3.8*(1-vt.smoothstep(Math.abs(r-ze.position.z),1.54,2.67))*vt.smoothstep(Math.abs(ze.position.x),.26,1.6):0,z2(),k2(e),b2(Nn,ze,i/1e3),Lr.river.reflect(Nn,ze),or.reflect(Nn,ze),K2(xt,ze),Dr.afterRender(Oi?"\u795E\u8F3F\u6E21\u5FA1":ar?"\u706F\u7C60\u6D41\u3057":Wa)}requestAnimationFrame(dg)}var bd=an(256,256,i=>{i.fillStyle="#eacdb2",i.fillRect(0,0,256,256);for(let e=0;e<3400;e++)i.fillStyle=Ot()<.52?"#47221c36":"#ffdfb82b",i.fillRect(Ot()*256,Ot()*256,Ot()*72,1+Ot()*2)});bd.wrapS=bd.wrapT=sn;var Sd=an(512,256,i=>{let e=103,t=()=>(e=e*16807%2147483647)/2147483647;i.fillStyle="#6f625e",i.fillRect(0,0,512,256);for(let n=0;n<6e4;n++){let s=1+Math.pow(1-n/6e4,11)*22;i.fillStyle=t()<.5?"#b8b3a525":"#161e282c",i.fillRect(512*t(),256*t(),s*1.5,s)}});Sd.wrapS=Sd.wrapT=sn;function j2(i,e,t,n){if(n.startsWith("Kawadoko")&&["Andesite","Granite"].includes(e.name)){let s=i.getAttribute("position"),r=[],o=[];for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=vt.smoothstep(c,.48,.85);r.push(l*.48,c),o.push(.24+.43*h,.38+.32*h,.44+.28*h)}i.setAttribute("uv",new Ie(r,2)),i.setAttribute("color",new Ie(o,3)),t.color.set(16777215),t.map=Sd,t.vertexColors=!0;return}if(e.name==="Andesite"||e.name==="Deck"){let s=i.getAttribute("position"),r=[];for(let a=0;a<s.count;a++)r.push(s.getX(a)/5,s.getZ(a)/5+s.getY(a)*.1);let o=Ha.clone();o.repeat.set(1,1),o.needsUpdate=!0,i.setAttribute("uv",new Ie(r,2)),t.map=o,t.color.set(16772590)}if(["Cedar","Cypress","Hinoki","Shimenawa"].includes(e.name)){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o);r.push(l*.26+c*.43,a*2+l*.15+.04*st(c*10+l*4))}i.setAttribute("uv",new Ie(r,2)),t.map=bd}if(e.name==="Washi"||e.name==="Beni"){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),l=Math.max(0,1-19*a*a);r.push(.38+.62*l,.24+.76*l,.19+.81*l)}i.setAttribute("color",new Ie(r,3)),t.vertexColors=!0}}var wd=new as(16768689,0,4,1.8);xt.add(wd);var Va=new as(16749128,3.85,5.9,1.6);xt.add(Va);var Td=an(512,300,()=>{});function pg(i){let e=Td.image.getContext("2d");e.fillStyle="#eab06a",e.fillRect(0,0,512,300),e.strokeStyle="#813722",e.lineWidth=6,e.strokeRect(12,12,488,276),e.font="bold 54px serif",e.fillStyle="#361d15",e.textAlign="center";let t=Array.from(i);e.fillText(t.slice(0,6).join(""),256,t.length>6?132:170,458),t.length>6&&e.fillText(t.slice(6).join(""),256,209,458),Td.needsUpdate=!0}pg("\u5949 \u7D0D");var cr=new Ke(Wo,new ut({map:Td}));cr.position.set(6.25,1.38,-24.688);cr.rotation.y=-kt/2;cr.scale.set(.402,.236,1);cr.visible=!1;try{cr.visible=!!localStorage.yoiWish}catch{}xt.add(cr);async function J2(){le("progress").value=18;let{scene:i}=await new Dc().loadAsync("sando.glb?v=9",t=>{le("progress").value=18+Math.min(70,t.loaded/(t.total||2560376)*70)});Ni=i.getObjectByName("Mikoshi"),xt.add(Ni);for(let t of[Ad,oi,Lr.sky])t.layers.enable(1),t.layers.enable(2),t.layers.enable(3);Ni.traverse(t=>t.layers.enable(1));let e=new Map;i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,s=t.material;if(!(Om(t.name)||t.name.startsWith("Kingyo_Minamo"))){if(!e.has(n)){let r=s.emissiveIntensity,o=new zt({color:s.color,map:s.map,side:s.side,emissive:s.emissive,emissiveMap:s.emissiveMap,emissiveIntensity:r});j2(n,s,o,t.name),Jm(o,s.name,t.name),o.map&&(o.map.anisotropy=4),e.set(n,{m:o,matrices:[],street:Math.abs(t.matrixWorld.elements[14])<32||t.name.startsWith("Chochin"),pond:/^(Bamboo|HotaruIke|Andon)/.test(t.name),reflective:/^(Kawadoko|Machiya|Chochin|Taikobashi|Hashi|Crossing|Tsukimi|Yagura|Andon)/.test(t.name)})}e.get(n).matrices.push(t.matrixWorld)}});for(let[t,{m:n,matrices:s,reflective:r,pond:o,street:a}]of e){let l=new wn(t,n,s.length);l.castShadow=!n.emissive.getHex(),l.receiveShadow=!0,a&&l.layers.enable(3),r&&l.layers.enable(1),o&&l.layers.enable(2),s.forEach((c,h)=>l.setMatrixAt(h,c)),xt.add(l)}le("progress").value=95,dg(performance.now()),le("progress").value=100,le("start").textContent="\u796D\u308A\u3078\u884C\u304F\u3000\u2192",le("start").disabled=le("challenge").disabled=le("arcades").disabled=le("tour").disabled=!1,document.body.classList.add("ready")}wf();J2().catch(i=>{console.error(i),le("loading").hidden=!0,le("start").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u518D\u8A66\u884C",le("start").onclick=()=>location.reload(),le("start").disabled=!1})});$2();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
