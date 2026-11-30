import{i as d,w as B,j as D,R as N,k as I,l as P,m as z,n as U,o as W,p as q,q as X,r as w,s as V,t as H,u as k,v as O,x as Q,y as $,z as j,A as Z,B as J,C as K,D as Y,E as ee,G as te,H as ae,I as re,J as oe,K as ne,M as ie,O as se,P as le,Q as ue,T as ce,U as pe,V as me,X as he,Y as _e,Z as fe,_ as de,$ as Me,a0 as ge,a1 as ve,a2 as Ce,a3 as be,a4 as Te,a5 as xe,a6 as Se,F as Re,a7 as Ge,a8 as Fe,a9 as Le,aa as ye,ab as S,ac as Ee,ad as Ae,ae as Be,af as De,ag as M,ah as g,c as Ne,ai as Ie,aj as Pe,ak as ze}from"./vendor-three-base-Des3d3--.js";import{f as h,b as Ue,C as We,h as qe}from"./vendor-three-math-fv0enU3x.js";import{C as v,M as Xe}from"./vendor-three-scene-Bb6B9LGA.js";import{B as we,S as Ve}from"./vendor-three-geo-mat-B93TK58E.js";import{W as He,S as ke}from"./vendor-three-renderers-DKATTxuH.js";let u;class it{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{u===void 0&&(u=d("canvas")),u.width=e.width,u.height=e.height;const o=u.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=u}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=d("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),n=o.data;for(let i=0;i<n.length;i++)n[i]=h(n[i]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(h(t[r]/255)*255):t[r]=h(t[r]);return{data:t,width:e.width,height:e.height}}else return B("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}function st(a,e,t,r){const o=Oe(r);switch(t){case Te:return a*e;case be:return a*e/o.components*o.byteLength;case Ce:return a*e/o.components*o.byteLength;case ve:return a*e*2/o.components*o.byteLength;case ge:return a*e*2/o.components*o.byteLength;case Me:return a*e*3/o.components*o.byteLength;case de:return a*e*4/o.components*o.byteLength;case fe:return a*e*4/o.components*o.byteLength;case _e:case he:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case me:case pe:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case ce:case ue:return Math.max(a,16)*Math.max(e,8)/4;case le:case se:return Math.max(a,8)*Math.max(e,8)/2;case ie:case ne:case oe:case re:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case ae:case te:case ee:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Y:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case K:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case J:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Z:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case j:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case $:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case Q:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case O:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case k:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case H:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case V:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case w:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case X:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case q:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case W:case U:case z:return Math.ceil(a/4)*Math.ceil(e/4)*16;case P:case I:return Math.ceil(a/4)*Math.ceil(e/4)*8;case N:case D:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Oe(a){switch(a){case De:case Be:return{byteLength:1,components:1};case Ae:case Ee:case S:return{byteLength:2,components:1};case ye:case Le:return{byteLength:2,components:4};case Fe:case Ge:case Re:return{byteLength:4,components:1};case Se:case xe:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}const C=256,Qe=3,$e=20,R=256,G=16,je=3,Ze=new Ue,Je=new We;class F{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new v(1,10,null),this._boxMesh=new Xe(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,n={}){const{size:i=256,position:l=Ze}=n,s=this._renderer;this._setSize(i);const p=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);const L=s.autoClear,y=s.autoClearColor,E=s.autoClearDepth,A=s.autoClearStencil,_=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,_===null&&(e.background=s.getClearColor(Je));const f=new v(r,o,m);return f.position.copy(l),f.update(s,e),s.autoClear=L,s.autoClearColor=y,s.autoClearDepth=E,s.autoClearStencil=A,e.background=_,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=T(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(C,qe(e))}_fromTexture(e,t){e.mapping===M||e.mapping===g?this._setSize(e.image.length===0?C:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=b(e,!1,!1),r=Math.log2(e)-Qe;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=b(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,n=this._cubeCamera;o.material=r,n.renderTarget=e,n.activeMipmapLevel=t;const i=e.width>>t;e.viewport.set(0,0,i,i),n.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===M||e.mapping===g?(this._cubemapMaterial===null&&(this._cubemapMaterial=x()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=T()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ke(),this._integrationMaterial=Ye());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(t/G);for(let i=0;i<=r;i++){const l=F.lodToRoughness(i,r);if(i>r-je)n.roughness.value=l,this._renderCube(e,i,this._integrationMaterial);else{const s=l>0?Math.log2(t)+.5*Math.log2(6/(R*Math.pow(l,4)))+.5:0;o.roughness.value=l,o.lodBias.value=s,this._renderCube(e,i,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=et());const r=this._blurMaterial,o=r.uniforms,n=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=n.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(n,0,r)}}function b(a,e,t){return new He(a,{minFilter:Ie,generateMipmaps:e,type:S,colorSpace:Ne,depthBuffer:t})}function c(a,e,t){return new Ve({name:a,uniforms:e,vertexShader:ke.cube_vert,fragmentShader:t,side:ze,blending:Pe,depthTest:!1,depthWrite:!1})}function Ke(){return c("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R}u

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
	`)}function Ye(){return c("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G}},`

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
	`)}function et(){return c("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$e}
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
	`)}function T(){return c("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function x(){return c("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}export{it as I,F as P,st as g};
//# sourceMappingURL=vendor-three-extras-BCt9j54k.js.map
