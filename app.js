(()=>{var Mt=(i,e)=>()=>(i&&(e=i(i=0)),e);var x1=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function Ff(i,e){return(i%e+e)%e}function ox(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ax(i,e,t){return i!==e?(t-i)/(e-i):0}function Ra(i,e,t){return(1-t)*i+t*e}function lx(i,e,t,n){return Ra(i,e,1-Math.exp(-t*n))}function cx(i,e=1){return e-Math.abs(Ff(i,e*2)-e)}function hx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ux(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dx(i,e){return i+Math.random()*(e-i)}function px(i){return i*(.5-Math.random())}function mx(i){i!==void 0&&(Cp=i);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gx(i){return i*Ea}function xx(i){return i*Co}function vx(i){return(i&i-1)===0&&i!==0}function _x(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function t0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bx(){let i=Ua("canvas");return i.style.display="block",i}function wa(i){i in Ip||(Ip[i]=!0,console.warn(i))}function Sx(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ch(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){br.fromArray(i,r);let a=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),l=e.dot(br),c=t.dot(br),h=n.dot(br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Hh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ox(i,e,t,n,s,r,o,a){let l;if(e.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:i}}function Rl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Sl),i.getVertexPosition(l,wl),i.getVertexPosition(c,Tl);let h=Ox(i,e,t,n,Sl,wl,Tl,Yp);if(h){let u=new N;qs.getBarycoord(Yp,Sl,wl,Tl,u),s&&(h.uv=qs.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=qs.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=qs.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};qs.getNormal(Sl,wl,Tl,f.normal),h.face=f,h.barycoord=u}return h}function Io(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Io(i[t]);for(let s in n)e[s]=n[s]}return e}function Bx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function i0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function s0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Ty(i,e,t,n,s,r,o){let a=new ve(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function x(y){let M=!1,v=g(y);v===null?p(a,l):v&&v.isColor&&(p(v,1),M=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let v=g(M);v&&(v.isCubeTexture||v.mapping===Ac)?(h===void 0&&(h=new Xe(new $t(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Io(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Tr.copy(M.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(Tr)),h.material.toneMapped=it.getTransfer(v.colorSpace)!==bt,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Xe(new Bt(2,2),new St({name:"BackgroundMaterial",uniforms:Io(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(v.colorSpace)!==bt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(Il,i0(i)),n.buffers.color.setClear(Il.r,Il.g,Il.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m}}function Ay(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,w,S,E,L){let z=!1,U=u(E,S,w);r!==U&&(r=U,c(r.object)),z=d(_,E,S,L),z&&g(_,E,S,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(_,w,S,E),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,w,S){let E=S.wireframe===!0,L=n[_.id];L===void 0&&(L={},n[_.id]=L);let z=L[w.id];z===void 0&&(z={},L[w.id]=z);let U=z[E];return U===void 0&&(U=f(l()),z[E]=U),U}function f(_){let w=[],S=[],E=[];for(let L=0;L<t;L++)w[L]=0,S[L]=0,E[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:S,attributeDivisors:E,object:_,attributes:{},index:null}}function d(_,w,S,E){let L=r.attributes,z=w.attributes,U=0,B=S.getAttributes();for(let k in B)if(B[k].location>=0){let te=L[k],se=z[k];if(se===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(se=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(se=_.instanceColor)),te===void 0||te.attribute!==se||se&&te.data!==se.data)return!0;U++}return r.attributesNum!==U||r.index!==E}function g(_,w,S,E){let L={},z=w.attributes,U=0,B=S.getAttributes();for(let k in B)if(B[k].location>=0){let te=z[k];te===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(te=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(te=_.instanceColor));let se={};se.attribute=te,te&&te.data&&(se.data=te.data),L[k]=se,U++}r.attributes=L,r.attributesNum=U,r.index=E}function x(){let _=r.newAttributes;for(let w=0,S=_.length;w<S;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){let S=r.newAttributes,E=r.enabledAttributes,L=r.attributeDivisors;S[_]=1,E[_]===0&&(i.enableVertexAttribArray(_),E[_]=1),L[_]!==w&&(i.vertexAttribDivisor(_,w),L[_]=w)}function y(){let _=r.newAttributes,w=r.enabledAttributes;for(let S=0,E=w.length;S<E;S++)w[S]!==_[S]&&(i.disableVertexAttribArray(S),w[S]=0)}function M(_,w,S,E,L,z,U){U===!0?i.vertexAttribIPointer(_,w,S,L,z):i.vertexAttribPointer(_,w,S,E,L,z)}function v(_,w,S,E){x();let L=E.attributes,z=S.getAttributes(),U=w.defaultAttributeValues;for(let B in z){let k=z[B];if(k.location>=0){let O=L[B];if(O===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(O=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(O=_.instanceColor)),O!==void 0){let te=O.normalized,se=O.itemSize,Y=e.get(O);if(Y===void 0)continue;let $=Y.buffer,H=Y.type,j=Y.bytesPerElement,W=H===i.INT||H===i.UNSIGNED_INT||O.gpuType===Cf;if(O.isInterleavedBufferAttribute){let D=O.data,V=D.stride,X=O.offset;if(D.isInstancedInterleavedBuffer){for(let q=0;q<k.locationSize;q++)p(k.location+q,D.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let q=0;q<k.locationSize;q++)m(k.location+q);i.bindBuffer(i.ARRAY_BUFFER,$);for(let q=0;q<k.locationSize;q++)M(k.location+q,se/k.locationSize,H,te,V*j,(X+se/k.locationSize*q)*j,W)}else{if(O.isInstancedBufferAttribute){for(let D=0;D<k.locationSize;D++)p(k.location+D,O.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let D=0;D<k.locationSize;D++)m(k.location+D);i.bindBuffer(i.ARRAY_BUFFER,$);for(let D=0;D<k.locationSize;D++)M(k.location+D,se/k.locationSize,H,te,se*j,se/k.locationSize*D*j,W)}}else if(U!==void 0){let te=U[B];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(k.location,te);break;case 3:i.vertexAttrib3fv(k.location,te);break;case 4:i.vertexAttrib4fv(k.location,te);break;default:i.vertexAttrib1fv(k.location,te)}}}}y()}function P(){C();for(let _ in n){let w=n[_];for(let S in w){let E=w[S];for(let L in E)h(E[L].object),delete E[L];delete w[S]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let S in w){let E=w[S];for(let L in E)h(E[L].object),delete E[L];delete w[S]}delete n[_.id]}function R(_){for(let w in n){let S=n[w];if(S[_.id]===void 0)continue;let E=S[_.id];for(let L in E)h(E[L].object),delete E[L];delete S[_.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ey(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ry(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==si&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let C=R===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ds&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ai&&!C)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:T}}function Cy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wi,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,v=p.clippingState||null;l.value=v,v=h(g,f,M,d);for(let P=0;P!==M;++P)v[P]=t[P];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Iy(i){let e=new WeakMap;function t(o,a){return a===gu?o.mapping=So:a===xu&&(o.mapping=wo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gu||a===xu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ju(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Py(i){let e=[],t=[],n=[],s=i,r=i-xo+1+Kp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-xo?l=Kp[o-i+xo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,C=T>2?0:-1,b=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(b,x*g*T),M.set(f,m*g*T);let _=[T,T,T,T,T,T];v.set(_,p*g*T)}let P=new $e;P.setAttribute("position",new Ot(y,x)),P.setAttribute("uv",new Ot(M,m)),P.setAttribute("faceIndex",new Ot(v,p)),e.push(P),s>xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qp(i,e,t){let n=new dn(i,e,t);return n.texture.mapping=Ac,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ly(i,e,t){let n=new Float32Array(Cr),s=new N(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Of(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function em(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Of(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function tm(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function Of(){return`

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
	`}function Dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===gu||l===xu,h=l===So||l===wo;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new nc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ny(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let M=0,v=y.length;M<v;M+=3){let P=y[M+0],T=y[M+1],R=y[M+2];f.push(P,T,T,R,R,P)}}else if(g!==void 0){let y=g.array;x=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){let P=M+0,T=M+1,R=M+2;f.push(P,T,T,R,R,P)}}else return;let m=new(t0(f)?Ql:$l)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function By(i,e,t){let n=new WeakMap,s=new Qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,P=1;v>e.maxTextureSize&&(P=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*P*4*u),R=new Jl(T,v,P,u);R.type=Ai,R.needsUpdate=!0;let C=M*4;for(let _=0;_<u;_++){let w=m[_],S=p[_],E=y[_],L=v*P*4*_;for(let z=0;z<w.count;z++){let U=z*C;d===!0&&(s.fromBufferAttribute(w,z),T[L+U+0]=s.x,T[L+U+1]=s.y,T[L+U+2]=s.z,T[L+U+3]=0),g===!0&&(s.fromBufferAttribute(S,z),T[L+U+4]=s.x,T[L+U+5]=s.y,T[L+U+6]=s.z,T[L+U+7]=0),x===!0&&(s.fromBufferAttribute(E,z),T[L+U+8]=s.x,T[L+U+9]=s.y,T[L+U+10]=s.z,T[L+U+11]=E.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new fe(v,P)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zy(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function zo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function Wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;am.set(n),i.uniformMatrix2fv(this.addr,!1,am),en(t,n)}}function Xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),en(t,n)}}function qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),en(t,n)}}function Yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function e2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function t2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nm.compareFunction=e0,r=nm):r=r0,t.setTexture2D(e||r,s)}function n2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||a0,s)}function i2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||l0,s)}function s2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||o0,s)}function r2(i){switch(i){case 5126:return ky;case 35664:return Vy;case 35665:return Hy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Zy;case 35668:case 35672:return jy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return $y;case 36295:return Qy;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}function o2(i,e){i.uniform1fv(this.addr,e)}function a2(i,e){let t=zo(e,this.size,2);i.uniform2fv(this.addr,t)}function l2(i,e){let t=zo(e,this.size,3);i.uniform3fv(this.addr,t)}function c2(i,e){let t=zo(e,this.size,4);i.uniform4fv(this.addr,t)}function h2(i,e){let t=zo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u2(i,e){let t=zo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f2(i,e){let t=zo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d2(i,e){i.uniform1iv(this.addr,e)}function p2(i,e){i.uniform2iv(this.addr,e)}function m2(i,e){i.uniform3iv(this.addr,e)}function g2(i,e){i.uniform4iv(this.addr,e)}function x2(i,e){i.uniform1uiv(this.addr,e)}function v2(i,e){i.uniform2uiv(this.addr,e)}function _2(i,e){i.uniform3uiv(this.addr,e)}function y2(i,e){i.uniform4uiv(this.addr,e)}function M2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r0,r[o])}function b2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||a0,r[o])}function S2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||l0,r[o])}function w2(i,e,t){let n=this.cache,s=e.length,r=Pc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||o0,r[o])}function T2(i){switch(i){case 5126:return o2;case 35664:return a2;case 35665:return l2;case 35666:return c2;case 35674:return h2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return x2;case 36294:return v2;case 36295:return _2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return w2}}function lm(i,e){i.seq.push(e),i.map[e.id]=e}function A2(i,e,t){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),o=Jh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lm(t,c===void 0?new Ku(a,i,e):new Ju(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new $u(a),lm(t,u)),t=u}}}function cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function C2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function I2(i){it._getMatrix(hm,it.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Cc:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+C2(i.getShaderSource(e),o)}else return s}function P2(i,e){let t=I2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L2(i,e){let t;switch(e){case V1:t="Linear";break;case H1:t="Reinhard";break;case G1:t="Cineon";break;case W1:t="ACESFilmic";break;case q1:t="AgX";break;case Y1:t="Neutral";break;case X1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function D2(){it.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),e=Ll.y.toFixed(4),t=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function N2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ta(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Qu(i){return i.replace(O2,z2)}function z2(i,e){let t=We[e];if(t===void 0){let n=B2.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}function pm(i){return i.replace(k2,V2)}function V2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function H2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===y1?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function G2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case So:case wo:e="ENVMAP_TYPE_CUBE";break;case Ac:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wo:e="ENVMAP_MODE_REFRACTION";break}return e}function X2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tc:e="ENVMAP_BLENDING_MULTIPLY";break;case z1:e="ENVMAP_BLENDING_MIX";break;case k1:e="ENVMAP_BLENDING_ADD";break}return e}function q2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Y2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=H2(t),c=G2(t),h=W2(t),u=X2(t),f=q2(t),d=U2(t),g=N2(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(m=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==js?"#define TONE_MAPPING":"",t.toneMapping!==js?We.tonemapping_pars_fragment:"",t.toneMapping!==js?L2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,P2("linearToOutputTexel",t.outputColorSpace),D2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Qu(o),o=fm(o,t),o=dm(o,t),a=Qu(a),a=fm(a,t),a=dm(a,t),o=pm(o),a=pm(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,v=y+p+a,P=cm(s,s.VERTEX_SHADER,M),T=cm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,P),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(w){if(i.debug.checkShaderErrors){let S=s.getProgramInfoLog(x).trim(),E=s.getShaderInfoLog(P).trim(),L=s.getShaderInfoLog(T).trim(),z=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,T);else{let B=um(s,P,"vertex"),k=um(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+S+`
`+B+`
`+k)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(E===""||L==="")&&(U=!1);U&&(w.diagnostics={runnable:z,programLog:S,vertexShader:{log:E,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(P),s.deleteShader(T),C=new Mo(s,x),b=F2(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,E2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=T,this}function j2(i,e,t,n,s,r,o){let a=new Na,l=new ef,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,w,S,E){let L=S.fog,z=E.geometry,U=b.isMeshStandardMaterial?S.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),k=B&&B.mapping===Ac?B.image.height:null,O=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=te!==void 0?te.length:0,Y=0;z.morphAttributes.position!==void 0&&(Y=1),z.morphAttributes.normal!==void 0&&(Y=2),z.morphAttributes.color!==void 0&&(Y=3);let $,H,j,W;if(O){let xt=Bi[O];$=xt.vertexShader,H=xt.fragmentShader}else $=b.vertexShader,H=b.fragmentShader,l.update(b),j=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);let D=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),X=E.isInstancedMesh===!0,q=E.isBatchedMesh===!0,Q=!!b.map,re=!!b.matcap,de=!!B,G=!!b.aoMap,nt=!!b.lightMap,Ue=!!b.bumpMap,ke=!!b.normalMap,we=!!b.displacementMap,Oe=!!b.emissiveMap,Re=!!b.metalnessMap,F=!!b.roughnessMap,A=b.anisotropy>0,ee=b.clearcoat>0,ce=b.dispersion>0,ue=b.iridescence>0,ae=b.sheen>0,Le=b.transmission>0,_e=A&&!!b.anisotropyMap,Te=ee&&!!b.clearcoatMap,ct=ee&&!!b.clearcoatNormalMap,pe=ee&&!!b.clearcoatRoughnessMap,Ae=ue&&!!b.iridescenceMap,ze=ue&&!!b.iridescenceThicknessMap,Ve=ae&&!!b.sheenColorMap,Ee=ae&&!!b.sheenRoughnessMap,at=!!b.specularMap,Je=!!b.specularColorMap,Et=!!b.specularIntensityMap,Z=Le&&!!b.transmissionMap,xe=Le&&!!b.thicknessMap,oe=!!b.gradientMap,he=!!b.alphaMap,be=b.alphaTest>0,ye=!!b.alphaHash,Ye=!!b.extensions,Vt=js;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let bn={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:$,fragmentShader:H,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:q,batchingColor:q&&E._colorsTexture!==null,instancing:X,instancingColor:X&&E.instanceColor!==null,instancingMorph:X&&E.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rn,alphaToCoverage:!!b.alphaToCoverage,map:Q,matcap:re,envMap:de,envMapMode:de&&B.mapping,envMapCubeUVHeight:k,aoMap:G,lightMap:nt,bumpMap:Ue,normalMap:ke,displacementMap:f&&we,emissiveMap:Oe,normalMapObjectSpace:ke&&b.normalMapType===$1,normalMapTangentSpace:ke&&b.normalMapType===Rc,metalnessMap:Re,roughnessMap:F,anisotropy:A,anisotropyMap:_e,clearcoat:ee,clearcoatMap:Te,clearcoatNormalMap:ct,clearcoatRoughnessMap:pe,dispersion:ce,iridescence:ue,iridescenceMap:Ae,iridescenceThicknessMap:ze,sheen:ae,sheenColorMap:Ve,sheenRoughnessMap:Ee,specularMap:at,specularColorMap:Je,specularIntensityMap:Et,transmission:Le,transmissionMap:Z,thicknessMap:xe,gradientMap:oe,opaque:b.transparent===!1&&b.blending===vo&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:be,alphaHash:ye,combine:b.combine,mapUv:Q&&x(b.map.channel),aoMapUv:G&&x(b.aoMap.channel),lightMapUv:nt&&x(b.lightMap.channel),bumpMapUv:Ue&&x(b.bumpMap.channel),normalMapUv:ke&&x(b.normalMap.channel),displacementMapUv:we&&x(b.displacementMap.channel),emissiveMapUv:Oe&&x(b.emissiveMap.channel),metalnessMapUv:Re&&x(b.metalnessMap.channel),roughnessMapUv:F&&x(b.roughnessMap.channel),anisotropyMapUv:_e&&x(b.anisotropyMap.channel),clearcoatMapUv:Te&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(b.sheenRoughnessMap.channel),specularMapUv:at&&x(b.specularMap.channel),specularColorMapUv:Je&&x(b.specularColorMap.channel),specularIntensityMapUv:Et&&x(b.specularIntensityMap.channel),transmissionMapUv:Z&&x(b.transmissionMap.channel),thicknessMapUv:xe&&x(b.thicknessMap.channel),alphaMapUv:he&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ke||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!z.attributes.uv&&(Q||he),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:V,skinning:E.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Y,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Q&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:Oe&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===lt,flipSided:b.side===Tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ye&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&b.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return bn.vertexUv1s=c.has(1),bn.vertexUv2s=c.has(2),bn.vertexUv3s=c.has(3),c.clear(),bn}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)_.push(w),_.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(y(_,b),M(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function y(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let _=g[b.type],w;if(_){let S=Bi[_];w=zx.clone(S.uniforms)}else w=b.uniforms;return w}function P(b,_){let w;for(let S=0,E=h.length;S<E;S++){let L=h[S];if(L.cacheKey===_){w=L,++w.usedTimes;break}}return w===void 0&&(w=new Y2(i,_,b,r),h.push(w)),w}function T(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:C}}function K2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||J2),n.length>1&&n.sort(f||gm),s.length>1&&s.sort(f||gm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function $2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xm,i.set(n,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Q2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ve};break;case"SpotLight":t={position:new N,direction:new N,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function eM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function nM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iM(i){let e=new Q2,t=eM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new Fe,o=new Fe;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,M=0,v=0,P=0,T=0,R=0;c.sort(nM);for(let b=0,_=c.length;b<_;b++){let w=c[b],S=w.color,E=w.intensity,L=w.distance,z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=S.r*E,u+=S.g*E,f+=S.b*E;else if(w.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(w.sh.coefficients[U],E);R++}else if(w.isDirectionalLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let B=w.shadow,k=t.get(w);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=U,d++}else if(w.isSpotLight){let U=e.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(S).multiplyScalar(E),U.distance=L,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[x]=U;let B=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,B.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[x]=B.matrix,w.castShadow){let k=t.get(w);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=z,v++}x++}else if(w.isRectAreaLight){let U=e.get(w);U.color.copy(S).multiplyScalar(E),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=U,m++}else if(w.isPointLight){let U=e.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let B=w.shadow,k=t.get(w);k.shadowIntensity=B.intensity,k.shadowBias=B.bias,k.shadowNormalBias=B.normalBias,k.shadowRadius=B.radius,k.shadowMapSize=B.mapSize,k.shadowCameraNear=B.camera.near,k.shadowCameraFar=B.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=U,g++}else if(w.isHemisphereLight){let U=e.get(w);U.skyColor.copy(w.color).multiplyScalar(E),U.groundColor.copy(w.groundColor).multiplyScalar(E),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==P||C.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=P,C.numLightProbes=R,n.version=tM++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function vm(i){let e=new iM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function sM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vm(i),e.set(s,[a])):r>=o.length?(a=new vm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function aM(i,e,t){let n=new ms,s=new fe,r=new fe,o=new Qe,a=new nf({depthPacking:J1}),l=new sf,c={},h=t.maxTextureSize,u={[zi]:Tn,[Tn]:zi,[lt]:lt},f=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:rM,fragmentShader:oM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wc;let p=this.type;this.render=function(T,R,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),S=i.state;S.setBlending(Zs),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let E=p!==cs&&this.type===cs,L=p===cs&&this.type!==cs;for(let z=0,U=T.length;z<U;z++){let B=T[z],k=B.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();if(s.multiply(O),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,k.mapSize.y=r.y)),k.map===null||E===!0||L===!0){let se=this.type!==cs?{minFilter:An,magFilter:An}:{};k.map!==null&&k.map.dispose(),k.map=new dn(s.x,s.y,se),k.map.texture.name=B.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let te=k.getViewportCount();for(let se=0;se<te;se++){let Y=k.getViewport(se);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),S.viewport(o),k.updateMatrices(B,se),n=k.getFrustum(),v(R,C,k.camera,B,this.type)}k.isPointLightShadow!==!0&&this.type===cs&&y(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,w)};function y(T,R){let C=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new dn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,C,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,C,d,x,null)}function M(T,R,C,b){let _=null,w=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)_=w;else if(_=C.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let S=_.uuid,E=R.uuid,L=c[S];L===void 0&&(L={},c[S]=L);let z=L[E];z===void 0&&(z=_.clone(),L[E]=z,R.addEventListener("dispose",P)),_=z}if(_.visible=R.visible,_.wireframe=R.wireframe,b===cs?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let S=i.properties.get(_);S.light=C}return _}function v(T,R,C,b,_){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===cs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let E=e.update(T),L=T.material;if(Array.isArray(L)){let z=E.groups;for(let U=0,B=z.length;U<B;U++){let k=z[U],O=L[k.materialIndex];if(O&&O.visible){let te=M(T,O,b,_);T.onBeforeShadow(i,T,R,C,E,te,k),i.renderBufferDirect(C,null,E,te,T,k),T.onAfterShadow(i,T,R,C,E,te,k)}}}else if(L.visible){let z=M(T,L,b,_);T.onBeforeShadow(i,T,R,C,E,z,null),i.renderBufferDirect(C,null,E,z,T,null),T.onAfterShadow(i,T,R,C,E,z,null)}}let S=T.children;for(let E=0,L=S.length;E<L;E++)v(S[E],R,C,b,_)}function P(T){T.target.removeEventListener("dispose",P);for(let C in c){let b=c[C],_=T.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}function cM(i,e){function t(){let Z=!1,xe=new Qe,oe=null,he=new Qe(0,0,0,0);return{setMask:function(be){oe!==be&&!Z&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){Z=be},setClear:function(be,ye,Ye,Vt,bn){bn===!0&&(be*=Vt,ye*=Vt,Ye*=Vt),xe.set(be,ye,Ye,Vt),he.equals(xe)===!1&&(i.clearColor(be,ye,Ye,Vt),he.copy(xe))},reset:function(){Z=!1,oe=null,he.set(-1,0,0,0)}}}function n(){let Z=!1,xe=!1,oe=null,he=null,be=null;return{setReversed:function(ye){if(xe!==ye){let Ye=e.get("EXT_clip_control");xe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let Vt=be;be=null,this.setClear(Vt)}xe=ye},getReversed:function(){return xe},setTest:function(ye){ye?D(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(ye){oe!==ye&&!Z&&(i.depthMask(ye),oe=ye)},setFunc:function(ye){if(xe&&(ye=lM[ye]),he!==ye){switch(ye){case cu:i.depthFunc(i.NEVER);break;case hu:i.depthFunc(i.ALWAYS);break;case uu:i.depthFunc(i.LESS);break;case bo:i.depthFunc(i.LEQUAL);break;case fu:i.depthFunc(i.EQUAL);break;case du:i.depthFunc(i.GEQUAL);break;case pu:i.depthFunc(i.GREATER);break;case mu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=ye}},setLocked:function(ye){Z=ye},setClear:function(ye){be!==ye&&(xe&&(ye=1-ye),i.clearDepth(ye),be=ye)},reset:function(){Z=!1,oe=null,he=null,be=null,xe=!1}}}function s(){let Z=!1,xe=null,oe=null,he=null,be=null,ye=null,Ye=null,Vt=null,bn=null;return{setTest:function(xt){Z||(xt?D(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(xt){xe!==xt&&!Z&&(i.stencilMask(xt),xe=xt)},setFunc:function(xt,_i,ts){(oe!==xt||he!==_i||be!==ts)&&(i.stencilFunc(xt,_i,ts),oe=xt,he=_i,be=ts)},setOp:function(xt,_i,ts){(ye!==xt||Ye!==_i||Vt!==ts)&&(i.stencilOp(xt,_i,ts),ye=xt,Ye=_i,Vt=ts)},setLocked:function(xt){Z=xt},setClear:function(xt){bn!==xt&&(i.clearStencil(xt),bn=xt)},reset:function(){Z=!1,xe=null,oe=null,he=null,be=null,ye=null,Ye=null,Vt=null,bn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,P=null,T=null,R=new ve(0,0,0),C=0,b=!1,_=null,w=null,S=null,E=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,B=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=B>=2);let O=null,te={},se=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),$=new Qe().fromArray(se),H=new Qe().fromArray(Y);function j(Z,xe,oe,he){let be=new Uint8Array(4),ye=i.createTexture();i.bindTexture(Z,ye),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<oe;Ye++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(xe+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ye}let W={};W[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(bo),Ue(!1),ke(yp),D(i.CULL_FACE),G(Zs);function D(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function V(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function X(Z,xe){return u[Z]!==xe?(i.bindFramebuffer(Z,xe),u[Z]=xe,Z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),Z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function q(Z,xe){let oe=d,he=!1;if(Z){oe=f.get(xe),oe===void 0&&(oe=[],f.set(xe,oe));let be=Z.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ye=be.length;ye<Ye;ye++)oe[ye]=i.COLOR_ATTACHMENT0+ye;oe.length=be.length,he=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,he=!0);he&&i.drawBuffers(oe)}function Q(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let re={[Rr]:i.FUNC_ADD,[b1]:i.FUNC_SUBTRACT,[S1]:i.FUNC_REVERSE_SUBTRACT};re[w1]=i.MIN,re[T1]=i.MAX;let de={[A1]:i.ZERO,[E1]:i.ONE,[R1]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[U1]:i.SRC_ALPHA_SATURATE,[L1]:i.DST_COLOR,[I1]:i.DST_ALPHA,[C1]:i.ONE_MINUS_SRC_COLOR,[lu]:i.ONE_MINUS_SRC_ALPHA,[D1]:i.ONE_MINUS_DST_COLOR,[P1]:i.ONE_MINUS_DST_ALPHA,[N1]:i.CONSTANT_COLOR,[F1]:i.ONE_MINUS_CONSTANT_COLOR,[O1]:i.CONSTANT_ALPHA,[B1]:i.ONE_MINUS_CONSTANT_ALPHA};function G(Z,xe,oe,he,be,ye,Ye,Vt,bn,xt){if(Z===Zs){x===!0&&(V(i.BLEND),x=!1);return}if(x===!1&&(D(i.BLEND),x=!0),Z!==M1){if(Z!==m||xt!==b){if((p!==Rr||v!==Rr)&&(i.blendEquation(i.FUNC_ADD),p=Rr,v=Rr),xt)switch(Z){case vo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFunc(i.ONE,i.ONE);break;case Mp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}y=null,M=null,P=null,T=null,R.set(0,0,0),C=0,m=Z,b=xt}return}be=be||xe,ye=ye||oe,Ye=Ye||he,(xe!==p||be!==v)&&(i.blendEquationSeparate(re[xe],re[be]),p=xe,v=be),(oe!==y||he!==M||ye!==P||Ye!==T)&&(i.blendFuncSeparate(de[oe],de[he],de[ye],de[Ye]),y=oe,M=he,P=ye,T=Ye),(Vt.equals(R)===!1||bn!==C)&&(i.blendColor(Vt.r,Vt.g,Vt.b,bn),R.copy(Vt),C=bn),m=Z,b=!1}function nt(Z,xe){Z.side===lt?V(i.CULL_FACE):D(i.CULL_FACE);let oe=Z.side===Tn;xe&&(oe=!oe),Ue(oe),Z.blending===vo&&Z.transparent===!1?G(Zs):G(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let he=Z.stencilWrite;a.setTest(he),he&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Oe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(Z){_!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),_=Z)}function ke(Z){Z!==v1?(D(i.CULL_FACE),Z!==w&&(Z===yp?i.cullFace(i.BACK):Z===_1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),w=Z}function we(Z){Z!==S&&(U&&i.lineWidth(Z),S=Z)}function Oe(Z,xe,oe){Z?(D(i.POLYGON_OFFSET_FILL),(E!==xe||L!==oe)&&(i.polygonOffset(xe,oe),E=xe,L=oe)):V(i.POLYGON_OFFSET_FILL)}function Re(Z){Z?D(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function F(Z){Z===void 0&&(Z=i.TEXTURE0+z-1),O!==Z&&(i.activeTexture(Z),O=Z)}function A(Z,xe,oe){oe===void 0&&(O===null?oe=i.TEXTURE0+z-1:oe=O);let he=te[oe];he===void 0&&(he={type:void 0,texture:void 0},te[oe]=he),(he.type!==Z||he.texture!==xe)&&(O!==oe&&(i.activeTexture(oe),O=oe),i.bindTexture(Z,xe||W[Z]),he.type=Z,he.texture=xe)}function ee(){let Z=te[O];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ze(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ve(Z){$.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),$.copy(Z))}function Ee(Z){H.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),H.copy(Z))}function at(Z,xe){let oe=c.get(xe);oe===void 0&&(oe=new WeakMap,c.set(xe,oe));let he=oe.get(Z);he===void 0&&(he=i.getUniformBlockIndex(xe,Z.name),oe.set(Z,he))}function Je(Z,xe){let he=c.get(xe).get(Z);l.get(xe)!==he&&(i.uniformBlockBinding(xe,he,Z.__bindingPointIndex),l.set(xe,he))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},O=null,te={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,v=null,P=null,T=null,R=new ve(0,0,0),C=0,b=!1,_=null,w=null,S=null,E=null,L=null,$.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:V,bindFramebuffer:X,drawBuffers:q,useProgram:Q,setBlending:G,setMaterial:nt,setFlipSided:Ue,setCullFace:ke,setLineWidth:we,setPolygonOffset:Oe,setScissorTest:Re,activeTexture:F,bindTexture:A,unbindTexture:ee,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:Ae,texImage3D:ze,updateUBOMapping:at,uniformBlockBinding:Je,texStorage2D:ct,texStorage3D:pe,texSubImage2D:ae,texSubImage3D:Le,compressedTexSubImage2D:_e,compressedTexSubImage3D:Te,scissor:Ve,viewport:Ee,reset:Et}}function _m(i,e,t,n){let s=hM(n);switch(t){case Ym:return i*e;case jm:return i*e;case Km:return i*e*2;case Lf:return i*e/s.components*s.byteLength;case Df:return i*e/s.components*s.byteLength;case Jm:return i*e*2/s.components*s.byteLength;case Uf:return i*e*2/s.components*s.byteLength;case Zm:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case Nf:return i*e*4/s.components*s.byteLength;case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _u:case Mu:return Math.max(i,16)*Math.max(e,8)/4;case vu:case yu:return Math.max(i,8)*Math.max(e,8)/2;case bu:case Su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Au:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Du:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case zu:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $m:case Vu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hu:case Gu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hM(i){switch(i){case ds:case Wm:return{byteLength:1,components:1};case Da:case Xm:case ws:return{byteLength:2,components:1};case If:case Pf:return{byteLength:2,components:4};case ps:case Cf:case Ai:return{byteLength:4,components:1};case qm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function uM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,A){return d?new OffscreenCanvas(F,A):Ua("canvas")}function x(F,A,ee){let ce=1,ue=Re(F);if((ue.width>ee||ue.height>ee)&&(ce=ee/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ae=Math.floor(ce*ue.width),Le=Math.floor(ce*ue.height);u===void 0&&(u=g(ae,Le));let _e=A?g(ae,Le):u;return _e.width=ae,_e.height=Le,_e.getContext("2d").drawImage(F,0,0,ae,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Le+")."),_e}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,A,ee,ce,ue=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ae=A;if(A===i.RED&&(ee===i.FLOAT&&(ae=i.R32F),ee===i.HALF_FLOAT&&(ae=i.R16F),ee===i.UNSIGNED_BYTE&&(ae=i.R8)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.R8UI),ee===i.UNSIGNED_SHORT&&(ae=i.R16UI),ee===i.UNSIGNED_INT&&(ae=i.R32UI),ee===i.BYTE&&(ae=i.R8I),ee===i.SHORT&&(ae=i.R16I),ee===i.INT&&(ae=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(ae=i.RG32F),ee===i.HALF_FLOAT&&(ae=i.RG16F),ee===i.UNSIGNED_BYTE&&(ae=i.RG8)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RG8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RG16UI),ee===i.UNSIGNED_INT&&(ae=i.RG32UI),ee===i.BYTE&&(ae=i.RG8I),ee===i.SHORT&&(ae=i.RG16I),ee===i.INT&&(ae=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),ee===i.UNSIGNED_INT&&(ae=i.RGB32UI),ee===i.BYTE&&(ae=i.RGB8I),ee===i.SHORT&&(ae=i.RGB16I),ee===i.INT&&(ae=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),ee===i.UNSIGNED_INT&&(ae=i.RGBA32UI),ee===i.BYTE&&(ae=i.RGBA8I),ee===i.SHORT&&(ae=i.RGBA16I),ee===i.INT&&(ae=i.RGBA32I)),A===i.RGB&&ee===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),A===i.RGBA){let Le=ue?Cc:it.getTransfer(ce);ee===i.FLOAT&&(ae=i.RGBA32F),ee===i.HALF_FLOAT&&(ae=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(ae=Le===bt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(F,A){let ee;return F?A===null||A===ps||A===To?ee=i.DEPTH24_STENCIL8:A===Ai?ee=i.DEPTH32F_STENCIL8:A===Da&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ps||A===To?ee=i.DEPTH_COMPONENT24:A===Ai?ee=i.DEPTH_COMPONENT32F:A===Da&&(ee=i.DEPTH_COMPONENT16),ee}function P(F,A){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==An&&F.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function T(F){let A=F.target;A.removeEventListener("dispose",T),C(A),A.isVideoTexture&&h.delete(A)}function R(F){let A=F.target;A.removeEventListener("dispose",R),_(A)}function C(F){let A=n.get(F);if(A.__webglInit===void 0)return;let ee=F.source,ce=f.get(ee);if(ce){let ue=ce[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(F),Object.keys(ce).length===0&&f.delete(ee)}n.remove(F)}function b(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let ee=F.source,ce=f.get(ee);delete ce[A.__cacheKey],o.memory.textures--}function _(F){let A=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(A.__webglFramebuffer[ce]))for(let ue=0;ue<A.__webglFramebuffer[ce].length;ue++)i.deleteFramebuffer(A.__webglFramebuffer[ce][ue]);else i.deleteFramebuffer(A.__webglFramebuffer[ce]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ce])}else{if(Array.isArray(A.__webglFramebuffer))for(let ce=0;ce<A.__webglFramebuffer.length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[ce]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ce=0;ce<A.__webglColorRenderbuffer.length;ce++)A.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ce]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ee=F.textures;for(let ce=0,ue=ee.length;ce<ue;ce++){let ae=n.get(ee[ce]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(ee[ce])}n.remove(F)}let w=0;function S(){w=0}function E(){let F=w;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),w+=1,F}function L(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function z(F,A){let ee=n.get(F);if(F.isVideoTexture&&we(F),F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){let ce=F.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(ee,F,A);return}}t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function U(F,A){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){H(ee,F,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function B(F,A){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){H(ee,F,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function k(F,A){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){j(ee,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}let O={[on]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},te={[An]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},se={[Q1]:i.NEVER,[rx]:i.ALWAYS,[ex]:i.LESS,[e0]:i.LEQUAL,[tx]:i.EQUAL,[sx]:i.GEQUAL,[nx]:i.GREATER,[ix]:i.NOTEQUAL};function Y(F,A){if(A.type===Ai&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===rn||A.magFilter===Aa||A.magFilter===go||A.magFilter===zn||A.minFilter===rn||A.minFilter===Aa||A.minFilter===go||A.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,O[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,O[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,O[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,te[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,te[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,se[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===An||A.minFilter!==go&&A.minFilter!==zn||A.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function $(F,A){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",T));let ce=A.source,ue=f.get(ce);ue===void 0&&(ue={},f.set(ce,ue));let ae=L(A);if(ae!==F.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),ue[ae].usedTimes++;let Le=ue[F.__cacheKey];Le!==void 0&&(ue[F.__cacheKey].usedTimes--,Le.usedTimes===0&&b(A)),F.__cacheKey=ae,F.__webglTexture=ue[ae].texture}return ee}function H(F,A,ee){let ce=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ce=i.TEXTURE_3D);let ue=$(F,A),ae=A.source;t.bindTexture(ce,F.__webglTexture,i.TEXTURE0+ee);let Le=n.get(ae);if(ae.version!==Le.__version||ue===!0){t.activeTexture(i.TEXTURE0+ee);let _e=it.getPrimaries(it.workingColorSpace),Te=A.colorSpace===Xs?null:it.getPrimaries(A.colorSpace),ct=A.colorSpace===Xs||_e===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let pe=x(A.image,!1,s.maxTextureSize);pe=Oe(A,pe);let Ae=r.convert(A.format,A.colorSpace),ze=r.convert(A.type),Ve=M(A.internalFormat,Ae,ze,A.colorSpace,A.isVideoTexture);Y(ce,A);let Ee,at=A.mipmaps,Je=A.isVideoTexture!==!0,Et=Le.__version===void 0||ue===!0,Z=ae.dataReady,xe=P(A,pe);if(A.isDepthTexture)Ve=v(A.format===Ao,A.type),Et&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Ve,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,pe.width,pe.height,0,Ae,ze,null));else if(A.isDataTexture)if(at.length>0){Je&&Et&&t.texStorage2D(i.TEXTURE_2D,xe,Ve,at[0].width,at[0].height);for(let oe=0,he=at.length;oe<he;oe++)Ee=at[oe],Je?Z&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,Ae,ze,Ee.data):t.texImage2D(i.TEXTURE_2D,oe,Ve,Ee.width,Ee.height,0,Ae,ze,Ee.data);A.generateMipmaps=!1}else Je?(Et&&t.texStorage2D(i.TEXTURE_2D,xe,Ve,pe.width,pe.height),Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,Ae,ze,pe.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,pe.width,pe.height,0,Ae,ze,pe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ve,at[0].width,at[0].height,pe.depth);for(let oe=0,he=at.length;oe<he;oe++)if(Ee=at[oe],A.format!==si)if(Ae!==null)if(Je){if(Z)if(A.layerUpdates.size>0){let be=_m(Ee.width,Ee.height,A.format,A.type);for(let ye of A.layerUpdates){let Ye=Ee.data.subarray(ye*be/Ee.data.BYTES_PER_ELEMENT,(ye+1)*be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,ye,Ee.width,Ee.height,1,Ae,Ye)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,pe.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Ve,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?Z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,pe.depth,Ae,ze,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Ve,Ee.width,Ee.height,pe.depth,0,Ae,ze,Ee.data)}else{Je&&Et&&t.texStorage2D(i.TEXTURE_2D,xe,Ve,at[0].width,at[0].height);for(let oe=0,he=at.length;oe<he;oe++)Ee=at[oe],A.format!==si?Ae!==null?Je?Z&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Ve,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?Z&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,Ae,ze,Ee.data):t.texImage2D(i.TEXTURE_2D,oe,Ve,Ee.width,Ee.height,0,Ae,ze,Ee.data)}else if(A.isDataArrayTexture)if(Je){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Ve,pe.width,pe.height,pe.depth),Z)if(A.layerUpdates.size>0){let oe=_m(pe.width,pe.height,A.format,A.type);for(let he of A.layerUpdates){let be=pe.data.subarray(he*oe/pe.data.BYTES_PER_ELEMENT,(he+1)*oe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,pe.width,pe.height,1,Ae,ze,be)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,ze,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,pe.width,pe.height,pe.depth,0,Ae,ze,pe.data);else if(A.isData3DTexture)Je?(Et&&t.texStorage3D(i.TEXTURE_3D,xe,Ve,pe.width,pe.height,pe.depth),Z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,ze,pe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,pe.width,pe.height,pe.depth,0,Ae,ze,pe.data);else if(A.isFramebufferTexture){if(Et)if(Je)t.texStorage2D(i.TEXTURE_2D,xe,Ve,pe.width,pe.height);else{let oe=pe.width,he=pe.height;for(let be=0;be<xe;be++)t.texImage2D(i.TEXTURE_2D,be,Ve,oe,he,0,Ae,ze,null),oe>>=1,he>>=1}}else if(at.length>0){if(Je&&Et){let oe=Re(at[0]);t.texStorage2D(i.TEXTURE_2D,xe,Ve,oe.width,oe.height)}for(let oe=0,he=at.length;oe<he;oe++)Ee=at[oe],Je?Z&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ae,ze,Ee):t.texImage2D(i.TEXTURE_2D,oe,Ve,Ae,ze,Ee);A.generateMipmaps=!1}else if(Je){if(Et){let oe=Re(pe);t.texStorage2D(i.TEXTURE_2D,xe,Ve,oe.width,oe.height)}Z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,ze,pe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ae,ze,pe);m(A)&&p(ce),Le.__version=ae.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function j(F,A,ee){if(A.image.length!==6)return;let ce=$(F,A),ue=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ee);let ae=n.get(ue);if(ue.version!==ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+ee);let Le=it.getPrimaries(it.workingColorSpace),_e=A.colorSpace===Xs?null:it.getPrimaries(A.colorSpace),Te=A.colorSpace===Xs||Le===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ct=A.isCompressedTexture||A.image[0].isCompressedTexture,pe=A.image[0]&&A.image[0].isDataTexture,Ae=[];for(let he=0;he<6;he++)!ct&&!pe?Ae[he]=x(A.image[he],!0,s.maxCubemapSize):Ae[he]=pe?A.image[he].image:A.image[he],Ae[he]=Oe(A,Ae[he]);let ze=Ae[0],Ve=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),at=M(A.internalFormat,Ve,Ee,A.colorSpace),Je=A.isVideoTexture!==!0,Et=ae.__version===void 0||ce===!0,Z=ue.dataReady,xe=P(A,ze);Y(i.TEXTURE_CUBE_MAP,A);let oe;if(ct){Je&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,at,ze.width,ze.height);for(let he=0;he<6;he++){oe=Ae[he].mipmaps;for(let be=0;be<oe.length;be++){let ye=oe[be];A.format!==si?Ve!==null?Je?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,0,0,ye.width,ye.height,Ve,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,at,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,0,0,ye.width,ye.height,Ve,Ee,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be,at,ye.width,ye.height,0,Ve,Ee,ye.data)}}}else{if(oe=A.mipmaps,Je&&Et){oe.length>0&&xe++;let he=Re(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,at,he.width,he.height)}for(let he=0;he<6;he++)if(pe){Je?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ae[he].width,Ae[he].height,Ve,Ee,Ae[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,at,Ae[he].width,Ae[he].height,0,Ve,Ee,Ae[he].data);for(let be=0;be<oe.length;be++){let Ye=oe[be].image[he].image;Je?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,0,0,Ye.width,Ye.height,Ve,Ee,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,at,Ye.width,Ye.height,0,Ve,Ee,Ye.data)}}else{Je?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ve,Ee,Ae[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,at,Ve,Ee,Ae[he]);for(let be=0;be<oe.length;be++){let ye=oe[be];Je?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,0,0,Ve,Ee,ye.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,be+1,at,Ve,Ee,ye.image[he])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ae.__version=ue.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function W(F,A,ee,ce,ue,ae){let Le=r.convert(ee.format,ee.colorSpace),_e=r.convert(ee.type),Te=M(ee.internalFormat,Le,_e,ee.colorSpace),ct=n.get(A),pe=n.get(ee);if(pe.__renderTarget=A,!ct.__hasExternalTextures){let Ae=Math.max(1,A.width>>ae),ze=Math.max(1,A.height>>ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Te,Ae,ze,A.depth,0,Le,_e,null):t.texImage2D(ue,ae,Te,Ae,ze,0,Le,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),ke(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ue,pe.__webglTexture,0,Ue(A)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ue,pe.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(F,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let ce=A.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,ae=v(A.stencilBuffer,ue),Le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Ue(A);ke(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ae,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,F)}else{let ce=A.textures;for(let ue=0;ue<ce.length;ue++){let ae=ce[ue],Le=r.convert(ae.format,ae.colorSpace),_e=r.convert(ae.type),Te=M(ae.internalFormat,Le,_e,ae.colorSpace),ct=Ue(A);ee&&ke(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Te,A.width,A.height):ke(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Te,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Te,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(A.depthTexture);ce.__renderTarget=A,(!ce.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let ue=ce.__webglTexture,ae=Ue(A);if(A.depthTexture.format===_o)ke(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(A.depthTexture.format===Ao)ke(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function X(F){let A=n.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ce=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ce){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=ce}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");V(A.__webglFramebuffer,F)}else if(ee){A.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ce]),A.__webglDepthbuffer[ce]===void 0)A.__webglDepthbuffer[ce]=i.createRenderbuffer(),D(A.__webglDepthbuffer[ce],F,!1);else{let ue=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),D(A.__webglDepthbuffer,F,!1);else{let ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(F,A,ee){let ce=n.get(F);A!==void 0&&W(ce.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&X(F)}function Q(F){let A=F.texture,ee=n.get(F),ce=n.get(A);F.addEventListener("dispose",R);let ue=F.textures,ae=F.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=A.version,o.memory.textures++),ae){ee.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[_e]=[];for(let Te=0;Te<A.mipmaps.length;Te++)ee.__webglFramebuffer[_e][Te]=i.createFramebuffer()}else ee.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)ee.__webglFramebuffer[_e]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Le)for(let _e=0,Te=ue.length;_e<Te;_e++){let ct=n.get(ue[_e]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&ke(F)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let _e=0;_e<ue.length;_e++){let Te=ue[_e];ee.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[_e]);let ct=r.convert(Te.format,Te.colorSpace),pe=r.convert(Te.type),Ae=M(Te.internalFormat,ct,pe,Te.colorSpace,F.isXRRenderTarget===!0),ze=Ue(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ze,Ae,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,ee.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),D(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Y(i.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)W(ee.__webglFramebuffer[_e][Te],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Te);else W(ee.__webglFramebuffer[_e],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let _e=0,Te=ue.length;_e<Te;_e++){let ct=ue[_e],pe=n.get(ct);t.bindTexture(i.TEXTURE_2D,pe.__webglTexture),Y(i.TEXTURE_2D,ct),W(ee.__webglFramebuffer,F,ct,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(ct)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_e=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ce.__webglTexture),Y(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)W(ee.__webglFramebuffer[Te],F,A,i.COLOR_ATTACHMENT0,_e,Te);else W(ee.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,_e,0);m(A)&&p(_e),t.unbindTexture()}F.depthBuffer&&X(F)}function re(F){let A=F.textures;for(let ee=0,ce=A.length;ee<ce;ee++){let ue=A[ee];if(m(ue)){let ae=y(F),Le=n.get(ue).__webglTexture;t.bindTexture(ae,Le),p(ae),t.unbindTexture()}}}let de=[],G=[];function nt(F){if(F.samples>0){if(ke(F)===!1){let A=F.textures,ee=F.width,ce=F.height,ue=i.COLOR_BUFFER_BIT,ae=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(F),_e=A.length>1;if(_e)for(let Te=0;Te<A.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Te=0;Te<A.length;Te++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);let ct=n.get(A[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,ee,ce,0,0,ee,ce,ue,i.NEAREST),l===!0&&(de.length=0,G.length=0,de.push(i.COLOR_ATTACHMENT0+Te),F.depthBuffer&&F.resolveDepthBuffer===!1&&(de.push(ae),G.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Te=0;Te<A.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Te]);let ct=n.get(A[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ct,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ue(F){return Math.min(s.maxSamples,F.samples)}function ke(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function we(F){let A=o.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Oe(F,A){let ee=F.colorSpace,ce=F.format,ue=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==Rn&&ee!==Xs&&(it.getTransfer(ee)===bt?(ce!==si||ue!==ds)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),A}function Re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=S,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=B,this.setTextureCube=k,this.rebindTextures=q,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ke}function fM(i,e){function t(n,s=Xs){let r,o=it.getTransfer(s);if(n===ds)return i.UNSIGNED_BYTE;if(n===If)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wm)return i.BYTE;if(n===Xm)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===Cf)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===Ym)return i.ALPHA;if(n===Zm)return i.RGB;if(n===si)return i.RGBA;if(n===jm)return i.LUMINANCE;if(n===Km)return i.LUMINANCE_ALPHA;if(n===_o)return i.DEPTH_COMPONENT;if(n===Ao)return i.DEPTH_STENCIL;if(n===Lf)return i.RED;if(n===Df)return i.RED_INTEGER;if(n===Jm)return i.RG;if(n===Uf)return i.RG_INTEGER;if(n===Nf)return i.RGBA_INTEGER;if(n===Wl||n===Xl||n===ql||n===Yl)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vu||n===_u||n===yu||n===Mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bu||n===Su||n===wu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bu||n===Su)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tu||n===Au||n===Eu||n===Ru||n===Cu||n===Iu||n===Pu||n===Lu||n===Du||n===Uu||n===Nu||n===Fu||n===Ou||n===Bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Au)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ru)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Iu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Du)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ou)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bu)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===zu||n===ku)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ku)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$m||n===Vu||n===Hu||n===Gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===To?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function xM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,i0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,Ar.copy(v),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(Ar)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){let v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let P=M.program;n.updateUBOMapping(y,P);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let M=u();y.__bindingPointIndex=M;let v=i.createBuffer(),P=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],v=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,R=v.length;T<R;T++){let C=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,_=C.length;b<_;b++){let w=C[b];if(d(w,T,b,P)===!0){let S=w.__offset,E=Array.isArray(w.value)?w.value:[w.value],L=0;for(let z=0;z<E.length;z++){let U=E[z],B=x(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,S+L,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,L),L+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,v,P){let T=y.value,R=M+"_"+v;if(P[R]===void 0)return typeof T=="number"||typeof T=="boolean"?P[R]=T:P[R]=T.clone(),!0;{let C=P[R];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return P[R]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(y){let M=y.uniforms,v=0,P=16;for(let R=0,C=M.length;R<C;R++){let b=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,w=b.length;_<w;_++){let S=b[_],E=Array.isArray(S.value)?S.value:[S.value];for(let L=0,z=E.length;L<z;L++){let U=E[L],B=x(U),k=v%P,O=k%B.boundary,te=k+O;v+=O,te!==0&&P-te<B.storage&&(v+=P-te),S.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=v,v+=B.storage}}}let T=v%P;return T>0&&(v+=P-T),y.__size=v,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function Nl(i,e,t,n,s,r){po.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(va.x=r*po.x-s*po.y,va.y=s*po.x+r*po.y):va.copy(po),i.copy(e),i.x+=va.x,i.y+=va.y,i.applyMatrix4(c0)}function zl(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(ac.fromBufferAttribute(o,s),lc.fromBufferAttribute(o,r),t.distanceSqToSegment(ac,lc,tu,Pm)>n)return;tu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(tu);if(!(l<e.near||l>e.far))return{distance:l,point:Pm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}function Nm(i,e,t,n,s,r,o){let a=lf.distanceSqToPoint(i);if(a<t){let l=new N;lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Bf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Fm(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function bM(i,e){let t=1-i;return t*t*e}function SM(i,e){return 2*(1-i)*i*e}function wM(i,e){return i*i*e}function Ia(i,e,t,n){return bM(i,e)+SM(i,t)+wM(i,n)}function TM(i,e){let t=1-i;return t*t*t*e}function AM(i,e){let t=1-i;return 3*t*t*i*e}function EM(i,e){return 3*(1-i)*i*i*e}function RM(i,e){return i*i*i*e}function Pa(i,e,t,n,s){return TM(i,e)+AM(i,t)+EM(i,n)+RM(i,s)}function Gl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function IM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function PM(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Om(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function h0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function LM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return xc;case"quaternion":return ys;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function DM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=LM(i.type);if(i.times===void 0){let t=[],n=[];h0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function Hm(i,e){return i.distance-e.distance}function Ef(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ef(r[o],e,t,!0)}}var v1,yp,_1,wc,y1,cs,zi,Tn,lt,Zs,vo,Yn,Mp,bp,M1,Rr,b1,S1,w1,T1,A1,E1,R1,C1,au,lu,I1,P1,L1,D1,U1,N1,F1,O1,B1,cu,hu,uu,bo,fu,du,pu,mu,Tc,z1,k1,js,V1,H1,G1,W1,X1,q1,Y1,Sp,Z1,Gm,So,wo,gu,xu,Ac,on,hs,La,An,Rf,go,rn,Aa,zn,ds,Wm,Xm,Da,Cf,ps,Ai,ws,If,Pf,To,qm,Ym,Zm,si,jm,Km,_o,Ao,Lf,Df,Jm,Uf,Nf,Wl,Xl,ql,Yl,vu,_u,yu,Mu,bu,Su,wu,Tu,Au,Eu,Ru,Cu,Iu,Pu,Lu,Du,Uu,Nu,Fu,Ou,Bu,Zl,zu,ku,$m,Vu,Hu,Gu,Eo,Ro,Th,wp,Tp,Ap,j1,Qm,Ec,ka,K1,J1,Rc,$1,Xs,Dt,Rn,Cc,bt,Kr,Ep,Q1,ex,tx,e0,nx,ix,sx,rx,Wu,Ic,Rp,us,jl,Ks,Sn,Cp,Ea,Co,Be,fe,je,Ah,Ip,it,Pp,Lp,Dp,Up,Np,Jr,Xu,Ax,Kl,Ex,an,Qe,qu,dn,Jl,Yu,pn,N,Rh,Fp,mn,is,Mi,dl,$r,Qr,eo,zs,ks,Mr,da,pl,ml,br,Rx,pa,Ih,Un,ss,Ph,gl,Vs,Lh,xl,Dh,Ir,Fe,to,bi,Cx,Ix,Hs,vl,Xn,Op,Bp,ri,Na,Px,zp,no,rs,_l,ma,Lx,Dx,kp,Vp,Hp,Gp,Ux,io,Uh,st,Si,os,Nh,as,so,ro,Wp,Fh,Oh,Bh,zh,kh,Vh,qs,n0,Gs,yl,ve,wn,Nx,En,ht,jt,Ml,Ot,$l,Ql,Se,Fx,ii,Gh,oo,qn,ga,sn,$e,Xp,Sr,bl,qp,Sl,wl,Tl,Wh,Al,Yp,El,Xe,$t,zx,kx,Vx,St,ec,Ws,Zp,jp,Wt,ao,lo,Zu,tc,ju,Xh,Hx,Gx,wi,wr,Cl,ms,Bt,Xx,qx,Yx,Zx,jx,Kx,Jx,$x,Qx,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,wv,Tv,Av,Ev,Rv,Cv,Iv,Pv,Lv,Dv,Uv,Nv,Fv,Ov,Bv,zv,kv,Vv,Hv,Gv,Wv,Xv,qv,Yv,Zv,jv,Kv,Jv,$v,Qv,e_,t_,n_,i_,s_,r_,o_,a_,l_,c_,h_,u_,f_,d_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,w_,T_,A_,E_,R_,C_,I_,P_,L_,D_,U_,N_,F_,O_,B_,z_,k_,V_,H_,G_,W_,X_,q_,Y_,Z_,j_,K_,J_,$_,Q_,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,vy,_y,yy,My,by,Sy,We,ge,Bi,Il,Tr,wy,Js,xo,Kp,Cr,qh,Jp,Yh,Zh,jh,Kh,Er,co,$p,nc,Po,r0,nm,o0,a0,l0,im,sm,rm,om,am,Ku,Ju,$u,Jh,Mo,E2,R2,hm,Ll,O2,B2,k2,Z2,ef,tf,tM,nf,sf,rM,oM,lM,rf,ft,dM,Ca,pM,mM,of,af,Ar,gM,ic,sc,Lo,Do,Ln,Pr,$s,ho,xa,uo,fo,po,va,c0,Dl,_a,Ul,ym,$h,Mm,gs,bm,Sm,wm,_M,Tm,Fl,Qh,Am,eu,rc,Fa,Qs,Em,yM,oc,xs,mo,Rm,Ol,Cm,MM,ya,Ma,gn,Oa,ac,lc,Im,ba,Bl,tu,Pm,Uo,Lm,Dm,cc,hc,vs,Um,lf,kl,Vl,ki,uc,Ri,fc,cf,Hl,nu,iu,su,kn,hf,uf,ff,df,pf,dc,mf,CM,Vi,No,Nn,pc,mc,gc,xn,Ci,oi,Fo,Zn,vn,_t,er,gf,xf,vf,ai,tr,xc,_s,_f,ys,nr,Ms,vc,Ys,yf,UM,bs,ls,Mf,Ba,bf,_c,Oo,yc,ru,Bm,zm,za,Sf,Mc,km,Sa,ou,wf,Ss,Tf,Bo,ir,bc,zf,NM,kf,FM,OM,BM,zM,kM,VM,HM,Af,Ct,lS,Vm,Sc,Ht=Mt(()=>{v1=0,yp=1,_1=2,wc=1,y1=2,cs=3,zi=0,Tn=1,lt=2,Zs=0,vo=1,Yn=2,Mp=3,bp=4,M1=5,Rr=100,b1=101,S1=102,w1=103,T1=104,A1=200,E1=201,R1=202,C1=203,au=204,lu=205,I1=206,P1=207,L1=208,D1=209,U1=210,N1=211,F1=212,O1=213,B1=214,cu=0,hu=1,uu=2,bo=3,fu=4,du=5,pu=6,mu=7,Tc=0,z1=1,k1=2,js=0,V1=1,H1=2,G1=3,W1=4,X1=5,q1=6,Y1=7,Sp="attached",Z1="detached",Gm=300,So=301,wo=302,gu=303,xu=304,Ac=306,on=1e3,hs=1001,La=1002,An=1003,Rf=1004,go=1005,rn=1006,Aa=1007,zn=1008,ds=1009,Wm=1010,Xm=1011,Da=1012,Cf=1013,ps=1014,Ai=1015,ws=1016,If=1017,Pf=1018,To=1020,qm=35902,Ym=1021,Zm=1022,si=1023,jm=1024,Km=1025,_o=1026,Ao=1027,Lf=1028,Df=1029,Jm=1030,Uf=1031,Nf=1033,Wl=33776,Xl=33777,ql=33778,Yl=33779,vu=35840,_u=35841,yu=35842,Mu=35843,bu=36196,Su=37492,wu=37496,Tu=37808,Au=37809,Eu=37810,Ru=37811,Cu=37812,Iu=37813,Pu=37814,Lu=37815,Du=37816,Uu=37817,Nu=37818,Fu=37819,Ou=37820,Bu=37821,Zl=36492,zu=36494,ku=36495,$m=36283,Vu=36284,Hu=36285,Gu=36286,Eo=2300,Ro=2301,Th=2302,wp=2400,Tp=2401,Ap=2402,j1=2500,Qm=0,Ec=1,ka=2,K1=3200,J1=3201,Rc=0,$1=1,Xs="",Dt="srgb",Rn="srgb-linear",Cc="linear",bt="srgb",Kr=7680,Ep=519,Q1=512,ex=513,tx=514,e0=515,nx=516,ix=517,sx=518,rx=519,Wu=35044,Ic=35048,Rp="300 es",us=2e3,jl=2001,Ks=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,Ea=Math.PI/180,Co=180/Math.PI;Be={DEG2RAD:Ea,RAD2DEG:Co,generateUUID:Ei,clamp:Jt,euclideanModulo:Ff,mapLinear:ox,inverseLerp:ax,lerp:Ra,damp:lx,pingpong:cx,smoothstep:hx,smootherstep:ux,randInt:fx,randFloat:dx,randFloatSpread:px,seededRandom:mx,degToRad:gx,radToDeg:xx,isPowerOfTwo:vx,ceilPowerOfTwo:_x,floorPowerOfTwo:yx,setQuaternionFromProperEuler:Mx,normalize:vt,denormalize:Ti},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],v=s[7],P=s[2],T=s[5],R=s[8];return r[0]=o*x+a*y+l*P,r[3]=o*m+a*M+l*T,r[6]=o*p+a*v+l*R,r[1]=c*x+h*y+u*P,r[4]=c*m+h*M+u*T,r[7]=c*p+h*v+u*R,r[2]=f*x+d*y+g*P,r[5]=f*m+d*M+g*T,r[8]=f*p+d*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new je;Ip={};it={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===bt&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===bt&&(i.r=yo(i.r),i.g=yo(i.g),i.b=yo(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xs?Cc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Pp=[.64,.33,.3,.6,.15,.06],Lp=[.2126,.7152,.0722],Dp=[.3127,.329],Up=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Rn]:{primaries:Pp,whitePoint:Dp,transfer:Cc,toXYZ:Up,fromXYZ:Np,luminanceCoefficients:Lp,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:Pp,whitePoint:Dp,transfer:bt,toXYZ:Up,fromXYZ:Np,luminanceCoefficients:Lp,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});Xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jr===void 0&&(Jr=Ua("canvas")),Jr.width=e.width,Jr.height=e.height;let n=Jr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Jr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ax=0,Kl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Eh(s[o].image)):r.push(Eh(s[o]))}else r=Eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};Ex=0,an=class i extends Ks{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=rn,o=zn,a=si,l=ds,c=i.DEFAULT_ANISOTROPY,h=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ei(),this.name="",this.source=new Kl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case on:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case on:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Gm;an.DEFAULT_ANISOTROPY=1;Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(d+1)/2,P=(p+1)/2,T=(h+f)/4,R=(u+x)/4,C=(g+m)/4;return M>v&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=R/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=C/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qu=class extends Ks{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Kl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends qu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jl=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yu=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let P=Math.sqrt(M),T=Math.atan2(P,p*y);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let v=a*y;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rh.copy(this).projectOnVector(e),this.sub(Rh)}reflect(e){return this.sub(Rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new N,Fp=new pn,mn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),pl.subVectors(this.max,da),$r.subVectors(e.a,da),Qr.subVectors(e.b,da),eo.subVectors(e.c,da),zs.subVectors(Qr,$r),ks.subVectors(eo,Qr),Mr.subVectors($r,eo);let t=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-Mr.z,Mr.y,zs.z,0,-zs.x,ks.z,0,-ks.x,Mr.z,0,-Mr.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-Mr.y,Mr.x,0];return!Ch(t,$r,Qr,eo,pl)||(t=[1,0,0,0,1,0,0,0,1],!Ch(t,$r,Qr,eo,pl))?!1:(ml.crossVectors(zs,ks),t=[ml.x,ml.y,ml.z],Ch(t,$r,Qr,eo,pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},is=[new N,new N,new N,new N,new N,new N,new N,new N],Mi=new N,dl=new mn,$r=new N,Qr=new N,eo=new N,zs=new N,ks=new N,Mr=new N,da=new N,pl=new N,ml=new N,br=new N;Rx=new mn,pa=new N,Ih=new N,Un=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Ih)),this.expandByPoint(pa.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ss=new N,Ph=new N,gl=new N,Vs=new N,Lh=new N,xl=new N,Dh=new N,Ir=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ph.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(Ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gl),a=Vs.dot(this.direction),l=-Vs.dot(gl),c=Vs.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ph).addScaledVector(gl,f),d}intersectSphere(e,t){ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){Lh.subVectors(t,e),xl.subVectors(n,e),Dh.crossVectors(Lh,xl);let o=this.direction.dot(Dh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vs.subVectors(this.origin,e);let l=a*this.direction.dot(xl.crossVectors(Vs,xl));if(l<0)return null;let c=a*this.direction.dot(Lh.cross(Vs));if(c<0||l+c>o)return null;let h=-a*Vs.dot(Dh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cx,e,Ix)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),Hs.crossVectors(n,Xn),Hs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),Hs.crossVectors(n,Xn)),Hs.normalize(),vl.crossVectors(Xn,Hs),s[0]=Hs.x,s[4]=vl.x,s[8]=Xn.x,s[1]=Hs.y,s[5]=vl.y,s[9]=Xn.y,s[2]=Hs.z,s[6]=vl.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],M=n[7],v=n[11],P=n[15],T=s[0],R=s[4],C=s[8],b=s[12],_=s[1],w=s[5],S=s[9],E=s[13],L=s[2],z=s[6],U=s[10],B=s[14],k=s[3],O=s[7],te=s[11],se=s[15];return r[0]=o*T+a*_+l*L+c*k,r[4]=o*R+a*w+l*z+c*O,r[8]=o*C+a*S+l*U+c*te,r[12]=o*b+a*E+l*B+c*se,r[1]=h*T+u*_+f*L+d*k,r[5]=h*R+u*w+f*z+d*O,r[9]=h*C+u*S+f*U+d*te,r[13]=h*b+u*E+f*B+d*se,r[2]=g*T+x*_+m*L+p*k,r[6]=g*R+x*w+m*z+p*O,r[10]=g*C+x*S+m*U+p*te,r[14]=g*b+x*E+m*B+p*se,r[3]=y*T+M*_+v*L+P*k,r[7]=y*R+M*w+v*z+P*O,r[11]=y*C+M*S+v*U+P*te,r[15]=y*b+M*E+v*B+P*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,M=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,P=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,T=t*y+n*M+s*v+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*R,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*R,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*R,e[4]=M*R,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*R,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*R,e[8]=v*R,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*R,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*R,e[12]=P*R,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*R,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,M=l*h,v=l*u,P=n.x,T=n.y,R=n.z;return s[0]=(1-(x+p))*P,s[1]=(d+v)*P,s[2]=(g-M)*P,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+M)*R,s[9]=(m-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=to.set(s[0],s[1],s[2]).length(),o=to.set(s[4],s[5],s[6]).length(),a=to.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bi.copy(this);let c=1/r,h=1/o,u=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,t.setFromRotationMatrix(bi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=us){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===us)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===jl)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=us){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===us)g=(o+r)*u,x=-2*u;else if(a===jl)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},to=new N,bi=new Fe,Cx=new N(0,0,0),Ix=new N(1,1,1),Hs=new N,vl=new N,Xn=new N,Op=new Fe,Bp=new pn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Px=0,zp=new N,no=new pn,rs=new Fe,_l=new N,ma=new N,Lx=new N,Dx=new pn,kp=new N(1,0,0),Vp=new N(0,1,0),Hp=new N(0,0,1),Gp={type:"added"},Ux={type:"removed"},io={type:"childadded",child:null},Uh={type:"childremoved",child:null},st=class i extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ri,n=new pn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new je}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(kp,e)}rotateY(e){return this.rotateOnAxis(Vp,e)}rotateZ(e){return this.rotateOnAxis(Hp,e)}translateOnAxis(e,t){return zp.copy(e).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kp,e)}translateY(e){return this.translateOnAxis(Vp,e)}translateZ(e){return this.translateOnAxis(Hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_l.copy(e):_l.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ma,_l,this.up):rs.lookAt(_l,ma,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),no.setFromRotationMatrix(rs),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gp),io.child=e,this.dispatchEvent(io),io.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ux),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gp),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Lx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Dx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};st.DEFAULT_UP=new N(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Si=new N,os=new N,Nh=new N,as=new N,so=new N,ro=new N,Wp=new N,Fh=new N,Oh=new N,Bh=new N,zh=new Qe,kh=new Qe,Vh=new Qe,qs=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),os.subVectors(n,t),Nh.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(os),l=Si.dot(Nh),c=os.dot(os),h=os.dot(Nh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(o,as.y),l.addScaledVector(a,as.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return zh.setScalar(0),kh.setScalar(0),Vh.setScalar(0),zh.fromBufferAttribute(e,t),kh.fromBufferAttribute(e,n),Vh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zh,r.x),o.addScaledVector(kh,r.y),o.addScaledVector(Vh,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),os.subVectors(e,t),Si.cross(os).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Si.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;so.subVectors(s,n),ro.subVectors(r,n),Fh.subVectors(e,n);let l=so.dot(Fh),c=ro.dot(Fh);if(l<=0&&c<=0)return t.copy(n);Oh.subVectors(e,s);let h=so.dot(Oh),u=ro.dot(Oh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(so,o);Bh.subVectors(e,r);let d=so.dot(Bh),g=ro.dot(Bh);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ro,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Wp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Wp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(so,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gs={h:0,s:0,l:0},yl={h:0,s:0,l:0};ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Ff(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hh(o,r,e+1/3),this.g=Hh(o,r,e),this.b=Hh(o,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=n0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return it.fromWorkingColorSpace(wn.copy(this),e),Math.round(Jt(wn.r*255,0,255))*65536+Math.round(Jt(wn.g*255,0,255))*256+Math.round(Jt(wn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Dt){it.fromWorkingColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gs),this.setHSL(Gs.h+e,Gs.s+t,Gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gs),e.getHSL(yl);let n=Ra(Gs.h,yl.h,t),s=Ra(Gs.s,yl.s,t),r=Ra(Gs.l,yl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new ve;ve.NAMES=n0;Nx=0,En=class extends Ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ei(),this.name="",this.blending=vo,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vo&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==au&&(n.blendSrc=this.blendSrc),this.blendDst!==lu&&(n.blendDst=this.blendDst),this.blendEquation!==Rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ep&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ht=class extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jt=new N,Ml=new fe,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wu&&(e.usage=this.usage),e}},$l=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ql=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Se=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fx=0,ii=new Fe,Gh=new st,oo=new N,qn=new mn,ga=new mn,sn=new N,$e=class i extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t0(e)?Ql:$l)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(qn.min,ga.min),qn.expandByPoint(sn),sn.addVectors(qn.max,ga.max),qn.expandByPoint(sn)):(qn.expandByPoint(ga.min),qn.expandByPoint(ga.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(oo.fromBufferAttribute(e,c),sn.add(oo)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;let c=new N,h=new N,u=new N,f=new fe,d=new fe,g=new fe,x=new N,m=new N;function p(C,b,_){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[C].add(x),a[b].add(x),a[_].add(x),l[C].add(m),l[b].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){let _=y[C],w=_.start,S=_.count;for(let E=w,L=w+S;E<L;E+=3)p(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let M=new N,v=new N,P=new N,T=new N;function R(C){P.fromBufferAttribute(s,C),T.copy(P);let b=a[C];M.copy(b),M.sub(P.multiplyScalar(P.dot(b))).normalize(),v.crossVectors(T,b);let w=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,w)}for(let C=0,b=y.length;C<b;++C){let _=y[C],w=_.start,S=_.count;for(let E=w,L=w+S;E<L;E+=3)R(e.getX(E+0)),R(e.getX(E+1)),R(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new Fe,Sr=new Ir,bl=new Un,qp=new N,Sl=new N,wl=new N,Tl=new N,Wh=new N,Al=new N,Yp=new N,El=new N,Xe=class extends st{constructor(e=new $e,t=new ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Wh.fromBufferAttribute(u,e),o?Al.addScaledVector(Wh,h):Al.addScaledVector(Wh.sub(t),h))}t.add(Al)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),Sr.copy(e.ray).recast(e.near),!(bl.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(bl,qp)===null||Sr.origin.distanceToSquared(qp)>(e.far-e.near)**2))&&(Xp.copy(r).invert(),Sr.copy(e.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,P=M;v<P;v+=3){let T=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);s=Rl(this,p,e,n,c,h,u,T,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Rl(this,o,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,P=M;v<P;v+=3){let T=v,R=v+1,C=v+2;s=Rl(this,p,e,n,c,h,u,T,R,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,M=m+1,v=m+2;s=Rl(this,o,e,n,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};$t=class i extends $e{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(x,m,p,y,M,v,P,T,R,C,b){let _=v/R,w=P/C,S=v/2,E=P/2,L=T/2,z=R+1,U=C+1,B=0,k=0,O=new N;for(let te=0;te<U;te++){let se=te*w-E;for(let Y=0;Y<z;Y++){let $=Y*_-S;O[x]=$*y,O[m]=se*M,O[p]=L,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=T>0?1:-1,h.push(O.x,O.y,O.z),u.push(Y/R),u.push(1-te/C),B+=1}}for(let te=0;te<C;te++)for(let se=0;se<R;se++){let Y=f+se+z*te,$=f+se+z*(te+1),H=f+(se+1)+z*(te+1),j=f+(se+1)+z*te;l.push(Y,$,j),l.push($,H,j),k+=6}a.addGroup(d,k,b),d+=k,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};zx={clone:Io,merge:Dn},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=Bx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ec=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ws=new N,Zp=new fe,jp=new fe,Wt=class extends ec{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ws.x,Ws.y).multiplyScalar(-e/Ws.z)}getViewSize(e,t){return this.getViewBounds(e,Zp,jp),t.subVectors(jp,Zp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ao=-90,lo=1,Zu=class extends st{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(ao,lo,e,t);s.layers=this.layers,this.add(s);let r=new Wt(ao,lo,e,t);r.layers=this.layers,this.add(r);let o=new Wt(ao,lo,e,t);o.layers=this.layers,this.add(o);let a=new Wt(ao,lo,e,t);a.layers=this.layers,this.add(a);let l=new Wt(ao,lo,e,t);l.layers=this.layers,this.add(l);let c=new Wt(ao,lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tc=class extends an{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:So,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ju=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Zs});r.uniforms.tEquirect.value=t;let o=new Xe(s,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=rn),new Zu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xh=new N,Hx=new N,Gx=new je,wi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xh.subVectors(n,t).cross(Hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gx.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Un,Cl=new N,ms=class{constructor(e=new wi,t=new wi,n=new wi,s=new wi,r=new wi,o=new wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=us){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+y).normalize(),n[3].setComponents(l-o,f-h,m-g,v-y).normalize(),n[4].setComponents(l-a,f-u,m-x,v-M).normalize(),t===us)n[5].setComponents(l+a,f+u,m+x,v+M).normalize();else if(t===jl)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Cl.x=s.normal.x>0?e.max.x:e.min.x,Cl.y=s.normal.y>0?e.max.y:e.min.y,Cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Bt=class i extends $e{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let M=y+c*p,v=y+c*(p+1),P=y+1+c*(p+1),T=y+1+c*p;d.push(M,v,T),d.push(v,P,T)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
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
#endif`,$x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,ev=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sv=`#ifdef USE_IRIDESCENCE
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
#endif`,rv=`#ifdef USE_BUMPMAP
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pv=`#define PI 3.141592653589793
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
} // validated`,mv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lv=`#ifdef USE_GRADIENTMAP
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
}`,Dv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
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
#endif`,Gv=`struct PhysicalMaterial {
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
}`,Wv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x_=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z_=`varying vec3 vWorldDirection;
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
}`,K_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`uniform float scale;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#define LAMBERT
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
}`,ay=`#define LAMBERT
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
}`,ly=`#define MATCAP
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
}`,cy=`#define MATCAP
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
}`,hy=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,fy=`#define PHONG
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
}`,dy=`#define PHONG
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
}`,py=`#define STANDARD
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
}`,my=`#define STANDARD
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
}`,gy=`#define TOON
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
}`,xy=`#define TOON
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
}`,vy=`uniform float size;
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,My=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Xx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:Zx,alphatest_fragment:jx,alphatest_pars_fragment:Kx,aomap_fragment:Jx,aomap_pars_fragment:$x,batching_pars_vertex:Qx,batching_vertex:ev,begin_vertex:tv,beginnormal_vertex:nv,bsdfs:iv,iridescence_fragment:sv,bumpmap_pars_fragment:rv,clipping_planes_fragment:ov,clipping_planes_pars_fragment:av,clipping_planes_pars_vertex:lv,clipping_planes_vertex:cv,color_fragment:hv,color_pars_fragment:uv,color_pars_vertex:fv,color_vertex:dv,common:pv,cube_uv_reflection_fragment:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:xv,displacementmap_vertex:vv,emissivemap_fragment:_v,emissivemap_pars_fragment:yv,colorspace_fragment:Mv,colorspace_pars_fragment:bv,envmap_fragment:Sv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:Ov,envmap_vertex:Ev,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Iv,fog_pars_fragment:Pv,gradientmap_pars_fragment:Lv,lightmap_pars_fragment:Dv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Fv,lights_toon_fragment:Bv,lights_toon_pars_fragment:zv,lights_phong_fragment:kv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Hv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:qv,logdepthbuf_fragment:Yv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:jv,logdepthbuf_vertex:Kv,map_fragment:Jv,map_pars_fragment:$v,map_particle_fragment:Qv,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:h_,normal_pars_vertex:u_,normal_vertex:f_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:x_,opaque_fragment:v_,packing:__,premultiplied_alpha_fragment:y_,project_vertex:M_,dithering_fragment:b_,dithering_pars_fragment:S_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:A_,shadowmap_pars_vertex:E_,shadowmap_vertex:R_,shadowmask_pars_fragment:C_,skinbase_vertex:I_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:D_,specularmap_fragment:U_,specularmap_pars_fragment:N_,tonemapping_fragment:F_,tonemapping_pars_fragment:O_,transmission_fragment:B_,transmission_pars_fragment:z_,uv_pars_fragment:k_,uv_pars_vertex:V_,uv_vertex:H_,worldpos_vertex:G_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:Z_,cube_frag:j_,depth_vert:K_,depth_frag:J_,distanceRGBA_vert:$_,distanceRGBA_frag:Q_,equirect_vert:ey,equirect_frag:ty,linedashed_vert:ny,linedashed_frag:iy,meshbasic_vert:sy,meshbasic_frag:ry,meshlambert_vert:oy,meshlambert_frag:ay,meshmatcap_vert:ly,meshmatcap_frag:cy,meshnormal_vert:hy,meshnormal_frag:uy,meshphong_vert:fy,meshphong_frag:dy,meshphysical_vert:py,meshphysical_frag:my,meshtoon_vert:gy,meshtoon_frag:xy,points_vert:vy,points_frag:_y,shadow_vert:yy,shadow_frag:My,sprite_vert:by,sprite_frag:Sy},ge={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Bi={basic:{uniforms:Dn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Dn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ve(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Dn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Dn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Dn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ve(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Dn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Dn([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Dn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Dn([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Dn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Dn([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Dn([ge.common,ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Dn([ge.lights,ge.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Bi.physical={uniforms:Dn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};Il={r:0,b:0,g:0},Tr=new ri,wy=new Fe;Js=class extends ec{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xo=4,Kp=[.125,.215,.35,.446,.526,.582],Cr=20,qh=new Js,Jp=new ve,Yh=null,Zh=0,jh=0,Kh=!1,Er=(1+Math.sqrt(5))/2,co=1/Er,$p=[new N(-Er,co,0),new N(Er,co,0),new N(-co,0,Er),new N(co,0,Er),new N(0,Er,-co),new N(0,Er,co),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yh,Zh,jh),this._renderer.xr.enabled=Kh,e.scissorTest=!1,Pl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===So||e.mapping===wo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:ws,format:si,colorSpace:Rn,depthBuffer:!1},s=Qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Py(r)),this._blurMaterial=Ly(r,e,t)}return s}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,qh)}_sceneToCubeUV(e,t,n,s){let a=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jp),h.toneMapping=js,h.autoClear=!1;let d=new ht({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Xe(new $t,d),x=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,x=!0):(d.color.copy(Jp),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;Pl(s,y*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===So||e.mapping===wo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Pl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,qh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=$p[(s-r-1)%$p.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Cr;m>Cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cr}`);let p=[],y=0;for(let R=0;R<Cr;++R){let C=R/x,b=Math.exp(-C*C/2);p.push(b),R===0?y+=b:R<m&&(y+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],P=3*v*(s>M-xo?s-M+xo:0),T=4*(this._cubeSize-v);Pl(t,P,T,3*v,2*v),l.setRenderTarget(t),l.render(u,qh)}};Po=class extends an{constructor(e,t,n,s,r,o,a,l,c,h=_o){if(h!==_o&&h!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_o&&(n=ps),n===void 0&&h===Ao&&(n=To),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},r0=new an,nm=new Po(1,1),o0=new Jl,a0=new Yu,l0=new tc,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r2(t.type)}},Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T2(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);A2(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};E2=37297,R2=0;hm=new je;Ll=new N;O2=/^[ \t]*#include +<([\w\d./]+)>/gm;B2=new Map;k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Z2=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tf(e),t.set(e,n)),n}},tf=class{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}};tM=0;nf=class extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=K1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sf=class extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oM=`uniform sampler2D shadow_pass;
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
}`;lM={[cu]:hu,[uu]:pu,[fu]:mu,[bo]:du,[hu]:cu,[pu]:uu,[mu]:fu,[du]:bo};rf=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}},dM={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Ks{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new of,m=t.getContextAttributes(),p=null,y=null,M=[],v=[],P=new fe,T=null,R=new Wt;R.viewport=new Qe;let C=new Wt;C.viewport=new Qe;let b=[R,C],_=new rf,w=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=M[H];return j===void 0&&(j=new Ca,M[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=M[H];return j===void 0&&(j=new Ca,M[H]=j),j.getGripSpace()},this.getHand=function(H){let j=M[H];return j===void 0&&(j=new Ca,M[H]=j),j.getHandSpace()};function E(H){let j=v.indexOf(H.inputSource);if(j===-1)return;let W=M[j];W!==void 0&&(W.update(H.inputSource,H.frame,c||o),W.dispatchEvent({type:H.type,data:H.inputSource}))}function L(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",z);for(let H=0;H<M.length;H++){let j=v[H];j!==null&&(v[H]=null,M[H].disconnect(j))}w=null,S=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",L),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new dn(d.framebufferWidth,d.framebufferHeight,{format:si,type:ds,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,W=null,D=null;m.depth&&(D=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=m.stencil?Ao:_o,W=m.stencil?To:ps);let V={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(V),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new dn(f.textureWidth,f.textureHeight,{format:si,type:ds,depthTexture:new Po(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(H){for(let j=0;j<H.removed.length;j++){let W=H.removed[j],D=v.indexOf(W);D>=0&&(v[D]=null,M[D].disconnect(W))}for(let j=0;j<H.added.length;j++){let W=H.added[j],D=v.indexOf(W);if(D===-1){for(let X=0;X<M.length;X++)if(X>=v.length){v.push(W),D=X;break}else if(v[X]===null){v[X]=W,D=X;break}if(D===-1)break}let V=M[D];V&&V.connect(W)}}let U=new N,B=new N;function k(H,j,W){U.setFromMatrixPosition(j.matrixWorld),B.setFromMatrixPosition(W.matrixWorld);let D=U.distanceTo(B),V=j.projectionMatrix.elements,X=W.projectionMatrix.elements,q=V[14]/(V[10]-1),Q=V[14]/(V[10]+1),re=(V[9]+1)/V[5],de=(V[9]-1)/V[5],G=(V[8]-1)/V[0],nt=(X[8]+1)/X[0],Ue=q*G,ke=q*nt,we=D/(-G+nt),Oe=we*-G;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Oe),H.translateZ(we),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),V[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Re=q+we,F=Q+we,A=Ue-Oe,ee=ke+(D-Oe),ce=re*Q/F*Re,ue=de*Q/F*Re;H.projectionMatrix.makePerspective(A,ee,ce,ue,Re,F),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function O(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,W=H.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(W=x.depthFar)),_.near=C.near=R.near=j,_.far=C.far=R.far=W,(w!==_.near||S!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,S=_.far),R.layers.mask=H.layers.mask|2,C.layers.mask=H.layers.mask|4,_.layers.mask=R.layers.mask|C.layers.mask;let D=H.parent,V=_.cameras;O(_,D);for(let X=0;X<V.length;X++)O(V[X],D);V.length===2?k(_,R,C):_.projectionMatrix.copy(R.projectionMatrix),te(H,_,D)};function te(H,j,W){W===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(W.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Co*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let se=null;function Y(H,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let W=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let D=!1;W.length!==_.cameras.length&&(_.cameras.length=0,D=!0);for(let X=0;X<W.length;X++){let q=W[X],Q=null;if(d!==null)Q=d.getViewport(q);else{let de=u.getViewSubImage(f,q);Q=de.viewport,X===0&&(e.setRenderTargetTextures(y,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),e.setRenderTarget(y))}let re=b[X];re===void 0&&(re=new Wt,re.layers.enable(X),re.viewport=new Qe,b[X]=re),re.matrix.fromArray(q.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(q.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Q.x,Q.y,Q.width,Q.height),X===0&&(_.matrix.copy(re.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),D===!0&&_.cameras.push(re)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")){let X=u.getDepthInformation(W[0]);X&&X.isValid&&X.texture&&x.init(e,X,s.renderState)}}for(let W=0;W<M.length;W++){let D=v[W],V=M[W];D!==null&&V!==void 0&&V.update(D,j,c||o)}se&&se(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let $=new s0;$.setAnimationLoop(Y),this.setAnimationLoop=function(H){se=H},this.dispose=function(){}}},Ar=new ri,gM=new Fe;ic=class{constructor(e={}){let{canvas:t=bx(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=js,this.toneMappingExposure=1;let v=this,P=!1,T=0,R=0,C=null,b=-1,_=null,w=new Qe,S=new Qe,E=null,L=new ve(0),z=0,U=t.width,B=t.height,k=1,O=null,te=null,se=new Qe(0,0,U,B),Y=new Qe(0,0,U,B),$=!1,H=new ms,j=!1,W=!1,D=new Fe,V=new Fe,X=new N,q=new Qe,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function de(){return C===null?k:1}let G=n;function nt(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let K="webgl2";if(G=nt(K,I),G===null)throw nt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ue,ke,we,Oe,Re,F,A,ee,ce,ue,ae,Le,_e,Te,ct,pe,Ae,ze,Ve,Ee,at,Je,Et,Z;function xe(){Ue=new Uy(G),Ue.init(),Je=new fM(G,Ue),ke=new Ry(G,Ue,e,Je),we=new cM(G,Ue),ke.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Oe=new Oy(G),Re=new K2,F=new uM(G,Ue,we,Re,ke,Je,Oe),A=new Iy(v),ee=new Dy(v),ce=new Wx(G),Et=new Ay(G,ce),ue=new Ny(G,ce,Oe,Et),ae=new zy(G,ue,ce,Oe),Ve=new By(G,ke,F),pe=new Cy(Re),Le=new j2(v,A,ee,Ue,ke,Et,pe),_e=new xM(v,Re),Te=new $2,ct=new sM(Ue),ze=new Ty(v,A,ee,we,ae,d,l),Ae=new aM(v,ae,ke),Z=new vM(G,Oe,ke,we),Ee=new Ey(G,Ue,Oe),at=new Fy(G,Ue,Oe),Oe.programs=Le.programs,v.capabilities=ke,v.extensions=Ue,v.properties=Re,v.renderLists=Te,v.shadowMap=Ae,v.state=we,v.info=Oe}xe();let oe=new af(v,G);this.xr=oe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=Ue.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ue.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(U,B,!1))},this.getSize=function(I){return I.set(U,B)},this.setSize=function(I,K,ne=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,B=K,t.width=Math.floor(I*k),t.height=Math.floor(K*k),ne===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(U*k,B*k).floor()},this.setDrawingBufferSize=function(I,K,ne){U=I,B=K,k=ne,t.width=Math.floor(I*ne),t.height=Math.floor(K*ne),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(se)},this.setViewport=function(I,K,ne,ie){I.isVector4?se.set(I.x,I.y,I.z,I.w):se.set(I,K,ne,ie),we.viewport(w.copy(se).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(Y)},this.setScissor=function(I,K,ne,ie){I.isVector4?Y.set(I.x,I.y,I.z,I.w):Y.set(I,K,ne,ie),we.scissor(S.copy(Y).multiplyScalar(k).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(I){we.setScissorTest($=I)},this.setOpaqueSort=function(I){O=I},this.setTransparentSort=function(I){te=I},this.getClearColor=function(I){return I.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(I=!0,K=!0,ne=!0){let ie=0;if(I){let J=!1;if(C!==null){let me=C.texture.format;J=me===Nf||me===Uf||me===Df}if(J){let me=C.texture.type,Me=me===ds||me===ps||me===Da||me===To||me===If||me===Pf,Ce=ze.getClearColor(),Ie=ze.getClearAlpha(),He=Ce.r,Ze=Ce.g,Pe=Ce.b;Me?(g[0]=He,g[1]=Ze,g[2]=Pe,g[3]=Ie,G.clearBufferuiv(G.COLOR,0,g)):(x[0]=He,x[1]=Ze,x[2]=Pe,x[3]=Ie,G.clearBufferiv(G.COLOR,0,x))}else ie|=G.COLOR_BUFFER_BIT}K&&(ie|=G.DEPTH_BUFFER_BIT),ne&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Te.dispose(),ct.dispose(),Re.dispose(),A.dispose(),ee.dispose(),ae.dispose(),Et.dispose(),Z.dispose(),Le.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",fp),oe.removeEventListener("sessionend",dp),yr.stop()};function he(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let I=Oe.autoReset,K=Ae.enabled,ne=Ae.autoUpdate,ie=Ae.needsUpdate,J=Ae.type;xe(),Oe.autoReset=I,Ae.enabled=K,Ae.autoUpdate=ne,Ae.needsUpdate=ie,Ae.type=J}function ye(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ye(I){let K=I.target;K.removeEventListener("dispose",Ye),Vt(K)}function Vt(I){bn(I),Re.remove(I)}function bn(I){let K=Re.get(I).programs;K!==void 0&&(K.forEach(function(ne){Le.releaseProgram(ne)}),I.isShaderMaterial&&Le.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ne,ie,J,me){K===null&&(K=Q);let Me=J.isMesh&&J.matrixWorld.determinant()<0,Ce=p1(I,K,ne,ie,J);we.setMaterial(ie,Me);let Ie=ne.index,He=1;if(ie.wireframe===!0){if(Ie=ue.getWireframeAttribute(ne),Ie===void 0)return;He=2}let Ze=ne.drawRange,Pe=ne.attributes.position,ut=Ze.start*He,Rt=(Ze.start+Ze.count)*He;me!==null&&(ut=Math.max(ut,me.start*He),Rt=Math.min(Rt,(me.start+me.count)*He)),Ie!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Ie.count)):Pe!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,Pe.count));let Pt=Rt-ut;if(Pt<0||Pt===1/0)return;Et.setup(J,ie,Ce,ne,Ie);let Bn,dt=Ee;if(Ie!==null&&(Bn=ce.get(Ie),dt=at,dt.setIndex(Bn)),J.isMesh)ie.wireframe===!0?(we.setLineWidth(ie.wireframeLinewidth*de()),dt.setMode(G.LINES)):dt.setMode(G.TRIANGLES);else if(J.isLine){let De=ie.linewidth;De===void 0&&(De=1),we.setLineWidth(De*de()),J.isLineSegments?dt.setMode(G.LINES):J.isLineLoop?dt.setMode(G.LINE_LOOP):dt.setMode(G.LINE_STRIP)}else J.isPoints?dt.setMode(G.POINTS):J.isSprite&&dt.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)dt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))dt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let De=J._multiDrawStarts,ns=J._multiDrawCounts,pt=J._multiDrawCount,yi=Ie?ce.get(Ie).bytesPerElement:1,jr=Re.get(ie).currentProgram.getUniforms();for(let Wn=0;Wn<pt;Wn++)jr.setValue(G,"_gl_DrawID",Wn),dt.render(De[Wn]/yi,ns[Wn])}else if(J.isInstancedMesh)dt.renderInstances(ut,Pt,J.count);else if(ne.isInstancedBufferGeometry){let De=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ns=Math.min(ne.instanceCount,De);dt.renderInstances(ut,Pt,ns)}else dt.render(ut,Pt)};function xt(I,K,ne){I.transparent===!0&&I.side===lt&&I.forceSinglePass===!1?(I.side=Tn,I.needsUpdate=!0,fl(I,K,ne),I.side=zi,I.needsUpdate=!0,fl(I,K,ne),I.side=lt):fl(I,K,ne)}this.compile=function(I,K,ne=null){ne===null&&(ne=I),p=ct.get(ne),p.init(K),M.push(p),ne.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),I!==ne&&I.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ie=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let me=J.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let Ce=me[Me];xt(Ce,ne,J),ie.add(Ce)}else xt(me,ne,J),ie.add(me)}),M.pop(),p=null,ie},this.compileAsync=function(I,K,ne=null){let ie=this.compile(I,K,ne);return new Promise(J=>{function me(){if(ie.forEach(function(Me){Re.get(Me).currentProgram.isReady()&&ie.delete(Me)}),ie.size===0){J(I);return}setTimeout(me,10)}Ue.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let _i=null;function ts(I){_i&&_i(I)}function fp(){yr.stop()}function dp(){yr.start()}let yr=new s0;yr.setAnimationLoop(ts),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(I){_i=I,oe.setAnimationLoop(I),I===null?yr.stop():yr.start()},oe.addEventListener("sessionstart",fp),oe.addEventListener("sessionend",dp),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(K),K=oe.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,K,C),p=ct.get(I,M.length),p.init(K),M.push(p),V.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H.setFromProjectionMatrix(V),W=this.localClippingEnabled,j=pe.init(this.clippingPlanes,W),m=Te.get(I,y.length),m.init(),y.push(m),oe.enabled===!0&&oe.isPresenting===!0){let me=v.xr.getDepthSensingMesh();me!==null&&wh(me,K,-1/0,v.sortObjects)}wh(I,K,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(O,te),re=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,re&&ze.addToRenderList(m,I),this.info.render.frame++,j===!0&&pe.beginShadows();let ne=p.state.shadowsArray;Ae.render(ne,I,K),j===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=m.opaque,J=m.transmissive;if(p.setupLights(),K.isArrayCamera){let me=K.cameras;if(J.length>0)for(let Me=0,Ce=me.length;Me<Ce;Me++){let Ie=me[Me];mp(ie,J,I,Ie)}re&&ze.render(I);for(let Me=0,Ce=me.length;Me<Ce;Me++){let Ie=me[Me];pp(m,I,Ie,Ie.viewport)}}else J.length>0&&mp(ie,J,I,K),re&&ze.render(I),pp(m,I,K);C!==null&&(F.updateMultisampleRenderTarget(C),F.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(v,I,K),Et.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],j===!0&&pe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function wh(I,K,ne,ie){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||H.intersectsSprite(I)){ie&&q.setFromMatrixPosition(I.matrixWorld).applyMatrix4(V);let Me=ae.update(I),Ce=I.material;Ce.visible&&m.push(I,Me,Ce,ne,q.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||H.intersectsObject(I))){let Me=ae.update(I),Ce=I.material;if(ie&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),q.copy(I.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),q.copy(Me.boundingSphere.center)),q.applyMatrix4(I.matrixWorld).applyMatrix4(V)),Array.isArray(Ce)){let Ie=Me.groups;for(let He=0,Ze=Ie.length;He<Ze;He++){let Pe=Ie[He],ut=Ce[Pe.materialIndex];ut&&ut.visible&&m.push(I,Me,ut,ne,q.z,Pe)}}else Ce.visible&&m.push(I,Me,Ce,ne,q.z,null)}}let me=I.children;for(let Me=0,Ce=me.length;Me<Ce;Me++)wh(me[Me],K,ne,ie)}function pp(I,K,ne,ie){let J=I.opaque,me=I.transmissive,Me=I.transparent;p.setupLightsView(ne),j===!0&&pe.setGlobalState(v.clippingPlanes,ne),ie&&we.viewport(w.copy(ie)),J.length>0&&ul(J,K,ne),me.length>0&&ul(me,K,ne),Me.length>0&&ul(Me,K,ne),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function mp(I,K,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new dn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?ws:ds,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let me=p.state.transmissionRenderTarget[ie.id],Me=ie.viewport||w;me.setSize(Me.z,Me.w);let Ce=v.getRenderTarget();v.setRenderTarget(me),v.getClearColor(L),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),re&&ze.render(ne);let Ie=v.toneMapping;v.toneMapping=js;let He=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),j===!0&&pe.setGlobalState(v.clippingPlanes,ie),ul(I,ne,ie),F.updateMultisampleRenderTarget(me),F.updateRenderTargetMipmap(me),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Pe=0,ut=K.length;Pe<ut;Pe++){let Rt=K[Pe],Pt=Rt.object,Bn=Rt.geometry,dt=Rt.material,De=Rt.group;if(dt.side===lt&&Pt.layers.test(ie.layers)){let ns=dt.side;dt.side=Tn,dt.needsUpdate=!0,gp(Pt,ne,ie,Bn,dt,De),dt.side=ns,dt.needsUpdate=!0,Ze=!0}}Ze===!0&&(F.updateMultisampleRenderTarget(me),F.updateRenderTargetMipmap(me))}v.setRenderTarget(Ce),v.setClearColor(L,z),He!==void 0&&(ie.viewport=He),v.toneMapping=Ie}function ul(I,K,ne){let ie=K.isScene===!0?K.overrideMaterial:null;for(let J=0,me=I.length;J<me;J++){let Me=I[J],Ce=Me.object,Ie=Me.geometry,He=ie===null?Me.material:ie,Ze=Me.group;Ce.layers.test(ne.layers)&&gp(Ce,K,ne,Ie,He,Ze)}}function gp(I,K,ne,ie,J,me){I.onBeforeRender(v,K,ne,ie,J,me),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(v,K,ne,ie,I,me),J.transparent===!0&&J.side===lt&&J.forceSinglePass===!1?(J.side=Tn,J.needsUpdate=!0,v.renderBufferDirect(ne,K,ie,J,I,me),J.side=zi,J.needsUpdate=!0,v.renderBufferDirect(ne,K,ie,J,I,me),J.side=lt):v.renderBufferDirect(ne,K,ie,J,I,me),I.onAfterRender(v,K,ne,ie,J,me)}function fl(I,K,ne){K.isScene!==!0&&(K=Q);let ie=Re.get(I),J=p.state.lights,me=p.state.shadowsArray,Me=J.state.version,Ce=Le.getParameters(I,J.state,me,K,ne),Ie=Le.getProgramCacheKey(Ce),He=ie.programs;ie.environment=I.isMeshStandardMaterial?K.environment:null,ie.fog=K.fog,ie.envMap=(I.isMeshStandardMaterial?ee:A).get(I.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,He===void 0&&(I.addEventListener("dispose",Ye),He=new Map,ie.programs=He);let Ze=He.get(Ie);if(Ze!==void 0){if(ie.currentProgram===Ze&&ie.lightsStateVersion===Me)return vp(I,Ce),Ze}else Ce.uniforms=Le.getUniforms(I),I.onBeforeCompile(Ce,v),Ze=Le.acquireProgram(Ce,Ie),He.set(Ie,Ze),ie.uniforms=Ce.uniforms;let Pe=ie.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Pe.clippingPlanes=pe.uniform),vp(I,Ce),ie.needsLights=g1(I),ie.lightsStateVersion=Me,ie.needsLights&&(Pe.ambientLightColor.value=J.state.ambient,Pe.lightProbe.value=J.state.probe,Pe.directionalLights.value=J.state.directional,Pe.directionalLightShadows.value=J.state.directionalShadow,Pe.spotLights.value=J.state.spot,Pe.spotLightShadows.value=J.state.spotShadow,Pe.rectAreaLights.value=J.state.rectArea,Pe.ltc_1.value=J.state.rectAreaLTC1,Pe.ltc_2.value=J.state.rectAreaLTC2,Pe.pointLights.value=J.state.point,Pe.pointLightShadows.value=J.state.pointShadow,Pe.hemisphereLights.value=J.state.hemi,Pe.directionalShadowMap.value=J.state.directionalShadowMap,Pe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Pe.spotShadowMap.value=J.state.spotShadowMap,Pe.spotLightMatrix.value=J.state.spotLightMatrix,Pe.spotLightMap.value=J.state.spotLightMap,Pe.pointShadowMap.value=J.state.pointShadowMap,Pe.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=Ze,ie.uniformsList=null,Ze}function xp(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Mo.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function vp(I,K){let ne=Re.get(I);ne.outputColorSpace=K.outputColorSpace,ne.batching=K.batching,ne.batchingColor=K.batchingColor,ne.instancing=K.instancing,ne.instancingColor=K.instancingColor,ne.instancingMorph=K.instancingMorph,ne.skinning=K.skinning,ne.morphTargets=K.morphTargets,ne.morphNormals=K.morphNormals,ne.morphColors=K.morphColors,ne.morphTargetsCount=K.morphTargetsCount,ne.numClippingPlanes=K.numClippingPlanes,ne.numIntersection=K.numClipIntersection,ne.vertexAlphas=K.vertexAlphas,ne.vertexTangents=K.vertexTangents,ne.toneMapping=K.toneMapping}function p1(I,K,ne,ie,J){K.isScene!==!0&&(K=Q),F.resetTextureUnits();let me=K.fog,Me=ie.isMeshStandardMaterial?K.environment:null,Ce=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Rn,Ie=(ie.isMeshStandardMaterial?ee:A).get(ie.envMap||Me),He=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ze=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Pe=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,Rt=!!ne.morphAttributes.color,Pt=js;ie.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pt=v.toneMapping);let Bn=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,dt=Bn!==void 0?Bn.length:0,De=Re.get(ie),ns=p.state.lights;if(j===!0&&(W===!0||I!==_)){let ni=I===_&&ie.id===b;pe.setState(ie,I,ni)}let pt=!1;ie.version===De.__version?(De.needsLights&&De.lightsStateVersion!==ns.state.version||De.outputColorSpace!==Ce||J.isBatchedMesh&&De.batching===!1||!J.isBatchedMesh&&De.batching===!0||J.isBatchedMesh&&De.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&De.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&De.instancing===!1||!J.isInstancedMesh&&De.instancing===!0||J.isSkinnedMesh&&De.skinning===!1||!J.isSkinnedMesh&&De.skinning===!0||J.isInstancedMesh&&De.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&De.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&De.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&De.instancingMorph===!1&&J.morphTexture!==null||De.envMap!==Ie||ie.fog===!0&&De.fog!==me||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==pe.numPlanes||De.numIntersection!==pe.numIntersection)||De.vertexAlphas!==He||De.vertexTangents!==Ze||De.morphTargets!==Pe||De.morphNormals!==ut||De.morphColors!==Rt||De.toneMapping!==Pt||De.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,De.__version=ie.version);let yi=De.currentProgram;pt===!0&&(yi=fl(ie,K,J));let jr=!1,Wn=!1,ua=!1,Lt=yi.getUniforms(),Oi=De.uniforms;if(we.useProgram(yi.program)&&(jr=!0,Wn=!0,ua=!0),ie.id!==b&&(b=ie.id,Wn=!0),jr||_!==I){we.buffers.depth.getReversed()?(D.copy(I.projectionMatrix),wx(D),Tx(D),Lt.setValue(G,"projectionMatrix",D)):Lt.setValue(G,"projectionMatrix",I.projectionMatrix),Lt.setValue(G,"viewMatrix",I.matrixWorldInverse);let Os=Lt.map.cameraPosition;Os!==void 0&&Os.setValue(G,X.setFromMatrixPosition(I.matrixWorld)),ke.logarithmicDepthBuffer&&Lt.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Lt.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Wn=!0,ua=!0)}if(J.isSkinnedMesh){Lt.setOptional(G,J,"bindMatrix"),Lt.setOptional(G,J,"bindMatrixInverse");let ni=J.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),Lt.setValue(G,"boneTexture",ni.boneTexture,F))}J.isBatchedMesh&&(Lt.setOptional(G,J,"batchingTexture"),Lt.setValue(G,"batchingTexture",J._matricesTexture,F),Lt.setOptional(G,J,"batchingIdTexture"),Lt.setValue(G,"batchingIdTexture",J._indirectTexture,F),Lt.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(G,"batchingColorTexture",J._colorsTexture,F));let fa=ne.morphAttributes;if((fa.position!==void 0||fa.normal!==void 0||fa.color!==void 0)&&Ve.update(J,ne,yi),(Wn||De.receiveShadow!==J.receiveShadow)&&(De.receiveShadow=J.receiveShadow,Lt.setValue(G,"receiveShadow",J.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(Oi.envMap.value=Ie,Oi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&K.environment!==null&&(Oi.envMapIntensity.value=K.environmentIntensity),Wn&&(Lt.setValue(G,"toneMappingExposure",v.toneMappingExposure),De.needsLights&&m1(Oi,ua),me&&ie.fog===!0&&_e.refreshFogUniforms(Oi,me),_e.refreshMaterialUniforms(Oi,ie,k,B,p.state.transmissionRenderTarget[I.id]),Mo.upload(G,xp(De),Oi,F)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Mo.upload(G,xp(De),Oi,F),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Lt.setValue(G,"center",J.center),Lt.setValue(G,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(G,"normalMatrix",J.normalMatrix),Lt.setValue(G,"modelMatrix",J.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let ni=ie.uniformsGroups;for(let Os=0,Bs=ni.length;Os<Bs;Os++){let _p=ni[Os];Z.update(_p,yi),Z.bind(_p,yi)}}return yi}function m1(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function g1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,K,ne){Re.get(I.texture).__webglTexture=K,Re.get(I.depthTexture).__webglTexture=ne;let ie=Re.get(I);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=ne===void 0,ie.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,K){let ne=Re.get(I);ne.__webglFramebuffer=K,ne.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ne=0){C=I,T=K,R=ne;let ie=!0,J=null,me=!1,Me=!1;if(I){let Ie=Re.get(I);if(Ie.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(G.FRAMEBUFFER,null),ie=!1;else if(Ie.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(Ie.__hasExternalTextures)F.rebindTextures(I,Re.get(I.texture).__webglTexture,Re.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Pe=I.depthTexture;if(Ie.__boundDepthTexture!==Pe){if(Pe!==null&&Re.has(Pe)&&(I.width!==Pe.image.width||I.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let He=I.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Me=!0);let Ze=Re.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ze[K])?J=Ze[K][ne]:J=Ze[K],me=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?J=Re.get(I).__webglMultisampledFramebuffer:Array.isArray(Ze)?J=Ze[ne]:J=Ze,w.copy(I.viewport),S.copy(I.scissor),E=I.scissorTest}else w.copy(se).multiplyScalar(k).floor(),S.copy(Y).multiplyScalar(k).floor(),E=$;if(we.bindFramebuffer(G.FRAMEBUFFER,J)&&ie&&we.drawBuffers(I,J),we.viewport(w),we.scissor(S),we.setScissorTest(E),me){let Ie=Re.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie.__webglTexture,ne)}else if(Me){let Ie=Re.get(I.texture),He=K||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ie.__webglTexture,ne||0,He)}b=-1},this.readRenderTargetPixels=function(I,K,ne,ie,J,me,Me){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Re.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){we.bindFramebuffer(G.FRAMEBUFFER,Ce);try{let Ie=I.texture,He=Ie.format,Ze=Ie.type;if(!ke.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-ie&&ne>=0&&ne<=I.height-J&&G.readPixels(K,ne,ie,J,Je.convert(He),Je.convert(Ze),me)}finally{let Ie=C!==null?Re.get(C).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(I,K,ne,ie,J,me,Me){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Re.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me]),Ce){let Ie=I.texture,He=Ie.format,Ze=Ie.type;if(!ke.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=I.width-ie&&ne>=0&&ne<=I.height-J){we.bindFramebuffer(G.FRAMEBUFFER,Ce);let Pe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Pe),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(K,ne,ie,J,Je.convert(He),Je.convert(Ze),0);let ut=C!==null?Re.get(C).__webglFramebuffer:null;we.bindFramebuffer(G.FRAMEBUFFER,ut);let Rt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Sx(G,Rt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Pe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.deleteBuffer(Pe),G.deleteSync(Rt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,K=null,ne=0){I.isTexture!==!0&&(wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,I=arguments[1]);let ie=Math.pow(2,-ne),J=Math.floor(I.image.width*ie),me=Math.floor(I.image.height*ie),Me=K!==null?K.x:0,Ce=K!==null?K.y:0;F.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,ne,0,0,Me,Ce,J,me),we.unbindTexture()},this.copyTextureToTexture=function(I,K,ne=null,ie=null,J=0){I.isTexture!==!0&&(wa("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,I=arguments[1],K=arguments[2],J=arguments[3]||0,ne=null);let me,Me,Ce,Ie,He,Ze,Pe,ut,Rt,Pt=I.isCompressedTexture?I.mipmaps[J]:I.image;ne!==null?(me=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Ce=ne.isBox3?ne.max.z-ne.min.z:1,Ie=ne.min.x,He=ne.min.y,Ze=ne.isBox3?ne.min.z:0):(me=Pt.width,Me=Pt.height,Ce=Pt.depth||1,Ie=0,He=0,Ze=0),ie!==null?(Pe=ie.x,ut=ie.y,Rt=ie.z):(Pe=0,ut=0,Rt=0);let Bn=Je.convert(K.format),dt=Je.convert(K.type),De;K.isData3DTexture?(F.setTexture3D(K,0),De=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(F.setTexture2DArray(K,0),De=G.TEXTURE_2D_ARRAY):(F.setTexture2D(K,0),De=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let ns=G.getParameter(G.UNPACK_ROW_LENGTH),pt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),yi=G.getParameter(G.UNPACK_SKIP_PIXELS),jr=G.getParameter(G.UNPACK_SKIP_ROWS),Wn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Pt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ie),G.pixelStorei(G.UNPACK_SKIP_ROWS,He),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ze);let ua=I.isDataArrayTexture||I.isData3DTexture,Lt=K.isDataArrayTexture||K.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Oi=Re.get(I),fa=Re.get(K),ni=Re.get(Oi.__renderTarget),Os=Re.get(fa.__renderTarget);we.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let Bs=0;Bs<Ce;Bs++)ua&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Re.get(I).__webglTexture,J,Ze+Bs),I.isDepthTexture?(Lt&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Re.get(K).__webglTexture,J,Rt+Bs),G.blitFramebuffer(Ie,He,me,Me,Pe,ut,me,Me,G.DEPTH_BUFFER_BIT,G.NEAREST)):Lt?G.copyTexSubImage3D(De,J,Pe,ut,Rt+Bs,Ie,He,me,Me):G.copyTexSubImage2D(De,J,Pe,ut,Rt+Bs,Ie,He,me,Me);we.bindFramebuffer(G.READ_FRAMEBUFFER,null),we.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Lt?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(De,J,Pe,ut,Rt,me,Me,Ce,Bn,dt,Pt.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(De,J,Pe,ut,Rt,me,Me,Ce,Bn,Pt.data):G.texSubImage3D(De,J,Pe,ut,Rt,me,Me,Ce,Bn,dt,Pt):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,J,Pe,ut,me,Me,Bn,dt,Pt.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,J,Pe,ut,Pt.width,Pt.height,Bn,Pt.data):G.texSubImage2D(G.TEXTURE_2D,J,Pe,ut,me,Me,Bn,dt,Pt);G.pixelStorei(G.UNPACK_ROW_LENGTH,ns),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,yi),G.pixelStorei(G.UNPACK_SKIP_ROWS,jr),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Wn),J===0&&K.generateMipmaps&&G.generateMipmap(De),we.unbindTexture()},this.copyTextureToTexture3D=function(I,K,ne=null,ie=null,J=0){return I.isTexture!==!0&&(wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,ie=arguments[1]||null,I=arguments[2],K=arguments[3],J=arguments[4]||0),wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,K,ne,ie,J)},this.initRenderTarget=function(I){Re.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),we.unbindTexture()},this.resetState=function(){T=0,R=0,C=null,we.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}},sc=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Lo=class extends st{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Do=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wu,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new N,Pr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$s=class extends En{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xa=new N,uo=new N,fo=new N,po=new fe,va=new fe,c0=new Fe,Dl=new N,_a=new N,Ul=new N,ym=new fe,$h=new fe,Mm=new fe,gs=class extends st{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Do(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new Pr(n,3,0,!1)),ho.setAttribute("uv",new Pr(n,2,3,!1))}this.geometry=ho,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uo.setFromMatrixScale(this.matrixWorld),c0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uo.multiplyScalar(-fo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Nl(Dl.set(-.5,-.5,0),fo,o,uo,s,r),Nl(_a.set(.5,-.5,0),fo,o,uo,s,r),Nl(Ul.set(.5,.5,0),fo,o,uo,s,r),ym.set(0,0),$h.set(1,0),Mm.set(1,1);let a=e.ray.intersectTriangle(Dl,_a,Ul,!1,xa);if(a===null&&(Nl(_a.set(-.5,.5,0),fo,o,uo,s,r),$h.set(0,1),a=e.ray.intersectTriangle(Dl,Ul,_a,!1,xa),a===null))return;let l=e.ray.origin.distanceTo(xa);l<e.near||l>e.far||t.push({distance:l,point:xa.clone(),uv:qs.getInterpolation(xa,Dl,_a,Ul,ym,$h,Mm,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};bm=new N,Sm=new Qe,wm=new Qe,_M=new N,Tm=new Fe,Fl=new N,Qh=new Un,Am=new Fe,eu=new Ir,rc=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sp,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fl),this.boundingBox.expandByPoint(Fl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fl),this.boundingSphere.expandByPoint(Fl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qh.copy(this.boundingSphere),Qh.applyMatrix4(s),e.ray.intersectsSphere(Qh)!==!1&&(Am.copy(s).invert(),eu.copy(e.ray).applyMatrix4(Am),!(this.boundingBox!==null&&eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Z1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sm.fromBufferAttribute(s.attributes.skinIndex,e),wm.fromBufferAttribute(s.attributes.skinWeight,e),bm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=wm.getComponent(r);if(o!==0){let a=Sm.getComponent(r);Tm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_M.copy(bm).applyMatrix4(Tm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Fa=class extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qs=class extends an{constructor(e=null,t=1,n=1,s,r,o,a,l,c=An,h=An,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Em=new Fe,yM=new Fe,oc=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yM;Em.multiplyMatrices(a,t[r]),Em.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qs(t,e,e,si,Ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fa),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xs=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mo=new Fe,Rm=new Fe,Ol=[],Cm=new mn,MM=new Fe,ya=new Xe,Ma=new Un,gn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,MM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),Cm.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(Cm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),Ma.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),Rm.multiplyMatrices(n,mo),ya.matrixWorld=Rm,ya.raycast(e,Ol);for(let o=0,a=Ol.length;o<a;o++){let l=Ol[o];l.instanceId=r,l.object=this,t.push(l)}Ol.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,Lf,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Oa=class extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new N,lc=new N,Im=new Fe,ba=new Ir,Bl=new Un,tu=new N,Pm=new N,Uo=class extends st{constructor(e=new $e,t=new Oa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ac.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);e.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(s),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;Im.copy(s).invert(),ba.copy(e.ray).applyMatrix4(Im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),M=zl(this,e,ba,l,p,y);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=zl(this,e,ba,l,x,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=zl(this,e,ba,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=zl(this,e,ba,l,g-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Lm=new N,Dm=new N,cc=class extends Uo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lm.fromBufferAttribute(t,s),Dm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lm.distanceTo(Dm);e.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},hc=class extends Uo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vs=class extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Um=new Fe,lf=new Ir,kl=new Un,Vl=new N,ki=class extends st{constructor(e=new $e,t=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;Um.copy(s).invert(),lf.copy(e.ray).applyMatrix4(Um);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Vl.fromBufferAttribute(u,m),Nm(Vl,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Vl.fromBufferAttribute(u,g),Nm(Vl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};uc=class extends an{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,s=[],r=[],o=[],a=new N,l=new Fe;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Jt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fc=class extends Ri{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cf=class extends fc{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Hl=new N,nu=new Bf,iu=new Bf,su=new Bf,kn=class extends Ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hl.subVectors(s[0],s[1]).add(s[0]),c=Hl);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),iu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),su.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),iu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),su.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(nu.calc(l),iu.calc(l),su.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};hf=class extends Ri{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uf=class extends Ri{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y),Pa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ff=class extends Ri{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},df=class extends Ri{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pf=class extends Ri{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends Ri{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y),Ia(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mf=class extends Ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fm(a,l.x,c.x,h.x,u.x),Fm(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},CM=Object.freeze({__proto__:null,ArcCurve:cf,CatmullRomCurve3:kn,CubicBezierCurve:hf,CubicBezierCurve3:uf,EllipseCurve:fc,LineCurve:ff,LineCurve3:df,QuadraticBezierCurve:pf,QuadraticBezierCurve3:dc,SplineCurve:mf}),Vi=class i extends $e{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Jt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new N,f=new fe,d=new N,g=new N,x=new N,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let M=n+y*h*s,v=Math.sin(M),P=Math.cos(M);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*v,u.y=e[T].y,u.z=e[T].x*P,o.push(u.x,u.y,u.z),f.x=y/t,f.y=T/(e.length-1),a.push(f.x,f.y);let R=l[3*T+0]*v,C=l[3*T+1],b=l[3*T+0]*P;c.push(R,C,b)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,P=v,T=v+e.length,R=v+e.length+1,C=v+1;r.push(P,T,C),r.push(R,C,T)}this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},No=class i extends $e{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nn=class i extends $e{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function y(){let v=new N,P=new N,T=0,R=(t-e)/n;for(let C=0;C<=r;C++){let b=[],_=C/r,w=_*(t-e)+e;for(let S=0;S<=s;S++){let E=S/s,L=E*l+a,z=Math.sin(L),U=Math.cos(L);P.x=w*z,P.y=-_*n+m,P.z=w*U,u.push(P.x,P.y,P.z),v.set(z,R,U).normalize(),f.push(v.x,v.y,v.z),d.push(E,1-_),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let _=x[b][C],w=x[b+1][C],S=x[b+1][C+1],E=x[b][C+1];(e>0||b!==0)&&(h.push(_,w,E),T+=3),(t>0||b!==r-1)&&(h.push(w,S,E),T+=3)}c.addGroup(p,T,0),p+=T}function M(v){let P=g,T=new fe,R=new N,C=0,b=v===!0?e:t,_=v===!0?1:-1;for(let S=1;S<=s;S++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let w=g;for(let S=0;S<=s;S++){let L=S/s*l+a,z=Math.cos(L),U=Math.sin(L);R.x=b*U,R.y=m*_,R.z=b*z,u.push(R.x,R.y,R.z),f.push(0,_,0),T.x=z*.5+.5,T.y=U*.5*_+.5,d.push(T.x,T.y),g++}for(let S=0;S<s;S++){let E=P+S,L=w+S;v===!0?h.push(L,L+1,E):h.push(L+1,L,E),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},pc=class i extends $e{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new N,v=new N,P=new N;for(let T=0;T<t.length;T+=3)d(t[T+0],M),d(t[T+1],v),d(t[T+2],P),l(M,v,P,y)}function l(y,M,v,P){let T=P+1,R=[];for(let C=0;C<=T;C++){R[C]=[];let b=y.clone().lerp(v,C/T),_=M.clone().lerp(v,C/T),w=T-C;for(let S=0;S<=w;S++)S===0&&C===T?R[C][S]=b:R[C][S]=b.clone().lerp(_,S/w)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){let _=Math.floor(b/2);b%2===0?(f(R[C][_+1]),f(R[C+1][_]),f(R[C][_])):(f(R[C][_+1]),f(R[C+1][_+1]),f(R[C+1][_]))}}function c(y){let M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let y=new N;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;o.push(v,1-P)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],P=o[y+4],T=Math.max(M,v,P),R=Math.min(M,v,P);T>.9&&R<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){let y=new N,M=new N,v=new N,P=new N,T=new fe,R=new fe,C=new fe;for(let b=0,_=0;b<r.length;b+=9,_+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),C.set(o[_+4],o[_+5]),P.copy(y).add(M).add(v).divideScalar(3);let w=m(P);x(T,_+0,y,w),x(R,_+2,M,w),x(C,_+4,v,w)}}function x(y,M,v,P){P<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},mc=class i extends pc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gc=class i extends pc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xn=class i extends $e{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){let T=P/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(T+v,1-M),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let M=h[p][y+1],v=h[p][y],P=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&d.push(M,v,T),(p!==n-1||l<Math.PI)&&d.push(v,P,T)}this.setIndex(d),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ci=class i extends $e{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},oi=class i extends $e{constructor(e=new dc(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new fe,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),p()}function m(M){h=e.getPointAt(M/t,h);let v=o.normals[M],P=o.binormals[M];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,C=Math.sin(R),b=-Math.cos(R);l.x=b*v.x+C*P.x,l.y=b*v.y+C*P.y,l.z=b*v.z+C*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let P=(s+1)*(M-1)+(v-1),T=(s+1)*M+(v-1),R=(s+1)*M+v,C=(s+1)*(M-1)+v;g.push(P,T,C),g.push(T,R,C)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new CM[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Fo=class extends En{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends Fo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vn=class extends En{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ve(16777215),this.specular=new ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_t=class extends En{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};er=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gf=class extends er{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wp,endingEnd:wp}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tp:r=e,a=2*t-n;break;case Ap:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tp:o=e,l=2*n-t;break;case Ap:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+y*o[c+P]+M*o[l+P]+v*o[u+P];return r}},xf=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},vf=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gl(t,this.TimeBufferType),this.values=Gl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gl(e.times,Array),values:Gl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case Th:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&IM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Th,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ro;tr=class extends ai{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Eo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends ai{};xc.prototype.ValueTypeName="color";_s=class extends ai{};_s.prototype.ValueTypeName="number";_f=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ys=class extends ai{InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;nr=class extends ai{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Eo;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;Ms=class extends ai{};Ms.prototype.ValueTypeName="vector";vc=class{constructor(e="",t=-1,n=[],s=j1){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(DM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=PM(l);l=Om(l,1,h),c=Om(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new _s(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];h0(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let M=f[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new _s(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Ms,d+".position",f,"pos",s),n(ys,d+".quaternion",f,"rot",s),n(Ms,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Ys={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yf=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},UM=new yf,bs=class{constructor(e){this.manager=e!==void 0?e:UM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bs.DEFAULT_MATERIAL_NAME="__DEFAULT";ls={},Mf=class extends Error{constructor(e,t){super(e),this.response=t}},Ba=class extends bs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ys.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ls[e]!==void 0){ls[e].push({onLoad:t,onProgress:n,onError:s});return}ls[e]=[],ls[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ls[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let T=0,R=h.length;T<R;T++){let C=h[T];C.onProgress&&C.onProgress(P)}p.enqueue(v),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Mf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Ys.add(e,c);let h=ls[e];delete ls[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ls[e];if(h===void 0)throw this.manager.itemError(e),c;delete ls[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},bf=class extends bs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ys.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Ua("img");function l(){h(),Ys.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},_c=class extends bs{constructor(e){super(e)}load(e,t,n,s){let r=new an,o=new bf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Oo=class extends st{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yc=class extends Oo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ru=new Fe,Bm=new N,zm=new N,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zm),t.updateMatrixWorld(),ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ru),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sf=class extends za{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Co*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Mc=class extends Oo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},km=new Fe,Sa=new N,ou=new N,wf=class extends za{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sa),ou.copy(n.position),ou.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ou),n.updateMatrixWorld(),s.makeTranslation(-Sa.x,-Sa.y,-Sa.z),km.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(km)}},Ss=class extends Oo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tf=class extends za{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bo=class extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new Tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ir=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bc=class extends bs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ys.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ys.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ys.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ys.add(e,l),r.manager.itemStart(e)}},zf="\\[\\]\\.:\\/",NM=new RegExp("["+zf+"]","g"),kf="[^"+zf+"]",FM="[^"+zf.replace("\\.","")+"]",OM=/((?:WC+[\/:])*)/.source.replace("WC",kf),BM=/(WCOD+)?/.source.replace("WCOD",FM),zM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),kM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),VM=new RegExp("^"+OM+BM+zM+kM+"$"),HM=["material","materials","bones","map"],Af=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(NM,"")}static parseTrackName(e){let t=VM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);HM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Af;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lS=new Float32Array(1),Vm=new Fe,Sc=class{constructor(e,t,n=0,s=1/0){this.ray=new Ir(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vm),this}intersectObject(e,t=!0,n=[]){return Ef(e,this,n,t),n.sort(Hm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ef(e[s],this,n,t);return n.sort(Hm),n}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function Lc(i,e,t){let n=[],s=[],r=[];for(let a=0;a<=i;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/i,u=n.length/3;n.push(...t((c-.5)*zt*2,h)),s.push(c,h),l*a&&r.push(u-e-2,u-e-1,u,u-e-2,u,u-1)}let o=new $e;return o.setAttribute("position",new Se(n,3)),o.setAttribute("uv",new Se(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Va(i,e){let t=Math.sqrt(Math.max(0,1-((e-.009)/.155)**2)),n=Be.smoothstep(-e,.018,.142);return[.114*t*(1-.207*n)*et(i),e,.129*t*li(i)+.047*n+.02*n**9]}function WM(){let i=[],e=Lc(18,36,(t,n)=>{let s=1.345+.167*n,r=1-Be.smoothstep(n,.05,.52),o=.041+.042*r+.009*n*n,a=1-.42*Be.smoothstep(n,.48,.94)-.17*r;i.push(a,a*.955,a*.933);let l=.0021*_n(Dr(t)-.71-.48*n,0,.18,1);return[(o+l)*et(t),s,(o*.957+l)*li(t)-.009+.011*n]});return e.setAttribute("color",new Se(i,3)),e}function XM(i){let e=Lr.findIndex(u=>i<=u[0]);if(e<=0)return Lr[0][1];let[t,n]=Lr[e-1],[s,r]=Lr[e],o=(i-t)/(s-t),a=Lr[Math.max(e-2,0)],l=Lr[Math.min(e+1,Lr.length-1)],c=(r-a[1])/(s-a[0]),h=(l[1]-n)/(l[0]-t);return n+(r-n)*o*o*(3-2*o)+(s-t)*o*(1-o)*(c*(1-o)-h*o)}function qM(){let i=p0.clone(),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=Dr(n),a=Be.smoothstep(-s,.026,.125),l=Be.smoothstep(r,.016,.094),c=_n(o-.052,s+.029,.035,.026),h=_n(n,s+.034,.017,.013),u=_n(n,s+.115,.055,.027),f=_n(o-.029,s+.067,.014,.012),d=.066*_n(0,s+.078,1,.044)*Be.smoothstep(o,.034,.082)*Be.smoothstep(-s,.019,.055)*Be.smoothstep(r,-.051,.009);e.setXYZ(t,n*(1-.078*a*l-d),s+.006*a*a+.003*f*l,r+l*(.0015*c-.005*h-.005*u+.002*f))}return i.computeVertexNormals(),i}function u0(i,e,t,n,s=!1){i.fillStyle="#fff3ea",i.fillRect(0,0,e,t),i.translate(e*.5,t*.164/.31),i.scale(e/(2*zt),t/.31/1e3);function r(a,l,c,h,u){i.save(),i.translate(a,l),i.scale(c,h);let f=i.createRadialGradient(0,0,0,0,0,1);f.addColorStop(0,u),f.addColorStop(1,u.slice(0,7)+"00"),i.fillStyle=f,i.fillRect(-1,-1,2,2),i.restore()}let o=(a,l,c,h,u)=>{i.fillStyle=u,i.beginPath(),i.ellipse(a,l,c,h,0,0,zt*2),i.fill()};r(0,-81,1.74,59,"#59312a81"),r(0,133,1.48,31,"#6b322862");for(let a=0;a<950;a++){let l=1.15*et(a*73.13),c=27+62*et(a*3.781);o(l,c,.002+a%4*.001,.49,a%2?"#a1473215":"#ffe8c52a")}r(0,34,.164,16,"#e5746866"),r(0,87,.28,12,"#a85b463b");for(let a of[-1,1]){i.save(),i.scale(a,1),r(.57,26,.35,22,n?"#ef907b4d":"#f0787967"),r(.4,-8,.31,15,"#aa665055"),r(.124,40,.074,7,"#c46d5459"),o(.092,44,.032,1.6,"#985443"),s&&(r(.43,-6,.36,17,"#9d505568"),r(.49,13,.28,6,"#ffede08a"),i.translate(.393,-1),i.scale(1.12,1.09),i.translate(-.378,0));let l=n?15:17;if(i.beginPath(),i.moveTo(.158,2),i.bezierCurveTo(.275,-l*.81,.51,-l*.72,.612,0),i.bezierCurveTo(.502,12,.295,12,.158,2),i.fillStyle="#fffaf1",i.fill(),i.save(),i.clip(),o(.378,0,.115,12,"#271724"),o(.378,1,.092,10,"#774335"),o(.378,3,.079,8,"#a06942"),o(.378,-1,.059,7,"#211421"),o(.378-a*.04,-3,.031,3.1,"#ffffff"),o(.378+a*.055,4,.012,1.1,"#ffe7c6"),s&&(o(.378,-1,.077,8,"#251424"),o(.378-a*.044,-3,.034,3.25,"#ffffff"),o(.378+a*.047,4,.018,1.4,"#ffeac4")),i.restore(),i.beginPath(),i.moveTo(.158,2),i.bezierCurveTo(.26,-l,.54,-l*.94,.649,-3),i.lineTo(.602,-.4),i.bezierCurveTo(.5,-l*.7,.282,-l*.66,.158,2),i.fillStyle="#362026",i.fill(),i.beginPath(),i.moveTo(.202,-7),i.quadraticCurveTo(.387,-25,.608,-8),i.quadraticCurveTo(.375,-22,.202,-7),i.fillStyle="#97594e87",i.fill(),s){i.beginPath(),i.moveTo(.35,-11),i.quadraticCurveTo(.52,-11,.68,-6),i.quadraticCurveTo(.62,0,.58,0),i.quadraticCurveTo(.51,-8,.35,-11),i.fillStyle="#291623",i.fill();for(let h=0;h<6;h++){let u=.47+.024*h,f=-9+h*1.5;i.beginPath(),i.moveTo(u,f),i.quadraticCurveTo(u+.05,f-1,u+.069,f-5),i.quadraticCurveTo(u+.045,f,u,f+2),i.fill()}}let c=s?-27:n?-30:-32;i.beginPath(),i.moveTo(.165,c-1),i.bezierCurveTo(.31,c-4,.54,c-6,.706,c+10),i.bezierCurveTo(.52,c-1,.38,c+1,.18,c+(n?6:4)),i.fillStyle=s?"#48242ae0":n?"#523130ce":"#653c37c0",i.fill(),i.restore()}if(s){r(0,68,.37,16,"#e9566866"),i.beginPath(),i.moveTo(-.318,63),i.bezierCurveTo(-.13,68,-.11,58,0,63),i.bezierCurveTo(.11,58,.13,68,.318,63),i.bezierCurveTo(.11,81,-.11,81,-.318,63),i.fillStyle="#cd5361",i.fill(),i.beginPath(),i.moveTo(-.318,63),i.quadraticCurveTo(0,71,.318,63),i.quadraticCurveTo(0,76,-.318,63),i.fillStyle="#79273e",i.fill(),r(-.036,72,.136,2.4,"#ffdfcece");return}r(0,69,.31,13,"#db6f6c65"),i.beginPath(),i.moveTo(-.268,66),i.bezierCurveTo(-.14,67,-.09,61,0,64),i.bezierCurveTo(.09,61,.14,67,.268,66),i.quadraticCurveTo(0,85,-.268,66),i.fillStyle=n?"#ca8170":"#db726f",i.fill(),i.beginPath(),i.moveTo(-.268,66),i.quadraticCurveTo(0,70,.268,66),i.quadraticCurveTo(0,74,-.268,66),i.fillStyle="#883e40",i.fill(),o(0,72,.064,.87,"#ffbb9f")}function YM(i){let e=i===2,t=i===1;function n(f){let d=Dr(f),g=Be.smoothstep(d,.54,1.42),x=Be.smoothstep(d,1.65,2.56);return .077-.06*g-.024*_n(d-.79,0,.38,1)-.119*x-.034*_n(d-1.22,0,.111,1)+.002*et(7*f)+.001*et(23*f)}function s(f,d){let g=n(f),x=Math.asin((g-.009)/.155),m=.009+.155*et(x+(zt/2-x)*d),[p,,y]=Va(f,m),M=Be.smoothstep(d,0,.18),v=(t?.095:.123)*M+.009*et(17*f+2*d)*M;return[p*(.996+v),m+.017*d,y*(.996+v)-.012*M*(1-li(f))]}let r=Lc(22,88,s),o=Array.from(r.attributes.position.array),a=Array.from(r.attributes.uv.array),l=Array.from(r.index.array);function c(f,d,g){for(let m=0;m<=14;m++){let p=m/14,[y,M,v]=f(p),P=d*(.026+.974*Math.pow(et(zt*p),.61));for(let T=-2;T<=2;T++){let R=T*.5,C=y+R*P,[b,,_]=Va(C,Math.max(M,e?-.026:-.112)),w=v+(.006*(1-R*R)+.001*et(12*p+g))*et(zt*p),S=t?w*(1-.72*_n(M-.069,0,.038,1)):w,E=o.length/3;o.push(b+et(C)*S,M,_+li(C)*S),a.push(.5+.32*et(g*81)+R*d*.19,1-p),m&&T>-2&&l.push(E-6,E,E-5,E-6,E-1,E)}}}let h=t?-.24:e?-.13:.34;for(let f of[-1,1]){for(let d=0;d<13;d++){let g=d/12,x=f*((e?.055:.49)+(e?1.3:.88)*g+.043*et(d*7)),m=e?.035+.006*et(21*g+f)-.06*g**5:(t?.023:.032)+.023*et(g*zt)-.048*g*g+.009*et(d*13+f);c(p=>{let y=h+(x-h)*p**1.05+f*.042*et(zt*p),M=.146+.005*g-(.146+.005*g-m)*p+.008*et(zt*p);return[y,M,.004+.013*et(zt*p)+.002*li(d*3)+.002*p]},d%4?.139:.024,f*d)}for(let d=0;d<9;d++){let g=1.06+.021*d;c(x=>[f*(g+.11*et(zt*x)+.029*et(7*x+d)),.085-((t?.088:.126)+.024*li(d*8))*x,.009+.008*et(zt*x)+.004*x],d<3?.046:.009,f*d)}if(!e)for(let d=0;d<25;d++){let g=f*(1.85+d*.052);c(x=>[g+f*.094*et(zt*x),.034+(n(g)-.046-.009*et(d*43))*x,.008+.006*et(zt*x)],d%3?.015:.047,d)}if(e)for(let d=0;d<23;d++){let g=1.27+d*.084;c(x=>[f*(g+.07*et(x*5+d)),.118-(.315+.012*et(d*5))*x,.014+.016*et(zt*x)-.013*x**7],.136,d)}}let u=new $e;return u.setAttribute("position",new Se(o,3)),u.setAttribute("uv",new Se(a,2)),u.setIndex(l),u.computeVertexNormals(),u}function ZM(){let i=[];for(let s=0;s<=130;s++){let r=s/130,o=r*zt*5.6,a=.063-.046*r;i.push(new N(a*li(o),.82*a*et(o),-.051*r+.007*et(3*o)))}let e=new oi(new kn(i),128,.031,16),t=e.attributes.position,n=e.attributes.uv;for(let s=0;s<t.count;s++){let r=n.getX(s),o=n.getY(s),a=i[Math.round(r*130)],l=.035*et(zt*(12*o+6*r))-.77*Math.pow(Dr(r*2-1),16),c=new N().fromBufferAttribute(t,s);c.addScaledVector(c.clone().sub(a),l),t.setXYZ(s,c.x,c.y,c.z),n.setXY(s,o,r)}return e.computeVertexNormals(),e}function jM(){return Lc(6,80,(i,e)=>{let t=.044+.035*e+.004*li(i)+.003*et(i),[n,,s]=Va(i,t),r=.002*et(zt*e)+9e-4*li(3*zt*e);return[n*1.15+r*et(i),t,s*1.144+r*li(i)-.012*(1-li(i))+.005*_n(i,0,.88,1)]})}function m0(i){let e=[0,1,2].map(YM),t=i(512,256,l=>{l.fillStyle="#b6a2a2",l.fillRect(0,0,512,256);for(let c=-20;c<540;c++)l.strokeStyle=c%3?"#180b1c68":"#ffe5c455",l.lineWidth=.45+et(c*43)*.25,l.beginPath(),l.moveTo(c,0),l.bezierCurveTo(c+12,100,c-12,170,c+17,256),l.stroke()}),n=new vn({map:t,side:lt,specular:2168603,shininess:27}),s=We.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
    float mu=dot( geometryNormal, directLight.direction );
    vec3 wrap=vec3(.44,.21,.13);
    vec3 irradiance=mix(vec3(dotNL),max(vec3(0.),(mu+wrap)/(1.+wrap)),.58)*directLight.color;
    float h=saturate(dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
    float wet=(1.-smoothstep(.012,.03,abs(vMapUv.y-.471)))*
        (1.-smoothstep(.016,.044,abs(abs(vMapUv.x-.5)-.066)));
    reflectedLight.directDiffuse+=directLight.color*dotNL*(.012*pow(h,22.)+.115*wet*pow(h,92.));
  `),r=[0,1].map(l=>{let c=new _t({map:i(1024,512,(h,u,f)=>u0(h,u,f,l)),emissive:1772554});return c.onBeforeCompile=h=>{h.vertexShader=`attribute vec4 expression; varying vec4 mood;
`+h.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    mood=expression;
    float cheek=exp(-dot((position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026),
                         (position.xy-vec2(sign(position.x)*.052,-.042))/vec2(.036,.026)));
    float lip=exp(-pow(abs(position.y+.069)/.018,2.)-pow(abs(position.x)/.037,2.));
    float front=smoothstep(.04,.088,position.z);
    transformed.y+=front*(mood.y*(.004*cheek+.002*lip*abs(position.x)/.030)-.002*lip*mood.w);
    transformed.z+=.004*front*cheek*mood.y;
   `),h.fragmentShader=`varying vec4 mood;
`+h.fragmentShader.replace("#include <lights_lambert_pars_fragment>",s).replace("#include <map_fragment>",`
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
   `)},c}),o=r[0].clone();o.map=i(2048,1024,(l,c,h)=>u0(l,c,h,0,!0));let a={value:0};return o.onBeforeCompile=l=>{l.uniforms.blink=a,l.fragmentShader=`uniform float blink;
`+l.fragmentShader.replace("#include <lights_lambert_pars_fragment>",s).replace("#include <map_fragment>",`
   vec2 uvFace=vMapUv;
   float dx=abs(uvFace.x-.5),dy=uvFace.y-.474;
   float eye=smoothstep(.018,.034,dx)*(1.-smoothstep(.096,.118,dx));
   float region=eye*(1.-smoothstep(.035,.075,abs(dy)));
   uvFace.y+=blink*region*clamp(dy*5.,-.049,.049);
   vec3 pigment=texture2D(map,uvFace).rgb;
   float sclera=region*(1.-smoothstep(.016,.03,abs(dy)))*smoothstep(.52,.88,pigment.g);
   pigment=mix(pigment,vec3(.049,.012,.015),blink*eye*(1.-smoothstep(.002,.009,abs(dy))));
   diffuseColor.rgb*=pigment*mix(vec3(1.,1.09,1.22),vec3(1.,1.9,2.55),sclera);
  `)},{neck:WM(),face:p0,portrait:qM(),blink:a,faces:r,hairGeo:e,hairMat:n,solo:o,bun:ZM(),band:jM()}}function g0(i){return[0,1,2,3,4].map(e=>{let t=i(512,512,n=>{if(n.fillStyle="#f4eae3",n.fillRect(0,0,512,512),e===4){n.fillStyle="#716777";for(let s=0;s<512;s+=16)n.fillRect(s,0,3,512),n.fillRect(s+6,0,1,512);return}n.strokeStyle=e===2?"#754120":"#483f64aa",n.lineWidth=1.6;for(let s=-1;s<14;s++)for(let r=-1;r<10;r++){if(n.save(),n.translate(r*64+s%2*32,42.667*s),e===0||e===2)for(let o=6;o<=31;o+=6)n.beginPath(),n.arc(0,0,o,zt,zt*2),n.stroke();else if(e===1){n.rotate(r+s);for(let o=0;o<5;o++)n.rotate(zt*.4),n.beginPath(),n.ellipse(0,9,5,9,0,0,7),n.fillStyle=(r+s)%2?"#755274":"#ffbf89",n.fill(),n.stroke()}else for(let o=0;o<6;o++)n.rotate(zt/3),n.beginPath(),n.moveTo(0,0),n.lineTo(9,13),n.lineTo(0,28),n.lineTo(0,0),n.stroke();n.restore()}n.fillStyle="#522c3b25";for(let s=0;s<512;s+=3)n.fillRect(s,0,1,512),n.fillRect(0,s,512,1)});return t.wrapS=t.wrapT=on,t.repeat.set(1,e===2?.44:1),new vn({map:t,specular:e===2?6306325:1380371,shininess:14})})}function x0(){let i=new Bt(1,1,4,20),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=.5-e.getY(t),r=.073-.207*s+.048*n,o=1.39-.302*s-.023*n,a=.075+.079*et(Math.min(1,s*3)*zt*.5)-.068*s*s+.004*li(n*6);e.setXYZ(t,r,o,a)}return i.computeVertexNormals(),i}var zt,li,et,GM,Dr,_n,ko,f0,d0,Lr,p0,Dc=Mt(()=>{Ht();({PI:zt,cos:li,sin:et,exp:GM,abs:Dr}=Math),_n=(i,e,t,n)=>GM(-(i*i/(t*t)+e*e/(n*n)));ko=1.558,f0=.735,d0=.94;Lr=[[-.146,.067],[-.136,.095],[-.12,.11],[-.108,.113],[-.091,.111],[-.077,.121],[-.069,.12],[-.063,.124],[-.052,.12],[-.046,.126],[-.039,.141],[-.034,.148],[-.028,.147],[-.009,.132],[.006,.125],[.024,.132],[.051,.125],[.077,.116]];p0=Lc(96,88,(i,e)=>{let t=.31*e-.146,[n,,s]=Va(i,t);if(Dr(i)<1.55&&t<.077){let r=Dr(n),a=.048-.032*_n(0,t+.023,1,.035),l=1-Be.smoothstep(t,.048,.077),c=XM(t)-Va(0,t)[2];s+=l*c*_n(n,0,a,1)*(1-Be.smoothstep(Dr(i),.89,1.55)),s+=.005*_n(r-.063,t+.029,.028,.031),s-=.009*_n(r-.046,t-.003,.029,.018),s+=.007*_n(r-.043,t+.002,.021,.01)+.004*_n(r-.044,t-.023,.038,.014),s+=.007*_n(r-.015,t+.041,.008,.006)}return[n,t,s]})});function v0(i,e){let t=(i%(2*Vo)+2*Vo)%(2*Vo),n=t%Vo,s=t<Vo?1:-1,r=e?.66:1.34;if(n<Ga)return{x:s*r,z:-1.5+s*(n-Ga/2),angle:s>0?0:Hf};let o=(n-Ga)/1.03;return{x:s*r*KM(o),z:-1.5+s*(Ga/2+r*Gf(o)),angle:(s>0?0:Hf)-o}}function $M(i,e){if(i.stop=Math.max(0,i.stop-e),i.stop>0)return;let t=v0(i.distance,!1);if(Math.abs(t.z-i.next)<.125){i.stop=2.6+i.id%3*.65,i.next=i.next===12?-12:i.next+6;return}i.distance+=e*i.speed}function _0(i,e){let t=2*Vo;for(let n=0;n<i.length;n++){let s=i[n],r=i[(n+1)%i.length];s.gap=((r.distance-s.distance)%t+t)%t}for(let n of i)n.gap>2.45&&n.greeting<=0&&$M(n,e)}function Xf(i,e){let t=e?.36*Gf(i.id*2.1)+.23*Gf(.66*i.distance+i.id):0;return v0(i.distance+t,e)}function y0(i){return{id:i,greeting:0,distance:2.2+i*11.49,speed:.72+.056*(i%4),next:[-12,0,12,6,0,-6,-12][i],stop:0}}var Hf,KM,Gf,Cn,Ha,Vf,Wf,Ga,JM,Vo,M0=Mt(()=>{({PI:Hf,cos:KM,sin:Gf}=Math),Cn=(i,e,t,n,s,r=1)=>({name:i,coat:e,color:t,prop:n,line:s,scale:r}),Ha=(i,e,t,n,s,r=!1)=>({...Cn(i,"jinbei",e,t,n,s),child:!0,ties:r}),Vf=(i,e,t,n,s,r)=>({...Cn(i,e,t,n,s,r),elder:!0}),Wf=[[Cn("\u304A\u7236\u3055\u3093","jinbei",2639463,"fan","\u3042\u306E\u30E8\u30FC\u30E8\u30FC\u3001\u3072\u3068\u308A\u3067\u91E3\u3063\u305F\u3093\u3060\u3088\u3002",1.05),Ha("\u305D\u3046\u305F",6666173,"yo","\u898B\u3066\uFF01 \u6C34\u3075\u3046\u305B\u3093\u3001\u9752\u3044\u306E\u53D6\u308C\u305F\uFF01",.65)],[Cn("\u3042\u304B\u308A","flowers",12337729,"apple","\u308A\u3093\u3054\u98F4\u3001\u3072\u3068\u53E3\u76EE\u304C\u3044\u3061\u3070\u3093\u96E3\u3057\u3044\u3002",.94),Cn("\u308C\u3093","plain",4542802,"","\u3053\u306E\u5148\u306E\u6A4B\u304B\u3089\u3082\u82B1\u706B\u304C\u898B\u3048\u308B\u3088\u3002",1.04)],[Vf("\u6E90\u3055\u3093","plain",6906968,"fan","\u6614\u306F\u3042\u306E\u795E\u8F3F\u3001\u308F\u3057\u3082\u62C5\u3044\u3067\u305F\u3093\u3060\u3002",.97),Vf("\u5343\u4EE3\u3055\u3093","bob",6771849,"","\u3042\u306E\u5B50\u3063\u305F\u3089\u3001\u4ECA\u3082\u592A\u9F13\u3092\u805E\u304F\u3068\u305D\u308F\u305D\u308F\u3059\u308B\u306E\u3002",.87)],[Cn("\u753A\u5185\u4F1A\u306E\u592A\u9F13\u4FC2","happi",1654392,"","\u592A\u9F13\u306E\u97F3\u3001\u6A4B\u306E\u5411\u3053\u3046\u307E\u3067\u5C4A\u3044\u3066\u308B\u304B\u306A\uFF1F",1.07),Cn("\u753A\u5185\u4F1A\u306E\u82E5\u8846","happi",12203819,"fan","\u3088\u3063\uFF01 \u795E\u8F3F\u3092\u898B\u306B\u884C\u304F\u306A\u3089\u6731\u306E\u6A4B\u3060\u3088\u3002",1.01)],[Cn("\u304A\u6BCD\u3055\u3093","bob",3570546,"","\u3053\u306E\u5B50\u3001\u3055\u3063\u304D\u304B\u3089\u96F2\u3068\u7DBF\u3042\u3081\u3092\u898B\u6BD4\u3079\u3066\u308B\u306E\u3002",.96),Ha("\u3072\u306A",15100275,"floss","\u304A\u6708\u3055\u307E\u3082\u7DBF\u3042\u3081\u306B\u304F\u3063\u3064\u304D\u305D\u3046\uFF01",.61,!0)],[Cn("\u60A0\u6597","plain",3358813,"apple","\u53CB\u3060\u3061\u3068\u5C04\u7684\u3067\u52DD\u8CA0\u3059\u308B\u3093\u3060\u3002",1.08),Cn("\u9678","jinbei",9739424,"","\u3055\u3063\u304D\u306E\u52DD\u8CA0\uFF1F \u3042\u308C\u306F\u7DF4\u7FD2\u3060\u3063\u3066\uFF01",.99)],[Cn("\u3059\u305A","flowers",4806043,"fan","\u591C\u306B\u306A\u308B\u3068\u7AF9\u6797\u306B\u86CD\u304C\u96C6\u307E\u308B\u3093\u3060\u3088\u3002",.98),Cn("\u306A\u3064","bob",15119494,"floss","\u6D74\u8863\u306B\u7DBF\u3042\u3081\u3001\u3064\u3044\u3066\u306A\u3044\u3088\u306D\uFF1F",.91)],[Cn("\u304A\u7236\u3055\u3093","plain",5399155,"","\u3082\u3046\u4E00\u56DE\u3060\u3051\u3001\u3063\u3066\u3053\u308C\u3067\u4E09\u56DE\u76EE\u3002",1.03),Ha("\u3051\u3044",15706691,"apple","\u6B21\u306F\u7D76\u5BFE\u3001\u91D1\u9B5A\u3059\u304F\u3048\u308B\u3082\u3093\uFF01",.7)],[Vf("\u304A\u3058\u3044\u3061\u3083\u3093","jinbei",5790043,"fan","\u5B6B\u306E\u5206\u3082\u3001\u3072\u3068\u3064\u4F59\u8A08\u306B\u8CB7\u3063\u3061\u3083\u3063\u305F\u3088\u3002",.95),Ha("\u3086\u3044",11237058,"yo","\u307D\u3093\u3001\u307D\u3093\u3001\u307D\u3093\uFF01 \u4F55\u56DE\u3067\u304D\u308B\u304B\u306A\uFF1F",.63,!0)],[Cn("\u7F8E\u7DD2","flowers",10371430,"","\u306D\u3048\u3001\u3069\u306E\u8272\u306B\u3057\u3088\u3046\uFF1F",.92),Cn("\u7FD4","jinbei",2504280,"fan","\u3069\u308C\u3082\u4F3C\u5408\u3046\u304B\u3089\u3001\u6C7A\u3081\u3089\u308C\u306A\u3044\u306A\u3042\u3002",1.06)],[Cn("\u5144\u3061\u3083\u3093","happi",2315127,"","\u8FF7\u5B50\u306B\u306A\u3089\u306A\u3044\u3088\u3046\u306B\u3001\u3053\u3053\u3067\u3072\u3068\u4F11\u307F\u3002",1),Ha("\u308A\u304F",3904175,"floss","\u3042\u3063\u3001\u307E\u305F\u82B1\u706B\u306E\u97F3\u304C\u3057\u305F\uFF01",.73)]],Ga=37,JM=Hf*1.03,Vo=Ga+JM});function b0(){let i=1,e=1,t=0,n=0,s=0;return{reset(r,o,a){return i=Math.min(a,2.25,Math.sqrt(2073600/(r*o))),e=i,t=n=s=0,e},tick(r){if(r<=0||r>.24)return;if(s>0){s-=r;return}t=Math.max(0,t+(r>.044?r:-2*r)),n=Math.max(0,n+(r<.026?r:-4*r));let o=t>1.25?Math.max(Math.min(.88,i),e*.84):n>3?Math.min(i,e*1.12):e;if(o!==e)return t=n=0,s=1.5,e=o}}}function S0(i){let e=()=>new dn(1,1,{type:ws,depthBuffer:!1}),t=i?e():null,n=i?e():null,s=new Fe,r=new N,o=new pn,a=[[.125,-.375],[-.125,.375],[.375,.125],[-.375,-.125]],l=!1,c=0;return{begin(h,u,f,d){let g=i&&d>0&&d<.055&&l&&u===t.width&&f===t.height&&r.distanceToSquared(h.position)<.64&&o.angleTo(h.quaternion)<.19,[x,m]=g?a[c++%4]:[0,0];return{steady:g,x:x*2/u,y:m*2/f,previous:s,read:t,write:n}},commit(h){if(s.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),r.copy(h.position),o.copy(h.quaternion),i){let u=t;t=n,n=u}l=!0}}}var w0,qf=Mt(()=>{Ht();w0=`
 uniform vec2 offset;
 uniform mat4 inv,previous;
 uniform sampler2D depthMap,history;
 uniform bool steady;
 uniform float shutter;
 float sensorLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 void main(){
  vec2 uv=v-offset;
  vec2 dx=vec2(stepSize.x,0.),dy=vec2(0.,stepSize.y);
  vec3 c=texture2D(frame,uv).rgb;
  vec3 l=texture2D(frame,uv-dx).rgb,r=texture2D(frame,uv+dx).rgb;
  vec3 t=texture2D(frame,uv+dy).rgb,b=texture2D(frame,uv-dy).rgb;
  vec3 lo=min(c,min(min(l,r),min(t,b))),hi=max(c,max(max(l,r),max(t,b)));
  float span=sensorLuma(hi-lo);
  // Filter along the edge tangent rather than softening the entire frame.
  vec2 tangent=vec2(sensorLuma(t-b),sensorLuma(l-r));
  tangent/=max(max(abs(tangent.x),abs(tangent.y)),.001);
  float edge=smoothstep(.025,.16,span/(.35+sensorLuma(hi)));
  vec2 off=tangent*.68*stepSize;
  vec3 soft=.5*(texture2D(frame,uv-off).rgb+texture2D(frame,uv+off).rgb);
  c=mix(c,soft,.42*edge);
  float z=texture2D(depthMap,uv).x;
  vec4 w=inv*vec4(v*2.-1.,z*2.-1.,1.);
  float depth=1./w.w;
  if(steady){
   vec4 old=previous*w;
   vec2 q=old.xy/old.w*.5+.5;
   vec2 velocity=q-v;
   float speed=length(velocity/stepSize);
   if(old.w>0.&&all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){
    vec4 h=texture2D(history,q);
    float error=abs(h.a-old.w*depth)/max(depth,.3);
    float trust=(1.-smoothstep(.013,.052,error))*(.72-.42*smoothstep(.8,14.,speed));
    vec3 mean=(c+l+r+t+b)*.2;
    vec3 sigma=sqrt(max(vec3(0.),(c*c+l*l+r*r+t*t+b*b)*.2-mean*mean));
    vec3 past=clamp(h.rgb,max(lo,mean-1.32*sigma),min(hi,mean+1.32*sigma));
    trust*=1.-.86*smoothstep(.12,.48,abs(sensorLuma(past-c))/(.1+sensorLuma(c)));
    c=mix(c,past,trust);
   }
   // Short virtual shutter. Prevent a nearby post bleeding into the sky.
   if(speed>2.&&depth>1.&&speed<90.){
    vec2 trail=velocity*min(shutter,2.15/speed);
    for(int i=-1;i<=1;i+=2){
     vec2 sampleUV=uv+float(i)*trail;
     float delta=abs(texture2D(depthMap,sampleUV).x-z)*depth/.047;
     float weight=.16*smoothstep(2.,8.,speed)*(1.-smoothstep(.012,.06,delta));
     c=mix(c,texture2D(frame,sampleUV).rgb,weight);
    }
   }
  }
  gl_FragColor=vec4(c,depth);
 }`});function A0(i){let e=new Xe(new xn(208,60,40),new St({side:Tn,depthWrite:!1,uniforms:{field:{value:In},clock:Vn,dusk:Hi},vertexShader:`varying vec3 dir;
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
   vec3 col=mix(vec3(1.,.438,.165),vec3(.178,.159,.194),smoothstep(.005,.176,y));
   col=mix(col,vec3(.023,.061,.143),smoothstep(.14,.42,y));
   col=mix(col,vec3(.004,.015,.044),smoothstep(.35,.88,y));
   col+=vec3(.74,.31,.07)*exp(-3.9*h);
   vec3 dark=mix(vec3(.074,.064,.158),vec3(.002,.006,.032),smoothstep(.01,.47,y));
   col=mix(col,dark,dusk);
   vec2 uv=d.xz/(y+.045)*vec2(1.55,2.8)+vec2(clock*.026,0.);
   float n=clouds(uv);
   float veil=smoothstep(.47,.67,n)*smoothstep(.015,.12,y);
   float silver=smoothstep(.47,.59,n)*(1.-smoothstep(.52,.67,n));
   vec3 cloud=mix(vec3(.132,.111,.132),vec3(.021,.045,.081),smoothstep(.1,.42,y));
   cloud=mix(cloud,vec3(.016,.022,.065),dusk);
   col=mix(col,cloud,.81*veil);
   col+=silver*vec3(.37,.19,.086)*exp(-4.*y)*(1.-dusk);
   col+=vec3(1.,.64,.26)*(1.-dusk)*(1.-veil)*(.34*exp(-15.*h)+1.-smoothstep(.026,.028,h));
   vec2 stars=d.xz/(y+1.)*210.;
   vec4 rnd=texture2D(field,(floor(stars)+.5)/256.);
   float glint=smoothstep(.979,1.,rnd.r)*exp(-110.*dot(fract(stars)-.5,fract(stars)-.5));
   col+=glint*vec3(.76,.81,1.)*(.83+.17*sin(clock*1.7+rnd.b*61.))*smoothstep(.12,.48,y)*(.24+dusk)*(1.-veil);
   vec3 m=d-normalize(vec3(-.235,.238+.065*dusk,-1.));
   float r=length(m);
   col+=vec3(.96,.863,.659)*(.6+.5*dusk)*(1.-veil*.68)*(.24*exp(-17.*r)+.42*exp(-55.*r)+
     (1.-smoothstep(.022,.023,r))*(.68+.83*clouds(m.xy*245.)));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`}));e.renderOrder=-20,i.add(e);for(let a=0;a<3;a++){let h=new Bt(1,1,544,27),u=h.attributes.position;for(let d=0;d<=544;d++){let g=d/544*Math.PI*2,x=Math.exp(-((g-3.14)**2)/.13),m=13+a*4+4*Math.sin(g*6+a)+2*Math.sin(15*g+5*a)+Math.sin(42*g)+.52*Math.cos(131*g);for(let p=0;p<=27;p++){let y=p/27,M=g+.036*y*Math.sin(g*21+a),v=Math.sin(51*M)+.59*Math.sin(109*M+4*y)+.28*Math.sin(176*M+y),P=96+21*a-31*y+(1.5+3*y)*v+4*Math.sin(14*M+a),T=m*(1-.45*x)+1.45*v+.38*Math.sin(234*M);u.setXYZ(p*545+d,Math.sin(g)*P,(T+8)*(1-y)-8,Math.cos(g)*P)}}h.computeVertexNormals();let f=new Xe(h,new St({side:lt,uniforms:{dusk:Hi,id:{value:a},field:{value:In},clock:Vn},vertexShader:`varying vec3 rock,N;void main(){
    rock=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 rock,N; uniform float id,dusk,clock;uniform sampler2D field;
    void main(){
     vec2 uv=vec2(rock.x+.37*rock.z,rock.y+.14*rock.x);
     float stratum=texture2D(field,uv*.002).r+.45*texture2D(field,uv*.006).g;
     vec3 n=normalize(N);
     if(n.y<0.)n=-n;
     float lit=smoothstep(.04,.85,dot(n,normalize(vec3(-.92,.47,.12)))+.22*(stratum-.7));
     float altitude=rock.y+stratum*4.;
     float snow=smoothstep(39.,48.,altitude+5.*n.y)*smoothstep(.1,.66,n.y+.27*stratum);
     vec3 shade=mix(vec3(.009,.022,.037),vec3(.13,.177,.24),snow);
     vec3 sun=mix(vec3(.078,.077,.083),vec3(.86,.51,.285),snow);
     vec3 rgb=mix(shade,sun,lit)*(.73+.36*stratum);
     float vapour=texture2D(field,uv*vec2(.001,.005)+vec2(.00023*clock,0.)).b;
     float fog=.06+.094*id+.42*exp(-.11*max(0.,rock.y-3.-vapour*7.));
     vec3 air=mix(vec3(.285,.23,.207),vec3(.15,.206,.31),smoothstep(9.,30.,rock.y));
     rgb=mix(rgb,air,fog);
     gl_FragColor=vec4(mix(rgb,rgb*vec3(.095,.155,.295),dusk),1.);
     #include <colorspace_fragment>
    }`}));f.layers.enable(1),f.layers.enable(2),i.add(f)}let t=208,n=58,s=new Bt(1,1,t,n),r=s.attributes.position;for(let a=0;a<=n;a++)for(let l=0;l<=t;l++){let c=l*2*Math.PI/t,h=a/n,u=c+.31*h+.039*Math.sin(8*c+25*h)+.012*Math.cos(48*c+30*h),f=h*71,d=Math.sin(u*17)+.63*Math.cos(u*39+2*h)+.3*Math.sin(72*c+12*h)+.19*Math.cos(93*c-19*h),g=.45*Math.sin(5*c)+.7*Math.sin(9*u)+d,x=43.5*(1-h)**2.04-1.4+g*Math.min(1,h*17)*(1-h)*.94+.24*Math.sin(17*c+54*h)*Math.min(1,20*h),m=39.45+.37*Math.sin(6*c)+.25*Math.sin(13*c);r.setXYZ(a*(t+1)+l,-.5+f*Math.sin(c),Math.min(x,m),-104+f*Math.cos(c))}s.computeVertexNormals();let o=new Xe(s,new St({side:lt,uniforms:{field:{value:In},clock:Vn,dusk:Hi},vertexShader:`varying vec3 P,N;
   void main(){P=position;N=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);}`,fragmentShader:`uniform sampler2D field;uniform float clock,dusk;varying vec3 P,N;
   void main(){
    vec3 n=normalize(N);if(n.y<0.)n=-n;
    vec2 uv=P.xy+vec2(.41,.18)*P.z;
    float f=texture2D(field,uv*.0024).x+.45*texture2D(field,uv*.0065).y;
    vec3 radial=normalize(vec3(P.x+.5,0.,P.z+104.));
    float sun=smoothstep(-.18,.84,dot(mix(n,radial,.43),normalize(vec3(-1.,.21,.04)))+.43*(f-.72));
    float frost=smoothstep(34.,42.,P.y+3.8*f+2.*n.y);
    vec3 stone=mix(vec3(.036,.053,.088),vec3(.26,.31,.39),frost);
    vec3 tint=mix(vec3(.145,.111,.104),vec3(.78,.46,.25),frost);
    vec3 c=mix(stone,tint,sun)*(.78+.24*f);
    float vapor=texture2D(field,uv*vec2(.00054,.0035)+vec2(clock*.00015,0.)).b;
    float wisp=texture2D(field,vec2(P.x*.00073+clock*.00019,P.y*.006)).r;
    float cloud=smoothstep(.42,.81,wisp+.24*vapor)*exp(-.084*pow(abs(P.y-24.),2.));
    c=mix(c,vec3(.32,.264,.266),.126+.64*(1.-smoothstep(9.,34.,P.y-5.*vapor)));
    c=mix(c,vec3(.435,.32,.281),.55*cloud);
    gl_FragColor=vec4(mix(c,c*vec3(.092,.154,.288),dusk),1.);
    #include <colorspace_fragment>
   }`}));return o.layers.enable(1),o.layers.enable(2),i.add(o),e}function E0(){let i=[],e=[];function t(r,o,a,l){i.push(r,o,a),e.push(l*.82,l,l*.87)}for(let r=0;r<58;r++){let o=r*2.39996,a=Math.sqrt(Ur()),l=a*Math.sin(o),c=a*Math.cos(o),h=(Ur()-.43)*1.25*Math.sqrt(1-a*a),u=.045+.067*Ur(),f=.14+Ur()*.24,d=Math.sin(o)*f,g=Math.cos(o)*f,x=Math.cos(o)*u,m=-Math.sin(o)*u,p=(Ur()-.48)*.35,y=.59+.42*Ur()+.43*h;for(let M of[-1,1])t(l,h,c,y*.52),t(l+.48*d+M*x,h+p*.6+.048,c+.48*g+M*m,y),t(l+d,h+p,c+g,y*1.3)}let n=new $e;n.setAttribute("position",new Se(i,3)),n.setAttribute("color",new Se(e,3)),n.computeVertexNormals();let s=new _t({side:lt,vertexColors:!0,emissive:397326});return s.onBeforeCompile=r=>{r.uniforms.wind=Vn,r.vertexShader=`uniform float wind;
`+r.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float gust=sin(anchor.x*.7+anchor.z*.33+wind*1.57);
   transformed.x+=.052*gust+.023*sin(wind*3.8+anchor.y+position.x*4.);
   transformed.y+=.033*sin(anchor.z+wind*2.3+position.z*4.);
  `)},[n,s]}var T0,Ur,Vn,Hi,Yf,In,Ho=Mt(()=>{Ht();T0=113,Ur=()=>(T0=T0*16807%2147483647)/2147483647,Vn={value:0},Hi={value:0},Yf=new Uint8Array(256*256*4);for(let i=0;i<Yf.length;i++)Yf[i]=Ur()*256;In=new Qs(Yf,256,256);In.wrapS=In.wrapT=on;In.magFilter=In.minFilter=rn;In.needsUpdate=!0});function QM(){let i=[],e=[],t=[];for(let s=0;s<4;s++){let r=s*Go/2;for(let o=0;o<=9;o++)for(let a=0;a<=80;a++){let l=a/40-1,c=o/9,h=1-.83*c,u=h*l,f=.185*u**4+.16*c+.365*c*c+(a%2?.009:0),d=i.length/3;i.push(u*Wi(r)+h*Gi(r),f,h*Wi(r)-u*Gi(r));let g=a===0||a===80?1.9:a%2?.74:1.04;t.push(g,g,g),a*o&&e.push(d-82,d-81,d,d-82,d,d-1)}}let n=new $e;return n.setAttribute("position",new Se(i,3)),n.setAttribute("color",new Se(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function R0(i){let e=8217,t=()=>(e=e*16807%2147483647)/2147483647,n=new _t,s=new vn({specular:16764537,shininess:18,emissive:3676934}),r=new ht({fog:!1}),o=new vn({vertexColors:!0,side:lt,specular:8755619,shininess:17}),a=new $t,l=QM(),c=new Nn(.92,1,1,12),h=new Nn(1,1,1,24),u=new Map,f=new st;function d(S,E,L,z,U,B,k,O,te,se=0,Y=0){f.position.set(z,U,B),f.rotation.set(0,se,Y,"YXZ"),f.scale.set(k,O,te),f.updateMatrix();let $=S.uuid+E.uuid;u.has($)||u.set($,{g:S,m:E,list:[]}),u.get($).list.push([f.matrix.clone(),new ve(L)])}let g=-12,x=-44;for(let S of[n,s,o])S.onBeforeCompile=E=>{E.vertexShader=`varying float bounce;
`+E.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec3 q=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
    vec2 d=abs(q.xz-vec2(${g}.0,${x}.0));
    float tier=mod(q.y-7.4,4.61);
    float eaves=smoothstep(1.9,3.2,tier)*(1.-smoothstep(3.35,4.1,tier));
    float wall=max(d.x,d.y);
    float tower=(1.-smoothstep(5.4,7.4,wall))*(.16+.74*eaves)*step(7.4,q.y);
    vec3 delta=(q-vec3(0.,3.75,-29.35))*vec3(.31,.73,.77);
    bounce=tower+1.65/(1.+dot(delta,delta)*1.2);
   `),E.fragmentShader=`varying float bounce;
`+E.fragmentShader.replace("#include <emissivemap_fragment>",`
    #include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.49,.16)*bounce;
   `)};let m=9318430,p=3152150;d(a,n,3817540,g,3.4,x,11,8,11);for(let S=0;S<5;S++){let E=7.4+4.61*S,L=6.8-.51*S;d(l,o,3753041,g,E+3.49,x,L,L,L),d(a,n,p,g,E+.16,x,L*1.25,.38,L*1.25),d(a,r,S%2?14258256:16761451,g,E+1.81,x,L*.89,2.45,L*.89);for(let z=0;z<4;z++){let B=function(k,O,te,se,Y,$,H,j,W=0){d(a,k,O,g+te*Wi(U)+Y*Gi(U),E+se,x+Y*Wi(U)-te*Gi(U),$,H,j,U,W)},U=z*Go/2;for(let k=-6;k<=6;k++){let O=k*L*.077;if(B(n,k%3?p:m,O,1.81,L*.455,k%3?.075:.24,3.05,.24),B(n,m,k*L*.103,.69,L*.62,.09,.96,.1),k%3===0)for(let te=0;te<3;te++)B(n,m,O,2.75+te*.205,L*.53,.42+te*.37,.18,.77+te*.64)}for(let k of[.45,.97,1.1,2.54,3.28])B(n,m,0,k,L*(k<1.2?.62:.472),L*1.27,.118,.14);for(let k=-10;k<10;k++){let O=(k+.5)/10,te=.185*L*O**4;B(n,p,O*L,3.39+te,L,L*.106,.29,.22,Math.atan(.74*O**3)),B(s,13078860,O*L,3.304+te,L+.111,L*.106,.053,.04,Math.atan(.74*O**3)),B(n,m,O*L*.79,3.21+te*.65,L*.786,.114,.18,L*.4)}B(s,13607500,L*.983,3.13+.185*L,L*.98,.16,.52,.16)}}let y=7.4+4.61*4+3.49+4.76*.52;d(c,s,11371578,g,y+3.29,x,.141,7.11,.141);for(let S=0;S<9;S++){let E=.94-.058*S;d(h,s,13280605,g,y+1.28+S*.442,x,E,.105,E)}let M=new xn(1,12,9);for(let[S,E]of[[.25,1.11],[.74,.59],[5.45,.39],[6.48,.25]])d(M,s,15842660,g,y+S,x,E,E*1.3,E);let v=11892787;for(let S of[-1,1]){for(let E=0;E<16;E++){let L=(E+.5)/16,z=S*L*3.65,U=7.32-2.27*L+L**4*.52,B=S*Math.atan((-2.27+2.08*L**3)/3.65);d(a,n,2303536,z,U,-30.43,.286,.24,4.37,0,B),d(a,n,m,z,U-.18,-28.24,.286,.28,.16,0,B),d(a,s,v,z,U-.056,-28.13,.286,.058,.083,0,B),d(a,n,p,z,U-.334,-28.205,.286,.09,.24,0,B),d(a,n,E%2?5648165:7619883,z,(U+4.57)*.5,-28.63,.231,U-4.57,.14),d(a,n,p,z,4.79,-28.48,.133,.43,.22)}for(let E=0;E<3;E++)d(a,n,m,S*2.92,4.47-E*.17,-28.81,1.15-E*.27,.16,1.26-E*.34);d(c,n,m,S*2.92,2.42,-28.93,.13,3.73,.13),d(h,n,4801866,S*2.92,.543,-28.93,.236,.22,.236),d(h,n,p,S*2.92,.893,-28.93,.153,.51,.153);for(let E of[.68,1.16,3.85,4.07])d(h,s,v,S*2.92,E,-28.93,.143,.082,.143);for(let E=1;E<=6;E++){let L=E*.235;d(a,s,v,S*1.23*Gi(L),5.12+.88*Wi(L),-28.47,.039,1.64,.053,0,-S*L)}}d(a,n,m,0,4.56,-28.39,7.44,.242,.24),d(a,s,v,0,4.705,-28.35,7.44,.057,.27),d(a,n,p,0,7.416,-30.31,.368,.28,4.89),d(a,s,v,0,7.426,-27.88,.381,.304,.16),d(a,s,v,0,5.61,-28.38,.928,1.61,.16),d(a,n,1448220,0,5.61,-28.27,.796,1.49,.11);for(let S=0;S<16;S++){let E=S*Go/8;d(M,s,15054946,.163*Gi(E),5.61+.163*Wi(E),-28.19,.048,.136,.034,0,-E)}d(M,s,v,0,5.61,-28.14,.091,.091,.035);let P=new _t({color:11833944}),T=S=>4.28-.49*(1-S*S);for(let S=0;S<3;S++){let E=[];for(let z=0;z<=216;z++){let U=z/108-1,B=17*Go*U+S*2*Go/3;E.push(new N(U*2.94,T(U)+.059*Gi(B),-28.62+.059*Wi(B)))}let L=new Xe(new oi(new kn(E),288,.061,6),P);L.receiveShadow=!0,i.add(L)}for(let S=-4;S<=4;S++){let E=S*.624,L=T(E/2.94);if(S%2===0)for(let z=0;z<4;z++)d(a,n,16772817,E+.053*(z%2),L-.158-z*.112,-28.5,.116,.151,.019,0,z%2?-.58:.58);else{for(let z=0;z<21;z++){let U=z*2.4;d(c,n,12621908,E+.071*Wi(U),L-.32,-28.62+.071*Gi(U),.015,.44+.074*Gi(z*7),.015,0,.19*Wi(U))}d(h,n,8012064,E,L-.17,-28.62,.086,.068,.086)}}let R=new _t({side:lt,vertexColors:!0});R.onBeforeCompile=S=>{S.uniforms.time=Vn,S.vertexShader=`uniform float time;
`+S.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   transformed.x+=.028*position.y*position.y*sin(time*1.32+instanceMatrix[3].x*.61+position.y*4.);
  `)};function C(){let S=[],E=[];function L(U,B,k,O){S.push(B*Wi(U),k,B*Gi(U)),E.push(.78*O,O,.86*O)}for(let U=0;U<159;U++){let B=U/159,k=U*2.4+t()*.32,O=.22+.78*B,te=(1-B)**.61*(.66+t()*.47),se=.025+t()*.092,Y=.42+t()*.54+B*.46;for(let $=-1;$<=1;$+=2){L(k,.014,O,Y*.44),L(k+$*.34,te*.68,O-se*.62,Y),L(k,te,O-se*.74,Y*.92);for(let H=0;H<5;H++){let j=.21+H*.14;L(k,te*j,O-se*j,Y*.4),L(k,te*(j+.24),O-se*(j+.2),Y*.85),L(k+$*(.21+t()*.53),te*(j+.24),O-se*j-.019-t()*.041,Y)}}}let z=new $e;return z.setAttribute("position",new Se(S,3)),z.setAttribute("color",new Se(E,3)),z.computeVertexNormals(),z}let b=[C(),C(),C()],_=b.map(S=>{let E=new $e,L=[];for(let z of["position","normal","color"])E.setAttribute(z,S.attributes[z]);for(let z=0;z<159;z+=3)for(let U=0;U<36;U++)L.push(z*36+U);return E.setIndex(L),E});function w(S,E,L,z){let U=z*(.106+.058*t());d(c,n,3681317,S,E+z*.47,L,z*.012,z*.96,z*.012),d((L<-36?_:b)[Math.floor(t()*3)],R,t()<.5?2112822:1718579,S,E,L,U,z,U,t()*Go)}for(let S=0;S<64;S++)w(t()*76-38,0,-39-t()*19,6+t()*7);for(let S of[-1,1]){w(S*6.9,0,-32,18.3);for(let E=0;E<12;E++)w(S*(11+t()*4),0,-32+t()*6,9+t()*7);for(let E of[24,27,30,41,44,46.8]){let L=(E>38?6:0)+(E>38?E-38:E-22)*.5;w(S*(6.2+t()*1.45),L-.55,E,9+t()*6)}}for(let{g:S,m:E,list:L}of u.values()){let z=new gn(S,E,L.length);L.forEach(([U,B],k)=>{z.setMatrixAt(k,U),z.setColorAt(k,B)}),z.receiveShadow=!0,z.layers.enable(1),i.add(z)}}var Gi,Wi,Go,C0=Mt(()=>{Ht();Ho();({sin:Gi,cos:Wi,PI:Go}=Math)});function Xo(i,e=!1,t=1){let n=[],s=[],r=[];function o(l,c){let h=l.map(([u,f,d])=>new Wa(u*i,f,d*t).multiplyScalar(.001));for(let u=0;u<l.length;u++){let f=h[Math.min(u+1,l.length-1)].clone().sub(h[Math.max(0,u-1)]).normalize(),d=new Wa().crossVectors(f,new Wa(0,0,1)).normalize(),g=new Wa().crossVectors(f,d),[,,,x,m,p=1]=l[u],y=n.length/3;for(let M=0;M<c;M++){let v=2*Zf*M/c,P=h[u].clone().addScaledVector(d,.001*x*Wo(v)).addScaledVector(g,.001*m*Ii(v));if(n.push(P.x,P.y,P.z),r.push(p,p*.97,p*.93),u){let T=y+M,R=y+(M+1)%c;s.push(T-c,R-c,T,T,R-c,R)}}}}o([[0,31,0,23,29,.67],[0,4,0,20,28,.8],[0,-16,1,21,36],[-2,-37,0,17,37],[-4,-48,0,13,33,.94],[-6,-53,0,1,1,.78]],16);for(let l=0;l<4;l++){let c=25-l*16.8,h=[51,56,52,42][l],u=8.6-l*.38,f=[[-1,-36,c,10,u,.88],[-1,-46,c,9,u]],d=-1,g=-46;for(let[x,m,p]of[[.41,.15,1],[.1,.38,.94],[.24,.55,.85],[.16,.85,.77],[.09,.91,.16]]){let y=m*(e?3.36:1+l*.17);d-=h*x*Ii(y),g-=h*x*Wo(y),f.push([d,g,c+.022*(g+46)*(l-1.5),u*p,u*p,p===.94?.82:1])}o(f,9)}o([[-2,0,19,14,12],[-12,-17,26,15,13],[-23,-29,32,12,11],[-31,-40,e?22:36,10,10],[-34,-50,e?11:35,8,9],[-34,-54,e?7:33,1,1]],10);let a=new $e;for(let[l,c]of[["position",n],["color",r]])a.setAttribute(l,new Se(c,3));return a.setIndex(s),a.computeVertexNormals(),a}function Uc(i,e,t,n){let s=i.velocity??=new fe,r=i.lag??=new fe,o=.012*Ii(2.31*t)+.006*Ii(4.37*t);for(let a=Math.min(n,.12);a>0;a-=1/120){let l=Math.min(a,.008333333333333333);for(let c=0;c<2;c++){let h=e.feet[c].z*.84+o,u=r.getComponent(c),f=s.getComponent(c),d=f+l*(195*(h-u)-17*f);s.setComponent(c,d),r.setComponent(c,u+l*d)}}for(let a=0;a<2;a++){let l=e.feet[a].z;i.setComponent(a,l+Be.clamp(r.getComponent(a)-l,-.032,.032))}i.z=Math.max(0,e.feet[0].y),i.w=Math.max(0,e.feet[1].y)}function Nc(i,e){let t=i.clone();return t.customProgramCacheKey=()=>e?"soloCotton":"streetCotton",t.onBeforeCompile=n=>{e&&(n.uniforms.folds={value:e}),n.vertexShader=(e?"uniform":"attribute")+` vec4 folds;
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
  `)},t}function I0(i){let e=[],t=[],n=[];for(let r=0;r<=24;r++)for(let o=0;o<=36;o++){let a=r/24,l=2*Zf*o/36,c=e.length/3,h=r===22||r===23,u=.024+.079*Ii(1.81*a),f=Ii(10*l+3*a);e.push(i*(.012+.199*a+.012*Ii(l*3)*a),.014+.048*a+u*Wo(l),.035*a+(.023+.026*a)*Ii(l)+.012*f);let d=.67+.3*a+.095*f;n.push(...h?[1,.53,.112]:[d,.029*d,.057*d]),r*o&&t.push(c-38,c-37,c,c-38,c,c-1)}let s=new $e;return s.setAttribute("position",new Se(e,3)),s.setAttribute("color",new Se(n,3)),s.setIndex(t),s.computeVertexNormals(),s}function P0(i){let e=new Bt(1,1,20,28),t=e.attributes.position,n=[];for(let s=0;s<t.count;s++){let r=t.getX(s),o=.5-t.getY(s),a=o===25/28||o===23/28,l=Ii(12*r+o*3);t.setXYZ(s,i*(.021+o*.074+r*(.064+.087*o)),1.009-o*.235+r*.032*o+.008*l*o,.198+.024*o+.012*l+.007*Wo(23*r)),n.push(...a?[1,.58,.126]:[.52+.09*l,.011,.038])}return e.setAttribute("color",new Se(n,3)),e.computeVertexNormals(),e}function L0(){let i=[];for(let e=0;e<180;e++){let t=e*Zf/90,n=.041+.023*Wo(5*t);i.push(new Wa(n*Wo(t),n*Ii(t),.01*Ii(10*t)))}return new oi(new kn(i,!0),180,.006,7,!0)}var Ii,Wo,Zf,Wa,jf=Mt(()=>{Ht();({sin:Ii,cos:Wo,PI:Zf}=Math),Wa=N});function Xi(i,e=0){return Math.abs(e)>=19.36?6:Math.min(6,Math.max(0,(i-22)/2))+Math.min(6,Math.max(0,(i-38)/2))}function Kf(i,e){let t=Math.abs(i);return e>=59.9?e<74.03&&Math.abs(i-Ts(e))<1.19:e<-27.4?!1:e>50.34?t<6.36:t<2.38&&e>20.76||e>=34.38&&e<=37.62&&t<19.5?!0:t>=19.36&&t<26.12&&e>31.22&&e<40.76?!(i>20.64&&i<25.36&&Math.abs(e-36)<2.39):e>20.76?!1:e<-22.68&&e>-26.8&&t<5.02?Math.abs(t-3.55)>.61||Math.min(Math.abs(e+23),Math.abs(e+26))>.63:t<(e>19.19||e<-20.77?1.88:2.19)}function Fc(i,e,t){let n=Math.max(0,Math.abs(i-t.x)-(t.w||0)),s=Math.max(0,Math.abs(e-t.z)-(t.d||0));return Math.hypot(n,s)-t.r}function Xa(i,e,t){return Kf(i,e)&&t.every(n=>Fc(i,e,n)>=-1e-7)}function Jf(i,e){if(!Xa(i.x,i.z,e))for(let t=1;t<=36;t++)for(let n=0;n<24;n++){let s=i.x+t*.1*Math.cos(n*Math.PI/12),r=i.z+t*.1*Math.sin(n*Math.PI/12);if(Xa(s,r,e)){i.x=s,i.z=r,i.y=Xi(r,s);return}}}function D0(i,e,t,n=[]){let s=Math.max(1,Math.ceil(Math.hypot(e,t)/.09));for(let r=0;r<s;r++){let o=i.z+t/s,a=i.x+e/s+Ts(o)-Ts(i.z);for(let l of n){let c=Fc(a,o,l);if(c>=0)continue;if(c+l.r<1e-9){a=i.x,o=i.z;break}let h=a-l.x,u=o-l.z,f=-c/(c+l.r);a+=Math.sign(h)*Math.max(0,Math.abs(h)-(l.w||0))*f,o+=Math.sign(u)*Math.max(0,Math.abs(u)-(l.d||0))*f}Xa(a,o,n)?(i.x=a,i.z=o):Xa(i.x+e/s,i.z,n)?i.x+=e/s:Xa(i.x,o,n)&&(i.z=o)}i.y=Xi(i.z,i.x)}function U0(){let i=[];for(let e of[-1,1]){for(let t of[-22,20])i.push({x:e*2.45,z:t,w:.49,d:.49,r:.29});for(let t of[50.65,57.1])i.push({x:e*6.7,z:t,r:.72});for(let t=0;t<3;t++)i.push({x:e*(3.38+1.22*t),z:50.39,r:.48});for(let t of[19.55,26.46])for(let n of[30.94,41.09])i.push({x:e*t,z:n,r:.63})}return i}var qo,Ts,Yo=Mt(()=>{qo=(i,e=0)=>Math.abs(e)<19.36&&(i>22&&i<34||i>38&&i<50),Ts=i=>i<60?0:1.35*Math.sin((i-60)*Math.PI/7.2)});function tb(i,e){if(F0(i)>=19.36)return 6;let t=n=>$f(Math.ceil((e-n)*3),0,36)/6;return t(22)+t(38)}function Oc(i=0){let e=()=>({x:0,y:0,z:0,pitch:0,stance:!1,wx:0,wz:0,wy:0});return{feet:[e(),e()],phase:i%1,weight:0,run:0,lift:0,shift:0,swing:0,land:!1}}function Bc(i,e,t,n,s,r,o=.088){let a=i.x===void 0,l=a?0:e.x-i.x,c=a?0:e.z-i.z,h=N0(l,c),u=a||h>Math.max(.8,r*7),f=r>0&&!u?h/r:0,d=u?0:F0(eb(t-i.yaw)),g=qo(e.z,e.x),x=g?(f>1.85?2:1)/3:$f(.312*n+f*.108,.31,.88),m=f>.045||d>.008,p=i.phase;i.phase=(p+(u?0:(h+.134*d)/(2*x)))%1,i.weight=u?0:rr(i.weight,m?1:0,m?22:13,r),i.run=rr(i.run,Be.smoothstep(f,2.95,4.6),10,r),i.land=!1;let y=Nr(t),M=sr(t),v=.56-.17*i.run;for(let P=0;P<2;P++){let T=i.feet[P],R=P?1:-1,C=(i.phase+P*.5)%1,b=$f((C-v)/(1-v),0,1),_=sr(Zo*b),w=R*o*n,S=x*v,E=C<v?S-2*x*C:-S*Nr(Zo*b),L=s*E*i.weight,z=e.x+y*w+M*L,U=e.z-M*w+y*L,B=C<v&&m&&!u;if(B&&!T.stance&&i.weight>.3&&(i.land=!0),!B||!T.stance||N0(T.wx-z,T.wz-U)>.23){let k=u||m?1:1-O0(-16*r);T.wx+=(z-T.wx)*k,T.wz+=(U-T.wz)*k,T.wy=tb(T.wx,T.wz)}T.stance=B,T.x=((T.wx-e.x)*y-(T.wz-e.z)*M)/n,T.z=((T.wx-e.x)*M+(T.wz-e.z)*y)/n,T.y=(T.wy-e.y)/n+_*(g?.168:.084+.11*i.run)*i.weight,T.pitch=s*(.33*sr(2*Zo*b)+.085*_)*i.weight}return i.swing=Nr(2*Zo*i.phase)*i.weight,i.shift=-.025*sr(2*Zo*i.phase)*i.weight,i.lift=(.013+.017*i.run)*(1-Nr(4*Zo*i.phase))*i.weight+(g?.075:0),i.x=e.x,i.z=e.z,i.yaw=t,i}function zc(){let i=[[.069,-.484],[.081,-.478],[.089,-.462],[.086,-.432],[.086,-.38],[.088,-.32],[.087,-.29],[.085,-.265],[.082,-.243],[.082,-.213],[.087,-.175],[.091,-.132],[.094,-.08],[.094,-.035],[.087,0],[.071,.031],[.042,.055],[.001,.061]],e=new Vi(i.map(([n,s])=>new fe(n,s)),28),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=Math.atan2(o,s),l=Be.smoothstep(-r,.1,.48),c=1+.048*sr(7*a+5*r)+.021*Nr(12*a-8*r);t.setXYZ(n,s*c,r+.004*sr(a*6)*l,o*c*(1.05+l*.49)-.016*l)}return e.computeVertexNormals(),e}function kc(i,e){let t=i.clone();return t.side=lt,t.customProgramCacheKey=()=>e?"sleeveSolo":"sleeveCrowd",t.onBeforeCompile=n=>{e&&(n.uniforms.elbow=e),n.vertexShader=(e?"uniform float elbow;":"attribute float elbow;")+`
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
  `)},t}function Vc(i,e,t){i.position.set(0,-.26-.235*Nr(e),-.235*sr(e)),i.rotation.set(e+t,0,.32*t)}var sr,Nr,Zo,F0,N0,O0,$f,rr,eb,Qf=Mt(()=>{Ht();Yo();({sin:sr,cos:Nr,PI:Zo,abs:F0,hypot:N0,exp:O0}=Math),$f=Be.clamp,rr=(i,e,t,n)=>i+(e-i)*(1-O0(-t*n)),eb=i=>Math.atan2(sr(i),Nr(i))});function Gc(i,e=!1){let t=[],n=[],s=[],r=[[.33,.007],[.294,.045],[.22,.079],[.08,.092],[-.056,.076],[-.19,.039],[-.258,.018]];for(let f=0;f<r.length;f++){let[d,g]=r[f];for(let x=0;x<=16;x++){let m=Math.PI*x/8,p=t.length/3;t.push(d,Math.cos(m)*g,.78*Math.sin(m)*g),s.push(f/7,x/16),x&&f&&n.push(p-18,p-1,p,p-18,p,p-17)}}function o(f){let d=t.length/3;for(let g of f)t.push(...g),s.push(.95,.5);for(let g=2;g<f.length;g++)n.push(d,d+g-1,d+g)}for(let f of[-1,1])o([[-.231,0,0],[-.37,.096*f,.01],[-.35,.053*f,.002],[-.31,0,-.01]]),o([[.18,-.01,f*.05],[.093,-.043,.145*f],[.028,-.03,f*.152],[.055,-.018,f*.063]]);o([[.1,.086,0],[-.07,.123,0],[-.18,.045,0]]);let a=new $e;a.setIndex(n),a.setAttribute("position",new Se(t,3)),a.setAttribute("uv",new Se(s,2));let l={value:0},c=new St({defines:e?{TANK:1}:{},side:lt,uniforms:{time:l},vertexShader:`uniform float time;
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
   }`}),h=new gn(a,c,12),u=new st;return h.frustumCulled=!1,i.add(h),f=>{l.value=f;for(let d=0;d<12;d++){if(e){let p=f*(.27+.034*(d%4))+d*2.4,y=2*p+d*.83;u.position.set(-3.22+.292*Hc(y),1.092+.013*Hc(f+d),12+1.239*Hc(p)),u.rotation.set(.04*Hc(d+f),Math.atan2(-1.239*Math.cos(p),.584*Math.cos(y)),0),u.scale.set(.25,.341,.37).multiplyScalar(.79+d%5*.065),u.updateMatrix(),h.setMatrixAt(d,u.matrix);continue}let g=f*(.093+.008*(d%4))+d*2.4,x=-23-12*Math.floor(d/4)+4.35*Math.sin(g),m=29.77+.91*Math.cos(g)+.24*Math.sin(d*45);u.position.set(x,3.76+.072*Math.sin(g*3+d),m),u.rotation.set(.07*Math.sin(f+d),Math.atan2(.91*Math.sin(g),4.35*Math.cos(g)),0),u.scale.setScalar(.61+d%4*.122),u.updateMatrix(),h.setMatrixAt(d,u.matrix)}h.instanceMatrix.needsUpdate=!0}}var Hc,ed=Mt(()=>{Ht();({sin:Hc}=Math)});function ci(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;qa.copy(e),qa[n]=0,qa.normalize();let c=.5*o/(o+a),h=1-qa.angleTo(i)/l;return Math.sign(qa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var qa,Fr,td=Mt(()=>{Ht();qa=new N;Fr=class extends $t{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new N,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=ci(g,l,"z","y",r,n),f[p+1]=1-ci(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-ci(g,l,"z","y",r,n),f[p+1]=1-ci(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-ci(g,l,"x","z",r,e),f[p+1]=ci(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-ci(g,l,"x","z",r,e),f[p+1]=1-ci(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-ci(g,l,"x","y",r,e),f[p+1]=1-ci(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=ci(g,l,"x","y",r,e),f[p+1]=1-ci(g,l,"y","x",r,t);break}}}});function nd(i){let e=or(5518118,56);return e.customProgramCacheKey=()=>String(i),e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   float line=exp(-135.*pow(abs(r.y-.74),2.))*(.32+.68*smoothstep(.2,.8,abs(r.x)));
   float pin=pow(max(0.,dot(r,normalize(vec3(-.21,.62,.78)))),90.);
   float fres=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
   outgoingLight+=vec3(1.,.82,.61)*(line*.69+pin+.23*fres)*${i.toFixed(2)};
   #include <opaque_fragment>
  `)},e}function jo(i,e=32){let t=new Vi(i.map(([n,s])=>new fe(n,s)),e);return t.computeVertexNormals(),t}function nb(i,e){return new oi(new kn(i.map(t=>new N(...t))),i.length*3,e,6,!1)}function id(i){let e=new xn(1,32,22),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getX(n),r=t.getY(n),o=t.getZ(n),a=1+i*(jn(s*12+r*7)*Pi(o*19)+jn(r*18+s*21)*.48+Pi(o*39+r*29)*.24);t.setXYZ(n,a*s,a*r,a*o)}return e.computeVertexNormals(),e}function k0(i,e,t,n){let s=44,r=()=>(s=s*16807%2147483647)/2147483647,o=or(1249036,13),a=nd(.85),l=nd(.36),c=nd(.65),h=or(3284492,27,{bumpMap:In,bumpScale:.0016}),u=or(7891317,36,{bumpMap:In,bumpScale:.003}),f=new $t,d=new Fr(1,1,1,2,.12),g=new Bt,x=new xn(1,18,12),m=new xn(1,9,6),p=new Nn(1,1,1,26),y=new Ci(1,.035,6,36),M=id(.008),v=id(.038),P=id(.064),T=t(512,256,B=>{B.fillStyle="#1c3048",B.fillRect(0,0,512,256),B.strokeStyle="#f5e5ad",B.lineWidth=4;for(let k of[12,24,232,244])B.beginPath(),B.moveTo(0,k),B.lineTo(512,k),B.stroke();B.beginPath(),B.arc(256,128,81,0,yt*2),B.stroke(),B.fillStyle="#fff0ba",B.font="bold 116px serif",B.textAlign="center",B.fillText("\u796D",256,168);for(let k of[58,121,391,454])for(let O=0;O<5;O++)B.save(),B.translate(k,128),B.rotate(O*yt*.4),B.beginPath(),B.ellipse(0,13,6,13,0,0,7),B.fill(),B.restore()}),R=or(1578017,9,{map:T}),C={};function b(B){if(C[B])return C[B];let k=t(144,544,O=>{O.fillStyle="#ffebb9",O.fillRect(0,0,144,544);for(let te=0;te<3200;te++)O.fillStyle="#693e201a",O.fillRect(r()*144,r()*544,2,1);O.strokeStyle="#a2321c",O.lineWidth=3,O.strokeRect(7,7,130,530),O.textAlign="center",O.font="bold "+Math.min(95,410/B.length)+"px serif",O.fillStyle="#39211d",Array.from(B).forEach((te,se)=>O.fillText(te,72,266+(se-(B.length-1)/2)*Math.min(101,421/B.length))),O.fillStyle="#ad3227",O.fillRect(48,463,48,48),O.fillStyle="#fff0bc",O.font="bold 37px serif",O.fillText("\u796D",72,501)});return C[B]=new _t({map:k,emissiveMap:k,emissive:9464386})}let _=new Map;function w(B){if(!_.has(B)){let k=t(384,128,O=>{O.fillStyle="#fff2cc",O.fillRect(0,0,384,128),O.textAlign="center",O.fillStyle=O.strokeStyle=B==="\u30E9\u30E0\u30CD"?"#184686":"#972d27",O.lineWidth=5,O.strokeRect(6,6,372,116),O.font="bold 81px serif",O.fillText(B,192,94,314)});_.set(B,or(1381136,12,{map:k}))}return _.get(B)}let S=new Nn(.096,.096,.112,32,1,!0,-yt/2-1.26,2.52),E=[],L=new st,z=jo([[0,0],[.079,0],[.084,.022],[.126,.105],[.151,.159],[.151,.167],[.142,.169],[.134,.157],[.109,.11]]),U=jo([[0,0],[.078,0],[.09,.016],[.09,.292],[.087,.34],[.046,.404],[.04,.48],[0,.48]]);for(let{s:B,z:k,id:O}of e){let Y=function(D,V,X,q,Q,re,de=1,G=1,nt=1,Ue=0,ke=0,we=0){let Oe=D.id+"_"+V.id;se.has(Oe)||se.set(Oe,{g:D,m:V,items:[]}),L.position.set(q,Q,re),L.rotation.set(Ue,ke,we,"YXZ"),L.scale.set(de,G,nt),L.updateMatrix(),se.get(Oe).items.push([L.matrix.clone(),new ve(X)])},te=new ft,se=new Map;i.add(te),te.position.set(0,0,k),te.rotation.y=B<0?yt:0,E.push({root:te,z:k,s:B});let $=(D,V,X,q,Q,re,de,G=o)=>Y(f,G,D,V,X,q,Q,re,de),H=(D,V,X,q,Q,re=c)=>Y(y,re,Q,D,V,X,q,q,q,-yt/2),j=(D,V,X,q)=>Y(g,n,16777215,D,V,X,q,q,1,-yt/2),W=(D,V,X,q,Q,re)=>Y(g,b(D),16777215,V,X,q,Q,re,1,0,-yt/2);for(let D=-9;D<=9;D++)$(4334363,5.21,1.8,D*.222,.045,1.36,.025);for(let D=-2;D<=2;D++)Y(g,R,O%2?16773857:16240300,5.1,2.222,D*.774,.757,.455,1,0,-yt/2,D*.013),$(12222524,5.075,2.47,D*.774,.038,.039,.78);for(let D of[-1,1]){for(let q=0;q<2;q++){let Q=D*(.8+q*.302);$(9855291,5.064,1.654,Q,.038,.74,.214),W(D===-1?B0[O][1+q]:[O===0?"\u91D1\u9B5A":O===7?"\u6E05\u6DBC":O<8&&O!==2?"\u540D\u7269":"\u8155\u3060\u3081\u3057","\u590F\u796D\u308A"][q],5.041,1.655,Q,.192,.714),Y(p,o,12622689,5.06,2.047,Q,.005,.154,.005)}let V=2.763,X=D*2.09;for(let q=0;q<7;q++)Y(p,o,q%2?11107655:12817760,V,1.27+q*.012,X,.063,.011,.063);Y(x,c,13535554,2.713,1.11,X,.02,.02,.02);for(let q=0;q<6;q++){let Q=1.149+q*.024;Y(z,a,q%2?3298944:16244138,4.976,Q,1.52*D,.82,.42,.82),H(4.976,Q+.069,1.52*D,.124,16309442)}$(10377518,4.99,1.115,D*1.52,.43,.069,.74)}if(W(B0[O][0],2.68,1.609,-2.083,.183,.65),$(7157532,2.7,1.609,-2.083,.035,.69,.207),O===0){$(1394002,3.22,.991,0,.94,.06,2.98);let D=new St({transparent:!0,depthWrite:!1,uniforms:{time:Vn,noiseMap:{value:In}},vertexShader:`varying vec2 v;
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
     }`});Y(g,D,16777215,3.22,1.146,0,.94,2.96,1,-yt/2);for(let V=0;V<4;V++){let X=3.43+.095*V;H(X,1.029,1.683,.098,14435622),Y(p,o,15060635,X,1.026,1.683,.098,.004,.098),$(10368544,X,1.029,1.883,.014,.014,.217)}}if(O===2){let D=jo([[.23,0],[.26,.035],[.283,.108],[.297,.22],[.289,.35],[.264,.423],[.254,.435]]),V=t(256,256,Q=>{Q.fillStyle="#f3d296",Q.fillRect(0,0,256,256);for(let re=0;re<7e3;re++)Q.fillStyle="#77391318",Q.fillRect(r()*256,r()*256,2,2);Q.translate(128,128),Q.strokeStyle=Q.fillStyle="#64332a",Q.lineWidth=3;for(let re of[118,112,77])Q.beginPath(),Q.arc(0,0,re,0,2*yt),Q.stroke();for(let re=0;re<3;re++)Q.rotate(2*yt/3),Q.beginPath(),Q.arc(0,-42,26,0,yt*2),Q.fill(),Q.beginPath(),Q.moveTo(-24,-51),Q.quadraticCurveTo(50,-104,68,0),Q.quadraticCurveTo(46,-51,12,-24),Q.fill()}),X=or(3614747,18,{map:V}),q=new No(.262,48);for(let Q=-2;Q<=2;Q++){let re=Q*.746,de=Q===0?1.13:.95,G=3.31;j(G,.977,re,.93),Y(D,l,9970199,G,.977,re,de,de,de);for(let Ue of[.034,.407]){Y(p,o,1643298,G,.977+Ue*de,re,.275*de,.067*de,.275*de);for(let ke=0;ke<24;ke++){let we=yt*ke/12;Y(m,c,13668678,G+.275*de*jn(we),.977+Ue*de,re+.275*de*Pi(we),.015,.015,.015)}}let nt=.977+.445*de;H(G,nt,re,.264*de,15118707),Y(q,X,16777215,G,nt,re,de,de,de,-yt/2);for(let Ue of[-1,1])Y(p,o,14588504,G,nt+.035,re+.047*Ue,.017,.53,.017,0,Ue*.44,yt/2)}}if(O===5){let D=jo([[0,0],[.279,0],[.343,.1],[.425,.24],[.451,.336],[.448,.371],[.435,.381],[.421,.36],[.387,.25],[.306,.145],[0,.122]],56);Y(D,c,9343637,3.27,.976,0),H(3.27,1.344,0,.445,14991512),Y(p,c,2434612,3.27,1.164,0,.103,.149,.103),H(3.27,1.235,0,.104,13677411);for(let V=0;V<10;V++)H(3.27,1.22+V*.01,0,.351+.005*V,16041935,o);for(let V of[-1,1])Y(d,o,11881044,3.28,1.083,V*1.31,.64,.22,1.42)}if(O===7)for(let D of[-1,1]){Y(d,c,1466480,3.24,1.112,D*.97,.984,.274,1.82),Y(d,a,2129029,3.24,1.251,D*.97,.945,.036,1.744);for(let V=0;V<44;V++){let X=r();Y(d,a,11983070,2.879+.109*r(),1.257+.018*X,D*(.173+V*.037),.062+X*.037,.044+.038*r(),.068,.22*X,V,r()-.5)}}if(O===15){let D=t(512,256,X=>{X.fillStyle="#eee7ce",X.fillRect(0,0,512,256);for(let q=0;q<12;q++)X.strokeStyle=q%2?"#87573c":"#401d32",X.lineWidth=2,X.beginPath(),X.moveTo(q*43,0),X.bezierCurveTo(q*43+47,91,q*43-47,160,q*43,256),X.stroke();for(let q of[119,126,133])X.fillStyle="#fed67c",X.fillRect(0,q,512,4)}),V=or(3487800,22,{map:D});for(let X=-4;X<=4;X++)for(let q=0;q<2;q++){let Q=2.95+q*.48,re=X*.41;Y(p,o,2693157,Q,1.035,re,.151,.116,.151),H(Q,1.083,re,.151,12817746),Y(M,V,[10823210,1533584,15181362,2516058,13984626][(X+q+5)%5],Q,1.246,re,.186,.186,.186,0,q+X),Y(p,c,10711345,Q,1.445,re,.046,.065,.046),Y(y,c,13147238,Q,1.491,re,.05,.05,.05,0,yt/2)}}if(O===12||O===14||O===16)for(let D=-5;D<=5;D++){let V=D*.342,X=1.99+.073*(D%2),q=.05+r()*.024;Y(p,o,13075795,3.48,(X+2.54)/2,V,.004,2.54-X,.004);for(let Q=0;Q<5;Q++)Y(m,c,Q%2?16104530:12929589,3.48,X+q*.55*Pi(Q*1.257),V+q*.55*jn(Q*1.257),q*.37,q*.54,q*.39,-Q*1.257)}if(O===4){let D=nb(Array.from({length:26},(V,X)=>{let q=X/25*2.18-1.09,Q=.071*jn(q),re=.032*Pi(X*.83);return[Q,.071*Math.sqrt(Math.max(0,1-(Q*Q+re*re)/.0065))+.008,re]}),.0039);for(let V=-5;V<=5;V++)for(let X=0;X<4;X++){let q=2.94+X*.212,Q=V*.21,re=1.126,de=.95+r()*.068;Y(p,c,2168864,q,re,Q,.098,.009,.098),H(q,re+.005,Q,.093,4732206),Y(v,h,[12743722,15112003,12147484][(X+V+6)%3],q,re,Q,.088*de,.082*de,.088*de,0,r()*6),Y(v,l,6889993,q,re+.025,Q,.082*de,.059*de,.081*de,.1*r(),r()*5),Y(D,o,16771515,q,re+.024,Q,de,de,de,0,r()*.72+.23);for(let G=0;G<29;G++){let nt=r()*6.28,Ue=.066*Math.sqrt(r()),ke=.025+.061*Math.sqrt(1-Ue*Ue/.00672),we=G%3===0;Y(f,o,we?15050089:r()<.6?4415783:2443801,q+Pi(nt)*Ue,re+ke+(we?.007:.002),Q+jn(nt)*Ue,we?.026:.009,.002,we?.008:.005,r()-.5,r()*6,r()-.5)}}}if(O===3){let D=jo([[0,-.079],[.047,-.1],[.074,-.094],[.096,-.076],[.113,-.031],[.118,.023],[.112,.067],[.094,.092],[.064,.106],[.032,.096],[.011,.075],[0,.073]],44),V=D.attributes.position;for(let X=0;X<V.count;X++){let q=Math.atan2(V.getZ(X),V.getX(X)),Q=1+.026*jn(q*5);V.setXYZ(X,V.getX(X)*Q,V.getY(X)*Q,V.getZ(X)*Q)}D.computeVertexNormals();for(let X=0;X<3;X++)for(let q=0;q<11;q++){let Q=2.9+.36*X,re=(q-5)*.342,de=.7+r()*.27,G=1.086+.13*X,nt=(r()-.5)*.2,Ue=(r()-.5)*.18;Y(p,o,15516277,Q,G+.122,re,.009,.26,.009);let ke=[11537428,15147026,12124939,14157603][(X+q)%4];Y(D,a,ke,Q,G+.29,re,de,de,de,nt,q*2,Ue),Y(p,a,5381640,Q,G+.29+.1*de,re,.008,.055,.008,nt,0,Ue),j(Q,G+.002,re,.247);for(let we=0;we<9;we++){let Oe=r()*2*yt;Y(m,a,16759925,Q+.115*de*Pi(Oe),G+.29+.055*r(),re+.115*de*jn(Oe),.0025,.003,.002)}}}if(O===1){Y(d,c,1596504,3.36,1.02,0,.68,.097,.856);for(let D of[-1,1]){Y(p,a,1530189,3.43,1.401,D*.339,.05,.722,.05);for(let V of[1.11,1.48,1.728])Y(p,c,14195523,3.43,V,D*.339,.074,.04,.074)}Y(d,a,1661015,3.43,1.796,0,.19,.15,.85),Y(p,c,11375210,3.43,1.55,0,.034,.97,.034);for(let D=0;D<14;D++)H(3.43,1.65+D*.026,0,.043,14403483);for(let D of[1.287,1.643])Y(p,c,2313801,3.43,D,0,.262,.066,.262);Y(p,u,11525355,3.43,1.47,0,.216,.318,.216),Y(y,a,10690064,3.02,1.55,0,.353,.353,.353,0,yt/2);for(let D=0;D<4;D++)Y(p,c,14459728,3.02,1.55,0,.012,.707,.012,D*yt/4);Y(p,c,10380575,3.02,1.55,0,.074,.14,.074,0,0,yt/2),Y(p,c,16366674,2.944,1.55,0,.038,.019,.038,0,0,yt/2),Y(g,w("\u6C37"),16777215,3.018,1.032,0,.16,.076,1,0,-yt/2);for(let D of[-1,1])Y(p,c,12158267,3.11,1.075,.31*D,.02,.023,.02);Y(p,a,6300440,2.94,1.801,.247,.024,.212,.024,0,0,yt/2);for(let D=0;D<8;D++){let V=(D<4?-1:1)*(.689+D%4*.374),X=[15603520,1025480,5676858,15832334][D%4];Y(U,a,X,3.68,.978,V),Y(p,o,16772822,3.68,1.18,V,.095,.127,.095),Y(S,w(["\u82FA","\u30D6\u30EB\u30FC","\u62B9\u8336","\u871C\u67D1"][D%4]),16777215,3.68,1.18,V),Y(p,c,11235632,3.68,1.457,V,.044,.043,.044),j(3.055,.978,V,.44),Y(z,a,14938099,3.055,.977,V);for(let q=0;q<3;q++)H(3.055,1.093+q*.021,V,.134+.009*q,1395331);Y(P,u,14937849,3.055,1.138,V,.142,.164,.142,0,D),Y(P,u,X,3.055,1.231,V,.12,.083,.12,.08,D);for(let q=0;q<87;q++){let Q=r()*yt*2,re=r(),de=.14*Math.sqrt(1-re*re);Y(m,u,re>.45+r()*.23?X:15400959,3.055+de*Pi(Q),1.142+re*.168,V+de*jn(Q),.013,.009,.012)}Y(p,o,16436371,3.126,1.255,V,.006,.345,.006,0,0,-.42)}}if(O===6)for(let D=-6;D<=6;D++){let V=D*.245;Y(p,o,12879683,3.2,1.247,V,.011,.886,.011,0,0,yt/2),Y(p,h,9917993,3.23,1.247,V,.056,.51,.056,0,0,yt/2);for(let X=0;X<14;X++)for(let q=0;q<11;q++){let Q=q*yt*2/11+.035*X+r()*.043;Y(m,l,r()<.094?7811857:r()<.52?15110929:16696386,2.98+X*.038,1.247+.055*jn(Q),V+.055*Pi(Q),.024,.03,.024,yt/2-Q)}j(3.26,1.161,V,.29)}if(O===5)for(let D=0;D<8;D++){let V=(D<4?1:-1)*(.76+D%4*.36);Y(p,o,14724198,3.28,1.41,V,.009,.45,.009);for(let X=0;X<5;X++)Y(P,u,D<4?16166076:11724011,3.28+.025*jn(X+D),1.54+X*.069,V,.143,.157,.151,0,D+X)}if(O===7){let D=jo([[0,0],[.061,0],[.069,.022],[.072,.204],[.061,.253],[.035,.281],[.031,.292],[.056,.329],[.053,.355],[.031,.381],[.03,.437],[0,.437]]);for(let V=-9;V<=9;V++)if(V)for(let X=0;X<2;X++){let q=3.28+X*.21,Q=V*.195;Y(D,a,1412769,q,1.145,Q),Y(p,o,16772562,q,1.337,Q,.075,.095,.075),Y(S,w("\u30E9\u30E0\u30CD"),16777215,q,1.337,Q,.8,.78,.8),Y(p,a,1261971,q,1.572,Q,.048,.047,.048);for(let re of[1.301,1.376,1.51])H(q,re,Q,re>1.4?.052:.076,16643283);for(let re=0;re<6;re++)Y(m,a,9891060,q-.048,1.447+.06*r(),Q+.024*(r()-.5),.006,.009,.006)}}if(O===13){Y(d,c,2186600,3.23,1.09,0,.982,.231,3.78),Y(d,a,2521217,3.23,1.204,0,.95,.03,3.74);for(let D=0;D<20;D++){let V=3+D%2*.43,X=-1.62+Math.floor(D/2)*.35+.1*(D%2);Y(M,a,[16733026,2991583,15575854,2459255,14707884][D%5],V,1.281,X,.165,.184,.165);for(let q=-1;q<=1;q++)Y(y,o,q===0?16773078:16763990,V,1.28+q*.026,X,.166,.166,.166,-yt/2+.08*q,D*.37,.13);Y(y,o,16770492,V,1.512,X,.054,.054,.054,.27,D*.72),Y(p,o,15585434,V,1.481,X,.006,.052,.006)}}if([1,4,5,6,7].includes(O))for(let D of[-1,1]){let X=D*1.893;Y(p,l,4596261,3.832,1.074,X,.068,.2,.068),H(3.832,1.174,X,.068,12486460);for(let q=0;q<18;q++){let Q=q*2.4,re=.05*Math.sqrt(q/18);Y(p,o,14264934,3.832+re*jn(Q),1.192,X+re*Pi(Q),.005,.24+.09*r(),.005,.18*Pi(Q),0,-.18*jn(Q))}}for(let{g:D,m:V,items:X}of se.values()){let q=new gn(D,V,X.length);X.forEach(([Q,re],de)=>{q.setMatrixAt(de,Q),q.setColorAt(de,re)}),q.receiveShadow=!1,te.add(q)}}return B=>{for(let k of E)k.root.visible=Math.abs(B.position.z-k.z)<19&&Math.abs(B.position.x)<13}}var jn,Pi,yt,B0,z0,or,V0=Mt(()=>{Ht();td();Ho();({sin:jn,cos:Pi,PI:yt}=Math),B0={0:["\u91D1\u9B5A\u3059\u304F\u3044","\u51FA\u76EE\u91D1","\u7409\u91D1"],1:["\u304B\u304D\u6C37","\u3044\u3061\u3054","\u5B87\u6CBB\u91D1\u6642"],2:["\u592A\u9F13\u904A\u3073","\u304A\u56C3\u5B50","\u65E9\u6253\u3061"],3:["\u308A\u3093\u3054\u98F4","\u7D05\u7389","\u59EB\u308A\u3093\u3054"],4:["\u305F\u3053\u713C\u304D","\u821F\u76DB\u308A","\u306D\u304E\u3060\u3053"],5:["\u7DBF\u3042\u3081","\u3044\u3061\u3054","\u7A7A\u8272"],6:["\u713C\u304D\u3082\u308D\u3053\u3057","\u7126\u304C\u3057\u91A4\u6CB9","\u30D0\u30BF\u30FC"],7:["\u30E9\u30E0\u30CD","\u51B7\u3048\u3066\u307E\u3059","\u74F6\u30E9\u30E0\u30CD"],12:["\u8F2A\u6295\u3052","\u4E09\u672C\u52DD\u8CA0","\u7279\u8CDE"],13:["\u30E8\u30FC\u30E8\u30FC\u91E3\u308A","\u6C34\u98A8\u8239","\u304A\u597D\u304D\u306A\u8272"],14:["\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB","\u5927\u5F53\u308A","\u666F\u54C1"],15:["\u82B1\u706B\u5408\u308F\u305B","\u83CA\u82B1","\u67F3"],16:["\u5C04\u7684","\u7279\u7B49","\u5927\u5F53\u308A"]},z0=i=>/^(Ringo|Tako|Kibi|Cloud|YoYo|Soda|Kakigori|Taiko|Wata|Cooler|Hanabi)(_|$)/.test(i),or=(i,e,t={})=>new vn({specular:i,shininess:e,...t})});function H0(i,e){let t=l=>document.getElementById(l),n=0,s=-1,r=new N,o=new N,a=new N;return{start(){n=0,s=-1,t("film").hidden=!1,t("credits").hidden=!0},stop(){t("film").hidden=!0},get night(){return Be.smoothstep(n,11,34)},get done(){return n>=54},tick(l,c){n+=c;let h=n,u=0;for(;u<Wc.length-1&&h>=Wc[u][0];)h-=Wc[u++][0];s!==u&&(s=u,u===5&&i(),u===6&&(t("credits").hidden=!1,e()));let[f,d,g,x,m]=Wc[u],p=Math.min(1,h/f),y=.47*p+.53*p*p*(3-2*p);r.fromArray(d).lerp(a.fromArray(g),y),o.fromArray(x).lerp(a.fromArray(m),y),l.position.copy(r),l.lookAt(o);let M=Math.min(h,f-h);t("curtain").style.opacity=u===6?.75+.25*p:u===5?Math.max(0,1-h/.44,p*5-4):1-Be.smoothstep(M,0,.46)}}}var Wc,G0=Mt(()=>{Ht();Wc=[[8,[-29,5.01,30],[-39,5.57,30.6],[-38,4.61,30.6],[-54,6.45,35.6]],[7,[2.1,16.3,52],[-.72,12.48,44.7],[11,13,15],[0,5,13]],[8,[-.34,1.29,16],[.28,1.72,5],[.78,1.92,9],[-.53,2.1,-2]],[6,[.18,2.77,3],[.5,2.64,-5],[2.18,2.95,0],[-.23,3.52,-11]],[7,[.14,13.47,73.87],[-.59,12.76,76.48],[0,12.53,77.76],[.33,13.7,78.7]],[10,[-.55,1.65,-23],[.19,4.3,-26],[0,4.7,-31],[0,24,-45]],[8,[.19,4.3,-26],[.41,5,-26.6],[0,24,-45],[0,24,-45]]]});function ib(i){let t=new Uint8Array(262144),n=Array.from({length:4096},i),s=(a,l)=>n[(a&63)+64*(l&63)],r=a=>a*a*(3-2*a);for(let a=0;a<256;a++)for(let l=0;l<256;l++){let c=l>>2,h=a>>2,u=l%4/4,f=a%4/4,d=s(c,h),g=s(c+1,h),x=s(c,h+1),m=s(c+1,h+1),p=(l+a*256)*4;t[p]=127+504*u*(1-u)*((g-d)*(1-r(f))+(m-x)*r(f)),t[p+1]=127+504*f*(1-f)*((x-d)*(1-r(u))+(m-g)*r(u)),t[p+2]=255*(d+(g-d)*r(u)+(x-d+(d-g-x+m)*r(u))*r(f)),t[p+3]=255}let o=new Qs(t,256,256);return o.wrapS=o.wrapT=on,o.generateMipmaps=!0,o.minFilter=zn,o.magFilter=rn,o.needsUpdate=!0,o}function sb(i,e){let t=i(1024,1024,n=>{n.fillStyle="#39433c",n.fillRect(0,0,1024,1024);let s=["#827961","#61655e","#988778","#9f9781","#5c6667","#495253","#686253","#a99677"];for(let o=0;o<9200;o++){let a=e()*1024,l=e()*1024,c=2+e()**3*(o<8850?12:38),h=c*(.49+.46*e()),u=e()*Math.PI,f=s[Math.floor(e()*s.length)];for(let d of[0,a<50?1024:-1024])for(let g of[0,l<50?1024:-1024]){if(a+d<-c||l+g<-c||a+d>1024+c||l+g>1024+c)continue;n.save(),n.translate(a+d,l+g),n.rotate(u),n.fillStyle="#10141193",n.beginPath(),n.ellipse(1,2,c*1.13,h*1.15,0,0,7),n.fill(),n.scale(c,h);let x=n.createRadialGradient(-.34,-.32,.06,0,0,1);x.addColorStop(0,f),x.addColorStop(.52,f),x.addColorStop(1,"#232c2b"),n.fillStyle=x,n.beginPath(),n.arc(0,0,1,0,7),n.fill(),n.restore()}}let r=n.getImageData(0,0,1024,1024);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*41;for(let l=0;l<3;l++)r.data[o+l]+=a}n.putImageData(r,0,0)});return t.wrapS=t.wrapT=on,t}function X0(i,e,t){let n=[-i/2,-9.2,-7.8,7.8,9.2,i/2],s=new Bt(i,e,n.length-1,t);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=n[o%n.length],l=r.getZ(o);r.setX(o,a),Math.abs(a)<8&&l<0&&r.setZ(o,l*4.55/(e*.5))}return s}function q0(i,e,t,n){let s=859,r=()=>(s=s*16807%2147483647)/2147483647,o=4.04,a=new N(500,0,0),l=new mn(new N(-140,4,27.77),new N(140,4.08,44.23)),c=Xc(i,1,o,l),h={waves:{value:ib(r)},clock:t,dusk:n,boat:{value:a}},u=X0(281,17,48),f=u.attributes.position;for(let m=0;m<f.count;m++)f.setY(m,-1.42+1.09*Be.smoothstep(Math.abs(f.getZ(m)),3,8.45));let d=new Xe(u,new St({uniforms:{...h,gravel:{value:sb(e,r)}},vertexShader:sd,fragmentShader:W0+`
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
   color+=vec3(.49,.16,.032)*exp(-4.9*d)*(.46+stones);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`}));d.position.set(0,o,36),i.add(d);let g=new Xe(X0(280,16.45,2),new St({uniforms:{...h,...c.uniforms},transparent:!0,depthWrite:!0,vertexShader:sd,fragmentShader:W0+`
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
    float arc=sin(55.*wake-clock*5.)*exp(-abs(wake)*8.-d*1.65);
    n+=q/max(.05,d)*(.19*arc+.085*sin(d*39.-clock*3.)*exp(-d*2.9));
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
    radiance+=vec3(.31,.096,.016)*exp(-6.5*d);
    radiance+=vec3(.25,.094,.012)*bright*bright*reflection;
    gl_FragColor=vec4(radiance/max(.001,alpha),alpha);
    #include <colorspace_fragment>
   }`}));g.position.set(0,o,36),g.renderOrder=-5,i.add(g);let x=new Xe(new $t(5.8,5.7,2.9),new _t({color:3683137}));return x.position.set(0,1.46,32.54),x.layers.enable(1),i.add(x),(m,p,y)=>{y.visible?a.copy(y.position):a.set(500,0,0);let M=!y.visible&&Math.abs(p.position.z-36)>13;c.draw(m,p,t.value,M?.1:0)}}function Xc(i,e,t,n){let s=new dn(2,2,{colorSpace:Dt}),r=new Wt,o=new Fe;r.layers.set(e);let a=new N,l=new fe,c=new wi,h=new Qe,u=new Qe,f=new N(0,1,0),d=new Fe,g=new ms,x=new N(1e3,1e3,1e3),m=new pn,p=-1;function y(M,v,P,T){if(v.updateMatrixWorld(),d.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),!g.setFromProjectionMatrix(d).intersectsBox(n)||P-p<T&&x.distanceToSquared(v.position)<.12&&m.angleTo(v.quaternion)<.045)return;x.copy(v.position),m.copy(v.quaternion),p=P,M.getDrawingBufferSize(l);let R=Math.min(.68,(e===3?420:640)/Math.max(l.x,l.y));s.setSize(Math.max(1,Math.round(l.x*R)),Math.max(1,Math.round(l.y*R))),r.position.copy(v.position),r.position.y=t*2-v.position.y,v.getWorldDirection(a).reflect(f),r.up.copy(f).applyQuaternion(v.quaternion).reflect(f),r.lookAt(a.add(r.position)),r.updateMatrixWorld();let C=r.projectionMatrix.copy(v.projectionMatrix),b=C.elements;b[0]*=.87,b[5]*=.87,o.multiplyMatrices(C,r.matrixWorldInverse),c.set(f,-t).applyMatrix4(r.matrixWorldInverse),h.set(...c.normal.toArray(),c.constant),u.set(Math.sign(h.x)/b[0],Math.sign(h.y)/b[5],-1,(1+b[10])/b[14]),h.multiplyScalar(2/h.dot(u)),b[2]=h.x,b[6]=h.y,b[10]=h.z+1,b[14]=h.w,r.projectionMatrixInverse.copy(C).invert();let _=M.getRenderTarget();M.setRenderTarget(s),M.render(i,r),M.setRenderTarget(_)}return{draw:y,uniforms:{mirrorMap:{value:s.texture},projector:{value:o}}}}function Y0(i){let t=new mn(new N(-4.1,12,74.7),new N(4.1,12.06,81)),n=Xc(i,2,12.025,t),s={...n.uniforms,clock:{value:0},wave:{value:12},dusk:{value:0}},r=new Xe(new No(1,90),new St({uniforms:s,vertexShader:sd,transparent:!0,depthWrite:!0,fragmentShader:`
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
   }`}));return r.rotation.x=-Math.PI/2,r.scale.set(4.08,3.11,1),r.position.set(0,12.025,77.86),r.renderOrder=-5,i.add(r),{tick(o,a,l){s.clock.value=o,s.wave.value=a,s.dusk.value=l},reflect(o,a){r.visible=a.position.z>62,r.visible&&n.draw(o,a,s.clock.value,1/24)}}}var W0,sd,qc=Mt(()=>{Ht();W0=`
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
`,sd=`varying vec3 p;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`});function Z0(i,e){let t=Xc(i,3,.006,new mn(new N(-6,0,-31),new N(6,.02,22))),n=new St({uniforms:{...t.uniforms,noiseMap:{value:Ya},stone:{value:e},dusk:Hi},vertexShader:`varying vec3 p;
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
    vec2 st=q*vec2(1.6,3.2)+.012*(n.xy-.5);
    st.x+=.5*mod(floor(st.y),2.);
    vec2 tile=floor(st);
    vec2 sides=fract(st)-.5;
    vec2 edge=.5-abs(sides);
    vec2 lip=sign(sides)*(1.-smoothstep(vec2(.005),vec2(.038,.076),edge));
    vec3 rock=texture2D(noiseMap,q*.041).rgb;
    vec2 tilt=(rock.rg-.5)*.12+(fine.rg-.5)*.19+lip*.24;
    vec3 N=normalize(vec3(tilt.x,1.,tilt.y));
    float bevel=smoothstep(.005,.062,min(edge.x*2.,edge.y));
    float fill=mix(bevel,.94,smoothstep(7.,18.,dist));
    float pool=smoothstep(.34,.63,.71*texture2D(noiseMap,q*.0034).r+.23*n.g+.12*fine.g);
    float wet=mix(.13,.84,pool)*fill;
    vec3 slab=texture2D(stone,q*.2).rgb;
    vec4 clip=projector*vec4(p,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    vec2 slope=(n.xy-.5)*.009+tilt*.063;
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
    // Grazing reflection of the nearest pair of stall lamps.
    vec3 L=vec3((q.x<0.?-2.61:2.61)-q.x,2.12,-lamp.y);
    vec3 H=normalize(normalize(L)+normalize(V));
    float sheen=pow(max(dot(N,H),0.),mix(23.,78.,wet));
    float sunken=1.-.31*smoothstep(.7,.96,rock.b);
    base*=sunken*(.78+.41*rock.g)*(.83+.31*dot(N,normalize(L)));
    vec3 color=base*(1.-wet*.59)+bounce*wet*fresnel;
    color+=vec3(.79,.36,.106)*sheen*attenuation*wet*fill*(1.-smoothstep(16.,22.,abs(q.y)));
    color=mix(color,mix(vec3(.21,.119,.193),vec3(.024,.028,.081),dusk),1.-exp(-dist*dist*.000115));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`}),s=new Xe(new Bt(15,75),n);return s.rotation.x=-Math.PI/2,s.position.set(0,.006,-5),i.add(s),(r,o,a)=>{Math.abs(o.position.x)<19&&t.draw(r,o,a,.072)}}function j0(i,e,t){let n=/^(Hashi|Crossing)/.test(t)&&/^(Deck|Cedar)/.test(e),s=/Cedar|Cypress|Hinoki|Benigara|Shu|Deck|Urushi/.test(e),r=/Washi|Beni$|Shoji/.test(e),o=/Granite|Andesite|Ibushi|Kawara|Slope/.test(e),a=/Noren|Aizome|Akane/.test(e);if(!(s||r||o||a))return;let l=t.startsWith("Chochin");i.customProgramCacheKey=()=>[s,r,o,a,l,n].join("-"),i.onBeforeCompile=c=>{Object.assign(c.uniforms,{noiseMap:{value:Ya},clock:Vn,dusk:Hi}),c.vertexShader=`varying vec3 wp,localP,faceAxis; uniform float clock;
`+c.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 center=instanceMatrix[3].xyz;
   float wind=sin(clock*1.3+center.z*.4+center.x*.69)+.4*sin(clock*2.3+center.x);
   ${l?"transformed.x+=wind*.058*(.44-position.y);":""}
   ${a?"transformed.z+=sin(position.x*5.+clock*2.+center.z)*.017*wind;":""}
   localP=position;faceAxis=abs(normal);
   wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `),c.fragmentShader=`varying vec3 wp,localP,faceAxis;uniform sampler2D noiseMap;uniform float dusk,clock;
`+c.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 u=vec2(localP.x+localP.z*.61,localP.y+localP.z*.87);
   vec3 n=texture2D(noiseMap,u*.042).rgb;
   vec3 f=texture2D(noiseMap,u*.38).rgb;
   float relief=0.;
   ${s?`
    vec2 board=${n?"localP.xz":"faceAxis.y>.6?localP.xz:vec2(localP.y,localP.x+localP.z)"};
    vec3 ring=texture2D(noiseMap,board*vec2(.003,.046)).rgb;
    float phase=board.y*414.+ring.r*5.+2.2*sin(board.x*4.6+ring.b);
    float keep=1.-smoothstep(.8,4.,fwidth(phase));
    float fiber=sin(phase)*keep;
    float late=smoothstep(.6,.98,ring.g+.09*fiber);
    relief=.001*(.17*fiber+.95*ring.g+.32*f.b);
    diffuseColor.rgb*=.82+.12*fiber+.38*(ring.b-.35)+.12*f.g;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.155,.085,.05),.28*late);
    ${n?`
     float boardID=floor(localP.z*5.+.5);
     float value=texture2D(noiseMap,vec2(boardID*.163,.47)).r;
     float edge=abs(fract(localP.z*5.+.5)-.5);
     float wear=smoothstep(.437,.49,edge);
     relief-=.0015*wear;
     diffuseColor.rgb*=vec3(.72,.79,.89)*(.76+.43*value)*(1.-.37*wear);
    `:""}
   `:""}
   ${o?`
    vec3 chips=texture2D(noiseMap,wp.xz*.12+wp.y*.039).rgb;
    float pits=smoothstep(.66,.89,chips.g*.74+f.b*.26);
    relief=.002*(.48*n.b+.41*chips.r+.2*f.b-.43*pits);
    diffuseColor.rgb*=(.65+.41*n.r+.28*f.b)*(1.-.4*pits);
   `:""}
   ${a?"diffuseColor.rgb*=.85+.22*f.g+.065*sin(u.x*620.)*(1.-smoothstep(1.,4.,fwidth(u.x*620.)));":""}
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   ${s||o?`
    // Surface gradient in view space, independent of each mesh's UV scale.
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 a=cross(dy,normal),b=cross(normal,dx);
    float det=dot(dx,a);
    vec3 gradient=(dFdx(relief)*a+dFdy(relief)*b)*sign(det)/max(abs(det),1.e-8);
    normal=normalize(normal-clamp(gradient,vec3(-.35),vec3(.35)));
   `:""}
  `).replace("#include <opaque_fragment>",`
   ${r?`
    float paper=.82+.15*f.x+.11*n.y;
    ${l?"paper*=.59+.58*exp(-43.*localP.y*localP.y);":""}
    float pulse=.97+.024*sin(clock*3.+wp.x)+.015*sin(clock*6.+wp.z);
    outgoingLight*=paper*pulse*vec3(.91,.76,.62);
    ${l?`
     float through=max(.0,dot(normal,normalize(vViewPosition)));
     float core=pow(through,2.)*exp(-57.*localP.y*localP.y);
     outgoingLight*=.45+.57*through+.25*core;
     outgoingLight+=vec3(.49,.225,.064)*core;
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
    float rim=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
    ${n?`
     vec3 delta=vec3(round(wp.x/3.)*3.-wp.x,1.76,36.+sign(wp.z-36.)*2.74-wp.z);
     vec3 H=normalize(mat3(viewMatrix)*normalize(delta)+normalize(vViewPosition));
     float spec=pow(max(dot(normal,H),0.),42.);
     outgoingLight+=vec3(.29,.126,.043)*spec*(.34+n.b);
    `:""}
    outgoingLight+=vec3(.056,.041,.046)*rim*(.4+n.r);
   `}
   #include <opaque_fragment>
  `)}}var Ya,K0=Mt(()=>{Ht();Ho();qc();Ya=In.clone();Ya.generateMipmaps=!0;Ya.minFilter=zn;Ya.needsUpdate=!0});function rd(){return Yc||(Yc=fetch("score.wav?v=3").then(i=>{if(!i.ok)throw Error("score "+i.status);return i.arrayBuffer()}).catch(i=>{console.warn(i),Yc=null})),Yc}function Za(i,e,t,n,s,r=1){let o=Kt.createBufferSource(),a=Kt.createGain();o.buffer=As,o.playbackRate.value=r,o.connect(a),a.gain.value=t;let l=a;if(s){let c=Kt.createPanner();c.panningModel="equalpower",c.distanceModel="inverse",c.refDistance=3,c.setPosition(...s),a.connect(c),l=c}return l.connect(qi),n?(o.loop=!0,o.loopStart=i,o.loopEnd=i+e,o.start(0,i)):o.start(0,i,e),a.gain}async function Q0(i,e){Kt=i,qi=Kt.createGain(),qi.gain.value=e?1:0;let t=Kt.createDynamicsCompressor();qi.connect(t).connect(Kt.destination);try{let n=await rd();if(!n)return;As=await Kt.decodeAudioData(n),J0=Za(0,32,.36,!0),Zc=Kt.createGain();let s=qi;Zc.connect(s),qi=Zc,Za(32,8,.095,!0);for(let[r,o,a,l,c]of[[40,-6,4,35,.32],[40,-31,4,30,.42],[40,11,4,37,.34],[40,-6,1,-24,.23],[48,5,13,73,.16],[48,-6,10,47,.1],[48,7,1,-21,.074],[56,22,7,36,.52],[56,-3,1,-10,.17],[64,3,1,0,.16],[64,-3,1,6,.18],[64,3,1,-12,.14]])Za(r,8,c,!0,[o,a,l],r===56?1:1+.004*o);qi=s}catch(n){console.warn("\u97F3\u306E\u8AAD\u307F\u8FBC\u307F",n)}}function eg(i){qi?.gain.setTargetAtTime(i?1:0,Kt.currentTime,.025)}function tg(i,e){if(!As)return;let t=i.position,n=i.matrixWorld.elements,s=Kt.listener,r=Kt.currentTime;s.setPosition(t.x,t.y,t.z),s.setOrientation(-n[8],-n[9],-n[10],n[4],n[5],n[6]),Zc.gain.setTargetAtTime(e?.24:1,r,.2),J0.setTargetAtTime(r<$0?.035:e?.16:.36,r,.4)}function ng(i){As&&Za(i.z>34&&i.z<38?72:73,.38,.115,!1,[i.x+(rb++%2?.16:-.16),i.y,i.z],.9+Math.random()*.19)}function od(){As&&($0=Kt.currentTime+8,Za(74,8,.48,!1))}function ig(i,e,t,n){if(!As||document.hidden||t<=0)return;let s=Kt.createBufferSource(),r=Kt.createGain(),o=Kt.currentTime;s.buffer=As,s.loop=!0,s.loopStart=82,s.loopEnd=83,s.playbackRate.setValueAtTime(i/440,o),s.playbackRate.exponentialRampToValueAtTime(n/440,o+e),r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(t,o+.01),r.gain.exponentialRampToValueAtTime(1e-4,o+e),s.connect(r).connect(qi),s.start(o,82),s.stop(o+e)}function sg(i,e){if(!As||document.hidden)return;let t=Kt.createBufferSource(),n=Kt.createGain(),s=Kt.createPanner();t.buffer=As,t.playbackRate.value=.91+Math.random()*.17,s.setPosition(i.x,i.y,i.z),s.refDistance=31,n.gain.value=.57,t.connect(n).connect(s).connect(qi),t.start(Kt.currentTime+e/343,83,3)}var Kt,As,qi,J0,Zc,Yc,$0,rb,ad=Mt(()=>{rb=0});function rg(i,e,t,n){let s=Y0(i),r=e(64,64,R=>{let C=R.createRadialGradient(32,32,0,32,32,32);for(let[b,_]of[[0,"#ffffde"],[.09,"#ffffa8"],[.22,"#caff7380"],[1,"#99ff5000"]])C.addColorStop(b,_);R.fillStyle=C,R.fillRect(0,0,64,64)}),o=new $e,a=new Float32Array(468);o.setAttribute("position",new Ot(a,3));let l=new ki(o,new vs({map:r,transparent:!0,size:.235,blending:Yn,depthWrite:!1}));l.layers.enable(2),l.frustumCulled=!1,i.add(l);let c=[61,67.2,73.4],h=[1175,1397,1760],u=new st,f=27;function d(R,C){let b=new gn(R,C,f);return b.frustumCulled=!1,i.add(b),b}let g=d(new xn(.123,16,10,0,cd*2,0,2.05),new vn({shininess:96,transparent:!0,opacity:.76,side:lt,emissive:3285287})),x=d(new $t(.099,.345,.006),new ht),m=d(new Nn(.005,.005,1,6),new ht({color:15848609}));for(let R=0;R<f;R++){let C=new ve([10286847,16746102,16772524,10004991,10878936][R%5]);g.setColorAt(R,C),x.setColorAt(R,C)}for(let R=0;R<8;R++)for(let C of[-1,1])t(Ts(60+R*2)+1.76*C,12.59,60+R*2,1.72);let p=10,y=50,M=0,v=0,P=[-5,-5,-5];function T(R){let C=h[R];n(C,1.52,.052,C*.998),n(C*2.68,.38,.009),P[R]=M}return{reflect:s.reflect,call(){p>3&&(p=0,v=0,T(2))},follow(R,C){if(p>=8||C.z<72.1)return!1;let b=Hn(cd*p/8)**2;return R.position.set(C.x+.36*Hn(p*.75),13.56+.45*b,C.z-.45),R.lookAt(0,12.76+2.9*b,77.86),!0},stop(){p=10},tick(R,C,b){M+=R;let _=M;if(C.z<49){y=C.z;return}p+=R,p<3&&C.z>71&&p>.41*(v+1)&&v<4&&T([1,0,1,2][v++]),s.tick(_,p,b);for(let S=0;S<3;S++){Math.abs(C.z-y)<1&&y<c[S]!=C.z<c[S]&&_-P[S]>.54&&T(S);let E=.19+.47*Math.exp(-1.7*(_-P[S]));for(let L=-4;L<=4;L++){let z=S*9+L+4,U=Ts(c[S])+L*.333,B=c[S],k=14.76-.12*ld(L*2+S),O=E*Hn(3*_+.58*L+S);u.position.set(U,k,B),u.rotation.set(O,0,0),u.scale.setScalar(1),u.updateMatrix(),g.setMatrixAt(z,u.matrix),u.position.set(U,k-.35*ld(O),B-.35*Hn(O)),u.rotation.set(O,.83*Hn(2*_+z),0),u.updateMatrix(),x.setMatrixAt(z,u.matrix),u.position.set(U,(15.07+k-.19)/2,B),u.rotation.set(0,0,0),u.scale.y=15.07-k+.19,u.updateMatrix(),m.setMatrixAt(z,u.matrix)}}for(let S of[g,x,m])S.instanceMatrix.needsUpdate=!0;y=C.z;let w=p<8?Hn(cd*p/8)**2:0;for(let S=0;S<156;S++){let E=S*2.4+_*(S%2?.37:-.45)*(1+.36*Hn(S))+w*2.4,L=.36+3.15*(S*67%157)/157,z=60+S%15;a[3*S]=S<100?L*ld(E):Ts(z)+(S%2?1:-1)*(1.75+.9*Hn(E)),a[3*S+1]=12.28+.7*(1+Hn(E*2+S)+.19*Hn(S*43+_*2.5))+w*(S<100?3+Hn(E):0),a[3*S+2]=S<100?77.82+L*.78*Hn(E):z+Hn(E)}o.attributes.position.needsUpdate=!0,l.material.opacity=.61+.29*b+.1*Hn(_*2)}}}var Hn,ld,cd,DS,og=Mt(()=>{qc();Ht();Yo();({sin:Hn,cos:ld,PI:cd,hypot:DS}=Math)});function ag(i,e,t){let n=yn("compose"),s=yn("print"),r=yn("message"),o=null,a=!1,l="",c=null;function h(){l&&URL.revokeObjectURL(l),l="",yn("shot").removeAttribute("src")}function u(){a||s.open||n.open||(t(),a=!0)}yn("take").onclick=yn("riverShot").onclick=u,yn("dismissShot").onclick=()=>s.close(),s.onclose=()=>{h(),t()},yn("cancelWish").onclick=()=>n.close(),n.onclose=()=>{r.value="",r.oninput(),o=null,t()};for(let f of n.querySelectorAll("[data-preset]"))f.onclick=()=>{r.value=f.textContent,r.dispatchEvent(new Event("input"))};return r.oninput=()=>{yn("previewText").textContent=Array.from(r.value.trim()).slice(0,12).join("")||"\u307E\u305F\u6765\u5E74\u3082"},yn("sendWish").onclick=()=>{let f=o,d=yn("previewText").textContent;n.close(),f?.(d)},{compose(f,d){t(),o=d,yn("wishHeading").textContent=f?"\u706F\u7C60\u306B\u9858\u3044\u3092":"\u7D75\u99AC\u306B\u9858\u3044\u3092",yn("sendWish").textContent=f?"\u5DDD\u3078\u6D41\u3059":"\u5949\u7D0D\u3059\u308B",r.value="",r.oninput(),n.showModal()},get busy(){return s.open||n.open||a},requestShot:u,afterRender(f){!a||c||(c=!0,e(630,.08,.05,225),i.toBlob(d=>{a=!1,c=null,d&&(h(),l=URL.createObjectURL(d),yn("shot").src=l,yn("saveShot").href=l,yn("saveShot").download="\u3046\u308A\u307C\u3046\u590F\u307E\u3064\u308A-"+f+"-"+Date.now()+".jpg",yn("shotTitle").textContent="\u3046\u308A\u307C\u3046\u590F\u307E\u3064\u308A\u3000\uFF0F\u3000"+f,s.showModal())},"image/jpeg",.95))}}}var yn,lg=Mt(()=>{yn=i=>document.getElementById(i)});function cg(i,e,t){let n=new ft;i.add(n),n.visible=!1;let s=new Ci(.319,.022,7,32),r=new gc(.181,0),o=new ht({color:16763714,fog:!1}),a=new ht({color:16776151,fog:!1}),l=ja.map((R,C)=>{let b=new ft,_=45.6-C*4;b.position.set(R*1.49,Xi(_)+1.06,_),b.add(new Xe(s,o),new Xe(r,a));let w=new gs(e);return w.scale.setScalar(2.75),b.add(w),n.add(b),b}),c="off",h=0,u=0,f=0,d=0,g=0,x=0,m=0,p=0,y=0;function M(R){h=Math.max(-1,Math.min(1,h+R))}Gt("left").onpointerdown=()=>M(-1),Gt("right").onpointerdown=()=>M(1),addEventListener("keydown",R=>{c!=="running"||R.repeat||(["ArrowLeft","KeyA"].includes(R.code)&&M(-1),["ArrowRight","KeyD"].includes(R.code)&&M(1),R.code==="Escape"&&Gt("stop").click())});function v(){c="running",n.visible=!0;for(let R of l)R.visible=!0;x=h=u=f=m=d=p=0,g=2.5,Gt("guide").hidden=!0,Gt("race").hidden=!1,Gt("result").hidden=!0,Gt("feedback").textContent="",Gt("raceStats").textContent="\u5DE6\u53F3\u306B\u79FB\u52D5\u3057\u3066\u3001\u91D1\u306E\u706F\u308A\u3092\u96C6\u3081\u3088\u3046";try{y=Number(localStorage.yoiBestRun)||0}catch{}}function P(){c="off",n.visible=!1,Gt("race").hidden=Gt("result").hidden=!0}function T(R,C){if(c!=="running")return 0;if(g>0){let S=Math.ceil(g);return g-=C,S!==Math.ceil(g)&&t(490,.18,.08),Gt("feedback").textContent=Math.ceil(g)||"\u51FA\u767A",0}p+=C;let b=3.77+x*.108;R.x+=(1.49*h-R.x)*(1-Math.exp(-C*13)),R.z-=b*C,R.y=Xi(R.z),p>.47&&x===0&&(Gt("feedback").textContent="");for(let S=x;S<l.length;S++){let E=l[S];E.children[1].rotation.y=p*4+S,E.position.y=Xi(E.position.z)+1.15+.092*Math.sin(5*p+S)}let _=Gt("guide");_.hidden=x>=ja.length,_.hidden||(_.textContent=ja[x]<h?"\u25C0\u3000\u5DE6\u3078":ja[x]>h?"\u53F3\u3078\u3000\u25B6":"\u25C6\u3000\u76F4\u9032",_.style.left=50+ja[x]*20+"%");let w=l[x];if(w&&R.z<=w.position.z+.17){let S=Math.abs(R.x-w.position.x)<.76;if(w.visible=!1,x++,S){d=Math.max(d,++f),m++;let E=100+10*f;u+=E,t(392*2**([0,2,4,7,9,12,14,16][(f-1)%8]/12),.42,.12),Gt("feedback").textContent="\uFF0B"+E+"\u3000"+f+" \u9023"}else f=0,t(170,.21,.08,98),Gt("feedback").textContent="\u60DC\u3057\u3044\uFF01";Gt("feedback").animate([{opacity:1,transform:"translateY(4px)"},{opacity:0,transform:"translateY(-22px)"}],{duration:600,fill:"forwards"})}if(Gt("raceStats").textContent="\u706F\u308A\u3000"+m+" / 18\u3000\u3000"+u+" \u70B9",R.z<-25.7){if(c="done",Gt("result").hidden=!1,Gt("race").hidden=!0,u>y)try{localStorage.yoiBestRun=u}catch{}return Gt("headline").textContent=m===18?"\u5341\u516B\u706F\u3001\u6E80\u958B":m>=12?"\u706F\u308A\u304C\u5C4A\u3044\u305F":"\u795E\u793E\u306B\u5230\u7740",Gt("rating").textContent=m+" / 18 \u706F\u3000\u30FB\u3000\u6700\u9577 "+d+" \u9023\u3000\u30FB\u3000"+u+" \u70B9",Gt("record").textContent=(u>y?"\u81EA\u5DF1\u65B0\u8A18\u9332\u3000":"\u6700\u9AD8\u8A18\u9332\u3000")+Math.max(u,y)+" \u70B9",t(523,1,.12,1046),0}return b}return{start:v,stop:P,update:T,get active(){return c!=="off"},get done(){return c==="done"}}}var Gt,ja,hg=Mt(()=>{Ht();Yo();Gt=i=>document.getElementById(i),ja=[0,-1,-1,0,1,0,-1,0,1,1,0,-1,-1,0,1,0,-1,0]});function ug(i){let e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),t=S0(e),n=e?null:new dn(1,1,{colorSpace:Dt,depthBuffer:!1}),s=new dn(1,1,e?{type:ws}:{colorSpace:Dt});s.depthTexture=new Po(1,1,ps);let r=new dn(1,1,{depthBuffer:!1}),o=r.clone(),a=new Lo,l=new Js(-1,1,1,-1,0,1),c=new Xe(new Bt(2,2));c.frustumCulled=!1,a.add(c);let h=new fe,u={offset:{value:new fe},previous:{value:new Fe},history:{value:null},steady:{value:!1},shutter:{value:0},depthMap:{value:s.depthTexture},inv:{value:new Fe},cam:{value:new N},mist:{value:In},clock:Vn,dusk:Hi,lamps:{value:Array.from({length:6},()=>new N)},frame:{value:s.texture},glow:{value:r.texture},stepSize:{value:new fe}},f=y=>new St({uniforms:u,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame,glow; uniform vec2 stepSize; varying vec2 v;
`+y}),d=f(w0),g=f(`void main(){
  vec3 c=vec3(0.);
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){
    vec3 p=texture2D(frame,v+vec2(float(i),float(j))*stepSize).rgb;
    c+=min(max(p-.43,0.),vec3(2.8))*.04;
  }
  gl_FragColor=vec4(c,1.);
 }`),x=f(`void main(){
  vec3 c=texture2D(glow,v).rgb*.2;
  for(int i=1;i<=4;i++){
   vec2 delta=stepSize*float(i);
   c+=(texture2D(glow,v+delta).rgb+texture2D(glow,v-delta).rgb)*(.16-.024*float(i));
  }
  gl_FragColor=vec4(c,1.);
 }`),m=f(`
 uniform vec2 offset;
 uniform mat4 inv;
 uniform vec3 cam,lamps[6];
 uniform sampler2D depthMap,mist;
 uniform float clock,dusk;
 float metres(vec2 uv){
   return .047/(1.-texture2D(depthMap,uv-offset).x*(1.-.047/235.));
 }
 void main(){
  float depth=metres(v);
  vec4 p=inv*vec4(v*2.-1.,texture2D(depthMap,v-offset).x*2.-1.,1.);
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
   haze+=mix(vec3(.225,.238,.265),vec3(.054,.067,.155),dusk)*band*density;
  }
  color+=haze*.00138*path;
  color+=texture2D(glow,v).rgb*vec3(.44,.37,.31);
  // Filmic shoulder, cool shadows and fine luma grain.
  float luma=dot(color,vec3(.2126,.7152,.0722));
  color=mix(vec3(luma),color,.84);
  color*=mix(vec3(.76,.91,1.05),vec3(1.04,1.,.94),smoothstep(.013,.28,luma));
  // Compress the highlights continuously, retaining colour in bright paper.
  color=max(color,vec3(0.));
  color=color*(1.16+.34*color)/(1.+.83*color+.38*color*color);
  color+=.034*smoothstep(.65,1.,color);
  color+=vec3(.0012,.0023,.0045)*exp(-6.*color);
  color*=1.-.48*dot(v-.5,v-.5);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))+fract(clock*.034)))-.5;
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=grain*.008;
 }`);function p(y,M){c.material=y,i.setRenderTarget(M),i.render(a,l)}return function(M,v,P){i.getDrawingBufferSize(h);let T=h.x,R=h.y;s.setSize(T,R),r.setSize(Math.ceil(T/5),Math.ceil(R/5)),o.setSize(r.width,r.height);let C=t.begin(v,T,R,P),b=C.write||n;b.setSize(T,R);let _=v.projectionMatrix,w=_.elements,S=w[8],E=w[9];w[8]+=C.x,w[9]+=C.y,v.projectionMatrixInverse.copy(_).invert(),i.setRenderTarget(s),i.render(M,v),u.offset.value.set(C.x*.5,C.y*.5),u.previous.value.copy(C.previous),u.history.value=C.read?.texture||s.texture,u.steady.value=C.steady,u.shutter.value=Math.min(.31,.005/Math.max(P,.001)),w[8]=S,w[9]=E,v.projectionMatrixInverse.copy(_).invert(),u.inv.value.multiplyMatrices(v.matrixWorld,v.projectionMatrixInverse),t.commit(v),u.stepSize.value.set(1/T,1/R),u.frame.value=s.texture,p(d,b),u.frame.value=b.texture,p(g,r),u.stepSize.value.set(.97/r.width,0),u.glow.value=r.texture,p(x,o),u.stepSize.value.set(0,.97/r.height),u.glow.value=o.texture,p(x,r),u.cam.value.copy(v.position),u.stepSize.value.set(1/T,1/R);let L=Math.round((v.position.z+20)/7),z=-20+7*Math.min(6,Math.max(0,L));for(let U=0;U<6;U++){let B=(U%3-1)*1.7;u.lamps.value[U].set(B,3.59+B*B*.04,z+(U<3?0:z===-20?7:-7))}u.glow.value=r.texture,p(m,null)}}var fg=Mt(()=>{qf();Ho();Ht()});function dg(i,e,t,n,s){let r={value:0},o={value:0},a=Gc(i),l=q0(i,e,r,o),c=e(128,128,w=>{let S=w.createRadialGradient(64,64,0,64,64,64);for(let[L,z]of[[0,"#ffebaf"],[.28,"#ff762577"],[1,"#f5280000"]])S.addColorStop(L,z);w.fillStyle=S,w.fillRect(0,0,128,128);let E=w.createLinearGradient(0,63,0,77);E.addColorStop(0,"#ffffff"),E.addColorStop(1,"#ffffff00"),w.globalCompositeOperation="destination-in",w.fillStyle=E,w.fillRect(0,0,128,128)}),h=Array.from({length:62},(w,S)=>{let E=(Math.floor(S/2)+.14+.72*t())*4-62,L=36+(S%2?1:-1)*(3.35+t()*(S%2?4.13:1.16));return{x:E,z:L,speed:S%2?.39:.34,size:.46+.09*t()}}),u=[],f=new st,d=new pn,g=new N;function x(w,S,E,L,z,U,B=!1){let k=new ht({color:U,side:lt});B&&Object.assign(k,{map:c,transparent:!0,depthWrite:!1,opacity:.27,blending:Yn});let O=new gn(w,k,h.length);return B||O.layers.enable(1),O.frustumCulled=!1,i.add(O),u.push({mesh:O,y:S,w:E,h:L,d:z,halo:B}),O}x(n,0,.57,.06,.57,6435362);let m=x(n,.26,.344,.47,.344,16777215),p=[16769960,16748641,16762990].map(w=>new ve(w));m.material.map=e(128,128,w=>{let S=w.createRadialGradient(64,72,8,64,72,85);S.addColorStop(0,"#ffffff"),S.addColorStop(.65,"#fff0cf"),S.addColorStop(1,"#bf8056"),w.fillStyle=S,w.fillRect(0,0,128,128),w.lineWidth=8,w.strokeStyle="#733021",w.strokeRect(0,0,128,128),w.lineWidth=2,w.strokeStyle="#c47737",w.strokeRect(10,10,108,108),w.fillStyle="#b54a2c";for(let E=0;E<5;E++)w.save(),w.translate(64,64),w.rotate(E*2*Ko/5),w.beginPath(),w.ellipse(0,-18,8,13,0,0,2*Ko),w.fill(),w.restore()}),x(n,.508,.405,.028,.405,8206370),x(s,.24,1.7,1.7,1,16777215,!0);let y=new ve,M=new ft;i.add(M),M.visible=!1,M.scale.setScalar(.36);function v(w,S,E,L,z,U,B){let k=new Xe(n,new ht({color:B}));M.add(k),k.position.set(w,S,E),k.scale.set(L,z,U)}v(0,0,0,.9,.063,.9,6628389),v(0,.04,0,.849,.029,.849,13337663);for(let w of[-1,1])v(0,.83,w*.334,.723,.043,.047,6628389),v(w*.334,.83,0,.047,.043,.623,6628389),v(0,.851,w*.316,.65,.009,.012,14786635),v(w*.316,.851,0,.012,.009,.622,14786635);let P=new Xe(s,new ht({map:e(128,128,w=>{let S=w.createRadialGradient(64,64,4,64,64,74);S.addColorStop(0,"#ffedaf"),S.addColorStop(.68,"#ffb44f"),S.addColorStop(1,"#b95226"),w.fillStyle=S,w.fillRect(0,0,128,128),w.fillStyle="#88391288",w.fillRect(0,61,128,6),w.fillRect(61,0,6,128)})}));P.position.y=.812,P.scale.set(.63,.63,1),P.rotation.x=-Ko/2,M.add(P);for(let w of[-1,1])for(let S of[-1,1])v(w*.32,.43,S*.32,.026,.81,.026,7743523);let T,R=e(512,640,w=>T=w),C=new ht({map:R});for(let w=0;w<4;w++){let S=new Xe(s,C);S.scale.set(.634,.761,1),S.rotation.y=w*Ko/2,S.position.set(.319*Kn(w*Ko/2),.436,.319*jc(w*Ko/2)),M.add(S)}M.traverse(w=>w.layers.enable(1));let b=new gs(new $s({map:c,transparent:!0,opacity:.16,depthWrite:!1,blending:Yn}));b.position.set(0,.43,0),b.scale.setScalar(2.8),M.add(b);let _=0;return{reflect(w,S){l(w,S,M)},launch(w){_=0;let S=T,E=S.createRadialGradient(256,326,0,256,326,421);E.addColorStop(0,"#fffcd6"),E.addColorStop(.62,"#ffdc85"),E.addColorStop(1,"#f48143"),S.fillStyle=E,S.fillRect(0,0,512,640);for(let B=0;B<4400;B++){let k=B*157.315%512,O=B*43.827%640;S.strokeStyle=B%3?"#85411d19":"#ffffff48",S.beginPath(),S.moveTo(k,O),S.lineTo(k+5*jc(B),O+8*Kn(B*7)),S.stroke()}S.strokeStyle="#b24a29",S.lineWidth=4,S.strokeRect(20,22,472,596),S.strokeRect(29,31,454,578),S.fillStyle="#862728",S.textAlign="center",S.textBaseline="middle",S.font="bold 35px serif",S.fillText("\u273F\u3000\u3046\u308A\u307C\u3046\u590F\u307E\u3064\u308A\u3000\u273F",256,87);let L=Array.from(w),z=Math.ceil(L.length/2),U=L.length<=6?[L]:[L.slice(0,z),L.slice(z)];S.font="bold 73px serif",S.fillStyle="#2b1017",U.forEach((B,k)=>B.forEach((O,te)=>S.fillText(O,U.length===1?256:334-k*156,353+(te-(B.length-1)/2)*79,83))),R.needsUpdate=!0,M.visible=!0},get finished(){return _>43},watch(w){let S=Be.smoothstep(_,1.25,11),E=M.position;w.position.set(E.x+1.46+S*2.47,4.67+S*1.1,E.z+.39+S*.37),w.lookAt(E.x-S*2.6,4.23+.68*S,E.z)},tick(w,S,E,L){r.value=w,o.value=L,a(w),h.forEach((z,U)=>{z.x-=E*z.speed,z.x<-62&&(z.x+=124);let B=z.z+Math.max(0,32.06-z.z)*(1-Be.smoothstep(Math.abs(z.x),9.5,15)),k=4.04+.013*z.size+.005*Kn(1.9*w+U);f.rotation.set(.027*Kn(w+U),U+.28*Kn(w*.36+U),.024*jc(w+U)),d.copy(f.quaternion),m.setColorAt(U,y.copy(p[U%3]).multiplyScalar(.94+.048*Kn(7*w+U)+.03*Kn(11*w+3*U)));for(let{mesh:O,y:te,w:se,h:Y,d:$,halo:H}of u)g.set(0,te*z.size,0).applyQuaternion(d),f.position.set(z.x,k,B).add(g),f.scale.set(se,Y,$).multiplyScalar(z.size),H?f.quaternion.copy(S.quaternion):f.quaternion.copy(d),f.updateMatrix(),O.setMatrixAt(U,f.matrix)}),m.instanceColor.needsUpdate=!0;for(let z of u)z.mesh.instanceMatrix.needsUpdate=!0;if(M.visible){_+=E,M.position.set(-23-_*.6,4.044+.004*Kn(2*w),29.39+.12*Kn(.45*_)),M.rotation.set(.027*Kn(w*1.4),1.19+.104*Kn(.72*_),.033*jc(w));let z=.96+.032*Kn(8*w)+.025*Kn(13.7*w);C.color.setRGB(z,z*.98,z*.94),b.material.opacity=.15*z,_>43&&(M.visible=!1)}}}}var Kn,jc,Ko,pg=Mt(()=>{ed();qc();Ht();({sin:Kn,cos:jc,PI:Ko}=Math)});function mg({world:i,texture:e,gradient:t,rand:n,box:s,shape:r,ball:o,pole:a,cube:l,lit:c,glow:h,flat:u}){let f=A0(i),d=[];for(let w=0;w<4;w++){let S=e(384,256,(E,L,z)=>{E.fillStyle=["#512c37","#462438","#332036","#312139"][w],E.fillRect(0,0,L,z);for(let B=0;B<L;B+=16)E.fillStyle="#1c1829",E.fillRect(B,0,3,z);for(let B of[23,146])for(let k=0;k<6;k++){let O=k*61+11;E.fillStyle="#160e1f",E.fillRect(O,B,61,91),U(E,O,B)}function U(B,k,O){let te=B.createLinearGradient(k,O,k,O+88);n()<.33?(te.addColorStop(0,"#312135"),te.addColorStop(1,"#654047")):(te.addColorStop(0,"#de6434"),te.addColorStop(.68,"#ffc467"),te.addColorStop(1,"#a64821")),B.fillStyle=te,B.fillRect(k+3,O+6,55,74),B.fillStyle="#331c2a";for(let se=1;se<4;se++)B.fillRect(k+se*14,O,2,84);for(let se of[20,53])B.fillRect(k,O+se,60,3)}});d.push(new ht({map:S}))}let g=new _t({map:e(128,128,w=>{w.fillStyle="#aaa4b5",w.fillRect(0,0,128,128);for(let S=0;S<16;S++)w.fillStyle="#594968",w.fillRect(S*8,0,3,128),w.fillStyle="#d0c8df",w.fillRect(S*8+3,0,1,128)})});function x(w,S,E,L,z,U){r(l,d[Math.floor(n()*4)],16777215,w,E+U/2,S,L,U,z);for(let B of[-1,1])r(l,g,4668502,w,E+U+.42,S+B*z*.258,L+1,.23,z*.63,B*.38),s(2629172,w,E+U*.5,S+B*z*.49,L+.38,.16,.74,B*.19);s(2564924,w,E+U+.58+z*.094,S,L+1.14,.23,.29)}for(let w=-112;w<=112;w+=7)for(let S=-103;S<112;S+=7){if(Jc(w)<12&&S>-41&&S<66||S>25&&S<47||Jc(w)<25&&S>13&&S<24||Jc(w)<11&&S>49)continue;let E=S>47?6+n()*4:0;x(w+n()*.66,S+n(),E,4.4+n()*1.7,4+n()*1.54,3+n()*5)}for(let w of[-1,1])for(let S=-4;S<=4;S++)for(let E of[-1,1])r(l,g,4076620,w*8.14+E*1.4,6.31,S*6,3.13,.21,6.01,0,0,-E*.35);s(1317422,0,-.26,0,310,.42,310),s(1645613,0,2.86,78,300,6.15,69);let[m,p]=E0(),y=new _t,M=new mc(1,1);function v(w,S,E,L){let U=n()>.86?[9846322,12275761,12873527]:[1061182,1524545,2185293];a(3350312,w,S+L*.33,E,L*.027,L*.68);let B=Jc(w)<14&&E>20;for(let k=0;k<(B?9:5);k++){let O=2.399*k,te=k?(.08+n()*.216)*L:0,se=w+te*Jo(O),Y=E+te*Kc(O),$=S+L*.84-te*.71+n()*.1*L,H=(.196+n()*.12)*L;if(r(M,y,U[k%3],se,$,Y,H*.76,H*.48,H*.68,.2*Jo(k),O,.14*Kc(k)),B){let j=$-S-L*.32;r(l,y,4794680,(w+se)/2,S+L*.32+j*.5,(E+Y)/2,.088,Math.hypot(te,j),.091,Math.atan2(te,j),O);for(let W=0;W<6;W++){let D=n()*6.28;r(m,p,U[(W+k)%3],se+Kc(D)*H*.77,$+Jo(D*4)*H*.34,Y+Jo(D)*H*.78,H*.65,H*.56,H*.63,0,D)}}}}for(let w of[-1,1]){for(let S=0;S<92;S++){let E=n()*98-55,L=w*(10+n()*64);E>25||E>10&&w>0&&L<21||v(L,0,E,3+n()*6)}for(let S=0;S<31;S++)v(w*(4+n()*6),0,-36+n()*8,2+n()*6);for(let S=22;S<60;S+=1.41){if(S>28&&S<49)continue;let E=Math.min(12,(S-22)*.5);S>38&&(E=Math.min(12,6+(S-38)*.5)),v(w*(S>49?10+n()*6:6+n()*4),E-.59,S,2+n()*3)}}for(let w=0;w<43;w++)v(w*.65-14,10,84+n()*6,6+n()*11);for(let w of[-1,1]){for(let S of[22,38])for(let E=1;E<=11;E+=3)h(w*3.21,(S===22?0:6)+E*.5+1.43,S+E+.35,3);for(let S=0;S<16;S+=3)for(let E of[-1,1])h(w*(S+3.5),7.76,36+E*3.08,2)}let P=dg(i,e,n,l,u);function T(){return T.value??=e(64,64,w=>{let S=w.createRadialGradient(32,32,1,32,32,32);S.addColorStop(0,"#ffc653cf"),S.addColorStop(.4,"#ff67303b"),S.addColorStop(1,"#ff561000"),w.fillStyle=S,w.fillRect(0,0,64,64)})}let R=new $e,C=[];for(let w=0;w<1200;w++){let S=n()*93-35;C.push(n()*44-22,n()*10+Math.max(0,Math.min(12,(S-22)*.43)),S)}R.setAttribute("position",new Se(C,3));let b=T(),_=new ki(R,new vs({map:b,size:.139,color:16766086,transparent:!0,opacity:.83,depthWrite:!1,blending:Yn}));return i.add(_),{sky:f,river:P,tick(w,S,E,L){Hi.value=L,f.position.copy(S.position),Vn.value=w,_.position.set(Jo(w*.36),.43*Kc(w*.72),Jo(.59*w)),_.material.opacity=.62+L*.37,P.tick(w,S,E,L)}}}var qS,Jo,Kc,Jc,gg=Mt(()=>{Ho();pg();Ht();({PI:qS,sin:Jo,cos:Kc,abs:Jc}=Math)});function xg(i){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t),s=Be.smoothstep(n,1.34,1.412),r=1-Be.smoothstep(n,.7,.98),o=Be.smoothstep(n,1.2,1.32),a=.778+.052*r-.058*o+.24*s,l=.779+.07*r-.012*o+.195*s,c=e.getX(t)*a,h=.028*Be.smoothstep(Math.abs(c),.048,.165)*o;e.setXYZ(t,c,n-h,e.getZ(t)*l)}return i.computeVertexNormals(),i}function ob(i){let e=new Bt(1,1,8,50),t=e.attributes.position,n=[],s=new kn([[.069,1.409,.004],[.065,1.4,-.053],[.051,1.375,-.115],[.033,1.348,-.15],[.012,1.315,-.167],[-.033,1.24,-.156],[-.075,1.17,-.132],[-.104,1.09,-.109],[-.106,1.065,-.097]].map(([r,o,a])=>new N(i*r,o,a)));for(let r=0;r<t.count;r++){let o=t.getX(r),a=.5-t.getY(r),l=(a-.24)/.76,c=.069+o*.041;if(l<0){let u=a/.24*ui*.5;t.setXYZ(r,i*c*hi(u),1.409-o*.029,.004+c*.85*Ka(u))}else{let u=s.getPoint(l),f=Be.smoothstep(l,0,.42);u.x+=i*o*.045,u.y-=o*.029,u.z+=f*(i*o*.024*hi(l*4-1.8)-.003*Ka(o*ui)-.005*(i+1)),t.setXYZ(r,u.x,u.y,u.z)}let h=o<-.34?[.97,.81,.55]:o>.32?[.011,.024,.068]:[.044,.134,.219];n.push(...h)}return e.setAttribute("color",new Se(n,3)),e.computeVertexNormals(),e}function vg(i,e,t,n){let s=new ft,r=new ft,o=new ft,a=[],l=[],c=[],h=[],u=[];s.add(r),r.add(o),o.position.set(0,ko+.003,-.021),o.scale.set(.694,.72,.707),i.add(s);let f=e(512,512,W=>{W.fillStyle="#142e61",W.fillRect(0,0,512,512);for(let D=0;D<19;D++)for(let V=-1;V<7;V++){let X=V*90+D%2*45,q=D*29;for(let Q=9;Q<46;Q+=8)W.strokeStyle="#39849b83",W.lineWidth=3,W.beginPath(),W.arc(X,q,Q,ui,2*ui),W.stroke()}for(let D=0;D<33;D++){let V=D*173%512,X=D*117%512,q=5+D%5*2;W.save(),W.translate(V,X),W.rotate(D);for(let Q=0;Q<5;Q++)W.rotate(ui*.4),W.fillStyle=["#f7d89a","#f36758","#edb38b","#71d2ca"][D%4],W.beginPath(),W.ellipse(0,q,q*.49,q*.81,0,0,7),W.fill();W.restore()}}),d=new _t({map:f}),g=2167844,x=16758157,m=16760405,p=12263474,y=new xn(1,20,14),M=new $t,v=new Map;function P(W,D,V,X,q,Q,re=1,de=1,G=1){v.has(V)||v.set(V,V.isMaterial?V:new _t({color:V}));let nt=new Xe(D,v.get(V));return nt.position.set(X,q,Q),nt.scale.set(re,de,G),W.add(nt),nt}let T=(W,D,...V)=>P(W,y,D,...V);function R(W,D,V,X,q,Q=0){let re=new Vi(X.map(([G,nt])=>new fe(G,nt)),40),de=re.attributes.position;for(let G=0;G<de.count;G++){let nt=Math.atan2(de.getZ(G),de.getX(G)),Ue=1+Q*hi(9*nt+de.getY(G)*3);de.setXYZ(G,de.getX(G)*Ue,de.getY(G),de.getZ(G)*Ue)}return Q&&xg(re),P(W,re,D,0,V,0,1,1,q)}let C=new Qe,b=new _t({color:x,vertexColors:!0}),_=new vn({vertexColors:!0,side:lt,specular:6302744,shininess:24});R(r,Nc(d,C),0,[[.201,.127],[.205,.154],[.203,.21],[.201,.34],[.204,.43],[.211,.55],[.218,.66],[.218,.76],[.21,.87],[.163,1],[.2,1.23],[.218,1.315],[.185,1.36],[.078,1.407]],.744,.021),R(r,p,0,[[.162,.882],[.168,.889],[.165,.938],[.163,1.027],[.166,1.074],[.16,1.085]],.78);for(let W of[.905,.987,1.001,1.065])R(r,m,W,[[.168,0],[.168,.006]],.788);let w=new _t({vertexColors:!0,side:lt}),S=new Fr(.103,.031,.237,3,.009),E=new Fr(.096,.019,.026,2,.003);for(let W of[-1,1]){P(r,I0(W),_,0,.99,.152,.82,.92,.81),P(r,P0(W),_,0,0,0,.82,1,.8),P(r,xg(ob(W)),w,0,0,0);let D=new ft;r.add(D),l.push(D),D.position.set(W*.142,1.278,.003);let V={value:0};h.push(V),P(D,zc(),kc(d,V),0,0,0,.751,1,.89);let X=new ft;c.push(X),D.add(X),P(X,Xo(W,W===1,-1),b,0,0,0);let q=new ft;s.add(q),a.push(q),u.push(P(s,new Nn(.046,.035,1,16),x,0,0,0)),T(q,x,0,.052,-.037,.049,.035,.115),P(q,S,6698026,0,.033,-.028);for(let Q of[-1,1]){P(q,E,4661274,0,.01,-.028+Q*.06);let re=new kn([[0,.054,-.122],[0,.082,-.107],[Q*.028,.086,-.069],[Q*.043,.075,-.04],[Q*.047,.049,-.021]].map(de=>new N(...de)));P(q,new oi(re,14,.008,8,!1),p,0,0,0)}}T(r,p,0,1.013,.184,.051,.054,.035),P(r,L0(),new vn({color:m,specular:16761220,shininess:22}),0,1.013,.219),T(r,m,0,1.013,.223,.014,.014,.012),P(r,n.neck,b,0,0,0).rotation.y=ui;let L=new ft;o.add(L),L.rotation.y=ui;let z=n.solo;z.color.setHex(x),P(L,n.portrait,z,0,0,0,1.12,1.1,1.08);let U=n.hairMat.clone();U.color.setHex(3482165),P(L,n.hairGeo[0],U,0,0,0,1.12,1.1,1.08);for(let W of[-1,1])T(o,x,W*.123,-.019,.004,.017,.031,.018),T(o,m,W*.129,-.053,.004,.007,.012,.007);P(L,n.bun,U,0,.133,-.117,1.17,1.14,1.14),P(o,M,m,-.046,.15,.157,.41,.012,.014).rotation.z=.21;for(let W=0;W<3;W++){let D=-.124+W*.052,V=.144-W*.036;for(let X=0;X<6;X++)T(o,W===1?16752747:16662849,D+.033*Ka(X*ui/3),V+.033*hi(X*ui/3),.181,.023,.024,.019);T(o,m,D,V,.198,.02,.02,.02)}let B=new ft;c[1].add(B),B.scale.setScalar(.72),B.position.set(-.029,-.057,0);let k=new ht({color:16763753});for(let W of[-1,1])P(B,M,g,.04,-.083,W*.064,.011,.19,.011).rotation.x=-W*.65;T(B,k,.04,-.319,0,.148,.193,.148);for(let W=-5;W<=5;W++){let D=.149*Math.sqrt(1-(W*.175)**2);P(B,new Ci(D,.004,5,24),14309153,.04,-.319+W*.034,0).rotation.x=ui/2}for(let W of[-.13,-.508])P(B,new Nn(.087,.087,.043,16),g,.04,W,0);let O=P(s,new Bt,t,0,.028,0,1.31,1.55,1);O.rotation.x=-ui/2;let te=new Ss(16742443,1.68,2.4,1.5);te.position.set(.12,-.34,.14),B.add(te);let se=Oc(),Y=new N(0,1,0),$=new N,H=0,j=0;return{root:s,update(W,D,V,X,q){s.rotation.y+=Math.atan2(hi(X-s.rotation.y),Ka(X-s.rotation.y))*(1-Math.exp(-D*13));let{weight:Q,swing:re,lift:de,shift:G,run:nt,land:Ue}=Bc(se,s.position,s.rotation.y,1,-1,D,.067);r.position.set(G,de+.004*hi(W*2),0),r.rotation.set(-.035*Q-.05*nt,re*.104,.36*G);let ke=W+.34*hi(1.13*W);n.blink.value=1-Be.smoothstep(Math.abs(ke%4.31-2.16),.018,.116),o.rotation.y=.091*re+.068*hi(.96*W);let we=q?-.142*Ka(s.rotation.y):-.059;o.rotation.x+=(we+.016*hi(1.33*W)-o.rotation.x)*(1-Math.exp(-D*7)),O.rotation.x=-ui/2+(q?-.464:0);for(let Oe=0;Oe<2;Oe++){let Re=Oe?1:-1,F=se.feet[Oe],A=u[Oe];a[Oe].position.set(F.x,F.y,F.z),a[Oe].rotation.x=F.pitch,$.set(Re*.068+G,.362+de,.39*F.z-.03*Q).sub(a[Oe].position),A.position.copy(a[Oe].position).addScaledVector($,.5),A.position.y+=.046,A.scale.y=$.length()-.054,A.quaternion.setFromUnitVectors(Y,$.normalize()),l[Oe].rotation.set(Re*re*(Oe?.165:.36)-.037,0,Re*(Oe?.289:.156)+.019*hi(W*2)),h[Oe].value=.31+.14*nt+.06*Re*re,Vc(c[Oe],h[Oe].value,.023*hi(2*W))}Uc(C,se,W,D);for(let Oe=Math.min(D,.1);Oe>0;Oe-=1/120){let Re=Math.min(Oe,.008333333333333333);j+=(24*(.18*re-H)-5*j)*Re,H+=j*Re}return B.rotation.x=H-l[1].rotation.x-c[1].rotation.x-r.rotation.x,B.rotation.z=-l[1].rotation.z+.035*hi(W*2.1),Ue}}}var hi,Ka,ui,_g=Mt(()=>{Dc();jf();Qf();td();Ht();({sin:hi,cos:Ka,PI:ui}=Math)});function yg(i,e,t){let n=Math.sin(t),s=Math.cos(t),r=Math.max(0,Math.min(1,(e-55)/5)),o=e<=21?3.61:4.56-2.06*r*r*(3-2*r),a=o;for(let l=.1;l<o;l+=.08){let c=i+n*l,h=e+s*l;if(h>=59.9){if(h>=73&&Math.abs(c)<3.6||Math.abs(c-Ts(h))<1.44)continue}else if(Kf(c,h))continue;a=Math.max(1.32,l-.08);break}return a}var Mg=Mt(()=>{Yo()});function hd(i,e){if(e===Qm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ka||e===Ec){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ka)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var bg=Mt(()=>{Ht()});function ab(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function hb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),i.DefaultMaterial}function Or(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Es(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ub(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function fb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function db(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dd(t.attributes):e=i.indices+":"+dd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+dd(i.targets[n]);return e}function dd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function gb(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=Bd($o[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Bd($o[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ag(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Od[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Es(i,e),gb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ub(i,e.targets,t):i})}var $c,tt,pd,md,gd,xd,vd,_d,yd,Md,bd,Sd,wd,Td,Ad,Ed,Rd,Cd,Id,Pd,Eg,Ja,Sg,Ld,Dd,Ud,Nd,Qc,lb,Fd,fi,$o,wg,Tg,ud,Od,ar,cb,fd,mb,zd,Rg=Mt(()=>{Ht();bg();$c=class extends bs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ir.extractUrlBase(e);o=ir.resolveURL(c,this.path)}else o=ir.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ba(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Eg){try{o[tt.KHR_BINARY_GLTF]=new Ld(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new zd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new md;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Dd(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Ud;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Nd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pd=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bo(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ss(h),c.distance=u;break;case"spot":c=new Mc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Es(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},md=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ht}extendParams(e,t,n){let s=[];e.color=new ve(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Rn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(a[0],a[1],a[2],Rn),Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(a[0],a[1],a[2],Rn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Rd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Cd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Id=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Pd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==fi.TRIANGLES&&c.mode!==fi.TRIANGLE_STRIP&&c.mode!==fi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new Fe,m=new N,p=new pn,y=new N(1,1,1),M=new gn(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let P=l[v];M.instanceColor=new xs(P.array,P.itemSize,P.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);st.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Eg="glTF",Ja=12,Sg={JSON:1313821514,BIN:5130562},Ld=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Eg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ja,r=new DataView(e,Ja),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Sg.JSON){let c=new Uint8Array(e,Ja+o,a);this.content=n.decode(c)}else if(l===Sg.BIN){let c=Ja+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Od[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Od[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=$o[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(d)},a,c,Rn,f)})})}},Ud=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nd=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Qc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,y=1-m,M=p-f+u;for(let v=0;v!==a;v++){let P=o[x+v+a],T=o[x+v+l]*h,R=o[g+v+a],C=o[g+v]*h;r[v]=y*P+M*T+m*R+p*C}return r}},lb=new pn,Fd=class extends Qc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return lb.fromArray(r).normalize().toArray(r),r}},fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$o={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wg={9728:An,9729:rn,9984:Rf,9985:Aa,9986:go,9987:zn},Tg={33071:hs,33648:La,10497:on},ud={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Od={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cb={CUBICSPLINE:void 0,LINEAR:Ro,STEP:Eo},fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};mb=new Fe,zd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ab,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new _c(this.options.manager):this.textureLoader=new bc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ba(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Or(r,a,s),Es(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ir.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ud[s.type],a=$o[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ot(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ud[s.type],c=$o[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(y);M||(x=new c(a,p*d,s.count*d/h),M=new Do(x,d/h),t.cache.add(y,M)),m=new Pr(M,l,f%d/h,g)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new Ot(x,l,g);if(s.sparse!==void 0){let p=ud.SCALAR,y=$o[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,P=new y(o[1],M,s.sparse.count*p),T=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,C=P.length;R<C;R++){let b=P[R];if(m.setX(b,T[R*l]),l>=2&&m.setY(b,T[R*l+1]),l>=3&&m.setZ(b,T[R*l+2]),l>=4&&m.setW(b,T[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=wg[f.magFilter]||rn,h.minFilter=wg[f.minFilter]||zn,h.wrapS=Tg[f.wrapS]||on,h.wrapT=Tg[f.wrapT]||on,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==An&&h.minFilter!==rn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new an(x);m.needsUpdate=!0,f(m)}),t.load(ir.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Es(u,o),u.userData.mimeType=o.mimeType||pb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vs,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Oa,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Fo}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ve(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Rn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=lt);let h=r.alphaMode||fd.OPAQUE;if(h===fd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===fd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ht&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ht){let u=r.emissiveFactor;a.emissive=new ve().setRGB(u[0],u[1],u[2],Rn)}return r.emissiveTexture!==void 0&&o!==ht&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Es(u,r),t.associations.set(u,{materials:e}),r.extensions&&Or(s,u,r),u})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ag(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=db(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Ag(new $e,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?hb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=c[d];if(m.mode===fi.TRIANGLES||m.mode===fi.TRIANGLE_STRIP||m.mode===fi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new rc(x,y):new Xe(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===fi.TRIANGLE_STRIP?p.geometry=hd(p.geometry,Ec):m.mode===fi.TRIANGLE_FAN&&(p.geometry=hd(p.geometry,ka));else if(m.mode===fi.LINES)p=new cc(x,y);else if(m.mode===fi.LINE_STRIP)p=new Uo(x,y);else if(m.mode===fi.LINE_LOOP)p=new hc(x,y);else if(m.mode===fi.POINTS)p=new ki(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&fb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Es(p,r),m.extensions&&Or(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Or(s,u[0],r),u[0];let f=new ft;r.extensions&&Or(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(Be.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Fe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new oc(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],x=d.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,M=f.length;y<M;y++){let v=f[y],P=d[y],T=g[y],R=x[y],C=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let b=n._createAnimationTracks(v,P,T,R,C);if(b)for(let _=0;_<b.length;_++)p.push(b[_])}return new vc(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,mb)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Fa:c.length>1?h=new ft:c.length===1?h=c[0]:h=new st,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Es(h,r),r.extensions&&Or(n,h,r),r.matrix!==void 0){let u=new Fe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ft;n.name&&(r.name=s.createUniqueName(n.name)),Es(r,n),n.extensions&&Or(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof En||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ar[r.path]===ar.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ar[r.path]){case ar.weights:c=_s;break;case ar.rotation:c=ys;break;case ar.position:case ar.scale:c=Ms;break;default:switch(n.itemSize){case 1:c=_s;break;case 2:case 3:default:c=Ms;break}break}let h=s.interpolation!==void 0?cb[s.interpolation]:Ro,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ar[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ys?Fd:Qc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});function Cg(i,e){let{c:t,bg:n,rect:s,line:r,text:o,ring:a,oval:l,ball:c,pop:h,tone:u,award:f,finish:d,hard:g}=e,x=()=>e.time;function m(C,b){n(C,b);for(let _=0;_<6;_++)for(let w=0;w<7;w++)for(let S=24;S<=60;S+=12)a(120*w+_%2*60,136+_*120,S,"#ffeabb0e",2)}function p(C,b){s(0,0,720,84,"#0d1029de",0),o(C,176,44,31,wt),o(b,532,44,30,di)}function y(C,b,_,w){for(let S=0;S<3;S++)t.beginPath(),t.ellipse(C,b+5-S*3,_-S,.49*_-S,0,0,2*Br),t.lineWidth=14-S*4,t.strokeStyle=["#55192a",w,"#fff5c6"][S],t.stroke()}function M(){let C=7,b,_,w=0,S=0,E=0,L=Array.from({length:9},(te,se)=>({i:se,x:0,y:184+149*Math.floor(se/3),value:[5,3,2][Math.floor(se/3)],lit:0}));function z(te,se){return 144+te.i%3*216+Li(se*(g?2.15:1.35)+Math.floor(te.i/3)*2)*(te.i<3?76:g?51:te.i<6?41:0)}function U(te,se){!_&&C&&(b={x:te,y:se,dx:0,dy:0})}function B(te,se){b&&(b.dx=Yi((b.x-te)*1.95,-303,303),b.dy=Yi((se-b.y)*2.65,0,594))}function k(){b&&(b.dy>80&&(_={start:x(),x:360+b.dx,y:710-b.dy},C--,u(315,.27,.06,805)),b=null)}function O(te){m("#602438","#230f23");for(let se=0;se<3;se++){let Y=184+se*149;s(20,Y-34,680,110,"#461824"),s(20,Y-38,680,87,"#ae5634");for(let $=0;$<8;$++)r(26,Y-30+$*10,695,Y-30+$*10,"#ffdb8f28",2);r(26,Y+51,695,Y+51,"#efb767",5)}for(let se of L){let Y=se.x=z(se,x()),$=se.y;l(Y+10,$+5,62,29,"#1b0d225e"),l(Y,$,52,24,se.lit>x()?$a:"#742433"),s(Y-15,$-55,30,58,"#ffcf79"),r(Y-6,$-50,Y-6,$,"#fff4ca",5),c(Y,$-51,31,wt,eh[Math.floor(se.i/3)],"#6b1a24"),o(se.lit?"\u2713":se.value,Y,$-51,31,Rs),se.lit&&y(Y,$,49,$a)}if(_){let se=Math.min(1,(x()-_.start)/.64),Y=360+(_.x-360)*se,$=710+(_.y-710)*se;if(l(Y,$,60,24,"#120c204d"),y(Y,$-154*Li(Br*se),68-16*se,di),se>=1){let H=L.find(j=>lr(j.x-Y,(j.y-$)*1.45)<(g?40:54));if(H&&!H.lit){let j=H.value+Math.min(3,w++);E++,S=Math.max(S,w),H.lit=x()+.87,f(j),h(Y,$,w>1?w+"\u9023\u7D9A  +"+j:"\u5165\u3063\u305F\uFF01 +"+j),u(514+w*64,.32,.12,1210)}else w=0,h(Y,$,H?"\u7372\u5F97\u6E08\u307F":"\u306F\u305A\u308C",wt),u(212,.21,.06,88);_=null,C||d()}}else if(C){if(b){let se=360+b.dx,Y=710-b.dy;for(let $=1;$<=18;$++){let H=$/18;l(360+b.dx*H,710-b.dy*H-154*Li(Br*H),4,4,wt)}y(se,Y,51,$a)}y(360,693,76,di),o(b?"\u96E2\u3057\u3066\u6295\u3052\u308B":"\u753B\u9762\u3092\u4E0B\u306B\u5F15\u304F",360,604,29)}p("\u6B8B\u308A "+C+" \u6295",w+" \u9023\u7D9A\u3000\u6700\u9AD8 "+S)}return{draw:O,down:U,move:B,up:k,cancel(){b=null},result:()=>E+" / 7 \u6210\u529F\u3000\u6700\u9577 "+S+"\u9023\u7D9A\u3002\u5965\u306E\u8D64\u306F5\u70B9\u3002"}}function v(){let C=Array.from({length:12},(k,O)=>({i:O,x:0,y:0,k:O%5,phase:O*2.4})),b=null,_=3,w=0,S=0,E=0;function L(k,O){let te=Y=>lr(Y.x-k,Y.y-O),se=C.filter(Y=>!Y.until&&te(Y)<68).sort((Y,$)=>te(Y)-te($))[0];se&&(b={item:se,x:se.x,y:se.y,dx:k-se.x,dy:O-se.y},E=0,u(380,.1,.06,620))}function z(k,O){b&&(b.x=k-b.dx,b.y=O-b.dy)}function U(){b=null,E=0}function B(k){m("#12758d","#081739"),s(12,92,696,105,"#462235",22);for(let O=0;O<8;O++)r(32+O*93,109,32+O*93,181,"#8a4742",4);o("\u3053\u3053\u307E\u3067\u91E3\u308A\u4E0A\u3052\u308B",360,142,34,wt),r(25,197,695,197,di,6);for(let O=0;O<28;O++)l(O*127%720+Li(x()+O)*22,227+O*211%570,24+10*Li(O+x()),2,"#adfff326");for(let O of C){if(O.until>x())continue;if(O.until=0,O===b?.item){let $=b.x-O.x,H=b.y-O.y,j=lr($,H),D=Math.min(1,(g?280:350)*k/Math.max(j,.001));if(O.x=Yi(O.x+$*D,45,675),O.y=Yi(O.y+H*D,110,732),E=Yi(E+k*Yi((j-72)/65,-.65,g?3.8:2.8),0,1),E>=1)_--,h(O.x,O.y,"\u7CF8\u304C\u5207\u308C\u305F\uFF01","#ff9580"),u(180,.32,.08,64),U(),_||d();else if(O.y<197){let V=O.k===S?4:1;f(V),w++,V===4&&(S=(S+1+Math.floor(Vd()*4))%5),O.until=x()+1.15,U(),u(650,.21,.07,1300),h(O.x,256,V===4?"\u5F53\u305F\u308A\uFF01 +4":"+1");continue}}else{let $=x()*(g?1.88:1.14)+O.phase;O.x=108+O.i%4*166+Li($)*35,O.y=325+Math.floor(O.i/4)*166+kd($*1.41)*38}let se=O.x,Y=O.y;l(se+6,Y+18,63,51,"#09193388"),O.k===S&&a(se,Y,63+Li(x()*5)*3,di,5),c(se,Y,54,"#fff7df",eh[O.k],"#331445"),t.save(),t.translate(se,Y),t.rotate(.48*Li(O.phase+x()));for(let $=-1;$<=1;$++)t.beginPath(),t.moveTo(-47,$*14),t.bezierCurveTo(-20,$*14+38,22,$*14-38,47,$*14),t.strokeStyle=$?"#fff0cebb":wt,t.lineWidth=$?3:6,t.stroke();t.restore(),l(se-21,Y-27,14,7,"#ffffffc4",-.63),a(se,Y-58,10,wt,4)}b&&(r(b.x,b.y-57,b.item.x,b.item.y-58,E>.5?"#ff5737":wt,5),s(145,738,430,46,Rs),s(156,748,408*(1-E),25,E>.5?"#ff5737":$a),o("\u7CF8\u306E\u5F37\u3055",360,760,22,Rs)),p("\u7CF8 "+_+"\u3000\u672C\u3000"+Math.max(0,Math.ceil(32-x()))+" \u79D2","\u91D1\u306E\u8F2A\u306F 4 \u70B9"),x()>=32&&d()}return{draw:B,down:L,move:z,up:U,cancel:U,result:()=>w+"\u500B\u91E3\u308C\u305F\uFF01\u3000\u6B8B\u3063\u305F\u7CF8 "+_+"\u672C"}}function P(){let C=[],b=[2,5,1,8,1,5,2];for(let H=0;H<6;H++)for(let j=0;j<6+H%2;j++)C.push({x:125+j*94-H%2*47,y:214+H*75,r:(j+H)%4===2?23:11,lit:0});let _,w=360,S=6,E=0,L=0,z=0,U=[],B=!1,k=0;function O(H){_?E&&(_.vx+=H>360?213:-213,E--,u(218,.11,.08,455)):S&&(B=!0,w=Yi(H,53,667))}function te(H){B&&(w=Yi(H,53,667))}function se(){B&&(B=!1,S--,_={x:w,y:123,vx:0,vy:72,start:x()},E=g?1:2,L=z=0,U=[],u(410,.17,.09,166))}function Y(H){let j=_;j.vy+=1030*H,j.x+=j.vx*H,j.y+=j.vy*H,(j.x<46||j.x>674)&&(j.x=Yi(j.x,46,674),j.vx*=-.7),j.y<109&&(j.y=109,j.vy=Math.abs(j.vy));for(let W of C){let D=j.x-W.x,V=j.y-W.y,X=lr(D,V);if(X>=W.r+15||!X)continue;D/=X,V/=X,j.x=W.x+D*(W.r+15),j.y=W.y+V*(W.r+15);let q=j.vx*D+j.vy*V;q>=0||(j.vx-=1.68*q*D,j.vy-=1.68*q*V,Math.abs(j.vx)<24&&(j.vx+=D<0?-49:49),W.lit<=x()&&-q>40&&(W.lit=x()+.4,u(W.r===23?884:465,.09,.035,640),W.r===23&&++L%3===0&&(z+=2,h(W.x,W.y,"\u53CD\u5C04 +2"))))}if(j.y>655||x()-j.start>8){let W=Yi(Math.floor((j.x-31)/94),0,6),D=b[W]+z,V=b[W]===8;V&&k++,f(D),h(78+W*94,685,(V?"\u5927\u5F53\u305F\u308A ":"")+"+"+D),u(370+D*60,.33,.1,1350),_=null,S?b.push(...b.splice(0,1+Math.floor(Vd()*6))):d()}}function $(H){m("#134548","#081832"),s(14,86,692,660,"#c98c51",23),s(30,90,660,638,"#10363b",17);for(let W=0;W<6;W++){let D=177+W*78;for(let V=0;V<7;V++){let X=78+V*94;for(let q=0;q<5;q++)l(X+Li(q*Br*.4)*16,D+kd(q*Br*.4)*16,9,16,"#fed1800c",-q*Br*.4)}}for(let W=0;W<24;W++)for(let D of[22,698])l(D,105+W*27,5,5,(W+Math.floor(x()*6))%4===0?wt:"#6d3f28");for(let W=0;W<7;W++){let D=78+94*W;s(D-45,657,90,67,b[W]===8?"#b02d31":"#20152a"),o(b[W],D,691,38,b[W]===8?di:wt)}for(let W of C)l(W.x+3,W.y+6,W.r+1,W.r+1,"#091d29"),c(W.x,W.y,W.r,wt,W.lit>x()?$a:W.r===23?"#ef6247":"#dfa14e","#4f292d"),W.r===23&&a(W.x,W.y,17,wt,2);let j=Math.max(1,Math.ceil(H*180));for(let W=0;W<j&&_;W++)Y(H/j);_?(U.push([_.x,_.y]),U.length>9&&U.shift(),U.forEach(([W,D],V)=>l(W,D,V+2,V+2,"#a5fdff46")),c(_.x,_.y,16,"white","#cedaea","#264571")):S&&(r(w,142,w,189,di,3),c(w,123,17,"white","#cedaea","#264571")),p("\u6B8B\u308A "+S+" \u7403","\u8D64\u91D8 "+L%3+" / 3\u3000+"+z),o(_?"\u25C0\u3000\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3067\u63FA\u3089\u3059\u3000\u6B8B\u308A "+E+"\u3000\u25B6":"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u3001\u96E2\u3057\u3066\u843D\u3068\u3059",360,772,28,wt)}return{draw:$,down:O,move:te,up:se,cancel(){B=!1},result:()=>"\u5927\u5F53\u305F\u308A "+k+"\u56DE\u3002\u8D64\u3044\u91D8\u306B3\u56DE\u5F53\u305F\u308B\u3068\u8FFD\u52A0\u70B9\u3002"}}function T(){let C=[],b=["\u6885","\u6CE2","\u6708","\u85E4","\u8449"],_=[],w=!1,S=12,E=[],L=0,z=0,U=()=>Math.floor(Vd()*(g?5:4));for(let D=0;D<6;D++)for(let V=0;V<6;V++)C.push({x:95+V*106,y:161+D*106,k:U(),i:V,j:D,dy:0});let B=(D,V)=>Math.abs(D.i-V.i)+Math.abs(D.j-V.j)===1;function k(){C.some(D=>C.filter(V=>V.k===D.k&&B(D,V)).length>=2)||(C[1].k=C[6].k=C[0].k)}k();function O(D,V){let X=C.find(Q=>lr(D-Q.x,V-Q.y)<47);if(!X||w)return;let q=_.at(-1);if(!q){_.push(X),u(390,.13,.05);return}if(!(!B(q,X)||X.k!==q.k)){if(_.at(-2)===X){_.pop();return}if(_.includes(X)){w=!0,u(1180,.43,.11,1570);return}_.push(X),u(390+_.length*58,.18,.06)}}function te(){_=[],w=!1}function se(){if(_.length<3){te();return}let D=w?C.filter(X=>X.k===_[0].k):_,V=D.length+Math.max(0,_.length-3)*2;w&&z++,L=Math.max(L,_.length),S--,f(V),h(_.at(-1).x,_.at(-1).y,(w?"\u4E00\u6589\u958B\u82B1\uFF01 ":"")+"+"+V),u(180,.46,.12,52);for(let X of D)E.push({x:X.x,y:X.y,col:eh[X.k],age:0});for(let X=0;X<6;X++){let q=C.filter(re=>re.i===X),Q=q.filter(re=>!D.includes(re)).map(re=>({k:re.k,j:re.j}));for(let re=5;re>=0;re--){let de=Q.pop();q[re].k=de?de.k:U(),q[re].dy=de?(de.j-re)*106:-106*(re+1)}}if(k(),te(),!S){for(let X of C)X.dy=0;d()}}function Y(D){m("#211739","#07152e");for(let V of C){V.dy=Math.min(0,V.dy+D*1800);let X=V.x,q=V.y+V.dy;if(q<90)continue;let Q=_.includes(V)||w&&_[0].k===V.k;l(X,q+5,46,46,Rs),c(X,q,42,wt,eh[V.k],"#371535"),a(X,q,45,Q?wt:"#fff7cd44",Q?6:2),o(b[V.k],X,q,33,Rs)}for(let V=1;V<_.length;V++){let X=_[V-1],q=_[V];r(X.x,X.y,q.x,q.y,"#fffad9b0",9)}E=E.filter(V=>(V.age+=D)<.48);for(let V of E)for(let X=0;X<14;X++){let q=V.age/.48,Q=86*q,re=X*Br/7;l(V.x+kd(re)*Q,V.y+Li(re)*Q+q*q*24,5-4*q,5-4*q,X%2?wt:V.col)}p("\u6B8B\u308A "+S+" \u624B","\u6700\u9577 "+L+" \u7389"),o(w?"\u540C\u3058\u8272\u304C\u3059\u3079\u3066\u958B\u304F\uFF01":_.length?_.length+" \u7389\u3000\u3064\u306A\u304E\u4E2D":"\u56DB\u89D2\u304F\u56F2\u3093\u3067\u3001\u4E00\u6589\u958B\u82B1",360,767,30,di)}let $,H;function j(D,V){$=D,H=V,O(D,V)}function W(D,V){if(!_.length)return;let X=Math.ceil(lr(D-$,V-H)/22);for(let q=1;q<=X;q++)O($+(D-$)*q/X,H+(V-H)*q/X);$=D,H=V}return{draw:Y,down:j,move:W,up:se,cancel:te,result:()=>"\u6700\u9577 "+L+" \u7389\u3000\u4E00\u6589\u958B\u82B1 "+z+"\u56DE"}}function R(){let C=Array.from({length:12},($,H)=>({row:Math.floor(H/4),slot:H%4,tilt:0,fall:null,flash:0})),b=8,_,w,S=0,E=0,L=0,z=0,U=!1;function B($){let H=[2.05,1.42,.83][$.row]*(g?1.58:1);return[120+160*$.slot+Li(x()*H+$.row*2)*[62,43,g?35:0][$.row],200+$.row*190]}function k($,H,j){if(t.save(),t.translate(H,j),$.fall!==null){let W=x()-$.fall;t.translate($.dir*W*108,730*W*W-145*W),t.rotate($.dir*5*W),t.globalAlpha=Math.max(0,1-W*1.7)}else t.rotate($.tilt*.37);if($.row===2){s(-49,-41,98,94,"#752334",8),s(-46,-39,92,84,"#148d9a",6),s(-51,-49,102,24,"#53c7c6",5),s(-8,-50,16,96,di,1);for(let W of[-1,1])l(14*W,-51,18,9,di,W*-.47);s(-30,-14,60,34,wt,5),o("\u83D3\u5B50",0,4,21,Rs)}else{let W=$.row===0;c(0,5,53,wt,W?"#ffa920":"#e44129",W?"#ab460b":"#8b1326"),l(0,-10,42,29,"#fff0cc");for(let D of[-1,1])l(D*17,-10,8,9,Rs),l(D*15,-13,2,3,"white"),r(9*D,-22,27*D,-25,Rs,4),r(9*D,3,25*D,8,"#752334",3),r(31*D,25,36*D,15,wt,3);o(W?"\u798F":"\u796D",0,32,23,wt)}$.flash>x()&&a(0,0,56,wt,5),t.restore()}function O($,H){b&&x()>=z&&(_={x:$,y:H})}function te($,H){_&&(_={x:$,y:H})}function se(){if(!_)return;let{x:$,y:H}=_;if(_=null,$<0||$>720||H<85||H>682)return;b--,z=x()+.34,w={x:$,y:H,start:x()};let j=C.find(q=>{let[Q,re]=B(q);return q.fall===null&&lr($-Q,H-re)<56});if(!j){S=0,h($,H,"\u306F\u305A\u308C",wt),u(190,.14,.05,90);return}let[W,D]=B(j);if(!j.tilt&&lr($-W,H-D)>(g?29:39)){j.tilt=$<W?-1:1,j.flash=x()+.23,S=0,h(W,D,"\u3042\u3068\u4E00\u56DE\uFF01",wt),u(312,.13,.08,163);return}j.dir=$<W?-1:1,j.fall=x(),E++,S++,L=Math.max(S,L);let V=C.every(q=>q.row!==j.row||q.fall!==null),X=[5,3,2][j.row]+Math.min(2,S-1)+(V?5:0);f(X),h(W,D,(V?"\u4E00\u6BB5\u5236\u8987\uFF01":S>1?S+"\u9023\u7D9A ":"\u7372\u5F97\uFF01")+" +"+X),u(490+S*68,.25,.1,1230)}function Y(){m("#832536","#220e24");for(let $=0;$<3;$++){let H=200+$*190;s(17,H-88,686,161,"#39172bc4",10);for(let W=0;W<15;W++)r(27+W*47,H-78,27+W*47,H+57,"#fff2ad10",3);let j=t.createLinearGradient(0,H-87,0,H+50);j.addColorStop(0,"#ffb34860"),j.addColorStop(1,"#ff944400"),s(20,H-87,680,143,j),s(14,H+52,692,37,"#6c2b1c",6),s(14,H+52,692,9,"#e19a53",4),s(295,H+57,130,35,wt,4),o(["\u798F\u30005\u70B9","\u796D\u30003\u70B9","\u83D3\u5B50 2\u70B9"][$],360,H+75,23,Rs)}for(let $ of C)($.fall===null||x()-$.fall<.6)&&k($,...B($));p("\u6B8B\u308A "+b+" \u56DE",S+" \u9023\u7D9A\u3000"+E+" \u500B\u7372\u5F97");for(let $=0;$<8;$++)l(178+52*$,715,14,14,$<b?di:"#623343");o("\u4E00\u6BB5\u3059\u3079\u3066\u843D\u3068\u3059\u3068 \uFF0B5 \u70B9",360,764,28,wt),_&&(a(_.x,_.y,g?29:39,wt,4),l(_.x,_.y,5,5,wt)),w&&x()<z&&a(w.x,w.y,9+170*(x()-w.start),di,4),!b&&!U&&x()>z+.32&&(U=!0,d())}return{draw:Y,down:O,move:te,up:se,cancel(){_=null},result:()=>E+"\u500B\u7372\u5F97\u3000\u6700\u9577 "+L+"\u9023\u7D9A"}}return{16:R,12:M,13:v,14:P,15:T}[i]()}var Li,kd,Br,lr,Vd,Yi,wt,di,$a,Rs,eh,Ig=Mt(()=>{({sin:Li,cos:kd,PI:Br,hypot:lr,random:Vd}=Math),Yi=(i,e,t)=>Math.min(t,Math.max(e,i)),wt="#fff1cd",di="#ffcb62",$a="#76f4d4",Rs="#17162d",eh=["#f35750","#2caccd","#eea423","#9966cd","#21987d"]});function mt(i,e,t,n=i){zr&&ig(i,e,t,n)}function Wd(){if(window.AudioContext){if(cr){cr.resume();return}cr=new AudioContext,cr.resume(),Q0(cr,zr)}}function Qa(){return Cg(Ut,{c:Ne,bg:na,rect:kt,line:il,text:Nt,ring:Jn,oval:Tt,ball:Zi,pop:pi,tone:mt,finish:dr,hard:Xt,get time(){return Ke},award(i){At+=i}})}function Ug(i){let e=ih("yoiBest"+i,0),t=ih("yoiHard"+i,0);return(t>=Dg[i]?"\u7686\u4F1D\u3000":"")+(e||t?"\u4E26 "+e+"\u3000\u4E0A "+t:"\u672A\u6311\u6226")}function ih(i,e){try{return JSON.parse(localStorage.getItem(i))??e}catch{return e}}function Gd(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}}function Tt(i,e,t,n,s,r=0){Ne.fillStyle=s,Ne.beginPath(),Ne.ellipse(i,e,t,n,r,0,sh),Ne.fill()}function Jn(i,e,t,n,s=4,r=1){Ne.beginPath(),Ne.arc(i,e,t,-Qo/2,sh*r-Qo/2),Ne.strokeStyle=n,Ne.lineWidth=s,Ne.stroke()}function kt(i,e,t,n,s,r=12){Ne.fillStyle=s,Ne.beginPath(),Ne.roundRect(i,e,t,n,r),Ne.fill()}function Nt(i,e,t,n=32,s=On){Ne.fillStyle=s,Ne.font="bold "+n+'px "Hiragino Sans",sans-serif',Ne.textAlign="center",Ne.textBaseline="middle",Ne.fillText(i,e,t)}function il(i,e,t,n,s,r=5){Ne.strokeStyle=s,Ne.lineWidth=r,Ne.lineCap="round",Ne.beginPath(),Ne.moveTo(i,e),Ne.lineTo(t,n),Ne.stroke()}function na(i,e){let t=Ne.createLinearGradient(0,0,0,th);t.addColorStop(0,i),t.addColorStop(1,e),kt(0,0,Xd,th,t,0)}function Zi(i,e,t,n,s,r){let o=Ne.createRadialGradient(i-t*.35,e-t*.45,0,i,e,t);[n,s,r].forEach((a,l)=>o.addColorStop(l*.5,a)),Tt(i,e,t,t,o)}function pi(i,e,t,n=Ps){Cs={x:i,y:e,msg:t,color:n,t:.76};for(let s=0;s<13;s++){let r=s*2.4,o=60+ur()*175;el.push({x:i,y:e,vx:o*Di(r),vy:o*Fn(r),t:.53,color:n})}}function dr(){if(Mn!=="play")return;Mn="end",Ls=null;let i=At>=Vr(),e=!Gn.has(Ut);i&&(Gn.add(Ut),Gd("uribooStamps",[...Gn])),At>kr&&Gd((Xt?"yoiHard":"yoiBest")+Ut,At),mt(i?523:247,.55,.1,i?1046:146);let t=At>=Vr()*1.35?"\u7279\u7D1A":i?Xt?"\u7686\u4F1D":"\u5408\u683C":"\u3042\u3068"+(Vr()-At)+"\u70B9";ea.textContent=t+"\u3000"+At+"\u70B9\u3000"+(At>kr?"\u65B0\u8A18\u9332\uFF01":"\u6700\u9AD8 "+kr+"\u70B9"),ta.hidden=!1,ta.textContent="\u518D\u6311\u6226",cn("mode").hidden=!1,cn("rules").textContent=(i&&e?"\u796D\u308A\u5370 "+Gn.size+"/9\u3000":"")+(nl.result?.()||"")}function _b(){let i=[],e=100,t=null,n=[],s=0,r=null,o=Xt?1:2,a=[0,0,0],l=0;function c(g){let x=ur()*sh,m=g%7===0?3:g%3===0?2:1;return{x:78+ur()*560,y:155+ur()*560,a:x,r:m,phase:g*5,speed:(46+26*m+ur()*24)*(Xt?1.38:1)}}for(let g=0;g<14;g++)i.push(c(g));function h(g,x){x<88||(t={x:g,y:x,start:Ke,pressed:performance.now()},n.push({x:g,y:x,t:0}),mt(310,.13,.05,480))}function u(g,x){t&&(e-=hr(g-t.x,x-t.y)*.029,t.x=g,t.y=x)}function f(){if(!t)return;let{x:g,y:x,start:m,pressed:p}=t;t=null;let y=Math.max(Ke-m,(performance.now()-p)/1e3);if(y<.18&&o){o--,r={x:g,y:Math.max(138,x),until:Ke+2.55},n.push({x:g,y:x,t:0}),mt(810,.24,.07,460);return}let M=0,v=0;y>=.18&&e>0&&(i=i.filter(T=>hr(T.x-g,T.y-x)>88?!0:(a[T.r-1]++,v+=T.r,M++,!1)));let P=Math.min(...a);P&&(l+=P,v+=P*3,a=a.map(T=>T-P)),e-=M?5+2*M:12,s+=M,v+=Math.max(0,M-1)*2,At+=v,pi(g,x,M?(P?"\u4E09\u8272\u63C3\u3044\uFF01 ":M>1?M+"\u5339\u4E00\u7DD2\uFF01 ":"")+"+"+v:y<.18?"\u3082\u3046\u5C11\u3057\u9577\u62BC\u3057":"\u9003\u3052\u305F\u2026",M?Ps:On),n.push({x:g,y:x,t:0}),mt(M?590:270,.21,.11,M?1190:105),(!i.length||e<=0)&&dr()}function d(g){na("#13768a","#062137");for(let x=0;x<60;x++){let m=x*101%720,p=x*137%800;Tt(m+Fn(Ke*2+x)*8,p,14+10*Di(Ke+x),2,"#96faff22")}if(r&&Ke>=r.until&&(r=null),r){let x=(r.until-Ke)/2.55;Jn(r.x,r.y,74,"#ffef995e",3,x);for(let m=0;m<17;m++){let p=m*2.4+Ke*.47,y=(m+1)*3.4*x;Tt(r.x+Di(p)*y,r.y+Fn(p)*y,4,3,Ps)}}if(t){e-=g*10;let{x,y:m}=t;il(x,m,x+65,m+211,"#b82324",20),Tt(x,m,89,89,"#fff7df88"),Jn(x,m,90,"#f44732",10),Jn(x,m,99,Ke-t.start>.53?fr:Ke-t.start>=.18?"#83ffce":"#fff7c3",7,Math.min(1,(Ke-t.start)/.18)),e<=0&&(t=null,dr())}for(let x of i){x.a+=Fn(Ke*2+x.phase)*g*.69;let m=t?hr(t.x-x.x,t.y-x.y):999;if(r){let v=r.x+Di(x.phase+Ke)*42-x.x,P=r.y+Fn(x.phase+Ke)*42-x.y;if(hr(v,P)<267){let T=Math.atan2(P,v)-x.a;x.a+=Math.atan2(Fn(T),Di(T))*Math.min(1,g*6)}}t&&m<135&&Ke-t.start>.53&&(x.a=Math.atan2(x.y-t.y,x.x-t.x));let p=x.speed*g*(m<135&&Ke-t.start>.53?2.1:1);x.x+=Di(x.a)*p,x.y+=Fn(x.a)*p,(x.x<48||x.x>672)&&(x.a=Qo-x.a,x.x=Math.max(48,Math.min(672,x.x))),(x.y<137||x.y>753)&&(x.a=-x.a,x.y=Math.max(137,Math.min(753,x.y)));let y=[0,"#fd512b","#222339","#ffc341"][x.r];Ne.save(),Ne.translate(x.x,x.y),Ne.rotate(x.a),Tt(-4,13,46,19,"#011c364d");for(let v of[-1,1])Tt(-42,v*11+9*Fn(Ke*10+x.phase),25,10,y,-v*.61),Tt(1,v*19,17,7,y,-v*.75);let M=Ne.createLinearGradient(0,-21,0,21);M.addColorStop(0,["","#ffca78","#787896","#fff6aa"][x.r]),M.addColorStop(.41,y),M.addColorStop(1,["","#a61d14","#101326","#be5016"][x.r]),Tt(0,0,37,21,M),x.r===1&&Tt(-9,-6,15,9,"#fff4d8");for(let v=-2;v<=2;v++)for(let P=-1;P<=1;P++)Ne.beginPath(),Ne.arc(v*7-4,P*9+2*(v%2),5,2,4.2),Ne.lineWidth=1.25,Ne.strokeStyle="#fff8dd66",Ne.stroke();Tt(5,-11,15,3,"#ffffff77");for(let v of[-1,1])Tt(24,11*v,6,6,On),Tt(26,11*v,3.5,4,"#121321");Ne.restore()}n=n.filter(x=>(x.t+=g)<.7);for(let x of n)Ne.globalAlpha=1-x.t/.7,Jn(x.x,x.y,30+150*x.t,"#cfffff",4),Ne.globalAlpha=1;kt(0,0,720,88,"#071b2be8",0),Nt("\u990C \xD7 "+o,76,44,30,Ps),kt(142,33,295,22,"#425469"),kt(142,33,Math.max(.1,e*2.95),22,e>30?"#6de6c4":fr),Nt("\u30DD\u30A4",287,45,20,"#152942"),Nt(Math.max(0,Math.ceil(32-Ke))+" \u79D2",596,45,37),kt(230,744,260,50,"#101728de",24),a.forEach((x,m)=>{Zi(258+m*84,768,14,On,[fr,"#292336",Ps][m],"#201721"),Nt(x,294+m*84,769,26)}),Ke>=32&&dr()}return{draw:d,down:h,move:u,up:f,cancel(){t=null},result:()=>s+"\u5339\u3059\u304F\u3063\u305F\uFF01\u3000\u4E09\u8272\u63C3\u3044 "+l+"\u56DE"}}function yb(){let i=0,e=0,t=[],n=[],s=null,r=0,o=0,a=0,l=0,c=Xt?26:40,h=["#ef3858","#1976df","#159c69"],u=["\u82FA","\u30BD\u30FC\u30C0","\u62B9\u8336"];function f(){t=[],n=[],s=null;let m=Math.floor(ur()*3);for(let p=0;p<3;p++)for(let y=0;y<4;y++){let M=227+y*88,v=360+(p-1)*(128+y*24)+Fn(y*2+i)*36;if(i===1&&([v,M]=[155+y*134,230+p*118+Di(y)*31]),i===2){let P=p*sh/3+y*.36;v=360+(85+y*51)*Di(P),M=362+(71+y*39)*Fn(P)}t.push({x:v,y:M,k:(p+m)%3})}}f();function d(m,p){if(!s||o)return;if(p<136||p>564||m<71||m>649){s=null;return}let y=Math.ceil(hr(m-s.x,p-s.y)/10)||1;for(let M=1;M<=y;M++){let v=s.x+(m-s.x)*M/y,P=s.y+(p-s.y)*M/y;for(let T of t)T.done||hr(T.x-v,T.y-P)>38||(T.k===e?(T.done=!0,At++,++a===4&&(l++,At+=3,pi(T.x,T.y,"\u3072\u3068\u7B46 +3")),mt(470+At*12,.16,.05,690+At*12)):T.hit||(a=0,T.hit=!0,r++,At--,pi(T.x,T.y,"\u9055\u3046\u5473 \u22121",fr),mt(165,.13,.06)))}hr(s.x-m,s.y-p)>2&&(n.push({...s,u:m,v:p,k:e}),s={x:m,y:p}),t.every(M=>M.done)&&(o=.64,pi(360,330,"\u5B8C\u6210\uFF01"),mt(780,.38,.12,1560))}function g(m,p){if(p>660){e=Math.min(2,Math.max(0,Math.floor(m/240))),mt(540,.09,.05);return}a=0,s={x:m,y:p},d(m,p)}function x(m){o&&(o-=m,o<=0&&(o=0,i===2?dr():(i++,f()))),na("#0c3853","#135d73");for(let p=0;p<8;p++)for(let y=0;y<7;y++)Jn(p*106+y%2*53,140+y*91,52,"#c9ffff13",4);Nt("\u6CE8\u6587 "+(i+1)+" / 3",157,58,36),Nt(Math.max(0,Math.ceil(c-Ke))+" \u79D2",578,58,36),Tt(360,586,282,49,"#062c48"),Tt(360,465,306,193,"#227698"),Tt(360,376,307,244,"#edfaff");for(let p=0;p<130;p++){let y=p*2.4,M=Math.sqrt(p/130);Tt(360+277*M*Di(y),373+216*M*Fn(y),24,18,p%2?"#d5f3ff":"#fbffff")}for(let p of n)il(p.x,p.y,p.u,p.v,h[p.k]+"a8",28);for(let p of t)Tt(p.x,p.y,33,33,h[p.k]),Jn(p.x,p.y,33,"white",4),Nt(p.done?"\u2713":["\u82FA","\u30BD","\u8336"][p.k],p.x,p.y,31,"white");for(let p=0;p<3;p++)kt(14+p*240,680,212,100,e===p?On:"#091f39",30),Tt(57+p*240,730,19,19,h[p]),Nt(u[p],139+p*240,731,34,e===p?"#1e3441":On);Ke>=c&&(At=Math.max(0,At),dr())}return{draw:x,down:g,move:d,up(){s=null},cancel(){s=null},result:()=>"\u3072\u3068\u7B46 "+l+"\u56DE\u3000\u5473\u306E\u9593\u9055\u3044 "+r+"\u56DE"}}function Mb(){let i=[],e=-1,t=[0,0],n=0,s=0,r=["0.0.1.1.","0.1.0.1.","001.1.0.","1.001.1.","010.110.","1.0.011.","001.001.","1010101."],o=0,a=-1,l=Xt?.209:.254,c=1.8+64*l,h=ur()<.5?1:0;for(let[d,g]of[...r.join("")].entries())(g!=="."||Xt&&d%5===1)&&i.push({t:1.8+d*l,k:(g==="."?d%2:Number(g))^h});function u(d){if(t[d]=.13,mt(d?430:160,.23,.18,d?175:45),Ke>=c){d!==a&&(a=d,o++,At+=35,pi(360,445,"\u9023\u6253 \xD7 "+o));return}let g=i.find(m=>!m.done&&m.k===d&&Math.abs(m.t-Ke)<.168);if(!g){Is=0,At=Math.max(0,At-25),pi(180+d*360,540,"\u7A7A\u632F\u308A",On);return}g.done=!0,Is++,n=Math.max(n,Is);let x=Math.abs(g.t-Ke)<.089;x&&s++,At+=(x?100:60)+Math.min(Is,20)*2,pi(180+360*d,544,x?"\u6975\uFF01":"\u826F",x?Ps:On)}function f(d){na("#24132a","#612738");let g=Math.floor((Ke-1.8)/(l*2));g>=0&&g!==e&&(e=g,mt([392,440,523,587,659,587,523,440][g%8],.35,.042),mt(920,.09,.032));for(let x=0;x<2;x++){let m=180+x*360,p=x?Pg:fr;t[x]-=d,kt(m-128,0,256,800,"#100e24a6",0);for(let y=0;y<6;y++)il(m-125,((Ke-1.8)*397+y*202+808)%1010,m+125,((Ke-1.8)*397+y*202+808)%1010,"#fff7d322",3);Jn(m,590,73,On,6),Jn(m,590,61,p,8),kt(m-151,679,302,98,t[x]>0?On:p,36),Nt(x?"\u30AB\u30C3\u3000J":"\u30C9\u30F3\u3000F",m,729,38,"#26162a")}for(let x of i){if(x.done)continue;if(Ke>x.t+.168){x.done=!0,Is=0,pi(180+360*x.k,550,"\u60DC\u3057\u3044",On);continue}let m=590-(x.t-Ke)*397;if(m<-60)continue;let p=180+360*x.k;Tt(p,m,43,43,x.k?Pg:fr),Jn(p,m,43,On,5),Nt(x.k?"\u53F3":"\u5DE6",p,m,29,"#271529")}kt(243,18,234,62,"#201322e6"),Nt(Is+" \u9023\u6253",360,51,33,Ps),Ke>=c&&(kt(26,207,668,152,"#f9c053",24),Nt("\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",360,252,46,"#4e1622"),Nt(o+" \u6253\u3000\u3042\u3068 "+Math.max(0,c+3-Ke).toFixed(1)+" \u79D2",360,321,38,"#4e1622"),Ke>=c+3&&dr())}return{draw:f,down:d=>u(d>=360?1:0),result:()=>"\u6975 "+s+"\u56DE\u3000\u6700\u9577 "+n+" \u9023\u6253\u3000\u4E71\u6253 "+o+"\u56DE"}}function bb(){let i=Array.from({length:9},(a,l)=>({x:144+l%3*216,y:218+Math.floor(l/3)*216,phase:0,heat:0})),e=0,t=0,n=0,s=Xt?.21:.35;function r(a,l){let c=i.find(h=>hr(h.x-a,h.y-l)<102);if(c){if(c.phase===3){c.phase=0,c.heat=0,mt(125,.09,.09);return}if(c.phase&&c.heat<1){pi(c.x,c.y,"\u307E\u3060\uFF01",On);return}c.phase?c.heat>1+s&&(c.ideal=!1):c.ideal=!0,c.heat=0,++c.phase===3?(c.phase=0,t++,c.ideal&&n++,At+=c.ideal?2:1,Is++,pi(c.x,c.y,c.ideal?"\u7D76\u54C1 +2":"\u713C\u3051\u305F +1"),mt(620,.2,.11,930)):(c.speed=(.33+ur()*.15)*(1+Ke/100)*(Xt?1.33:1),mt(c.phase===1?210:440,.14,.09,153))}}function o(a){na("#512419","#221b1d"),kt(18,110,684,650,"#282634",38),Nt("\u713C\u304D\u4E0A\u304C\u308A "+t+" \u500B",204,62,36),Nt(Math.max(0,Math.ceil(32-Ke))+" \u79D2",570,62,36);for(let l of i){let{x:c,y:h}=l;if(Zi(c,h,97,"#030409","#141015","#524340"),!l.phase){Nt("\uFF0B",c,h,56,"#baa486");continue}l.phase<3&&(l.heat+=a*l.speed)>1.83&&(l.phase=3,e++,Is=0,pi(c,h,"\u7126\u3052\u305F",fr),mt(173,.26,.055,70));let u=l.heat>=1,f=l.phase===3;f?Zi(c,h,83,"#54312a","#341717","#170f13"):u?Zi(c,h,83,"#ffe28e","#e78321","#863215"):Zi(c,h,83,"#fffbce","#f8cc8c","#cd7f42");for(let d=0;d<14;d++)Tt(c+Fn(d*8)*61,h+Di(d*17)*44,6,4,d%2?"#bd5428":"#648434",d);Jn(c,h,90,f?fr:u?l.heat<=1+s?"#6dfed4":Ps:On,9,f?1:u?Math.max(0,(1.83-l.heat)/.83):l.heat),kt(c-62,h-25,124,50,"#281614cf",25),Nt(f?"\u6368\u3066\u308B":u?l.phase===1?"\u8FD4\u3059":"\u53D6\u308B":l.phase===1?"\u8868":"\u88CF",c,h,31,u?Ps:On);for(let d=0;d<4;d++)Tt(c+Fn(Ke*3+d*8)*42,h-43-(Ke*92+d*23)%87,9,19,"#fff4d62a")}Ke>=32&&dr()}return{draw:o,down:r,result:()=>"\u5B8C\u6210 "+t+"\u500B\u3000\u7D76\u54C1 "+n+"\u500B\u3000\u7126\u3052 "+e+"\u500B"}}function Sb(){let i=0,e={3:"\u30D1\u30EA\u30C3\u3002\u7518\u9178\u3063\u3071\u3044\u679C\u6C41\u304C\u5E83\u304C\u3063\u305F\u3002",5:"\u3075\u308F\u3063\u3068\u6EB6\u3051\u3066\u3001\u6307\u5148\u306B\u7802\u7CD6\u304C\u6B8B\u3063\u305F\u3002",6:"\u7126\u304C\u3057\u91A4\u6CB9\u306E\u9999\u308A\u304C\u9F3B\u306B\u629C\u3051\u305F\u3002",7:"\u30AB\u30E9\u30F3\u3002\u74F6\u306E\u4E2D\u3067\u30D3\u30FC\u7389\u304C\u9CF4\u3063\u305F\u3002"};function t(){na("#19172f","#8e3630");for(let s=0;s<32;s++)Tt(s*79%728,80+s*157%668,8+s%6*6,8+s%6*6,"#ffb75c25");if(Ne.save(),Ne.translate(360,385+Fn(Ke*3)*9),Ut!==7&&kt(-13,65,26,240,"#dfad69"),Ne.beginPath(),Ne.rect(-300,-320+i*185,600,550-i*185),Ne.clip(),Ut===3)Zi(0,-11,185,"#ff9d67","#ed2821","#730c21"),Tt(-76,-104,56,23,"#fff4d8cc",-.51),Tt(-128,-54,10,15,"#ffea99");else if(Ut===5)for(let s=0;s<24;s++)Zi(Fn(s*4)*109,Di(s)*129-40,98,"#fff4ef","#ffc3cc","#eea5c7");else if(Ut===6)for(let s=-2;s<=2;s++)for(let r=0;r<10;r++)Zi(s*48,r*45-238,27,(s+r)%5?"#fff698":"#e0a451","#efaf15","#88380f");else kt(-113,-99,226,301,"#64cccd",49),kt(-48,-254,96,196,"#83e2dd"),Tt(0,-90,111,67,"#64cccd"),Zi(0,-186,37,"#ffffff","#37adbe","#216583"),kt(-70,-272,140,49,"#1b69a2"),kt(-110,-25,220,130,"#fff5db"),Nt("\u30E9\u30E0\u30CD",0,42,48,"#185383"),kt(-91,-98,17,232,"#ffffffaa");Ne.restore(),Nt(i===3?"\u3054\u3061\u305D\u3046\u3055\u307E":Ut===7?"\u30BF\u30C3\u30D7\u3067\u98F2\u3080":"\u30BF\u30C3\u30D7\u3067\u3072\u3068\u53E3",360,742,35)}function n(){mt(Ut===7?1050:320,.16,.1,Ut===7?660:135),++i===3&&(tl.add(Ut),Gd("yoiSnacks",[...tl]),ea.textContent=e[Ut],Mn="eaten")}return{draw:t,down:n}}function oh(i){nl.draw(i);for(let e of el)e.t-=i,e.x+=e.vx*i,e.y+=e.vy*i,e.vy+=330*i,e.t>0&&Tt(e.x,e.y,5,5,e.color);if(el=el.filter(e=>e.t>0),Cs&&(Cs.t-=i)>0){let e=Math.max(157,Math.min(563,Cs.x)),t=Math.max(60,Cs.y-90+Cs.t*36);kt(e-153,t-30,306,60,"#0a1026e8",22),Nt(Cs.msg,e,t,31,Cs.color)}if(Mn==="play"&&nh[Ut]){let e=At+" / "+Vr()+" \u70B9\u3000\u3000\u6700\u9AD8 "+kr+"\u70B9";ea.textContent!==e&&(ea.textContent=e)}}function Ng(){let i=At>=Vr(),e=At>kr;kt(0,0,Xd,th,"#09082383",0),kt(72,201,576,398,"#261531",32),kt(79,208,562,384,"#ffd184",29),kt(83,212,554,376,"#fff1ce",26);for(let n=0;n<10;n++)for(let s=1;s<=4;s++)Ne.beginPath(),Ne.arc(96+n*59,578,s*7,Qo,2*Qo),Ne.strokeStyle="#c3855566",Ne.lineWidth=2,Ne.stroke();let t="#452336";Nt(Xt?"\u4E0A\u3000\u7D1A\u3000\u306E\u3000\u8A18\u3000\u9332":"\u672C\u3000\u65E5\u3000\u306E\u3000\u8A18\u3000\u9332",360,276,31,t),il(143,315,577,315,"#be8a58",2),Nt(At+" \u70B9",338,407,84,t),Nt(i?e?"\u81EA\u5DF1\u65B0\u8A18\u9332\uFF01":"\u304A\u898B\u4E8B\uFF01":"\u3042\u3068 "+(Vr()-At)+" \u70B9\u3067"+(Xt?"\u7686\u4F1D":"\u796D\u308A\u5370"),360,507,34,"#963326"),i&&(Ne.save(),Ne.translate(559,374),Ne.rotate(-.23),Jn(0,0,58,"#bb3722",6),Jn(0,0,50,"#bb3722",2),Nt(Xt?"\u7686\u4F1D":"\u5408\u683C",0,0,38,"#bb3722"),Ne.restore())}function Fg(i){if(Mn!=="play"||!ji)return;let e=Math.max(0,Math.min(.08,(i-Hd)/1e3));Hd=i,Ke+=e,oh(e),Mn==="end"&&Ng(),Mn==="play"&&(rh=requestAnimationFrame(Fg))}function Og(){cancelAnimationFrame(rh),At=Is=Ke=0,Ls=Cs=null,el=[],kr=ih((Xt?"yoiHard":"yoiBest")+Ut,0),nl=(nh[Ut]||Sb)(),cn("rules").textContent=xb[Ut]||"\u5E97\u4E3B\u300C\u3044\u3089\u3063\u3057\u3083\u3044\u3001\u3072\u3068\u3064\u3069\u3046\u305E\uFF01\u300D"}function Bg(){cn("mode").hidden=!0,Mn!=="preview"&&Og(),Mn="play",ta.hidden=!0,Hd=performance.now(),oh(0),rh=requestAnimationFrame(Fg)}function qd(i,e){let t=Hr.getBoundingClientRect();nl[i]?.((e.clientX-t.left)*Xd/t.width,(e.clientY-t.top)*th/t.height),Mn==="end"?Ng():Mn!=="play"&&oh(0)}function wb(i){Ls===i.pointerId&&(Ls=null,Mn==="play"&&qd(i.type==="pointerup"?"up":"cancel",i))}function zg(i,e,t){ji=!0,Lg=t,Ut=i,cn("hud").hidden=!0,cn("overlay").hidden=!1,cn("title").textContent=e,Xt=!1,kg()}function kg(){if(cn("mode").hidden=!nh[Ut],cn("mode").textContent=Xt?"\u4E26\u306B\u623B\u3059":"\u4E0A\u7D1A\u306B\u6311\u6226",Og(),Mn="preview",oh(0),ta.hidden=!1,ta.textContent="\u904A\u3076",!nh[Ut]){ea.textContent=tl.has(Ut)?"\u304A\u304B\u308F\u308A":"\u591C\u5E97\u306E\u5473\u898B",Bg();return}ea.textContent=(Xt?"\u4E0A\u7D1A\u3000":"\u4E26\u3000")+Vr()+"\u70B9\u3067"+(Xt?"\u7686\u4F1D":"\u796D\u308A\u5370")+"\u3000\u6700\u9AD8 "+kr+"\u70B9"}var cn,Hr,Ne,ji,Gn,cr,zr,Qo,Fn,Di,hr,ur,sh,Xd,th,On,fr,Pg,Ps,ea,ta,Ut,Lg,rh,Mn,Ke,Hd,At,Is,Cs,el,Ls,nl,kr,Xt,nh,xb,vb,Dg,Vr,tl,Vg=Mt(()=>{ad();Ig();cn=i=>document.getElementById(i),Hr=cn("board"),Ne=Hr.getContext("2d"),ji=!1,Gn=new Set;try{for(let i of JSON.parse(localStorage.uribooStamps||"[]"))[0,1,2,4,12,13,14,15,16].includes(i)&&Gn.add(i)}catch{}zr=!0;cn("sound").onclick=()=>{zr=!zr,eg(zr),cn("sound").textContent=zr?"\u97F3\u3000\u5165":"\u97F3\u3000\u5207",cr?.resume()};({PI:Qo,sin:Fn,cos:Di,hypot:hr,random:ur}=Math),sh=2*Qo,Xd=720,th=800,On="#fff1c6",fr="#f65040",Pg="#49cedd",Ps="#ffc153",ea=cn("score"),ta=cn("go"),Xt=!1;nh={0:_b,1:yb,2:Mb,4:bb,12:Qa,13:Qa,14:Qa,15:Qa,16:Qa},xb={16:"\u666F\u54C1\u3092\u30BF\u30C3\u30D7\u3002\u62BC\u3057\u305F\u307E\u307E\u52D5\u304B\u3057\u3066\u96E2\u3057\u3066\u3082OK\u3002\u771F\u3093\u4E2D\u306A\u3089\u4E00\u767A\u3001\u7AEF\u3067\u50BE\u3044\u305F\u3089\u6B21\u306E\u4E00\u56DE\u3067\u843D\u3061\u308B\uFF01",12:"\u4E0B\u306B\u5F15\u304D\u3001\u5DE6\u53F3\u3067\u65B9\u5411\u3092\u8ABF\u6574\u3002\u6C34\u8272\u306E\u8F2A\u304C\u7740\u5730\u70B9\u3002\u540C\u3058\u68D2\u306F\u4E00\u5EA6\u3060\u3051\u3002\u9023\u7D9A\u3067\u5165\u308C\u308B\u3068\u52A0\u70B9\uFF01",13:"\u98A8\u8239\u3092\u62BC\u3055\u3048\u3066\u4E0A\u306E\u6728\u67A0\u3078\u904B\u307C\u3046\u3002\u6025\u3050\u3068\u7CF8\u304C\u5207\u308C\u308B\u3002\u91D1\u306E\u8F2A\u306F4\u70B9\u3001\u307B\u304B\u306F1\u70B9\u3002",14:"\u5DE6\u53F3\u306B\u52D5\u304B\u3057\u96E2\u3059\u3068\u7389\u304C\u843D\u3061\u308B\u3002\u843D\u4E0B\u4E2D\u306F\u753B\u9762\u306E\u5DE6\u53F3\u3092\u30BF\u30C3\u30D7\u3057\u3066\u63FA\u3089\u305B\u308B\u30028\u70B9\u306E\u4F4D\u7F6E\u306F\u6BCE\u56DE\u5909\u5316\u3002",15:"\u540C\u3058\u5B57\u3092\u7E26\u6A2A\u306B3\u3064\u4EE5\u4E0A\u306A\u305E\u308B\u3002\u56DB\u89D2\u304F\u4E00\u5468\u3057\u3066\u6700\u521D\u306E\u7389\u306B\u623B\u308B\u3068\u3001\u540C\u3058\u5B57\u304C\u5168\u90E8\u6D88\u3048\u308B\uFF01",0:"\u30BF\u30C3\u30D7\u3067\u990C\u3002\u9577\u62BC\u3057\u3057\u3066\u7DD1\u306E\u8F2A\u3067\u96E2\u305D\u3046\u3002\u8D64\u30FB\u9ED2\u30FB\u91D1\u3092\u63C3\u3048\u308B\u305F\u3073\u306B3\u70B9\u8FFD\u52A0\u3002",1:"\u5473\u3092\u9078\u3073\u540C\u3058\u5370\u3092\u306A\u305E\u308B\u3002\u3072\u3068\u7B46\u30674\u500B\u3064\u306A\u3050\u3068\uFF0B3\u70B9\u3002\u5225\u306E\u5473\u306B\u89E6\u308C\u308B\u3068\u6E1B\u70B9\u3002",2:"\u8F2A\u3067\u8D64\u306F\u5DE6\u3001\u9752\u306F\u53F3\u3002PC\u306F F\u30FBJ\u3002\u91D1\u306E\u5E2F\u304C\u6765\u305F\u3089\u5DE6\u53F3\u4EA4\u4E92\u306B\u9023\u6253\uFF01",4:"\u7A74\u306B\u6D41\u3057\u3001\u9EC4\u91D1\u8272\u3067\u8FD4\u3057\u3066\u53D6\u308B\u3002\u4E21\u9762\u3068\u3082\u7DD1\u306E\u76EE\u76DB\u308A\u3067\uFF0B1\u70B9\u3002\u7126\u3052\u305F\u3089\u6368\u3066\u3088\u3046\u3002"},vb={0:14,1:32,2:2300,4:13,12:13,13:20,14:22,15:79,16:22},Dg={0:25,1:51,2:3850,4:24,12:23,13:39,14:32,15:100,16:35},Vr=()=>(Xt?Dg:vb)[Ut];tl=new Set(ih("yoiSnacks",[]));Hr.onpointerdown=i=>{Mn!=="play"||Ls!==null&&Ut!==2||(Ut!==2&&(Ls=i.pointerId,Hr.setPointerCapture(Ls)),qd("down",i))};Hr.onpointermove=i=>{Mn==="play"&&Ls===i.pointerId&&qd("move",i)};Hr.onpointerup=Hr.onpointercancel=wb;addEventListener("keydown",i=>{!i.repeat&&ji&&Mn==="play"&&Ut===2&&["KeyF","KeyJ"].includes(i.code)&&nl.down(i.code==="KeyF"?150:570)});ta.onclick=Bg;cn("back").onclick=()=>{ji=!1,Mn="closed",Ls=null,cancelAnimationFrame(rh),cn("overlay").hidden=!0,cn("hud").hidden=!1,Lg()};cn("mode").onclick=()=>{Xt=!Xt,kg()};document.addEventListener("visibilitychange",()=>{document.hidden?cr?.suspend():zr&&cr?.resume()})});var oS=x1(()=>{Dc();M0();qf();C0();jf();Qf();ed();V0();Dc();G0();K0();ad();og();lg();hg();fg();gg();_g();Mg();Yo();Rg();Ht();Vg();var le=i=>document.getElementById(i),Ft=Math.PI,{sin:qe,cos:Yt}=Math,Hg=72,Zt=()=>(Hg=Hg*16807%2147483647)/2147483647,xi=new ic({canvas:le("view"),antialias:!1}),gt=new Lo,Ge=new Wt(66,1,.047,235),Jg=b0();function $g(){xi.setPixelRatio(Jg.reset(innerWidth,innerHeight,devicePixelRatio)),xi.setSize(innerWidth,innerHeight,!1),Ge.aspect=innerWidth/innerHeight,Ge.fov=Ge.aspect<.85?72:57,Ge.updateProjectionMatrix()}$g();addEventListener("resize",$g);gt.fog=new sc(8095638,.0086);var ap=new yc(13097983,9798785,1.06);gt.add(ap);var vi=new Bo(16764055,1.72);vi.position.set(-3,4,-4);gt.add(vi);xi.shadowMap.enabled=!0;xi.shadowMap.type=wc;xi.shadowMap.autoUpdate=!1;xi.shadowMap.needsUpdate=!0;vi.position.set(-28,35,-17);vi.castShadow=!0;Object.assign(vi.shadow.camera,{left:-31,right:31,top:33,bottom:-33,near:1,far:105});vi.shadow.camera.updateProjectionMatrix();vi.shadow.mapSize.set(1536,1536);vi.shadow.normalBias=.025;vi.shadow.bias=-24e-5;function nn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new uc(n);return s.colorSpace=Dt,s.anisotropy=2,s}function Tb(i,e,t){let n=i.createLinearGradient(0,0,0,e);for(let[s,r]of t)n.addColorStop(s,r);i.fillStyle=n,i.fillRect(0,0,i.canvas.width,e)}var Qg=new $t,lh=new xn(1,16,11),pr=new Nn(1,1,1,20),Yr=new Bt,gi=new _t,Ab=new ht,rl=new Map,sl=new st,Ki=gt;function rt(i,e,t,n,s,r,o,a,l,c=0,h=0,u=0){sl.position.set(n,s,r),sl.rotation.set(c,h,u,"YXZ"),sl.scale.set(o,a,l),sl.updateMatrix();let f=i.uuid+e.uuid+Ki.uuid;rl.has(f)||rl.set(f,{g:i,m:e,parent:Ki,list:[]}),rl.get(f).list.push([sl.matrix.clone(),new ve(t)])}var ra=(i,e,t,n,s,r,o,a,l,c,h=gi)=>rt(Qg,h,i,e,t,n,s,r,o,a,l,c),hn=(i,e,t,n,s,r,o,a=gi)=>rt(lh,a,i,e,t,n,s,r,o),Ds=(i,e,t,n,s,r,o,a)=>rt(pr,gi,i,e,t,n,s,r,s,o,0,a);function e1(i,e,t,n,s,r,o=0,a=0){rt(Yr,new ht({map:i,side:lt,alphaTest:.4}),16777215,e,t,n,s,r,1,a,o)}var t1=new $s({map:nn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#ffb45bbb"),e.addColorStop(.28,"#ff632d44"),e.addColorStop(1,"#ef551100"),i.fillStyle=e,i.fillRect(0,0,128,128)}),blending:Yn,depthWrite:!1,transparent:!0});function Zr(i,e,t,n){let s=new gs(t1);s.position.set(i,e,t),s.scale.setScalar(n),gt.add(s)}for(let i=-20;i<=22;i+=7)for(let e=-6;e<=6;e++)Zr(e*.85,3.59+e*e*.029,i,1.68);var al=nn(1024,1024,(i,e,t)=>{i.fillStyle="#242030",i.fillRect(0,0,e,t);for(let s=0;s<16;s++)for(let r=-1;r<8;r++){let o=r*128+s%2*64,a=s*64,l=40+Zt()*12;i.fillStyle="#95868a",i.beginPath(),i.roundRect(o+1,a+1,126,62,4),i.fill(),i.fillStyle="rgb("+l+","+(l+2)+","+(l+14)+")",i.beginPath(),i.roundRect(o+1,a+2,126,61,3),i.fill()}let n=i.getImageData(0,0,e,t);for(let s=0;s<n.data.length;s+=4){let r=Zt()*24-12;for(let o=0;o<3;o++)n.data[s+o]+=r}i.putImageData(n,0,0)});al.wrapS=al.wrapT=on;al.repeat.set(3,15);var Eb=Z0(gt,al),Rb=new ht({map:nn(512,512,(i,e,t)=>{let n=i.createRadialGradient(256,256,0,256,256,256);n.addColorStop(0,"#ff9b47bc"),n.addColorStop(.48,"#ff803a56"),n.addColorStop(1,"#ff742000"),i.fillStyle=n,i.fillRect(0,0,e,t),i.globalCompositeOperation="destination-out";for(let s=0;s<8e3;s++)i.fillStyle="rgba(0,0,0,"+Zt()*.55+")",i.fillRect(Zt()*e,Zt()*t,Zt()*35,2)}),transparent:!0,depthWrite:!1,blending:Yn});function ep(i,e,t,n){rt(Yr,Rb,5649702,i,.012,e,t,n,1,-Ft/2)}var Cb=["\u5949\u7D0D","\u590F\u796D\u308A","\u7D0D\u6DBC"].map(i=>nn(128,448,e=>{e.textAlign="center",e.textBaseline="middle",e.fillStyle=e.strokeStyle="#ffedbf",e.lineWidth=4,e.beginPath(),e.arc(64,66,44,0,2*Ft),e.stroke(),e.font="bold 67px serif",e.fillText("\u796D",64,68),e.font="bold 96px serif",Array.from(i).forEach((t,n)=>e.fillText(t,64,265+(n-(i.length-1)/2)*109)),e.fillRect(10,428,108,4),e.fillRect(10,440,108,4)}));for(let i of[-1,1])for(let e=0;e<6;e++)e1(Cb[(e+1+i)%3],i*3.224,2.17,e*6-15,.53,1.81,-i*Ft/2);var yh=[],lp=[],Mh=["\u91D1\u9B5A\u3059\u304F\u3044","\u304B\u304D\u6C37","\u592A\u9F13\u904A\u3073","\u308A\u3093\u3054\u98F4","\u305F\u3053\u713C\u304D","\u7DBF\u3042\u3081","\u713C\u304D\u3082\u308D\u3053\u3057","\u30E9\u30E0\u30CD"],bh=new ht({map:nn(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#0b0614ee"),e.addColorStop(.55,"#10081277"),e.addColorStop(1,"#16091300"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),n1=[],aa=[],Ib=Gc(gt,!0),mi=m0(nn),Us=g0(nn),Pb=x0(),Lb=new _t({side:lt,map:nn(64,256,i=>{i.fillStyle="#343044",i.fillRect(0,0,64,256),i.fillStyle="#fff5d5",i.fillRect(0,0,14,256),i.fillRect(55,0,3,256),i.fillStyle="#dbac63";for(let e=0;e<256;e+=14)i.fillRect(20,e,2,7)})}),Gg=new _t({map:nn(512,64,i=>{i.fillStyle="#fff3d2",i.fillRect(0,0,512,64),i.fillStyle="#302d56";for(let e=0;e<512;e+=12)for(let t=6;t<64;t+=12)i.beginPath(),i.arc(e+(t%24===6?5:0),t,2.7,0,7),i.fill()})}),Db=new xn(1,8,6);function cp(i){let e=new Vi(i.map(([n,s])=>new fe(n,s)),32),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=Math.atan2(t.getX(n),t.getZ(n)),r=t.getY(n),o=1+.047*qe(9*s+3*r)+.017*Yt(13*s-5*r);t.setXYZ(n,t.getX(n)*o,r,t.getZ(n)*o)}return e.computeVertexNormals(),e}var ch=zc(),Ub=Us.map(i=>kc(i)),Nb=Us.map(i=>Nc(i)),Wg=new _t({vertexColors:!0}),Fb=[Xo(-1),Xo(1),Xo(1,!0)],tp=cp([[.173,.17],[.206,.21],[.201,.29],[.196,.4],[.19,.53],[.189,.66],[.193,.78],[.194,.94],[.158,1.09],[.211,1.3],[.205,1.345],[.108,1.396],[.05,1.398]]),Yd=cp([[.066,-.48],[.102,-.45],[.087,-.26],[.092,-.08],[.078,-.016],[.045,.014],[0,.02]]),Ob=new _t({map:nn(192,192,i=>{i.fillStyle="#f9edcd",i.beginPath(),i.arc(96,96,92,0,Ft*2),i.fill(),i.fillStyle="#1c2841",i.font="bold 132px serif",i.textAlign="center",i.textBaseline="middle",i.fillText("\u796D",96,103)}),alphaTest:.4}),Bb=new Ci(.034,.0027,5,26),zb=cp([[.099,0],[.105,.04],[.093,.25],[.098,.39]]),kb=new Ci(.108,.006,5,30),Xg=new vn({specular:16769718,shininess:55}),hh=[];function hp(i,e,t,n=!1,s=!1,r=!1,o=null){let a=o?.coat,l=o?.child,c=o?.elder,h=a==="jinbei"||a==="happi",u=h||a==="plain",f=o?.prop,d=[],g,x=new ft;gt.add(x),Ki=x,x.position.set(i,0,e),x.rotation.y=t,rt(Yr,bh,16777215,0,.025,0,1.06,1.26,1,-Ft/2);let m=o?.color??(r?1849189:[2706793,7612465,2247243,3748692,2835292][aa.length%5]),p=u?4798007:s?15655099:Zt()>.5?15373874:11742764,y=Zt()>.5?16104080:13997426,M=c?15393492:Zt()>.5?2431522:5058598,v=(U,B,k)=>{let O=new ft;return O.position.set(U,B,k),x.add(O),Ki=O,O},P=aa.length,T=Us[u?l?3:4:P%3===2?3:P%3],R=v(0,0,0),C=[],b=[],_=[],w=[];R.userData.folds=new Qe,rt(tp,Nb[s||r?3:Us.indexOf(T)],m,0,r?.62:h?.54:0,0,1,r?.56:h?.614:1,.69);for(let U of[-1,1])rt(Pb,Lb,16777215,0,0,U===1?.008:0,U,1,1);if(u){if(rt(pr,Us[2],p,0,.912,0,.201,.104,.148),rt(pr,gi,16177048,0,.932,0,.204,.007,.15),ra(p,.035,.915,-.156,.132,.087,.065,0,0,.14),a==="happi"){rt(Yr,Ob,16777215,0,1.172,-.154,.296,.296,1,0,Ft);for(let U of[-1,1])ra(1517369,U*.092,1.158,.143,.059,.367,.019,0,0,U*.16)}}else{rt(pr,Us[2],p,0,.999,0,.211,.198,.155);for(let U of[.909,1.087])rt(pr,gi,16764807,0,U,0,.212,.006,.157);if(rt(pr,gi,16108932,0,.997,0,.214,.014,.161),hn(16500087,0,.997,.163,.032,.019,.012),r)rt(pr,gi,16777215,0,1,.01,.207,.12,.152),rt(pr,gi,11675940,0,1,.01,.21,.045,.155);else if(s)ra(15458765,0,.822,.143,.326,.41,.021);else{for(let U of[-1,1])rt(lh,Us[2],p,U*.082,1.022,-.176,.112,.088,.061,.14,0,U*.39),rt(Yd,Us[2],p,U*.062,.99,-.189,.82,.49,.32,.13,0,U*.21);hn(16756814,0,1,-.205,.051,.055,.046)}}for(let U of[-1,1]){if(C.push(v(.177*U,1.319,0)),r)rt(Yd,gi,m,0,0,0,1,.61,1.18,-.97,0,.024*U),Ds(16313312,0,-.02,.258,.047,.25,.146),hn(y,0,.107,.283,.055,.059,.05);else{rt(ch,Ub[s?3:Us.indexOf(T)],m,0,0,0,1,1,1);let B=new ft;Ki.add(B),_.push(B),Ki=B;let k=U===1&&f==="fan";if(rt(Fb[f&&U===1?2:U===1?1:0],Wg,y,0,0,0,1,1,1),U===1&&f==="yo"){g=new ft,Ki.add(g),g.position.set(-.02,-.054,0),Ki=g,Ds(16313805,0,-.142,0,.004,.284),rt(lh,Xg,o.name==="\u3086\u3044"?15483254:1678575,0,-.381,0,.111,.132,.111);for(let O of[-1,0,1])rt(kb,gi,O===0?16759877:16775387,0,-.38+.029*O,0,1,1,1,Ft*.5+O*.24)}if(U===1&&(f==="apple"||f==="floss"))if(Ds(14855024,-.024,.067,.066,.009,.34,.51),f==="apple")rt(lh,Xg,14622742,-.024,.238,.163,.086,.098,.089),hn(16768952,-.07,.273,.227,.012,.024,.012);else for(let O=0;O<11;O++)hn(O%2?16771307:16764637,-.025+.068*Yt(O*2.4),.184+O*.022,.145+O*.011+.063*qe(O*2.4),.105,.119,.101);k&&(Ds(12684626,-.025,.012,.038,.009,.225,.51),hn(16771524,-.025,.157,.13,.128,.127,.015),hn(14563629,-.025,.157,.145,.073,.072,.009))}if(b.push(v(.083*U,.39,0)),r)Ds(1515576,0,.135,0,.081,.485),Ds(15852248,0,-.19,0,.061,.243),Ds(2503248,0,-.113,0,.067,.052),hn(4532258,0,-.335,.026,.065,.031,.127),hn(15719878,0,-.302,.03,.05,.029,.091);else{Ds(y,0,.5,0,.047,1),h&&(d.push(v(.084*U,.38,0)),rt(zb,T,a==="happi"?2634314:m,0,0,0,.94,1,1.18)),w.push(v(U*.088,0,0)),hn(4532258,0,.032,.024,.061,.025,.121),hn(y,0,.067,.022,.052,.031,.098);for(let B of[-1,1])rt(Db,gi,p,B*.025,.092,.044,.01,.009,.05,0,-B*.52)}}Ki=R,rt(mi.neck,Wg,y,0,0,0,1,1,1);let S=v(0,ko,.011),E=o?u?1:a==="bob"?2:0:r||s&&P%3!==0?1:P%4===0?2:0,L=l?1.08:u?1.04+.014*(P%4):.94+.033*(P%4);if(S.scale.setScalar(l?d0:f0),c){for(let U of[-1,1])rt(Bb,gi,4469800,U*.05,-.003,.131,1,.78,1,0,U*.31),ra(4469800,U*.103,.001,.065,.005,.006,.119,0,-.29*U);ra(4469800,0,0,.142,.04,.005,.005)}rt(mi.face,mi.faces[E===1?1:0],y,0,0,0,L,1,1),rt(mi.hairGeo[E],mi.hairMat,M,0,0,0,L,1,1);for(let U of[-1,1])hn(y,U*.114*L,-.015,.001,.019,.034,.022),hn(12020308,U*.122*L,-.015,.016,.01,.022,.008),E!==1&&hn(16767647,U*.121*L,-.052,.014,.008,.012,.008);if(o?.ties)for(let U of[-1,1])rt(mi.bun,mi.hairMat,M,.107*U,.048,-.083,.66,.75,.7,0,-U*.72),hn(16742737,.147*U,.067,-.048,.021,.022,.019);if(r||s&&E===1||a==="happi"){rt(mi.band,Gg,16777215,0,0,0,L,1,1);for(let U of[-1,1])rt(Yd,Gg,16777215,.052,.057,-.151,.197,.38,.08,.21,0,U*.46)}else if(E===0){rt(mi.bun,mi.hairMat,M,0,.119,-.108,1,1,1);for(let U=0;U<6;U++)hn(16745572,.12,.101+.027*qe(U*1.047),.03+.027*Yt(U*1.047),.017,.018,.018);hn(16435269,.137,.101,.03,.012,.012,.012)}x.scale.setScalar(s?.966+.023*(P%5):.88+Zt()*.14),r&&x.scale.setScalar(1),o&&(x.scale.setScalar(o.scale),u&&!l&&(x.scale.x*=1.13)),S.userData.expression=new Qe;let z={home:t,guest:o,balloon:g,thighs:d,hello:0,fan:f==="fan",carry:r,p:x,body:R,head:S,arms:C,legs:b,ankles:w,hands:_,gait:Oc(P*.38196),watch:0,lookTime:0,vendor:s,walk:n,pause:0,seed:Zt()*12};return aa.push(z),o&&lp.push(z),Ki=gt,z}var Vb=new $s({map:nn(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,32);e.addColorStop(0,"#ffedd6bb"),e.addColorStop(1,"#fff6f200"),i.fillStyle=e,i.fillRect(0,0,64,64)}),transparent:!0,depthWrite:!1}),Hb=new N(0,1,0),Zd=new N;function Gb(i,e){for(let t of hh)t.greeting=Math.max(0,t.greeting-e);for(let t of hh)t.previous=t.distance,t.wait=!1;_0(hh,e);for(let t of aa){if(t.carry)continue;let{p:n,walk:s,party:r,guest:o}=t;t.hello=Math.max(0,t.hello-e);let a=Be.smoothstep(t.hello,0,.53);if(s){let{x:l,z:c,angle:h}=Xf(r,t.inner),u=r.stop>0,d=Math.abs(c)<16.7&&Math.abs(It.x)<.8?.29*(1-Be.smoothstep(Math.abs(c-It.z),.8,2.65)):0,g=u?.194:d;t.nextX=rr(n.position.x,l+Math.sign(l)*g,9,e),t.nextZ=c,!fn.active&&Math.hypot(t.nextX-It.x,c-It.z)<t.block.r&&(r.wait=!0),t.pause=r.stop,t.facing=u?Math.sign(l)*Ft*.5:h}if(o){let c=(a>0?Math.atan2(Ge.position.x-n.position.x,Ge.position.z-n.position.z):t.facing??t.home)-n.rotation.y;n.rotation.y+=Math.atan2(qe(c),Yt(c))*Math.min(1,e*5.3)}}for(let t of aa){if(t.carry)continue;t.walk&&(t.party.wait?t.party.distance=t.party.previous:t.p.position.set(t.nextX,0,t.nextZ));let{p:n,body:s,arms:r,legs:o,walk:a,vendor:l,head:c,seed:h,guest:u,friend:f}=t,d=Be.smoothstep(t.hello,0,.53),g=f&&!t.hello?.5+.5*qe(i*1.29+t.party.id*2.5):0,x=g*g,m=f?Math.atan2(f.p.position.x-n.position.x,f.p.position.z-n.position.z)-n.rotation.y:0,p=Be.clamp(Math.atan2(qe(m),Yt(m)),-1,1)*x;n.visible=l||!fn.active;let y=Bc(t.gait,n.position,n.rotation.y,n.scale.x,1,e);Uc(s.userData.folds,y,i+h,e);let{weight:M,swing:v,shift:P,lift:T}=y,R=qe(i*1.87+h),C=Ge.position.x-n.position.x,b=Ge.position.z-n.position.z,_=Math.atan2(C,b)-n.rotation.y,w=Math.atan2(qe(_),Yt(_)),S=Math.hypot(C,b),E=S<(l?3.65:2.85)&&Math.abs(w)<(l?1.18:.98);t.lookTime=E?t.lookTime+e:0;let L=E&&(l||t.lookTime<1.6||qe(i*.94+h)>.7);t.watch=rr(t.watch,L?1:0,L?5:2.6,e);let z=Math.max(t.watch,d),U=l&&t.lookTime<1.5?qe(t.lookTime*Ft/1.5)**2:0,B=qe(i*(1.47+.046*h)+h),k=z*w*.71+(1-z)*(.13*B+.69*p);c.rotation.y=rr(c.rotation.y,k,6,e);let O=Math.atan2(n.position.y+1.54*n.scale.y-Ge.position.y,Math.max(.6,S));c.rotation.x=rr(c.rotation.x,(1-z)*(l?.29+.084*B:u?.child?-.095-.24*x:f?.guest.child?.06+.21*x:.036)+z*Be.clamp(O,-.23,.23)+U*.158,7,e),c.rotation.z=.032*qe(.96*i+h)-z*.047;let te=Math.pow(Math.max(0,Yt(i*(1.39+.04*h)+h+qe(i*.87+h)*.36)),190),se=(l?.13:.07)+z*(l?.83:.42)+.28*x+.29*d+.045*R,Y=Be.clamp(1.9*(w-c.rotation.y),-1,1)*z+.085*qe(i*3.3+h);c.userData.expression.set(te,se,Y,Math.max(U,d,t.inner?x:0)*(.5+.5*qe(17*i))),s.rotation.y=-.091*v+(l?.12*B:0)+.19*z*w+.15*p,s.rotation.x=l?.063+.07*U:.026*M,s.rotation.z=.014*R+.48*P,s.position.set(P,.0045*R+T,0),c.position.set(0,ko,.011).applyQuaternion(s.quaternion).add(s.position);for(let $=0;$<2;$++){let H=$?1:-1,j=y.feet[$],W=t.ankles[$];W.position.set(j.x,j.y,j.z),W.rotation.x=j.pitch;let D=o[$];if(D.position.copy(W.position),D.position.y+=.071,Zd.set(H*.084+P,(t.thighs.length?.46:.35)+T,.34*j.z+.031*M).sub(D.position),D.scale.y=Zd.length(),D.quaternion.setFromUnitVectors(Hb,Zd.normalize()),t.thighs.length){let G=t.thighs[$];G.position.set(H*.084+P,.389+T,.34*j.z+.031*M),G.rotation.x=-.75*j.z}let V=r[$];V.position.set(.179*H,1.311,.004).applyQuaternion(s.quaternion).add(s.position);let X=l?qe(i*(1.47+.046*h)+h+$*2.13):0,q=!l&&t.fan&&$===1?(1-M)*(.5+.5*qe(i*3.4+h)):0,Q=$===0?d*Be.smoothstep(2.45-t.hello,0,.32):0,re=$===1&&(u?.prop==="apple"||u?.prop==="floss"),de=re?-.97-.24*B:l?-.89-.23*X+.24*U:-.23-.14*(1-M)-.64*q-.08*H*v;V.rotation.set(l?-.32-.21*X+.17*U:-.29*H*v-.085-.22*q,s.rotation.y-(l?.24*H:0),H*(.119+.043*R+(l?.09*X:0)),"YXZ"),V.rotation.z-=Q*(.79+.19*qe(i*12)),V.rotation.x-=Q*.8,re&&(V.rotation.x=-.24+.08*B),V.userData.bend=de-1.61*Q,Vc(t.hands[$],V.userData.bend,.085*B+.44*q)}t.balloon&&(t.hands[1].getWorldQuaternion(t.balloon.quaternion).invert(),t.balloon.rotation.z+=.19*qe(i*4+h),t.balloon.scale.y=.86+.14*qe(i*7+h))}for(let{sprite:t,x:n,z:s,k:r}of n1){let o=(i*.63+r*.317)%1;t.position.set(n+.116*qe(i*2+r),1.17+.81*o,s+.15*Yt(i+r)),t.scale.set(.082+.22*o,.16+.46*o,1),t.material.opacity=.109*qe(Ft*o)}Ib(i)}function i1(i,e,t){yh.push({s:i,z:e,id:t});for(let n of[-1,1])Zr(i*2.54,1.87,e+n*1.99,1.8),Zr(i*3.72,1.95,e+n*1.27,2.7),ep(i*2.48,e+n*1.9,3.5,4);if(rt(Yr,bh,16777215,i*2.95,.02,e,1.9,6,1,-Ft/2),ep(i*2.9,e,6.5,6),hp(i*4.47,e,-i*Ft/2,!1,!0),t===4||t===6)for(let n=0;n<14;n++){let s=new gs(Vb.clone());gt.add(s),n1.push({sprite:s,k:n,x:3.2*i,z:e+(Zt()-.5)*2})}}for(let i of[-1,1])(i<0?[0,4,2,5,7,12]:[3,1,6,13,14,15]).forEach((e,t)=>i1(i,12-t*6,e));for(let[i,e]of Wf.entries()){let t=i<7,n=i%2?-1:1,s=y0(i);t&&hh.push(s);let r=e.map((o,a)=>{let{x:l,z:c,angle:h}=t?Xf(s,a):{x:n*2.055,z:[12,6,0,-12][i-7]+(a?-.56:.49),angle:n*Ft/2},u=hp(l,c,h,t,!1,!1,o);return u.party=s,u.inner=a,u});r[0].friend=r[1],r[1].friend=r[0]}i1(-1,17.38,16);var Wb=k0(gt,yh,nn,bh);for(let i of[-22,20]){let e=i<0?1:-1;e1(nn(128,192,t=>{t.fillStyle="#ffe3a3",t.font="bold 72px serif",t.fillText("\u5949",28,80),t.fillText("\u7D0D",28,164)}),0,5.02,i+e*.24,.71,1,e>0?0:Ft)}for(let i=-4;i<=4;i++)Zr(i,3.65,-29.43,2);for(let i of[-1,1])for(let e of[-26,-23,18])e===18&&i<0||(Zr(i*3.55,1.82,e,3),ep(i*3.55,e,5,5));var xr=rg(gt,nn,Zr,mt),s1=[];for(let i of[-1,1])for(let e of[-1.98,-1.24,1.24,1.98]){let t=hp(e,35,Ft/2,!1,!1,!0);s1.push({actor:t,offset:e,side:i})}var Ji,uh=-5,qg=-1,Fi=!1,la=0,fh=0,dh={x:15.87*qe(uh*.075),z:34.78,w:2.17,d:.64,r:.68},Sh=[...U0(),dh];for(let i of lp)i.block={get x(){return i.p.position.x},get z(){return i.p.position.z},r:.305+.29*i.p.scale.x},Sh.push(i.block);var jd=0;function Xb(i){jd+=i;let e=15.87*qe((uh+i)*.075);(fn.active||Fc(It.x-e+dh.x,It.z,dh)>=0)&&(uh+=i);let t=uh,n=t*.075,s=15.87*qe(n),r=34.78+.056*qe(4*t),o=Yt(n)>0?1:-1;dh.x=s;let a=jd*Ft/.48,l=.047*qe(2*a)+fh*.105;fh=Math.max(0,fh-i*2.3),Ji.visible=!fn.active,Ji.position.set(s,6+l,r),Ji.rotation.set(.046*qe(a),0,.018*Yt(a));for(let{actor:u,offset:f,side:d}of s1){let{p:g,body:x,arms:m,legs:p,head:y}=u;g.visible=Ji.visible,g.position.set(s+f,6,r+.676*d);let M=o*Ft/2;g.rotation.y+=(M-g.rotation.y)*Math.min(1,i*7);let v=qe(a+.2*f)*(.12+.35*Math.abs(Yt(n))),P=l+f*Ji.rotation.z-d*.49*Ji.rotation.x;x.position.y=P,y.position.y=ko+P,y.rotation.y=.15*qe(a+f),y.rotation.x=.08*Yt(a);for(let T=0;T<2;T++){p[T].rotation.x=T?v:-v,m[T].position.y=1.339+P;let R=(T?1:-1)===d*o;m[T].rotation.x=R?0:1.38+.22*v,m[T].rotation.y=R?0:.16*(T?1:-1)}}let c=Math.floor(jd/.48);if(c!==qg){qg=c;let u=Fi?1:Math.max(0,1-Math.hypot(It.x-s,It.z-r)/15);ei&&!fn.active&&!Fs&&u>.01&&(mt(c%2?161:108,.31,.15*u,49),c%4===0&&mt(1440,.53,.034*u,1430))}if(!Fi)return;let h=Ge.aspect<.85?1.65:1;la===0&&Ge.position.set(s+3.95*h,8.54,r+3.54),la===1&&Ge.position.set(s+6.38*h,7.44,r+1.11),la===2&&Ge.position.set(s-5.52*h,12.51,r+6.85*h),Ge.lookAt(s,7.86,r)}var Gr=mg({world:gt,texture:nn,gradient:Tb,rand:Zt,box:ra,shape:rt,ball:hn,pole:Ds,cube:Qg,lit:Ab,glow:Zr,flat:Yr});R0(gt);var ph=new Map;for(let{g:i,m:e,parent:t,list:n}of rl.values()){let s=i.uuid+e.uuid+(t===gt?"fixed":"live");ph.has(s)||ph.set(s,{g:i,m:e,instances:[]});let r=ph.get(s).instances,o=t;for(;o!==gt&&o.parent!==gt;)o=o.parent;for(let[a,l]of n)r.push({matrix:a,col:l,parent:t,actor:o})}rl.clear();var r1=[],Yg=new Fe,Kd=new Un(new N,1.63),Zg=new ms;for(let{g:i,m:e,instances:t}of ph.values()){let n=i===tp||i===mi.face||i===ch,s=new gn(n?i.clone():i,e,t.length);if(n){let r=i===ch?1:4;s.geometry.setAttribute(i===ch?"elbow":i===tp?"folds":"expression",new xs(new Float32Array(t.length*r),r).setUsage(Ic))}e.isMeshLambertMaterial&&(s.receiveShadow=!0),t[0].parent!==gt&&!e.transparent&&s.layers.enable(3),t.forEach(({matrix:r,col:o},a)=>{s.setMatrixAt(a,r),s.setColorAt(a,o)}),t[0].parent!==gt&&(r1.push({mesh:s,instances:t}),s.frustumCulled=!1,s.instanceMatrix.setUsage(Ic),s.instanceColor.setUsage(Ic)),gt.add(s)}function qb(){Zg.setFromProjectionMatrix(Yg.multiplyMatrices(Ge.projectionMatrix,Ge.matrixWorldInverse));for(let{p:i}of aa)Kd.center.copy(i.position),Kd.center.y+=.86,i.userData.draw=i.visible&&Zg.intersectsSphere(Kd),i.userData.draw&&i.updateMatrixWorld();for(let{mesh:i,instances:e}of r1){let t=0,{elbow:n,expression:s,folds:r}=i.geometry.attributes;for(let{matrix:o,parent:a,col:l,actor:c}of e)!c.userData.draw||!a.visible||(r&&a.userData.folds.toArray(r.array,t*4),s&&a.userData.expression.toArray(s.array,t*4),n&&n.setX(t,a.userData.bend),i.setMatrixAt(t,Yg.multiplyMatrices(a.matrixWorld,o)),i.setColorAt(t++,l));r&&(r.needsUpdate=!0),s&&(s.needsUpdate=!0),n&&(n.needsUpdate=!0),i.count=t,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0}}var Jd=Array.from({length:6},()=>{let i=new $e,e=new Float32Array(1080*3),t=new Float32Array(e.length);i.setAttribute("position",new Ot(e,3)),i.setAttribute("color",new Ot(t,3));let n=new ki(i,new St({vertexColors:!0,transparent:!0,blending:Yn,depthWrite:!1,uniforms:{life:{value:0},pixels:{value:1}},vertexShader:`varying vec3 flame;uniform float life,pixels;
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
   }`}));return n.frustumCulled=!1,n.visible=!1,gt.add(n),{mesh:n,geo:i,pos:e,rgb:t,t:6}}),Wr=10,$n=0,ia=0,mh=0;function Yb(i){if(mh=Math.max(0,mh-i),Wr+=i,$n=Math.max(0,$n-i),Wr>($n?$n<4?.43:.86:!ei&&!Pn?2.35:6.5)){Wr=0;let e=Jd[ia++%Jd.length];e.mesh.position.set($n?qe(ia*2.4)*(Pn?Math.min(11,Ge.aspect*12):15):Zt()*24-12,21+Zt()*9,-45),e.t=ei||Pn?0:.81,e.radius=$n?6+Zt()*5:7,e.shape=$n&&Gn.size>=8&&ia%2===0?3:ia%3;let t=mh>0&&!Pn&&!fn.active;t&&(e.shape=3);let n=new ve([16761941,16737692,6683391,11240703,16744504][ia%5]);for(let s=0;s<180;s++){let r=t?new ve().setHSL((s*2.39996/(2*Ft)+ia*.11)%1,.91,.64):s%6===0?new ve(16772029):n;for(let o=0;o<6;o++)r.clone().multiplyScalar((1-o/6)**2).toArray(e.rgb,18*s+o*3)}e.geo.attributes.color.needsUpdate=!0,(ei||Pn)&&!ji&&sg(e.mesh.position,Ge.position.distanceTo(e.mesh.position))}for(let e of Jd)if(e.t+=i,e.mesh.visible=e.t<2.8,!!e.mesh.visible){for(let t=0;t<180;t++){let n=t/90-1,s=t*2.39996,r=Math.sqrt(1-n*n);for(let o=0;o<6;o++){let a=Math.max(0,e.t-o*.042),l=e.radius*(.935+.084*qe(87.43*t)+.032*Yt(t*33.1))*(1-Math.exp(-a*1.86))*(e.shape===1&&t%2?.59:1),c=t*18+o*3;if(e.shape===3){let h=l*(.74+.26*Yt(5*s));e.pos[c]=h*Yt(s),e.pos[c+1]=h*qe(s)-a*a*.69,e.pos[c+2]=0;continue}e.pos[c]=l*Yt(s)*(e.shape===2?1:r),e.pos[c+1]=(e.shape===2?qe(s):n)*l-a*a*1.02,e.pos[c+2]=e.shape===2?0:l*r*qe(s)}}e.mesh.material.uniforms.life.value=e.t,e.mesh.material.uniforms.pixels.value=xi.domElement.height,e.geo.attributes.position.needsUpdate=!0}}var Ns=vg(gt,nn,bh,mi),It=Ns.root.position;It.set(0,12,50.61);var ei=!1,qt=0,tn=-.207,o1=0,gh=0,xh=0,un=null,vh=null,ot=null,ca=0,Xr=0,qr=0,$i=!1,Qn=!1,oa=!1,jg=0;Ge.rotation.order="YXZ";var ti=new Set,np=le("stick"),_h=le("view");function Qi(i,e=3600){clearTimeout(jg),le("hint").textContent=i,le("hint").hidden=!1,jg=setTimeout(()=>le("hint").hidden=!0,e)}function a1(){if(!ei||fn.active||ji||es.open)return;let i=le("hud").classList.toggle("clear");le("scenic").setAttribute("aria-pressed",String(i)),vr(),ti.clear()}le("scenic").onclick=a1;function l1(){$i=!$i,le("lens").textContent=$i?"\u8FFD\u5F93":"\u4E3B\u89B3",tn=$i?0:-.154,Qn=!1}le("lens").onclick=l1;le("run").onclick=()=>{oa=!oa,le("run").textContent=oa?"\u6B69\u304F":"\u8D70\u308B",le("run").classList.toggle("fast",oa)};function c1(i){if(i.pointerId===vh){let e=np.getBoundingClientRect(),t=i.clientX-e.left-e.width/2,n=i.clientY-e.top-e.height/2,s=Math.max(34,Math.hypot(t,n));gh=t/s,xh=n/s,le("knob").style.transform="translate("+gh*34+"px,"+xh*34+"px)"}else if(un&&un.id===i.pointerId){if(!un.dragging&&Math.hypot(i.clientX-un.x,i.clientY-un.y)<6)return;un.dragging=!0,qt-=(i.clientX-un.x)*.0054,tn=Be.clamp(tn-(i.clientY-un.y)*.0045,-1.13,1.22),Qn=!0,un.x=i.clientX,un.y=i.clientY}}np.onpointerdown=i=>{np.setPointerCapture(i.pointerId),vh=i.pointerId,c1(i)};_h.onpointerdown=i=>{un||(xr.stop(),_h.setPointerCapture(i.pointerId),un={id:i.pointerId,x:i.clientX,y:i.clientY})};addEventListener("pointermove",c1);var Ui=new Set;try{for(let i of JSON.parse(localStorage.yoiGreetings||"[]"))Wf[i]&&Number.isInteger(i)&&Ui.add(i)}catch{}var $d=new Sc,Qd=new N,ah=new N;function Zb(i){if(!ei||ji||Pn||Fi||Fs||fn.active||es.open||gr.busy||le("hud").classList.contains("clear"))return;let e=_h.getBoundingClientRect();$d.setFromCamera({x:2*(i.clientX-e.left)/e.width-1,y:1-2*(i.clientY-e.top)/e.height},Ge);let t=null,n=1/0;for(let l of lp){let c=l.p;if(!c.userData.draw||c.position.distanceTo(It)>8)continue;Qd.copy(c.position),Qd.y=.24*c.scale.y,ah.copy(c.position),ah.y=1.56*c.scale.y;let h=$d.ray.origin.distanceTo(ah),u=Math.sqrt($d.ray.distanceSqToSegment(Qd,ah));if(u>Math.max(.25*c.scale.x,.026*h))continue;let f=h+u*3;f<n&&(t=l,n=f)}if(!t)return;let{guest:s,party:r}=t;t.hello=2.45,r.greeting=2.65;let o=Ui.size;if(Ui.add(r.id),o!==Ui.size){try{localStorage.yoiGreetings=JSON.stringify([...Ui])}catch{}mt(630+o*30,.29,.055)}let a=o===2&&Ui.size===3?"\u8679\u306E\u82B1\u706B\u304C\u54B2\u304F\u3088\u3002\u6708\u898B\u53F0\u304B\u5883\u5185\u3078\uFF01":Ui.size<3?"\u3054\u3042\u3044\u3055\u3064\u3000"+Ui.size+" / 3 \u7D44":"";Qi(s.name+"\u300C"+s.line+"\u300D"+(a?`
`+a:""),4500)}function vr(i){i?.type==="pointerup"&&un?.id===i.pointerId&&!un.dragging&&Math.hypot(i.clientX-un.x,i.clientY-un.y)<7&&Zb(i),(!i||i.pointerId===vh)&&(vh=null,gh=xh=0,le("knob").style.transform=""),(!i||un?.id===i.pointerId)&&(un=null)}for(let i of["pointerup","pointercancel"])addEventListener(i,vr);addEventListener("blur",()=>{ti.clear(),vr()});addEventListener("keydown",i=>{if(Pn&&i.code==="Escape"){le("exitFilm").click();return}if(!(!ei||es.open||fn.active||gr.busy)){if(Fi){i.code==="Escape"&&le("leaveParade").click(),i.code==="KeyP"&&gr.requestShot(),i.code==="Space"&&!i.repeat&&(i.preventDefault(),le("cheer").click());return}if(Fs){i.code==="Escape"&&le("bank").click(),i.code==="KeyP"&&gr.requestShot();return}if(ji){i.code==="Escape"&&le("back").click();return}ti.add(i.code),!i.repeat&&(i.code==="KeyE"&&ot&&le("action").click(),i.code==="KeyV"&&l1(),i.code==="KeyP"&&gr.requestShot(),i.code==="KeyT"&&le("clock").click(),i.code==="KeyH"&&a1(),i.code==="KeyM"&&le("place").click(),i.code==="KeyR"&&hl())}});function hl(){xr.stop(),vr(),$i=!1,le("lens").textContent="\u4E3B\u89B3",qt=0,Qn=!1,tn=-.12}le("north").onclick=hl;addEventListener("keyup",i=>ti.delete(i.code));le("start").onclick=()=>{ei=!0,le("intro").hidden=!0,le("hud").hidden=!1,Wd(),Qi(matchMedia("(pointer:fine)").matches?"WASD \u79FB\u52D5\u3000Shift \u8D70\u308B\u3000\u30C9\u30E9\u30C3\u30B0 \u8996\u70B9\u3000E \u8ABF\u3079\u308B\u3000M \u5730\u56F3":"\u5DE6\u4E0B\u3067\u6B69\u304F\u3000\u53F3\u5074\u3092\u306A\u305E\u3063\u3066\u898B\u56DE\u3059",5500)};var Pn=!1,Ni=0,mr=0,Fs=!1,ll=H0(()=>{Wr=9,$n=9},od);le("tour").onclick=()=>{Wd(),ha(),Pn=!0,ll.start(),le("intro").hidden=!0};le("exitFilm").onclick=()=>{Pn=!1,ll.stop(),xr.stop(),hl(),$n=0,mr=Ni>.5?1:0,le("clock").textContent=mr?"\u5915\u3078":"\u591C\u3078",le("start").click()};var jb=new ve(8095638),Kb=new ve(1648961),Jb=new ve(16764055),$b=new ve(10270975);function ha(){vr(),ti.clear(),Xr=qr=0}var gr=ag(_h,mt,ha);le("clock").onclick=()=>{mr=1-mr,le("clock").textContent=mr?"\u5915\u3078":"\u591C\u3078",Qi(mr?"\u591C\u306E\u5E33\u304C\u4E0B\u308A\u308B\u3002":"\u5915\u66AE\u308C\u306E\u753A\u3078\u3002",1900)};le("leaveParade").onclick=()=>{ha(),Fi=!1,le("parade").hidden=!0,le("hud").hidden=!1};le("cheer").onclick=()=>{fh=1,mt(228,.23,.08,66),mt(1260,.52,.039,1310)};le("paradeShot").onclick=gr.requestShot;le("switchView").onclick=()=>{la=(la+1)%3};le("bank").onclick=()=>{ha(),Fs=!1,le("watch").hidden=!0,le("hud").hidden=!1};function Qb(i){Ni+=(mr-Ni)*(1-Math.exp(-i*1.64)),ap.intensity=1.06-.54*Ni,vi.color.copy(Jb).lerp($b,Ni),vi.intensity=1.72-1.06*Ni,gt.fog.color.copy(jb).lerp(Kb,Ni),ol.intensity=3.85+Ni*1.35}var up=!1;try{up=localStorage.yoiRiver==="1"}catch{}le("action").onclick=()=>{if(ot){if(vr(),ti.clear(),Xr=qr=0,le("hint").hidden=!0,ot.id===17){Fi=!0,la=0,le("parade").hidden=!1,le("hud").hidden=!0;return}if(ot.id===18){xr.call(),le("hint").hidden=!0,qt=Ft,tn=-.25,Qn=!0;return}if(ot.id===19){qt=ca=Ft,Qn=!1,tn=-.12,Qi("\u7AF9\u6797\u306E\u5148\u306B\u3001\u86CD\u306E\u6C60\u304C\u3042\u308A\u307E\u3059\u3002");return}if(ot.id===11||ot.id===9){let i=ot.id===11;gr.compose(i,e=>{if(i){up=Fs=!0;try{localStorage.yoiRiver="1"}catch{}Gr.river.launch(e),le("watch").hidden=!1,le("hud").hidden=!0,mt(880,1.8,.06,650)}else{d1(e),_r.visible=!0;try{localStorage.yoiWish="1"}catch{}It.z=-24.69,It.x=4.91,qt=-Ft/2,tn=-.214,Qn=!0,Qi("\u9858\u3044\u3092\u7D75\u99AC\u306B\u8A17\u3057\u305F\u3002",2300),mt(1180,.65,.085,790)}});return}if(ot.id===10){qt=Ft/2,tn=-.39,Qn=!0,Qi("\u3072\u3093\u3084\u308A\u3057\u305F\u6C34\u304C\u3001\u6307\u5148\u3092\u4F1D\u3063\u305F\u3002"),mt(380,.65,.085,1150);return}if(ot.id===8){qt=0,tn=It.z>30?.118:.66,Qn=!0,Wr=10,Gn.size>=4&&($n=Gn.size>=8?36:18),Ui.size>=3&&(mh=6,$n=Math.max($n,6)),mt(980,1.5,.07);return}zg(ot.id,Mh[ot.id],()=>{ti.clear(),Gn.size>=4&&(Wr=5)})}};Object.assign(Mh,{16:"\u5C04\u7684",12:"\u8F2A\u6295\u3052",13:"\u30E8\u30FC\u30E8\u30FC\u91E3\u308A",14:"\u30B9\u30DE\u30FC\u30C8\u30DC\u30FC\u30EB",15:"\u82B1\u706B\u5408\u308F\u305B"});var h1=["\u990C\u3067\u96C6\u3081\u3066\u3001\u4E00\u6C17\u306B\u3059\u304F\u304A\u3046","\u4E09\u676F\u3001\u304D\u308C\u3044\u306B\u4ED5\u4E0A\u3052\u3066\u306D","\u592A\u9F13\u306E\u97F3\u306B\u5408\u308F\u305B\u3066\u304A\u3044\u3067","\u3071\u308A\u3063\u3068\u3001\u3072\u3068\u53E3\u3069\u3046\u305E","\u713C\u304D\u305F\u3066\u304C\u4E00\u756A\u3060\u3088","\u3075\u308F\u3075\u308F\u3001\u3067\u304D\u305F\u3066\u3060\u3088","\u91A4\u6CB9\u306E\u7126\u3052\u305F\u3044\u3044\u5302\u3044","\u51B7\u3048\u3066\u308B\u3088\u3001\u4E00\u672C\u3069\u3046\u305E"];Object.assign(h1,{16:"\u91D1\u306E\u3060\u308B\u307E\u306F\u4E94\u70B9\u3060\u3088",12:"\u52D5\u304F\u7684\u3092\u72D9\u3063\u3066\u4E03\u6295\u52DD\u8CA0",13:"\u7D19\u3072\u3082\u304C\u5207\u308C\u306A\u3044\u3088\u3046\u306B\u306D",14:"\u771F\u3093\u4E2D\u306B\u843D\u3061\u305F\u3089\u516B\u70B9\u3060\u3088",15:"\u56DB\u89D2\u304F\u3064\u306A\u3044\u3067\u4E00\u6589\u958B\u82B1"});var cl="",es=le("book");le("place").onclick=()=>{vr(),ti.clear(),Xr=qr=0,le("list").replaceChildren();let i=It,e=(t,n,s)=>{let r=document.createElement("div");return r.textContent=(n?"\u6E08\u3000":"\u25CB\u3000")+t+"\u3000"+s,n&&(r.className="collected"),le("list").appendChild(r),r};for(let t of[16,12,13,14,15,0,1,2,4,3,5,6,7]){let n=yh.filter(c=>c.id===t).sort((c,h)=>Math.abs(c.z-i.z)-Math.abs(h.z-i.z))[0],s=n.z-i.z,r=Gn.has(t)||tl.has(t),o=document.createElement("button");o.className="shopLink"+(r?" collected":"");let a=document.createElement("b"),l=document.createElement("span");a.textContent=(r?"\u6E08\u3000":"")+Mh[t],l.textContent=(n.s<0?"\u897F":"\u6771")+Math.round(Math.hypot(n.s*2.76-i.x,s))+"m\u3000"+([3,5,6,7].includes(t)?"\u5473\u898B":Ug(t))+" \u3009",o.append(a,l),o.onclick=()=>{es.close(),ha(),It.set(n.s*.84,0,n.z),Jf(It,Sh),ca=qt=-n.s*Ft/2,Qn=!1,tn=-.09,ot=n,le("hud").classList.remove("clear"),le("action").click()},le("list").appendChild(o)}e("\u706F\u7C60\u6D41\u3057",up,"\u6A4B\u306E\u897F\u7AEF"),e("\u7D75\u99AC",_r.visible,"\u5883\u5185\u306E\u6771"),es.showModal()};le("arcades").onclick=()=>{ei||le("start").click(),le("place").click()};function u1(i,e,t){es.close(),ha(),le("hud").classList.remove("clear"),It.set(i,Xi(e,i),e),Ns.root.rotation.y=qt=ca=t,Qn=!1,tn=-.12,ot=null,le("hint").hidden=!0,cl=""}le("toGrove").onclick=()=>u1(0,57.8,Ft);le("toBridge").onclick=()=>{u1(0,36.94,0),ot={id:17},le("action").click()};le("closeBook").onclick=()=>es.close();var fn=cg(gt,t1,mt);function eS(){ei||le("start").click(),le("hud").classList.remove("clear"),ti.clear(),vr(),hl(),$i=!1,oa=!1,le("run").classList.remove("fast"),le("run").textContent="\u8D70\u308B",le("lens").textContent="\u4E3B\u89B3",It.set(0,12,50.61),ca=Xr=qr=0,Ns.root.rotation.y=0,tn=-.27,le("feedback").getAnimations().forEach(i=>i.cancel()),le("hud").hidden=!0,le("hint").hidden=!0,es.open&&es.close(),fn.start()}le("challenge").onclick=le("again").onclick=le("raceBook").onclick=eS;le("stop").onclick=le("free").onclick=()=>{fn.stop(),Jf(It,Sh),le("hud").hidden=!1,hl(),ti.clear(),cl=""};function tS(i){let e=f=>+ti.has(f);qt+=i*1.93*(e("ArrowLeft")-e("ArrowRight"));let t=gh+e("KeyD")-e("KeyA"),n=xh+e("KeyS")+e("ArrowDown")-e("KeyW")-e("ArrowUp"),s=(oa||e("ShiftLeft")||e("ShiftRight")?5.48:2.86)/Math.max(1,Math.hypot(t,n)),r=1-Math.exp(-i*13);Xr+=((t*Yt(qt)+n*qe(qt))*s-Xr)*r,qr+=((n*Yt(qt)-t*qe(qt))*s-qr)*r;let o=It,a=o.x,l=o.z;D0(o,Xr*i,qr*i,Sh);let c=Math.hypot(a-o.x,l-o.z);c>.001&&(ca=Math.atan2(a-o.x,l-o.z)),o1+=c*4.9,ot=null;let h=4;for(let f of yh){let d=f.s*2.76-o.x,g=f.z-o.z,x=Math.hypot(d,g),m=(-d*qe(qt)-g*Yt(qt))/x;x<3.6&&Math.abs(g)<2.67&&m>-.16&&x-m<h&&(ot=f,h=x-m)}o.z<-23&&(ot={id:o.x>4?9:o.x<-4?10:8}),o.z>50.3&&o.z<56&&(ot={id:8}),o.z>=56&&o.z<59.9&&Yt(qt)>0&&(ot={id:19}),o.z>72.1&&(ot={id:18}),o.z>34&&o.z<38&&(ot={id:17}),o.x<-19.5&&(ot={id:11}),o.x>18.5&&(ot={id:2});let u=o.z>72.1?"\u86CD\u306E\u6C60":o.z>59.9?"\u98A8\u9234\u306E\u5C0F\u5F84":o.z>50?"\u6708\u898B\u53F0":o.x<-19?"\u706F\u7C60\u6CB3\u5CB8":o.x>19?"\u6AD3\u5E83\u5834":o.z>33.94&&o.z<38.06?"\u6731\u306E\u6A4B":o.z>21?"\u6708\u898B\u5742":o.z<-21?"\u5883\u5185":o.z<-9?"\u9CE5\u5C45\u524D":o.z<7?"\u591C\u5E97\u901A\u308A":"\u8868\u53C2\u9053";if(cl!==u&&(cl=u,u==="\u98A8\u9234\u306E\u5C0F\u5F84"&&Qi("\u98A8\u9234\u306E\u97F3\u3092\u305F\u3069\u3063\u3066\u3001\u5965\u306E\u6C60\u3078\u3002"),u==="\u86CD\u306E\u6C60"&&Qi("\u8DB3\u3092\u6B62\u3081\u3066\u3001\u86CD\u3092\u547C\u3093\u3067\u307F\u3088\u3046\u3002"),u==="\u6731\u306E\u6A4B"&&Qi("\u2190 \u706F\u7C60\u6D41\u3057\u3000\u3000\u2191 \u591C\u5E97\u901A\u308A\u3000\u3000\u592A\u9F13\u6AD3 \u2192",5100),u==="\u8868\u53C2\u9053"&&Qi(Ui.size<3?"\u8FD1\u304F\u306E\u4EBA\u3092\u30BF\u30C3\u30D7\u3002\uFF13\u7D44\u306B\u3042\u3044\u3055\u3064\u3059\u308B\u3068\u8679\u306E\u82B1\u706B\uFF01":"\u884C\u304D\u305F\u3044\u5C4B\u53F0\u306E\u65B9\u3092\u5411\u304F\u3068\u3001\u5E97\u306B\u5165\u308C\u307E\u3059\u3002")),le("where").textContent=u,le("count").textContent="\u796D\u308A\u5E33\u3000"+Gn.size+" / 9",le("action").hidden=!ot,ot){let f=ot.id===17?"\u795E\u8F3F\u3092\u8FFD\u3046":ot.id===18?"\u86CD\u3092\u547C\u3076":ot.id===19?"\u7AF9\u6797\u3092\u5411\u304F":ot.id===11?"\u706F\u7C60\u3092\u6D41\u3059":ot.id===9?"\u7D75\u99AC\u3092\u5949\u7D0D":ot.id===10?"\u624B\u3092\u6E05\u3081\u308B":ot.id===8?Ui.size>=3?"\u8679\u306E\u82B1\u706B\u3092\u773A\u3081\u308B":Gn.size>=8?"\u82B1\u706B\u5927\u4F1A\u3092\u59CB\u3081\u308B":Gn.size>=4?"\u5927\u82B1\u706B\u3092\u4E0A\u3052\u308B":"\u82B1\u706B\u3092\u773A\u3081\u308B":Mh[ot.id]+"\u3000\u3009",d=h1[ot.id]||"";le("action").dataset.call!==d&&(le("action").dataset.call=d),le("action").textContent!==f&&(le("action").textContent=f)}return c/Math.max(.001,i)}var sa=0;function nS(i,e,t){let n=It,s=Xi(n.z,n.x);if(!Qn){let r=qo(n.z,n.x),o=ei?$i?r?-.29:0:r?-.375:n.z>50?-.25:-.135:-.207;tn+=(o-tn)*(1-Math.exp(-i*4))}if($i)sa=0,Ge.position.set(n.x,s+1.68+.018*qe(o1),n.z);else{let r=yg(n.x,n.z,qt);sa=sa?rr(sa,r,r<sa?22:6,i):r;let o=Math.min(r+.12,sa),a=n.x+qe(qt)*o,l=n.z+Yt(qt)*o,c=fn.active?1.47:Math.min(1.17,.9+.075*o),h=s+c-o*Math.tan(tn);Ge.position.set(a,Math.max(h,Xi(l,a)+.36),l)}Ge.rotation.set(tn,qt,0,"YXZ"),Ns.root.visible=!$i,Ns.update(e,i,t,ca,qo(n.z,n.x))&&ei&&!Pn&&ng(n),Xb(i),Fi&&(Ns.root.visible=!1),Pn&&(ll.tick(Ge,i),Ns.root.visible=!1,Ni=mr=ll.night),xr.tick(i,Pn?Ge.position:n,Ni),n.z>72.1&&(t>.14||ti.has("ArrowLeft")||ti.has("ArrowRight"))&&xr.stop(),$i&&!Fi&&!Pn&&xr.follow(Ge,n)&&(Ns.root.visible=!1),Qb(i),Gr.tick(e,Ge,i,Ni),Fs&&Gr.river.finished&&le("bank").click(),Fs&&(Ns.root.visible=!1,Gr.river.watch(Ge),Gr.sky.position.copy(Ge.position))}var iS=ug(xi),Kg=performance.now();function f1(i){let e=Math.max(0,(i-Kg)/1e3);Kg=i;let t=Math.min(Pn?.5:.1,e);if(Pn&&ll.done&&le("exitFilm").click(),!ji&&!es.open&&!le("compose").open&&!le("print").open){let n=Jg.tick(e);n&&xi.setPixelRatio(n);let s=fn.done,r=fn.active?fn.update(It,t):ei&&!Fs&&!Fi?tS(t):0;fn.active&&(fn.done?s||(od(),Wr=12,$n=18,tn=.71,Qn=!0):(tn+=(-.28-(qo(It.z)?.23:0)-tn)*Math.min(1,5*t),Qn=!0)),nS(t,i/1e3,r||0),Ge.updateMatrixWorld(),tg(Ge,fn.done),Gb(i/1e3,t),Fi?ol.position.set(Ji.position.x+1,8.4,36.38):Pn?ol.position.set(Ge.position.x,Ge.position.y+1.1,Ge.position.z-.8):ol.position.set(It.x,It.y+2.39,It.z-.9),Wb(Ge);let o=Ge.position.x<0?-1:1,a=o<0&&Ge.position.z>14.7?17.38:Math.round(Ge.position.z/6)*6;rp.position.set(o*3.34,2.25,a),rp.intensity=a>=-18&&a<=17.38?3.8*(1-Be.smoothstep(Math.abs(a-Ge.position.z),1.54,2.67))*Be.smoothstep(Math.abs(Ge.position.x),.26,1.6):0,qb(),Yb(t),Eb(xi,Ge,i/1e3),Gr.river.reflect(xi,Ge),xr.reflect(xi,Ge),iS(gt,Ge,t),gr.afterRender(Fi?"\u795E\u8F3F\u6E21\u5FA1":Fs?"\u706F\u7C60\u6D41\u3057":cl)}requestAnimationFrame(f1)}var ip=nn(256,256,i=>{i.fillStyle="#eacdb2",i.fillRect(0,0,256,256);for(let e=0;e<3400;e++)i.fillStyle=Zt()<.52?"#47221c36":"#ffdfb82b",i.fillRect(Zt()*256,Zt()*256,Zt()*72,1+Zt()*2)});ip.wrapS=ip.wrapT=on;var sp=nn(512,256,i=>{let e=103,t=()=>(e=e*16807%2147483647)/2147483647;i.fillStyle="#6f625e",i.fillRect(0,0,512,256);for(let n=0;n<6e4;n++){let s=1+Math.pow(1-n/6e4,11)*22;i.fillStyle=t()<.5?"#b8b3a525":"#161e282c",i.fillRect(512*t(),256*t(),s*1.5,s)}});sp.wrapS=sp.wrapT=on;function sS(i,e,t,n){if(n.startsWith("Kawadoko")&&["Andesite","Granite"].includes(e.name)){let s=i.getAttribute("position"),r=[],o=[];for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=Be.smoothstep(c,.48,.85);r.push(l*.48,c),o.push(.24+.43*h,.38+.32*h,.44+.28*h)}i.setAttribute("uv",new Se(r,2)),i.setAttribute("color",new Se(o,3)),t.color.set(16777215),t.map=sp,t.vertexColors=!0;return}if(e.name==="Andesite"){let s=i.getAttribute("position"),r=[];for(let a=0;a<s.count;a++)r.push(s.getX(a)/5,s.getZ(a)/5+s.getY(a)*.1);let o=al.clone();o.repeat.set(1,1),o.needsUpdate=!0,i.setAttribute("uv",new Se(r,2)),t.map=o,t.color.set(16772590)}if(["Deck","Cedar","Cypress","Hinoki","Shimenawa"].includes(e.name)){let s=i.getAttribute("position"),r=[],o=/^(Hashi|Crossing)/.test(n);for(let a=0;a<s.count;a++){let l=s.getX(a),c=s.getY(a),h=s.getZ(a);o?r.push(l*.18,h*1.9+.024*qe(l*5+h*7)):r.push(c*.26+h*.43,l*2+c*.15+.04*qe(h*10+c*4))}i.setAttribute("uv",new Se(r,2)),t.map=ip}if(e.name==="Washi"||e.name==="Beni"){let s=i.getAttribute("position"),r=[];for(let o=0;o<s.count;o++){let a=s.getY(o),l=Math.max(0,1-19*a*a);r.push(.38+.62*l,.24+.76*l,.19+.81*l)}i.setAttribute("color",new Se(r,3)),t.vertexColors=!0}}var rp=new Ss(16768689,0,4,1.8);gt.add(rp);var ol=new Ss(16749128,3.85,5.9,1.6);gt.add(ol);var op=nn(512,300,()=>{});function d1(i){let e=op.image.getContext("2d");e.fillStyle="#eab06a",e.fillRect(0,0,512,300),e.strokeStyle="#813722",e.lineWidth=6,e.strokeRect(12,12,488,276),e.font="bold 54px serif",e.fillStyle="#361d15",e.textAlign="center";let t=Array.from(i);e.fillText(t.slice(0,6).join(""),256,t.length>6?132:170,458),t.length>6&&e.fillText(t.slice(6).join(""),256,209,458),op.needsUpdate=!0}d1("\u5949 \u7D0D");var _r=new Xe(Yr,new ht({map:op}));_r.position.set(6.25,1.38,-24.688);_r.rotation.y=-Ft/2;_r.scale.set(.402,.236,1);_r.visible=!1;try{_r.visible=!!localStorage.yoiWish}catch{}gt.add(_r);async function rS(){le("progress").value=18;let{scene:i}=await new $c().loadAsync("sando.glb?v=9",t=>{le("progress").value=18+Math.min(70,t.loaded/(t.total||2560376)*70)});Ji=i.getObjectByName("Mikoshi"),gt.add(Ji);for(let t of[ap,vi,Gr.sky])t.layers.enable(1),t.layers.enable(2),t.layers.enable(3);Ji.traverse(t=>t.layers.enable(1));let e=new Map;i.updateMatrixWorld(!0),i.traverse(t=>{if(!t.isMesh)return;let n=t.geometry,s=t.material;if(!(z0(t.name)||t.name.startsWith("Kingyo_Minamo"))){if(!e.has(n)){let r=s.emissiveIntensity,o=new _t({color:s.color,map:s.map,side:s.side,emissive:s.emissive,emissiveMap:s.emissiveMap,emissiveIntensity:r});sS(n,s,o,t.name),j0(o,s.name,t.name),o.map&&(o.map.anisotropy=4),e.set(n,{m:o,matrices:[],street:Math.abs(t.matrixWorld.elements[14])<32||t.name.startsWith("Chochin"),pond:/^(Bamboo|HotaruIke|Andon)/.test(t.name),reflective:/^(Kawadoko|Machiya|Chochin|Taikobashi|Hashi|Crossing|Tsukimi|Yagura|Andon)/.test(t.name)})}e.get(n).matrices.push(t.matrixWorld)}});for(let[t,{m:n,matrices:s,reflective:r,pond:o,street:a}]of e){let l=new gn(t,n,s.length);l.castShadow=!n.emissive.getHex(),l.receiveShadow=!0,a&&l.layers.enable(3),r&&l.layers.enable(1),o&&l.layers.enable(2),s.forEach((c,h)=>l.setMatrixAt(h,c)),gt.add(l)}le("progress").value=95,f1(performance.now()),le("progress").value=100,le("start").textContent="\u304A\u796D\u308A\u306B\u884C\u304F\u3000\u2192",le("start").disabled=le("challenge").disabled=le("arcades").disabled=le("tour").disabled=!1,document.body.classList.add("ready")}rd();rS().catch(i=>{console.error(i),le("loading").hidden=!0,le("start").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u518D\u8A66\u884C",le("start").onclick=()=>location.reload(),le("start").disabled=!1})});oS();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
