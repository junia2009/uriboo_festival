(()=>{var Ft=(i,e)=>()=>(i&&(e=i(i=0)),e);var og=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function Kg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jg(i,e,t){return i!==e?(t-i)/(e-i):0}function oa(i,e,t){return(1-t)*i+t*e}function Jg(i,e,t,n){return oa(i,e,1-Math.exp(-t*n))}function $g(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function Qg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ex(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function tx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function nx(i,e){return i+Math.random()*(e-i)}function ix(i){return i*(.5-Math.random())}function sx(i){i!==void 0&&(Od=i);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rx(i){return i*ra}function ox(i){return i*po}function ax(i){return(i&i-1)===0&&i!==0}function lx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ux(){let i=fa("canvas");return i.style.display="block",i}function na(i){i in Bd||(Bd[i]=!0,console.warn(i))}function fx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function dx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function px(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Kc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let a=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),l=e.dot(ar),c=t.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ax(i,e,t,n,s,r,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Si,a),l===null)return null;il.copy(a),il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(il);return c<t.near||c>t.far?null:{distance:c,point:il.clone(),object:i}}function sl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Qa),i.getVertexPosition(l,el),i.getVertexPosition(c,tl);let h=Ax(i,e,t,n,Qa,el,tl,tp);if(h){let u=new L;Cs.getBarycoord(tp,Qa,el,tl,u),s&&(h.uv=Cs.getInterpolatedAttribute(s,a,l,c,u,new pe)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,a,l,c,u,new pe)),o&&(h.normal=Cs.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Cs.getNormal(Qa,el,tl,f.normal),h.face=f,h.barycoord=u}return h}function go(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=go(i[t]);for(let s in n)e[s]=n[s]}return e}function Ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}function hm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function pv(i,e,t,n,s,r,o){let a=new be(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function x(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?t:e).get(b)),b}function g(M){let b=!1,_=x(M);_===null?d(a,l):_&&_.isColor&&(d(_,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let _=x(b);_&&(_.isCubeTexture||_.mapping===ic)?(h===void 0&&(h=new Ze(new an(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:go(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hr.copy(b.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dv.makeRotationFromEuler(hr)),h.material.toneMapped=$e.getTransfer(_.colorSpace)!==gt,(u!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ze(new Wt(2,2),new _t({name:"BackgroundMaterial",uniforms:go(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=$e.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,b){M.getRGB(ol,cm(i)),n.buffers.color.setClear(ol.r,ol.g,ol.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:g,addToRenderList:m}}function mv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,E,I,U,H){let $=!1,j=u(U,I,E);r!==j&&(r=j,c(r.object)),$=p(v,U,I,H),$&&x(v,U,I,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(v,E,I,U),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,E,I){let U=I.wireframe===!0,H=n[v.id];H===void 0&&(H={},n[v.id]=H);let $=H[E.id];$===void 0&&($={},H[E.id]=$);let j=$[U];return j===void 0&&(j=f(l()),$[U]=j),j}function f(v){let E=[],I=[],U=[];for(let H=0;H<t;H++)E[H]=0,I[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function p(v,E,I,U){let H=r.attributes,$=E.attributes,j=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let se=H[G],ie=$[G];if(ie===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),se===void 0||se.attribute!==ie||ie&&se.data!==ie.data)return!0;j++}return r.attributesNum!==j||r.index!==U}function x(v,E,I,U){let H={},$=E.attributes,j=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let se=$[G];se===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(se=v.instanceColor));let ie={};ie.attribute=se,se&&se.data&&(ie.data=se.data),H[G]=ie,j++}r.attributes=H,r.attributesNum=j,r.index=U}function g(){let v=r.newAttributes;for(let E=0,I=v.length;E<I;E++)v[E]=0}function m(v){d(v,0)}function d(v,E){let I=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;I[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),H[v]!==E&&(i.vertexAttribDivisor(v,E),H[v]=E)}function M(){let v=r.newAttributes,E=r.enabledAttributes;for(let I=0,U=E.length;I<U;I++)E[I]!==v[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function b(v,E,I,U,H,$,j){j===!0?i.vertexAttribIPointer(v,E,I,H,$):i.vertexAttribPointer(v,E,I,U,H,$)}function _(v,E,I,U){g();let H=U.attributes,$=I.getAttributes(),j=E.defaultAttributeValues;for(let q in $){let G=$[q];if(G.location>=0){let O=H[q];if(O===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(O=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(O=v.instanceColor)),O!==void 0){let se=O.normalized,ie=O.itemSize,N=e.get(O);if(N===void 0)continue;let K=N.buffer,F=N.type,W=N.bytesPerElement,J=F===i.INT||F===i.UNSIGNED_INT||O.gpuType===Yu;if(O.isInterleavedBufferAttribute){let P=O.data,z=P.stride,V=O.offset;if(P.isInstancedInterleavedBuffer){for(let k=0;k<G.locationSize;k++)d(G.location+k,P.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let k=0;k<G.locationSize;k++)m(G.location+k);i.bindBuffer(i.ARRAY_BUFFER,K);for(let k=0;k<G.locationSize;k++)b(G.location+k,ie/G.locationSize,F,se,z*W,(V+ie/G.locationSize*k)*W,J)}else{if(O.isInstancedBufferAttribute){for(let P=0;P<G.locationSize;P++)d(G.location+P,O.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let P=0;P<G.locationSize;P++)m(G.location+P);i.bindBuffer(i.ARRAY_BUFFER,K);for(let P=0;P<G.locationSize;P++)b(G.location+P,ie/G.locationSize,F,se,ie*W,ie/G.locationSize*P*W,J)}}else if(j!==void 0){let se=j[q];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(G.location,se);break;case 3:i.vertexAttrib3fv(G.location,se);break;case 4:i.vertexAttrib4fv(G.location,se);break;default:i.vertexAttrib1fv(G.location,se)}}}}M()}function A(){R();for(let v in n){let E=n[v];for(let I in E){let U=E[I];for(let H in U)h(U[H].object),delete U[H];delete E[I]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let I in E){let U=E[I];for(let H in U)h(U[H].object),delete U[H];delete E[I]}delete n[v.id]}function w(v){for(let E in n){let I=n[E];if(I[v.id]===void 0)continue;let U=I[v.id];for(let H in U)h(U[H].object),delete U[H];delete I[v.id]}}function R(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function gv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*f[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Kn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===_a&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Yi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==hi&&!R)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=x>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:A,maxSamples:S}}function _v(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,_=d.clippingState||null;l.value=_,_=h(x,f,b,p);for(let A=0;A!==b;++A)_[A]=t[A];d.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let d=p+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,_=p;b!==g;++b,_+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function vv(i){let e=new WeakMap;function t(o,a){return a===Fh?o.mapping=ao:a===Oh&&(o.mapping=lo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fh||a===Oh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function yv(i){let e=[],t=[],n=[],s=i,r=i-no+1+sp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-no?l=sp[o-i+no-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,d=1,M=new Float32Array(g*x*p),b=new Float32Array(m*x*p),_=new Float32Array(d*x*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,R=S>2?0:-1,y=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];M.set(y,g*x*S),b.set(f,m*x*S);let v=[S,S,S,S,S,S];_.set(v,d*x*S)}let A=new ot;A.setAttribute("position",new Lt(M,g)),A.setAttribute("uv",new Lt(b,m)),A.setAttribute("faceIndex",new Lt(_,d)),e.push(A),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ap(i,e,t){let n=new Rn(i,e,t);return n.texture.mapping=ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function al(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Mv(i,e,t){let n=new Float32Array(pr),s=new L(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function lp(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function cp(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function tf(){return`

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
	`}function bv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fh||l===Oh,h=l===ao||l===lo;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Dl(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Dl(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&na("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let g=f.morphAttributes[x];for(let m=0,d=g.length;m<d;m++)e.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let x in f)e.update(f[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let g=p[x];for(let m=0,d=g.length;m<d;m++)e.update(g[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let b=0,_=M.length;b<_;b+=3){let A=M[b+0],S=M[b+1],w=M[b+2];f.push(A,S,S,w,w,A)}}else if(x!==void 0){let M=x.array;g=x.version;for(let b=0,_=M.length/3-1;b<_;b+=3){let A=b+0,S=b+1,w=b+2;f.push(A,S,S,w,w,A)}}else return;let m=new(am(f)?Il:Cl)(f,1);m.version=g;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Tv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*o,x),t.update(p,n,x))}function h(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];t.update(m,n,1)}function u(f,p,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],g[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,g,0,x);let d=0;for(let M=0;M<x;M++)d+=p[M]*g[M];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Av(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ev(i,e,t){let n=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*A*4*u),w=new El(S,_,A,u);w.type=hi,w.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let E=m[v],I=d[v],U=M[v],H=_*A*4*v;for(let $=0;$<E.count;$++){let j=$*R;p===!0&&(s.fromBufferAttribute(E,$),S[H+j+0]=s.x,S[H+j+1]=s.y,S[H+j+2]=s.z,S[H+j+3]=0),x===!0&&(s.fromBufferAttribute(I,$),S[H+j+4]=s.x,S[H+j+5]=s.y,S[H+j+6]=s.z,S[H+j+7]=0),g===!0&&(s.fromBufferAttribute(U,$),S[H+j+8]=s.x,S[H+j+9]=s.y,S[H+j+10]=s.z,S[H+j+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new pe(_,A)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function To(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;mp.set(n),i.uniformMatrix2fv(this.addr,!1,mp),Jt(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;pp.set(n),i.uniformMatrix3fv(this.addr,!1,pp),Jt(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,n))return;dp.set(n),i.uniformMatrix4fv(this.addr,!1,dp),Jt(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hp.compareFunction=om,r=hp):r=um,t.setTexture2D(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dm,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pm,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fm,s)}function Zv(i){switch(i){case 5126:return Cv;case 35664:return Iv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return kv;case 36294:return Vv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Kv(i,e){i.uniform1fv(this.addr,e)}function jv(i,e){let t=To(e,this.size,2);i.uniform2fv(this.addr,t)}function Jv(i,e){let t=To(e,this.size,3);i.uniform3fv(this.addr,t)}function $v(i,e){let t=To(e,this.size,4);i.uniform4fv(this.addr,t)}function Qv(i,e){let t=To(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ey(i,e){let t=To(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ty(i,e){let t=To(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ny(i,e){i.uniform1iv(this.addr,e)}function iy(i,e){i.uniform2iv(this.addr,e)}function sy(i,e){i.uniform3iv(this.addr,e)}function ry(i,e){i.uniform4iv(this.addr,e)}function oy(i,e){i.uniform1uiv(this.addr,e)}function ay(i,e){i.uniform2uiv(this.addr,e)}function ly(i,e){i.uniform3uiv(this.addr,e)}function cy(i,e){i.uniform4uiv(this.addr,e)}function hy(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||um,r[o])}function uy(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dm,r[o])}function fy(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pm,r[o])}function dy(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fm,r[o])}function py(i){switch(i){case 5126:return Kv;case 35664:return jv;case 35665:return Jv;case 35666:return $v;case 35674:return Qv;case 35675:return ey;case 35676:return ty;case 5124:case 35670:return ny;case 35667:case 35671:return iy;case 35668:case 35672:return sy;case 35669:case 35673:return ry;case 5125:return oy;case 36294:return ay;case 36295:return ly;case 36296:return cy;case 35678:case 36198:case 36298:case 36306:case 35682:return hy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return fy;case 36289:case 36303:case 36311:case 36292:return dy}}function gp(i,e){i.seq.push(e),i.map[e.id]=e}function my(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gp(t,c===void 0?new gu(a,i,e):new xu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new _u(a),gp(t,u)),t=u}}}function xp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function vy(i){$e._getMatrix(_p,$e.workingColorSpace,i);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case oc:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_y(i.getShaderSource(e),o)}else return s}function yy(i,e){let t=vy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function My(i,e){let t;switch(e){case Ig:t="Linear";break;case Pg:t="Reinhard";break;case Lg:t="Cineon";break;case Dg:t="ACESFilmic";break;case Ng:t="AgX";break;case Fg:t="Neutral";break;case Ug:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function by(){$e.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function wy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ty(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ia(i){return i!==""}function yp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function vu(i){return i.replace(Ay,Ry)}function Ry(i,e){let t=Ye[e];if(t===void 0){let n=Ey.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}function bp(i){return i.replace(Cy,Iy)}function Iy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Py(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===cg?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ly(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ao:case lo:e="ENVMAP_TYPE_CUBE";break;case ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function Uy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case Rg:e="ENVMAP_BLENDING_MIX";break;case Cg:e="ENVMAP_BLENDING_ADD";break}return e}function Ny(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Py(t),c=Ly(t),h=Dy(t),u=Uy(t),f=Ny(t),p=Sy(t),x=wy(r),g=s.createProgram(),m,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ia).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ia).join(`
`),d.length>0&&(d+=`
`)):(m=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),d=[Sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ds?"#define TONE_MAPPING":"",t.toneMapping!==Ds?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ds?My("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),by(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),o=vu(o),o=yp(o,t),o=Mp(o,t),a=vu(a),a=yp(a,t),a=Mp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=M+m+o,_=M+d+a,A=xp(s,s.VERTEX_SHADER,b),S=xp(s,s.FRAGMENT_SHADER,_);s.attachShader(g,A),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(S).trim(),$=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,A,S);else{let q=vp(s,A,"vertex"),G=vp(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+q+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||H==="")&&(j=!1);j&&(E.diagnostics={runnable:$,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:d}})}s.deleteShader(A),s.deleteShader(S),R=new ro(s,g),y=Ty(s,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,gy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=S,this}function By(i,e,t,n,s,r,o){let a=new Rl,l=new yu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,E,I,U){let H=I.fog,$=U.geometry,j=y.isMeshStandardMaterial?I.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||j),G=q&&q.mapping===ic?q.image.height:null,O=x[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let se=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ie=se!==void 0?se.length:0,N=0;$.morphAttributes.position!==void 0&&(N=1),$.morphAttributes.normal!==void 0&&(N=2),$.morphAttributes.color!==void 0&&(N=3);let K,F,W,J;if(O){let ut=bi[O];K=ut.vertexShader,F=ut.fragmentShader}else K=y.vertexShader,F=y.fragmentShader,l.update(y),W=l.getVertexShaderID(y),J=l.getFragmentShaderID(y);let P=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),V=U.isInstancedMesh===!0,k=U.isBatchedMesh===!0,ee=!!y.map,oe=!!y.matcap,ge=!!q,B=!!y.aoMap,je=!!y.lightMap,Ee=!!y.bumpMap,Ue=!!y.normalMap,Se=!!y.displacementMap,Je=!!y.emissiveMap,Ne=!!y.metalnessMap,D=!!y.roughnessMap,T=y.anisotropy>0,Q=y.clearcoat>0,ce=y.dispersion>0,ue=y.iridescence>0,ae=y.sheen>0,Pe=y.transmission>0,_e=T&&!!y.anisotropyMap,we=Q&&!!y.clearcoatMap,it=Q&&!!y.clearcoatNormalMap,fe=Q&&!!y.clearcoatRoughnessMap,Te=ue&&!!y.iridescenceMap,Be=ue&&!!y.iridescenceThicknessMap,ke=ae&&!!y.sheenColorMap,Ae=ae&&!!y.sheenRoughnessMap,tt=!!y.specularMap,qe=!!y.specularColorMap,St=!!y.specularIntensityMap,X=Pe&&!!y.transmissionMap,xe=Pe&&!!y.thicknessMap,re=!!y.gradientMap,he=!!y.alphaMap,Me=y.alphaTest>0,ve=!!y.alphaHash,He=!!y.extensions,Bt=Ds;y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let hn={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:F,defines:y.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:k,batchingColor:k&&U._colorsTexture!==null,instancing:V,instancingColor:V&&U.instanceColor!==null,instancingMorph:V&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:gn,alphaToCoverage:!!y.alphaToCoverage,map:ee,matcap:oe,envMap:ge,envMapMode:ge&&q.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:je,bumpMap:Ee,normalMap:Ue,displacementMap:f&&Se,emissiveMap:Je,normalMapObjectSpace:Ue&&y.normalMapType===Vg,normalMapTangentSpace:Ue&&y.normalMapType===rc,metalnessMap:Ne,roughnessMap:D,anisotropy:T,anisotropyMap:_e,clearcoat:Q,clearcoatMap:we,clearcoatNormalMap:it,clearcoatRoughnessMap:fe,dispersion:ce,iridescence:ue,iridescenceMap:Te,iridescenceThicknessMap:Be,sheen:ae,sheenColorMap:ke,sheenRoughnessMap:Ae,specularMap:tt,specularColorMap:qe,specularIntensityMap:St,transmission:Pe,transmissionMap:X,thicknessMap:xe,gradientMap:re,opaque:y.transparent===!1&&y.blending===Ls&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:ve,combine:y.combine,mapUv:ee&&g(y.map.channel),aoMapUv:B&&g(y.aoMap.channel),lightMapUv:je&&g(y.lightMap.channel),bumpMapUv:Ee&&g(y.bumpMap.channel),normalMapUv:Ue&&g(y.normalMap.channel),displacementMapUv:Se&&g(y.displacementMap.channel),emissiveMapUv:Je&&g(y.emissiveMap.channel),metalnessMapUv:Ne&&g(y.metalnessMap.channel),roughnessMapUv:D&&g(y.roughnessMap.channel),anisotropyMapUv:_e&&g(y.anisotropyMap.channel),clearcoatMapUv:we&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&g(y.sheenRoughnessMap.channel),specularMapUv:tt&&g(y.specularMap.channel),specularColorMapUv:qe&&g(y.specularColorMap.channel),specularIntensityMapUv:St&&g(y.specularIntensityMap.channel),transmissionMapUv:X&&g(y.transmissionMap.channel),thicknessMapUv:xe&&g(y.thicknessMap.channel),alphaMapUv:he&&g(y.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ue||T),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&(ee||he),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:z,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:N,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:ee&&y.map.isVideoTexture===!0&&$e.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:Je&&y.emissiveMap.isVideoTexture===!0&&$e.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xt,flipSided:y.side===dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||k)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function d(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)v.push(E),v.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(M(v,y),b(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function b(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let v=x[y.type],E;if(v){let I=bi[v];E=Rx.clone(I.uniforms)}else E=y.uniforms;return E}function A(y,v){let E;for(let I=0,U=h.length;I<U;I++){let H=h[I];if(H.cacheKey===v){E=H,++E.usedTimes;break}}return E===void 0&&(E=new Fy(i,v,y,r),h.push(E)),E}function S(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:R}}function zy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ky(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,p,x,g,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=g,d.group=m),e++,d}function a(u,f,p,x,g,m){let d=o(u,f,p,x,g,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,x,g,m){let d=o(u,f,p,x,g,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||ky),n.length>1&&n.sort(f||wp),s.length>1&&s.sort(f||wp)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Tp,i.set(n,[o])):s>=r.length?(o=new Tp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new be};break;case"SpotLight":t={position:new L,direction:new L,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Xy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qy(i){let e=new Hy,t=Gy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Fe,o=new Fe;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,x=0,g=0,m=0,d=0,M=0,b=0,_=0,A=0,S=0,w=0;c.sort(Xy);for(let y=0,v=c.length;y<v;y++){let E=c[y],I=E.color,U=E.intensity,H=E.distance,$=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(E.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(E.sh.coefficients[j],U);w++}else if(E.isDirectionalLight){let j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,G=t.get(E);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=E.shadow.matrix,M++}n.directional[p]=j,p++}else if(E.isSpotLight){let j=e.get(E);j.position.setFromMatrixPosition(E.matrixWorld),j.color.copy(I).multiplyScalar(U),j.distance=H,j.coneCos=Math.cos(E.angle),j.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),j.decay=E.decay,n.spot[g]=j;let q=E.shadow;if(E.map&&(n.spotLightMap[A]=E.map,A++,q.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[g]=q.matrix,E.castShadow){let G=t.get(E);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=$,_++}g++}else if(E.isRectAreaLight){let j=e.get(E);j.color.copy(I).multiplyScalar(U),j.halfWidth.set(E.width*.5,0,0),j.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=j,m++}else if(E.isPointLight){let j=e.get(E);if(j.color.copy(E.color).multiplyScalar(E.intensity),j.distance=E.distance,j.decay=E.decay,E.castShadow){let q=E.shadow,G=t.get(E);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=$,n.pointShadowMatrix[x]=E.shadow.matrix,b++}n.point[x]=j,x++}else if(E.isHemisphereLight){let j=e.get(E);j.skyColor.copy(E.color).multiplyScalar(U),j.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[d]=j,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==M||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==A||R.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=w,R.directionalLength=p,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=M,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=A,R.numLightProbes=w,n.version=Wy++)}function l(c,h){let u=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let b=c[d];if(b.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(b.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Ap(i){let e=new qy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Yy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ap(i),e.set(s,[a])):r>=o.length?(a=new Ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function jy(i,e,t){let n=new Ki,s=new pe,r=new pe,o=new Qe,a=new bu({depthPacking:kg}),l=new Su,c={},h=t.maxTextureSize,u={[Si]:dn,[dn]:Si,[xt]:xt},f=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Zy,fragmentShader:Ky}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new ot;x.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ze(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let d=this.type;this.render=function(S,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ps),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=d!==Gi&&this.type===Gi,H=d===Gi&&this.type!==Gi;for(let $=0,j=S.length;$<j;$++){let q=S[$],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let O=G.getFrameExtents();if(s.multiply(O),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,G.mapSize.y=r.y)),G.map===null||U===!0||H===!0){let ie=this.type!==Gi?{minFilter:pn,magFilter:pn}:{};G.map!==null&&G.map.dispose(),G.map=new Rn(s.x,s.y,ie),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let se=G.getViewportCount();for(let ie=0;ie<se;ie++){let N=G.getViewport(ie);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),I.viewport(o),G.updateMatrices(q,ie),n=G.getFrustum(),_(w,R,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Gi&&M(G,R),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,E)};function M(S,w){let R=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,R,p,g,null)}function b(S,w,R,y){let v=null,E=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)v=E;else if(v=R.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=v.uuid,U=w.uuid,H=c[I];H===void 0&&(H={},c[I]=H);let $=H[U];$===void 0&&($=v.clone(),H[U]=$,w.addEventListener("dispose",A)),v=$}if(v.visible=w.visible,v.wireframe=w.wireframe,y===Gi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=R}return v}function _(S,w,R,y,v){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Gi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let U=e.update(S),H=S.material;if(Array.isArray(H)){let $=U.groups;for(let j=0,q=$.length;j<q;j++){let G=$[j],O=H[G.materialIndex];if(O&&O.visible){let se=b(S,O,y,v);S.onBeforeShadow(i,S,w,R,U,se,G),i.renderBufferDirect(R,null,U,se,S,G),S.onAfterShadow(i,S,w,R,U,se,G)}}}else if(H.visible){let $=b(S,H,y,v);S.onBeforeShadow(i,S,w,R,U,$,null),i.renderBufferDirect(R,null,U,$,S,null),S.onAfterShadow(i,S,w,R,U,$,null)}}let I=S.children;for(let U=0,H=I.length;U<H;U++)_(I[U],w,R,y,v)}function A(S){S.target.removeEventListener("dispose",A);for(let R in c){let y=c[R],v=S.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}function $y(i,e){function t(){let X=!1,xe=new Qe,re=null,he=new Qe(0,0,0,0);return{setMask:function(Me){re!==Me&&!X&&(i.colorMask(Me,Me,Me,Me),re=Me)},setLocked:function(Me){X=Me},setClear:function(Me,ve,He,Bt,hn){hn===!0&&(Me*=Bt,ve*=Bt,He*=Bt),xe.set(Me,ve,He,Bt),he.equals(xe)===!1&&(i.clearColor(Me,ve,He,Bt),he.copy(xe))},reset:function(){X=!1,re=null,he.set(-1,0,0,0)}}}function n(){let X=!1,xe=!1,re=null,he=null,Me=null;return{setReversed:function(ve){if(xe!==ve){let He=e.get("EXT_clip_control");xe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let Bt=Me;Me=null,this.setClear(Bt)}xe=ve},getReversed:function(){return xe},setTest:function(ve){ve?P(i.DEPTH_TEST):z(i.DEPTH_TEST)},setMask:function(ve){re!==ve&&!X&&(i.depthMask(ve),re=ve)},setFunc:function(ve){if(xe&&(ve=Jy[ve]),he!==ve){switch(ve){case Ch:i.depthFunc(i.NEVER);break;case Ih:i.depthFunc(i.ALWAYS);break;case Ph:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case Lh:i.depthFunc(i.EQUAL);break;case Dh:i.depthFunc(i.GEQUAL);break;case Uh:i.depthFunc(i.GREATER);break;case Nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ve}},setLocked:function(ve){X=ve},setClear:function(ve){Me!==ve&&(xe&&(ve=1-ve),i.clearDepth(ve),Me=ve)},reset:function(){X=!1,re=null,he=null,Me=null,xe=!1}}}function s(){let X=!1,xe=null,re=null,he=null,Me=null,ve=null,He=null,Bt=null,hn=null;return{setTest:function(ut){X||(ut?P(i.STENCIL_TEST):z(i.STENCIL_TEST))},setMask:function(ut){xe!==ut&&!X&&(i.stencilMask(ut),xe=ut)},setFunc:function(ut,ii,Ni){(re!==ut||he!==ii||Me!==Ni)&&(i.stencilFunc(ut,ii,Ni),re=ut,he=ii,Me=Ni)},setOp:function(ut,ii,Ni){(ve!==ut||He!==ii||Bt!==Ni)&&(i.stencilOp(ut,ii,Ni),ve=ut,He=ii,Bt=Ni)},setLocked:function(ut){X=ut},setClear:function(ut){hn!==ut&&(i.clearStencil(ut),hn=ut)},reset:function(){X=!1,xe=null,re=null,he=null,Me=null,ve=null,He=null,Bt=null,hn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,b=null,_=null,A=null,S=null,w=new be(0,0,0),R=0,y=!1,v=null,E=null,I=null,U=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),j=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),j=q>=2);let O=null,se={},ie=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),K=new Qe().fromArray(ie),F=new Qe().fromArray(N);function W(X,xe,re,he){let Me=new Uint8Array(4),ve=i.createTexture();i.bindTexture(X,ve),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<re;He++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(xe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ve}let J={};J[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(oo),Ee(!1),Ue(Rd),P(i.CULL_FACE),B(Ps);function P(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function z(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function V(X,xe){return u[X]!==xe?(i.bindFramebuffer(X,xe),u[X]=xe,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function k(X,xe){let re=p,he=!1;if(X){re=f.get(xe),re===void 0&&(re=[],f.set(xe,re));let Me=X.textures;if(re.length!==Me.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,He=Me.length;ve<He;ve++)re[ve]=i.COLOR_ATTACHMENT0+ve;re.length=Me.length,he=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,he=!0);he&&i.drawBuffers(re)}function ee(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let oe={[dr]:i.FUNC_ADD,[ug]:i.FUNC_SUBTRACT,[fg]:i.FUNC_REVERSE_SUBTRACT};oe[dg]=i.MIN,oe[pg]=i.MAX;let ge={[mg]:i.ZERO,[gg]:i.ONE,[xg]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[Sg]:i.SRC_ALPHA_SATURATE,[Mg]:i.DST_COLOR,[vg]:i.DST_ALPHA,[_g]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[bg]:i.ONE_MINUS_DST_COLOR,[yg]:i.ONE_MINUS_DST_ALPHA,[wg]:i.CONSTANT_COLOR,[Tg]:i.ONE_MINUS_CONSTANT_COLOR,[Ag]:i.CONSTANT_ALPHA,[Eg]:i.ONE_MINUS_CONSTANT_ALPHA};function B(X,xe,re,he,Me,ve,He,Bt,hn,ut){if(X===Ps){g===!0&&(z(i.BLEND),g=!1);return}if(g===!1&&(P(i.BLEND),g=!0),X!==hg){if(X!==m||ut!==y){if((d!==dr||_!==dr)&&(i.blendEquation(i.FUNC_ADD),d=dr,_=dr),ut)switch(X){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,b=null,A=null,S=null,w.set(0,0,0),R=0,m=X,y=ut}return}Me=Me||xe,ve=ve||re,He=He||he,(xe!==d||Me!==_)&&(i.blendEquationSeparate(oe[xe],oe[Me]),d=xe,_=Me),(re!==M||he!==b||ve!==A||He!==S)&&(i.blendFuncSeparate(ge[re],ge[he],ge[ve],ge[He]),M=re,b=he,A=ve,S=He),(Bt.equals(w)===!1||hn!==R)&&(i.blendColor(Bt.r,Bt.g,Bt.b,hn),w.copy(Bt),R=hn),m=X,y=!1}function je(X,xe){X.side===xt?z(i.CULL_FACE):P(i.CULL_FACE);let re=X.side===dn;xe&&(re=!re),Ee(re),X.blending===Ls&&X.transparent===!1?B(Ps):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let he=X.stencilWrite;a.setTest(he),he&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Je(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(X){v!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),v=X)}function Ue(X){X!==ag?(P(i.CULL_FACE),X!==E&&(X===Rd?i.cullFace(i.BACK):X===lg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):z(i.CULL_FACE),E=X}function Se(X){X!==I&&(j&&i.lineWidth(X),I=X)}function Je(X,xe,re){X?(P(i.POLYGON_OFFSET_FILL),(U!==xe||H!==re)&&(i.polygonOffset(xe,re),U=xe,H=re)):z(i.POLYGON_OFFSET_FILL)}function Ne(X){X?P(i.SCISSOR_TEST):z(i.SCISSOR_TEST)}function D(X){X===void 0&&(X=i.TEXTURE0+$-1),O!==X&&(i.activeTexture(X),O=X)}function T(X,xe,re){re===void 0&&(O===null?re=i.TEXTURE0+$-1:re=O);let he=se[re];he===void 0&&(he={type:void 0,texture:void 0},se[re]=he),(he.type!==X||he.texture!==xe)&&(O!==re&&(i.activeTexture(re),O=re),i.bindTexture(X,xe||J[X]),he.type=X,he.texture=xe)}function Q(){let X=se[O];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(X){K.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function Ae(X){F.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),F.copy(X))}function tt(X,xe){let re=c.get(xe);re===void 0&&(re=new WeakMap,c.set(xe,re));let he=re.get(X);he===void 0&&(he=i.getUniformBlockIndex(xe,X.name),re.set(X,he))}function qe(X,xe){let he=c.get(xe).get(X);l.get(xe)!==he&&(i.uniformBlockBinding(xe,he,X.__bindingPointIndex),l.set(xe,he))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,se={},u={},f=new WeakMap,p=[],x=null,g=!1,m=null,d=null,M=null,b=null,_=null,A=null,S=null,w=new be(0,0,0),R=0,y=!1,v=null,E=null,I=null,U=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:z,bindFramebuffer:V,drawBuffers:k,useProgram:ee,setBlending:B,setMaterial:je,setFlipSided:Ee,setCullFace:Ue,setLineWidth:Se,setPolygonOffset:Je,setScissorTest:Ne,activeTexture:D,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:Te,texImage3D:Be,updateUBOMapping:tt,uniformBlockBinding:qe,texStorage2D:it,texStorage3D:fe,texSubImage2D:ae,texSubImage3D:Pe,compressedTexSubImage2D:_e,compressedTexSubImage3D:we,scissor:ke,viewport:Ae,reset:St}}function Ep(i,e,t,n){let s=Qy(n);switch(t){case Qp:return i*e;case tm:return i*e;case nm:return i*e*2;case ju:return i*e/s.components*s.byteLength;case Ju:return i*e/s.components*s.byteLength;case im:return i*e*2/s.components*s.byteLength;case $u:return i*e*2/s.components*s.byteLength;case em:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Qu:return i*e*4/s.components*s.byteLength;case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zh:case Vh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case kh:return Math.max(i,8)*Math.max(e,8)/2;case Hh:case Gh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case ru:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sm:case au:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lu:case cu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qy(i){switch(i){case Yi:case jp:return{byteLength:1,components:1};case ua:case Jp:case _a:return{byteLength:2,components:1};case Zu:case Ku:return{byteLength:2,components:4};case Zi:case Yu:case hi:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function eM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return p?new OffscreenCanvas(D,T):fa("canvas")}function g(D,T,Q){let ce=1,ue=Ne(D);if((ue.width>Q||ue.height>Q)&&(ce=Q/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ae=Math.floor(ce*ue.width),Pe=Math.floor(ce*ue.height);u===void 0&&(u=x(ae,Pe));let _e=T?x(ae,Pe):u;return _e.width=ae,_e.height=Pe,_e.getContext("2d").drawImage(D,0,0,ae,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Pe+")."),_e}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function m(D){return D.generateMipmaps}function d(D){i.generateMipmap(D)}function M(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,T,Q,ce,ue=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae=T;if(T===i.RED&&(Q===i.FLOAT&&(ae=i.R32F),Q===i.HALF_FLOAT&&(ae=i.R16F),Q===i.UNSIGNED_BYTE&&(ae=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ae=i.R8UI),Q===i.UNSIGNED_SHORT&&(ae=i.R16UI),Q===i.UNSIGNED_INT&&(ae=i.R32UI),Q===i.BYTE&&(ae=i.R8I),Q===i.SHORT&&(ae=i.R16I),Q===i.INT&&(ae=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(ae=i.RG32F),Q===i.HALF_FLOAT&&(ae=i.RG16F),Q===i.UNSIGNED_BYTE&&(ae=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ae=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ae=i.RG16UI),Q===i.UNSIGNED_INT&&(ae=i.RG32UI),Q===i.BYTE&&(ae=i.RG8I),Q===i.SHORT&&(ae=i.RG16I),Q===i.INT&&(ae=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),Q===i.UNSIGNED_INT&&(ae=i.RGB32UI),Q===i.BYTE&&(ae=i.RGB8I),Q===i.SHORT&&(ae=i.RGB16I),Q===i.INT&&(ae=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ae=i.RGBA32UI),Q===i.BYTE&&(ae=i.RGBA8I),Q===i.SHORT&&(ae=i.RGBA16I),Q===i.INT&&(ae=i.RGBA32I)),T===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),T===i.RGBA){let Pe=ue?oc:$e.getTransfer(ce);Q===i.FLOAT&&(ae=i.RGBA32F),Q===i.HALF_FLOAT&&(ae=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ae=Pe===gt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(D,T){let Q;return D?T===null||T===Zi||T===co?Q=i.DEPTH24_STENCIL8:T===hi?Q=i.DEPTH32F_STENCIL8:T===ua&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===co?Q=i.DEPTH_COMPONENT24:T===hi?Q=i.DEPTH_COMPONENT32F:T===ua&&(Q=i.DEPTH_COMPONENT16),Q}function A(D,T){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==pn&&D.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function S(D){let T=D.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&h.delete(T)}function w(D){let T=D.target;T.removeEventListener("dispose",w),v(T)}function R(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Q=D.source,ce=f.get(Q);if(ce){let ue=ce[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&y(D),Object.keys(ce).length===0&&f.delete(Q)}n.remove(D)}function y(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Q=D.source,ce=f.get(Q);delete ce[T.__cacheKey],o.memory.textures--}function v(D){let T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let ue=0;ue<T.__webglFramebuffer[ce].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[ce][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=D.textures;for(let ce=0,ue=Q.length;ce<ue;ce++){let ae=n.get(Q[ce]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Q[ce])}n.remove(D)}let E=0;function I(){E=0}function U(){let D=E;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),E+=1,D}function H(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function $(D,T){let Q=n.get(D);if(D.isVideoTexture&&Se(D),D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){let ce=D.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(Q,D,T);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function j(D,T){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){F(Q,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function q(D,T){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){F(Q,D,T);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function G(D,T){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){W(Q,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let O={[tn]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},se={[pn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[sa]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},ie={[Hg]:i.NEVER,[Zg]:i.ALWAYS,[Gg]:i.LESS,[om]:i.LEQUAL,[Wg]:i.EQUAL,[Yg]:i.GEQUAL,[Xg]:i.GREATER,[qg]:i.NOTEQUAL};function N(D,T){if(T.type===hi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===sa||T.magFilter===to||T.magFilter===Zn||T.minFilter===en||T.minFilter===sa||T.minFilter===to||T.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,O[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,O[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,O[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,se[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,se[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==to&&T.minFilter!==Zn||T.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function K(D,T){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",S));let ce=T.source,ue=f.get(ce);ue===void 0&&(ue={},f.set(ce,ue));let ae=H(T);if(ae!==D.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ue[ae].usedTimes++;let Pe=ue[D.__cacheKey];Pe!==void 0&&(ue[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(T)),D.__cacheKey=ae,D.__webglTexture=ue[ae].texture}return Q}function F(D,T,Q){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);let ue=K(D,T),ae=T.source;t.bindTexture(ce,D.__webglTexture,i.TEXTURE0+Q);let Pe=n.get(ae);if(ae.version!==Pe.__version||ue===!0){t.activeTexture(i.TEXTURE0+Q);let _e=$e.getPrimaries($e.workingColorSpace),we=T.colorSpace===Rs?null:$e.getPrimaries(T.colorSpace),it=T.colorSpace===Rs||_e===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let fe=g(T.image,!1,s.maxTextureSize);fe=Je(T,fe);let Te=r.convert(T.format,T.colorSpace),Be=r.convert(T.type),ke=b(T.internalFormat,Te,Be,T.colorSpace,T.isVideoTexture);N(ce,T);let Ae,tt=T.mipmaps,qe=T.isVideoTexture!==!0,St=Pe.__version===void 0||ue===!0,X=ae.dataReady,xe=A(T,fe);if(T.isDepthTexture)ke=_(T.format===ho,T.type),St&&(qe?t.texStorage2D(i.TEXTURE_2D,1,ke,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ke,fe.width,fe.height,0,Te,Be,null));else if(T.isDataTexture)if(tt.length>0){qe&&St&&t.texStorage2D(i.TEXTURE_2D,xe,ke,tt[0].width,tt[0].height);for(let re=0,he=tt.length;re<he;re++)Ae=tt[re],qe?X&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Te,Be,Ae.data):t.texImage2D(i.TEXTURE_2D,re,ke,Ae.width,Ae.height,0,Te,Be,Ae.data);T.generateMipmaps=!1}else qe?(St&&t.texStorage2D(i.TEXTURE_2D,xe,ke,fe.width,fe.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Te,Be,fe.data)):t.texImage2D(i.TEXTURE_2D,0,ke,fe.width,fe.height,0,Te,Be,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qe&&St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ke,tt[0].width,tt[0].height,fe.depth);for(let re=0,he=tt.length;re<he;re++)if(Ae=tt[re],T.format!==Kn)if(Te!==null)if(qe){if(X)if(T.layerUpdates.size>0){let Me=Ep(Ae.width,Ae.height,T.format,T.type);for(let ve of T.layerUpdates){let He=Ae.data.subarray(ve*Me/Ae.data.BYTES_PER_ELEMENT,(ve+1)*Me/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ve,Ae.width,Ae.height,1,Te,He)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ae.width,Ae.height,fe.depth,Te,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,ke,Ae.width,Ae.height,fe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ae.width,Ae.height,fe.depth,Te,Be,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,ke,Ae.width,Ae.height,fe.depth,0,Te,Be,Ae.data)}else{qe&&St&&t.texStorage2D(i.TEXTURE_2D,xe,ke,tt[0].width,tt[0].height);for(let re=0,he=tt.length;re<he;re++)Ae=tt[re],T.format!==Kn?Te!==null?qe?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,re,ke,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?X&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Te,Be,Ae.data):t.texImage2D(i.TEXTURE_2D,re,ke,Ae.width,Ae.height,0,Te,Be,Ae.data)}else if(T.isDataArrayTexture)if(qe){if(St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,ke,fe.width,fe.height,fe.depth),X)if(T.layerUpdates.size>0){let re=Ep(fe.width,fe.height,T.format,T.type);for(let he of T.layerUpdates){let Me=fe.data.subarray(he*re/fe.data.BYTES_PER_ELEMENT,(he+1)*re/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,fe.width,fe.height,1,Te,Be,Me)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,Be,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,fe.width,fe.height,fe.depth,0,Te,Be,fe.data);else if(T.isData3DTexture)qe?(St&&t.texStorage3D(i.TEXTURE_3D,xe,ke,fe.width,fe.height,fe.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,Be,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ke,fe.width,fe.height,fe.depth,0,Te,Be,fe.data);else if(T.isFramebufferTexture){if(St)if(qe)t.texStorage2D(i.TEXTURE_2D,xe,ke,fe.width,fe.height);else{let re=fe.width,he=fe.height;for(let Me=0;Me<xe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ke,re,he,0,Te,Be,null),re>>=1,he>>=1}}else if(tt.length>0){if(qe&&St){let re=Ne(tt[0]);t.texStorage2D(i.TEXTURE_2D,xe,ke,re.width,re.height)}for(let re=0,he=tt.length;re<he;re++)Ae=tt[re],qe?X&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Te,Be,Ae):t.texImage2D(i.TEXTURE_2D,re,ke,Te,Be,Ae);T.generateMipmaps=!1}else if(qe){if(St){let re=Ne(fe);t.texStorage2D(i.TEXTURE_2D,xe,ke,re.width,re.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Be,fe)}else t.texImage2D(i.TEXTURE_2D,0,ke,Te,Be,fe);m(T)&&d(ce),Pe.__version=ae.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function W(D,T,Q){if(T.image.length!==6)return;let ce=K(D,T),ue=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let ae=n.get(ue);if(ue.version!==ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+Q);let Pe=$e.getPrimaries($e.workingColorSpace),_e=T.colorSpace===Rs?null:$e.getPrimaries(T.colorSpace),we=T.colorSpace===Rs||Pe===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let it=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let he=0;he<6;he++)!it&&!fe?Te[he]=g(T.image[he],!0,s.maxCubemapSize):Te[he]=fe?T.image[he].image:T.image[he],Te[he]=Je(T,Te[he]);let Be=Te[0],ke=r.convert(T.format,T.colorSpace),Ae=r.convert(T.type),tt=b(T.internalFormat,ke,Ae,T.colorSpace),qe=T.isVideoTexture!==!0,St=ae.__version===void 0||ce===!0,X=ue.dataReady,xe=A(T,Be);N(i.TEXTURE_CUBE_MAP,T);let re;if(it){qe&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,tt,Be.width,Be.height);for(let he=0;he<6;he++){re=Te[he].mipmaps;for(let Me=0;Me<re.length;Me++){let ve=re[Me];T.format!==Kn?ke!==null?qe?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,0,0,ve.width,ve.height,ke,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,tt,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,0,0,ve.width,ve.height,ke,Ae,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me,tt,ve.width,ve.height,0,ke,Ae,ve.data)}}}else{if(re=T.mipmaps,qe&&St){re.length>0&&xe++;let he=Ne(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,tt,he.width,he.height)}for(let he=0;he<6;he++)if(fe){qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Te[he].width,Te[he].height,ke,Ae,Te[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,Te[he].width,Te[he].height,0,ke,Ae,Te[he].data);for(let Me=0;Me<re.length;Me++){let He=re[Me].image[he].image;qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,0,0,He.width,He.height,ke,Ae,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,tt,He.width,He.height,0,ke,Ae,He.data)}}else{qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ke,Ae,Te[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,tt,ke,Ae,Te[he]);for(let Me=0;Me<re.length;Me++){let ve=re[Me];qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,0,0,ke,Ae,ve.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me+1,tt,ke,Ae,ve.image[he])}}}m(T)&&d(i.TEXTURE_CUBE_MAP),ae.__version=ue.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function J(D,T,Q,ce,ue,ae){let Pe=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),we=b(Q.internalFormat,Pe,_e,Q.colorSpace),it=n.get(T),fe=n.get(Q);if(fe.__renderTarget=T,!it.__hasExternalTextures){let Te=Math.max(1,T.width>>ae),Be=Math.max(1,T.height>>ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,we,Te,Be,T.depth,0,Pe,_e,null):t.texImage2D(ue,ae,we,Te,Be,0,Pe,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ue,fe.__webglTexture,0,Ee(T)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ue,fe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function P(D,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let ce=T.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,ae=_(T.stencilBuffer,ue),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Ee(T);Ue(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ae,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,D)}else{let ce=T.textures;for(let ue=0;ue<ce.length;ue++){let ae=ce[ue],Pe=r.convert(ae.format,ae.colorSpace),_e=r.convert(ae.type),we=b(ae.internalFormat,Pe,_e,ae.colorSpace),it=Ee(T);Q&&Ue(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,we,T.width,T.height):Ue(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function z(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);let ue=ce.__webglTexture,ae=Ee(T);if(T.depthTexture.format===io)Ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(T.depthTexture.format===ho)Ue(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function V(D){let T=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let ce=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=ce}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");z(T.__webglFramebuffer,D)}else if(Q){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),P(T.__webglDepthbuffer[ce],D,!1);else{let ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),P(T.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(D,T,Q){let ce=n.get(D);T!==void 0&&J(ce.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&V(D)}function ee(D){let T=D.texture,Q=n.get(D),ce=n.get(T);D.addEventListener("dispose",w);let ue=D.textures,ae=D.isWebGLCubeRenderTarget===!0,Pe=ue.length>1;if(Pe||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,o.memory.textures++),ae){Q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[_e]=[];for(let we=0;we<T.mipmaps.length;we++)Q.__webglFramebuffer[_e][we]=i.createFramebuffer()}else Q.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let _e=0;_e<T.mipmaps.length;_e++)Q.__webglFramebuffer[_e]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let _e=0,we=ue.length;_e<we;_e++){let it=n.get(ue[_e]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Ue(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let _e=0;_e<ue.length;_e++){let we=ue[_e];Q.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[_e]);let it=r.convert(we.format,we.colorSpace),fe=r.convert(we.type),Te=b(we.internalFormat,it,fe,we.colorSpace,D.isXRRenderTarget===!0),Be=Ee(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Te,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,Q.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),P(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),N(i.TEXTURE_CUBE_MAP,T);for(let _e=0;_e<6;_e++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)J(Q.__webglFramebuffer[_e][we],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,we);else J(Q.__webglFramebuffer[_e],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(T)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let _e=0,we=ue.length;_e<we;_e++){let it=ue[_e],fe=n.get(it);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),N(i.TEXTURE_2D,it),J(Q.__webglFramebuffer,D,it,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(it)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_e=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),N(_e,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)J(Q.__webglFramebuffer[we],D,T,i.COLOR_ATTACHMENT0,_e,we);else J(Q.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,_e,0);m(T)&&d(_e),t.unbindTexture()}D.depthBuffer&&V(D)}function oe(D){let T=D.textures;for(let Q=0,ce=T.length;Q<ce;Q++){let ue=T[Q];if(m(ue)){let ae=M(D),Pe=n.get(ue).__webglTexture;t.bindTexture(ae,Pe),d(ae),t.unbindTexture()}}}let ge=[],B=[];function je(D){if(D.samples>0){if(Ue(D)===!1){let T=D.textures,Q=D.width,ce=D.height,ue=i.COLOR_BUFFER_BIT,ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(D),_e=T.length>1;if(_e)for(let we=0;we<T.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<T.length;we++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let it=n.get(T[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,Q,ce,0,0,Q,ce,ue,i.NEAREST),l===!0&&(ge.length=0,B.length=0,ge.push(i.COLOR_ATTACHMENT0+we),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ge.push(ae),B.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let we=0;we<T.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let it=n.get(T[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ee(D){return Math.min(s.maxSamples,D.samples)}function Ue(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Se(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Je(D,T){let Q=D.colorSpace,ce=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==gn&&Q!==Rs&&($e.getTransfer(Q)===gt?(ce!==Kn||ue!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function Ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=$,this.setTexture2DArray=j,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=k,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=J,this.useMultisampledRTT=Ue}function tM(i,e){function t(n,s=Rs){let r,o=$e.getTransfer(s);if(n===Yi)return i.UNSIGNED_BYTE;if(n===Zu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ku)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$p)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jp)return i.BYTE;if(n===Jp)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===Yu)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===_a)return i.HALF_FLOAT;if(n===Qp)return i.ALPHA;if(n===em)return i.RGB;if(n===Kn)return i.RGBA;if(n===tm)return i.LUMINANCE;if(n===nm)return i.LUMINANCE_ALPHA;if(n===io)return i.DEPTH_COMPONENT;if(n===ho)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===Ju)return i.RED_INTEGER;if(n===im)return i.RG;if(n===$u)return i.RG_INTEGER;if(n===Qu)return i.RGBA_INTEGER;if(n===yl||n===Ml||n===bl||n===Sl)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bh||n===zh||n===kh||n===Vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hh||n===Gh||n===Wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hh||n===Gh)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xh||n===qh||n===Yh||n===Zh||n===Kh||n===jh||n===Jh||n===$h||n===Qh||n===eu||n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$h)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qh)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===ru||n===ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sm||n===au||n===lu||n===cu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function oM(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,cm(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,b,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),g(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===dn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===dn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=e.get(d),b=M.envMap,_=M.envMapRotation;b&&(m.envMap.value=b,ur.copy(_),ur.x*=-1,ur.y*=-1,ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(ur)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===dn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function g(m,d){let M=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function aM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let _=b.program;n.uniformBlockBinding(M,_)}function c(M,b){let _=s[M.id];_===void 0&&(x(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function h(M){let b=u();M.__bindingPointIndex=b;let _=i.createBuffer(),A=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=s[M.id],_=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,w=_.length;S<w;S++){let R=Array.isArray(_[S])?_[S]:[_[S]];for(let y=0,v=R.length;y<v;y++){let E=R[y];if(p(E,S,y,A)===!0){let I=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],H=0;for(let $=0;$<U.length;$++){let j=U[$],q=g(j);typeof j=="number"||typeof j=="boolean"?(E.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,I+H,E.__data)):j.isMatrix3?(E.__data[0]=j.elements[0],E.__data[1]=j.elements[1],E.__data[2]=j.elements[2],E.__data[3]=0,E.__data[4]=j.elements[3],E.__data[5]=j.elements[4],E.__data[6]=j.elements[5],E.__data[7]=0,E.__data[8]=j.elements[6],E.__data[9]=j.elements[7],E.__data[10]=j.elements[8],E.__data[11]=0):(j.toArray(E.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,b,_,A){let S=M.value,w=b+"_"+_;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let R=A[w];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[w]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function x(M){let b=M.uniforms,_=0,A=16;for(let w=0,R=b.length;w<R;w++){let y=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,E=y.length;v<E;v++){let I=y[v],U=Array.isArray(I.value)?I.value:[I.value];for(let H=0,$=U.length;H<$;H++){let j=U[H],q=g(j),G=_%A,O=G%q.boundary,se=G+O;_+=O,se!==0&&A-se<q.storage&&(_+=A-se),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=q.storage}}}let S=_%A;return S>0&&(_+=A-S),M.__size=_,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}function ul(i,e,t,n,s,r){Qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(jo.x=r*Qr.x-s*Qr.y,jo.y=s*Qr.x+r*Qr.y):jo.copy(Qr),i.copy(e),i.x+=jo.x,i.y+=jo.y,i.applyMatrix4(mm)}function ml(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Bl.fromBufferAttribute(o,s),zl.fromBufferAttribute(o,r),t.distanceSqToSegment(Bl,zl,Mh,zp)>n)return;Mh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mh);if(!(l<e.near||l>e.far))return{distance:l,point:zp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Gp(i,e,t,n,s,r,o){let a=Eu.distanceSqToPoint(i);if(a<t){let l=new L;Eu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function nf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Wp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function uM(i,e){let t=1-i;return t*t*e}function fM(i,e){return 2*(1-i)*i*e}function dM(i,e){return i*i*e}function la(i,e,t,n){return uM(i,e)+fM(i,t)+dM(i,n)}function pM(i,e){let t=1-i;return t*t*t*e}function mM(i,e){let t=1-i;return 3*t*t*i*e}function gM(i,e){return 3*(1-i)*i*i*e}function xM(i,e){return i*i*i*e}function ca(i,e,t,n,s){return pM(i,e)+mM(i,t)+gM(i,n)+xM(i,s)}function vl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Xp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function MM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return Kl;case"quaternion":return ts;case"bool":case"boolean":return ks;case"string":return Vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=MM(i.type);if(i.times===void 0){let t=[],n=[];gm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ag,Rd,lg,tc,cg,Gi,Si,dn,xt,Ps,Ls,On,Cd,Id,hg,dr,ug,fg,dg,pg,mg,gg,xg,_g,Eh,Rh,vg,yg,Mg,bg,Sg,wg,Tg,Ag,Eg,Ch,Ih,Ph,oo,Lh,Dh,Uh,Nh,nc,Rg,Cg,Ds,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Pd,Og,Kp,ao,lo,Fh,Oh,ic,tn,Wi,ha,pn,qu,to,en,sa,Zn,Yi,jp,Jp,ua,Yu,Zi,hi,_a,Zu,Ku,co,$p,Qp,em,Kn,tm,nm,io,ho,ju,Ju,im,$u,Qu,yl,Ml,bl,Sl,Bh,zh,kh,Vh,Hh,Gh,Wh,Xh,qh,Yh,Zh,Kh,jh,Jh,$h,Qh,eu,tu,nu,iu,su,wl,ru,ou,sm,au,lu,cu,uo,fo,Xc,Ld,Dd,Ud,Bg,rm,sc,va,zg,kg,rc,Vg,Rs,Pt,gn,oc,gt,Fr,Nd,Hg,Gg,Wg,om,Xg,qg,Yg,Zg,hu,ac,Fd,Xi,Tl,Us,un,Od,ra,po,Rt,pe,We,qc,Bd,$e,zd,kd,Vd,Hd,Gd,Or,uu,mx,Al,gx,nn,Qe,fu,Rn,El,du,Bn,L,Zc,Wd,on,Oi,ri,Ga,Br,zr,kr,bs,Ss,or,Xo,Wa,Xa,ar,xx,qo,jc,yn,Bi,Jc,qa,ws,$c,Ya,Qc,mo,Fe,Vr,oi,_x,vx,Ts,Za,Nn,Xd,qd,jn,Rl,yx,Yd,Hr,zi,Ka,Yo,Mx,bx,Zd,Kd,jd,Jd,Sx,Gr,eh,nt,ai,ki,th,Vi,Wr,Xr,$d,nh,ih,sh,rh,oh,ah,Cs,lm,As,ja,be,fn,wx,mn,ht,Gt,Ja,Lt,Cl,Il,Oe,Tx,Yn,ch,qr,Fn,Zo,Qt,ot,Qd,lr,$a,ep,Qa,el,tl,hh,nl,tp,il,Ze,an,Rx,Cx,Ix,_t,Pl,Es,np,ip,kt,Yr,Zr,pu,Ll,mu,uh,Px,Lx,li,cr,rl,Ki,Wt,Ux,Nx,Fx,Ox,Bx,zx,kx,Vx,Hx,Gx,Wx,Xx,qx,Yx,Zx,Kx,jx,Jx,$x,Qx,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,v1,y1,M1,b1,S1,w1,T1,A1,E1,R1,C1,I1,P1,L1,D1,U1,N1,F1,O1,B1,z1,k1,V1,H1,G1,W1,X1,q1,Y1,Z1,K1,j1,J1,$1,Q1,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,U_,N_,F_,O_,B_,z_,k_,V_,H_,G_,W_,X_,q_,Y_,Z_,K_,j_,J_,$_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,Ye,me,bi,ol,hr,dv,Ns,no,sp,pr,fh,rp,dh,ph,mh,gh,fr,Kr,op,Dl,xo,um,hp,fm,dm,pm,up,fp,dp,pp,mp,gu,xu,_u,xh,ro,gy,xy,_p,ll,Ay,Ey,Cy,Oy,yu,Mu,Wy,bu,Su,Zy,Ky,Jy,wu,ct,nM,aa,iM,sM,Tu,Au,ur,rM,Ul,Nl,_o,vo,_n,mr,Fs,jr,Ko,Jr,$r,Qr,jo,mm,cl,Jo,hl,Rp,_h,Cp,ji,Ip,Pp,Lp,lM,Dp,fl,vh,Up,yh,Fl,da,Os,Np,cM,Ol,Ji,eo,Fp,dl,Op,hM,$o,Qo,Mn,pa,Bl,zl,Bp,ea,pl,Mh,zp,yo,kp,Vp,kl,Vl,$i,Hp,Eu,gl,xl,wi,Hl,fi,Gl,Ru,_l,bh,Sh,wh,ma,Cu,Iu,Pu,Lu,Du,Wl,Uu,_M,Ti,Mo,zn,Xl,ql,Yl,bn,Bs,Zl,bo,kn,Qi,Vt,zs,Nu,Fu,Ou,Jn,ks,Kl,es,Bu,ts,Vs,ns,jl,Is,zu,SM,is,Hi,ku,ga,Vu,Jl,So,$l,Th,qp,Yp,xa,Hu,Ql,Zp,ta,Ah,Gu,ss,Wu,wo,Hs,ec,sf,wM,rf,TM,AM,EM,RM,CM,IM,PM,Xu,Tt,Bb,$t=Ft(()=>{ag=0,Rd=1,lg=2,tc=1,cg=2,Gi=3,Si=0,dn=1,xt=2,Ps=0,Ls=1,On=2,Cd=3,Id=4,hg=5,dr=100,ug=101,fg=102,dg=103,pg=104,mg=200,gg=201,xg=202,_g=203,Eh=204,Rh=205,vg=206,yg=207,Mg=208,bg=209,Sg=210,wg=211,Tg=212,Ag=213,Eg=214,Ch=0,Ih=1,Ph=2,oo=3,Lh=4,Dh=5,Uh=6,Nh=7,nc=0,Rg=1,Cg=2,Ds=0,Ig=1,Pg=2,Lg=3,Dg=4,Ug=5,Ng=6,Fg=7,Pd="attached",Og="detached",Kp=300,ao=301,lo=302,Fh=303,Oh=304,ic=306,tn=1e3,Wi=1001,ha=1002,pn=1003,qu=1004,to=1005,en=1006,sa=1007,Zn=1008,Yi=1009,jp=1010,Jp=1011,ua=1012,Yu=1013,Zi=1014,hi=1015,_a=1016,Zu=1017,Ku=1018,co=1020,$p=35902,Qp=1021,em=1022,Kn=1023,tm=1024,nm=1025,io=1026,ho=1027,ju=1028,Ju=1029,im=1030,$u=1031,Qu=1033,yl=33776,Ml=33777,bl=33778,Sl=33779,Bh=35840,zh=35841,kh=35842,Vh=35843,Hh=36196,Gh=37492,Wh=37496,Xh=37808,qh=37809,Yh=37810,Zh=37811,Kh=37812,jh=37813,Jh=37814,$h=37815,Qh=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,wl=36492,ru=36494,ou=36495,sm=36283,au=36284,lu=36285,cu=36286,uo=2300,fo=2301,Xc=2302,Ld=2400,Dd=2401,Ud=2402,Bg=2500,rm=0,sc=1,va=2,zg=3200,kg=3201,rc=0,Vg=1,Rs="",Pt="srgb",gn="srgb-linear",oc="linear",gt="srgb",Fr=7680,Nd=519,Hg=512,Gg=513,Wg=514,om=515,Xg=516,qg=517,Yg=518,Zg=519,hu=35044,ac=35048,Fd="300 es",Xi=2e3,Tl=2001,Us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,ra=Math.PI/180,po=180/Math.PI;Rt={DEG2RAD:ra,RAD2DEG:po,generateUUID:ui,clamp:Kt,euclideanModulo:ef,mapLinear:Kg,inverseLerp:jg,lerp:oa,damp:Jg,pingpong:$g,smoothstep:Qg,smootherstep:ex,randInt:tx,randFloat:nx,randFloatSpread:ix,seededRandom:sx,degToRad:rx,radToDeg:ox,isPowerOfTwo:ax,ceilPowerOfTwo:lx,floorPowerOfTwo:cx,setQuaternionFromProperEuler:hx,normalize:ft,denormalize:ci},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],g=s[0],m=s[3],d=s[6],M=s[1],b=s[4],_=s[7],A=s[2],S=s[5],w=s[8];return r[0]=o*g+a*M+l*A,r[3]=o*m+a*b+l*S,r[6]=o*d+a*_+l*w,r[1]=c*g+h*M+u*A,r[4]=c*m+h*b+u*S,r[7]=c*d+h*_+u*w,r[2]=f*g+p*M+x*A,r[5]=f*m+p*b+x*S,r[8]=f*d+p*_+x*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=t*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=f*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qc.makeScale(e,t)),this}rotate(e){return this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new We;Bd={};$e={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(i.r=so(i.r),i.g=so(i.g),i.b=so(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rs?oc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};zd=[.64,.33,.3,.6,.15,.06],kd=[.2126,.7152,.0722],Vd=[.3127,.329],Hd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[gn]:{primaries:zd,whitePoint:Vd,transfer:oc,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:kd,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:zd,whitePoint:Vd,transfer:gt,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:kd,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});uu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Or===void 0&&(Or=fa("canvas")),Or.width=e.width,Or.height=e.height;let n=Or.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mx=0,Al=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};gx=0,nn=class i extends Us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=en,o=Zn,a=Kn,l=Yi,c=i.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=ui(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Kp;nn.DEFAULT_ANISOTROPY=1;Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],x=l[9],g=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(p+1)/2,A=(d+1)/2,S=(h+f)/4,w=(u+g)/4,R=(x+m)/4;return b>_&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=w/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(f-h)/M,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends Us{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Al(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},El=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},du=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==f||c!==p||h!==x){let m=1-a,d=l*f+c*p+h*x+u*g,M=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let A=Math.sqrt(b),S=Math.atan2(A,d*M);m=Math.sin(m*S)/A,a=Math.sin(a*S)/A}let _=a*M;if(l=l*m+f*_,c=c*m+p*_,h=h*m+x*_,u=u*m+g*_,m===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*p-c*f,e[t+1]=l*x+h*f+c*u-a*p,e[t+2]=c*x+h*p+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u+f*p*x;break;case"YZX":this._x=f*h*u+c*p*x,this._y=c*p*u+f*h*x,this._z=c*h*x-f*p*u,this._w=c*h*u-f*p*x;break;case"XZY":this._x=f*h*u-c*p*x,this._y=c*p*u-f*h*x,this._z=c*h*x+f*p*u,this._w=c*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new L,Wd=new Bn,on=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),Wa.subVectors(this.max,Xo),Br.subVectors(e.a,Xo),zr.subVectors(e.b,Xo),kr.subVectors(e.c,Xo),bs.subVectors(zr,Br),Ss.subVectors(kr,zr),or.subVectors(Br,kr);let t=[0,-bs.z,bs.y,0,-Ss.z,Ss.y,0,-or.z,or.y,bs.z,0,-bs.x,Ss.z,0,-Ss.x,or.z,0,-or.x,-bs.y,bs.x,0,-Ss.y,Ss.x,0,-or.y,or.x,0];return!Kc(t,Br,zr,kr,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,Br,zr,kr,Wa))?!1:(Xa.crossVectors(bs,Ss),t=[Xa.x,Xa.y,Xa.z],Kc(t,Br,zr,kr,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Oi=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,Ga=new on,Br=new L,zr=new L,kr=new L,bs=new L,Ss=new L,or=new L,Xo=new L,Wa=new L,Xa=new L,ar=new L;xx=new on,qo=new L,jc=new L,yn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(jc)),this.expandByPoint(qo.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new L,Jc=new L,qa=new L,ws=new L,$c=new L,Ya=new L,Qc=new L,mo=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(Jc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=ws.dot(this.direction),l=-ws.dot(qa),c=ws.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let g=1/h;u*=g,f*=g,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jc).addScaledVector(qa,f),p}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){$c.subVectors(t,e),Ya.subVectors(n,e),Qc.crossVectors($c,Ya);let o=this.direction.dot(Qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let l=a*this.direction.dot(Ya.crossVectors(ws,Ya));if(l<0)return null;let c=a*this.direction.dot($c.cross(ws));if(c<0||l+c>o)return null;let h=-a*ws.dot(Qc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,x,g,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,x,g,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=g,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,x=c*h,g=c*u;t[0]=f+g*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,x=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-p,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=x*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+x,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,p=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_x,e,vx)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ts.crossVectors(n,Nn),Ts.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ts.crossVectors(n,Nn)),Ts.normalize(),Za.crossVectors(Nn,Ts),s[0]=Ts.x,s[4]=Za.x,s[8]=Nn.x,s[1]=Ts.y,s[5]=Za.y,s[9]=Nn.y,s[2]=Ts.z,s[6]=Za.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],g=n[6],m=n[10],d=n[14],M=n[3],b=n[7],_=n[11],A=n[15],S=s[0],w=s[4],R=s[8],y=s[12],v=s[1],E=s[5],I=s[9],U=s[13],H=s[2],$=s[6],j=s[10],q=s[14],G=s[3],O=s[7],se=s[11],ie=s[15];return r[0]=o*S+a*v+l*H+c*G,r[4]=o*w+a*E+l*$+c*O,r[8]=o*R+a*I+l*j+c*se,r[12]=o*y+a*U+l*q+c*ie,r[1]=h*S+u*v+f*H+p*G,r[5]=h*w+u*E+f*$+p*O,r[9]=h*R+u*I+f*j+p*se,r[13]=h*y+u*U+f*q+p*ie,r[2]=x*S+g*v+m*H+d*G,r[6]=x*w+g*E+m*$+d*O,r[10]=x*R+g*I+m*j+d*se,r[14]=x*y+g*U+m*q+d*ie,r[3]=M*S+b*v+_*H+A*G,r[7]=M*w+b*E+_*$+A*O,r[11]=M*R+b*I+_*j+A*se,r[15]=M*y+b*U+_*q+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],x=e[3],g=e[7],m=e[11],d=e[15];return x*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*p-n*l*p)+g*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],x=e[12],g=e[13],m=e[14],d=e[15],M=u*m*c-g*f*c+g*l*p-a*m*p-u*l*d+a*f*d,b=x*f*c-h*m*c-x*l*p+o*m*p+h*l*d-o*f*d,_=h*g*c-x*u*c+x*a*p-o*g*p-h*a*d+o*u*d,A=x*u*l-h*g*l-x*a*f+o*g*f+h*a*m-o*u*m,S=t*M+n*b+s*_+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=M*w,e[1]=(g*f*r-u*m*r-g*s*p+n*m*p+u*s*d-n*f*d)*w,e[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*d+n*l*d)*w,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*p-n*l*p)*w,e[4]=b*w,e[5]=(h*m*r-x*f*r+x*s*p-t*m*p-h*s*d+t*f*d)*w,e[6]=(x*l*r-o*m*r-x*s*c+t*m*c+o*s*d-t*l*d)*w,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*w,e[8]=_*w,e[9]=(x*u*r-h*g*r-x*n*p+t*g*p+h*n*d-t*u*d)*w,e[10]=(o*g*r-x*a*r+x*n*c-t*g*c-o*n*d+t*a*d)*w,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*w,e[12]=A*w,e[13]=(h*g*s-x*u*s+x*n*f-t*g*f-h*n*m+t*u*m)*w,e[14]=(x*a*s-o*g*s-x*n*l+t*g*l+o*n*m-t*a*m)*w,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,x=r*u,g=o*h,m=o*u,d=a*u,M=l*c,b=l*h,_=l*u,A=n.x,S=n.y,w=n.z;return s[0]=(1-(g+d))*A,s[1]=(p+_)*A,s[2]=(x-b)*A,s[3]=0,s[4]=(p-_)*S,s[5]=(1-(f+d))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+b)*w,s[9]=(m-M)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vr.set(s[0],s[1],s[2]).length(),o=Vr.set(s[4],s[5],s[6]).length(),a=Vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let c=1/r,h=1/o,u=1/a;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Xi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(a===Xi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tl)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xi){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,p=(n+s)*h,x,g;if(a===Xi)x=(o+r)*u,g=-2*u;else if(a===Tl)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new L,oi=new Fe,_x=new L(0,0,0),vx=new L(1,1,1),Ts=new L,Za=new L,Nn=new L,Xd=new Fe,qd=new Bn,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";Rl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yx=0,Yd=new L,Hr=new Bn,zi=new Fe,Ka=new L,Yo=new L,Mx=new L,bx=new Bn,Zd=new L(1,0,0),Kd=new L(0,1,0),jd=new L(0,0,1),Jd={type:"added"},Sx={type:"removed"},Gr={type:"childadded",child:null},eh={type:"childremoved",child:null},nt=class i extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new jn,n=new Bn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new We}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Kd,e)}rotateZ(e){return this.rotateOnAxis(jd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Kd,e)}translateZ(e){return this.translateOnAxis(jd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Yo,Ka,this.up):zi.lookAt(Ka,Yo,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(zi),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sx),eh.child=e,this.dispatchEvent(eh),eh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,Mx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};nt.DEFAULT_UP=new L(0,1,0);nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ai=new L,ki=new L,th=new L,Vi=new L,Wr=new L,Xr=new L,$d=new L,nh=new L,ih=new L,sh=new L,rh=new Qe,oh=new Qe,ah=new Qe,Cs=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),ki.subVectors(n,t),th.subVectors(e,t);let o=ai.dot(ai),a=ai.dot(ki),l=ai.dot(th),c=ki.dot(ki),h=ki.dot(th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return rh.setScalar(0),oh.setScalar(0),ah.setScalar(0),rh.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(rh,r.x),o.addScaledVector(oh,r.y),o.addScaledVector(ah,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),ki.subVectors(e,t),ai.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ai.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Wr.subVectors(s,n),Xr.subVectors(r,n),nh.subVectors(e,n);let l=Wr.dot(nh),c=Xr.dot(nh);if(l<=0&&c<=0)return t.copy(n);ih.subVectors(e,s);let h=Wr.dot(ih),u=Xr.dot(ih);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Wr,o);sh.subVectors(e,r);let p=Wr.dot(sh),x=Xr.dot(sh);if(x>=0&&p<=x)return t.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Xr,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return $d.subVectors(r,s),a=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector($d,a);let d=1/(m+g+f);return o=g*d,a=f*d,t.copy(n).addScaledVector(Wr,o).addScaledVector(Xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},ja={h:0,s:0,l:0};be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=ef(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lh(o,r,e+1/3),this.g=lh(o,r,e),this.b=lh(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=lm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return $e.fromWorkingColorSpace(fn.copy(this),e),Math.round(Kt(fn.r*255,0,255))*65536+Math.round(Kt(fn.g*255,0,255))*256+Math.round(Kt(fn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Pt){$e.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(ja);let n=oa(As.h,ja.h,t),s=oa(As.s,ja.s,t),r=oa(As.l,ja.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new be;be.NAMES=lm;wx=0,mn=class extends Us{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=ui(),this.name="",this.blending=Ls,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eh&&(n.blendSrc=this.blendSrc),this.blendDst!==Rh&&(n.blendDst=this.blendDst),this.blendEquation!==dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ht=class extends mn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gt=new L,Ja=new pe,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hu&&(e.usage=this.usage),e}},Cl=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Il=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Oe=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tx=0,Yn=new Fe,ch=new nt,qr=new L,Fn=new on,Zo=new on,Qt=new L,ot=class i extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(am(e)?Il:Cl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Oe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Fn.min,Zo.min),Fn.expandByPoint(Qt),Qt.addVectors(Fn.max,Zo.max),Fn.expandByPoint(Qt)):(Fn.expandByPoint(Zo.min),Fn.expandByPoint(Zo.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qt.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(e,c),Qt.add(qr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,h=new L,u=new L,f=new pe,p=new pe,x=new pe,g=new L,m=new L;function d(R,y,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),x.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(f),x.sub(f);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(E),a[R].add(g),a[y].add(g),a[v].add(g),l[R].add(m),l[y].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,y=M.length;R<y;++R){let v=M[R],E=v.start,I=v.count;for(let U=E,H=E+I;U<H;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let b=new L,_=new L,A=new L,S=new L;function w(R){A.fromBufferAttribute(s,R),S.copy(A);let y=a[R];b.copy(y),b.sub(A.multiplyScalar(A.dot(y))).normalize(),_.crossVectors(S,y);let E=_.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,E)}for(let R=0,y=M.length;R<y;++R){let v=M[R],E=v.start,I=v.count;for(let U=E,H=E+I;U<H;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let d=0;d<h;d++)f[x++]=c[p++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qd=new Fe,lr=new mo,$a=new yn,ep=new L,Qa=new L,el=new L,tl=new L,hh=new L,nl=new L,tp=new L,il=new L,Ze=class extends nt{constructor(e=new ot,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hh.fromBufferAttribute(u,e),o?nl.addScaledVector(hh,h):nl.addScaledVector(hh.sub(t),h))}t.add(nl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!($a.containsPoint(lr.origin)===!1&&(lr.intersectSphere($a,ep)===null||lr.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),lr.copy(e.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=b;_<A;_+=3){let S=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=sl(this,d,e,n,c,h,u,S,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let M=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);s=sl(this,o,e,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],d=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,A=b;_<A;_+=3){let S=_,w=_+1,R=_+2;s=sl(this,d,e,n,c,h,u,S,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,d=g;m<d;m+=3){let M=m,b=m+1,_=m+2;s=sl(this,o,e,n,c,h,u,M,b,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};an=class i extends ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(u,2));function x(g,m,d,M,b,_,A,S,w,R,y){let v=_/w,E=A/R,I=_/2,U=A/2,H=S/2,$=w+1,j=R+1,q=0,G=0,O=new L;for(let se=0;se<j;se++){let ie=se*E-U;for(let N=0;N<$;N++){let K=N*v-I;O[g]=K*M,O[m]=ie*b,O[d]=H,c.push(O.x,O.y,O.z),O[g]=0,O[m]=0,O[d]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(N/w),u.push(1-se/R),q+=1}}for(let se=0;se<R;se++)for(let ie=0;ie<w;ie++){let N=f+ie+$*se,K=f+ie+$*(se+1),F=f+(ie+1)+$*(se+1),W=f+(ie+1)+$*se;l.push(N,K,W),l.push(K,F,W),G+=6}a.addGroup(p,G,y),p+=G,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Rx={clone:go,merge:vn},Cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends mn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cx,this.fragmentShader=Ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=Ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pl=class extends nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Es=new L,np=new pe,ip=new pe,kt=class extends Pl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yr=-90,Zr=1,pu=class extends nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Yr,Zr,e,t);s.layers=this.layers,this.add(s);let r=new kt(Yr,Zr,e,t);r.layers=this.layers,this.add(r);let o=new kt(Yr,Zr,e,t);o.layers=this.layers,this.add(o);let a=new kt(Yr,Zr,e,t);a.layers=this.layers,this.add(a);let l=new kt(Yr,Zr,e,t);l.layers=this.layers,this.add(l);let c=new kt(Yr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ll=class extends nn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ao,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ll(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:en}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:go(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ps});r.uniforms.tEquirect.value=t;let o=new Ze(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=en),new pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},uh=new L,Px=new L,Lx=new We,li=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=uh.subVectors(n,t).cross(Px.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(uh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lx.getNormalMatrix(e),s=this.coplanarPoint(uh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new yn,rl=new L,Ki=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],x=s[9],g=s[10],m=s[11],d=s[12],M=s[13],b=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-p,_-d).normalize(),n[1].setComponents(l+r,f+c,m+p,_+d).normalize(),n[2].setComponents(l+o,f+h,m+x,_+M).normalize(),n[3].setComponents(l-o,f-h,m-x,_-M).normalize(),n[4].setComponents(l-a,f-u,m-g,_-b).normalize(),t===Xi)n[5].setComponents(l+a,f+u,m+g,_+b).normalize();else if(t===Tl)n[5].setComponents(a,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){return cr.center.set(0,0,0),cr.radius=.7071067811865476,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Wt=class i extends ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],x=[],g=[],m=[];for(let d=0;d<h;d++){let M=d*f-o;for(let b=0;b<c;b++){let _=b*u-r;x.push(_,-M,0),g.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let b=M+c*d,_=M+c*(d+1),A=M+1+c*(d+1),S=M+1+c*d;p.push(b,_,S),p.push(_,A,S)}this.setIndex(p),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hx=`#ifdef USE_BATCHING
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
#endif`,Gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yx=`#ifdef USE_IRIDESCENCE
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
#endif`,Zx=`#ifdef USE_BUMPMAP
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i1=`#define PI 3.141592653589793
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
} // validated`,s1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,b1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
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
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P1=`PhysicalMaterial material;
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
#endif`,L1=`struct PhysicalMaterial {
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
}`,D1=`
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`#if defined( USE_POINTS_UV )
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
#endif`,W1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`#ifdef USE_MORPHTARGETS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n_=`#ifdef USE_NORMALMAP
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
#endif`,i_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,S_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U_=`uniform sampler2D t2D;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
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
}`,k_=`#if DEPTH_PACKING == 3200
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
}`,V_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,J_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,Q_=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,nv=`#define PHONG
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
}`,iv=`#define STANDARD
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
}`,sv=`#define STANDARD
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
}`,rv=`#define TOON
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
}`,ov=`#define TOON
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
}`,av=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Ux,alphahash_pars_fragment:Nx,alphamap_fragment:Fx,alphamap_pars_fragment:Ox,alphatest_fragment:Bx,alphatest_pars_fragment:zx,aomap_fragment:kx,aomap_pars_fragment:Vx,batching_pars_vertex:Hx,batching_vertex:Gx,begin_vertex:Wx,beginnormal_vertex:Xx,bsdfs:qx,iridescence_fragment:Yx,bumpmap_pars_fragment:Zx,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:Jx,clipping_planes_vertex:$x,color_fragment:Qx,color_pars_fragment:e1,color_pars_vertex:t1,color_vertex:n1,common:i1,cube_uv_reflection_fragment:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:l1,emissivemap_pars_fragment:c1,colorspace_fragment:h1,colorspace_pars_fragment:u1,envmap_fragment:f1,envmap_common_pars_fragment:d1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:A1,envmap_vertex:g1,fog_vertex:x1,fog_pars_vertex:_1,fog_fragment:v1,fog_pars_fragment:y1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:b1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:w1,lights_pars_begin:T1,lights_toon_fragment:E1,lights_toon_pars_fragment:R1,lights_phong_fragment:C1,lights_phong_pars_fragment:I1,lights_physical_fragment:P1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:U1,lights_fragment_end:N1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:O1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:z1,map_fragment:k1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:G1,metalnessmap_fragment:W1,metalnessmap_pars_fragment:X1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:K1,morphtarget_vertex:j1,normal_fragment_begin:J1,normal_fragment_maps:$1,normal_pars_fragment:Q1,normal_pars_vertex:e_,normal_vertex:t_,normalmap_pars_fragment:n_,clearcoat_normal_fragment_begin:i_,clearcoat_normal_fragment_maps:s_,clearcoat_pars_fragment:r_,iridescence_pars_fragment:o_,opaque_fragment:a_,packing:l_,premultiplied_alpha_fragment:c_,project_vertex:h_,dithering_fragment:u_,dithering_pars_fragment:f_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:p_,shadowmap_pars_fragment:m_,shadowmap_pars_vertex:g_,shadowmap_vertex:x_,shadowmask_pars_fragment:__,skinbase_vertex:v_,skinning_pars_vertex:y_,skinning_vertex:M_,skinnormal_vertex:b_,specularmap_fragment:S_,specularmap_pars_fragment:w_,tonemapping_fragment:T_,tonemapping_pars_fragment:A_,transmission_fragment:E_,transmission_pars_fragment:R_,uv_pars_fragment:C_,uv_pars_vertex:I_,uv_vertex:P_,worldpos_vertex:L_,background_vert:D_,background_frag:U_,backgroundCube_vert:N_,backgroundCube_frag:F_,cube_vert:O_,cube_frag:B_,depth_vert:z_,depth_frag:k_,distanceRGBA_vert:V_,distanceRGBA_frag:H_,equirect_vert:G_,equirect_frag:W_,linedashed_vert:X_,linedashed_frag:q_,meshbasic_vert:Y_,meshbasic_frag:Z_,meshlambert_vert:K_,meshlambert_frag:j_,meshmatcap_vert:J_,meshmatcap_frag:$_,meshnormal_vert:Q_,meshnormal_frag:ev,meshphong_vert:tv,meshphong_frag:nv,meshphysical_vert:iv,meshphysical_frag:sv,meshtoon_vert:rv,meshtoon_frag:ov,points_vert:av,points_frag:lv,shadow_vert:cv,shadow_frag:hv,sprite_vert:uv,sprite_frag:fv},me={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},bi={basic:{uniforms:vn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:vn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:vn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:vn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:vn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new be(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:vn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:vn([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:vn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:vn([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:vn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:vn([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:vn([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:vn([me.lights,me.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};bi.physical={uniforms:vn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};ol={r:0,b:0,g:0},hr=new jn,dv=new Fe;Ns=class extends Pl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},no=4,sp=[.125,.215,.35,.446,.526,.582],pr=20,fh=new Ns,rp=new be,dh=null,ph=0,mh=0,gh=!1,fr=(1+Math.sqrt(5))/2,Kr=1/fr,op=[new L(-fr,Kr,0),new L(fr,Kr,0),new L(-Kr,0,fr),new L(Kr,0,fr),new L(0,fr,-Kr),new L(0,fr,Kr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Dl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dh,ph,mh),this._renderer.xr.enabled=gh,e.scissorTest=!1,al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ao||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dh=this._renderer.getRenderTarget(),ph=this._renderer.getActiveCubeFace(),mh=this._renderer.getActiveMipmapLevel(),gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:_a,format:Kn,colorSpace:gn,depthBuffer:!1},s=ap(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=Mv(r,e,t)}return s}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,fh)}_sceneToCubeUV(e,t,n,s){let a=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(rp),h.toneMapping=Ds,h.autoClear=!1;let p=new ht({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),x=new Ze(new an,p),g=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,g=!0):(p.color.copy(rp),g=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));let b=this._cubeSize;al(s,M*b,d>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ao||e.mapping===lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;al(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=op[(s-r-1)%op.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*pr-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):pr;m>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let d=[],M=0;for(let w=0;w<pr;++w){let R=w/g,y=Math.exp(-R*R/2);d.push(y),w===0?M+=y:w<m&&(M+=2*y)}for(let w=0;w<d.length;w++)d[w]=d[w]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-n;let _=this._sizeLods[s],A=3*_*(s>b-no?s-b+no:0),S=4*(this._cubeSize-_);al(t,A,S,3*_,2*_),l.setRenderTarget(t),l.render(u,fh)}};xo=class extends nn{constructor(e,t,n,s,r,o,a,l,c,h=io){if(h!==io&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===io&&(n=Zi),n===void 0&&h===ho&&(n=co),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},um=new nn,hp=new xo(1,1),fm=new El,dm=new du,pm=new Ll,up=[],fp=[],dp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=py(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;ro=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);my(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};gy=37297,xy=0;_p=new We;ll=new L;Ay=/^[ \t]*#include +<([\w\d./]+)>/gm;Ey=new Map;Cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Oy=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=Oy++,this.code=e,this.usedTimes=0}};Wy=0;bu=class extends mn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Su=class extends mn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ky=`uniform sampler2D shadow_pass;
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
}`;Jy={[Ch]:Ih,[Ph]:Uh,[Lh]:Nh,[oo]:Dh,[Ih]:Ch,[Uh]:Ph,[Nh]:Lh,[Dh]:oo};wu=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ct=class extends nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nM={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),d=this._getHandJoint(c,g);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sM=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new nn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:iM,fragmentShader:sM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Us{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,x=null,g=new Tu,m=t.getContextAttributes(),d=null,M=null,b=[],_=[],A=new pe,S=null,w=new kt;w.viewport=new Qe;let R=new kt;R.viewport=new Qe;let y=[w,R],v=new wu,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let W=b[F];return W===void 0&&(W=new aa,b[F]=W),W.getTargetRaySpace()},this.getControllerGrip=function(F){let W=b[F];return W===void 0&&(W=new aa,b[F]=W),W.getGripSpace()},this.getHand=function(F){let W=b[F];return W===void 0&&(W=new aa,b[F]=W),W.getHandSpace()};function U(F){let W=_.indexOf(F.inputSource);if(W===-1)return;let J=b[W];J!==void 0&&(J.update(F.inputSource,F.frame,c||o),J.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let F=0;F<b.length;F++){let W=_[F];W!==null&&(_[F]=null,b[F].disconnect(W))}E=null,I=null,g.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,M=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let W={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,W),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let W=null,J=null,P=null;m.depth&&(P=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=m.stencil?ho:io,J=m.stencil?co:Zi);let z={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(z),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Rn(f.textureWidth,f.textureHeight,{format:Kn,type:Yi,depthTexture:new xo(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(F){for(let W=0;W<F.removed.length;W++){let J=F.removed[W],P=_.indexOf(J);P>=0&&(_[P]=null,b[P].disconnect(J))}for(let W=0;W<F.added.length;W++){let J=F.added[W],P=_.indexOf(J);if(P===-1){for(let V=0;V<b.length;V++)if(V>=_.length){_.push(J),P=V;break}else if(_[V]===null){_[V]=J,P=V;break}if(P===-1)break}let z=b[P];z&&z.connect(J)}}let j=new L,q=new L;function G(F,W,J){j.setFromMatrixPosition(W.matrixWorld),q.setFromMatrixPosition(J.matrixWorld);let P=j.distanceTo(q),z=W.projectionMatrix.elements,V=J.projectionMatrix.elements,k=z[14]/(z[10]-1),ee=z[14]/(z[10]+1),oe=(z[9]+1)/z[5],ge=(z[9]-1)/z[5],B=(z[8]-1)/z[0],je=(V[8]+1)/V[0],Ee=k*B,Ue=k*je,Se=P/(-B+je),Je=Se*-B;if(W.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Je),F.translateZ(Se),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),z[10]===-1)F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let Ne=k+Se,D=ee+Se,T=Ee-Je,Q=Ue+(P-Je),ce=oe*ee/D*Ne,ue=ge*ee/D*Ne;F.projectionMatrix.makePerspective(T,Q,ce,ue,Ne,D),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function O(F,W){W===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(W.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let W=F.near,J=F.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(J=g.depthFar)),v.near=R.near=w.near=W,v.far=R.far=w.far=J,(E!==v.near||I!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,I=v.far),w.layers.mask=F.layers.mask|2,R.layers.mask=F.layers.mask|4,v.layers.mask=w.layers.mask|R.layers.mask;let P=F.parent,z=v.cameras;O(v,P);for(let V=0;V<z.length;V++)O(z[V],P);z.length===2?G(v,w,R):v.projectionMatrix.copy(w.projectionMatrix),se(F,v,P)};function se(F,W,J){J===null?F.matrix.copy(W.matrixWorld):(F.matrix.copy(J.matrixWorld),F.matrix.invert(),F.matrix.multiply(W.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(W.projectionMatrix),F.projectionMatrixInverse.copy(W.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=po*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let ie=null;function N(F,W){if(h=W.getViewerPose(c||o),x=W,h!==null){let J=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let P=!1;J.length!==v.cameras.length&&(v.cameras.length=0,P=!0);for(let V=0;V<J.length;V++){let k=J[V],ee=null;if(p!==null)ee=p.getViewport(k);else{let ge=u.getViewSubImage(f,k);ee=ge.viewport,V===0&&(e.setRenderTargetTextures(M,ge.colorTexture,f.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(M))}let oe=y[V];oe===void 0&&(oe=new kt,oe.layers.enable(V),oe.viewport=new Qe,y[V]=oe),oe.matrix.fromArray(k.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(k.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ee.x,ee.y,ee.width,ee.height),V===0&&(v.matrix.copy(oe.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),P===!0&&v.cameras.push(oe)}let z=s.enabledFeatures;if(z&&z.includes("depth-sensing")){let V=u.getDepthInformation(J[0]);V&&V.isValid&&V.texture&&g.init(e,V,s.renderState)}}for(let J=0;J<b.length;J++){let P=_[J],z=b[J];P!==null&&z!==void 0&&z.update(P,W,c||o)}ie&&ie(F,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let K=new hm;K.setAnimationLoop(N),this.setAnimationLoop=function(F){ie=F},this.dispose=function(){}}},ur=new jn,rM=new Fe;Ul=class{constructor(e={}){let{canvas:t=ux(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,d=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Ds,this.toneMappingExposure=1;let _=this,A=!1,S=0,w=0,R=null,y=-1,v=null,E=new Qe,I=new Qe,U=null,H=new be(0),$=0,j=t.width,q=t.height,G=1,O=null,se=null,ie=new Qe(0,0,j,q),N=new Qe(0,0,j,q),K=!1,F=new Ki,W=!1,J=!1,P=new Fe,z=new Fe,V=new L,k=new Qe,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ge(){return R===null?G:1}let B=n;function je(C,Y){return t.getContext(C,Y)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ve,!1),B===null){let Y="webgl2";if(B=je(Y,C),B===null)throw je(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ee,Ue,Se,Je,Ne,D,T,Q,ce,ue,ae,Pe,_e,we,it,fe,Te,Be,ke,Ae,tt,qe,St,X;function xe(){Ee=new Sv(B),Ee.init(),qe=new tM(B,Ee),Ue=new xv(B,Ee,e,qe),Se=new $y(B,Ee),Ue.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),Je=new Av(B),Ne=new zy,D=new eM(B,Ee,Se,Ne,Ue,qe,Je),T=new vv(_),Q=new bv(_),ce=new Dx(B),St=new mv(B,ce),ue=new wv(B,ce,Je,St),ae=new Rv(B,ue,ce,Je),ke=new Ev(B,Ue,D),fe=new _v(Ne),Pe=new By(_,T,Q,Ee,Ue,St,fe),_e=new oM(_,Ne),we=new Vy,it=new Yy(Ee),Be=new pv(_,T,Q,Se,ae,p,l),Te=new jy(_,ae,Ue),X=new aM(B,Je,Ue,Se),Ae=new gv(B,Ee,Je),tt=new Tv(B,Ee,Je),Je.programs=Pe.programs,_.capabilities=Ue,_.extensions=Ee,_.properties=Ne,_.renderLists=we,_.shadowMap=Te,_.state=Se,_.info=Je}xe();let re=new Au(_,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let C=Ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(j,q,!1))},this.getSize=function(C){return C.set(j,q)},this.setSize=function(C,Y,te=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=C,q=Y,t.width=Math.floor(C*G),t.height=Math.floor(Y*G),te===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(j*G,q*G).floor()},this.setDrawingBufferSize=function(C,Y,te){j=C,q=Y,G=te,t.width=Math.floor(C*te),t.height=Math.floor(Y*te),this.setViewport(0,0,C,Y)},this.getCurrentViewport=function(C){return C.copy(E)},this.getViewport=function(C){return C.copy(ie)},this.setViewport=function(C,Y,te,ne){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,Y,te,ne),Se.viewport(E.copy(ie).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(N)},this.setScissor=function(C,Y,te,ne){C.isVector4?N.set(C.x,C.y,C.z,C.w):N.set(C,Y,te,ne),Se.scissor(I.copy(N).multiplyScalar(G).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(C){Se.setScissorTest(K=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){se=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(C=!0,Y=!0,te=!0){let ne=0;if(C){let Z=!1;if(R!==null){let de=R.texture.format;Z=de===Qu||de===$u||de===Ju}if(Z){let de=R.texture.type,ye=de===Yi||de===Zi||de===ua||de===co||de===Zu||de===Ku,Re=Be.getClearColor(),Ce=Be.getClearAlpha(),Ve=Re.r,Ge=Re.g,Ie=Re.b;ye?(x[0]=Ve,x[1]=Ge,x[2]=Ie,x[3]=Ce,B.clearBufferuiv(B.COLOR,0,x)):(g[0]=Ve,g[1]=Ge,g[2]=Ie,g[3]=Ce,B.clearBufferiv(B.COLOR,0,g))}else ne|=B.COLOR_BUFFER_BIT}Y&&(ne|=B.DEPTH_BUFFER_BIT),te&&(ne|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),we.dispose(),it.dispose(),Ne.dispose(),T.dispose(),Q.dispose(),ae.dispose(),St.dispose(),X.dispose(),Pe.dispose(),re.dispose(),re.removeEventListener("sessionstart",yd),re.removeEventListener("sessionend",Md),rr.stop()};function he(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=Je.autoReset,Y=Te.enabled,te=Te.autoUpdate,ne=Te.needsUpdate,Z=Te.type;xe(),Je.autoReset=C,Te.enabled=Y,Te.autoUpdate=te,Te.needsUpdate=ne,Te.type=Z}function ve(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function He(C){let Y=C.target;Y.removeEventListener("dispose",He),Bt(Y)}function Bt(C){hn(C),Ne.remove(C)}function hn(C){let Y=Ne.get(C).programs;Y!==void 0&&(Y.forEach(function(te){Pe.releaseProgram(te)}),C.isShaderMaterial&&Pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,te,ne,Z,de){Y===null&&(Y=ee);let ye=Z.isMesh&&Z.matrixWorld.determinant()<0,Re=ig(C,Y,te,ne,Z);Se.setMaterial(ne,ye);let Ce=te.index,Ve=1;if(ne.wireframe===!0){if(Ce=ue.getWireframeAttribute(te),Ce===void 0)return;Ve=2}let Ge=te.drawRange,Ie=te.attributes.position,rt=Ge.start*Ve,wt=(Ge.start+Ge.count)*Ve;de!==null&&(rt=Math.max(rt,de.start*Ve),wt=Math.min(wt,(de.start+de.count)*Ve)),Ce!==null?(rt=Math.max(rt,0),wt=Math.min(wt,Ce.count)):Ie!=null&&(rt=Math.max(rt,0),wt=Math.min(wt,Ie.count));let At=wt-rt;if(At<0||At===1/0)return;St.setup(Z,ne,Re,te,Ce);let En,at=Ae;if(Ce!==null&&(En=ce.get(Ce),at=tt,at.setIndex(En)),Z.isMesh)ne.wireframe===!0?(Se.setLineWidth(ne.wireframeLinewidth*ge()),at.setMode(B.LINES)):at.setMode(B.TRIANGLES);else if(Z.isLine){let Le=ne.linewidth;Le===void 0&&(Le=1),Se.setLineWidth(Le*ge()),Z.isLineSegments?at.setMode(B.LINES):Z.isLineLoop?at.setMode(B.LINE_LOOP):at.setMode(B.LINE_STRIP)}else Z.isPoints?at.setMode(B.POINTS):Z.isSprite&&at.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)at.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))at.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Le=Z._multiDrawStarts,Fi=Z._multiDrawCounts,lt=Z._multiDrawCount,si=Ce?ce.get(Ce).bytesPerElement:1,Nr=Ne.get(ne).currentProgram.getUniforms();for(let Un=0;Un<lt;Un++)Nr.setValue(B,"_gl_DrawID",Un),at.render(Le[Un]/si,Fi[Un])}else if(Z.isInstancedMesh)at.renderInstances(rt,At,Z.count);else if(te.isInstancedBufferGeometry){let Le=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Fi=Math.min(te.instanceCount,Le);at.renderInstances(rt,At,Fi)}else at.render(rt,At)};function ut(C,Y,te){C.transparent===!0&&C.side===xt&&C.forceSinglePass===!1?(C.side=dn,C.needsUpdate=!0,Ha(C,Y,te),C.side=Si,C.needsUpdate=!0,Ha(C,Y,te),C.side=xt):Ha(C,Y,te)}this.compile=function(C,Y,te=null){te===null&&(te=C),d=it.get(te),d.init(Y),b.push(d),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),C!==te&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(d.pushLight(Z),Z.castShadow&&d.pushShadow(Z))}),d.setupLights();let ne=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let de=Z.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){let Re=de[ye];ut(Re,te,Z),ne.add(Re)}else ut(de,te,Z),ne.add(de)}),b.pop(),d=null,ne},this.compileAsync=function(C,Y,te=null){let ne=this.compile(C,Y,te);return new Promise(Z=>{function de(){if(ne.forEach(function(ye){Ne.get(ye).currentProgram.isReady()&&ne.delete(ye)}),ne.size===0){Z(C);return}setTimeout(de,10)}Ee.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ii=null;function Ni(C){ii&&ii(C)}function yd(){rr.stop()}function Md(){rr.start()}let rr=new hm;rr.setAnimationLoop(Ni),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(C){ii=C,re.setAnimationLoop(C),C===null?rr.stop():rr.start()},re.addEventListener("sessionstart",yd),re.addEventListener("sessionend",Md),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(Y),Y=re.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,Y,R),d=it.get(C,b.length),d.init(Y),b.push(d),z.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F.setFromProjectionMatrix(z),J=this.localClippingEnabled,W=fe.init(this.clippingPlanes,J),m=we.get(C,M.length),m.init(),M.push(m),re.enabled===!0&&re.isPresenting===!0){let de=_.xr.getDepthSensingMesh();de!==null&&Wc(de,Y,-1/0,_.sortObjects)}Wc(C,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,se),oe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,oe&&Be.addToRenderList(m,C),this.info.render.frame++,W===!0&&fe.beginShadows();let te=d.state.shadowsArray;Te.render(te,C,Y),W===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,Z=m.transmissive;if(d.setupLights(),Y.isArrayCamera){let de=Y.cameras;if(Z.length>0)for(let ye=0,Re=de.length;ye<Re;ye++){let Ce=de[ye];Sd(ne,Z,C,Ce)}oe&&Be.render(C);for(let ye=0,Re=de.length;ye<Re;ye++){let Ce=de[ye];bd(m,C,Ce,Ce.viewport)}}else Z.length>0&&Sd(ne,Z,C,Y),oe&&Be.render(C),bd(m,C,Y);R!==null&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,Y),St.resetDefaultState(),y=-1,v=null,b.pop(),b.length>0?(d=b[b.length-1],W===!0&&fe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Wc(C,Y,te,ne){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||F.intersectsSprite(C)){ne&&k.setFromMatrixPosition(C.matrixWorld).applyMatrix4(z);let ye=ae.update(C),Re=C.material;Re.visible&&m.push(C,ye,Re,te,k.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||F.intersectsObject(C))){let ye=ae.update(C),Re=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),k.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),k.copy(ye.boundingSphere.center)),k.applyMatrix4(C.matrixWorld).applyMatrix4(z)),Array.isArray(Re)){let Ce=ye.groups;for(let Ve=0,Ge=Ce.length;Ve<Ge;Ve++){let Ie=Ce[Ve],rt=Re[Ie.materialIndex];rt&&rt.visible&&m.push(C,ye,rt,te,k.z,Ie)}}else Re.visible&&m.push(C,ye,Re,te,k.z,null)}}let de=C.children;for(let ye=0,Re=de.length;ye<Re;ye++)Wc(de[ye],Y,te,ne)}function bd(C,Y,te,ne){let Z=C.opaque,de=C.transmissive,ye=C.transparent;d.setupLightsView(te),W===!0&&fe.setGlobalState(_.clippingPlanes,te),ne&&Se.viewport(E.copy(ne)),Z.length>0&&Va(Z,Y,te),de.length>0&&Va(de,Y,te),ye.length>0&&Va(ye,Y,te),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Sd(C,Y,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ne.id]===void 0&&(d.state.transmissionRenderTarget[ne.id]=new Rn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?_a:Yi,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let de=d.state.transmissionRenderTarget[ne.id],ye=ne.viewport||E;de.setSize(ye.z,ye.w);let Re=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(H),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Be.render(te);let Ce=_.toneMapping;_.toneMapping=Ds;let Ve=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),d.setupLightsView(ne),W===!0&&fe.setGlobalState(_.clippingPlanes,ne),Va(C,te,ne),D.updateMultisampleRenderTarget(de),D.updateRenderTargetMipmap(de),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ie=0,rt=Y.length;Ie<rt;Ie++){let wt=Y[Ie],At=wt.object,En=wt.geometry,at=wt.material,Le=wt.group;if(at.side===xt&&At.layers.test(ne.layers)){let Fi=at.side;at.side=dn,at.needsUpdate=!0,wd(At,te,ne,En,at,Le),at.side=Fi,at.needsUpdate=!0,Ge=!0}}Ge===!0&&(D.updateMultisampleRenderTarget(de),D.updateRenderTargetMipmap(de))}_.setRenderTarget(Re),_.setClearColor(H,$),Ve!==void 0&&(ne.viewport=Ve),_.toneMapping=Ce}function Va(C,Y,te){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,de=C.length;Z<de;Z++){let ye=C[Z],Re=ye.object,Ce=ye.geometry,Ve=ne===null?ye.material:ne,Ge=ye.group;Re.layers.test(te.layers)&&wd(Re,Y,te,Ce,Ve,Ge)}}function wd(C,Y,te,ne,Z,de){C.onBeforeRender(_,Y,te,ne,Z,de),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(_,Y,te,ne,C,de),Z.transparent===!0&&Z.side===xt&&Z.forceSinglePass===!1?(Z.side=dn,Z.needsUpdate=!0,_.renderBufferDirect(te,Y,ne,Z,C,de),Z.side=Si,Z.needsUpdate=!0,_.renderBufferDirect(te,Y,ne,Z,C,de),Z.side=xt):_.renderBufferDirect(te,Y,ne,Z,C,de),C.onAfterRender(_,Y,te,ne,Z,de)}function Ha(C,Y,te){Y.isScene!==!0&&(Y=ee);let ne=Ne.get(C),Z=d.state.lights,de=d.state.shadowsArray,ye=Z.state.version,Re=Pe.getParameters(C,Z.state,de,Y,te),Ce=Pe.getProgramCacheKey(Re),Ve=ne.programs;ne.environment=C.isMeshStandardMaterial?Y.environment:null,ne.fog=Y.fog,ne.envMap=(C.isMeshStandardMaterial?Q:T).get(C.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",He),Ve=new Map,ne.programs=Ve);let Ge=Ve.get(Ce);if(Ge!==void 0){if(ne.currentProgram===Ge&&ne.lightsStateVersion===ye)return Ad(C,Re),Ge}else Re.uniforms=Pe.getUniforms(C),C.onBeforeCompile(Re,_),Ge=Pe.acquireProgram(Re,Ce),Ve.set(Ce,Ge),ne.uniforms=Re.uniforms;let Ie=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ie.clippingPlanes=fe.uniform),Ad(C,Re),ne.needsLights=rg(C),ne.lightsStateVersion=ye,ne.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.lightProbe.value=Z.state.probe,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.directionalShadowMap.value=Z.state.directionalShadowMap,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotShadowMap.value=Z.state.spotShadowMap,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMap.value=Z.state.pointShadowMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),ne.currentProgram=Ge,ne.uniformsList=null,Ge}function Td(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=ro.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function Ad(C,Y){let te=Ne.get(C);te.outputColorSpace=Y.outputColorSpace,te.batching=Y.batching,te.batchingColor=Y.batchingColor,te.instancing=Y.instancing,te.instancingColor=Y.instancingColor,te.instancingMorph=Y.instancingMorph,te.skinning=Y.skinning,te.morphTargets=Y.morphTargets,te.morphNormals=Y.morphNormals,te.morphColors=Y.morphColors,te.morphTargetsCount=Y.morphTargetsCount,te.numClippingPlanes=Y.numClippingPlanes,te.numIntersection=Y.numClipIntersection,te.vertexAlphas=Y.vertexAlphas,te.vertexTangents=Y.vertexTangents,te.toneMapping=Y.toneMapping}function ig(C,Y,te,ne,Z){Y.isScene!==!0&&(Y=ee),D.resetTextureUnits();let de=Y.fog,ye=ne.isMeshStandardMaterial?Y.environment:null,Re=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gn,Ce=(ne.isMeshStandardMaterial?Q:T).get(ne.envMap||ye),Ve=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ge=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ie=!!te.morphAttributes.position,rt=!!te.morphAttributes.normal,wt=!!te.morphAttributes.color,At=Ds;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(At=_.toneMapping);let En=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,at=En!==void 0?En.length:0,Le=Ne.get(ne),Fi=d.state.lights;if(W===!0&&(J===!0||C!==v)){let qn=C===v&&ne.id===y;fe.setState(ne,C,qn)}let lt=!1;ne.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Fi.state.version||Le.outputColorSpace!==Re||Z.isBatchedMesh&&Le.batching===!1||!Z.isBatchedMesh&&Le.batching===!0||Z.isBatchedMesh&&Le.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Le.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Le.instancing===!1||!Z.isInstancedMesh&&Le.instancing===!0||Z.isSkinnedMesh&&Le.skinning===!1||!Z.isSkinnedMesh&&Le.skinning===!0||Z.isInstancedMesh&&Le.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Le.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Le.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Le.instancingMorph===!1&&Z.morphTexture!==null||Le.envMap!==Ce||ne.fog===!0&&Le.fog!==de||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==fe.numPlanes||Le.numIntersection!==fe.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==Ge||Le.morphTargets!==Ie||Le.morphNormals!==rt||Le.morphColors!==wt||Le.toneMapping!==At||Le.morphTargetsCount!==at)&&(lt=!0):(lt=!0,Le.__version=ne.version);let si=Le.currentProgram;lt===!0&&(si=Ha(ne,Y,Z));let Nr=!1,Un=!1,Go=!1,Et=si.getUniforms(),Mi=Le.uniforms;if(Se.useProgram(si.program)&&(Nr=!0,Un=!0,Go=!0),ne.id!==y&&(y=ne.id,Un=!0),Nr||v!==C){Se.buffers.depth.getReversed()?(P.copy(C.projectionMatrix),dx(P),px(P),Et.setValue(B,"projectionMatrix",P)):Et.setValue(B,"projectionMatrix",C.projectionMatrix),Et.setValue(B,"viewMatrix",C.matrixWorldInverse);let ys=Et.map.cameraPosition;ys!==void 0&&ys.setValue(B,V.setFromMatrixPosition(C.matrixWorld)),Ue.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Et.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Un=!0,Go=!0)}if(Z.isSkinnedMesh){Et.setOptional(B,Z,"bindMatrix"),Et.setOptional(B,Z,"bindMatrixInverse");let qn=Z.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Et.setValue(B,"boneTexture",qn.boneTexture,D))}Z.isBatchedMesh&&(Et.setOptional(B,Z,"batchingTexture"),Et.setValue(B,"batchingTexture",Z._matricesTexture,D),Et.setOptional(B,Z,"batchingIdTexture"),Et.setValue(B,"batchingIdTexture",Z._indirectTexture,D),Et.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Et.setValue(B,"batchingColorTexture",Z._colorsTexture,D));let Wo=te.morphAttributes;if((Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0)&&ke.update(Z,te,si),(Un||Le.receiveShadow!==Z.receiveShadow)&&(Le.receiveShadow=Z.receiveShadow,Et.setValue(B,"receiveShadow",Z.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Mi.envMap.value=Ce,Mi.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&Y.environment!==null&&(Mi.envMapIntensity.value=Y.environmentIntensity),Un&&(Et.setValue(B,"toneMappingExposure",_.toneMappingExposure),Le.needsLights&&sg(Mi,Go),de&&ne.fog===!0&&_e.refreshFogUniforms(Mi,de),_e.refreshMaterialUniforms(Mi,ne,G,q,d.state.transmissionRenderTarget[C.id]),ro.upload(B,Td(Le),Mi,D)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ro.upload(B,Td(Le),Mi,D),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Et.setValue(B,"center",Z.center),Et.setValue(B,"modelViewMatrix",Z.modelViewMatrix),Et.setValue(B,"normalMatrix",Z.normalMatrix),Et.setValue(B,"modelMatrix",Z.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let qn=ne.uniformsGroups;for(let ys=0,Ms=qn.length;ys<Ms;ys++){let Ed=qn[ys];X.update(Ed,si),X.bind(Ed,si)}}return si}function sg(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function rg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,Y,te){Ne.get(C.texture).__webglTexture=Y,Ne.get(C.depthTexture).__webglTexture=te;let ne=Ne.get(C);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Y){let te=Ne.get(C);te.__webglFramebuffer=Y,te.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,te=0){R=C,S=Y,w=te;let ne=!0,Z=null,de=!1,ye=!1;if(C){let Ce=Ne.get(C);if(Ce.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(B.FRAMEBUFFER,null),ne=!1;else if(Ce.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Ce.__hasExternalTextures)D.rebindTextures(C,Ne.get(C.texture).__webglTexture,Ne.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ie=C.depthTexture;if(Ce.__boundDepthTexture!==Ie){if(Ie!==null&&Ne.has(Ie)&&(C.width!==Ie.image.width||C.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ye=!0);let Ge=Ne.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[Y])?Z=Ge[Y][te]:Z=Ge[Y],de=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?Z=Ne.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?Z=Ge[te]:Z=Ge,E.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else E.copy(ie).multiplyScalar(G).floor(),I.copy(N).multiplyScalar(G).floor(),U=K;if(Se.bindFramebuffer(B.FRAMEBUFFER,Z)&&ne&&Se.drawBuffers(C,Z),Se.viewport(E),Se.scissor(I),Se.setScissorTest(U),de){let Ce=Ne.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ce.__webglTexture,te)}else if(ye){let Ce=Ne.get(C.texture),Ve=Y||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,te||0,Ve)}y=-1},this.readRenderTargetPixels=function(C,Y,te,ne,Z,de,ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Re=Re[ye]),Re){Se.bindFramebuffer(B.FRAMEBUFFER,Re);try{let Ce=C.texture,Ve=Ce.format,Ge=Ce.type;if(!Ue.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-Z&&B.readPixels(Y,te,ne,Z,qe.convert(Ve),qe.convert(Ge),de)}finally{let Ce=R!==null?Ne.get(R).__webglFramebuffer:null;Se.bindFramebuffer(B.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,Y,te,ne,Z,de,ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ne.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(Re=Re[ye]),Re){let Ce=C.texture,Ve=Ce.format,Ge=Ce.type;if(!Ue.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=C.width-ne&&te>=0&&te<=C.height-Z){Se.bindFramebuffer(B.FRAMEBUFFER,Re);let Ie=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.bufferData(B.PIXEL_PACK_BUFFER,de.byteLength,B.STREAM_READ),B.readPixels(Y,te,ne,Z,qe.convert(Ve),qe.convert(Ge),0);let rt=R!==null?Ne.get(R).__webglFramebuffer:null;Se.bindFramebuffer(B.FRAMEBUFFER,rt);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await fx(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ie),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,de),B.deleteBuffer(Ie),B.deleteSync(wt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Y=null,te=0){C.isTexture!==!0&&(na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1]);let ne=Math.pow(2,-te),Z=Math.floor(C.image.width*ne),de=Math.floor(C.image.height*ne),ye=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;D.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,ye,Re,Z,de),Se.unbindTexture()},this.copyTextureToTexture=function(C,Y,te=null,ne=null,Z=0){C.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,C=arguments[1],Y=arguments[2],Z=arguments[3]||0,te=null);let de,ye,Re,Ce,Ve,Ge,Ie,rt,wt,At=C.isCompressedTexture?C.mipmaps[Z]:C.image;te!==null?(de=te.max.x-te.min.x,ye=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,Ce=te.min.x,Ve=te.min.y,Ge=te.isBox3?te.min.z:0):(de=At.width,ye=At.height,Re=At.depth||1,Ce=0,Ve=0,Ge=0),ne!==null?(Ie=ne.x,rt=ne.y,wt=ne.z):(Ie=0,rt=0,wt=0);let En=qe.convert(Y.format),at=qe.convert(Y.type),Le;Y.isData3DTexture?(D.setTexture3D(Y,0),Le=B.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(D.setTexture2DArray(Y,0),Le=B.TEXTURE_2D_ARRAY):(D.setTexture2D(Y,0),Le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Y.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Y.unpackAlignment);let Fi=B.getParameter(B.UNPACK_ROW_LENGTH),lt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),si=B.getParameter(B.UNPACK_SKIP_PIXELS),Nr=B.getParameter(B.UNPACK_SKIP_ROWS),Un=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,At.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ce),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ve),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let Go=C.isDataArrayTexture||C.isData3DTexture,Et=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Mi=Ne.get(C),Wo=Ne.get(Y),qn=Ne.get(Mi.__renderTarget),ys=Ne.get(Wo.__renderTarget);Se.bindFramebuffer(B.READ_FRAMEBUFFER,qn.__webglFramebuffer),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let Ms=0;Ms<Re;Ms++)Go&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(C).__webglTexture,Z,Ge+Ms),C.isDepthTexture?(Et&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(Y).__webglTexture,Z,wt+Ms),B.blitFramebuffer(Ce,Ve,de,ye,Ie,rt,de,ye,B.DEPTH_BUFFER_BIT,B.NEAREST)):Et?B.copyTexSubImage3D(Le,Z,Ie,rt,wt+Ms,Ce,Ve,de,ye):B.copyTexSubImage2D(Le,Z,Ie,rt,wt+Ms,Ce,Ve,de,ye);Se.bindFramebuffer(B.READ_FRAMEBUFFER,null),Se.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Et?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Le,Z,Ie,rt,wt,de,ye,Re,En,at,At.data):Y.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,Z,Ie,rt,wt,de,ye,Re,En,At.data):B.texSubImage3D(Le,Z,Ie,rt,wt,de,ye,Re,En,at,At):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Z,Ie,rt,de,ye,En,at,At.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Z,Ie,rt,At.width,At.height,En,At.data):B.texSubImage2D(B.TEXTURE_2D,Z,Ie,rt,de,ye,En,at,At);B.pixelStorei(B.UNPACK_ROW_LENGTH,Fi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,si),B.pixelStorei(B.UNPACK_SKIP_ROWS,Nr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Un),Z===0&&Y.generateMipmaps&&B.generateMipmap(Le),Se.unbindTexture()},this.copyTextureToTexture3D=function(C,Y,te=null,ne=null,Z=0){return C.isTexture!==!0&&(na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,C=arguments[2],Y=arguments[3],Z=arguments[4]||0),na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Y,te,ne,Z)},this.initRenderTarget=function(C){Ne.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Se.unbindTexture()},this.resetState=function(){S=0,w=0,R=null,Se.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}},Nl=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},_o=class extends nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new L,mr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fs=class extends mn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ko=new L,Jr=new L,$r=new L,Qr=new pe,jo=new pe,mm=new Fe,cl=new L,Jo=new L,hl=new L,Rp=new pe,_h=new pe,Cp=new pe,ji=class extends nt{constructor(e=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vo(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new mr(n,3,0,!1)),jr.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),mm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ul(cl.set(-.5,-.5,0),$r,o,Jr,s,r),ul(Jo.set(.5,-.5,0),$r,o,Jr,s,r),ul(hl.set(.5,.5,0),$r,o,Jr,s,r),Rp.set(0,0),_h.set(1,0),Cp.set(1,1);let a=e.ray.intersectTriangle(cl,Jo,hl,!1,Ko);if(a===null&&(ul(Jo.set(-.5,.5,0),$r,o,Jr,s,r),_h.set(0,1),a=e.ray.intersectTriangle(cl,hl,Jo,!1,Ko),a===null))return;let l=e.ray.origin.distanceTo(Ko);l<e.near||l>e.far||t.push({distance:l,point:Ko.clone(),uv:Cs.getInterpolation(Ko,cl,Jo,hl,Rp,_h,Cp,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Ip=new L,Pp=new Qe,Lp=new Qe,lM=new L,Dp=new Fe,fl=new L,vh=new yn,Up=new Fe,yh=new mo,Fl=class extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pd,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fl),this.boundingBox.expandByPoint(fl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fl),this.boundingSphere.expandByPoint(fl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vh.copy(this.boundingSphere),vh.applyMatrix4(s),e.ray.intersectsSphere(vh)!==!1&&(Up.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Up),!(this.boundingBox!==null&&yh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Og?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pp.fromBufferAttribute(s.attributes.skinIndex,e),Lp.fromBufferAttribute(s.attributes.skinWeight,e),Ip.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Pp.getComponent(r);Dp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(lM.copy(Ip).applyMatrix4(Dp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},da=class extends nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Os=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Np=new Fe,cM=new Fe,Ol=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:cM;Np.multiplyMatrices(a,t[r]),Np.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Os(t,e,e,Kn,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new da),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ji=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new Fe,Fp=new Fe,dl=[],Op=new on,hM=new Fe,$o=new Ze,Qo=new yn,Mn=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),Op.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(Op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),Qo.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(Qo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(n),e.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,eo),Fp.multiplyMatrices(n,eo),$o.matrixWorld=Fp,$o.raycast(e,dl);for(let o=0,a=dl.length;o<a;o++){let l=dl[o];l.instanceId=r,l.object=this,t.push(l)}dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Os(new Float32Array(s*this.count),s,this.count,ju,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},pa=class extends mn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bl=new L,zl=new L,Bp=new Fe,ea=new mo,pl=new yn,Mh=new L,zp=new L,yo=class extends nt{constructor(e=new ot,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Bl.fromBufferAttribute(t,s-1),zl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(zl);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,e.ray.intersectsSphere(pl)===!1)return;Bp.copy(s).invert(),ea.copy(e.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=c){let d=h.getX(g),M=h.getX(g+1),b=ml(this,e,ea,l,d,M);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(p),d=ml(this,e,ea,l,g,m);d&&t.push(d)}}else{let p=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=c){let d=ml(this,e,ea,l,g,g+1);d&&t.push(d)}if(this.isLineLoop){let g=ml(this,e,ea,l,x-1,p);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};kp=new L,Vp=new L,kl=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kp.fromBufferAttribute(t,s),Vp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kp.distanceTo(Vp);e.setAttribute("lineDistance",new Oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vl=class extends yo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$i=class extends mn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hp=new Fe,Eu=new mo,gl=new yn,xl=new L,wi=class extends nt{constructor(e=new ot,t=new $i){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;Hp.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=f,g=p;x<g;x++){let m=c.getX(x);xl.fromBufferAttribute(u,m),Gp(xl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p;x<g;x++)xl.fromBufferAttribute(u,x),Gp(xl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Hl=class extends nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new L,s=[],r=[],o=[],a=new L,l=new Fe;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Kt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Kt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gl=class extends fi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ru=class extends Gl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};_l=new L,bh=new nf,Sh=new nf,wh=new nf,ma=class extends fi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(_l.subVectors(s[0],s[1]).add(s[0]),c=_l);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_l.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_l),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),bh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,g,m),Sh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,g,m),wh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),wh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(bh.calc(l),Sh.calc(l),wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Cu=class extends fi{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends fi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,s.x,r.x,o.x,a.x),ca(e,s.y,r.y,o.y,a.y),ca(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pu=class extends fi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lu=class extends fi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Du=class extends fi{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends fi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uu=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Wp(a,l.x,c.x,h.x,u.x),Wp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},_M=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:ma,CubicBezierCurve:Cu,CubicBezierCurve3:Iu,EllipseCurve:Gl,LineCurve:Pu,LineCurve3:Lu,QuadraticBezierCurve:Du,QuadraticBezierCurve3:Wl,SplineCurve:Uu}),Ti=class i extends ot{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Kt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new pe,p=new L,x=new L,g=new L,m=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let M=0;M<=t;M++){let b=n+M*h*s,_=Math.sin(b),A=Math.cos(b);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*A,o.push(u.x,u.y,u.z),f.x=M/t,f.y=S/(e.length-1),a.push(f.x,f.y);let w=l[3*S+0]*_,R=l[3*S+1],y=l[3*S+0]*A;c.push(w,R,y)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let _=b+M*e.length,A=_,S=_+e.length,w=_+e.length+1,R=_+1;r.push(A,S,R),r.push(w,R,S)}this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("uv",new Oe(a,2)),this.setAttribute("normal",new Oe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Mo=class i extends ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Oe(o,3)),this.setAttribute("normal",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zn=class i extends ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,g=[],m=n/2,d=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function M(){let _=new L,A=new L,S=0,w=(t-e)/n;for(let R=0;R<=r;R++){let y=[],v=R/r,E=v*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,H=U*l+a,$=Math.sin(H),j=Math.cos(H);A.x=E*$,A.y=-v*n+m,A.z=E*j,u.push(A.x,A.y,A.z),_.set($,w,j).normalize(),f.push(_.x,_.y,_.z),p.push(U,1-v),y.push(x++)}g.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){let v=g[y][R],E=g[y+1][R],I=g[y+1][R+1],U=g[y][R+1];(e>0||y!==0)&&(h.push(v,E,U),S+=3),(t>0||y!==r-1)&&(h.push(E,I,U),S+=3)}c.addGroup(d,S,0),d+=S}function b(_){let A=x,S=new pe,w=new L,R=0,y=_===!0?e:t,v=_===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),x++;let E=x;for(let I=0;I<=s;I++){let H=I/s*l+a,$=Math.cos(H),j=Math.sin(H);w.x=y*j,w.y=m*v,w.z=y*$,u.push(w.x,w.y,w.z),f.push(0,v,0),S.x=$*.5+.5,S.y=j*.5*v+.5,p.push(S.x,S.y),x++}for(let I=0;I<s;I++){let U=A+I,H=E+I;_===!0?h.push(H,H+1,U):h.push(H+1,H,U),R+=3}c.addGroup(d,R,_===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xl=class i extends ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new L,_=new L,A=new L;for(let S=0;S<t.length;S+=3)p(t[S+0],b),p(t[S+1],_),p(t[S+2],A),l(b,_,A,M)}function l(M,b,_,A){let S=A+1,w=[];for(let R=0;R<=S;R++){w[R]=[];let y=M.clone().lerp(_,R/S),v=b.clone().lerp(_,R/S),E=S-R;for(let I=0;I<=E;I++)I===0&&R===S?w[R][I]=y:w[R][I]=y.clone().lerp(v,I/E)}for(let R=0;R<S;R++)for(let y=0;y<2*(S-R)-1;y++){let v=Math.floor(y/2);y%2===0?(f(w[R][v+1]),f(w[R+1][v]),f(w[R][v])):(f(w[R][v+1]),f(w[R+1][v+1]),f(w[R+1][v]))}}function c(M){let b=new L;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let M=new L;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=m(M)/2/Math.PI+.5,A=d(M)/Math.PI+.5;o.push(_,1-A)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],A=o[M+4],S=Math.max(b,_,A),w=Math.min(b,_,A);S>.9&&w<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function p(M,b){let _=M*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function x(){let M=new L,b=new L,_=new L,A=new L,S=new pe,w=new pe,R=new pe;for(let y=0,v=0;y<r.length;y+=9,v+=6){M.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),S.set(o[v+0],o[v+1]),w.set(o[v+2],o[v+3]),R.set(o[v+4],o[v+5]),A.copy(M).add(b).add(_).divideScalar(3);let E=m(A);g(S,v+0,M,E),g(w,v+2,b,E),g(R,v+4,_,E)}}function g(M,b,_,A){A<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ql=class i extends Xl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yl=class i extends Xl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},bn=class i extends ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,p=[],x=[],g=[],m=[];for(let d=0;d<=n;d++){let M=[],b=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let S=A/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+b*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(S+_,1-b),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let b=h[d][M+1],_=h[d][M],A=h[d+1][M],S=h[d+1][M+1];(d!==0||o>0)&&p.push(b,_,S),(d!==n-1||l<Math.PI)&&p.push(_,A,S)}this.setIndex(p),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(g,3)),this.setAttribute("uv",new Oe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bs=class i extends ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let g=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let g=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,M=(s+1)*p+x;o.push(g,m,M),o.push(m,d,M)}this.setIndex(o),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(l,3)),this.setAttribute("uv",new Oe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Zl=class i extends ot{constructor(e=new Wl(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new pe,h=new L,u=[],f=[],p=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Oe(u,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(p,2));function g(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),M(),d()}function m(b){h=e.getPointAt(b/t,h);let _=o.normals[b],A=o.binormals[b];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,R=Math.sin(w),y=-Math.cos(w);l.x=y*_.x+R*A.x,l.y=y*_.y+R*A.y,l.z=y*_.z+R*A.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=t;b++)for(let _=1;_<=s;_++){let A=(s+1)*(b-1)+(_-1),S=(s+1)*b+(_-1),w=(s+1)*b+_,R=(s+1)*(b-1)+_;x.push(A,S,R),x.push(S,w,R)}}function M(){for(let b=0;b<=t;b++)for(let _=0;_<=s;_++)c.x=b/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _M[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},bo=class extends mn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends bo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Qi=class extends mn{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new be(16777215),this.specular=new be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vt=class extends mn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nu=class extends zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ld,endingEnd:Ld}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dd:r=e,a=2*t-n;break;case Ud:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dd:o=e,l=2*n-t;break;case Ud:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,d=-f*m+2*f*g-f*x,M=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,b=(-1-p)*m+(1.5+p)*g+.5*x,_=p*m-p*g;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+M*o[c+A]+b*o[l+A]+_*o[u+A];return r}},Fu=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ou=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return Xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&vM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let g=t[u+x];if(g!==t[f+x]||g!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=fo;ks=class extends Jn{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=uo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;Kl=class extends Jn{};Kl.prototype.ValueTypeName="color";es=class extends Jn{};es.prototype.ValueTypeName="number";Bu=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ts=class extends Jn{InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;Vs=class extends Jn{constructor(e,t,n){super(e,t,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=uo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;ns=class extends Jn{};ns.prototype.ValueTypeName="vector";jl=class{constructor(e="",t=-1,n=[],s=Bg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=yM(l);l=Xp(l,1,h),c=Xp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new es(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,p,x,g){if(p.length!==0){let m=[],d=[];gm(p,m,d,x),m.length!==0&&g.push(new u(f,m,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},x;for(x=0;x<f.length;x++)if(f[x].morphTargets)for(let g=0;g<f[x].morphTargets.length;g++)p[f[x].morphTargets[g]]=-1;for(let g in p){let m=[],d=[];for(let M=0;M!==f[x].morphTargets.length;++M){let b=f[x];m.push(b.time),d.push(b.morphTarget===g?1:0)}s.push(new es(".morphTargetInfluence["+g+"]",m,d))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(ns,p+".position",f,"pos",s),n(ts,p+".quaternion",f,"rot",s),n(ns,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Is={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},zu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},SM=new zu,is=class{constructor(e){this.manager=e!==void 0?e:SM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";Hi={},ku=class extends Error{constructor(e,t){super(e),this.response=t}},ga=class extends is{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Is.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,x=p!==0,g=0,m=new ReadableStream({start(d){M();function M(){u.read().then(({done:b,value:_})=>{if(b)d.close();else{g+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:p});for(let S=0,w=h.length;S<w;S++){let R=h[S];R.onProgress&&R.onProgress(A)}d.enqueue(_),M()}},b=>{d.error(b)})}}});return new Response(m)}else throw new ku(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Is.add(e,c);let h=Hi[e];delete Hi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let u=0,f=h.length;u<f;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Vu=class extends is{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Is.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=fa("img");function l(){h(),Is.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Jl=class extends is{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new Vu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},So=class extends nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$l=class extends So{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Th=new Fe,qp=new L,Yp=new L,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(qp),Yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yp),t.updateMatrixWorld(),Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hu=class extends xa{constructor(){super(new kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=po*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ql=class extends So{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nt.DEFAULT_UP),this.updateMatrix(),this.target=new nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Zp=new Fe,ta=new L,Ah=new L,Gu=class extends xa{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(ta),Ah.copy(n.position),Ah.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ah),n.updateMatrixWorld(),s.makeTranslation(-ta.x,-ta.y,-ta.z),Zp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zp)}},ss=class extends So{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wu=class extends xa{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nt.DEFAULT_UP),this.updateMatrix(),this.target=new nt,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ec=class extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Is.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Is.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Is.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Is.add(e,l),r.manager.itemStart(e)}},sf="\\[\\]\\.:\\/",wM=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",TM="[^"+sf.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",rf),EM=/(WCOD+)?/.source.replace("WCOD",TM),RM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),CM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),IM=new RegExp("^"+AM+EM+RM+CM+"$"),PM=["material","materials","bones","map"],Xu=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wM,"")}static parseTrackName(e){let t=IM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);PM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Xu;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Bb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function rs(i,e=0){return Math.abs(e)>=19.36?6:Math.min(6,Math.max(0,(i-22)/2))+Math.min(6,Math.max(0,(i-38)/2))}function cc(i,e){let t=Math.abs(i);return e>=59.9?e<74.03&&Math.abs(i-gr(e))<1.19:e<-27.4?!1:e>50.34?t<6.36:t<2.38&&e>20.76||e>=34.38&&e<=37.62&&t<19.5?!0:t>=19.36&&t<26.12&&e>31.22&&e<40.76?!(i>20.64&&i<25.36&&Math.abs(e-36)<2.39):e>20.76?!1:e<-22.68&&e>-26.8&&t<5.02?Math.abs(t-3.55)>.61||Math.min(Math.abs(e+23),Math.abs(e+26))>.63:t<(e>19.19||e<-20.77?1.88:2.19)}function xm(i,e,t){let n=Math.max(1,Math.ceil(Math.hypot(e,t)/.15));for(let s=0;s<n;s++){cc(i.x+e/n,i.z)&&(i.x+=e/n);let r=i.z+t/n,o=i.x+gr(r)-gr(i.z);cc(o,r)&&(i.x=o,i.z=r)}i.y=rs(i.z,i.x)}var Ao,gr,ya=Ft(()=>{Ao=(i,e=0)=>Math.abs(e)<19.36&&(i>22&&i<34||i>38&&i<50),gr=i=>i<60?0:1.35*Math.sin((i-60)*Math.PI/7.2)});function DM(i,e){if(vm(i)>=19.36)return 6;let t=n=>of(Math.ceil((e-n)*3),0,36)/6;return t(22)+t(38)}function hc(i=0){let e=()=>({x:0,y:0,z:0,pitch:0,stance:!1,wx:0,wz:0,wy:0});return{feet:[e(),e()],phase:i%1,weight:0,run:0,lift:0,shift:0,swing:0,land:!1}}function uc(i,e,t,n,s,r){let o=i.x===void 0,a=o?0:e.x-i.x,l=o?0:e.z-i.z,c=_m(a,l),h=o||c>Math.max(.8,r*7),u=r>0&&!h?c/r:0,f=h?0:vm(LM(t-i.yaw)),p=Ao(e.z,e.x),x=p?(u>1.85?2:1)/3:of(.312*n+u*.108,.31,.88),g=u>.045||f>.008,m=i.phase;i.phase=(m+(h?0:(c+.134*f)/(2*x)))%1,i.weight=h?0:Ro(i.weight,g?1:0,g?22:13,r),i.run=Ro(i.run,Rt.smoothstep(u,2.95,4.6),10,r),i.land=!1;let d=xr(t),M=Gs(t),b=.56-.17*i.run;for(let _=0;_<2;_++){let A=i.feet[_],S=_?1:-1,w=(i.phase+_*.5)%1,R=of((w-b)/(1-b),0,1),y=Gs(Eo*R),v=S*.088*n,E=x*b,I=w<b?E-2*x*w:-E*xr(Eo*R),U=s*I*i.weight,H=e.x+d*v+M*U,$=e.z-M*v+d*U,j=w<b&&g&&!h;if(j&&!A.stance&&i.weight>.3&&(i.land=!0),!j||!A.stance||_m(A.wx-H,A.wz-$)>.23){let q=h||g?1:1-ym(-16*r);A.wx+=(H-A.wx)*q,A.wz+=($-A.wz)*q,A.wy=DM(A.wx,A.wz)}A.stance=j,A.x=((A.wx-e.x)*d-(A.wz-e.z)*M)/n,A.z=((A.wx-e.x)*M+(A.wz-e.z)*d)/n,A.y=(A.wy-e.y)/n+y*(p?.168:.084+.11*i.run)*i.weight,A.pitch=s*(.33*Gs(2*Eo*R)+.085*y)*i.weight}return i.swing=xr(2*Eo*i.phase)*i.weight,i.shift=-.025*Gs(2*Eo*i.phase)*i.weight,i.lift=(.013+.017*i.run)*(1-xr(4*Eo*i.phase))*i.weight+(p?.075:0),i.x=e.x,i.z=e.z,i.yaw=t,i}function fc(){let i=[[.069,-.484],[.081,-.478],[.089,-.462],[.086,-.432],[.086,-.38],[.088,-.32],[.087,-.29],[.085,-.265],[.082,-.243],[.082,-.213],[.087,-.175],[.091,-.132],[.094,-.08],[.094,-.035],[.087,0],[.071,.031],[.042,.055],[.001,.061]],e=new Ti(i.map(([n,s])=>new pe(n,s)),28),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=Math.atan2(o,s),l=Rt.smoothstep(-r,.1,.48),c=1+.048*Gs(7*a+5*r)+.021*xr(12*a-8*r);t.setXYZ(n,s*c,r+.004*Gs(a*6)*l,o*c*(1.05+l*.49)-.016*l)}return e.computeVertexNormals(),e}function dc(i,e){let t=i.clone();return t.side=xt,t.customProgramCacheKey=()=>e?"sleeveSolo":"sleeveCrowd",t.onBeforeCompile=n=>{e&&(n.uniforms.elbow=e),n.vertexShader=(e?"uniform float elbow;":"attribute float elbow;")+`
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
  `)},t}function pc(i,e,t){i.position.set(0,-.26-.235*xr(e),-.235*Gs(e)),i.rotation.set(e+t,0,.32*t)}var Gs,xr,Eo,vm,_m,ym,of,Ro,LM,af=Ft(()=>{$t();ya();({sin:Gs,cos:xr,PI:Eo,abs:vm,hypot:_m,exp:ym}=Math),of=Rt.clamp,Ro=(i,e,t,n)=>i+(e-i)*(1-ym(-t*n)),LM=i=>Math.atan2(Gs(i),xr(i))});function gc(i,e=!1){let t=[],n=[],s=[],r=[[.33,.007],[.294,.045],[.22,.079],[.08,.092],[-.056,.076],[-.19,.039],[-.258,.018]];for(let f=0;f<r.length;f++){let[p,x]=r[f];for(let g=0;g<=16;g++){let m=Math.PI*g/8,d=t.length/3;t.push(p,Math.cos(m)*x,.78*Math.sin(m)*x),s.push(f/7,g/16),g&&f&&n.push(d-18,d-1,d,d-18,d,d-17)}}function o(f){let p=t.length/3;for(let x of f)t.push(...x),s.push(.95,.5);for(let x=2;x<f.length;x++)n.push(p,p+x-1,p+x)}for(let f of[-1,1])o([[-.231,0,0],[-.37,.096*f,.01],[-.35,.053*f,.002],[-.31,0,-.01]]),o([[.18,-.01,f*.05],[.093,-.043,.145*f],[.028,-.03,f*.152],[.055,-.018,f*.063]]);o([[.1,.086,0],[-.07,.123,0],[-.18,.045,0]]);let a=new ot;a.setIndex(n),a.setAttribute("position",new Oe(t,3)),a.setAttribute("uv",new Oe(s,2));let l={value:0},c=new _t({defines:e?{TANK:1}:{},side:xt,uniforms:{time:l},vertexShader:`uniform float time;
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
   }`}),h=new Mn(a,c,12),u=new nt;return h.frustumCulled=!1,i.add(h),f=>{l.value=f;for(let p=0;p<12;p++){if(e){let d=f*(.27+.034*(p%4))+p*2.4,M=2*d+p*.83;u.position.set(-3.22+.292*mc(M),1.092+.013*mc(f+p),12+1.239*mc(d)),u.rotation.set(.04*mc(p+f),Math.atan2(-1.239*Math.cos(d),.584*Math.cos(M)),0),u.scale.set(.25,.341,.37).multiplyScalar(.79+p%5*.065),u.updateMatrix(),h.setMatrixAt(p,u.matrix);continue}let x=f*(.093+.008*(p%4))+p*2.4,g=-23-12*Math.floor(p/4)+4.35*Math.sin(x),m=29.77+.91*Math.cos(x)+.24*Math.sin(p*45);u.position.set(g,3.76+.072*Math.sin(x*3+p),m),u.rotation.set(.07*Math.sin(f+p),Math.atan2(.91*Math.sin(x),4.35*Math.cos(x)),0),u.scale.setScalar(.61+p%4*.122),u.updateMatrix(),h.setMatrixAt(p,u.matrix)}h.instanceMatrix.needsUpdate=!0}}var mc,lf=Ft(()=>{$t();({sin:mc}=Math)});function $n(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ma.copy(e),Ma[n]=0,Ma.normalize();let c=.5*o/(o+a),h=1-Ma.angleTo(i)/l;return Math.sign(Ma[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ma,xc,Mm=Ft(()=>{$t();Ma=new L;xc=class extends an{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,c=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,x=new L,g=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),f[d+0]=$n(x,l,"z","y",r,n),f[d+1]=1-$n(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[d+0]=1-$n(x,l,"z","y",r,n),f[d+1]=1-$n(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[d+0]=1-$n(x,l,"x","z",r,e),f[d+1]=$n(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[d+0]=1-$n(x,l,"x","z",r,e),f[d+1]=1-$n(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[d+0]=1-$n(x,l,"x","y",r,e),f[d+1]=1-$n(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[d+0]=$n(x,l,"x","y",r,e),f[d+1]=1-$n(x,l,"y","x",r,t);break}}}});function Sm(i){let e=new Ze(new bn(208,60,40),new _t({side:dn,depthWrite:!1,uniforms:{field:{value:wn},clock:Ai,dusk:os},vertexShader:`varying vec3 dir;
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
  }`}));e.renderOrder=-20,i.add(e);for(let t=0;t<3;t++){let s=new Wt(1,1,1536,5),r=s.attributes.position;for(let a=0;a<=1536;a++){let l=a/1536*Math.PI*2,c=16+t*4+5*Math.sin(l*6+t)+2*Math.sin(15*l+5*t)+1.1*Math.sin(42*l)+.5*Math.cos(131*l)+Ws()*.85;for(let h=0;h<=5;h++){let u=119+16*t-6*h+3*Math.sin(29*l);r.setX(h*1537+a,Math.sin(l)*u),r.setY(h*1537+a,c-(c+8)*h/5),r.setZ(h*1537+a,Math.cos(l)*u)}}let o=new Ze(s,new _t({side:xt,uniforms:{dusk:os,id:{value:t}},vertexShader:"varying float altitude;void main(){altitude=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float altitude; uniform float id,dusk;
    void main(){
     float haze=.12+id*.29+.23*(1.-smoothstep(1.,24.,altitude));
     vec3 rgb=mix(vec3(.051,.042,.109),vec3(.67,.19,.217),haze);
     gl_FragColor=vec4(mix(rgb,vec3(.012,.018,.061)+.04*haze,dusk),1.);
     #include <colorspace_fragment>
    }`}));o.layers.enable(1),o.layers.enable(2),i.add(o)}return e}function wm(){let i=[],e=[];function t(r,o,a,l){i.push(r,o,a),e.push(l*.82,l,l*.87)}for(let r=0;r<58;r++){let o=r*2.39996,a=Math.sqrt(Ws()),l=a*Math.sin(o),c=a*Math.cos(o),h=(Ws()-.43)*1.25*Math.sqrt(1-a*a),u=.045+.067*Ws(),f=.14+Ws()*.24,p=Math.sin(o)*f,x=Math.cos(o)*f,g=Math.cos(o)*u,m=-Math.sin(o)*u,d=(Ws()-.48)*.35,M=.59+.42*Ws()+.43*h;for(let b of[-1,1])t(l,h,c,M*.52),t(l+.48*p+b*g,h+d*.6+.048,c+.48*x+b*m,M),t(l+p,h+d,c+x,M*1.3)}let n=new ot;n.setAttribute("position",new Oe(i,3)),n.setAttribute("color",new Oe(e,3)),n.computeVertexNormals();let s=new Vt({side:xt,vertexColors:!0,emissive:397326});return s.onBeforeCompile=r=>{r.uniforms.wind=Ai,r.vertexShader=`uniform float wind;
`+r.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float gust=sin(anchor.x*.7+anchor.z*.33+wind*1.57);
   transformed.x+=.052*gust+.023*sin(wind*3.8+anchor.y+position.x*4.);
   transformed.y+=.033*sin(anchor.z+wind*2.3+position.z*4.);
  `)},[n,s]}var bm,Ws,Ai,os,cf,wn,ba=Ft(()=>{$t();bm=113,Ws=()=>(bm=bm*16807%2147483647)/2147483647,Ai={value:0},os={value:0},cf=new Uint8Array(256*256*4);for(let i=0;i<cf.length;i++)cf[i]=Ws()*256;wn=new Os(cf,256,256);wn.wrapS=wn.wrapT=tn;wn.magFilter=wn.minFilter=en;wn.needsUpdate=!0});function hf(i){let e=Xs(5518118,56);return e.customProgramCacheKey=()=>String(i),e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float line=exp(-135.*pow(abs(r.y-.74),2.))*(.32+.68*smoothstep(.2,.8,abs(r.x)));
   float pin=pow(max(0.,dot(r,normalize(vec3(-.21,.62,.78)))),90.);
   float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=vec3(1.,.82,.61)*(line*.69+pin+.23*fres)*${i.toFixed(2)};
   #include <opaque_fragment>
  `)},e}function Co(i,e=32){let t=new Ti(i.map(([n,s])=>new pe(n,s)),e);return t.computeVertexNormals(),t}function UM(i,e){return new Zl(new ma(i.map(t=>new L(...t))),i.length*3,e,6,!1)}function uf(i){let e=new bn(1,32,22),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+i*(Vn(s*12+r*7)*di(o*19)+Vn(r*18+s*21)*.48+di(o*39+r*29)*.24);t.setXYZ(n,a*s,a*r,a*o)}return e.computeVertexNormals(),e}function Em(i,e,t,n){let s=44,r=()=>(s=s*16807%2147483647)/2147483647,o=Xs(1249036,13),a=hf(.85),l=hf(.36),c=hf(.65),h=Xs(3284492,27,{bumpMap:wn,bumpScale:.0016}),u=Xs(7891317,36,{bumpMap:wn,bumpScale:.003}),f=new an,p=new xc(1,1,1,2,.12),x=new Wt,g=new bn(1,18,12),m=new bn(1,9,6),d=new zn(1,1,1,26),M=new Bs(1,.035,6,36),b=uf(.008),_=uf(.038),A=uf(.064),S=t(512,256,q=>{q.fillStyle="#1c3048",q.fillRect(0,0,512,256),q.strokeStyle="#f5e5ad",q.lineWidth=4;for(let G of[12,24,232,244])q.beginPath(),q.moveTo(0,G),q.lineTo(512,G),q.stroke();q.beginPath(),q.arc(256,128,81,0,dt*2),q.stroke(),q.fillStyle="#fff0ba",q.font="bold 116px serif",q.textAlign="center",q.fillText("\u796D",256,168);for(let G of[58,121,391,454])for(let O=0;O<5;O++)q.save(),q.translate(G,128),q.rotate(O*dt*.4),q.beginPath(),q.ellipse(0,13,6,13,0,0,7),q.fill(),q.restore()}),w=Xs(1578017,9,{map:S}),R={};function y(q){if(R[q])return R[q];let G=t(144,544,O=>{O.fillStyle="#ffebb9",O.fillRect(0,0,144,544);for(let se=0;se<3200;se++)O.fillStyle="#693e201a",O.fillRect(r()*144,r()*544,2,1);O.strokeStyle="#a2321c",O.lineWidth=3,O.strokeRect(7,7,130,530),O.textAlign="center",O.font="bold "+Math.min(95,410/q.length)+"px serif",O.fillStyle="#39211d",Array.from(q).forEach((se,ie)=>O.fillText(se,72,266+(ie-(q.length-1)/2)*Math.min(101,421/q.length))),O.fillStyle="#ad3227",O.fillRect(48,463,48,48),O.fillStyle="#fff0bc",O.font="bold 37px serif",O.fillText("\u5BB5",72,501)});return R[q]=new Vt({map:G,emissiveMap:G,emissive:9464386})}let v=new Map;function E(q){if(!v.has(q)){let G=t(384,128,O=>{O.fillStyle="#fff2cc",O.fillRect(0,0,384,128),O.textAlign="center",O.fillStyle=O.strokeStyle=q==="\u30E9\u30E0\u30CD"?"#184686":"#972d27",O.lineWidth=5,O.strokeRect(6,6,372,116),O.font="bold 81px serif",O.fillText(q,192,94,314)});v.set(q,Xs(1381136,12,{map:G}))}return v.get(q)}let I=new zn(.096,.096,.112,32,1,!0,-dt/2-1.26,2.52),U=[],H=new nt,$=Co([[0,0],[.079,0],[.084,.022],[.126,.105],[.151,.159],[.151,.167],[.142,.169],[.134,.157],[.109,.11]]),j=Co([[0,0],[.078,0],[.09,.016],[.09,.292],[.087,.34],[.046,.404],[.04,.48],[0,.48]]);for(let{s:q,z:G,id:O}of e){let N=function(P,z,V,k,ee,oe,ge=1,B=1,je=1,Ee=0,Ue=0,Se=0){let Je=P.id+"_"+z.id;ie.has(Je)||ie.set(Je,{g:P,m:z,items:[]}),H.position.set(k,ee,oe),H.rotation.set(Ee,Ue,Se,"YXZ"),H.scale.set(ge,B,je),H.updateMatrix(),ie.get(Je).items.push([H.matrix.clone(),new be(V)])},se=new ct,ie=new Map;i.add(se),se.position.set(0,0,G),se.rotation.y=q<0?dt:0,U.push({root:se,z:G,s:q});let K=(P,z,V,k,ee,oe,ge,B=o)=>N(f,B,P,z,V,k,ee,oe,ge),F=(P,z,V,k,ee,oe=c)=>N(M,oe,ee,P,z,V,k,k,k,-dt/2),W=(P,z,V,k)=>N(x,n,16777215,P,z,V,k,k,1,-dt/2),J=(P,z,V,k,ee,oe)=>N(x,y(P),16777215,z,V,k,ee,oe,1,0,-dt/2);for(let P=-9;P<=9;P++)K(4334363,5.21,1.8,P*.222,.045,1.36,.025);for(let P=-2;P<=2;P++)N(x,w,O%2?16773857:16240300,5.1,2.222,P*.774,.757,.455,1,0,-dt/2,P*.013),K(12222524,5.075,2.47,P*.774,.038,.039,.78);for(let P of[-1,1]){for(let k=0;k<2;k++){let ee=P*(.8+k*.302);K(9855291,5.064,1.654,ee,.038,.74,.214),J(P===-1?Tm[O][1+k]:[O===0?"\u91D1\u9B5A":O===7?"\u6E05\u6DBC":O<8&&O!==2?"\u540D\u7269":"\u8155\u3060\u3081\u3057","\u5BB5\u796D\u308A"][k],5.041,1.655,ee,.192,.714),N(d,o,12622689,5.06,2.047,ee,.005,.154,.005)}let z=2.763,V=P*2.09;for(let k=0;k<7;k++)N(d,o,k%2?11107655:12817760,z,1.27+k*.012,V,.063,.011,.063);N(g,c,13535554,2.713,1.11,V,.02,.02,.02);for(let k=0;k<6;k++){let ee=1.149+k*.024;N($,a,k%2?3298944:16244138,4.976,ee,1.52*P,.82,.42,.82),F(4.976,ee+.069,1.52*P,.124,16309442)}K(10377518,4.99,1.115,P*1.52,.43,.069,.74)}if(J(Tm[O][0],2.68,1.609,-2.083,.183,.65),K(7157532,2.7,1.609,-2.083,.035,.69,.207),O===0){K(1394002,3.22,.991,0,.94,.06,2.98);let P=new _t({transparent:!0,depthWrite:!1,uniforms:{time:Ai,noiseMap:{value:wn}},vertexShader:`varying vec2 v;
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
     }`});N(x,P,16777215,3.22,1.146,0,.94,2.96,1,-dt/2);for(let z=0;z<4;z++){let V=3.43+.095*z;F(V,1.029,1.683,.098,14435622),N(d,o,15060635,V,1.026,1.683,.098,.004,.098),K(10368544,V,1.029,1.883,.014,.014,.217)}}if(O===2){let P=Co([[.23,0],[.26,.035],[.283,.108],[.297,.22],[.289,.35],[.264,.423],[.254,.435]]),z=t(256,256,ee=>{ee.fillStyle="#f3d296",ee.fillRect(0,0,256,256);for(let oe=0;oe<7e3;oe++)ee.fillStyle="#77391318",ee.fillRect(r()*256,r()*256,2,2);ee.translate(128,128),ee.strokeStyle=ee.fillStyle="#64332a",ee.lineWidth=3;for(let oe of[118,112,77])ee.beginPath(),ee.arc(0,0,oe,0,2*dt),ee.stroke();for(let oe=0;oe<3;oe++)ee.rotate(2*dt/3),ee.beginPath(),ee.arc(0,-42,26,0,dt*2),ee.fill(),ee.beginPath(),ee.moveTo(-24,-51),ee.quadraticCurveTo(50,-104,68,0),ee.quadraticCurveTo(46,-51,12,-24),ee.fill()}),V=Xs(3614747,18,{map:z}),k=new Mo(.262,48);for(let ee=-2;ee<=2;ee++){let oe=ee*.746,ge=ee===0?1.13:.95,B=3.31;W(B,.977,oe,.93),N(P,l,9970199,B,.977,oe,ge,ge,ge);for(let Ee of[.034,.407]){N(d,o,1643298,B,.977+Ee*ge,oe,.275*ge,.067*ge,.275*ge);for(let Ue=0;Ue<24;Ue++){let Se=dt*Ue/12;N(m,c,13668678,B+.275*ge*Vn(Se),.977+Ee*ge,oe+.275*ge*di(Se),.015,.015,.015)}}let je=.977+.445*ge;F(B,je,oe,.264*ge,15118707),N(k,V,16777215,B,je,oe,ge,ge,ge,-dt/2);for(let Ee of[-1,1])N(d,o,14588504,B,je+.035,oe+.047*Ee,.017,.53,.017,0,Ee*.44,dt/2)}}if(O===5){let P=Co([[0,0],[.279,0],[.343,.1],[.425,.24],[.451,.336],[.448,.371],[.435,.381],[.421,.36],[.387,.25],[.306,.145],[0,.122]],56);N(P,c,9343637,3.27,.976,0),F(3.27,1.344,0,.445,14991512),N(d,c,2434612,3.27,1.164,0,.103,.149,.103),F(3.27,1.235,0,.104,13677411);for(let z=0;z<10;z++)F(3.27,1.22+z*.01,0,.351+.005*z,16041935,o);for(let z of[-1,1])N(p,o,11881044,3.28,1.083,z*1.31,.64,.22,1.42)}if(O===7)for(let P of[-1,1]){N(p,c,1466480,3.24,1.112,P*.97,.984,.274,1.82),N(p,a,2129029,3.24,1.251,P*.97,.945,.036,1.744);for(let z=0;z<44;z++){let V=r();N(p,a,11983070,2.879+.109*r(),1.257+.018*V,P*(.173+z*.037),.062+V*.037,.044+.038*r(),.068,.22*V,z,r()-.5)}}if(O===15){let P=t(512,256,V=>{V.fillStyle="#eee7ce",V.fillRect(0,0,512,256);for(let k=0;k<12;k++)V.strokeStyle=k%2?"#87573c":"#401d32",V.lineWidth=2,V.beginPath(),V.moveTo(k*43,0),V.bezierCurveTo(k*43+47,91,k*43-47,160,k*43,256),V.stroke();for(let k of[119,126,133])V.fillStyle="#fed67c",V.fillRect(0,k,512,4)}),z=Xs(3487800,22,{map:P});for(let V=-4;V<=4;V++)for(let k=0;k<2;k++){let ee=2.95+k*.48,oe=V*.41;N(d,o,2693157,ee,1.035,oe,.151,.116,.151),F(ee,1.083,oe,.151,12817746),N(b,z,[10823210,1533584,15181362,2516058,13984626][(V+k+5)%5],ee,1.246,oe,.186,.186,.186,0,k+V),N(d,c,10711345,ee,1.445,oe,.046,.065,.046),N(M,c,13147238,ee,1.491,oe,.05,.05,.05,0,dt/2)}}if(O===12||O===14||O===16)for(let P=-5;P<=5;P++){let z=P*.342,V=1.99+.073*(P%2),k=.05+r()*.024;N(d,o,13075795,3.48,(V+2.54)/2,z,.004,2.54-V,.004);for(let ee=0;ee<5;ee++)N(m,c,ee%2?16104530:12929589,3.48,V+k*.55*di(ee*1.257),z+k*.55*Vn(ee*1.257),k*.37,k*.54,k*.39,-ee*1.257)}if(O===4){let P=UM(Array.from({length:26},(z,V)=>{let k=V/25*2.18-1.09,ee=.071*Vn(k),oe=.032*di(V*.83);return[ee,.071*Math.sqrt(Math.max(0,1-(ee*ee+oe*oe)/.0065))+.008,oe]}),.0039);for(let z=-5;z<=5;z++)for(let V=0;V<4;V++){let k=2.94+V*.212,ee=z*.21,oe=1.126,ge=.95+r()*.068;N(d,c,2168864,k,oe,ee,.098,.009,.098),F(k,oe+.005,ee,.093,4732206),N(_,h,[12743722,15112003,12147484][(V+z+6)%3],k,oe,ee,.088*ge,.082*ge,.088*ge,0,r()*6),N(_,l,6889993,k,oe+.025,ee,.082*ge,.059*ge,.081*ge,.1*r(),r()*5),N(P,o,16771515,k,oe+.024,ee,ge,ge,ge,0,r()*.72+.23);for(let B=0;B<29;B++){let je=r()*6.28,Ee=.066*Math.sqrt(r()),Ue=.025+.061*Math.sqrt(1-Ee*Ee/.00672),Se=B%3===0;N(f,o,Se?15050089:r()<.6?4415783:2443801,k+di(je)*Ee,oe+Ue+(Se?.007:.002),ee+Vn(je)*Ee,Se?.026:.009,.002,Se?.008:.005,r()-.5,r()*6,r()-.5)}}}if(O===3){let P=Co([[0,-.079],[.047,-.1],[.074,-.094],[.096,-.076],[.113,-.031],[.118,.023],[.112,.067],[.094,.092],[.064,.106],[.032,.096],[.011,.075],[0,.073]],44),z=P.attributes.position;for(let V=0;V<z.count;V++){let k=Math.atan2(z.getZ(V),z.getX(V)),ee=1+.026*Vn(k*5);z.setXYZ(V,z.getX(V)*ee,z.getY(V)*ee,z.getZ(V)*ee)}P.computeVertexNormals();for(let V=0;V<3;V++)for(let k=0;k<11;k++){let ee=2.9+.36*V,oe=(k-5)*.342,ge=.7+r()*.27,B=1.086+.13*V,je=(r()-.5)*.2,Ee=(r()-.5)*.18;N(d,o,15516277,ee,B+.122,oe,.009,.26,.009);let Ue=[11537428,15147026,12124939,14157603][(V+k)%4];N(P,a,Ue,ee,B+.29,oe,ge,ge,ge,je,k*2,Ee),N(d,a,5381640,ee,B+.29+.1*ge,oe,.008,.055,.008,je,0,Ee),W(ee,B+.002,oe,.247);for(let Se=0;Se<9;Se++){let Je=r()*2*dt;N(m,a,16759925,ee+.115*ge*di(Je),B+.29+.055*r(),oe+.115*ge*Vn(Je),.0025,.003,.002)}}}if(O===1){N(p,c,1596504,3.36,1.02,0,.68,.097,.856);for(let P of[-1,1]){N(d,a,1530189,3.43,1.401,P*.339,.05,.722,.05);for(let z of[1.11,1.48,1.728])N(d,c,14195523,3.43,z,P*.339,.074,.04,.074)}N(p,a,1661015,3.43,1.796,0,.19,.15,.85),N(d,c,11375210,3.43,1.55,0,.034,.97,.034);for(let P=0;P<14;P++)F(3.43,1.65+P*.026,0,.043,14403483);for(let P of[1.287,1.643])N(d,c,2313801,3.43,P,0,.262,.066,.262);N(d,u,11525355,3.43,1.47,0,.216,.318,.216),N(M,a,10690064,3.02,1.55,0,.353,.353,.353,0,dt/2);for(let P=0;P<4;P++)N(d,c,14459728,3.02,1.55,0,.012,.707,.012,P*dt/4);N(d,c,10380575,3.02,1.55,0,.074,.14,.074,0,0,dt/2),N(d,c,16366674,2.944,1.55,0,.038,.019,.038,0,0,dt/2),N(x,E("\u6C37"),16777215,3.018,1.032,0,.16,.076,1,0,-dt/2);for(let P of[-1,1])N(d,c,12158267,3.11,1.075,.31*P,.02,.023,.02);N(d,a,6300440,2.94,1.801,.247,.024,.212,.024,0,0,dt/2);for(let P=0;P<8;P++){let z=(P<4?-1:1)*(.689+P%4*.374),V=[15603520,1025480,5676858,15832334][P%4];N(j,a,V,3.68,.978,z),N(d,o,16772822,3.68,1.18,z,.095,.127,.095),N(I,E(["\u82FA","\u30D6\u30EB\u30FC","\u62B9\u8336","\u871C\u67D1"][P%4]),16777215,3.68,1.18,z),N(d,c,11235632,3.68,1.457,z,.044,.043,.044),W(3.055,.978,z,.44),N($,a,14938099,3.055,.977,z);for(let k=0;k<3;k++)F(3.055,1.093+k*.021,z,.134+.009*k,1395331);N(A,u,14937849,3.055,1.138,z,.142,.164,.142,0,P),N(A,u,V,3.055,1.231,z,.12,.083,.12,.08,P);for(let k=0;k<87;k++){let ee=r()*dt*2,oe=r(),ge=.14*Math.sqrt(1-oe*oe);N(m,u,oe>.45+r()*.23?V:15400959,3.055+ge*di(ee),1.142+oe*.168,z+ge*Vn(ee),.013,.009,.012)}N(d,o,16436371,3.126,1.255,z,.006,.345,.006,0,0,-.42)}}if(O===6)for(let P=-6;P<=6;P++){let z=P*.245;N(d,o,12879683,3.2,1.247,z,.011,.886,.011,0,0,dt/2),N(d,h,9917993,3.23,1.247,z,.056,.51,.056,0,0,dt/2);for(let V=0;V<14;V++)for(let k=0;k<11;k++){let ee=k*dt*2/11+.035*V+r()*.043;N(m,l,r()<.094?7811857:r()<.52?15110929:16696386,2.98+V*.038,1.247+.055*Vn(ee),z+.055*di(ee),.024,.03,.024,dt/2-ee)}W(3.26,1.161,z,.29)}if(O===5)for(let P=0;P<8;P++){let z=(P<4?1:-1)*(.76+P%4*.36);N(d,o,14724198,3.28,1.41,z,.009,.45,.009);for(let V=0;V<5;V++)N(A,u,P<4?16166076:11724011,3.28+.025*Vn(V+P),1.54+V*.069,z,.143,.157,.151,0,P+V)}if(O===7){let P=Co([[0,0],[.061,0],[.069,.022],[.072,.204],[.061,.253],[.035,.281],[.031,.292],[.056,.329],[.053,.355],[.031,.381],[.03,.437],[0,.437]]);for(let z=-9;z<=9;z++)if(z)for(let V=0;V<2;V++){let k=3.28+V*.21,ee=z*.195;N(P,a,1412769,k,1.145,ee),N(d,o,16772562,k,1.337,ee,.075,.095,.075),N(I,E("\u30E9\u30E0\u30CD"),16777215,k,1.337,ee,.8,.78,.8),N(d,a,1261971,k,1.572,ee,.048,.047,.048);for(let oe of[1.301,1.376,1.51])F(k,oe,ee,oe>1.4?.052:.076,16643283);for(let oe=0;oe<6;oe++)N(m,a,9891060,k-.048,1.447+.06*r(),ee+.024*(r()-.5),.006,.009,.006)}}if(O===13){N(p,c,2186600,3.23,1.09,0,.982,.231,3.78),N(p,a,2521217,3.23,1.204,0,.95,.03,3.74);for(let P=0;P<20;P++){let z=3+P%2*.43,V=-1.62+Math.floor(P/2)*.35+.1*(P%2);N(b,a,[16733026,2991583,15575854,2459255,14707884][P%5],z,1.281,V,.165,.184,.165);for(let k=-1;k<=1;k++)N(M,o,k===0?16773078:16763990,z,1.28+k*.026,V,.166,.166,.166,-dt/2+.08*k,P*.37,.13);N(M,o,16770492,z,1.512,V,.054,.054,.054,.27,P*.72),N(d,o,15585434,z,1.481,V,.006,.052,.006)}}if([1,4,5,6,7].includes(O))for(let P of[-1,1]){let V=P*1.893;N(d,l,4596261,3.832,1.074,V,.068,.2,.068),F(3.832,1.174,V,.068,12486460);for(let k=0;k<18;k++){let ee=k*2.4,oe=.05*Math.sqrt(k/18);N(d,o,14264934,3.832+oe*Vn(ee),1.192,V+oe*di(ee),.005,.24+.09*r(),.005,.18*di(ee),0,-.18*Vn(ee))}}for(let{g:P,m:z,items:V}of ie.values()){let k=new Mn(P,z,V.length);V.forEach(([ee,oe],ge)=>{k.setMatrixAt(ge,ee),k.setColorAt(ge,oe)}),k.receiveShadow=!1,se.add(k)}}return q=>{for(let G of U)G.root.visible=Math.abs(q.position.z-G.z)<19&&Math.abs(q.position.x)<13}}var Vn,di,dt,Tm,Am,Xs,Rm=Ft(()=>{$t();Mm();ba();({sin:Vn,cos:di,PI:dt}=Math),Tm={0:["\u91D1\u9B5A\u3059\u304F\u3044","\u51FA\u76EE\u91D1","\u7409\u91D1"],1:["\u304B\u304D\u6C37","\u3044\u3061\u3054","\u5B87\u6CBB\u91D1\u6642"],2:["\u592A\u9F13\u904A\u3073","\u304A\u56C3\u5B50","\u65E9\u6253\u3061"],3:["\u308A\u3093\u3054\u98F4","\u7D05\u7389","\u59EB\u308A\u3093\u3054"],4:["\u305F\u3053\u713C\u304D","\u821F\u76DB\u308A","\u306D\u304E\u3060\u3053"],5:["\u7DBF\u3042\u3081","\u3044\u3061\u3054","\u7A7A\u8272"],6:["\u713C\u304D\u3082\u308D\u3053\u3057","\u7126\u304C\u3057\u91A4\u6CB9","\u30D0\u30BF\u30FC"],7:["\u30E9\u30E0\u30CD","\u51B7\u3048\u3066\u307E\u3059","\u74F6\u30E9\u30E0\u30CD"],12:["\u8F2A\u6295\u3052","\u4E09\u672C\u52DD\u8CA0","\u7279\u8CDE"],13:["\u30E8\u30FC\u30E8\u30FC\u91E3\u308A","\u6C34\u98A8\u8239","\u304A\u597D\u304D\u306A\u8272"],14:["\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB","\u5927\u5F53\u308A","\u666F\u54C1"],15:["\u82B1\u706B\u5408\u308F\u305B","\u83CA\u82B1","\u67F3"],16:["\u5C04\u7684","\u7279\u7B49","\u5927\u5F53\u308A"]},Am=i=>/^(Ringo|Tako|Kibi|Cloud|YoYo|Soda|Kakigori|Taiko|Wata|Cooler|Hanabi)(_|$)/.test(i),Xs=(i,e,t={})=>new Qi({specular:i,shininess:e,...t})});function Cm(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/i,u=n.length/3;n.push(...t((c-.5)*ls*2,h)),s.push(c,h),l*a&&r.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}let o=new ot;return o.setAttribute("position",new Oe(n,3)),o.setAttribute("uv",new Oe(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function OM(i,e,t,n){i.fillStyle="#fff3ea",i.fillRect(0,0,e,t),i.translate(e*.5,t*.164/.31),i.scale(e/(2*ls),t/.31/1e3);function s(o,a,l,c,h){i.save(),i.translate(o,a),i.scale(l,c);let u=i.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,h),u.addColorStop(1,h.slice(0,7)+"00"),i.fillStyle=u,i.fillRect(-1,-1,2,2),i.restore()}let r=(o,a,l,c,h)=>{i.fillStyle=h,i.beginPath(),i.ellipse(o,a,l,c,0,0,ls*2),i.fill()};s(0,34,.164,16,"#e5746866"),s(0,87,.28,12,"#a85b463b");for(let o of[-1,1]){i.save(),i.scale(o,1),s(.65,38,.36,26,n?"#ed816c64":"#e4505468"),s(.425,-3,.29,24,"#8a423e94"),s(.17,29,.048,17,"#b770494e"),r(.084,42,.038,2.1,"#884537"),i.beginPath(),i.moveTo(.196,2),i.quadraticCurveTo(.4,-14,.65,-4),i.quadraticCurveTo(.48,15,.196,2),i.fillStyle="#fff8e5",i.fill(),i.save(),i.clip(),r(.411,0,.105,12,"#211824"),r(.411,2,.077,9,"#7a4837"),r(.411,-1,.058,8,"#171225"),r(.38,-3,.022,2.5,"#fff8ea"),i.restore(),i.beginPath(),i.moveTo(.19,2),i.quadraticCurveTo(.41,-19,.7,-5),i.lineTo(.61,-2),i.quadraticCurveTo(.41,-11,.19,2),i.fillStyle="#321e25",i.fill();let a=n?-26:-31;i.beginPath(),i.moveTo(.17,-26),i.quadraticCurveTo(.48,a-7,.756,a+5),i.quadraticCurveTo(.5,a+1,.21,-21),i.fillStyle=n?"#412525":"#593535",i.fill(),i.restore()}i.beginPath(),i.moveTo(-.306,65),i.bezierCurveTo(-.12,70,-.06,60,0,65),i.bezierCurveTo(.08,60,.14,70,.306,65),i.quadraticCurveTo(0,84,-.306,65),i.fillStyle=n?"#b46151":"#c94e53",i.fill(),i.beginPath(),i.moveTo(-.306,65),i.quadraticCurveTo(0,69,.306,65),i.lineWidth=.017,i.strokeStyle="#632c2c",i.stroke()}function BM(i){return Cm(19,76,(e,t)=>{let n=Rt.smoothstep(ff(e),.69,1.55),r=(.067+.034*Ei(3*e+i*2)+.009*_r(13*e)+.005*Ei(26*e))*(1-n)+n*(i===2?-.188+.014*_r(e*17):-.08+.023*_r(e*4)),o=t*ls*.5,a=r+(.182-r)*Ei(o),l=e+(1-t)*(.25*Ei(e+i)+.066*_r(e*3)),c=Math.sqrt(Math.max(0,1-((Math.max(-.035,a)-.028)/.154)**2));return a<-.04&&(c*=1+(a+.04)*(i===2?.68:3.2)),c*=1+.029*Ei(18*l)+.016*Ei(38*l),[.138*c*Ei(e),a,.162*c*_r(e)-.013]})}function Im(i){let e=[0,1,2].map(BM),t=i(512,256,r=>{r.fillStyle="#b6a2a2",r.fillRect(0,0,512,256);for(let o=-20;o<540;o++)r.strokeStyle=o%3?"#180b1c68":"#ffe5c455",r.lineWidth=.45+Ei(o*43)*.25,r.beginPath(),r.moveTo(o,0),r.bezierCurveTo(o+12,100,o-12,170,o+17,256),r.stroke()}),n=new Qi({map:t,side:xt,specular:4204593,shininess:21}),s=[0,1].map(r=>{let o=new Vt({map:i(1024,512,(a,l,c)=>OM(a,l,c,r)),emissive:1772554});return o.onBeforeCompile=a=>{a.vertexShader=`attribute vec4 expression; varying vec4 mood;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    mood=expression;
    float cheek=exp(-dot((position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026),
                         (position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026)));
    float lip=exp(-pow(abs(position.y+.069)/.018,2.)-pow(abs(position.x)/.037,2.));
    float front=smoothstep(.04,.088,position.z);
    transformed.y+=front*(mood.y*(.007*cheek+.005*lip*abs(position.x)/.030)-.002*lip*mood.w);
    transformed.z+=.004*front*cheek*mood.y;
   `),a.fragmentShader=`varying vec4 mood;
`+a.fragmentShader.replace("#include <map_fragment>",`
    vec2 coord=vMapUv;
    float x=abs(coord.x-.5),eyeY=coord.y-.471;
    float eyeMask=smoothstep(.024,.043,x)*(1.-smoothstep(.085,.114,x));
    float opening=1.-smoothstep(.019,.044,abs(eyeY));
    float closeEye=min(.97,mood.x+.05*mood.y);
    coord.x-=.009*mood.z*opening*eyeMask;
    coord.y+=eyeY*closeEye*4.8*opening*eyeMask;
    coord.y-=.006*mood.y*eyeMask*(1.-smoothstep(.016,.055,abs(eyeY-.088)));
    float lipMask=(1.-smoothstep(.038,.057,x))*(1.-smoothstep(.014,.055,abs(coord.y-.251)));
    coord.y-=lipMask*(mood.y*.008*smoothstep(.0,.045,x)+mood.w*(coord.y-.251)*.31);
    vec4 skinTone=texture2D(map,coord);
    float mouth=lipMask*(1.-smoothstep(.002,.008,abs(coord.y-.249)))*(1.-smoothstep(.018,.035,x));
    skinTone.rgb=mix(skinTone.rgb,vec3(.084,.017,.016),mouth*mood.w);
    float crease=1.-smoothstep(.002,.007,abs(eyeY-.008*(x-.06)));
    skinTone.rgb=mix(skinTone.rgb,vec3(.063,.028,.019),eyeMask*crease*mood.x);
    diffuseColor*=skinTone;
   `)},o});return{face:FM,faces:s,hairGeo:e,hairMat:n}}function Pm(i){return[0,1,2,3].map(e=>{let t=i(512,512,n=>{n.fillStyle="#f4eae3",n.fillRect(0,0,512,512),n.strokeStyle=e===2?"#754120":"#483f64aa",n.lineWidth=1.6;for(let s=-1;s<14;s++)for(let r=-1;r<10;r++){if(n.save(),n.translate(r*64+s%2*32,42.667*s),e===0||e===2)for(let o=6;o<=31;o+=6)n.beginPath(),n.arc(0,0,o,ls,ls*2),n.stroke();else if(e===1){n.rotate(r+s);for(let o=0;o<5;o++)n.rotate(ls*.4),n.beginPath(),n.ellipse(0,9,5,9,0,0,7),n.fillStyle=(r+s)%2?"#755274":"#ffbf89",n.fill(),n.stroke()}else for(let o=0;o<6;o++)n.rotate(ls/3),n.beginPath(),n.moveTo(0,0),n.lineTo(9,13),n.lineTo(0,28),n.lineTo(0,0),n.stroke();n.restore()}n.fillStyle="#522c3b25";for(let s=0;s<512;s+=3)n.fillRect(s,0,1,512),n.fillRect(0,s,512,1)});return t.wrapS=t.wrapT=tn,t.repeat.set(1,e===2?.44:1),new Qi({map:t,specular:e===2?6306325:1380371,shininess:14})})}function Lm(){let i=new Wt(1,1,4,20),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=.5-e.getY(t),r=.073-.207*s+.048*n,o=1.39-.302*s-.023*n,a=.075+.079*Ei(Math.min(1,s*3)*ls*.5)-.068*s*s+.004*_r(n*6);e.setXYZ(t,r,o,a)}return i.computeVertexNormals(),i}var ls,_r,Ei,NM,ff,as,FM,Dm=Ft(()=>{$t();({PI:ls,cos:_r,sin:Ei,exp:NM,abs:ff}=Math),as=(i,e,t,n)=>NM(-(i*i/(t*t)+e*e/(n*n)));FM=Cm(42,56,(i,e)=>{let t=.31*e-.146,n=ff(i),s=.81+.19*Rt.smoothstep(t,-.128,-.02),r=Math.sqrt(Math.max(0,1-((t-.009)/.155)**2)),o=.116*r*s*Ei(i),a=ff(o),l=.127*r*_r(i)+.037*Rt.smoothstep(-t,.034,.14);return n<1.54&&(l+=.012*as(a-.061,t+.036,.032,.031)-.005*as(a-.047,t-.001,.027,.015),l+=.005*as(a-.046,t-.023,.031,.014)+.016*as(o,t+.013,.013,.037),l+=.016*as(o,t+.034,.016,.013)+.006*as(a-.013,t+.04,.009,.006),l+=.008*as(o,t+.068,.027,.016)-.003*as(o,t+.052,.004,.008),l+=.008*as(o,t+.11,.039,.023)),[o,t,l]})});function Um(i,e){let t=l=>document.getElementById(l),n=0,s=-1,r=new L,o=new L,a=new L;return{start(){n=0,s=-1,t("film").hidden=!1,t("credits").hidden=!0},stop(){t("film").hidden=!0},get night(){return Rt.smoothstep(n,11,34)},get done(){return n>=54},tick(l,c){n+=c;let h=n,u=0;for(;u<_c.length-1&&h>=_c[u][0];)h-=_c[u++][0];s!==u&&(s=u,u===5&&i(),u===6&&(t("credits").hidden=!1,e()));let[f,p,x,g,m]=_c[u],d=Math.min(1,h/f),M=.47*d+.53*d*d*(3-2*d);r.fromArray(p).lerp(a.fromArray(x),M),o.fromArray(g).lerp(a.fromArray(m),M),l.position.copy(r),l.lookAt(o);let b=Math.min(h,f-h);t("curtain").style.opacity=u===6?.75+.25*d:u===5?Math.max(0,1-h/.44,d*5-4):1-Rt.smoothstep(b,0,.46)}}}var _c,Nm=Ft(()=>{$t();_c=[[8,[-29,5.01,30],[-39,5.57,30.6],[-38,4.61,30.6],[-54,6.45,35.6]],[7,[2.1,16.3,52],[-.72,12.48,44.7],[11,13,15],[0,5,13]],[8,[-.34,1.29,16],[.28,1.72,5],[.78,1.92,9],[-.53,2.1,-2]],[6,[.18,2.77,3],[.5,2.64,-5],[2.18,2.95,0],[-.23,3.52,-11]],[7,[.14,13.47,73.87],[-.59,12.76,76.48],[0,12.53,77.76],[.33,13.7,78.7]],[10,[-.55,1.65,-23],[.19,4.3,-26],[0,4.7,-31],[0,24,-45]],[8,[.19,4.3,-26],[.41,5,-26.6],[0,24,-45],[0,24,-45]]]});function zM(i){let t=new Uint8Array(262144),n=Array.from({length:4096},i),s=(a,l)=>n[(a&63)+64*(l&63)],r=a=>a*a*(3-2*a);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l>>2,h=a>>2,u=l%4/4,f=a%4/4,p=s(c,h),x=s(c+1,h),g=s(c,h+1),m=s(c+1,h+1),d=(l+a*256)*4;t[d]=127+504*u*(1-u)*((x-p)*(1-r(f))+(m-g)*r(f)),t[d+1]=127+504*f*(1-f)*((g-p)*(1-r(u))+(m-x)*r(u)),t[d+2]=255*(p+(x-p)*r(u)+(g-p+(p-x-g+m)*r(u))*r(f)),t[d+3]=255}let o=new Os(t,256,256);return o.wrapS=o.wrapT=tn,o.generateMipmaps=!0,o.minFilter=Zn,o.magFilter=en,o.needsUpdate=!0,o}function kM(i,e){let t=i(1024,1024,n=>{n.fillStyle="#39433c",n.fillRect(0,0,1024,1024);let s=["#827961","#61655e","#988778","#9f9781","#5c6667","#495253","#686253","#a99677"];for(let o=0;o<9200;o++){let a=e()*1024,l=e()*1024,c=2+e()**3*(o<8850?12:38),h=c*(.49+.46*e()),u=e()*Math.PI,f=s[Math.floor(e()*s.length)];for(let p of[0,a<50?1024:-1024])for(let x of[0,l<50?1024:-1024]){if(a+p<-c||l+x<-c||a+p>1024+c||l+x>1024+c)continue;n.save(),n.translate(a+p,l+x),n.rotate(u),n.fillStyle="#10141193",n.beginPath(),n.ellipse(1,2,c*1.13,h*1.15,0,0,7),n.fill(),n.scale(c,h);let g=n.createRadialGradient(-.34,-.32,.06,0,0,1);g.addColorStop(0,f),g.addColorStop(.52,f),g.addColorStop(1,"#232c2b"),n.fillStyle=g,n.beginPath(),n.arc(0,0,1,0,7),n.fill(),n.restore()}}let r=n.getImageData(0,0,1024,1024);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*41;for(let l=0;l<3;l++)r.data[o+l]+=a}n.putImageData(r,0,0)});return t.wrapS=t.wrapT=tn,t}function Om(i,e,t){let n=[-i/2,-9.2,-7.8,7.8,9.2,i/2],s=new Wt(i,e,n.length-1,t);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=n[o%n.length],l=r.getZ(o);r.setX(o,a),Math.abs(a)<8&&l<0&&r.setZ(o,l*4.55/(e*.5))}return s}function Bm(i,e,t,n){let s=859,r=()=>(s=s*16807%2147483647)/2147483647,o=4.04,a=new L(500,0,0),l=new on(new L(-140,4,27.77),new L(140,4.08,44.23)),c=vc(i,1,o,l),h={waves:{value:zM(r)},clock:t,dusk:n,boat:{value:a}},u=Om(281,17,48),f=u.attributes.position;for(let m=0;m<f.count;m++)f.setY(m,-1.42+1.09*Rt.smoothstep(Math.abs(f.getZ(m)),3,8.45));let p=new Ze(u,new _t({uniforms:{...h,gravel:{value:kM(e,r)}},vertexShader:df,fragmentShader:Fm+`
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
  }`}));p.position.set(0,o,36),i.add(p);let x=new Ze(Om(280,16.45,2),new _t({uniforms:{...h,...c.uniforms},transparent:!0,depthWrite:!0,vertexShader:df,fragmentShader:Fm+`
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
   }`}));x.position.set(0,o,36),x.renderOrder=-5,i.add(x);let g=new Ze(new an(5.8,5.7,2.9),new Vt({color:3683137}));return g.position.set(0,1.46,32.54),g.layers.enable(1),i.add(g),(m,d,M)=>{M.visible?a.copy(M.position):a.set(500,0,0);let b=!M.visible&&Math.abs(d.position.z-36)>13;c.draw(m,d,t.value,b?.1:0)}}function vc(i,e,t,n){let s=new Rn(2,2,{colorSpace:Pt}),r=new kt,o=new Fe;r.layers.set(e);let a=new L,l=new pe,c=new li,h=new Qe,u=new Qe,f=new L(0,1,0),p=new Fe,x=new Ki,g=new L(1e3,1e3,1e3),m=new Bn,d=-1;function M(b,_,A,S){if(_.updateMatrixWorld(),p.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),!x.setFromProjectionMatrix(p).intersectsBox(n)||A-d<S&&g.distanceToSquared(_.position)<.12&&m.angleTo(_.quaternion)<.045)return;g.copy(_.position),m.copy(_.quaternion),d=A,b.getDrawingBufferSize(l);let w=Math.min(.68,(e===3?420:640)/Math.max(l.x,l.y));s.setSize(Math.max(1,Math.round(l.x*w)),Math.max(1,Math.round(l.y*w))),r.position.copy(_.position),r.position.y=t*2-_.position.y,_.getWorldDirection(a).reflect(f),r.up.copy(f).applyQuaternion(_.quaternion).reflect(f),r.lookAt(a.add(r.position)),r.updateMatrixWorld();let R=r.projectionMatrix.copy(_.projectionMatrix),y=R.elements;y[0]*=.87,y[5]*=.87,o.multiplyMatrices(R,r.matrixWorldInverse),c.set(f,-t).applyMatrix4(r.matrixWorldInverse),h.set(...c.normal.toArray(),c.constant),u.set(Math.sign(h.x)/y[0],Math.sign(h.y)/y[5],-1,(1+y[10])/y[14]),h.multiplyScalar(2/h.dot(u)),y[2]=h.x,y[6]=h.y,y[10]=h.z+1,y[14]=h.w,r.projectionMatrixInverse.copy(R).invert();let v=b.getRenderTarget();b.setRenderTarget(s),b.render(i,r),b.setRenderTarget(v)}return{draw:M,uniforms:{mirrorMap:{value:s.texture},projector:{value:o}}}}function zm(i){let t=new on(new L(-4.1,12,74.7),new L(4.1,12.06,81)),n=vc(i,2,12.025,t),s={...n.uniforms,clock:{value:0},wave:{value:12},dusk:{value:0}},r=new Ze(new Mo(1,90),new _t({uniforms:s,vertexShader:df,transparent:!0,depthWrite:!0,fragmentShader:`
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
   }`}));return r.rotation.x=-Math.PI/2,r.scale.set(4.08,3.11,1),r.position.set(0,12.025,77.86),r.renderOrder=-5,i.add(r),{tick(o,a,l){s.clock.value=o,s.wave.value=a,s.dusk.value=l},reflect(o,a){r.visible=a.position.z>62,r.visible&&n.draw(o,a,s.clock.value,1/24)}}}var Fm,df,yc=Ft(()=>{$t();Fm=`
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
`,df=`varying vec3 p;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`});function km(i,e){let t=vc(i,3,.006,new on(new L(-6,0,-31),new L(6,.02,22))),n=new _t({uniforms:{...t.uniforms,noiseMap:{value:wn},stone:{value:e},dusk:os},vertexShader:`varying vec3 p;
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
   }`}),s=new Ze(new Wt(15,75),n);return s.rotation.x=-Math.PI/2,s.position.set(0,.006,-5),i.add(s),(r,o,a)=>{Math.abs(o.position.x)<19&&t.draw(r,o,a,.072)}}function Vm(i,e,t){let n=/Cedar|Cypress|Hinoki|Benigara|Shu|Deck|Urushi/.test(e),s=/Washi|Beni$|Shoji/.test(e),r=/Granite|Andesite|Ibushi|Kawara|Slope/.test(e),o=/Noren|Aizome|Akane/.test(e);if(!(n||s||r||o))return;let a=t.startsWith("Chochin");i.customProgramCacheKey=()=>[n,s,r,o,a].join("-"),i.onBeforeCompile=l=>{Object.assign(l.uniforms,{noiseMap:{value:wn},clock:Ai,dusk:os}),l.vertexShader=`varying vec3 wp,localP; uniform float clock;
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
  `)}}var Hm=Ft(()=>{$t();ba();yc()});function pf(){return Mc||(Mc=fetch("score.wav?v=3").then(i=>{if(!i.ok)throw Error("score "+i.status);return i.arrayBuffer()}).catch(i=>{console.warn(i),Mc=null})),Mc}function Sa(i,e,t,n,s,r=1){let o=Xt.createBufferSource(),a=Xt.createGain();o.buffer=cs,o.playbackRate.value=r,o.connect(a),a.gain.value=t;let l=a;if(s){let c=Xt.createPanner();c.panningModel="equalpower",c.distanceModel="inverse",c.refDistance=3,c.setPosition(...s),a.connect(c),l=c}return l.connect(Ri),n?(o.loop=!0,o.loopStart=i,o.loopEnd=i+e,o.start(0,i)):o.start(0,i,e),a.gain}async function Xm(i,e){Xt=i,Ri=Xt.createGain(),Ri.gain.value=e?1:0;let t=Xt.createDynamicsCompressor();Ri.connect(t).connect(Xt.destination);try{let n=await pf();if(!n)return;cs=await Xt.decodeAudioData(n),Gm=Sa(0,32,.36,!0),bc=Xt.createGain();let s=Ri;bc.connect(s),Ri=bc,Sa(32,8,.095,!0);for(let[r,o,a,l,c]of[[40,-6,4,35,.32],[40,-31,4,30,.42],[40,11,4,37,.34],[40,-6,1,-24,.23],[48,5,13,73,.16],[48,-6,10,47,.1],[48,7,1,-21,.074],[56,22,7,36,.52],[56,-3,1,-10,.17],[64,3,1,0,.16],[64,-3,1,6,.18],[64,3,1,-12,.14]])Sa(r,8,c,!0,[o,a,l],r===56?1:1+.004*o);Ri=s}catch(n){console.warn("\u97F3\u306E\u8AAD\u307F\u8FBC\u307F",n)}}function qm(i){Ri?.gain.setTargetAtTime(i?1:0,Xt.currentTime,.025)}function Ym(i,e){if(!cs)return;let t=i.position,n=i.matrixWorld.elements,s=Xt.listener,r=Xt.currentTime;s.setPosition(t.x,t.y,t.z),s.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6]),bc.gain.setTargetAtTime(e?.24:1,r,.2),Gm.setTargetAtTime(r<Wm?.035:e?.16:.36,r,.4)}function Zm(i){cs&&Sa(i.z>34&&i.z<38?72:73,.38,.115,!1,[i.x+(VM++%2?.16:-.16),i.y,i.z],.9+Math.random()*.19)}function mf(){cs&&(Wm=Xt.currentTime+8,Sa(74,8,.48,!1))}function Km(i,e,t,n){if(!cs||document.hidden||t<=0)return;let s=Xt.createBufferSource(),r=Xt.createGain(),o=Xt.currentTime;s.buffer=cs,s.loop=!0,s.loopStart=82,s.loopEnd=83,s.playbackRate.setValueAtTime(i/440,o),s.playbackRate.exponentialRampToValueAtTime(n/440,o+e),r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(t,o+.01),r.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(r).connect(Ri),s.start(o,82),s.stop(o+e)}function jm(i,e){if(!cs||document.hidden)return;let t=Xt.createBufferSource(),n=Xt.createGain(),s=Xt.createPanner();t.buffer=cs,t.playbackRate.value=.91+Math.random()*.17,s.setPosition(i.x,i.y,i.z),s.refDistance=31,n.gain.value=.57,t.connect(n).connect(s).connect(Ri),t.start(Xt.currentTime+e/343,83,3)}var Xt,cs,Ri,Gm,bc,Mc,Wm,VM,gf=Ft(()=>{VM=0});function Jm(i,e,t,n){let s=zm(i),r=e(64,64,w=>{let R=w.createRadialGradient(32,32,0,32,32,32);for(let[y,v]of[[0,"#ffffde"],[.09,"#ffffa8"],[.22,"#caff7380"],[1,"#99ff5000"]])R.addColorStop(y,v);w.fillStyle=R,w.fillRect(0,0,64,64)}),o=new ot,a=new Float32Array(468);o.setAttribute("position",new Lt(a,3));let l=new wi(o,new $i({map:r,transparent:!0,size:.235,blending:On,depthWrite:!1}));l.layers.enable(2),l.frustumCulled=!1,i.add(l);let c=[61,67.2,73.4],h=[1175,1397,1760],u=new nt,f=27;function p(w,R){let y=new Mn(w,R,f);return y.frustumCulled=!1,i.add(y),y}let x=p(new bn(.123,16,10,0,_f*2,0,2.05),new Qi({shininess:96,transparent:!0,opacity:.76,side:xt,emissive:3285287})),g=p(new an(.099,.345,.006),new ht),m=p(new zn(.005,.005,1,6),new ht({color:15848609}));for(let w=0;w<f;w++){let R=new be([10286847,16746102,16772524,10004991,10878936][w%5]);x.setColorAt(w,R),g.setColorAt(w,R)}for(let w=0;w<8;w++)for(let R of[-1,1])t(gr(60+w*2)+1.76*R,12.59,60+w*2,1.72);let d=10,M=50,b=0,_=0,A=[-5,-5,-5];function S(w){let R=h[w];n(R,1.52,.052,R*.998),n(R*2.68,.38,.009),A[w]=b}return{reflect:s.reflect,call(){d>3&&(d=0,_=0,S(2))},follow(w,R){if(d>=8||R.z<72.1)return!1;let y=Cn(_f*d/8)**2;return w.position.set(R.x+.36*Cn(d*.75),13.56+.45*y,R.z-.45),w.lookAt(0,12.76+2.9*y,77.86),!0},stop(){d=10},tick(w,R,y){b+=w;let v=b;if(R.z<49){M=R.z;return}d+=w,d<3&&R.z>71&&d>.41*(_+1)&&_<4&&S([1,0,1,2][_++]),s.tick(v,d,y);for(let I=0;I<3;I++){Math.abs(R.z-M)<1&&M<c[I]!=R.z<c[I]&&v-A[I]>.54&&S(I);let U=.19+.47*Math.exp(-1.7*(v-A[I]));for(let H=-4;H<=4;H++){let $=I*9+H+4,j=gr(c[I])+H*.333,q=c[I],G=14.76-.12*xf(H*2+I),O=U*Cn(3*v+.58*H+I);u.position.set(j,G,q),u.rotation.set(O,0,0),u.scale.setScalar(1),u.updateMatrix(),x.setMatrixAt($,u.matrix),u.position.set(j,G-.35*xf(O),q-.35*Cn(O)),u.rotation.set(O,.83*Cn(2*v+$),0),u.updateMatrix(),g.setMatrixAt($,u.matrix),u.position.set(j,(15.07+G-.19)/2,q),u.rotation.set(0,0,0),u.scale.y=15.07-G+.19,u.updateMatrix(),m.setMatrixAt($,u.matrix)}}for(let I of[x,g,m])I.instanceMatrix.needsUpdate=!0;M=R.z;let E=d<8?Cn(_f*d/8)**2:0;for(let I=0;I<156;I++){let U=I*2.4+v*(I%2?.37:-.45)*(1+.36*Cn(I))+E*2.4,H=.36+3.15*(I*67%157)/157,$=60+I%15;a[3*I]=I<100?H*xf(U):gr($)+(I%2?1:-1)*(1.75+.9*Cn(U)),a[3*I+1]=12.28+.7*(1+Cn(U*2+I)+.19*Cn(I*43+v*2.5))+E*(I<100?3+Cn(U):0),a[3*I+2]=I<100?77.82+H*.78*Cn(U):$+Cn(U)}o.attributes.position.needsUpdate=!0,l.material.opacity=.61+.29*y+.1*Cn(v*2)}}}var Cn,xf,_f,s2,$m=Ft(()=>{yc();$t();ya();({sin:Cn,cos:xf,PI:_f,hypot:s2}=Math)});function Qm(i,e,t){let n=ln("compose"),s=ln("print"),r=ln("message"),o=null,a=!1,l="",c=null;function h(){l&&URL.revokeObjectURL(l),l="",ln("shot").removeAttribute("src")}function u(){a||s.open||n.open||(t(),a=!0)}ln("take").onclick=ln("riverShot").onclick=u,ln("dismissShot").onclick=()=>s.close(),s.onclose=()=>{h(),t()},ln("cancelWish").onclick=()=>n.close(),n.onclose=()=>{r.value="",r.oninput(),o=null,t()};for(let f of n.querySelectorAll("[data-preset]"))f.onclick=()=>{r.value=f.textContent,r.dispatchEvent(new Event("input"))};return r.oninput=()=>{ln("previewText").textContent=Array.from(r.value.trim()).slice(0,12).join("")||"\u307E\u305F\u6765\u5E74\u3082"},ln("sendWish").onclick=()=>{let f=o,p=ln("previewText").textContent;n.close(),f?.(p)},{compose(f,p){t(),o=p,ln("wishHeading").textContent=f?"\u706F\u7C60\u306B\u9858\u3044\u3092":"\u7D75\u99AC\u306B\u9858\u3044\u3092",ln("sendWish").textContent=f?"\u5DDD\u3078\u6D41\u3059":"\u5949\u7D0D\u3059\u308B",r.value="",r.oninput(),n.showModal()},get busy(){return s.open||n.open||a},requestShot:u,afterRender(f){!a||c||(c=!0,e(630,.08,.05,225),i.toBlob(p=>{a=!1,c=null,p&&(h(),l=URL.createObjectURL(p),ln("shot").src=l,ln("saveShot").href=l,ln("saveShot").download="\u5BB5\u796D\u308A-"+f+"-"+Date.now()+".jpg",ln("shotTitle").textContent="\u5BB5\u796D\u308A\u3000\uFF0F\u3000"+f,s.showModal())},"image/jpeg",.95))}}}var ln,e0=Ft(()=>{ln=i=>document.getElementById(i)});function t0(i,e,t){let n=new ct;i.add(n),n.visible=!1;let s=new Bs(.319,.022,7,32),r=new Yl(.181,0),o=new ht({color:16763714,fog:!1}),a=new ht({color:16776151,fog:!1}),l=wa.map((w,R)=>{let y=new ct,v=45.6-R*4;y.position.set(w*1.49,rs(v)+1.06,v),y.add(new Ze(s,o),new Ze(r,a));let E=new ji(e);return E.scale.setScalar(2.75),y.add(E),n.add(y),y}),c="off",h=0,u=0,f=0,p=0,x=0,g=0,m=0,d=0,M=0;function b(w){h=Math.max(-1,Math.min(1,h+w))}zt("left").onpointerdown=()=>b(-1),zt("right").onpointerdown=()=>b(1),addEventListener("keydown",w=>{c!=="running"||w.repeat||(["ArrowLeft","KeyA"].includes(w.code)&&b(-1),["ArrowRight","KeyD"].includes(w.code)&&b(1),w.code==="Escape"&&zt("stop").click())});function _(){c="running",n.visible=!0;for(let w of l)w.visible=!0;g=h=u=f=m=p=d=0,x=2.5,zt("guide").hidden=!0,zt("race").hidden=!1,zt("result").hidden=!0,zt("feedback").textContent="",zt("raceStats").textContent="\u5DE6\u53F3\u306B\u79FB\u52D5\u3057\u3066\u3001\u91D1\u306E\u706F\u308A\u3092\u96C6\u3081\u3088\u3046";try{M=Number(localStorage.yoiBestRun)||0}catch{}}function A(){c="off",n.visible=!1,zt("race").hidden=zt("result").hidden=!0}function S(w,R){if(c!=="running")return 0;if(x>0){let I=Math.ceil(x);return x-=R,I!==Math.ceil(x)&&t(490,.18,.08),zt("feedback").textContent=Math.ceil(x)||"\u51FA\u767A",0}d+=R;let y=3.77+g*.108;w.x+=(1.49*h-w.x)*(1-Math.exp(-R*13)),w.z-=y*R,w.y=rs(w.z),d>.47&&g===0&&(zt("feedback").textContent="");for(let I=g;I<l.length;I++){let U=l[I];U.children[1].rotation.y=d*4+I,U.position.y=rs(U.position.z)+1.15+.092*Math.sin(5*d+I)}let v=zt("guide");v.hidden=g>=wa.length,v.hidden||(v.textContent=wa[g]<h?"\u25C0\u3000\u5DE6\u3078":wa[g]>h?"\u53F3\u3078\u3000\u25B6":"\u25C6\u3000\u76F4\u9032",v.style.left=50+wa[g]*20+"%");let E=l[g];if(E&&w.z<=E.position.z+.17){let I=Math.abs(w.x-E.position.x)<.76;if(E.visible=!1,g++,I){p=Math.max(p,++f),m++;let U=100+10*f;u+=U,t(392*2**([0,2,4,7,9,12,14,16][(f-1)%8]/12),.42,.12),zt("feedback").textContent="\uFF0B"+U+"\u3000"+f+" \u9023"}else f=0,t(170,.21,.08,98),zt("feedback").textContent="\u60DC\u3057\u3044\uFF01";zt("feedback").animate([{opacity:1,transform:"translateY(4px)"},{opacity:0,transform:"translateY(-22px)"}],{duration:600,fill:"forwards"})}if(zt("raceStats").textContent="\u706F\u308A\u3000"+m+" / 18\u3000\u3000"+u+" \u70B9",w.z<-25.7){if(c="done",zt("result").hidden=!1,zt("race").hidden=!0,u>M)try{localStorage.yoiBestRun=u}catch{}return zt("headline").textContent=m===18?"\u5341\u516B\u706F\u3001\u6E80\u958B":m>=12?"\u706F\u308A\u304C\u5C4A\u3044\u305F":"\u795E\u793E\u306B\u5230\u7740",zt("rating").textContent=m+" / 18 \u706F\u3000\u30FB\u3000\u6700\u9577 "+p+" \u9023\u3000\u30FB\u3000"+u+" \u70B9",zt("record").textContent=(u>M?"\u81EA\u5DF1\u65B0\u8A18\u9332\u3000":"\u6700\u9AD8\u8A18\u9332\u3000")+Math.max(u,M)+" \u70B9",t(523,1,.12,1046),0}return y}return{start:_,stop:A,update:S,get active(){return c!=="off"},get done(){return c==="done"}}}var zt,wa,n0=Ft(()=>{$t();ya();zt=i=>document.getElementById(i),wa=[0,-1,-1,0,1,0,-1,0,1,1,0,-1,-1,0,1,0,-1,0]});function i0(i){let e=new Rn(1,1,{colorSpace:Pt});e.depthTexture=new xo(1,1,Zi);let t=new Rn(1,1,{depthBuffer:!1}),n=t.clone(),s=new _o,r=new Ns(-1,1,1,-1,0,1),o=new Ze(new Wt(2,2));o.frustumCulled=!1,s.add(o);let a=new pe,l={depthMap:{value:e.depthTexture},inv:{value:new Fe},cam:{value:new L},mist:{value:wn},clock:Ai,dusk:os,lamps:{value:Array.from({length:6},()=>new L)},frame:{value:e.texture},glow:{value:t.texture},stepSize:{value:new pe}},c=x=>new _t({uniforms:l,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame,glow; uniform vec2 stepSize; varying vec2 v;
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
 }`);function p(x,g){o.material=x,i.setRenderTarget(g),i.render(s,r)}return function(g,m){i.getDrawingBufferSize(a);let d=a.x,M=a.y;e.setSize(d,M),t.setSize(Math.ceil(d/5),Math.ceil(M/5)),n.setSize(t.width,t.height),i.setRenderTarget(e),i.render(g,m),l.stepSize.value.set(1/d,1/M),p(h,t),l.stepSize.value.set(.97/t.width,0),l.glow.value=t.texture,p(u,n),l.stepSize.value.set(0,.97/t.height),l.glow.value=n.texture,p(u,t),l.inv.value.multiplyMatrices(m.matrixWorld,m.projectionMatrixInverse),l.cam.value.copy(m.position),l.stepSize.value.set(1/d,1/M);let b=Math.round((m.position.z+20)/7),_=-20+7*Math.min(6,Math.max(0,b));for(let A=0;A<6;A++){let S=(A%3-1)*1.7;l.lamps.value[A].set(S,3.59+S*S*.04,_+(A<3?0:_===-20?7:-7))}l.glow.value=t.texture,p(f,null)}}var s0=Ft(()=>{ba();$t()});function r0(i,e,t,n,s){let r={value:0},o={value:0},a=gc(i),l=Bm(i,e,r,o),c=e(128,128,A=>{let S=A.createRadialGradient(64,64,0,64,64,64);for(let[R,y]of[[0,"#ffebaf"],[.28,"#ff762577"],[1,"#f5280000"]])S.addColorStop(R,y);A.fillStyle=S,A.fillRect(0,0,128,128);let w=A.createLinearGradient(0,63,0,77);w.addColorStop(0,"#ffffff"),w.addColorStop(1,"#ffffff00"),A.globalCompositeOperation="destination-in",A.fillStyle=w,A.fillRect(0,0,128,128)}),h=Array.from({length:62},(A,S)=>({x:(Math.floor(S/2)+.14+.72*t())*4-62,z:36+(S%2?1:-1)*(3.35+t()*(S%2?4.13:1.16)),speed:t()*.27+.26})),u=[],f=new nt;function p(A,S,w,R,y,v,E){let I=new ht({color:v,map:E||null,transparent:!!E,depthWrite:!E,blending:E?On:Ls,side:xt}),U=new Mn(A,I,h.length);E||U.layers.enable(1),U.frustumCulled=!1,i.add(U),u.push({mesh:U,y:S,w,h:R,d:y,map:E}),S===.26&&h.forEach((H,$)=>U.setColorAt($,new be([16766098,16738107,16756544][$%3])))}p(n,0,.57,.06,.57,3611432),p(n,.26,.344,.47,.344,16777215),p(n,.52,.405,.042,.405,8201776),p(s,.25,2,2,1,16777215,c);let x=new ct;i.add(x),x.visible=!1;function g(A,S,w,R,y,v,E){let I=new Ze(n,new ht({color:E}));x.add(I),I.position.set(A,S,w),I.scale.set(R,y,v)}g(0,0,0,.9,.063,.9,6628389),g(0,.04,0,.849,.029,.849,13337663),g(0,.854,0,.74,.052,.74,5839136),g(0,.82,0,.7,.02,.7,16231753);for(let A of[-1,1])for(let S of[-1,1])g(A*.32,.43,S*.32,.026,.81,.026,7743523);let m,d=e(512,640,A=>m=A),M=new ht({map:d});for(let A=0;A<4;A++){let S=new Ze(s,M);S.scale.set(.634,.761,1),S.rotation.y=A*yf/2,S.position.set(.319*vr(A*yf/2),.436,.319*vf(A*yf/2)),x.add(S)}x.traverse(A=>A.layers.enable(1));let b=new ji(new Fs({map:c,transparent:!0,opacity:.27,depthWrite:!1,blending:On}));b.position.set(0,.43,0),b.scale.setScalar(3.8),x.add(b);let _=0;return{reflect(A,S){l(A,S,x)},launch(A){_=0;let S=m,w=S.createRadialGradient(256,326,0,256,326,421);w.addColorStop(0,"#fffcd6"),w.addColorStop(.62,"#ffdc85"),w.addColorStop(1,"#f48143"),S.fillStyle=w,S.fillRect(0,0,512,640),S.strokeStyle="#b24a29",S.lineWidth=4,S.strokeRect(20,22,472,596),S.strokeRect(29,31,454,578),S.fillStyle="#862728",S.textAlign="center",S.textBaseline="middle",S.font="bold 35px serif",S.fillText("\u273F\u3000\u5BB5 \u796D \u308A\u3000\u273F",256,87);let R=Array.from(A),y=R.length<=6?[R]:[R.slice(0,6),R.slice(6)];S.font="bold 64px serif",S.fillStyle="#48232b",y.forEach((v,E)=>v.forEach((I,U)=>S.fillText(I,y.length===1?256:326-E*140,346+(U-(v.length-1)/2)*72,83))),d.needsUpdate=!0,x.visible=!0},get finished(){return _>43},watch(A){let S=Math.min(1,_/9),w=S*S*(3-2*S),R=x.position;A.position.set(R.x+2.35+w*3.7,5.25+w*1.8,R.z+.74+w*.17),A.lookAt(R.x-w*5.16,4.79+.57*w,R.z)},tick(A,S,w,R){r.value=A,o.value=R,a(A),h.forEach((y,v)=>{y.x-=w*y.speed,y.x<-62&&(y.x+=124);let E=y.z+Math.max(0,32.06-y.z)*(1-Rt.smoothstep(Math.abs(y.x),9.5,15)),I=4.069+.012*vr(1.9*A+v);for(let{mesh:U,y:H,w:$,h:j,d:q,map:G}of u)f.position.set(y.x,I+H,E),f.scale.set($,j,q),G?f.rotation.y=Math.atan2(S.position.x-y.x,S.position.z-E):f.rotation.set(.025*vr(A+v),.13*A+v,.021*vf(A+v)),f.updateMatrix(),U.setMatrixAt(v,f.matrix)});for(let y of u)y.mesh.instanceMatrix.needsUpdate=!0;x.visible&&(_+=w,x.position.set(-23-_*.6,4.068+.015*vr(2*A),29.39+.16*vr(.74*_)),x.rotation.set(.027*vr(A*1.4),1.18+.138*vr(_),.033*vf(A)),_>43&&(x.visible=!1))}}}var vr,vf,yf,o0=Ft(()=>{lf();yc();$t();({sin:vr,cos:vf,PI:yf}=Math)});function a0({world:i,texture:e,gradient:t,rand:n,box:s,shape:r,ball:o,pole:a,cube:l,lit:c,glow:h,flat:u}){let f=Sm(i),p=[];for(let E=0;E<4;E++){let I=e(384,256,(U,H,$)=>{U.fillStyle=["#512c37","#462438","#332036","#312139"][E],U.fillRect(0,0,H,$);for(let q=0;q<H;q+=16)U.fillStyle="#1c1829",U.fillRect(q,0,3,$);for(let q of[23,146])for(let G=0;G<6;G++){let O=G*61+11;U.fillStyle="#160e1f",U.fillRect(O,q,61,91),j(U,O,q)}function j(q,G,O){let se=q.createLinearGradient(G,O,G,O+88);n()<.33?(se.addColorStop(0,"#312135"),se.addColorStop(1,"#654047")):(se.addColorStop(0,"#de6434"),se.addColorStop(.68,"#ffc467"),se.addColorStop(1,"#a64821")),q.fillStyle=se,q.fillRect(G+3,O+6,55,74),q.fillStyle="#331c2a";for(let ie=1;ie<4;ie++)q.fillRect(G+ie*14,O,2,84);for(let ie of[20,53])q.fillRect(G,O+ie,60,3)}});p.push(new ht({map:I}))}let x=new Vt({map:e(128,128,E=>{E.fillStyle="#aaa4b5",E.fillRect(0,0,128,128);for(let I=0;I<16;I++)E.fillStyle="#594968",E.fillRect(I*8,0,3,128),E.fillStyle="#d0c8df",E.fillRect(I*8+3,0,1,128)})});function g(E,I,U,H,$,j){r(l,p[Math.floor(n()*4)],16777215,E,U+j/2,I,H,j,$);for(let q of[-1,1])r(l,x,4668502,E,U+j+.42,I+q*$*.258,H+1,.23,$*.63,q*.38),s(2629172,E,U+j*.5,I+q*$*.49,H+.38,.16,.74,q*.19);s(2564924,E,U+j+.58+$*.094,I,H+1.14,.23,.29)}for(let E=-112;E<=112;E+=7)for(let I=-103;I<112;I+=7){if(wc(E)<12&&I>-41&&I<66||I>25&&I<47||wc(E)<25&&I>13&&I<24||wc(E)<11&&I>49)continue;let U=I>47?6+n()*4:0;g(E+n()*.66,I+n(),U,4.4+n()*1.7,4+n()*1.54,3+n()*5)}for(let E of[-1,1])for(let I=-4;I<=4;I++)for(let U of[-1,1])r(l,x,4076620,E*8.14+U*1.4,6.31,I*6,3.13,.21,6.01,0,0,-U*.35);s(1317422,0,-.26,0,310,.42,310),s(1645613,0,2.86,78,300,6.15,69);let[m,d]=wm(),M=new Vt,b=new ql(1,1);function _(E,I,U,H){let j=n()>.86?[9846322,12275761,12873527]:[1061182,1524545,2185293];a(3350312,E,I+H*.33,U,H*.027,H*.68);let q=wc(E)<14&&U>20;for(let G=0;G<(q?9:5);G++){let O=2.399*G,se=G?(.08+n()*.216)*H:0,ie=E+se*Io(O),N=U+se*Sc(O),K=I+H*.84-se*.71+n()*.1*H,F=(.196+n()*.12)*H;if(r(b,M,j[G%3],ie,K,N,F*.76,F*.48,F*.68,.2*Io(G),O,.14*Sc(G)),q){let W=K-I-H*.32;r(l,M,4794680,(E+ie)/2,I+H*.32+W*.5,(U+N)/2,.088,Math.hypot(se,W),.091,Math.atan2(se,W),O);for(let J=0;J<6;J++){let P=n()*6.28;r(m,d,j[(J+G)%3],ie+Sc(P)*F*.77,K+Io(P*4)*F*.34,N+Io(P)*F*.78,F*.65,F*.56,F*.63,0,P)}}}}for(let E of[-1,1]){for(let I=0;I<92;I++){let U=n()*98-55,H=E*(10+n()*64);U>25||U>10&&E>0&&H<21||_(H,0,U,3+n()*6)}for(let I=0;I<31;I++)_(E*(4+n()*6),0,-36+n()*8,2+n()*6);for(let I=22;I<60;I+=1.41){if(I>28&&I<49)continue;let U=Math.min(12,(I-22)*.5);I>38&&(U=Math.min(12,6+(I-38)*.5)),_(E*(I>49?10+n()*6:6+n()*4),U-.59,I,2+n()*3)}}for(let E=0;E<43;E++)_(E*.65-14,10,84+n()*6,6+n()*11);for(let E of[-1,1]){for(let I of[22,38])for(let U=1;U<=11;U+=3)h(E*3.21,(I===22?0:6)+U*.5+1.43,I+U+.35,3);for(let I=0;I<16;I+=3)for(let U of[-1,1])h(E*(I+3.5),7.76,36+U*3.08,2)}let A=r0(i,e,n,l,u);function S(){return S.value??=e(64,64,E=>{let I=E.createRadialGradient(32,32,1,32,32,32);I.addColorStop(0,"#ffc653cf"),I.addColorStop(.4,"#ff67303b"),I.addColorStop(1,"#ff561000"),E.fillStyle=I,E.fillRect(0,0,64,64)})}let w=new ot,R=[];for(let E=0;E<1200;E++){let I=n()*93-35;R.push(n()*44-22,n()*10+Math.max(0,Math.min(12,(I-22)*.43)),I)}w.setAttribute("position",new Oe(R,3));let y=S(),v=new wi(w,new $i({map:y,size:.139,color:16766086,transparent:!0,opacity:.83,depthWrite:!1,blending:On}));return i.add(v),{sky:f,river:A,tick(E,I,U,H){os.value=H,f.position.copy(I.position),Ai.value=E,v.position.set(Io(E*.36),.43*Sc(E*.72),Io(.59*E)),v.material.opacity=.62+H*.37,A.tick(E,I,U,H)}}}var g2,Io,Sc,wc,l0=Ft(()=>{ba();o0();$t();({PI:g2,sin:Io,cos:Sc,abs:wc}=Math)});function c0(i,e,t,n){let s=new ct,r=new ct,o=new ct,a=[],l=[],c=[],h=[],u=[];s.add(r),r.add(o),o.position.y=1.53,i.add(s);let f=e(512,512,N=>{N.fillStyle="#142e61",N.fillRect(0,0,512,512);for(let K=0;K<19;K++)for(let F=-1;F<7;F++){let W=F*90+K%2*45,J=K*29;for(let P=9;P<46;P+=8)N.strokeStyle="#39849b83",N.lineWidth=3,N.beginPath(),N.arc(W,J,P,hs,2*hs),N.stroke()}for(let K=0;K<33;K++){let F=K*173%512,W=K*117%512,J=5+K%5*2;N.save(),N.translate(F,W),N.rotate(K);for(let P=0;P<5;P++)N.rotate(hs*.4),N.fillStyle=["#f7d89a","#f36758","#edb38b","#71d2ca"][K%4],N.beginPath(),N.ellipse(0,J,J*.49,J*.81,0,0,7),N.fill();N.restore()}}),p=new Vt({map:f}),x=2167844,g=16758157,m=16760405,d=12263474,M=new bn(1,20,14),b=new an,_=new Map;function A(N,K,F,W,J,P,z=1,V=1,k=1){_.has(F)||_.set(F,F.isMaterial?F:new Vt({color:F}));let ee=new Ze(K,_.get(F));return ee.position.set(W,J,P),ee.scale.set(z,V,k),N.add(ee),ee}let S=(N,K,...F)=>A(N,M,K,...F);function w(N,K,F,W,J,P=0){let z=new Ti(W.map(([k,ee])=>new pe(k,ee)),40),V=z.attributes.position;for(let k=0;k<V.count;k++){let ee=Math.atan2(V.getZ(k),V.getX(k)),oe=1+P*pi(9*ee+V.getY(k)*3);V.setXYZ(k,V.getX(k)*oe,V.getY(k),V.getZ(k)*oe)}return z.computeVertexNormals(),A(N,z,K,0,F,0,1,1,J)}let R=w(r,p,0,[[.225,.145],[.235,.18],[.202,.55],[.212,.87],[.163,1],[.2,1.23],[.218,1.315],[.185,1.36],[.078,1.407]],.744,.039);w(r,d,0,[[.208,.882],[.208,1.063],[.191,1.09]],.78);for(let N of[.905,.987,1.001,1.065])w(r,m,N,[[.211,0],[.211,.009]],.79);for(let N of[-1,1]){let K=S(r,15087665,N*.099,1.016,.186,.121,.11,.064);K.rotation.z=N*.3;let F=A(r,b,d,N*.071,.872,.191,.117,.205,.045);F.rotation.z=N*.28,A(r,b,m,N*.074,.804,.216,.114,.015,.009).rotation.z=N*.28,A(r,b,16773072,N*.058,1.247,-.147,.034,.288,.018).rotation.z=-N*.49;let W=new ct;r.add(W),l.push(W),W.position.set(N*.184,1.308,0);let J={value:0};h.push(J),A(W,fc(),dc(p,J),0,0,0);let P=new ct;c.push(P),W.add(P),S(P,g,0,-.009,0,.032,.05,.044);for(let V=0;V<4;V++)S(P,g,0,-.054,-.025+V*.017,.012,.033,.011);S(P,g,-N*.023,-.024,-.038,.014,.029,.016);let z=new ct;s.add(z),a.push(z),u.push(A(s,new zn(.056,.043,1,16),g,0,0,0)),S(z,g,0,.052,-.037,.061,.036,.117),A(z,b,5450021,0,.027,-.028,.135,.048,.25),A(z,b,d,0,.083,-.067,.13,.017,.023)}S(r,m,0,1.013,.239,.06,.06,.042),S(r,g,0,1.408,0,.076,.111,.079);let y=new ct;o.add(y),y.rotation.y=hs;let v=n.faces[0].clone();v.color.setHex(g),A(y,n.face,v,0,0,0,1.12,1.1,1.08);let E=n.hairMat.clone();E.color.setHex(3482165),A(y,n.hairGeo[0],E,0,0,0,1.13,1.13,1.13);for(let N of[-1,1])S(o,g,N*.128,-.02,0,.022,.038,.024),S(o,m,N*.135,-.059,0,.009,.016,.009);A(o,M,E,0,.176,.106,.119,.098,.113);for(let N=0;N<10;N++){let K=A(o,M,E,.082*Mf(N*.628),.188+.044*pi(N*.628),.155,.032,.059,.072);K.rotation.z=N*.628}A(o,b,m,-.056,.158,.172,.41,.012,.014).rotation.z=.21;for(let N=0;N<3;N++){let K=-.124+N*.052,F=.144-N*.036;for(let W=0;W<6;W++)S(o,N===1?16752747:16662849,K+.033*Mf(W*hs/3),F+.033*pi(W*hs/3),.191,.023,.024,.019);S(o,m,K,F,.21,.02,.02,.02)}let I=new ct;c[1].add(I),I.position.set(0,-.021,-.01);let U=new ht({color:16763753});for(let N of[-1,1])A(I,b,x,.04,-.083,N*.064,.011,.19,.011).rotation.x=-N*.65;S(I,U,.04,-.319,0,.148,.193,.148);for(let N=-5;N<=5;N++){let K=.149*Math.sqrt(1-(N*.175)**2);A(I,new Bs(K,.004,5,24),14309153,.04,-.319+N*.034,0).rotation.x=hs/2}for(let N of[-.13,-.508])A(I,new zn(.087,.087,.043,16),x,.04,N,0);let H=A(s,new Wt,t,0,.028,0,1.31,1.55,1);H.rotation.x=-hs/2;let $=new ss(16742443,1.68,2.4,1.5);$.position.set(.12,-.34,.14),I.add($);let j=hc(),q=new L(0,1,0),G=new L,O=R.geometry.attributes.position.array.slice(),se=0,ie=0;return{root:s,update(N,K,F,W,J){s.rotation.y+=Math.atan2(pi(W-s.rotation.y),Mf(W-s.rotation.y))*(1-Math.exp(-K*13));let{weight:P,swing:z,lift:V,shift:k,run:ee,land:oe}=uc(j,s.position,s.rotation.y,1,-1,K);r.position.set(k,V+.004*pi(N*2),0),r.rotation.set(-.035*P-.05*ee,z*.104,.36*k),o.rotation.y=.091*z+.068*pi(.96*N),o.rotation.x=J?.095:.028*pi(1.33*N),H.rotation.x=-hs/2+(J?-.464:0);for(let B=0;B<2;B++){let je=B?1:-1,Ee=j.feet[B],Ue=u[B];a[B].position.set(Ee.x,Ee.y,Ee.z),a[B].rotation.x=Ee.pitch,G.set(je*.091+k,.362+V,.39*Ee.z-.03*P).sub(a[B].position),Ue.position.copy(a[B].position).addScaledVector(G,.5),Ue.position.y+=.046,Ue.scale.y=G.length()-.054,Ue.quaternion.setFromUnitVectors(q,G.normalize()),l[B].rotation.set(je*z*(B?.165:.36)-.094,0,je*(B?.216:.123)+.019*pi(N*2)),h[B].value=.19+.14*ee+.06*je*z,pc(c[B],h[B].value,.023*pi(2*N))}let ge=R.geometry.attributes.position;for(let B=0;B<ge.count;B++){let je=O[B*3],Ee=O[B*3+1],Ue=O[B*3+2];if(Ee>.86)continue;let Se=j.feet[je<0?0:1],Je=(1-Ee/.86)**2;ge.setXYZ(B,je-k*Je,Ee+Math.max(0,Se.y)*Je,Ue+Je*(.71*Se.z+.014*pi(N*3+je*18)))}ge.needsUpdate=!0;for(let B=Math.min(K,.1);B>0;B-=1/120){let je=Math.min(B,.008333333333333333);ie+=(24*(.18*z-se)-5*ie)*je,se+=ie*je}return I.rotation.x=se-l[1].rotation.x-c[1].rotation.x-r.rotation.x,I.rotation.z=-l[1].rotation.z+.035*pi(N*2.1),oe}}}var pi,Mf,hs,h0=Ft(()=>{af();$t();({sin:pi,cos:Mf,PI:hs}=Math)});function bf(i,e){if(e===rm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===va||e===sc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===va)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var u0=Ft(()=>{$t()});function HM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function XM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function YM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ZM(i){let e,t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tf(t.attributes):e=i.indices+":"+Tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Tf(i.targets[n]);return e}function Tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function KM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function JM(i,e,t){let n=e.attributes,s=new on;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=jf(Po[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],p=f.min,x=f.max;if(p!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(x[2]))),f.normalized){let g=jf(Po[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new yn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function m0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return $e.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),us(i,e),JM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qM(i,e.targets,t):i})}var Tc,Ke,Af,Ef,Rf,Cf,If,Pf,Lf,Df,Uf,Nf,Ff,Of,Bf,zf,kf,Vf,Hf,Gf,g0,Ta,f0,Wf,Xf,qf,Yf,Ac,GM,Zf,Qn,Po,d0,p0,Sf,Kf,qs,WM,wf,jM,Jf,x0=Ft(()=>{$t();u0();Tc=class extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Hs.extractUrlBase(e);o=Hs.resolveURL(c,this.path)}else o=Hs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ga(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===g0){try{o[Ke.KHR_BINARY_GLTF]=new Wf(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:o[u]=new Ef;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xf(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[u]=new qf;break;case Ke.KHR_MESH_QUANTIZATION:o[u]=new Yf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Af=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new be(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new wo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ss(h),c.distance=u;break;case"spot":c=new Ql(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,us(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Ef=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){let s=[];e.color=new be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Cf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},If=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Pf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},zf=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},kf=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vf=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Hf=class{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,s.mode,s.filter),p})})}else return null}},Gf=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Qn.TRIANGLES&&c.mode!==Qn.TRIANGLE_STRIP&&c.mode!==Qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,p=[];for(let x of u){let g=new Fe,m=new L,d=new Bn,M=new L(1,1,1),b=new Mn(x.geometry,x.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,g.compose(m,d,M));for(let _ in l)if(_==="_COLOR_0"){let A=l[_];b.instanceColor=new Ji(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&x.geometry.setAttribute(_,l[_]);nt.prototype.copy.call(b,x),this.parser.assignFinalMaterial(b),p.push(b)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},g0="glTF",Ta=12,f0={JSON:1313821514,BIN:5130562},Wf=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ta),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==g0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ta,r=new DataView(e,Ta),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===f0.JSON){let c=new Uint8Array(e,Ta+o,a);this.content=n.decode(c)}else if(l===f0.BIN){let c=Ta+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Kf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],p=Po[f.componentType];c[u]=p.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(p){for(let x in p.attributes){let g=p.attributes[x],m=l[x];m!==void 0&&(g.normalized=m)}u(p)},a,c,gn,f)})})}},qf=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yf=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},Ac=class extends zs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,p=f*u,x=e*c,g=x-c,m=-2*p+3*f,d=p-f,M=1-m,b=d-f+u;for(let _=0;_!==a;_++){let A=o[g+_+a],S=o[g+_+l]*h,w=o[x+_+a],R=o[x+_]*h;r[_]=M*A+b*S+m*w+d*R}return r}},GM=new Bn,Zf=class extends Ac{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return GM.fromArray(r).normalize().toArray(r),r}},Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},d0={9728:pn,9729:en,9984:qu,9985:sa,9986:to,9987:Zn},p0={33071:Wi,33648:ha,10497:tn},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},WM={CUBICSPLINE:void 0,LINEAR:fo,STEP:uo},wf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};jM=new Fe,Jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new HM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Jl(this.options.manager):this.textureLoader=new ec(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ga(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return yr(r,a,s),us(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Hs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Sf[s.type],a=Po[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Lt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Sf[s.type],c=Po[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,g,m;if(p&&p!==u){let d=Math.floor(f/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,b=t.cache.get(M);b||(g=new c(a,d*p,s.count*p/h),b=new vo(g,p/h),t.cache.add(M,b)),m=new mr(b,l,f%p/h,x)}else a===null?g=new c(s.count*l):g=new c(a,f,s.count*l),m=new Lt(g,l,x);if(s.sparse!==void 0){let d=Sf.SCALAR,M=Po[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new M(o[1],b,s.sparse.count*d),S=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=A.length;w<R;w++){let y=A[w];if(m.setX(y,S[w*l]),l>=2&&m.setY(y,S[w*l+1]),l>=3&&m.setZ(y,S[w*l+2]),l>=4&&m.setW(y,S[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=d0[f.magFilter]||en,h.minFilter=d0[f.minFilter]||Zn,h.wrapS=p0[f.wrapS]||tn,h.wrapT=p0[f.wrapT]||tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new nn(g);m.needsUpdate=!0,f(m)}),t.load(Hs.resolveURL(u,r.path),x,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),us(u,o),u.userData.mimeType=o.mimeType||KM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $i,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new pa,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bo}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let u=s[Ke.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new be(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Pt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xt);let h=r.alphaMode||wf.OPAQUE;if(h===wf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===wf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ht){let u=r.emissiveFactor;a.emissive=new be().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),us(u,r),t.associations.set(u,{materials:e}),r.extensions&&yr(s,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return m0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=ZM(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=m0(new ot,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?XM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,x=h.length;p<x;p++){let g=h[p],m=o[p],d,M=c[p];if(m.mode===Qn.TRIANGLES||m.mode===Qn.TRIANGLE_STRIP||m.mode===Qn.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Fl(g,M):new Ze(g,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Qn.TRIANGLE_STRIP?d.geometry=bf(d.geometry,sc):m.mode===Qn.TRIANGLE_FAN&&(d.geometry=bf(d.geometry,va));else if(m.mode===Qn.LINES)d=new kl(g,M);else if(m.mode===Qn.LINE_STRIP)d=new yo(g,M);else if(m.mode===Qn.LINE_LOOP)d=new Vl(g,M);else if(m.mode===Qn.POINTS)d=new wi(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&YM(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),us(d,r),m.extensions&&yr(s,d,m),t.assignFinalMaterial(d),u.push(d)}for(let p=0,x=u.length;p<x;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&yr(s,u[0],r),u[0];let f=new ct;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,x=u.length;p<x;p++)f.add(u[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new kt(Rt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ol(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let p=s.channels[u],x=s.samplers[p.sampler],g=p.target,m=g.node,d=s.parameters!==void 0?s.parameters[x.input]:x.input,M=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",M)),c.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],p=u[1],x=u[2],g=u[3],m=u[4],d=[];for(let M=0,b=f.length;M<b;M++){let _=f[M],A=p[M],S=x[M],w=g[M],R=m[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let y=n._createAnimationTracks(_,A,S,w,R);if(y)for(let v=0;v<y.length;v++)d.push(y[v])}return new jl(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,jM)});for(let p=0,x=u.length;p<x;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new da:c.length>1?h=new ct:c.length===1?h=c[0]:h=new nt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),us(h,r),r.extensions&&yr(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ct;n.name&&(r.name=s.createUniqueName(n.name)),us(r,n),n.extensions&&yr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,p]of s.associations)(f instanceof mn||f instanceof nn)&&u.set(f,p);return h.traverse(f=>{let p=s.associations.get(f);p!=null&&u.set(f,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];qs[r.path]===qs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(qs[r.path]){case qs.weights:c=es;break;case qs.rotation:c=ts;break;case qs.position:case qs.scale:c=ns;break;default:switch(n.itemSize){case 1:c=es;break;case 2:case 3:default:c=ns;break}break}let h=s.interpolation!==void 0?WM[s.interpolation]:fo,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new c(l[f]+"."+qs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ts?Zf:Ac;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function _0(i,e){let{c:t,bg:n,rect:s,line:r,text:o,ring:a,oval:l,ball:c,pop:h,tone:u,award:f,finish:p,hard:x}=e,g=()=>e.time;function m(R,y){n(R,y);for(let v=0;v<6;v++)for(let E=0;E<7;E++)for(let I=24;I<=60;I+=12)a(120*E+v%2*60,136+v*120,I,"#ffeabb0e",2)}function d(R,y){s(0,0,720,84,"#0d1029de",0),o(R,176,44,31,vt),o(y,532,44,30,ei)}function M(R,y,v,E){for(let I=0;I<3;I++)t.beginPath(),t.ellipse(R,y+5-I*3,v-I,.49*v-I,0,0,2*Mr),t.lineWidth=14-I*4,t.strokeStyle=["#55192a",E,"#fff5c6"][I],t.stroke()}function b(){let R=7,y,v,E=0,I=0,U=0,H=Array.from({length:9},(se,ie)=>({i:ie,x:0,y:184+149*Math.floor(ie/3),value:[5,3,2][Math.floor(ie/3)],lit:0}));function $(se,ie){return 144+se.i%3*216+mi(ie*(x?2.15:1.35)+Math.floor(se.i/3)*2)*(se.i<3?76:x?51:se.i<6?41:0)}function j(se,ie){!v&&R&&(y={x:se,y:ie,dx:0,dy:0})}function q(se,ie){y&&(y.dx=Ci((y.x-se)*1.95,-303,303),y.dy=Ci((ie-y.y)*2.65,0,594))}function G(){y&&(y.dy>80&&(v={start:g(),x:360+y.dx,y:710-y.dy},R--,u(315,.27,.06,805)),y=null)}function O(se){m("#602438","#230f23");for(let ie=0;ie<3;ie++){let N=184+ie*149;s(20,N-34,680,110,"#461824"),s(20,N-38,680,87,"#ae5634");for(let K=0;K<8;K++)r(26,N-30+K*10,695,N-30+K*10,"#ffdb8f28",2);r(26,N+51,695,N+51,"#efb767",5)}for(let ie of H){let N=ie.x=$(ie,g()),K=ie.y;l(N+10,K+5,62,29,"#1b0d225e"),l(N,K,52,24,ie.lit>g()?Aa:"#742433"),s(N-15,K-55,30,58,"#ffcf79"),r(N-6,K-50,N-6,K,"#fff4ca",5),c(N,K-51,31,vt,Ec[Math.floor(ie.i/3)],"#6b1a24"),o(ie.lit?"\u2713":ie.value,N,K-51,31,fs),ie.lit&&M(N,K,49,Aa)}if(v){let ie=Math.min(1,(g()-v.start)/.64),N=360+(v.x-360)*ie,K=710+(v.y-710)*ie;if(l(N,K,60,24,"#120c204d"),M(N,K-154*mi(Mr*ie),68-16*ie,ei),ie>=1){let F=H.find(W=>Ys(W.x-N,(W.y-K)*1.45)<(x?40:54));if(F&&!F.lit){let W=F.value+Math.min(3,E++);U++,I=Math.max(I,E),F.lit=g()+.87,f(W),h(N,K,E>1?E+"\u9023\u7D9A  +"+W:"\u5165\u3063\u305F\uFF01 +"+W),u(514+E*64,.32,.12,1210)}else E=0,h(N,K,F?"\u7372\u5F97\u6E08\u307F":"\u306F\u305A\u308C",vt),u(212,.21,.06,88);v=null,R||p()}}else if(R){if(y){let ie=360+y.dx,N=710-y.dy;for(let K=1;K<=18;K++){let F=K/18;l(360+y.dx*F,710-y.dy*F-154*mi(Mr*F),4,4,vt)}M(ie,N,51,Aa)}M(360,693,76,ei),o(y?"\u96E2\u3057\u3066\u6295\u3052\u308B":"\u753B\u9762\u3092\u4E0B\u306B\u5F15\u304F",360,604,29)}d("\u6B8B\u308A "+R+" \u6295",E+" \u9023\u7D9A\u3000\u6700\u9AD8 "+I)}return{draw:O,down:j,move:q,up:G,cancel(){y=null},result:()=>U+" / 7 \u6210\u529F\u3000\u6700\u9577 "+I+"\u9023\u7D9A\u3002\u5965\u306E\u8D64\u306F5\u70B9\u3002"}}function _(){let R=Array.from({length:12},(G,O)=>({i:O,x:0,y:0,k:O%5,phase:O*2.4})),y=null,v=3,E=0,I=0,U=0;function H(G,O){let se=N=>Ys(N.x-G,N.y-O),ie=R.filter(N=>!N.until&&se(N)<68).sort((N,K)=>se(N)-se(K))[0];ie&&(y={item:ie,x:ie.x,y:ie.y,dx:G-ie.x,dy:O-ie.y},U=0,u(380,.1,.06,620))}function $(G,O){y&&(y.x=G-y.dx,y.y=O-y.dy)}function j(){y=null,U=0}function q(G){m("#12758d","#081739"),s(12,92,696,105,"#462235",22);for(let O=0;O<8;O++)r(32+O*93,109,32+O*93,181,"#8a4742",4);o("\u3053\u3053\u307E\u3067\u91E3\u308A\u4E0A\u3052\u308B",360,142,34,vt),r(25,197,695,197,ei,6);for(let O=0;O<28;O++)l(O*127%720+mi(g()+O)*22,227+O*211%570,24+10*mi(O+g()),2,"#adfff326");for(let O of R){if(O.until>g())continue;if(O.until=0,O===y?.item){let K=y.x-O.x,F=y.y-O.y,W=Ys(K,F),P=Math.min(1,(x?280:350)*G/Math.max(W,.001));if(O.x=Ci(O.x+K*P,45,675),O.y=Ci(O.y+F*P,110,732),U=Ci(U+G*Ci((W-72)/65,-.65,x?3.8:2.8),0,1),U>=1)v--,h(O.x,O.y,"\u7CF8\u304C\u5207\u308C\u305F\uFF01","#ff9580"),u(180,.32,.08,64),j(),v||p();else if(O.y<197){let z=O.k===I?4:1;f(z),E++,z===4&&(I=(I+1+Math.floor(Qf()*4))%5),O.until=g()+1.15,j(),u(650,.21,.07,1300),h(O.x,256,z===4?"\u5F53\u305F\u308A\uFF01 +4":"+1");continue}}else{let K=g()*(x?1.88:1.14)+O.phase;O.x=108+O.i%4*166+mi(K)*35,O.y=325+Math.floor(O.i/4)*166+$f(K*1.41)*38}let ie=O.x,N=O.y;l(ie+6,N+18,63,51,"#09193388"),O.k===I&&a(ie,N,63+mi(g()*5)*3,ei,5),c(ie,N,54,"#fff7df",Ec[O.k],"#331445"),t.save(),t.translate(ie,N),t.rotate(.48*mi(O.phase+g()));for(let K=-1;K<=1;K++)t.beginPath(),t.moveTo(-47,K*14),t.bezierCurveTo(-20,K*14+38,22,K*14-38,47,K*14),t.strokeStyle=K?"#fff0cebb":vt,t.lineWidth=K?3:6,t.stroke();t.restore(),l(ie-21,N-27,14,7,"#ffffffc4",-.63),a(ie,N-58,10,vt,4)}y&&(r(y.x,y.y-57,y.item.x,y.item.y-58,U>.5?"#ff5737":vt,5),s(145,738,430,46,fs),s(156,748,408*(1-U),25,U>.5?"#ff5737":Aa),o("\u7CF8\u306E\u5F37\u3055",360,760,22,fs)),d("\u7CF8 "+v+"\u3000\u672C\u3000"+Math.max(0,Math.ceil(32-g()))+" \u79D2","\u91D1\u306E\u8F2A\u306F 4 \u70B9"),g()>=32&&p()}return{draw:q,down:H,move:$,up:j,cancel:j,result:()=>E+"\u500B\u91E3\u308C\u305F\uFF01\u3000\u6B8B\u3063\u305F\u7CF8 "+v+"\u672C"}}function A(){let R=[],y=[2,5,1,8,1,5,2];for(let F=0;F<6;F++)for(let W=0;W<6+F%2;W++)R.push({x:125+W*94-F%2*47,y:214+F*75,r:(W+F)%4===2?23:11,lit:0});let v,E=360,I=6,U=0,H=0,$=0,j=[],q=!1,G=0;function O(F){v?U&&(v.vx+=F>360?213:-213,U--,u(218,.11,.08,455)):I&&(q=!0,E=Ci(F,53,667))}function se(F){q&&(E=Ci(F,53,667))}function ie(){q&&(q=!1,I--,v={x:E,y:123,vx:0,vy:72,start:g()},U=x?1:2,H=$=0,j=[],u(410,.17,.09,166))}function N(F){let W=v;W.vy+=1030*F,W.x+=W.vx*F,W.y+=W.vy*F,(W.x<46||W.x>674)&&(W.x=Ci(W.x,46,674),W.vx*=-.7),W.y<109&&(W.y=109,W.vy=Math.abs(W.vy));for(let J of R){let P=W.x-J.x,z=W.y-J.y,V=Ys(P,z);if(V>=J.r+15||!V)continue;P/=V,z/=V,W.x=J.x+P*(J.r+15),W.y=J.y+z*(J.r+15);let k=W.vx*P+W.vy*z;k>=0||(W.vx-=1.68*k*P,W.vy-=1.68*k*z,Math.abs(W.vx)<24&&(W.vx+=P<0?-49:49),J.lit<=g()&&-k>40&&(J.lit=g()+.4,u(J.r===23?884:465,.09,.035,640),J.r===23&&++H%3===0&&($+=2,h(J.x,J.y,"\u53CD\u5C04 +2"))))}if(W.y>655||g()-W.start>8){let J=Ci(Math.floor((W.x-31)/94),0,6),P=y[J]+$,z=y[J]===8;z&&G++,f(P),h(78+J*94,685,(z?"\u5927\u5F53\u305F\u308A ":"")+"+"+P),u(370+P*60,.33,.1,1350),v=null,I?y.push(...y.splice(0,1+Math.floor(Qf()*6))):p()}}function K(F){m("#134548","#081832"),s(14,86,692,660,"#c98c51",23),s(30,90,660,638,"#10363b",17);for(let J=0;J<6;J++){let P=177+J*78;for(let z=0;z<7;z++){let V=78+z*94;for(let k=0;k<5;k++)l(V+mi(k*Mr*.4)*16,P+$f(k*Mr*.4)*16,9,16,"#fed1800c",-k*Mr*.4)}}for(let J=0;J<24;J++)for(let P of[22,698])l(P,105+J*27,5,5,(J+Math.floor(g()*6))%4===0?vt:"#6d3f28");for(let J=0;J<7;J++){let P=78+94*J;s(P-45,657,90,67,y[J]===8?"#b02d31":"#20152a"),o(y[J],P,691,38,y[J]===8?ei:vt)}for(let J of R)l(J.x+3,J.y+6,J.r+1,J.r+1,"#091d29"),c(J.x,J.y,J.r,vt,J.lit>g()?Aa:J.r===23?"#ef6247":"#dfa14e","#4f292d"),J.r===23&&a(J.x,J.y,17,vt,2);let W=Math.max(1,Math.ceil(F*180));for(let J=0;J<W&&v;J++)N(F/W);v?(j.push([v.x,v.y]),j.length>9&&j.shift(),j.forEach(([J,P],z)=>l(J,P,z+2,z+2,"#a5fdff46")),c(v.x,v.y,16,"white","#cedaea","#264571")):I&&(r(E,142,E,189,ei,3),c(E,123,17,"white","#cedaea","#264571")),d("\u6B8B\u308A "+I+" \u7403","\u8D64\u91D8 "+H%3+" / 3\u3000+"+$),o(v?"\u25C0\u3000\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3067\u63FA\u3089\u3059\u3000\u6B8B\u308A "+U+"\u3000\u25B6":"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u3001\u96E2\u3057\u3066\u843D\u3068\u3059",360,772,28,vt)}return{draw:K,down:O,move:se,up:ie,cancel(){q=!1},result:()=>"\u5927\u5F53\u305F\u308A "+G+"\u56DE\u3002\u8D64\u3044\u91D8\u306B3\u56DE\u5F53\u305F\u308B\u3068\u8FFD\u52A0\u70B9\u3002"}}function S(){let R=[],y=["\u6885","\u6CE2","\u6708","\u85E4","\u8449"],v=[],E=!1,I=12,U=[],H=0,$=0,j=()=>Math.floor(Qf()*(x?5:4));for(let P=0;P<6;P++)for(let z=0;z<6;z++)R.push({x:95+z*106,y:161+P*106,k:j(),i:z,j:P,dy:0});let q=(P,z)=>Math.abs(P.i-z.i)+Math.abs(P.j-z.j)===1;function G(){R.some(P=>R.filter(z=>z.k===P.k&&q(P,z)).length>=2)||(R[1].k=R[6].k=R[0].k)}G();function O(P,z){let V=R.find(ee=>Ys(P-ee.x,z-ee.y)<47);if(!V||E)return;let k=v.at(-1);if(!k){v.push(V),u(390,.13,.05);return}if(!(!q(k,V)||V.k!==k.k)){if(v.at(-2)===V){v.pop();return}if(v.includes(V)){E=!0,u(1180,.43,.11,1570);return}v.push(V),u(390+v.length*58,.18,.06)}}function se(){v=[],E=!1}function ie(){if(v.length<3){se();return}let P=E?R.filter(V=>V.k===v[0].k):v,z=P.length+Math.max(0,v.length-3)*2;E&&$++,H=Math.max(H,v.length),I--,f(z),h(v.at(-1).x,v.at(-1).y,(E?"\u4E00\u6589\u958B\u82B1\uFF01 ":"")+"+"+z),u(180,.46,.12,52);for(let V of P)U.push({x:V.x,y:V.y,col:Ec[V.k],age:0});for(let V=0;V<6;V++){let k=R.filter(oe=>oe.i===V),ee=k.filter(oe=>!P.includes(oe)).map(oe=>({k:oe.k,j:oe.j}));for(let oe=5;oe>=0;oe--){let ge=ee.pop();k[oe].k=ge?ge.k:j(),k[oe].dy=ge?(ge.j-oe)*106:-106*(oe+1)}}if(G(),se(),!I){for(let V of R)V.dy=0;p()}}function N(P){m("#211739","#07152e");for(let z of R){z.dy=Math.min(0,z.dy+P*1800);let V=z.x,k=z.y+z.dy;if(k<90)continue;let ee=v.includes(z)||E&&v[0].k===z.k;l(V,k+5,46,46,fs),c(V,k,42,vt,Ec[z.k],"#371535"),a(V,k,45,ee?vt:"#fff7cd44",ee?6:2),o(y[z.k],V,k,33,fs)}for(let z=1;z<v.length;z++){let V=v[z-1],k=v[z];r(V.x,V.y,k.x,k.y,"#fffad9b0",9)}U=U.filter(z=>(z.age+=P)<.48);for(let z of U)for(let V=0;V<14;V++){let k=z.age/.48,ee=86*k,oe=V*Mr/7;l(z.x+$f(oe)*ee,z.y+mi(oe)*ee+k*k*24,5-4*k,5-4*k,V%2?vt:z.col)}d("\u6B8B\u308A "+I+" \u624B","\u6700\u9577 "+H+" \u7389"),o(E?"\u540C\u3058\u8272\u304C\u3059\u3079\u3066\u958B\u304F\uFF01":v.length?v.length+" \u7389\u3000\u3064\u306A\u304E\u4E2D":"\u56DB\u89D2\u304F\u56F2\u3093\u3067\u3001\u4E00\u6589\u958B\u82B1",360,767,30,ei)}let K,F;function W(P,z){K=P,F=z,O(P,z)}function J(P,z){if(!v.length)return;let V=Math.ceil(Ys(P-K,z-F)/22);for(let k=1;k<=V;k++)O(K+(P-K)*k/V,F+(z-F)*k/V);K=P,F=z}return{draw:N,down:W,move:J,up:ie,cancel:se,result:()=>"\u6700\u9577 "+H+" \u7389\u3000\u4E00\u6589\u958B\u82B1 "+$+"\u56DE"}}function w(){let R=Array.from({length:12},(K,F)=>({row:Math.floor(F/4),slot:F%4,tilt:0,fall:null,flash:0})),y=8,v,E,I=0,U=0,H=0,$=0,j=!1;function q(K){let F=[2.05,1.42,.83][K.row]*(x?1.58:1);return[120+160*K.slot+mi(g()*F+K.row*2)*[62,43,x?35:0][K.row],200+K.row*190]}function G(K,F,W){if(t.save(),t.translate(F,W),K.fall!==null){let J=g()-K.fall;t.translate(K.dir*J*108,730*J*J-145*J),t.rotate(K.dir*5*J),t.globalAlpha=Math.max(0,1-J*1.7)}else t.rotate(K.tilt*.37);if(K.row===2){s(-49,-41,98,94,"#752334",8),s(-46,-39,92,84,"#148d9a",6),s(-51,-49,102,24,"#53c7c6",5),s(-8,-50,16,96,ei,1);for(let J of[-1,1])l(14*J,-51,18,9,ei,J*-.47);s(-30,-14,60,34,vt,5),o("\u83D3\u5B50",0,4,21,fs)}else{let J=K.row===0;c(0,5,53,vt,J?"#ffa920":"#e44129",J?"#ab460b":"#8b1326"),l(0,-10,42,29,"#fff0cc");for(let P of[-1,1])l(P*17,-10,8,9,fs),l(P*15,-13,2,3,"white"),r(9*P,-22,27*P,-25,fs,4),r(9*P,3,25*P,8,"#752334",3),r(31*P,25,36*P,15,vt,3);o(J?"\u798F":"\u796D",0,32,23,vt)}K.flash>g()&&a(0,0,56,vt,5),t.restore()}function O(K,F){y&&g()>=$&&(v={x:K,y:F})}function se(K,F){v&&(v={x:K,y:F})}function ie(){if(!v)return;let{x:K,y:F}=v;if(v=null,K<0||K>720||F<85||F>682)return;y--,$=g()+.34,E={x:K,y:F,start:g()};let W=R.find(k=>{let[ee,oe]=q(k);return k.fall===null&&Ys(K-ee,F-oe)<56});if(!W){I=0,h(K,F,"\u306F\u305A\u308C",vt),u(190,.14,.05,90);return}let[J,P]=q(W);if(!W.tilt&&Ys(K-J,F-P)>(x?29:39)){W.tilt=K<J?-1:1,W.flash=g()+.23,I=0,h(J,P,"\u3042\u3068\u4E00\u56DE\uFF01",vt),u(312,.13,.08,163);return}W.dir=K<J?-1:1,W.fall=g(),U++,I++,H=Math.max(I,H);let z=R.every(k=>k.row!==W.row||k.fall!==null),V=[5,3,2][W.row]+Math.min(2,I-1)+(z?5:0);f(V),h(J,P,(z?"\u4E00\u6BB5\u5236\u8987\uFF01":I>1?I+"\u9023\u7D9A ":"\u7372\u5F97\uFF01")+" +"+V),u(490+I*68,.25,.1,1230)}function N(){m("#832536","#220e24");for(let K=0;K<3;K++){let F=200+K*190;s(17,F-88,686,161,"#39172bc4",10);for(let J=0;J<15;J++)r(27+J*47,F-78,27+J*47,F+57,"#fff2ad10",3);let W=t.createLinearGradient(0,F-87,0,F+50);W.addColorStop(0,"#ffb34860"),W.addColorStop(1,"#ff944400"),s(20,F-87,680,143,W),s(14,F+52,692,37,"#6c2b1c",6),s(14,F+52,692,9,"#e19a53",4),s(295,F+57,130,35,vt,4),o(["\u798F\u30005\u70B9","\u796D\u30003\u70B9","\u83D3\u5B50 2\u70B9"][K],360,F+75,23,fs)}for(let K of R)(K.fall===null||g()-K.fall<.6)&&G(K,...q(K));d("\u6B8B\u308A "+y+" \u56DE",I+" \u9023\u7D9A\u3000"+U+" \u500B\u7372\u5F97");for(let K=0;K<8;K++)l(178+52*K,715,14,14,K<y?ei:"#623343");o("\u4E00\u6BB5\u3059\u3079\u3066\u843D\u3068\u3059\u3068 \uFF0B5 \u70B9",360,764,28,vt),v&&(a(v.x,v.y,x?29:39,vt,4),l(v.x,v.y,5,5,vt)),E&&g()<$&&a(E.x,E.y,9+170*(g()-E.start),ei,4),!y&&!j&&g()>$+.32&&(j=!0,p())}return{draw:N,down:O,move:se,up:ie,cancel(){v=null},result:()=>U+"\u500B\u7372\u5F97\u3000\u6700\u9577 "+H+"\u9023\u7D9A"}}return{16:w,12:b,13:_,14:A,15:S}[i]()}var mi,$f,Mr,Ys,Qf,Ci,vt,ei,Aa,fs,Ec,v0=Ft(()=>{({sin:mi,cos:$f,PI:Mr,hypot:Ys,random:Qf}=Math),Ci=(i,e,t)=>Math.min(t,Math.max(e,i)),vt="#fff1cd",ei="#ffcb62",Aa="#76f4d4",fs="#17162d",Ec=["#f35750","#2caccd","#eea423","#9966cd","#21987d"]});function pt(i,e,t,n=i){br&&Km(i,e,t,n)}function nd(){if(window.AudioContext){if(Zs){Zs.resume();return}Zs=new AudioContext,Zs.resume(),Xm(Zs,br)}}function Ea(){return _0(Ct,{c:De,bg:No,rect:Dt,line:Pa,text:It,ring:Hn,oval:yt,ball:Ii,pop:ti,tone:pt,finish:$s,hard:Ht,get time(){return Xe},award(i){Mt+=i}})}function S0(i){let e=Ic("yoiBest"+i,0),t=Ic("yoiHard"+i,0);return(t>=b0[i]?"\u7686\u4F1D\u3000":"")+(e||t?"\u4E26 "+e+"\u3000\u4E0A "+t:"\u672A\u6311\u6226")}function Ic(i,e){try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}}function td(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}function yt(i,e,t,n,s,r=0){De.fillStyle=s,De.beginPath(),De.ellipse(i,e,t,n,r,0,Pc),De.fill()}function Hn(i,e,t,n,s=4,r=1){De.beginPath(),De.arc(i,e,t,-Lo/2,Pc*r-Lo/2),De.strokeStyle=n,De.lineWidth=s,De.stroke()}function Dt(i,e,t,n,s,r=12){De.fillStyle=s,De.beginPath(),De.roundRect(i,e,t,n,r),De.fill()}function It(i,e,t,n=32,s=An){De.fillStyle=s,De.font="bold "+n+'px "Hiragino Sans",sans-serif',De.textAlign="center",De.textBaseline="middle",De.fillText(i,e,t)}function Pa(i,e,t,n,s,r=5){De.strokeStyle=s,De.lineWidth=r,De.lineCap="round",De.beginPath(),De.moveTo(i,e),De.lineTo(t,n),De.stroke()}function No(i,e){let t=De.createLinearGradient(0,0,0,Rc);t.addColorStop(0,i),t.addColorStop(1,e),Dt(0,0,id,Rc,t,0)}function Ii(i,e,t,n,s,r){let o=De.createRadialGradient(i-t*.35,e-t*.45,0,i,e,t);[n,s,r].forEach((a,l)=>o.addColorStop(l*.5,a)),yt(i,e,t,t,o)}function ti(i,e,t,n=ms){ds={x:i,y:e,msg:t,color:n,t:.76};for(let s=0;s<13;s++){let r=s*2.4,o=60+js()*175;Ra.push({x:i,y:e,vx:o*gi(r),vy:o*Tn(r),t:.53,color:n})}}function $s(){if(cn!=="play")return;cn="end",gs=null;let i=Mt>=wr(),e=!In.has(Ct);i&&(In.add(Ct),td("uribooStamps",[...In])),Mt>Sr&&td((Ht?"yoiHard":"yoiBest")+Ct,Mt),pt(i?523:247,.55,.1,i?1046:146);let t=Mt>=wr()*1.35?"\u7279\u7D1A":i?Ht?"\u7686\u4F1D":"\u5408\u683C":"\u3042\u3068"+(wr()-Mt)+"\u70B9";Do.textContent=t+"\u3000"+Mt+"\u70B9\u3000"+(Mt>Sr?"\u65B0\u8A18\u9332\uFF01":"\u6700\u9AD8 "+Sr+"\u70B9"),Uo.hidden=!1,Uo.textContent="\u518D\u6311\u6226",sn("mode").hidden=!1,sn("rules").textContent=(i&&e?"\u796D\u308A\u5370 "+In.size+"/9\u3000":"")+(Ia.result?.()||"")}function eb(){let i=[],e=100,t=null,n=[],s=0,r=null,o=Ht?1:2,a=[0,0,0],l=0;function c(x){let g=js()*Pc,m=x%7===0?3:x%3===0?2:1;return{x:78+js()*560,y:155+js()*560,a:g,r:m,phase:x*5,speed:(46+26*m+js()*24)*(Ht?1.38:1)}}for(let x=0;x<14;x++)i.push(c(x));function h(x,g){g<88||(t={x,y:g,start:Xe,pressed:performance.now()},n.push({x,y:g,t:0}),pt(310,.13,.05,480))}function u(x,g){t&&(e-=Ks(x-t.x,g-t.y)*.029,t.x=x,t.y=g)}function f(){if(!t)return;let{x,y:g,start:m,pressed:d}=t;t=null;let M=Math.max(Xe-m,(performance.now()-d)/1e3);if(M<.18&&o){o--,r={x,y:Math.max(138,g),until:Xe+2.55},n.push({x,y:g,t:0}),pt(810,.24,.07,460);return}let b=0,_=0;M>=.18&&e>0&&(i=i.filter(S=>Ks(S.x-x,S.y-g)>88?!0:(a[S.r-1]++,_+=S.r,b++,!1)));let A=Math.min(...a);A&&(l+=A,_+=A*3,a=a.map(S=>S-A)),e-=b?5+2*b:12,s+=b,_+=Math.max(0,b-1)*2,Mt+=_,ti(x,g,b?(A?"\u4E09\u8272\u63C3\u3044\uFF01 ":b>1?b+"\u5339\u4E00\u7DD2\uFF01 ":"")+"+"+_:M<.18?"\u3082\u3046\u5C11\u3057\u9577\u62BC\u3057":"\u9003\u3052\u305F\u2026",b?ms:An),n.push({x,y:g,t:0}),pt(b?590:270,.21,.11,b?1190:105),(!i.length||e<=0)&&$s()}function p(x){No("#13768a","#062137");for(let g=0;g<60;g++){let m=g*101%720,d=g*137%800;yt(m+Tn(Xe*2+g)*8,d,14+10*gi(Xe+g),2,"#96faff22")}if(r&&Xe>=r.until&&(r=null),r){let g=(r.until-Xe)/2.55;Hn(r.x,r.y,74,"#ffef995e",3,g);for(let m=0;m<17;m++){let d=m*2.4+Xe*.47,M=(m+1)*3.4*g;yt(r.x+gi(d)*M,r.y+Tn(d)*M,4,3,ms)}}if(t){e-=x*10;let{x:g,y:m}=t;Pa(g,m,g+65,m+211,"#b82324",20),yt(g,m,89,89,"#fff7df88"),Hn(g,m,90,"#f44732",10),Hn(g,m,99,Xe-t.start>.53?Js:Xe-t.start>=.18?"#83ffce":"#fff7c3",7,Math.min(1,(Xe-t.start)/.18)),e<=0&&(t=null,$s())}for(let g of i){g.a+=Tn(Xe*2+g.phase)*x*.69;let m=t?Ks(t.x-g.x,t.y-g.y):999;if(r){let _=r.x+gi(g.phase+Xe)*42-g.x,A=r.y+Tn(g.phase+Xe)*42-g.y;if(Ks(_,A)<267){let S=Math.atan2(A,_)-g.a;g.a+=Math.atan2(Tn(S),gi(S))*Math.min(1,x*6)}}t&&m<135&&Xe-t.start>.53&&(g.a=Math.atan2(g.y-t.y,g.x-t.x));let d=g.speed*x*(m<135&&Xe-t.start>.53?2.1:1);g.x+=gi(g.a)*d,g.y+=Tn(g.a)*d,(g.x<48||g.x>672)&&(g.a=Lo-g.a,g.x=Math.max(48,Math.min(672,g.x))),(g.y<137||g.y>753)&&(g.a=-g.a,g.y=Math.max(137,Math.min(753,g.y)));let M=[0,"#fd512b","#222339","#ffc341"][g.r];De.save(),De.translate(g.x,g.y),De.rotate(g.a),yt(-4,13,46,19,"#011c364d");for(let _ of[-1,1])yt(-42,_*11+9*Tn(Xe*10+g.phase),25,10,M,-_*.61),yt(1,_*19,17,7,M,-_*.75);let b=De.createLinearGradient(0,-21,0,21);b.addColorStop(0,["","#ffca78","#787896","#fff6aa"][g.r]),b.addColorStop(.41,M),b.addColorStop(1,["","#a61d14","#101326","#be5016"][g.r]),yt(0,0,37,21,b),g.r===1&&yt(-9,-6,15,9,"#fff4d8");for(let _=-2;_<=2;_++)for(let A=-1;A<=1;A++)De.beginPath(),De.arc(_*7-4,A*9+2*(_%2),5,2,4.2),De.lineWidth=1.25,De.strokeStyle="#fff8dd66",De.stroke();yt(5,-11,15,3,"#ffffff77");for(let _ of[-1,1])yt(24,11*_,6,6,An),yt(26,11*_,3.5,4,"#121321");De.restore()}n=n.filter(g=>(g.t+=x)<.7);for(let g of n)De.globalAlpha=1-g.t/.7,Hn(g.x,g.y,30+150*g.t,"#cfffff",4),De.globalAlpha=1;Dt(0,0,720,88,"#071b2be8",0),It("\u990C \xD7 "+o,76,44,30,ms),Dt(142,33,295,22,"#425469"),Dt(142,33,Math.max(.1,e*2.95),22,e>30?"#6de6c4":Js),It("\u30DD\u30A4",287,45,20,"#152942"),It(Math.max(0,Math.ceil(32-Xe))+" \u79D2",596,45,37),Dt(230,744,260,50,"#101728de",24),a.forEach((g,m)=>{Ii(258+m*84,768,14,An,[Js,"#292336",ms][m],"#201721"),It(g,294+m*84,769,26)}),Xe>=32&&$s()}return{draw:p,down:h,move:u,up:f,cancel(){t=null},result:()=>s+"\u5339\u3059\u304F\u3063\u305F\uFF01\u3000\u4E09\u8272\u63C3\u3044 "+l+"\u56DE"}}function tb(){let i=0,e=0,t=[],n=[],s=null,r=0,o=0,a=0,l=0,c=Ht?26:40,h=["#ef3858","#1976df","#159c69"],u=["\u82FA","\u30BD\u30FC\u30C0","\u62B9\u8336"];function f(){t=[],n=[],s=null;let m=Math.floor(js()*3);for(let d=0;d<3;d++)for(let M=0;M<4;M++){let b=227+M*88,_=360+(d-1)*(128+M*24)+Tn(M*2+i)*36;if(i===1&&([_,b]=[155+M*134,230+d*118+gi(M)*31]),i===2){let A=d*Pc/3+M*.36;_=360+(85+M*51)*gi(A),b=362+(71+M*39)*Tn(A)}t.push({x:_,y:b,k:(d+m)%3})}}f();function p(m,d){if(!s||o)return;if(d<136||d>564||m<71||m>649){s=null;return}let M=Math.ceil(Ks(m-s.x,d-s.y)/10)||1;for(let b=1;b<=M;b++){let _=s.x+(m-s.x)*b/M,A=s.y+(d-s.y)*b/M;for(let S of t)S.done||Ks(S.x-_,S.y-A)>38||(S.k===e?(S.done=!0,Mt++,++a===4&&(l++,Mt+=3,ti(S.x,S.y,"\u3072\u3068\u7B46 +3")),pt(470+Mt*12,.16,.05,690+Mt*12)):S.hit||(a=0,S.hit=!0,r++,Mt--,ti(S.x,S.y,"\u9055\u3046\u5473 \u22121",Js),pt(165,.13,.06)))}Ks(s.x-m,s.y-d)>2&&(n.push({...s,u:m,v:d,k:e}),s={x:m,y:d}),t.every(b=>b.done)&&(o=.64,ti(360,330,"\u5B8C\u6210\uFF01"),pt(780,.38,.12,1560))}function x(m,d){if(d>660){e=Math.min(2,Math.max(0,Math.floor(m/240))),pt(540,.09,.05);return}a=0,s={x:m,y:d},p(m,d)}function g(m){o&&(o-=m,o<=0&&(o=0,i===2?$s():(i++,f()))),No("#0c3853","#135d73");for(let d=0;d<8;d++)for(let M=0;M<7;M++)Hn(d*106+M%2*53,140+M*91,52,"#c9ffff13",4);It("\u6CE8\u6587 "+(i+1)+" / 3",157,58,36),It(Math.max(0,Math.ceil(c-Xe))+" \u79D2",578,58,36),yt(360,586,282,49,"#062c48"),yt(360,465,306,193,"#227698"),yt(360,376,307,244,"#edfaff");for(let d=0;d<130;d++){let M=d*2.4,b=Math.sqrt(d/130);yt(360+277*b*gi(M),373+216*b*Tn(M),24,18,d%2?"#d5f3ff":"#fbffff")}for(let d of n)Pa(d.x,d.y,d.u,d.v,h[d.k]+"a8",28);for(let d of t)yt(d.x,d.y,33,33,h[d.k]),Hn(d.x,d.y,33,"white",4),It(d.done?"\u2713":["\u82FA","\u30BD","\u8336"][d.k],d.x,d.y,31,"white");for(let d=0;d<3;d++)Dt(14+d*240,680,212,100,e===d?An:"#091f39",30),yt(57+d*240,730,19,19,h[d]),It(u[d],139+d*240,731,34,e===d?"#1e3441":An);Xe>=c&&(Mt=Math.max(0,Mt),$s())}return{draw:g,down:x,move:p,up(){s=null},cancel(){s=null},result:()=>"\u3072\u3068\u7B46 "+l+"\u56DE\u3000\u5473\u306E\u9593\u9055\u3044 "+r+"\u56DE"}}function nb(){let i=[],e=-1,t=[0,0],n=0,s=0,r=["0.0.1.1.","0.1.0.1.","001.1.0.","1.001.1.","010.110.","1.0.011.","001.001.","1010101."],o=0,a=-1,l=Ht?.209:.254,c=1.8+64*l,h=js()<.5?1:0;for(let[p,x]of[...r.join("")].entries())(x!=="."||Ht&&p%5===1)&&i.push({t:1.8+p*l,k:(x==="."?p%2:Number(x))^h});function u(p){if(t[p]=.13,pt(p?430:160,.23,.18,p?175:45),Xe>=c){p!==a&&(a=p,o++,Mt+=35,ti(360,445,"\u9023\u6253 \xD7 "+o));return}let x=i.find(m=>!m.done&&m.k===p&&Math.abs(m.t-Xe)<.168);if(!x){ps=0,Mt=Math.max(0,Mt-25),ti(180+p*360,540,"\u7A7A\u632F\u308A",An);return}x.done=!0,ps++,n=Math.max(n,ps);let g=Math.abs(x.t-Xe)<.089;g&&s++,Mt+=(g?100:60)+Math.min(ps,20)*2,ti(180+360*p,544,g?"\u6975\uFF01":"\u826F",g?ms:An)}function f(p){No("#24132a","#612738");let x=Math.floor((Xe-1.8)/(l*2));x>=0&&x!==e&&(e=x,pt([392,440,523,587,659,587,523,440][x%8],.35,.042),pt(920,.09,.032));for(let g=0;g<2;g++){let m=180+g*360,d=g?y0:Js;t[g]-=p,Dt(m-128,0,256,800,"#100e24a6",0);for(let M=0;M<6;M++)Pa(m-125,((Xe-1.8)*397+M*202+808)%1010,m+125,((Xe-1.8)*397+M*202+808)%1010,"#fff7d322",3);Hn(m,590,73,An,6),Hn(m,590,61,d,8),Dt(m-151,679,302,98,t[g]>0?An:d,36),It(g?"\u30AB\u30C3\u3000J":"\u30C9\u30F3\u3000F",m,729,38,"#26162a")}for(let g of i){if(g.done)continue;if(Xe>g.t+.168){g.done=!0,ps=0,ti(180+360*g.k,550,"\u60DC\u3057\u3044",An);continue}let m=590-(g.t-Xe)*397;if(m<-60)continue;let d=180+360*g.k;yt(d,m,43,43,g.k?y0:Js),Hn(d,m,43,An,5),It(g.k?"\u53F3":"\u5DE6",d,m,29,"#271529")}Dt(243,18,234,62,"#201322e6"),It(ps+" \u9023\u6253",360,51,33,ms),Xe>=c&&(Dt(26,207,668,152,"#f9c053",24),It("\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",360,252,46,"#4e1622"),It(o+" \u6253\u3000\u3042\u3068 "+Math.max(0,c+3-Xe).toFixed(1)+" \u79D2",360,321,38,"#4e1622"),Xe>=c+3&&$s())}return{draw:f,down:p=>u(p>=360?1:0),result:()=>"\u6975 "+s+"\u56DE\u3000\u6700\u9577 "+n+" \u9023\u6253\u3000\u4E71\u6253 "+o+"\u56DE"}}function ib(){let i=Array.from({length:9},(a,l)=>({x:144+l%3*216,y:218+Math.floor(l/3)*216,phase:0,heat:0})),e=0,t=0,n=0,s=Ht?.21:.35;function r(a,l){let c=i.find(h=>Ks(h.x-a,h.y-l)<102);if(c){if(c.phase===3){c.phase=0,c.heat=0,pt(125,.09,.09);return}if(c.phase&&c.heat<1){ti(c.x,c.y,"\u307E\u3060\uFF01",An);return}c.phase?c.heat>1+s&&(c.ideal=!1):c.ideal=!0,c.heat=0,++c.phase===3?(c.phase=0,t++,c.ideal&&n++,Mt+=c.ideal?2:1,ps++,ti(c.x,c.y,c.ideal?"\u7D76\u54C1 +2":"\u713C\u3051\u305F +1"),pt(620,.2,.11,930)):(c.speed=(.33+js()*.15)*(1+Xe/100)*(Ht?1.33:1),pt(c.phase===1?210:440,.14,.09,153))}}function o(a){No("#512419","#221b1d"),Dt(18,110,684,650,"#282634",38),It("\u713C\u304D\u4E0A\u304C\u308A "+t+" \u500B",204,62,36),It(Math.max(0,Math.ceil(32-Xe))+" \u79D2",570,62,36);for(let l of i){let{x:c,y:h}=l;if(Ii(c,h,97,"#030409","#141015","#524340"),!l.phase){It("\uFF0B",c,h,56,"#baa486");continue}l.phase<3&&(l.heat+=a*l.speed)>1.83&&(l.phase=3,e++,ps=0,ti(c,h,"\u7126\u3052\u305F",Js),pt(173,.26,.055,70));let u=l.heat>=1,f=l.phase===3;f?Ii(c,h,83,"#54312a","#341717","#170f13"):u?Ii(c,h,83,"#ffe28e","#e78321","#863215"):Ii(c,h,83,"#fffbce","#f8cc8c","#cd7f42");for(let p=0;p<14;p++)yt(c+Tn(p*8)*61,h+gi(p*17)*44,6,4,p%2?"#bd5428":"#648434",p);Hn(c,h,90,f?Js:u?l.heat<=1+s?"#6dfed4":ms:An,9,f?1:u?Math.max(0,(1.83-l.heat)/.83):l.heat),Dt(c-62,h-25,124,50,"#281614cf",25),It(f?"\u6368\u3066\u308B":u?l.phase===1?"\u8FD4\u3059":"\u53D6\u308B":l.phase===1?"\u8868":"\u88CF",c,h,31,u?ms:An);for(let p=0;p<4;p++)yt(c+Tn(Xe*3+p*8)*42,h-43-(Xe*92+p*23)%87,9,19,"#fff4d62a")}Xe>=32&&$s()}return{draw:o,down:r,result:()=>"\u5B8C\u6210 "+t+"\u500B\u3000\u7D76\u54C1 "+n+"\u500B\u3000\u7126\u3052 "+e+"\u500B"}}function sb(){let i=0,e={3:"\u30D1\u30EA\u30C3\u3002\u7518\u9178\u3063\u3071\u3044\u679C\u6C41\u304C\u5E83\u304C\u3063\u305F\u3002",5:"\u3075\u308F\u3063\u3068\u6EB6\u3051\u3066\u3001\u6307\u5148\u306B\u7802\u7CD6\u304C\u6B8B\u3063\u305F\u3002",6:"\u7126\u304C\u3057\u91A4\u6CB9\u306E\u9999\u308A\u304C\u9F3B\u306B\u629C\u3051\u305F\u3002",7:"\u30AB\u30E9\u30F3\u3002\u74F6\u306E\u4E2D\u3067\u30D3\u30FC\u7389\u304C\u9CF4\u3063\u305F\u3002"};function t(){No("#19172f","#8e3630");for(let s=0;s<32;s++)yt(s*79%728,80+s*157%668,8+s%6*6,8+s%6*6,"#ffb75c25");if(De.save(),De.translate(360,385+Tn(Xe*3)*9),Ct!==7&&Dt(-13,65,26,240,"#dfad69"),De.beginPath(),De.rect(-300,-320+i*185,600,550-i*185),De.clip(),Ct===3)Ii(0,-11,185,"#ff9d67","#ed2821","#730c21"),yt(-76,-104,56,23,"#fff4d8cc",-.51),yt(-128,-54,10,15,"#ffea99");else if(Ct===5)for(let s=0;s<24;s++)Ii(Tn(s*4)*109,gi(s)*129-40,98,"#fff4ef","#ffc3cc","#eea5c7");else if(Ct===6)for(let s=-2;s<=2;s++)for(let r=0;r<10;r++)Ii(s*48,r*45-238,27,(s+r)%5?"#fff698":"#e0a451","#efaf15","#88380f");else Dt(-113,-99,226,301,"#64cccd",49),Dt(-48,-254,96,196,"#83e2dd"),yt(0,-90,111,67,"#64cccd"),Ii(0,-186,37,"#ffffff","#37adbe","#216583"),Dt(-70,-272,140,49,"#1b69a2"),Dt(-110,-25,220,130,"#fff5db"),It("\u30E9\u30E0\u30CD",0,42,48,"#185383"),Dt(-91,-98,17,232,"#ffffffaa");De.restore(),It(i===3?"\u3054\u3061\u305D\u3046\u3055\u307E":Ct===7?"\u30BF\u30C3\u30D7\u3067\u98F2\u3080":"\u30BF\u30C3\u30D7\u3067\u3072\u3068\u53E3",360,742,35)}function n(){pt(Ct===7?1050:320,.16,.1,Ct===7?660:135),++i===3&&(Ca.add(Ct),td("yoiSnacks",[...Ca]),Do.textContent=e[Ct],cn="eaten")}return{draw:t,down:n}}function Dc(i){Ia.draw(i);for(let e of Ra)e.t-=i,e.x+=e.vx*i,e.y+=e.vy*i,e.vy+=330*i,e.t>0&&yt(e.x,e.y,5,5,e.color);if(Ra=Ra.filter(e=>e.t>0),ds&&(ds.t-=i)>0){let e=Math.max(157,Math.min(563,ds.x)),t=Math.max(60,ds.y-90+ds.t*36);Dt(e-153,t-30,306,60,"#0a1026e8",22),It(ds.msg,e,t,31,ds.color)}if(cn==="play"&&Cc[Ct]){let e=Mt+" / "+wr()+" \u70B9\u3000\u3000\u6700\u9AD8 "+Sr+"\u70B9";Do.textContent!==e&&(Do.textContent=e)}}function w0(){let i=Mt>=wr(),e=Mt>Sr;Dt(0,0,id,Rc,"#09082383",0),Dt(72,201,576,398,"#261531",32),Dt(79,208,562,384,"#ffd184",29),Dt(83,212,554,376,"#fff1ce",26);for(let n=0;n<10;n++)for(let s=1;s<=4;s++)De.beginPath(),De.arc(96+n*59,578,s*7,Lo,2*Lo),De.strokeStyle="#c3855566",De.lineWidth=2,De.stroke();let t="#452336";It(Ht?"\u4E0A\u3000\u7D1A\u3000\u306E\u3000\u8A18\u3000\u9332":"\u672C\u3000\u65E5\u3000\u306E\u3000\u8A18\u3000\u9332",360,276,31,t),Pa(143,315,577,315,"#be8a58",2),It(Mt+" \u70B9",338,407,84,t),It(i?e?"\u81EA\u5DF1\u65B0\u8A18\u9332\uFF01":"\u304A\u898B\u4E8B\uFF01":"\u3042\u3068 "+(wr()-Mt)+" \u70B9\u3067"+(Ht?"\u7686\u4F1D":"\u796D\u308A\u5370"),360,507,34,"#963326"),i&&(De.save(),De.translate(559,374),De.rotate(-.23),Hn(0,0,58,"#bb3722",6),Hn(0,0,50,"#bb3722",2),It(Ht?"\u7686\u4F1D":"\u5408\u683C",0,0,38,"#bb3722"),De.restore())}function T0(i){if(cn!=="play"||!Pi)return;let e=Math.max(0,Math.min(.08,(i-ed)/1e3));ed=i,Xe+=e,Dc(e),cn==="end"&&w0(),cn==="play"&&(Lc=requestAnimationFrame(T0))}function A0(){cancelAnimationFrame(Lc),Mt=ps=Xe=0,gs=ds=null,Ra=[],Sr=Ic((Ht?"yoiHard":"yoiBest")+Ct,0),Ia=(Cc[Ct]||sb)(),sn("rules").textContent=$M[Ct]||"\u5E97\u4E3B\u300C\u3044\u3089\u3063\u3057\u3083\u3044\u3001\u3072\u3068\u3064\u3069\u3046\u305E\uFF01\u300D"}function E0(){sn("mode").hidden=!0,cn!=="preview"&&A0(),cn="play",Uo.hidden=!0,ed=performance.now(),Dc(0),Lc=requestAnimationFrame(T0)}function sd(i,e){let t=Tr.getBoundingClientRect();Ia[i]?.((e.clientX-t.left)*id/t.width,(e.clientY-t.top)*Rc/t.height),cn==="end"?w0():cn!=="play"&&Dc(0)}function rb(i){gs===i.pointerId&&(gs=null,cn==="play"&&sd(i.type==="pointerup"?"up":"cancel",i))}function R0(i,e,t){Pi=!0,M0=t,Ct=i,sn("hud").hidden=!0,sn("overlay").hidden=!1,sn("title").textContent=e,Ht=!1,C0()}function C0(){if(sn("mode").hidden=!Cc[Ct],sn("mode").textContent=Ht?"\u4E26\u306B\u623B\u3059":"\u4E0A\u7D1A\u306B\u6311\u6226",A0(),cn="preview",Dc(0),Uo.hidden=!1,Uo.textContent="\u904A\u3076",!Cc[Ct]){Do.textContent=Ca.has(Ct)?"\u304A\u304B\u308F\u308A":"\u591C\u5E97\u306E\u5473\u898B",E0();return}Do.textContent=(Ht?"\u4E0A\u7D1A\u3000":"\u4E26\u3000")+wr()+"\u70B9\u3067"+(Ht?"\u7686\u4F1D":"\u796D\u308A\u5370")+"\u3000\u6700\u9AD8 "+Sr+"\u70B9"}var sn,Tr,De,Pi,In,Zs,br,Lo,Tn,gi,Ks,js,Pc,id,Rc,An,Js,y0,ms,Do,Uo,Ct,M0,Lc,cn,Xe,ed,Mt,ps,ds,Ra,gs,Ia,Sr,Ht,Cc,$M,QM,b0,wr,Ca,I0=Ft(()=>{gf();v0();sn=i=>document.getElementById(i),Tr=sn("board"),De=Tr.getContext("2d"),Pi=!1,In=new Set;try{for(let i of JSON.parse(localStorage.uribooStamps||"[]"))[0,1,2,4,12,13,14,15,16].includes(i)&&In.add(i)}catch{}br=!0;sn("sound").onclick=()=>{br=!br,qm(br),sn("sound").textContent=br?"\u97F3\u3000\u5165":"\u97F3\u3000\u5207",Zs?.resume()};({PI:Lo,sin:Tn,cos:gi,hypot:Ks,random:js}=Math),Pc=2*Lo,id=720,Rc=800,An="#fff1c6",Js="#f65040",y0="#49cedd",ms="#ffc153",Do=sn("score"),Uo=sn("go"),Ht=!1;Cc={0:eb,1:tb,2:nb,4:ib,12:Ea,13:Ea,14:Ea,15:Ea,16:Ea},$M={16:"\u666F\u54C1\u3092\u30BF\u30C3\u30D7\u3002\u62BC\u3057\u305F\u307E\u307E\u52D5\u304B\u3057\u3066\u96E2\u3057\u3066\u3082OK\u3002\u771F\u3093\u4E2D\u306A\u3089\u4E00\u767A\u3001\u7AEF\u3067\u50BE\u3044\u305F\u3089\u6B21\u306E\u4E00\u56DE\u3067\u843D\u3061\u308B\uFF01",12:"\u4E0B\u306B\u5F15\u304D\u3001\u5DE6\u53F3\u3067\u65B9\u5411\u3092\u8ABF\u6574\u3002\u6C34\u8272\u306E\u8F2A\u304C\u7740\u5730\u70B9\u3002\u540C\u3058\u68D2\u306F\u4E00\u5EA6\u3060\u3051\u3002\u9023\u7D9A\u3067\u5165\u308C\u308B\u3068\u52A0\u70B9\uFF01",13:"\u98A8\u8239\u3092\u62BC\u3055\u3048\u3066\u4E0A\u306E\u6728\u67A0\u3078\u904B\u307C\u3046\u3002\u6025\u3050\u3068\u7CF8\u304C\u5207\u308C\u308B\u3002\u91D1\u306E\u8F2A\u306F4\u70B9\u3001\u307B\u304B\u306F1\u70B9\u3002",14:"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u96E2\u3059\u3068\u7389\u304C\u843D\u3061\u308B\u3002\u843D\u4E0B\u4E2D\u306F\u753B\u9762\u306E\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3057\u3066\u63FA\u3089\u305B\u308B\u30028\u70B9\u306E\u4F4D\u7F6E\u306F\u6BCE\u56DE\u5909\u5316\u3002",15:"\u540C\u3058\u5B57\u3092\u7E26\u6A2A\u306B3\u3064\u4EE5\u4E0A\u306A\u305E\u308B\u3002\u56DB\u89D2\u304F\u4E00\u5468\u3057\u3066\u6700\u521D\u306E\u7389\u306B\u623B\u308B\u3068\u3001\u540C\u3058\u5B57\u304C\u5168\u90E8\u6D88\u3048\u308B\uFF01",0:"\u30BF\u30C3\u30D7\u3067\u990C\u3002\u9577\u62BC\u3057\u3057\u3066\u7DD1\u306E\u8F2A\u3067\u96E2\u305D\u3046\u3002\u8D64\u30FB\u9ED2\u30FB\u91D1\u3092\u63C3\u3048\u308B\u305F\u3073\u306B3\u70B9\u8FFD\u52A0\u3002",1:"\u5473\u3092\u9078\u3073\u540C\u3058\u5370\u3092\u306A\u305E\u308B\u3002\u3072\u3068\u7B46\u30674\u500B\u3064\u306A\u3050\u3068\uFF0B3\u70B9\u3002\u5225\u306E\u5473\u306B\u89E6\u308C\u308B\u3068\u6E1B\u70B9\u3002",2:"\u8F2A\u3067\u8D64\u306F\u5DE6\u3001\u9752\u306F\u53F3\u3002PC\u306F F\u30FBJ\u3002\u91D1\u306E\u5E2F\u304C\u6765\u305F\u3089\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",4:"\u7A74\u306B\u6D41\u3057\u3001\u9EC4\u91D1\u8272\u3067\u8FD4\u3057\u3066\u53D6\u308B\u3002\u4E21\u9762\u3068\u3082\u7DD1\u306E\u76EE\u76DB\u308A\u3067\uFF0B1\u70B9\u3002\u7126\u3052\u305F\u3089\u6368\u3066\u3088\u3046\u3002"},QM={0:14,1:32,2:2300,4:13,12:13,13:20,14:22,15:79,16:22},b0={0:25,1:51,2:3850,4:24,12:23,13:39,14:32,15:100,16:35},wr=()=>(Ht?b0:QM)[Ct];Ca=new Set(Ic("yoiSnacks",[]));Tr.onpointerdown=i=>{cn!=="play"||gs!==null&&Ct!==2||(Ct!==2&&(gs=i.pointerId,Tr.setPointerCapture(gs)),sd("down",i))};Tr.onpointermove=i=>{cn==="play"&&gs===i.pointerId&&sd("move",i)};Tr.onpointerup=Tr.onpointercancel=rb;addEventListener("keydown",i=>{!i.repeat&&Pi&&cn==="play"&&Ct===2&&["KeyF","KeyJ"].includes(i.code)&&Ia.down(i.code==="KeyF"?150:570)});Uo.onclick=E0;sn("back").onclick=()=>{Pi=!1,cn="closed",gs=null,cancelAnimationFrame(Lc),sn("overlay").hidden=!0,sn("hud").hidden=!1,M0()};sn("mode").onclick=()=>{Ht=!Ht,C0()};document.addEventListener("visibilitychange",()=>{document.hidden?Zs?.suspend():br&&Zs?.resume()})});var Fb=og(()=>{af();lf();Rm();Dm();Nm();Hm();gf();$m();e0();n0();s0();l0();h0();ya();x0();$t();I0();var le=i=>document.getElementById(i),Ot=Math.PI,{sin:st,cos:Zt}=Math,P0=72,Ut=()=>(P0=P0*16807%2147483647)/2147483647,Ln=new Ul({canvas:le("view"),antialias:!1}),mt=new _o,ze=new kt(66,1,.047,235);function z0(){Ln.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(144e4/(innerWidth*innerHeight)))),Ln.setSize(innerWidth,innerHeight,!1),ze.aspect=innerWidth/innerHeight,ze.fov=ze.aspect<.85?72:57,ze.updateProjectionMatrix()}z0();addEventListener("resize",z0);mt.fog=new Nl(8807564,.0108);var _d=new $l(16770801,9864932,1.42);mt.add(_d);var ni=new wo(16760971,1.94);ni.position.set(-3,4,-4);mt.add(ni);Ln.shadowMap.enabled=!0;Ln.shadowMap.type=tc;Ln.shadowMap.autoUpdate=!1;Ln.shadowMap.needsUpdate=!0;ni.position.set(-28,35,-17);ni.castShadow=!0;Object.assign(ni.shadow.camera,{left:-31,right:31,top:33,bottom:-33,near:1,far:105});ni.shadow.camera.updateProjectionMatrix();ni.shadow.mapSize.set(1536,1536);ni.shadow.normalBias=.025;ni.shadow.bias=-24e-5;function rn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Hl(n);return s.colorSpace=Pt,s.anisotropy=2,s}function ob(i,e,t){let n=i.createLinearGradient(0,0,0,e);for(let[s,r]of t)n.addColorStop(s,r);i.fillStyle=n,i.fillRect(0,0,i.canvas.width,e)}var k0=new an,hd=new bn(1,16,11),Fo=new zn(1,1,1,20),ko=new Wt,xi=new Vt,ab=new ht,Na=new Map,La=new nt,Er=mt;function bt(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){La.position.set(n,s,r),La.rotation.set(c,h,u,"YXZ"),La.scale.set(o,a,l),La.updateMatrix();let f=i.uuid+e.uuid+Er.uuid;Na.has(f)||Na.set(f,{g:i,m:e,parent:Er,list:[]}),Na.get(f).list.push([La.matrix.clone(),new be(t)])}var V0=(i,e,t,n,s,r,o,a,l,c,h=xi)=>bt(k0,h,i,e,t,n,s,r,o,a,l,c),xn=(i,e,t,n,s,r,o,a=xi)=>bt(hd,a,i,e,t,n,s,r,o),Qs=(i,e,t,n,s,r,o,a)=>bt(Fo,xi,i,e,t,n,s,r,s,o,0,a);function H0(i,e,t,n,s,r,o=0,a=0){bt(ko,new ht({map:i,side:xt,alphaTest:.4}),16777215,e,t,n,s,r,1,a,o)}var G0=new Fs({map:rn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#ffb45bbb"),e.addColorStop(.28,"#ff632d44"),e.addColorStop(1,"#ef551100"),i.fillStyle=e,i.fillRect(0,0,128,128)}),blending:On,depthWrite:!1,transparent:!0});function Ur(i,e,t,n){let s=new ji(G0);s.position.set(i,e,t),s.scale.setScalar(n),mt.add(s)}for(let i=-20;i<=22;i+=7)for(let e=-6;e<=6;e++)Ur(e*.85,3.59+e*e*.029,i,1.68);var Oa=rn(1024,1024,(i,e,t)=>{i.fillStyle="#242030",i.fillRect(0,0,e,t);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let o=r*128+s%2*64,a=s*64,l=40+Ut()*12;i.fillStyle="#95868a",i.beginPath(),i.roundRect(o+1,a+1,126,62,4),i.fill(),i.fillStyle="rgb("+l+","+(l+2)+","+(l+14)+")",i.beginPath(),i.roundRect(o+1,a+2,126,61,3),i.fill()}let n=i.getImageData(0,0,e,t);for(let s=0;s<n.data.length;s+=4){let r=Ut()*24-12;for(let o=0;o<3;o++)n.data[s+o]+=r}i.putImageData(n,0,0)});Oa.wrapS=Oa.wrapT=tn;Oa.repeat.set(3,15);var lb=km(mt,Oa),cb=new ht({map:rn(512,512,(i,e,t)=>{let n=i.createRadialGradient(256,256,0,256,256,256);n.addColorStop(0,"#ff9b47bc"),n.addColorStop(.48,"#ff803a56"),n.addColorStop(1,"#ff742000"),i.fillStyle=n,i.fillRect(0,0,e,t),i.globalCompositeOperation="destination-out";for(let s=0;s<8e3;s++)i.fillStyle="rgba(0,0,0,"+Ut()*.55+")",i.fillRect(Ut()*e,Ut()*t,Ut()*35,2)}),transparent:!0,depthWrite:!1,blending:On});function ud(i,e,t,n){bt(ko,cb,5649702,i,.012,e,t,n,1,-Ot/2)}var hb=["\u5949\u7D0D","\u5BB5\u796D\u308A","\u7D0D\u6DBC"].map(i=>rn(128,448,e=>{e.textAlign="center",e.textBaseline="middle",e.fillStyle=e.strokeStyle="#ffedbf",e.lineWidth=4,e.beginPath(),e.arc(64,66,44,0,2*Ot),e.stroke(),e.font="bold 67px serif",e.fillText("\u796D",64,68),e.font="bold 96px serif",Array.from(i).forEach((t,n)=>e.fillText(t,64,265+(n-(i.length-1)/2)*109)),e.fillRect(10,428,108,4),e.fillRect(10,440,108,4)}));for(let i of[-1,1])for(let e=0;e<6;e++)H0(hb[(e+1+i)%3],i*3.224,2.17,e*6-15,.53,1.81,-i*Ot/2);var Vc=[],ub=[],Hc=["\u91D1\u9B5A\u3059\u304F\u3044","\u304B\u304D\u6C37","\u592A\u9F13\u904A\u3073","\u308A\u3093\u3054\u98F4","\u305F\u3053\u713C\u304D","\u7DBF\u3042\u3081","\u713C\u304D\u3082\u308D\u3053\u3057","\u30E9\u30E0\u30CD"],Gc=new ht({map:rn(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#0b0614ee"),e.addColorStop(.55,"#10081277"),e.addColorStop(1,"#16091300"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),W0=[],Oo=[],fb=gc(mt,!0),Rr=Im(rn),Ar=Pm(rn),db=Lm(),pb=new Vt({side:xt,map:rn(64,256,i=>{i.fillStyle="#343044",i.fillRect(0,0,64,256),i.fillStyle="#fff5d5",i.fillRect(0,0,14,256),i.fillRect(55,0,3,256),i.fillStyle="#dbac63";for(let e=0;e<256;e+=14)i.fillRect(20,e,2,7)})}),L0=new Vt({map:rn(512,64,i=>{i.fillStyle="#fff3d2",i.fillRect(0,0,512,64),i.fillStyle="#302d56";for(let e=0;e<512;e+=12)for(let t=6;t<64;t+=12)i.beginPath(),i.arc(e+(t%24===6?5:0),t,2.7,0,7),i.fill()})}),mb=new zn(.143,.143,.035,40,1,!0),rd=new bn(1,8,6);function X0(i){let e=new Ti(i.map(([n,s])=>new pe(n,s)),32),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=Math.atan2(t.getX(n),t.getZ(n)),r=t.getY(n),o=1+.047*st(9*s+3*r)+.017*Zt(13*s-5*r);t.setXYZ(n,t.getX(n)*o,r,t.getZ(n)*o)}return e.computeVertexNormals(),e}var Uc=fc(),gb=Ar.map(i=>dc(i)),xb=X0([[.173,.17],[.206,.21],[.189,.66],[.194,.94],[.158,1.09],[.211,1.3],[.205,1.345],[.108,1.396],[.05,1.398]]),od=X0([[.066,-.48],[.102,-.45],[.087,-.26],[.092,-.08],[.078,-.016],[.045,.014],[0,.02]]);function Oc(i,e,t,n=!1,s=!1,r=!1){let o=new ct;mt.add(o),Er=o,o.position.set(i,0,e),o.rotation.y=t,bt(ko,Gc,16777215,0,.025,0,1.06,1.26,1,-Ot/2);let a=r?1849189:s?[2706793,7612465,2247243,3748692,2835292][Oo.length%5]:[3430017,6563668,3367774,11747927,4206926,12684669][Math.floor(Ut()*6)],l=s?15655099:Ut()>.5?15373874:11742764,c=Ut()>.5?16104080:13997426,h=Ut()>.5?2431522:5058598,u=(w,R,y)=>{let v=new ct;return v.position.set(w,R,y),o.add(v),Er=v,v},f=Oo.length,p=Ar[f%3===2?3:f%3],x=u(0,0,0),g=[],m=[],d=[],M=[];bt(xb,s||r?Ar[3]:p,a,0,r?.62:0,0,1,r?.56:1,.69);for(let w of[-1,1])bt(db,pb,16777215,0,0,w===1?.008:0,w,1,1);bt(Fo,Ar[2],l,0,.999,0,.211,.198,.155);for(let w of[.909,1.087])bt(Fo,xi,16764807,0,w,0,.212,.006,.157);if(bt(Fo,xi,16108932,0,.997,0,.214,.014,.161),xn(16500087,0,.997,.163,.032,.019,.012),r)bt(Fo,xi,16777215,0,1,.01,.207,.12,.152),bt(Fo,xi,11675940,0,1,.01,.21,.045,.155);else if(s)V0(15458765,0,.822,.143,.326,.41,.021);else{for(let w of[-1,1])bt(hd,Ar[2],l,w*.082,1.022,-.176,.112,.088,.061,.14,0,w*.39),bt(od,Ar[2],l,w*.062,.99,-.189,.82,.49,.32,.13,0,w*.21);xn(16756814,0,1,-.205,.051,.055,.046)}for(let w of[-1,1]){if(g.push(u(.177*w,1.319,0)),r)bt(od,xi,a,0,0,0,1,.61,1.18,-.97,0,.024*w),Qs(16313312,0,-.02,.258,.047,.25,.146),xn(c,0,.107,.283,.055,.059,.05);else{bt(Uc,gb[s?3:Ar.indexOf(p)],a,0,0,0,1,1,1);let R=new ct;Er.add(R),d.push(R),Er=R,xn(c,0,-.014,0,.029,.054,.041);for(let y=0;y<4;y++)bt(rd,xi,c,0,-.06,-.026+y*.017,.012,.036-.004*Math.abs(y-1),.01,-.16,0,-w*.14);bt(rd,xi,c,-w*.017,-.026,.039,.014,.034,.014,-.61,0,.35*w),!s&&w===1&&Oo.length%3===1&&(Qs(12684626,.01,.01,.045,.009,.19,.51),xn(16771524,.01,.157,.13,.128,.127,.015),xn(14563629,.01,.157,.145,.073,.072,.009))}if(m.push(u(.083*w,.39,0)),r)Qs(1515576,0,.135,0,.081,.485),Qs(15852248,0,-.19,0,.061,.243),Qs(2503248,0,-.113,0,.067,.052),xn(4532258,0,-.335,.026,.065,.031,.127),xn(15719878,0,-.302,.03,.05,.029,.091);else{Qs(c,0,.5,0,.042,1),M.push(u(w*.088,0,0)),xn(4532258,0,.032,.024,.061,.025,.121),xn(c,0,.067,.022,.052,.031,.098);for(let R of[-1,1])bt(rd,xi,l,R*.025,.092,.044,.01,.009,.05,0,-R*.52)}}let b=u(0,1.544,0);Qs(c,0,-.132,0,.069,.125);let _=r||s&&f%3!==0?1:f%4===0?2:0,A=.93+.047*(f%4);bt(Rr.face,Rr.faces[_===1?1:0],c,0,0,0,A,1,1),bt(Rr.hairGeo[_],Rr.hairMat,h,0,0,0,A,1,1);for(let w of[-1,1])xn(c,w*.114*A,-.015,.001,.019,.034,.022),xn(12020308,w*.122*A,-.015,.016,.01,.022,.008),_!==1&&xn(16767647,w*.121*A,-.052,.014,.008,.012,.008);if(r||s&&_===1){bt(mb,L0,16777215,0,.069,-.013,A,1,1.173,.06,0,.038);for(let w of[-1,1])bt(od,L0,16777215,.062,.064,-.169,.197,.38,.08,.21,0,w*.46)}else if(_===0){bt(hd,Rr.hairMat,h,0,.144,-.107,.084,.076,.094);for(let w=0;w<6;w++)xn(16745572,.12,.101+.027*st(w*1.047),.03+.027*Zt(w*1.047),.017,.018,.018);xn(16435269,.137,.101,.03,.012,.012,.012)}o.scale.setScalar(s?.966+.023*(f%5):.88+Ut()*.14),r&&o.scale.setScalar(1),b.userData.expression=new Qe;let S={fan:f%3===1,carry:r,p:o,body:x,head:b,arms:g,legs:m,ankles:M,hands:d,gait:hc(f*.38196),watch:0,lookTime:0,vendor:s,walk:n,pause:0,visit:0,speed:.58+.29*Ut(),dir:Zt(t),start:i,seed:Ut()*12};return Oo.push(S),n&&ub.push(S),Er=mt,S}var _b=new Fs({map:rn(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#ffedd6bb"),e.addColorStop(1,"#fff6f200"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),vb=new L(0,1,0),ad=new L;function yb(i,e){for(let t of Oo){if(t.carry)continue;let{p:n,body:s,arms:r,legs:o,walk:a,vendor:l,speed:c,dir:h,start:u,head:f,seed:p}=t;if(a){let O=n.position.z;t.pause=Math.max(0,t.pause-e),t.visit-=e,t.pause||((O>18&&h>0||O<-21&&h<0)&&(t.dir=-h),t.visit<0&&Math.abs(O)<17&&Math.abs(O-Math.round(O/6)*6)<.16&&(t.pause=1.85+p*.22,t.visit=12+p)),t.pause||(n.position.z+=c*e*t.dir);let se=(t.pause?Math.sign(u)*Ot/2:t.dir>0?0:Ot)-n.rotation.y;n.rotation.y+=Math.atan2(st(se),Zt(se))*Math.min(1,e*5);let ie=n.position.z-Nt.z,N=Math.sign(u),F=Math.abs(ie)<1.55&&Math.abs(u-Nt.x)<.56?(Nt.x*N>1.32?.67:1.91)*N:t.pause?1.83*N:N*(t.dir>0?.97:1.59);n.position.x+=(F-n.position.x)*Math.min(1,e*4)}if(n.visible=!a||Math.hypot(n.position.x-Nt.x,n.position.z-Nt.z)>.58,Dn.active&&!l&&(n.visible=!1),!l){let O=Nt.x-ze.position.x,se=Nt.z-ze.position.z,ie=Rt.clamp(((n.position.x-ze.position.x)*O+(n.position.z-ze.position.z)*se)/(O*O+se*se+1e-4),0,1);Math.hypot(n.position.x-ze.position.x-O*ie,n.position.z-ze.position.z-se*ie)<.59&&(n.visible=!1)}let x=uc(t.gait,n.position,n.rotation.y,n.scale.x,1,e),{weight:g,swing:m,shift:d,lift:M}=x,b=st(i*1.87+p),_=ze.position.x-n.position.x,A=ze.position.z-n.position.z,S=Math.atan2(_,A)-n.rotation.y,w=Math.atan2(st(S),Zt(S)),R=Math.hypot(_,A),y=R<(l?3.65:2.85)&&Math.abs(w)<(l?1.18:.98);t.lookTime=y?t.lookTime+e:0;let v=y&&(l||t.lookTime<1.6||st(i*.94+p)>.7);t.watch=Ro(t.watch,v?1:0,v?5:2.6,e);let E=t.watch,I=l&&t.lookTime<1.5?st(t.lookTime*Ot/1.5)**2:0,U=st(i*(1.47+.046*p)+p),H=E*w*.71+(1-E)*(.13*U+(t.pause?.09:0));f.rotation.y=Ro(f.rotation.y,H,6,e);let $=Math.atan2(n.position.y+1.54*n.scale.y-ze.position.y,Math.max(.6,R));f.rotation.x=Ro(f.rotation.x,(1-E)*(l?.29+.084*U:a?.028:.14)+E*Rt.clamp($,-.23,.23)+I*.158,7,e),f.rotation.z=.032*st(.96*i+p)-E*.047;let j=Math.pow(Math.max(0,Zt(i*(1.39+.04*p)+p+st(i*.87+p)*.36)),190),q=(l?.13:.04)+E*(l?.83:.39)+.045*b,G=Rt.clamp(1.9*(w-f.rotation.y),-1,1)*E+.085*st(i*3.3+p);f.userData.expression.set(j,q,G,I*(.5+.5*st(17*i))),s.rotation.y=-.091*m+(l?.12*U:0)+.19*E*w,s.rotation.x=l?.063+.07*I:.026*g,s.rotation.z=.014*b+.48*d,s.position.set(d,.0045*b+M,0),f.position.set(0,1.539,0).applyQuaternion(s.quaternion).add(s.position);for(let O=0;O<2;O++){let se=O?1:-1,ie=x.feet[O],N=t.ankles[O];N.position.set(ie.x,ie.y,ie.z),N.rotation.x=ie.pitch;let K=o[O];K.position.copy(N.position),K.position.y+=.071,ad.set(se*.084+d,.35+M,.34*ie.z+.031*g).sub(K.position),K.scale.y=ad.length(),K.quaternion.setFromUnitVectors(vb,ad.normalize());let F=r[O];F.position.set(.179*se,1.311,.004).applyQuaternion(s.quaternion).add(s.position);let W=l?st(i*(1.47+.046*p)+p+O*2.13):0,J=!l&&t.fan&&O===1?(1-g)*(.5+.5*st(i*3.4+p)):0,P=l?-.89-.23*W+.24*I:-.23-.14*(1-g)-.64*J-.08*se*m;F.rotation.set(l?-.32-.21*W+.17*I:-.29*se*m-.085-.22*J,s.rotation.y-(l?.24*se:0),se*(.119+.043*b+(l?.09*W:0)),"YXZ"),F.userData.bend=P,pc(t.hands[O],P,.085*U+.44*J)}}for(let{sprite:t,x:n,z:s,k:r}of W0){let o=(i*.63+r*.317)%1;t.position.set(n+.116*st(i*2+r),1.17+.81*o,s+.15*Zt(i+r)),t.scale.set(.082+.22*o,.16+.46*o,1),t.material.opacity=.109*st(Ot*o)}fb(i)}function q0(i,e,t){Vc.push({s:i,z:e,id:t});for(let n of[-1,1])Ur(i*2.54,1.87,e+n*1.99,1.8),Ur(i*3.72,1.95,e+n*1.27,2.7),ud(i*2.48,e+n*1.9,3.5,4);if(bt(ko,Gc,16777215,i*2.95,.02,e,1.9,6,1,-Ot/2),ud(i*2.9,e,6.5,6),Oc(i*4.47,e,-i*Ot/2,!1,!0),t===4||t===6)for(let n=0;n<14;n++){let s=new ji(_b.clone());mt.add(s),W0.push({sprite:s,k:n,x:3.2*i,z:e+(Ut()-.5)*2})}}for(let i of[-1,1]){(i<0?[0,4,2,5,7,12]:[3,1,6,13,14,15]).forEach((e,t)=>q0(i,12-t*6,e));for(let e=0;e<6;e++)Oc(i*(1.05+e%2*.57),11-e*5.6,e%2?0:Ot,!0);for(let e=0;e<4;e++)Oc(i*2.12,6-e*6+Ut(),i*Ot/2)}q0(-1,17.38,16);var Mb=Em(mt,Vc,rn,Gc);for(let i of[-22,20]){let e=i<0?1:-1;H0(rn(128,192,t=>{t.fillStyle="#ffe3a3",t.font="bold 72px serif",t.fillText("\u5949",28,80),t.fillText("\u7D0D",28,164)}),0,5.02,i+e*.24,.71,1,e>0?0:Ot)}for(let i=-4;i<=4;i++)Ur(i,3.65,-29.43,2);for(let i of[-1,1])for(let e of[-26,-23,18])e===18&&i<0||(Ur(i*3.55,1.82,e,3),ud(i*3.55,e,5,5));var tr=Jm(mt,rn,Ur,pt),Y0=[];for(let i of[-1,1])for(let e of[-1.98,-1.24,1.24,1.98]){let t=Oc(e,35,Ot/2,!1,!1,!0);Y0.push({actor:t,offset:e,side:i})}var Li,D0=-5,U0=-1,Ui=!1,zo=0,Nc=0;function bb(i){D0+=i;let e=D0,t=e*.075,n=15.87*st(t),s=34.78+.056*st(4*e),r=Zt(t)>0?1:-1,o=e*Ot/.48,a=.047*st(2*o)+Nc*.105;Nc=Math.max(0,Nc-i*2.3),Li.visible=!Dn.active,Li.position.set(n,6+a,s),Li.rotation.set(.046*st(o),0,.018*Zt(o));for(let{actor:h,offset:u,side:f}of Y0){let{p,body:x,arms:g,legs:m,head:d}=h;p.visible=Li.visible,p.position.set(n+u,6,s+.676*f);let M=r*Ot/2;p.rotation.y+=(M-p.rotation.y)*Math.min(1,i*7);let b=st(o+.2*u)*(.12+.35*Math.abs(Zt(t))),_=a+u*Li.rotation.z-f*.49*Li.rotation.x;x.position.y=_,d.position.y=1.544+_,d.rotation.y=.15*st(o+u),d.rotation.x=.08*Zt(o);for(let A=0;A<2;A++){m[A].rotation.x=A?b:-b,g[A].position.y=1.339+_;let S=(A?1:-1)===f*r;g[A].rotation.x=S?0:1.38+.22*b,g[A].rotation.y=S?0:.16*(A?1:-1)}}let l=Math.floor(e/.48);if(l!==U0){U0=l;let h=Ui?1:Math.max(0,1-Math.hypot(Nt.x-n,Nt.z-s)/15);yi&&!Dn.active&&!nr&&h>.01&&(pt(l%2?161:108,.31,.15*h,49),l%4===0&&pt(1440,.53,.034*h,1430))}if(!Ui)return;let c=ze.aspect<.85?1.65:1;zo===0&&ze.position.set(n+3.95*c,8.54,s+3.54),zo===1&&ze.position.set(n+6.38*c,7.44,s+1.11),zo===2&&ze.position.set(n-5.52*c,12.51,s+6.85*c),ze.lookAt(n,7.86,s)}var Cr=a0({world:mt,texture:rn,gradient:ob,rand:Ut,box:V0,shape:bt,ball:xn,pole:Qs,cube:k0,lit:ab,glow:Ur,flat:ko}),Fc=new Map;for(let{g:i,m:e,parent:t,list:n}of Na.values()){let s=i.uuid+e.uuid+(t===mt?"fixed":"live");Fc.has(s)||Fc.set(s,{g:i,m:e,instances:[]});let r=Fc.get(s).instances,o=t;for(;o!==mt&&o.parent!==mt;)o=o.parent;for(let[a,l]of n)r.push({matrix:a,col:l,parent:t,actor:o})}Na.clear();var Z0=[],N0=new Fe,ld=new yn(new L,1.63),F0=new Ki;for(let{g:i,m:e,instances:t}of Fc.values()){let n=i===Rr.face||i===Uc,s=new Mn(n?i.clone():i,e,t.length);if(n){let r=i===Uc?1:4;s.geometry.setAttribute(i===Uc?"elbow":"expression",new Ji(new Float32Array(t.length*r),r).setUsage(ac))}e.isMeshLambertMaterial&&(s.receiveShadow=!0),t[0].parent!==mt&&!e.transparent&&s.layers.enable(3),t.forEach(({matrix:r,col:o},a)=>{s.setMatrixAt(a,r),s.setColorAt(a,o)}),t[0].parent!==mt&&(Z0.push({mesh:s,instances:t}),s.frustumCulled=!1,s.instanceMatrix.setUsage(ac),s.instanceColor.setUsage(ac)),mt.add(s)}function Sb(){F0.setFromProjectionMatrix(N0.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse));for(let{p:i}of Oo)ld.center.copy(i.position),ld.center.y+=.86,i.userData.draw=i.visible&&F0.intersectsSphere(ld),i.userData.draw&&i.updateMatrixWorld();for(let{mesh:i,instances:e}of Z0){let t=0,{elbow:n,expression:s}=i.geometry.attributes;for(let{matrix:r,parent:o,col:a,actor:l}of e)!l.userData.draw||!o.visible||(s&&o.userData.expression.toArray(s.array,t*4),n&&n.setX(t,o.userData.bend),i.setMatrixAt(t,N0.multiplyMatrices(o.matrixWorld,r)),i.setColorAt(t++,a));s&&(s.needsUpdate=!0),n&&(n.needsUpdate=!0),i.count=t,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}var cd=Array.from({length:6},()=>{let i=new ot,e=new Float32Array(1080*3),t=new Float32Array(e.length);i.setAttribute("position",new Lt(e,3)),i.setAttribute("color",new Lt(t,3));let n=new wi(i,new _t({vertexColors:!0,transparent:!0,blending:On,depthWrite:!1,uniforms:{life:{value:0},pixels:{value:1}},vertexShader:`varying vec3 flame;uniform float life,pixels;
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
   }`}));return n.frustumCulled=!1,n.visible=!1,mt.add(n),{mesh:n,geo:i,pos:e,rgb:t,t:6}}),Pr=10,_i=0,Da=0;function wb(i){if(Pr+=i,_i=Math.max(0,_i-i),Pr>(_i?_i<4?.43:.86:6.5)){Pr=0;let e=cd[Da++%cd.length];e.mesh.position.set(_i?st(Da*2.4)*(Wn?Math.min(11,ze.aspect*12):15):Ut()*24-12,21+Ut()*9,-45),e.t=yi||Wn?0:.81,e.radius=_i?6+Ut()*5:7,e.shape=_i&&In.size>=8&&Da%2===0?3:Da%3;let t=new be([16761941,16737692,6683391,11240703,16744504][Da%5]);for(let n=0;n<180;n++){let s=n%6===0?new be(16772029):t;for(let r=0;r<6;r++)s.clone().multiplyScalar((1-r/6)**2).toArray(e.rgb,18*n+r*3)}e.geo.attributes.color.needsUpdate=!0,(yi||Wn)&&!Pi&&jm(e.mesh.position,ze.position.distanceTo(e.mesh.position))}for(let e of cd)if(e.t+=i,e.mesh.visible=e.t<2.8,!!e.mesh.visible){for(let t=0;t<180;t++){let n=t/90-1,s=t*2.39996,r=Math.sqrt(1-n*n);for(let o=0;o<6;o++){let a=Math.max(0,e.t-o*.042),l=e.radius*(.935+.084*st(87.43*t)+.032*Zt(t*33.1))*(1-Math.exp(-a*1.86))*(e.shape===1&&t%2?.59:1),c=t*18+o*3;if(e.shape===3){let h=l*(.74+.26*Zt(5*s));e.pos[c]=h*Zt(s),e.pos[c+1]=h*st(s)-a*a*.69,e.pos[c+2]=0;continue}e.pos[c]=l*Zt(s)*(e.shape===2?1:r),e.pos[c+1]=(e.shape===2?st(s):n)*l-a*a*1.02,e.pos[c+2]=e.shape===2?0:l*r*st(s)}}e.mesh.material.uniforms.life.value=e.t,e.mesh.material.uniforms.pixels.value=Ln.domElement.height,e.geo.attributes.position.needsUpdate=!0}}var xs=c0(mt,rn,Gc,Rr),Nt=xs.root.position;Nt.set(0,12,50.61);var yi=!1,qt=0,Yt=-.207,K0=0,Bc=0,zc=0,Pn=null,kc=null,et=null,Vo=0,Lr=0,Dr=0,Di=!1,Gn=!1,Bo=!1,O0=0;ze.rotation.order="YXZ";var Xn=new Set,fd=le("stick"),dd=le("view");function _s(i,e=3600){clearTimeout(O0),le("hint").textContent=i,le("hint").hidden=!1,O0=setTimeout(()=>le("hint").hidden=!0,e)}function j0(){if(!yi||Dn.active||Pi||vs.open)return;let i=le("hud").classList.toggle("clear");le("scenic").setAttribute("aria-pressed",String(i)),ir(),Xn.clear()}le("scenic").onclick=j0;function J0(){Di=!Di,le("lens").textContent=Di?"\u8FFD\u5F93":"\u4E3B\u89B3",Yt=Di?0:-.154,Gn=!1}le("lens").onclick=J0;le("run").onclick=()=>{Bo=!Bo,le("run").textContent=Bo?"\u6B69\u304F":"\u8D70\u308B",le("run").classList.toggle("fast",Bo)};function $0(i){if(i.pointerId===kc){let e=fd.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,s=Math.max(34,Math.hypot(t,n));Bc=t/s,zc=n/s,le("knob").style.transform="translate("+Bc*34+"px,"+zc*34+"px)"}else if(Pn&&Pn.id===i.pointerId){if(!Pn.dragging&&Math.hypot(i.clientX-Pn.x,i.clientY-Pn.y)<6)return;Pn.dragging=!0,qt-=(i.clientX-Pn.x)*.0054,Yt=Rt.clamp(Yt-(i.clientY-Pn.y)*.0045,-1.13,1.22),Gn=!0,Pn.x=i.clientX,Pn.y=i.clientY}}fd.onpointerdown=i=>{fd.setPointerCapture(i.pointerId),kc=i.pointerId,$0(i)};dd.onpointerdown=i=>{Pn||(tr.stop(),dd.setPointerCapture(i.pointerId),Pn={id:i.pointerId,x:i.clientX,y:i.clientY})};addEventListener("pointermove",$0);function ir(i){(!i||i.pointerId===kc)&&(kc=null,Bc=zc=0,le("knob").style.transform=""),(!i||Pn?.id===i.pointerId)&&(Pn=null)}for(let i of["pointerup","pointercancel"])addEventListener(i,ir);addEventListener("blur",()=>{Xn.clear(),ir()});addEventListener("keydown",i=>{if(Wn&&i.code==="Escape"){le("exitFilm").click();return}if(!(!yi||vs.open||Dn.active||Ir.busy)){if(Ui){i.code==="Escape"&&le("leaveParade").click(),i.code==="KeyP"&&Ir.requestShot(),i.code==="Space"&&!i.repeat&&(i.preventDefault(),le("cheer").click());return}if(nr){i.code==="Escape"&&le("bank").click(),i.code==="KeyP"&&Ir.requestShot();return}if(Pi){i.code==="Escape"&&le("back").click();return}Xn.add(i.code),!i.repeat&&(i.code==="KeyE"&&et&&le("action").click(),i.code==="KeyV"&&J0(),i.code==="KeyP"&&Ir.requestShot(),i.code==="KeyT"&&le("clock").click(),i.code==="KeyH"&&j0(),i.code==="KeyM"&&le("place").click(),i.code==="KeyR"&&ka())}});function ka(){tr.stop(),ir(),Di=!1,le("lens").textContent="\u4E3B\u89B3",qt=0,Gn=!1,Yt=-.12}le("north").onclick=ka;addEventListener("keyup",i=>Xn.delete(i.code));le("start").onclick=()=>{yi=!0,le("intro").hidden=!0,le("hud").hidden=!1,nd(),_s(matchMedia("(pointer:fine)").matches?"WASD \u79FB\u52D5\u3000Shift \u8D70\u308B\u3000\u30C9\u30E9\u30C3\u30B0 \u8996\u70B9\u3000E \u8ABF\u3079\u308B\u3000M \u5730\u56F3":"\u5DE6\u4E0B\u3067\u6B69\u304F\u3000\u53F3\u5074\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059",5500)};var Wn=!1,vi=0,er=0,nr=!1,Ba=Um(()=>{Pr=9,_i=9},mf);le("tour").onclick=()=>{nd(),Ho(),Wn=!0,Ba.start(),le("intro").hidden=!0};le("exitFilm").onclick=()=>{Wn=!1,Ba.stop(),tr.stop(),ka(),_i=0,er=vi>.5?1:0,le("clock").textContent=er?"\u5915\u3078":"\u591C\u3078",le("start").click()};var Tb=new be(8807564),Ab=new be(2369357),Eb=new be(16760971),Rb=new be(10270975);function Ho(){ir(),Xn.clear(),Lr=Dr=0}var Ir=Qm(dd,pt,Ho);le("clock").onclick=()=>{er=1-er,le("clock").textContent=er?"\u5915\u3078":"\u591C\u3078",_s(er?"\u591C\u306E\u5E33\u304C\u4E0B\u308A\u308B\u3002":"\u5915\u66AE\u308C\u306E\u753A\u3078\u3002",1900)};le("leaveParade").onclick=()=>{Ho(),Ui=!1,le("parade").hidden=!0,le("hud").hidden=!1};le("cheer").onclick=()=>{Nc=1,pt(228,.23,.08,66),pt(1260,.52,.039,1310)};le("paradeShot").onclick=Ir.requestShot;le("switchView").onclick=()=>{zo=(zo+1)%3};le("bank").onclick=()=>{Ho(),nr=!1,le("watch").hidden=!0,le("hud").hidden=!1};function Cb(i){vi+=(er-vi)*(1-Math.exp(-i*1.64)),_d.intensity=1.42-.71*vi,ni.color.copy(Eb).lerp(Rb,vi),ni.intensity=1.94-.97*vi,mt.fog.color.copy(Tb).lerp(Ab,vi),Fa.intensity=3.85+vi*1.35}var vd=!1;try{vd=localStorage.yoiRiver==="1"}catch{}le("action").onclick=()=>{if(et){if(ir(),Xn.clear(),Lr=Dr=0,le("hint").hidden=!0,et.id===17){Ui=!0,zo=0,le("parade").hidden=!1,le("hud").hidden=!0;return}if(et.id===18){tr.call(),le("hint").hidden=!0,qt=Ot,Yt=-.25,Gn=!0;return}if(et.id===19){qt=Vo=Ot,Gn=!1,Yt=-.12,_s("\u7AF9\u6797\u306E\u5148\u306B\u3001\u86CD\u306E\u6C60\u304C\u3042\u308A\u307E\u3059\u3002");return}if(et.id===11||et.id===9){let i=et.id===11;Ir.compose(i,e=>{if(i){vd=nr=!0;try{localStorage.yoiRiver="1"}catch{}Cr.river.launch(e),le("watch").hidden=!1,le("hud").hidden=!0,pt(880,1.8,.06,650)}else{ng(e),sr.visible=!0;try{localStorage.yoiWish="1"}catch{}Nt.z=-24.69,Nt.x=4.91,qt=-Ot/2,Yt=-.214,Gn=!0,Di=!0,le("lens").textContent="\u8FFD\u5F93",_s("\u9858\u3044\u3092\u7D75\u99AC\u306B\u8A17\u3057\u305F\u3002",2300),pt(1180,.65,.085,790)}});return}if(et.id===10){qt=Ot/2,Yt=-.39,Gn=!0,Di=!0,le("lens").textContent="\u8FFD\u5F93",_s("\u3072\u3093\u3084\u308A\u3057\u305F\u6C34\u304C\u3001\u6307\u5148\u3092\u4F1D\u3063\u305F\u3002"),pt(380,.65,.085,1150);return}if(et.id===8){qt=0,Yt=Nt.z>30?.118:.66,Gn=!0,Pr=10,In.size>=4&&(_i=In.size>=8?36:18),pt(980,1.5,.07);return}R0(et.id,Hc[et.id],()=>{Xn.clear(),In.size>=4&&(Pr=5)})}};Object.assign(Hc,{16:"\u5C04\u7684",12:"\u8F2A\u6295\u3052",13:"\u30E8\u30FC\u30E8\u30FC\u91E3\u308A",14:"\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB",15:"\u82B1\u706B\u5408\u308F\u305B"});var Q0=["\u990C\u3067\u96C6\u3081\u3066\u3001\u4E00\u6C17\u306B\u3059\u304F\u304A\u3046","\u4E09\u676F\u3001\u304D\u308C\u3044\u306B\u4ED5\u4E0A\u3052\u3066\u306D","\u592A\u9F13\u306E\u97F3\u306B\u5408\u308F\u305B\u3066\u304A\u3044\u3067","\u3071\u308A\u3063\u3068\u3001\u3072\u3068\u53E3\u3069\u3046\u305E","\u713C\u304D\u305F\u3066\u304C\u4E00\u756A\u3060\u3088","\u3075\u308F\u3075\u308F\u3001\u3067\u304D\u305F\u3066\u3060\u3088","\u91A4\u6CB9\u306E\u7126\u3052\u305F\u3044\u3044\u5302\u3044","\u51B7\u3048\u3066\u308B\u3088\u3001\u4E00\u672C\u3069\u3046\u305E"];Object.assign(Q0,{16:"\u91D1\u306E\u3060\u308B\u307E\u306F\u4E94\u70B9\u3060\u3088",12:"\u52D5\u304F\u7684\u3092\u72D9\u3063\u3066\u4E03\u6295\u52DD\u8CA0",13:"\u7D19\u3072\u3082\u304C\u5207\u308C\u306A\u3044\u3088\u3046\u306B\u306D",14:"\u771F\u3093\u4E2D\u306B\u843D\u3061\u305F\u3089\u516B\u70B9\u3060\u3088",15:"\u56DB\u89D2\u304F\u3064\u306A\u3044\u3067\u4E00\u6589\u958B\u82B1"});var za="",vs=le("book");le("place").onclick=()=>{ir(),Xn.clear(),Lr=Dr=0,le("list").replaceChildren();let i=Nt,e=(t,n,s)=>{let r=document.createElement("div");return r.textContent=(n?"\u6E08\u3000":"\u25CB\u3000")+t+"\u3000"+s,n&&(r.className="collected"),le("list").appendChild(r),r};for(let t of[16,12,13,14,15,0,1,2,4,3,5,6,7]){let n=Vc.filter(c=>c.id===t).sort((c,h)=>Math.abs(c.z-i.z)-Math.abs(h.z-i.z))[0],s=n.z-i.z,r=In.has(t)||Ca.has(t),o=document.createElement("button");o.className="shopLink"+(r?" collected":"");let a=document.createElement("b"),l=document.createElement("span");a.textContent=(r?"\u6E08\u3000":"")+Hc[t],l.textContent=(n.s<0?"\u897F":"\u6771")+Math.round(Math.hypot(n.s*2.76-i.x,s))+"m\u3000"+([3,5,6,7].includes(t)?"\u5473\u898B":S0(t))+" \u3009",o.append(a,l),o.onclick=()=>{vs.close(),Ho(),Nt.set(n.s*.84,0,n.z),Vo=qt=-n.s*Ot/2,Gn=!1,Yt=-.09,et=n,le("hud").classList.remove("clear"),le("action").click()},le("list").appendChild(o)}e("\u706F\u7C60\u6D41\u3057",vd,"\u6A4B\u306E\u897F\u7AEF"),e("\u7D75\u99AC",sr.visible,"\u5883\u5185\u306E\u6771"),vs.showModal()};le("arcades").onclick=()=>{yi||le("start").click(),le("place").click()};function eg(i,e,t){vs.close(),Ho(),le("hud").classList.remove("clear"),Nt.set(i,rs(e,i),e),xs.root.rotation.y=qt=Vo=t,Gn=!1,Yt=-.12,et=null,le("hint").hidden=!0,za=""}le("toGrove").onclick=()=>eg(0,57.8,Ot);le("toBridge").onclick=()=>{eg(0,36.94,0),et={id:17},le("action").click()};le("closeBook").onclick=()=>vs.close();var Dn=t0(mt,G0,pt);function Ib(){yi||le("start").click(),le("hud").classList.remove("clear"),Xn.clear(),ir(),ka(),Di=!1,Bo=!1,le("run").classList.remove("fast"),le("run").textContent="\u8D70\u308B",le("lens").textContent="\u4E3B\u89B3",Nt.set(0,12,50.61),Vo=Lr=Dr=0,xs.root.rotation.y=0,Yt=-.27,le("feedback").getAnimations().forEach(i=>i.cancel()),le("hud").hidden=!0,le("hint").hidden=!0,vs.open&&vs.close(),Dn.start()}le("challenge").onclick=le("again").onclick=le("raceBook").onclick=Ib;le("stop").onclick=le("free").onclick=()=>{Dn.stop(),le("hud").hidden=!1,ka(),Xn.clear(),za=""};function Pb(i){let e=f=>+Xn.has(f);qt+=i*1.93*(e("ArrowLeft")-e("ArrowRight"));let t=Bc+e("KeyD")-e("KeyA"),n=zc+e("KeyS")+e("ArrowDown")-e("KeyW")-e("ArrowUp"),s=(Bo||e("ShiftLeft")||e("ShiftRight")?5.48:2.86)/Math.max(1,Math.hypot(t,n)),r=1-Math.exp(-i*13);Lr+=((t*Zt(qt)+n*st(qt))*s-Lr)*r,Dr+=((n*Zt(qt)-t*st(qt))*s-Dr)*r;let o=Nt,a=o.x,l=o.z;xm(o,Lr*i,Dr*i);let c=Math.hypot(a-o.x,l-o.z);c>.001&&(Vo=Math.atan2(a-o.x,l-o.z)),K0+=c*4.9,et=null;let h=4;for(let f of Vc){let p=f.s*2.76-o.x,x=f.z-o.z,g=Math.hypot(p,x),m=(-p*st(qt)-x*Zt(qt))/g;g<3.6&&Math.abs(x)<2.67&&m>-.16&&g-m<h&&(et=f,h=g-m)}o.z<-23&&(et={id:o.x>4?9:o.x<-4?10:8}),o.z>50.3&&o.z<56&&(et={id:8}),o.z>=56&&o.z<59.9&&Zt(qt)>0&&(et={id:19}),o.z>72.1&&(et={id:18}),o.z>34&&o.z<38&&(et={id:17}),o.x<-19.5&&(et={id:11}),o.x>18.5&&(et={id:2});let u=o.z>72.1?"\u86CD\u306E\u6C60":o.z>59.9?"\u98A8\u9234\u306E\u5C0F\u5F84":o.z>50?"\u6708\u898B\u53F0":o.x<-19?"\u706F\u7C60\u6CB3\u5CB8":o.x>19?"\u6AD3\u5E83\u5834":o.z>33.94&&o.z<38.06?"\u6731\u306E\u6A4B":o.z>21?"\u6708\u898B\u5742":o.z<-21?"\u5883\u5185":o.z<-9?"\u9CE5\u5C45\u524D":o.z<7?"\u591C\u5E97\u901A\u308A":"\u8868\u53C2\u9053";if(za!==u&&(za=u,u==="\u98A8\u9234\u306E\u5C0F\u5F84"&&_s("\u98A8\u9234\u306E\u97F3\u3092\u305F\u3069\u3063\u3066\u3001\u5965\u306E\u6C60\u3078\u3002"),u==="\u86CD\u306E\u6C60"&&_s("\u8DB3\u3092\u6B62\u3081\u3066\u3001\u86CD\u3092\u547C\u3093\u3067\u307F\u3088\u3046\u3002"),u==="\u6731\u306E\u6A4B"&&_s("\u2190 \u706F\u7C60\u6D41\u3057\u3000\u3000\u2191 \u591C\u5E97\u901A\u308A\u3000\u3000\u592A\u9F13\u6AD3 \u2192",5100),u==="\u8868\u53C2\u9053"&&_s("\u884C\u304D\u305F\u3044\u5C4B\u53F0\u306E\u65B9\u3092\u5411\u304F\u3068\u3001\u5E97\u306B\u5165\u308C\u307E\u3059\u3002")),le("where").textContent=u,le("count").textContent="\u796D\u308A\u5E33\u3000"+In.size+" / 9",le("action").hidden=!et,et){let f=et.id===17?"\u795E\u8F3F\u3092\u8FFD\u3046":et.id===18?"\u86CD\u3092\u547C\u3076":et.id===19?"\u7AF9\u6797\u3092\u5411\u304F":et.id===11?"\u706F\u7C60\u3092\u6D41\u3059":et.id===9?"\u7D75\u99AC\u3092\u5949\u7D0D":et.id===10?"\u624B\u3092\u6E05\u3081\u308B":et.id===8?In.size>=8?"\u82B1\u706B\u5927\u4F1A\u3092\u59CB\u3081\u308B":In.size>=4?"\u5927\u82B1\u706B\u3092\u4E0A\u3052\u308B":"\u82B1\u706B\u3092\u773A\u3081\u308B":Hc[et.id]+"\u3000\u3009",p=Q0[et.id]||"";le("action").dataset.call!==p&&(le("action").dataset.call=p),le("action").textContent!==f&&(le("action").textContent=f)}return c/Math.max(.001,i)}function Lb(i,e,t){let n=Nt,s=rs(n.z,n.x);if(!Gn){let u=Ao(n.z,n.x),f=yi?Di?u?-.29:0:u?-.375:n.z>50?-.25:-.135:-.207;Yt+=(f-Yt)*(1-Math.exp(-i*4))}let r=Yt>.31,a=Di||r?0:n.z>=59?2.05:n.z>21?4.56:3.61,l=Zt(qt),c=st(qt);for(let u=.18;u<a;u+=.16)if(!cc(n.x+c*u,n.z+l*u)){a=u-.13;break}a<1.56&&(a=0);let h=s+(Dn.active?1.47:1.17)-(a?a*Math.tan(Yt):-.51);ze.position.set(n.x+a*c,Math.max(h,rs(n.z+a*l,n.x+a*c)+1.01)+(a?0:.018*st(K0)),n.z+a*l),ze.rotation.set(Yt,qt,0,"YXZ"),xs.root.visible=a>1,xs.update(e,i,t,Vo,Ao(n.z,n.x))&&yi&&!Wn&&Zm(n),bb(i),Ui&&(xs.root.visible=!1),Wn&&(Ba.tick(ze,i),xs.root.visible=!1,vi=er=Ba.night),tr.tick(i,Wn?ze.position:n,vi),n.z>72.1&&(t>.14||Xn.has("ArrowLeft")||Xn.has("ArrowRight"))&&tr.stop(),!Ui&&!Wn&&tr.follow(ze,n)&&(xs.root.visible=!1),Cb(i),Cr.tick(e,ze,i,vi),nr&&Cr.river.finished&&le("bank").click(),nr&&(xs.root.visible=!1,Cr.river.watch(ze),Cr.sky.position.copy(ze.position))}var Db=i0(Ln),B0=performance.now(),Ua=0;function tg(i){let e=Math.min(Wn?.5:.1,Math.max(0,(i-B0)/1e3));if(B0=i,Wn&&Ba.done&&le("exitFilm").click(),!Pi&&e>.045?Ua++:Ua=Math.max(0,Ua-1),Ua>25&&Ln.getPixelRatio()>.83&&(Ln.setPixelRatio(Math.max(.82,Ln.getPixelRatio()*.79)),Ua=0),!Pi&&!vs.open&&!le("compose").open&&!le("print").open){let t=Dn.done,n=Dn.active?Dn.update(Nt,e):yi&&!nr&&!Ui?Pb(e):0;Dn.active&&(Dn.done?t||(mf(),Pr=12,_i=18,Yt=.71,Gn=!0):(Yt+=(-.28-(Ao(Nt.z)?.23:0)-Yt)*Math.min(1,5*e),Gn=!0)),Lb(e,i/1e3,n||0),ze.updateMatrixWorld(),Ym(ze,Dn.done),yb(i/1e3,e),Ui?Fa.position.set(Li.position.x+1,8.4,36.38):Wn?Fa.position.set(ze.position.x,ze.position.y+1.1,ze.position.z-.8):Fa.position.set(Nt.x,Nt.y+2.39,Nt.z-.9),Mb(ze);let s=ze.position.x<0?-1:1,r=s<0&&ze.position.z>14.7?17.38:Math.round(ze.position.z/6)*6;gd.position.set(s*3.34,2.25,r),gd.intensity=r>=-18&&r<=17.38?3.8*(1-Rt.smoothstep(Math.abs(r-ze.position.z),1.54,2.67))*Rt.smoothstep(Math.abs(ze.position.x),.26,1.6):0,Sb(),wb(e),lb(Ln,ze,i/1e3),Cr.river.reflect(Ln,ze),tr.reflect(Ln,ze),Db(mt,ze),Ir.afterRender(Ui?"\u795E\u8F3F\u6E21\u5FA1":nr?"\u706F\u7C60\u6D41\u3057":za)}requestAnimationFrame(tg)}var pd=rn(256,256,i=>{i.fillStyle="#eacdb2",i.fillRect(0,0,256,256);for(let e=0;e<3400;e++)i.fillStyle=Ut()<.52?"#47221c36":"#ffdfb82b",i.fillRect(Ut()*256,Ut()*256,Ut()*72,1+Ut()*2)});pd.wrapS=pd.wrapT=tn;var md=rn(512,256,i=>{let e=103,t=()=>(e=e*16807%2147483647)/2147483647;i.fillStyle="#6f625e",i.fillRect(0,0,512,256);for(let n=0;n<6e4;n++){let s=1+Math.pow(1-n/6e4,11)*22;i.fillStyle=t()<.5?"#b8b3a525":"#161e282c",i.fillRect(512*t(),256*t(),s*1.5,s)}});md.wrapS=md.wrapT=tn;function Ub(i,e,t,n){if(n.startsWith("Kawadoko")&&["Andesite","Granite"].includes(e.name)){let s=i.getAttribute("position"),r=[],o=[];for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=Rt.smoothstep(c,.48,.85);r.push(l*.48,c),o.push(.24+.43*h,.38+.32*h,.44+.28*h)}i.setAttribute("uv",new Oe(r,2)),i.setAttribute("color",new Oe(o,3)),t.color.set(16777215),t.map=md,t.vertexColors=!0;return}if(e.name==="Andesite"||e.name==="Deck"){let s=i.getAttribute("position"),r=[];for(let a=0;a<s.count;a++)r.push(s.getX(a)/5,s.getZ(a)/5+s.getY(a)*.1);let o=Oa.clone();o.repeat.set(1,1),o.needsUpdate=!0,i.setAttribute("uv",new Oe(r,2)),t.map=o,t.color.set(16772590)}if(["Cedar","Cypress","Hinoki","Shimenawa"].includes(e.name)){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getX(o),l=s.getY(o),c=s.getZ(o);r.push(l*.26+c*.43,a*2+l*.15+.04*st(c*10+l*4))}i.setAttribute("uv",new Oe(r,2)),t.map=pd}if(e.name==="Washi"||e.name==="Beni"){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),l=Math.max(0,1-19*a*a);r.push(.38+.62*l,.24+.76*l,.19+.81*l)}i.setAttribute("color",new Oe(r,3)),t.vertexColors=!0}}var gd=new ss(16768689,0,4,1.8);mt.add(gd);var Fa=new ss(16749128,3.85,5.9,1.6);mt.add(Fa);var xd=rn(512,300,()=>{});function ng(i){let e=xd.image.getContext("2d");e.fillStyle="#eab06a",e.fillRect(0,0,512,300),e.strokeStyle="#813722",e.lineWidth=6,e.strokeRect(12,12,488,276),e.font="bold 54px serif",e.fillStyle="#361d15",e.textAlign="center";let t=Array.from(i);e.fillText(t.slice(0,6).join(""),256,t.length>6?132:170,458),t.length>6&&e.fillText(t.slice(6).join(""),256,209,458),xd.needsUpdate=!0}ng("\u5949 \u7D0D");var sr=new Ze(ko,new ht({map:xd}));sr.position.set(6.25,1.38,-24.688);sr.rotation.y=-Ot/2;sr.scale.set(.402,.236,1);sr.visible=!1;try{sr.visible=!!localStorage.yoiWish}catch{}mt.add(sr);async function Nb(){le("progress").value=18;let{scene:i}=await new Tc().loadAsync("sando.glb?v=9",t=>{le("progress").value=18+Math.min(70,t.loaded/(t.total||2560376)*70)});Li=i.getObjectByName("Mikoshi"),mt.add(Li);for(let t of[_d,ni,Cr.sky])t.layers.enable(1),t.layers.enable(2),t.layers.enable(3);Li.traverse(t=>t.layers.enable(1));let e=new Map;i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,s=t.material;if(!(Am(t.name)||t.name.startsWith("Kingyo_Minamo"))){if(!e.has(n)){let r=s.emissiveIntensity,o=new Vt({color:s.color,map:s.map,side:s.side,emissive:s.emissive,emissiveMap:s.emissiveMap,emissiveIntensity:r});Ub(n,s,o,t.name),Vm(o,s.name,t.name),o.map&&(o.map.anisotropy=4),e.set(n,{m:o,matrices:[],street:Math.abs(t.matrixWorld.elements[14])<32||t.name.startsWith("Chochin"),pond:/^(Bamboo|HotaruIke|Andon)/.test(t.name),reflective:/^(Kawadoko|Machiya|Chochin|Taikobashi|Hashi|Crossing|Tsukimi|Yagura|Andon)/.test(t.name)})}e.get(n).matrices.push(t.matrixWorld)}});for(let[t,{m:n,matrices:s,reflective:r,pond:o,street:a}]of e){let l=new Mn(t,n,s.length);l.castShadow=!n.emissive.getHex(),l.receiveShadow=!0,a&&l.layers.enable(3),r&&l.layers.enable(1),o&&l.layers.enable(2),s.forEach((c,h)=>l.setMatrixAt(h,c)),mt.add(l)}le("progress").value=95,tg(performance.now()),le("progress").value=100,le("start").textContent="\u796D\u308A\u3078\u884C\u304F\u3000\u2192",le("start").disabled=le("challenge").disabled=le("arcades").disabled=le("tour").disabled=!1,document.body.classList.add("ready")}pf();Nb().catch(i=>{console.error(i),le("loading").hidden=!0,le("start").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u518D\u8A66\u884C",le("start").onclick=()=>location.reload(),le("start").disabled=!1})});Fb();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
