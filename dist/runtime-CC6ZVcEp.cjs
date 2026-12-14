const e=require("./engine-DnvIIw0g.cjs");var t={light:{surface:`#dedfe2`,track:`#c6c5c9`,accent:`#3291FF`,accentDeep:`#02458f`,frostCenter:`#f9fafc`,frostEdge:`#e2e4e9`,text:`#1d1d1f`,textMuted:`#6e6e75`,well:`rgba(0, 0, 0, 0.055)`},dark:{surface:`#17181c`,track:`#34353b`,accent:`#3291FF`,accentDeep:`#02458f`,frostCenter:`#2a2c31`,frostEdge:`#1c1d21`,text:`#f5f5f7`,textMuted:`#8d8d95`,well:`rgba(255, 255, 255, 0.06)`}};function n(e){let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t.slice(0,6),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}var r=2.27;function i(){return{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0}}var a=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),o=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,s=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,c=`uSize.uUnit.uCenter.uStretch.uHalf.uRadius.uBevel.uRefract.uShift.uMag.uDisp.uBlurC.uBlurE.uBlurShift.uSurface.uTopRefl.uFrostCenter.uFrostEdge.uFrost.uInner.uLightDir.uLightMix.uDevicePx.uRim.uCaustic.uLight.uLensOn.uFgHide.uShSoft.uShOff.uShOp`.split(`.`);function l(){let e=document.createElement(`canvas`);return e.width=2,e.height=2,e}function u(e){let t=e.closest(`[data-theme]`)?.getAttribute(`data-theme`);return t?t===`dark`?`dark`:`light`:document.documentElement.classList.contains(`dark`)?`dark`:`light`}function d(e,t){let[r,i,a]=n(t);e[0]=r,e[1]=i,e[2]=a}async function f(){let n=document.createElement(`canvas`),f=n.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!f)throw Error(`WebGL2 is not available`);let p=f,m=0,h=0,g,_=new Float32Array,v=!1;function y(){let e=(e,t)=>{let n=p.createShader(e);return p.shaderSource(n,t),p.compileShader(n),n},t=e(p.VERTEX_SHADER,o),n=e(p.FRAGMENT_SHADER,s),r=p.createProgram();if(p.attachShader(r,t),p.attachShader(r,n),p.bindAttribLocation(r,0,`aPos`),p.bindAttribLocation(r,1,`aUv`),p.linkProgram(r),!p.getProgramParameter(r,p.LINK_STATUS)){if(p.isContextLost())return!1;for(let e of[t,n])p.getShaderParameter(e,p.COMPILE_STATUS)||console.warn(`[liquid-glass] control shader failed to compile`,p.getShaderInfoLog(e));throw Error(`The glass shader did not link`)}p.useProgram(r),p.bindBuffer(p.ARRAY_BUFFER,p.createBuffer()),p.bufferData(p.ARRAY_BUFFER,a,p.STATIC_DRAW),p.enableVertexAttribArray(0),p.vertexAttribPointer(0,2,p.FLOAT,!1,16,0),p.enableVertexAttribArray(1),p.vertexAttribPointer(1,2,p.FLOAT,!1,16,8);let i=p.getUniformBlockIndex(r,`Lens`);p.uniformBlockBinding(r,i,0);let l=p.getActiveUniforms(r,p.getUniformIndices(r,[...c]),p.UNIFORM_OFFSET);return g=Object.fromEntries(c.map((e,t)=>[e,(l[t]??0)/4])),_=new Float32Array(p.getActiveUniformBlockParameter(r,i,p.UNIFORM_BLOCK_DATA_SIZE)/4),p.bindBufferBase(p.UNIFORM_BUFFER,0,p.createBuffer()),p.bufferData(p.UNIFORM_BUFFER,_.byteLength,p.DYNAMIC_DRAW),p.uniform1i(p.getUniformLocation(r,`uBack`),0),p.uniform1i(p.getUniformLocation(r,`uFront`),1),p.disable(p.BLEND),p.disable(p.DEPTH_TEST),p.pixelStorei(p.UNPACK_FLIP_Y_WEBGL,!0),p.pixelStorei(p.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),p.pixelStorei(p.UNPACK_COLORSPACE_CONVERSION_WEBGL,p.NONE),!0}v=y();function b(e,t,n,r){return p.activeTexture(p.TEXTURE0+t),e?p.bindTexture(p.TEXTURE_2D,e):(e=p.createTexture(),p.bindTexture(p.TEXTURE_2D,e),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_S,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_WRAP_T,p.CLAMP_TO_EDGE),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MAG_FILTER,p.LINEAR),p.texParameteri(p.TEXTURE_2D,p.TEXTURE_MIN_FILTER,r?p.LINEAR_MIPMAP_LINEAR:p.LINEAR)),p.texImage2D(p.TEXTURE_2D,0,p.RGBA8,p.RGBA,p.UNSIGNED_BYTE,n),r&&p.generateMipmap(p.TEXTURE_2D),e}let x=new Set,S=window.matchMedia(`(prefers-reduced-motion: reduce)`),C=0,w=()=>{C||=requestAnimationFrame(L)};n.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),v=!1}),n.addEventListener(`webglcontextrestored`,()=>{for(let e of x)e.bgTex=e.fgTex=null,e.dirty=!0;m=n.width,h=n.height,v=y(),w()});let T=new IntersectionObserver(e=>{for(let t of e)for(let e of x)e.canvas===t.target&&(e.visible=t.isIntersecting,e.visible&&(e.dirty=!0));w()}),E=()=>{x.forEach(e=>e.dirty=!0),w()};new MutationObserver(E).observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`],subtree:!0}),new MutationObserver(E).observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]});function D(e,t){let n=Math.min(window.devicePixelRatio||1,2),r=Math.max(2,Math.round(t.width*n)),i=Math.max(2,Math.round(t.height*n));if(r!==e.devW||i!==e.devH||n!==e.dpr){e.devW=r,e.devH=i,e.dpr=n,e.canvas.width=r,e.canvas.height=i;for(let t of[e.bgCanvas,e.fgCanvas])t.width=r,t.height=i}}let O={x:0,y:0,active:!1,moved:!1,mix:0};window.addEventListener(`pointermove`,e=>{O.x=e.clientX,O.y=e.clientY,O.active=!0,O.moved=!0,w()},{passive:!0}),window.addEventListener(`scroll`,()=>{O.moved=!0,w()},{passive:!0,capture:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{O.active=!1,O.moved=!0,w()});for(let e of[`pointerdown`,`pointerup`,`pointercancel`,`pointerout`])window.addEventListener(e,w,{passive:!0,capture:!0});let k={x:0,y:0,over:null,id:-1};window.addEventListener(`pointermove`,t=>{e.o.on&&t.pointerId===k.id&&(k.x=t.clientX,k.y=t.clientY,k.over=t.target)},{passive:!0,capture:!0}),window.addEventListener(`pointerdown`,t=>{e.o.on&&t.button===0&&!e.a.has(t)&&(k.x=t.clientX,k.y=t.clientY,k.over=t.target,k.id=t.pointerId)},{passive:!0,capture:!0});let A=e=>{if(e.pointerId===k.id){k.id=-1;for(let e of x)e.light.press=!1}};window.addEventListener(`pointerup`,A,{passive:!0,capture:!0}),window.addEventListener(`pointercancel`,A,{passive:!0,capture:!0});let j=t=>{if(t.key!==` `&&t.key!==`Enter`)return;let n=t.type===`keydown`;if(n&&(!e.o.on||t.repeat))return;let r=document.activeElement;for(let e of x){let t=e.canvas.parentElement,i=n&&!!r&&!!t&&(t.contains(r)||r.contains(t));i&&!e.light.key&&!e.light.press&&(e.light.x=e.light.y=0),e.light.key=i}w()};window.addEventListener(`keydown`,j,!0),window.addEventListener(`keyup`,j,!0),window.addEventListener(`focusout`,()=>{for(let e of x)e.light.key=!1;w()},!0);function M(t,n,r,i){let a=t.light,o=t.u.light;if(!e.o.on&&a.glow.x===0&&o[3]===0)return{changed:!1,moving:!1};if(e.o.on&&t.lensHx>0&&k.id!==-1&&!a.press){let e=t.canvas.getBoundingClientRect(),r=e.left+t.lensX*n.unit,i=e.top+t.lensY*n.unit,o=t.canvas.parentElement;Math.abs(k.x-r)<=t.lensHx*n.unit&&Math.abs(k.y-i)<=t.lensHy*n.unit&&o&&k.over instanceof Node&&o.contains(k.over)&&!o.matches(`:disabled, [data-disabled], [aria-disabled="true"]`)&&(a.press=!0,a.x=k.x-r,a.y=k.y-i)}let s=a.press||a.key,c=e.o.on&&s?e.o.press:0,l=!1;i?(a.glow.x=c,a.glow.v=0):l=e.E(a.glow,c,s?{omega:2*Math.PI/Math.max(e.o.rise,.01),zeta:Math.min(1,Math.max(.05,1-e.o.riseBounce))}:{omega:2*Math.PI/Math.max(e.o.fade,.01),zeta:1},r);let d=Math.min(1,Math.max(0,a.glow.x)),f=u(t.canvas)===`dark`?e.o.strengthDark:e.o.strength,p=Math.min(Math.max(e.o.sizeMin,e.o.sizeMax),Math.max(e.o.sizeMin,e.o.size*2*Math.max(t.lensHx,t.lensHy)*n.unit)),m=d>0?[a.x/n.unit,a.y/n.unit,p/n.unit,d*Math.min(1,Math.max(0,f))]:[0,0,1,0],h=m[0]!==o[0]||m[1]!==o[1]||m[2]!==o[2]||m[3]!==o[3];return h&&(o[0]=m[0],o[1]=m[1],o[2]=m[2],o[3]=m[3]),{changed:h,moving:l}}function N(e,t){let n=e.canvas.getBoundingClientRect(),r=O.x-(n.left+e.lensX*t.unit),i=O.y-(n.top+e.lensY*t.unit),a=Math.hypot(r,i)>.5?Math.round(360/Math.PI*Math.atan2(i,r)):e.aim,o=t.cursorLight?O.mix:0,s=o===e.u.lightMix&&(o===0||a===e.aim);return a!==e.aim&&(e.aim=a,e.u.lightDir[0]=Math.cos(a*Math.PI/360),e.u.lightDir[1]=Math.sin(a*Math.PI/360)),e.u.lightMix=o,!s}function P(e){if(!v||!e.bgTex||!e.fgTex)return;(m<e.devW||h<e.devH)&&(m=n.width=Math.max(m,e.devW),h=n.height=Math.max(h,e.devH)),p.viewport(0,h-e.devH,e.devW,e.devH),p.activeTexture(p.TEXTURE0),p.bindTexture(p.TEXTURE_2D,e.bgTex),p.activeTexture(p.TEXTURE1),p.bindTexture(p.TEXTURE_2D,e.fgTex);let t=e.u;_.set(t.size,g.uSize),_[g.uUnit]=t.unit,_[g.uDevicePx]=t.devicePx,_[g.uBlurShift]=t.blurShift,_.set(t.center,g.uCenter),_.set(t.half,g.uHalf),_[g.uRadius]=t.radius,_[g.uBevel]=t.bevel,_[g.uRefract]=t.refract,_[g.uMag]=t.mag,_[g.uDisp]=t.disp,_[g.uBlurC]=t.blurC,_[g.uBlurE]=t.blurE,_[g.uFrost]=t.frost,_[g.uRim]=t.rim,_[g.uCaustic]=t.caustic,_[g.uInner]=t.inner,_[g.uTopRefl]=t.topRefl,_[g.uShOp]=t.shOp,_[g.uShSoft]=t.shSoft,_[g.uShOff]=t.shOff,_.set(t.stretch,g.uStretch),_.set(t.shift,g.uShift),_.set(t.frostCenter,g.uFrostCenter),_.set(t.frostEdge,g.uFrostEdge),_.set(t.surface,g.uSurface),_[g.uLensOn]=t.lensOn,_.set(t.lightDir,g.uLightDir),_[g.uLightMix]=t.lightMix,_.set(t.light,g.uLight),_[g.uFgHide]=t.fgHide,p.bufferSubData(p.UNIFORM_BUFFER,0,_),p.drawArrays(p.TRIANGLES,0,6),e.ctx.clearRect(0,0,e.devW,e.devH),e.ctx.drawImage(n,0,0,e.devW,e.devH,0,0,e.devW,e.devH)}function F(e,n){let i=performance.now(),a=e.spec();D(e,a);let o=u(e.canvas),s=t[o],c=e.bgCanvas.getContext(`2d`),l=e.fgCanvas.getContext(`2d`);for(let t of[c,l])t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.devW,e.devH),t.setTransform(e.dpr,0,0,e.dpr,0,0);let f=a.draw(c,l,s,o);v&&(e.bgTex=b(e.bgTex,0,e.bgCanvas,!0),e.fgTex=b(e.fgTex,1,e.fgCanvas,!1));let p=e.u;p.size[0]=e.devW,p.size[1]=e.devH,p.unit=a.unit*e.dpr,p.devicePx=1/(a.unit*e.dpr),p.blurShift=Math.log2(Math.max(a.unit*e.dpr/r,.001)),p.center[0]=f.x,p.center[1]=f.y,p.half[0]=Math.max(f.hx,.5),p.half[1]=Math.max(f.hy,.5),p.radius=Math.max(0,Math.min(f.radius,Math.min(f.hx,f.hy)-.5)),p.bevel=Math.max(f.bevel,1),p.refract=f.refract,p.mag=f.mag,p.disp=f.disp,p.blurC=f.blurCenter,p.blurE=f.blurEdge,p.frost=f.frost,p.rim=f.rim,p.caustic=f.caustic,p.inner=f.inner,p.topRefl=f.topRefl,p.shOp=f.shadowOpacity,p.shSoft=f.shadowSoftness,p.shOff=f.shadowOffset,p.stretch[0]=f.stretchX,p.stretch[1]=f.stretchY,p.shift[0]=f.shiftX,p.shift[1]=0,d(p.frostCenter,f.frostCenter??s.frostCenter),d(p.frostEdge,f.frostEdge??s.frostEdge),(n||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue(`--glass-surface`).trim()||s.surface),d(p.surface,e.surface.startsWith(`#`)?e.surface:s.surface),p.lensOn=f.visible===!1?0:1,p.fgHide=a.fgUnderLens??0,e.lensX=f.x,e.lensY=f.y,e.lensHx=f.visible===!1?0:f.hx*f.stretchX,e.lensHy=f.visible===!1?0:f.hy*f.stretchY,N(e,a),P(e),e.renders++,e.renderMs+=performance.now()-i}let I=0;function L(e){C=0;let t=I?Math.min((e-I)/1e3,1/30):1/60;I=e;let n=+!!O.active,r=O.mix;O.mix=S.matches?n:O.mix+(n-O.mix)*Math.min(1,t*6),Math.abs(O.mix-n)<.002&&(O.mix=n);let i=O.moved||O.mix!==r;O.moved=!1;let a=O.mix!==n;for(let e of x){let n=e.spec(),r=n.step?.(t,S.matches)??!1;if(r&&(a=!0),!e.visible)continue;let o=M(e,n,t,S.matches);if(o.moving&&(a=!0),r||e.dirty||n.alwaysRender){let t=e.dirty;e.dirty=!1,F(e,t),n.alwaysRender&&(a=!0)}else if(i&&e.devW>0){let t=e.spec();(t.cursorLight&&N(e,t)||o.changed)&&P(e)}else o.changed&&e.devW>0&&P(e)}a?C=requestAnimationFrame(L):I=0}return w(),{async createView(e,t){let n={canvas:e,ctx:e.getContext(`2d`,{willReadFrequently:!1}),spec:t,bgCanvas:l(),fgCanvas:l(),bgTex:null,fgTex:null,u:i(),devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:``,lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return x.add(n),T.observe(e),D(n,t()),w(),{invalidate:()=>{n.dirty=!0,w()},stats:()=>({renders:n.renders,ms:n.renderMs}),dispose:()=>{x.delete(n),T.unobserve(e),p.deleteTexture(n.bgTex),p.deleteTexture(n.fgTex)}}}}}var p=null;exports.getGlassRuntime=function(){return p??=f()};