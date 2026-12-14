// src/liquid-glass/engine.ts
function e(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var t = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, n = {
	line: 1,
	band: .7,
	depth: .58,
	fall: 1,
	soft: 1,
	gain: 1.8,
	dim: .65,
	under: .08,
	underFull: .24,
	reach: .55,
	reachMin: 24,
	reachMax: 96,
	near: .25,
	mid: .35,
	far: .4,
	bounce: .6,
	tint: 1,
	fade: 600
}, r = {
	...t,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, i = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, a = {
	...t,
	stack: 3.5,
	hold: .5
}, o = {
	...r,
	stack: a.stack,
	hold: a.hold
}, s = {
	on: !0,
	strength: .3,
	strengthDark: .16,
	press: 1,
	size: .9,
	sizeMin: 36,
	sizeMax: 180,
	rise: .24,
	riseBounce: .2,
	fade: .42
}, c = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
}, l = {
	on: !0,
	smallUntil: 72,
	smallReach: 4,
	smallReachPerPx: .15,
	reach: 3,
	reachPerPx: .04,
	reachMax: 10,
	resistance: .55,
	follow: .18,
	followPerPx: 5e-4,
	release: .5,
	releaseBounce: .42,
	stretch: .5,
	stretchPerSpeed: 7e-5,
	stretchPerDrift: 5e-5,
	smallStretchMax: .2,
	stretchMax: .12,
	driftIn: 12,
	driftOut: 10
}, u = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function d(e) {
	return u.on ? Math.min(Math.max(u.reach * e, u.reachMin), Math.max(u.reachMin, u.reachMax)) : 0;
}
var f = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, p = /* @__PURE__ */ new WeakSet(), m = {
	stretch: {
		open: 2.12,
		close: 1.12
	},
	morph: {
		open: 3.4,
		close: 2.08
	},
	menu: {
		open: .4,
		close: .27
	}
}, h = "default", g = /* @__PURE__ */ new Set(), _ = () => h;
function v(e) {
	h = e, typeof document < "u" && (e === "quick" ? document.documentElement.dataset.glassTempo = "quick" : delete document.documentElement.dataset.glassTempo), g.forEach((e) => e());
}
function y(e) {
	return g.add(e), () => void g.delete(e);
}
var b = (e) => e ?? h, x = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function ee(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var te = {
	weight: 6,
	openSpeed: 11,
	openDamping: 1,
	closeSpeed: 26,
	detachAt: .1,
	snapSpeed: 5.6,
	neckSoftness: 50,
	neckPull: 11,
	kick: 6,
	recoilSpeed: 4,
	recoilDamping: 1,
	triggerJolt: 0,
	panelJolt: 0,
	triggerSag: 6,
	itemsAt: .85,
	itemsGap: .06,
	itemsFade: .22,
	smallNeckSoftness: 14,
	smallEdgeFade: 1,
	smallEdgeReach: .5,
	smallNeck: .6,
	smallNeckWide: 1.2
}, S = {
	openSpeed: 30,
	openDamping: 1,
	crossSpeed: 16,
	crossDamping: .58,
	pinch: 0,
	calmSpeed: 12,
	closePace: 1.7,
	labelOut: .02,
	contentFade: .75,
	labelBlur: 0,
	contentBlur: 5.5,
	zoom: 1,
	gooey: 0,
	softness: 40,
	seed: 1,
	cornersFrom: .3,
	weight: 8,
	kick: 8,
	swingSpeed: 17.5,
	swingDamping: .6,
	throw: 80,
	openDelay: .1,
	drop: 60,
	dropDelay: .2,
	dropSpeed: 9,
	dropDamping: 1,
	closeDelay: 0,
	closeSoft: 1,
	closeSpeed: 14,
	closeFade: .12,
	closeGlowReach: 1,
	closeKick: 1,
	frostFrom: 0,
	frostTo: .05
}, ne = {
	open: .94,
	openBounce: .18,
	close: .56,
	closeBounce: .1,
	lead: 1.6,
	follow: 1.4,
	round: .34,
	roundFrom: .35,
	roundUntil: .8,
	labelFrom: .02,
	labelTo: .3,
	labelBlur: 3,
	contentFrom: .4,
	contentTo: .9,
	closeFade: .12,
	contentBlur: 6,
	frostFrom: 0,
	frostTo: .3
}, re = (e, t, n) => e + (t - e) * n, C = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), ie = (e, t, n) => {
	let r = C((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, w = (e, t, n) => [
	re(e[0], t[0], n),
	re(e[1], t[1], n),
	re(e[2], t[2], n)
], T = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, E = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function ae(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (E(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var oe = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], se = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", ce = "#version 300 es\nprecision highp float;\nuniform sampler2D uWas, uNext;\nuniform vec4 uMix;\nout vec4 o;\nvoid main() {\n  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;\n  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);\n}\n", le = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  // One glass over the other, the upper one's shadow falls across the line between the two, onto\n  // the lower one's side, and the shared place (ny) there says \"above my middle: no shadow\": the\n  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both\n  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses\n  // side by side, where nothing of this is done, to 1 for one right over the other.\n  float stacked = 0.0;\n  if (uNearCount > 0.0) {\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      vec4 n = uNear[i];\n      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;\n      float gapY = abs(n.y) - uHalf.y - n.w;\n      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));\n    }\n    if (stacked > 0.0) {\n      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;\n      vec2 nearAt = local - vec2(0.0, uShadowOffset);\n      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);\n      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));\n      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));\n      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;\n      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);\n      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n      sh = mix(sh, own, stacked);\n    }\n  }\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    // (Stacked, each casts its own shadow on both sides: see stacked above.)\n    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n";
function ue() {
	let a = document.createElement("canvas"), o = a.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		depth: !1,
		stencil: !1
	});
	if (!o) return null;
	let c = (e, t) => {
		let n = o.createShader(e);
		return n ? (o.shaderSource(n, t), o.compileShader(n), n) : null;
	}, f = c(o.VERTEX_SHADER, se), m = c(o.FRAGMENT_SHADER, le), h = o.createProgram();
	if (!f || !m || !h) return null;
	if (o.attachShader(h, f), o.attachShader(h, m), o.linkProgram(h), !o.getProgramParameter(h, o.LINK_STATUS)) {
		for (let e of [f, m]) o.getShaderParameter(e, o.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", o.getShaderInfoLog(e));
		return null;
	}
	o.useProgram(h), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), o.STATIC_DRAW);
	let g = o.getAttribLocation(h, "a");
	o.enableVertexAttribArray(g), o.vertexAttribPointer(g, 2, o.FLOAT, !1, 0, 0);
	let _ = () => {
		let e = document.createElement("canvas");
		return {
			canvas: e,
			ctx: e.getContext("2d")
		};
	}, v = (e) => {
		o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, e ? o.LINEAR_MIPMAP_LINEAR : o.LINEAR);
	}, y = (e) => {
		let t = o.createTexture();
		return o.bindTexture(o.TEXTURE_2D, t), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, 1, 1, 0, o.RGBA, o.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), v(e), e && o.generateMipmap(o.TEXTURE_2D), t;
	}, b = _(), x = (e, t, n, r) => e.tex && e.w === t && e.h === n ? (o.bindTexture(o.TEXTURE_2D, e.tex), !1) : (e.tex && o.deleteTexture(e.tex), e.tex = o.createTexture(), o.bindTexture(o.TEXTURE_2D, e.tex), v(r), o.texStorage2D(o.TEXTURE_2D, r ? Math.floor(Math.log2(Math.max(t, n))) + 1 : 1, o.RGBA8, t, n), e.w = t, e.h = n, !0), te = (e, t, n, r) => {
		let i = t.width, a = t.height;
		if (x(e, i, a, n) && (r = null), r && b.ctx) {
			let e = Math.min(i, Math.max(b.canvas.width, r.w)), n = Math.min(a, Math.max(b.canvas.height, r.h));
			(b.canvas.width !== e || b.canvas.height !== n) && (b.canvas.width = e, b.canvas.height = n), r = {
				x: Math.min(r.x, i - e),
				y: Math.min(r.y, a - n),
				w: e,
				h: n
			};
			let s = b.ctx;
			s.globalCompositeOperation = "copy", s.imageSmoothingEnabled = !1, s.drawImage(t, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h), o.texSubImage2D(o.TEXTURE_2D, 0, r.x, a - r.y - r.h, o.RGBA, o.UNSIGNED_BYTE, b.canvas);
		} else r = null, o.texSubImage2D(o.TEXTURE_2D, 0, 0, 0, o.RGBA, o.UNSIGNED_BYTE, t);
		return n && o.generateMipmap(o.TEXTURE_2D), r ?? null;
	}, S = _(), ne = _();
	if (!S.ctx || !ne.ctx) return null;
	let w = /* @__PURE__ */ new Map(), T = 0, E = (e, t) => {
		let n = _();
		return n.canvas.width = e, n.canvas.height = t, n;
	}, ae = (e, t, n, r) => {
		let i = `${e}x${t}|${n}x${r}`, a = w.get(i);
		if (!a) {
			if (w.size >= 12) {
				let e = "", t = 1e400;
				for (let [n, r] of w) r.used < t && ([e, t] = [n, r.used]);
				let n = w.get(e);
				for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
				w.delete(e);
			}
			w.set(i, a = {
				back: E(e, t),
				front: null,
				used: 0
			});
		}
		return n && !a.front && (a.front = E(n, r)), a.used = ++T, a;
	}, ue = { most: 2 }, de = (e, t) => {
		let n = e.refraction;
		if (!n || e.blob?.material || C(n.blurMix ?? 1) < 1) return 0;
		let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
		return r > 0 ? C(Math.floor(Math.log2(r * .8) - .5), 0, ue.most) : 0;
	}, fe = /* @__PURE__ */ new Map(), O = _();
	if (!O.ctx) return null;
	let pe = [], k = /* @__PURE__ */ new Map(), A = .5, me = /* @__PURE__ */ new Set(), he = .25, j = document.createElement("canvas"), M = j.getContext("2d", { willReadFrequently: !0 }), ge = (e) => {
		if (!M) return null;
		let t = Math.max(1, Math.round(e.width * he)), n = Math.max(1, Math.round(e.height * he));
		return (j.width < t || j.height < n) && (j.width = Math.max(j.width, t), j.height = Math.max(j.height, n)), M.globalCompositeOperation = "copy", M.imageSmoothingQuality = "high", M.drawImage(e, 0, 0, e.width, e.height, 0, 0, t, n), M.getImageData(0, 0, t, n).data;
	}, _e = (e, t) => {
		if (e.length !== t.length) return !0;
		for (let n = 0; n < e.length; n++) if (Math.abs((e[n] ?? 0) - (t[n] ?? 0)) > 2) return !0;
		return !1;
	}, N, ve = () => {
		if (N !== void 0) return N;
		N = null;
		let e = c(o.FRAGMENT_SHADER, ce), t = o.createProgram(), n = o.createFramebuffer();
		return !e || !t || !n || (o.attachShader(t, f), o.attachShader(t, e), o.bindAttribLocation(t, g, "a"), o.linkProgram(t), !o.getProgramParameter(t, o.LINK_STATUS)) ? null : (o.useProgram(t), o.uniform1i(o.getUniformLocation(t, "uWas"), 4), o.uniform1i(o.getUniformLocation(t, "uNext"), 5), o.useProgram(h), N = {
			program: t,
			at: o.getUniformLocation(t, "uMix"),
			fbo: n,
			sure: !1
		});
	}, ye = (e) => {
		[e.pic, e.next] = [e.next, e.pic], e.since = 0;
	}, be = (e, t, n, r) => {
		let i = ve();
		if (!i) return ye(e);
		if (o.activeTexture(o.TEXTURE4), o.bindTexture(o.TEXTURE_2D, e.was.tex), o.activeTexture(o.TEXTURE5), o.bindTexture(o.TEXTURE_2D, e.next.tex), o.activeTexture(o.TEXTURE2), x(e.pic, e.w, e.h, !0), o.bindFramebuffer(o.FRAMEBUFFER, i.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, e.pic.tex, 0), !i.sure && (i.sure = !0, o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE)) return o.bindFramebuffer(o.FRAMEBUFFER, null), N = null, ye(e);
		o.viewport(0, 0, e.w, e.h), o.useProgram(i.program), o.uniform4f(i.at, e.dx, e.dy, t, 0), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.useProgram(h), o.viewport(0, 0, n, r), o.generateMipmap(o.TEXTURE_2D);
	}, xe = !1, Se = !1, Ce = {
		back: y(!0),
		front: y(!1)
	};
	o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, Ce.front), o.activeTexture(o.TEXTURE0);
	let we = {
		reach: 48,
		after: 600
	};
	o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL, !0), o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), o.uniform1i(o.getUniformLocation(h, "uBack"), 0), o.uniform1i(o.getUniformLocation(h, "uFront"), 1), o.uniform1i(o.getUniformLocation(h, "uAround"), 2);
	let Te = {
		area: 15e4,
		sigma: 5,
		texel: 2.5,
		most: 3
	};
	o.uniform1i(o.getUniformLocation(h, "uFrostPic"), 3);
	let Ee = o.getUniformLocation(h, "uFrostPass"), De = 0, P = {
		tex: null,
		fbo: null,
		w: 0,
		h: 0,
		broken: !1
	}, Oe = (e, t) => {
		if (P.broken) return !1;
		if (P.tex && P.w >= e && P.h >= t) return !0;
		let n = Math.max(P.w, e), r = Math.max(P.h, t);
		return P.tex && o.deleteTexture(P.tex), P.tex = o.createTexture(), o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, P.tex), v(!1), o.texStorage2D(o.TEXTURE_2D, 1, o.RGBA8, n, r), P.fbo ??= o.createFramebuffer(), o.bindFramebuffer(o.FRAMEBUFFER, P.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, P.tex, 0), P.broken = o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE, o.bindFramebuffer(o.FRAMEBUFFER, null), P.w = n, P.h = r, !P.broken;
	}, ke = /* @__PURE__ */ new Map(), Ae = (e) => (ke.has(e) || ke.set(e, o.getUniformLocation(h, e)), ke.get(e) ?? null), je = [], Me = [], Ne = [], F = (e, t, n, r, i) => {
		Me.push(e), Ne.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), je.push(t, n ?? 0, r ?? 0, i ?? 0);
	}, Pe = /* @__PURE__ */ new Map(), Fe = () => {
		for (let e = 0; e < Me.length; e++) {
			let t = Me[e];
			if (t === void 0) continue;
			let n = e * 4, r = je[n] ?? 0, i = je[n + 1] ?? 0, a = je[n + 2] ?? 0, s = je[n + 3] ?? 0, c = Pe.get(t);
			if (c && c[0] === r && c[1] === i && c[2] === a && c[3] === s) continue;
			c ? [c[0], c[1], c[2], c[3]] = [
				r,
				i,
				a,
				s
			] : Pe.set(t, c = [
				r,
				i,
				a,
				s
			]);
			let l = Ae(t), u = Ne[e];
			u === 1 ? o.uniform1f(l, r) : u === 2 ? o.uniform2f(l, r, i) : u === 3 ? o.uniform3f(l, r, i, a) : o.uniform4f(l, r, i, a, s);
		}
	}, Ie = /* @__PURE__ */ new WeakMap(), I = /* @__PURE__ */ new Set(), Le = window.matchMedia("(prefers-reduced-motion: reduce)"), L = !1, R = document.createElement("canvas");
	R.width = R.height = 1;
	let Re = R.getContext("2d", { willReadFrequently: !0 }), z = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, ze = /* @__PURE__ */ new Map(), Be = (e) => {
		if (!Re) return [
			1,
			1,
			1,
			1
		];
		let t = z.test(e) && !/currentcolor/i.test(e), n = t ? ze.get(e) : void 0;
		if (n) return [
			n[0],
			n[1],
			n[2],
			n[3]
		];
		let r = document.createElement("span");
		r.style.color = e, document.body.appendChild(r);
		let i = getComputedStyle(r).color;
		r.remove(), Re.clearRect(0, 0, 1, 1), Re.fillStyle = i, Re.fillRect(0, 0, 1, 1);
		let a = Re.getImageData(0, 0, 1, 1).data, o = a[0] ?? 0, s = a[1] ?? 0, c = a[2] ?? 0, l = a[3] ?? 0;
		return t && (ze.size > 400 && ze.clear(), ze.set(e, [
			o / 255,
			s / 255,
			c / 255,
			l / 255
		])), [
			o / 255,
			s / 255,
			c / 255,
			l / 255
		];
	}, B = {
		x: 0,
		y: 0,
		active: !1,
		moved: !1,
		mix: 0
	}, V = {
		x: 0,
		y: 0,
		over: null,
		id: -1
	}, H = /* @__PURE__ */ new Map(), Ve = !1, U = (e) => e.canvas.parentElement, He = (e) => !!e.blob && Math.abs(V.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(V.y - (e.sy + e.blob.y)) <= e.blob.hy, Ue = (e, t) => {
		if ((Math.abs(V.x - t.sx) > t.hx || Math.abs(V.y - t.sy) > t.hy) && !He(t)) return !1;
		if (t.free) return !0;
		let n = U(e);
		return !!n && V.over instanceof Node && n.contains(V.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
	}, We = (e) => {
		let t = U(e);
		for (let [n, r] of H) {
			let i = U(n);
			if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && Ue(n, r)) return !1;
		}
		return !0;
	}, Ge = (t, n, r) => {
		let i = H.get(t);
		if (!i) return !1;
		let a = i.press || i.key, o = s.on && a ? s.press : 0;
		if (r) {
			let e = i.glow.x !== o;
			return i.glow.x = o, i.glow.v = 0, e;
		}
		return e(i.glow, o, a ? {
			omega: 2 * Math.PI / Math.max(s.rise, .01),
			zeta: C(1 - s.riseBounce, .05, 1)
		} : {
			omega: 2 * Math.PI / Math.max(s.fade, .01),
			zeta: 1
		}, n);
	}, Ke = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", W = /* @__PURE__ */ new Map(), qe = (e, n = !1) => {
		if (n) return {
			...qe(e),
			...i
		};
		if (e <= 0) return t;
		if (e >= 1) return r;
		let a = { ...t };
		for (let n of Object.keys(a)) a[n] = re(t[n], r[n], e);
		return a;
	}, G = (e, t, n, r, i, a = !1, o = !1) => {
		let s = U(e);
		if (!s) return null;
		let c = W.get(e);
		c || W.set(e, c = {
			glow: {
				x: 0,
				v: 0
			},
			spread: {
				x: 0,
				v: 0
			},
			x: 0,
			y: 0,
			hold: 0,
			level: 0,
			small: 0,
			height: 0,
			by: -1,
			key: !1,
			choice: !1,
			halo: !1,
			brief: !1
		});
		let l = s.getBoundingClientRect();
		c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : C(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : C(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - ie(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
		let u = qe(c.small, c.brief);
		return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, Q(), c;
	}, K = (t, n, r) => {
		let i = W.get(t);
		if (!i) return !1;
		if (r) {
			let e = i.glow.x !== 0;
			return i.glow.x = i.glow.v = i.spread.x = i.spread.v = i.hold = 0, e;
		}
		let a = i.by !== -1 || i.key || i.hold > 0, o = i.hold > 0;
		i.hold = Math.max(0, i.hold - n);
		let s = qe(i.small, i.brief), c = e(i.glow, a ? i.level : 0, {
			omega: a ? s.riseSpeed : s.fadeSpeed,
			zeta: 1
		}, n), l = e(i.spread, a || i.glow.x > .004 ? 1 : 0, {
			omega: s.spreadSpeed,
			zeta: 1
		}, n);
		return o || c || l && i.glow.x > .004;
	}, Je = (e) => {
		let t = W.get(e);
		if (!t || t.glow.x <= .004) return;
		let n = qe(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = C(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
		return {
			x: t.x / r,
			y: t.y / r,
			r: t.height * a,
			amount: Math.max(0, t.glow.x) * n.amount,
			blob: 1,
			halo: t.halo ? {
				around: "body",
				amount: n.halo
			} : void 0
		};
	}, q = /* @__PURE__ */ new Map(), Ye = (e) => {
		let t = q.get(e);
		return t || q.set(e, t = {
			x: {
				x: 0,
				v: 0
			},
			y: {
				x: 0,
				v: 0
			},
			by: null,
			driftX: 0,
			driftY: 0,
			own: null,
			moved: "",
			scaled: ""
		}), t;
	}, J = (e, t) => {
		let n = e.getBoundingClientRect();
		return {
			x: n.left + n.width / 2 - t.x.x,
			y: n.top + n.height / 2 - t.y.x
		};
	}, Xe = (e, t) => {
		t.by = null, e.held = !1;
	}, Ze = (t, n, r) => {
		let i = q.get(t);
		if (!i && t.grow === void 0) return !1;
		let a = U(t);
		if (!a) return !1;
		let o = i ?? Ye(t);
		o.by && (t.pull !== !0 || !l.on) && Xe(t, o);
		let s = 1, c = 1, u = !1;
		if (r) o.x.x = o.x.v = o.y.x = o.y.v = o.driftX = o.driftY = 0;
		else if (o.by || o.x.x !== 0 || o.y.x !== 0 || o.x.v !== 0 || o.y.v !== 0 || o.driftX !== 0 || o.driftY !== 0) {
			let t = Math.max(a.offsetWidth, 1), r = Math.max(a.offsetHeight, 1), i = Math.max(t, r), d = i <= l.smallUntil, f = 0, p = 0, m = o.by;
			if (m) {
				let e = J(a, o), s = d ? m.nowX - m.x - (e.x - m.cx) : m.nowX - C(m.nowX, e.x - t / 2, e.x + t / 2), c = d ? m.nowY - m.y - (e.y - m.cy) : m.nowY - C(m.nowY, e.y - r / 2, e.y + r / 2), u = d ? l.smallReach + l.smallReachPerPx * i : Math.min(l.reachMax, l.reach + l.reachPerPx * i);
				f = ee(s, u, l.resistance), p = ee(c, u, l.resistance), n > 0 && (o.driftX += ((e.x - m.lastX) / n - o.driftX) * Math.min(1, n * l.driftIn), o.driftY += ((e.y - m.lastY) / n - o.driftY) * Math.min(1, n * l.driftIn)), m.lastX = e.x, m.lastY = e.y;
			} else o.driftX = Math.abs(o.driftX) < 1 ? 0 : o.driftX * Math.exp(-n * l.driftOut), o.driftY = Math.abs(o.driftY) < 1 ? 0 : o.driftY * Math.exp(-n * l.driftOut);
			let h = m ? {
				omega: 2 * Math.PI / (l.follow + l.followPerPx * m.size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / l.release,
				zeta: 1 - l.releaseBounce
			}, g = e(o.x, f, h, n), _ = e(o.y, p, h, n), v = d ? l.smallStretchMax : l.stretchMax, y = (e, t, n) => Math.min(v, l.stretch * Math.abs(e.x) / t + l.stretchPerSpeed * Math.abs(e.v) + l.stretchPerDrift * Math.abs(n)), b = y(o.x, t, o.driftX), x = y(o.y, r, o.driftY);
			s = (1 + b) / Math.sqrt(1 + x), c = (1 + x) / Math.sqrt(1 + b), u = !!m || g || _ || o.driftX !== 0 || o.driftY !== 0;
		}
		let d = Math.abs(o.x.x) > .01 || Math.abs(o.y.x) > .01, f = `${o.x.x.toFixed(3)}px`, p = `${o.y.x.toFixed(3)}px`, m = d ? o.own ? `calc(${o.own[0]} + ${f}) calc(${o.own[1] ?? "0px"} + ${p})` : `${f} ${p}` : "", h = t.grow ?? 1, g = Math.abs(s - 1) < 1e-4 && Math.abs(c - 1) < 1e-4, _ = g ? h === 1 ? "" : h.toFixed(4) : `${(h * s).toFixed(5)} ${(h * c).toFixed(5)}`;
		(m !== o.moved || _ !== o.scaled) && (u = !0), m !== o.moved && (a.style.translate = o.moved = m), _ !== o.scaled && (a.style.scale = o.scaled = _);
		let v = t.pulled ??= {
			x: 0,
			y: 0,
			sx: 1,
			sy: 1
		};
		return v.x = d ? o.x.x : 0, v.y = d ? o.y.x : 0, v.sx = g ? 1 : s, v.sy = g ? 1 : c, u;
	}, Qe = (e) => {
		let t = B.x - e.screenX, n = B.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? B.mix : 0;
		return {
			aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
			mix: i
		};
	}, $e = (e, t) => {
		let n = s.on && t.pointerLight !== !1 ? C(e.glow.x) : 0;
		if (n <= 0) return null;
		let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = C(s.size * 2 * i, s.sizeMin, Math.max(s.sizeMin, s.sizeMax));
		return [
			e.x,
			e.y,
			a,
			n * C(re(s.strengthDark, s.strength, ie(.25, .6, r)))
		];
	}, Y = [
		"uNear",
		"uNearShape",
		"uNearTint",
		"uNearLine",
		"uNearLook",
		"uNearShade",
		"uNearMirror",
		"uNearGlow",
		"uNearLight"
	], et = Array.from({ length: 4 }, (e, t) => Y.map((e) => `${e}[${t}]`)), tt = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), nt = Y.length * 4 + 2, rt = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * C((1 - e.refraction.frost) / .4) : 0, it = (e) => {
		let t = e.reflection ? C(e.reflection.height * n.reach, n.reachMin, Math.max(n.reachMin, n.reachMax)) : 0;
		return {
			deep: Math.max(.01, n.depth) * Math.max(1, Math.min(e.hx, e.hy, t || 1e400)),
			reach: rt(e) > 0 && e.reflection ? t : 0,
			soft: Math.max(0, n.soft) * t
		};
	}, X = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Set(), at = !1, ot = (e, t) => {
		let n = U(e);
		if (!n || !t || t.width < 2 || t.height < 2) return null;
		let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
		return {
			v: e,
			m: t,
			host: n,
			g: r,
			sx: t.screenX,
			sy: t.screenY,
			x: t.screenX + t.bodyX * r,
			y: t.screenY,
			hx: Math.max(t.hx, .5 * t.unit) * r,
			hy: Math.max(t.hy, .5 * t.unit) * r,
			r: i * r,
			fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
			rest: 120 * t.unit * r,
			du: t.unit * r
		};
	}, st = (e) => Number.parseInt(getComputedStyle(e).zIndex) || 0, ct = (e, t, n, r, i) => {
		let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
		i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? C(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? C(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, Qe(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
		let u = it(o), d = rt(e.m);
		i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? rt(o) / d : 0);
		let f = o.glow ?? Je(t.v);
		f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
		let p = H.get(t.v), m = p ? $e(p, o) : null;
		m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0);
		let [h, g] = [st(e.host), st(t.host)];
		i.push((h === g ? e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING : g > h) ? 1 : 0, r);
	}, lt = (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of I) {
			if (r.button !== !0 || !r.visible) continue;
			n.add(r);
			let i = e.get(r);
			i === void 0 && e.set(r, i = r.lens(!1));
			let a = ot(r, i);
			a && t.push(a);
		}
		Z = n;
		let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
		for (let e of t) {
			let n = [];
			for (let r of t) {
				if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
				let t = d(Math.min(e.rest, r.rest));
				if (t <= 0) continue;
				let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - ie(.5, 1, i / t));
				a > .05 && n.push({
					b: r,
					gap: i,
					k: a,
					join: (1 - ie(t / 4, t / 2, i)) * C(u.light)
				});
			}
			n.sort((e, t) => e.gap - t.gap);
			let o = [], s = [];
			for (let { b: t, k: r, join: i } of n.slice(0, 4)) ct(e, t, r, i, o), s.push(t.host);
			let c = X.get(e.v);
			((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (X.set(e.v, o), a.add(e.v)) : X.delete(e.v);
			let l = e.v.near ?? [];
			(l.length !== s.length || s.some((e) => !l.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
		}
		for (let e of [...X.keys()]) a.has(e) || (X.delete(e), r.add(e));
		return {
			changed: r,
			regrouped: i
		};
	}, ut = {
		grain: 32,
		most: .85
	}, dt = (e, t, n, r, i, a) => {
		let o = t.refraction;
		if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && u.on && X.get(e)?.length) return null;
		let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, d = Math.max(t.hy, s / 2) + 2, f = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, p = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), m = 2 ** (Math.ceil(Math.max(p, 0)) + 2) + 4, h = (e, t, r) => {
			let i = Math.max(0, Math.floor(C(e * n, 0, r) - m)), a = Math.min(r, Math.ceil(C(t * n, 0, r) + m)), o = Math.min(r, Math.ceil((a - i) / ut.grain) * ut.grain);
			return [Math.max(0, Math.min(i, r - o)), o];
		}, [g, _] = h(t.cx + Math.min(0, c * (t.bodyX - l)) - f, t.cx + Math.max(0, c * (t.bodyX + l)) + f, r), [v, y] = h(t.cy - c * d - f, t.cy + c * d + f, i);
		return _ * y < ut.most * r * i ? {
			x: g,
			y: v,
			w: _,
			h: y
		} : null;
	}, ft = (e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h, pt = {
		pad: 3,
		most: .85
	}, mt = (e, t, n, r, i, a) => {
		if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
		let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
		if (e.shadow * e.strength > 0) {
			let t = e.shadowSoftness, n = e.shadowOffset;
			if (!(t > 0) || !Number.isFinite(n)) return null;
			l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
		}
		let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - pt.pad), g = Math.min(n, Math.ceil((p + l) * f) + pt.pad), _ = Math.max(0, Math.floor((m - u) * f) - pt.pad), v = Math.min(r, Math.ceil((m + d) * f) + pt.pad);
		return g > h && v > _ && (g - h) * (v - _) < pt.most * n * r ? {
			x: h,
			y: _,
			w: g - h,
			h: v - _
		} : null;
	}, ht = (e, t, r, i, c = !1, l = !1) => {
		let d = i === void 0 ? e.lens(t) : i, f = Ie.get(e);
		if (f || Ie.set(e, f = {
			sent: [],
			box: ""
		}), !d || d.width < 2 || d.height < 2) {
			e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height), f.sent.length = 0;
			return;
		}
		let p = `${d.left}|${d.top}|${d.width}|${d.height}`;
		if (p !== f.box) {
			f.box = p;
			let t = e.canvas.style;
			t.left = `${d.left}px`, t.top = `${d.top}px`, t.width = `${d.width}px`, t.height = `${d.height}px`;
		}
		let m = Math.min(window.devicePixelRatio || 1, 2), h = Math.max(2, Math.round(d.width * m)), g = Math.max(2, Math.round(d.height * m));
		(e.canvas.width !== h || e.canvas.height !== g) && (e.canvas.width = h, e.canvas.height = g, f.sent.length = 0);
		let _ = d.unit, v = d.refraction, y = !0, b, x, ee = !!v && v.paint.length > 1, S = de(d, m), re = v?.part ? dt(e, d, m, h, g, S) : null;
		if (v) {
			b = fe.get(e), b || fe.set(e, b = {
				back: {
					tex: null,
					w: 0,
					h: 0
				},
				front: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				skip: 0,
				at: 0,
				held: null,
				near: -1e400
			});
			let t = performance.now(), n = b.w === h && b.h === g && b.skip === S, i = ft(b.held, re);
			B.active && Math.abs(B.x - d.screenX) <= d.width / 2 + we.reach && Math.abs(B.y - d.screenY) <= d.height / 2 + we.reach && (b.near = t);
			let a = l && t - b.near > we.after;
			if (y = !r && n && i && (c || a || t - b.at < 120), !y) {
				let e = S ? Math.max(2, Math.ceil(h / 2 ** S)) : h, r = S ? Math.max(2, Math.ceil(g / 2 ** S)) : g, a = ae(e, r, ee ? h : 0, ee ? g : 0);
				a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, e, r), S ? a.back.ctx.setTransform(e / d.width, 0, 0, r / d.height, 0, 0) : a.back.ctx.setTransform(m, 0, 0, m, 0, 0), ee && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, h, g), a.front.ctx.setTransform(m, 0, 0, m, 0, 0)), y = v.paint(a.back.ctx, (a.front ?? ne).ctx) === !1 && n && i, y || (x = a, b.w = h, b.h = g, b.skip = S, b.at = t);
			}
		}
		je.length = Me.length = Ne.length = 0;
		let ie = v ? C((1 - v.frost) / .4) : 0, w = d.strength * Math.max(0, d.tune?.mirror ?? 1) * ie, T = w > .001 ? d.reflection : void 0;
		if (t && d.reflection && !T) {
			let t = k.get(e);
			t && (t.due = !0);
		}
		let E, se = !1, ce, le = -1;
		if (T) {
			let i = k.get(e);
			i || (n.fade > 0 && ve(), k.set(e, i = {
				pic: {
					tex: null,
					w: 0,
					h: 0
				},
				was: {
					tex: null,
					w: 0,
					h: 0
				},
				next: {
					tex: null,
					w: 0,
					h: 0
				},
				since: 0,
				over: 0,
				even: !1,
				dx: 0,
				dy: 0,
				glance: null,
				w: 0,
				h: 0,
				at: 0,
				left: 0,
				top: 0,
				reach: 0,
				due: !0,
				timer: 0,
				busy: !1
			})), ce = i;
			let a = i, o = C(T.height * n.reach, n.reachMin, Math.max(n.reachMin, n.reachMax)), s = Math.max(2, Math.ceil((d.width + 2 * o) * A)), c = Math.max(2, Math.ceil((d.height + 2 * o) * A)), l = performance.now();
			if ((t || T.live && r || i.w !== s || i.h !== c || i.reach !== o) && (i.due = !0), !(i.due && i.w && e.around === "moving" && !T.live)) {
				if (i.due && i.w && xe && !T.live && l - i.at < 2e3) i.busy = !0;
				else if (i.due && i.w && l - i.at < 400) i.timer || (i.timer = window.setTimeout(() => {
					a.timer = 0, k.get(e) === a && (e.repaint = !0, Q());
				}, 400 - (l - i.at)));
				else if (i.due) {
					i.due = !1, (O.canvas.width !== s || O.canvas.height !== c) && (O.canvas.width = s, O.canvas.height = c);
					let e = O.ctx;
					e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, s, c), e.setTransform(A, 0, 0, A, o * A, o * A), T.paint(e, o), E = i, i.since && l - i.since >= i.over && ye(i);
					let t = Math.max(0, T.live ? Math.min(n.fade, 400) : n.fade), r = i.pic.tex !== null && i.w === s && i.h === c && i.reach === o, a = t > 0 ? ge(O.canvas) : null;
					r && a && i.glance && _e(a, i.glance) && ve() ? (se = !0, i.since = l, i.over = t, i.even = !!T.live, i.dx = (d.left - i.left) * A / s, i.dy = -(d.top - i.top) * A / c) : r || (i.since = 0), i.glance = a, i.w = s, i.h = c, i.at = l, i.left = d.left, i.top = d.top, i.reach = o, pe.push(i), y = !1;
				}
			}
			if (i.since) {
				y = !1;
				let t = (l - i.since) / i.over;
				le = t >= 1 ? 1 : i.even ? t : .5 - .5 * Math.cos(Math.PI * t), t < 1 && me.add(e);
			}
			F("uAroundBox", (i.left - d.left - i.reach) / _, (i.top - d.top - i.reach) / _, i.w / A / _, i.h / A / _), F("uAroundScale", A * _), F("uReach", o / _);
		} else F("uAroundBox", 0, 0, 1, 1), F("uAroundScale", 1), F("uReach", 0);
		F("uTextured", +!!v), F("uRefract", v?.refract ?? 0), F("uMag", v?.magnify ?? 0), F("uDisp", v?.dispersion ?? 0), F("uBlurCenter", v?.blurCenter ?? 0), F("uBlurEdge", v?.blurEdge ?? 0), F("uBlurShift", Math.log2(Math.max(_ * m / 2.27, .001))), F("uFrost", v?.frost ?? 0), F("uBackSkip", S), F("uFrostBlur", Math.max(0, v?.blur ?? 0) / _), F("uFrostMix", C(v?.blurMix ?? 1));
		let ue = Math.max(0, v?.radial ?? 0);
		F("uRadial", ue * window.innerWidth / _, ue * window.innerHeight / _);
		let D = v?.bezel && v.bezel.depth > 0 ? v.bezel : void 0;
		F("uBezel", D ? D.depth / _ : 0, D ? D.bend / _ : 0, D ? C(D.zoom ?? 1, .25, 8) : 1, D ? Math.max(0, D.split ?? 0) : 0), F("uBezelShine", D ? C(D.shine ?? 0) : 0), F("uCssPx", 1 / _), F("uSize", h, g), F("uUnit", _ * m), F("uDevicePx", 1 / (_ * m)), F("uCenter", d.cx / _, d.cy / _), F("uHalf", Math.max(d.hx / _, .5), Math.max(d.hy / _, .5));
		let he = Math.max(0, Math.min(d.radius, d.hx - .5, d.hy - .5) / _);
		F("uRadius", he);
		let j = v ? D ? D.depth / _ : d.band ?? 0 : 0;
		F("uBand", j);
		let M = (e) => Math.min(Math.max(e, j), Math.max(0, (Math.min(d.hx, d.hy) - .5) / _));
		F("uFieldRadius", M(he));
		let N = (e) => Math.max(0, Math.min(e, d.hx - .5, d.hy - .5) / _), [Se, ke, Ae, Pe] = d.corners ? [
			N(d.corners[0]),
			N(d.corners[1]),
			N(d.corners[2]),
			N(d.corners[3])
		] : [
			he,
			he,
			he,
			he
		];
		F("uCorners", Se, ke, Ae, Pe), F("uFieldCorners", M(Se), M(ke), M(Ae), M(Pe)), F("uBodyX", d.bodyX / _), F("uDrop", (d.droplet?.x ?? 0) / _, (d.droplet?.r ?? 0) / _, (d.droplet?.k ?? 0) / _);
		let I = d.droplets, Le = I ? Math.min(oe.length, I.length) : 0;
		F("uDropCount", Le);
		for (let e = 0; e < Le; e++) {
			let t = oe[e], n = I?.[e];
			t && n && F(t, n.x / _, n.y / _, n.r / _, n.k / _);
		}
		let L = d.blob;
		F("uBlob", (L?.x ?? 0) / _, (L?.y ?? 0) / _, (L?.hx ?? 0) / _, (L?.hy ?? 0) / _), F("uBlobShape", (L?.r ?? 0) / _, (L?.k ?? 0) / _), F("uBlobNeck", (L?.neck?.x ?? 0) / _, (L?.neck?.w ?? 0) / _), F("uBlobFade", L?.fade?.amount ?? 0, L?.fade?.reach ?? .5);
		let R = L?.material;
		F("uBlobMat", C(R?.frost ?? 0), Math.max(0, R?.blur ?? 0) / _, Math.max(.05, R?.bendCurve ?? 1.6), .35 * Math.max(.05, R?.bendDepth ?? 1)), F("uBlobLine", Math.max(0, R?.borderWidth ?? 0) / _, C(R?.borderAlpha ?? 0), +!!R, C(R?.borderShade ?? 1));
		let Re = R?.color ?? d.color;
		F("uBlobLook", Re[0], Re[1], Re[2], Math.max(0, R?.saturation ?? d.tune?.saturation ?? 1)), F("uBevel", Math.max(d.bevel, 2));
		let z = d.tune ?? {};
		F("uRim", .55 * d.strength * (z.rim ?? 1)), F("uCaustic", .08 * d.strength * (z.caustic ?? 1)), F("uInner", .1 * d.strength * (z.inner ?? 1)), F("uTopRefl", .3 * d.strength * (z.reflection ?? 1)), F("uTopBase", .02 * d.strength * (z.reflection ?? 1)), F("uRimWidth", Math.max(.05, z.rimWidth ?? 1)), F("uFresnel", .02 * (z.fresnel ?? 1));
		let ze = d.reflection ? C(d.reflection.height * n.reach, n.reachMin, Math.max(n.reachMin, n.reachMax)) : 0, Be = Math.max(.01, n.depth) * Math.max(1, Math.min(d.hx, d.hy, ze || 1e400)) / _;
		F("uMirror", C(n.line) * w, n.band * w, Be, C(n.dim)), F("uSoft", Math.max(0, n.soft) * ze / _);
		let Ge = Math.max(n.near + n.mid + n.far, .001);
		F("uSeen", n.near / Ge, n.mid / Ge, n.far / Ge, Math.max(0, n.gain)), F("uBounce", Math.max(0, n.bounce), C(n.tint) * ie), F("uFall", Math.max(.05, n.fall)), F("uUnder", Math.max(0, n.under), Math.max(n.under + .001, n.underFull)), F("uBendCurve", Math.max(.05, z.bendCurve ?? 1.6)), F("uEdgeBand", .35 * Math.max(.05, z.bendDepth ?? 1)), F("uSaturation", Math.max(0, z.saturation ?? 1)), F("uFrostEdge", Math.max(.05, z.frostEdge ?? 1)), F("uShadow", d.shadow * d.strength), F("uShadowSoft", d.shadowSoftness), F("uShadowOffset", d.shadowOffset), F("uShadowFlush", +!!d.shadowFlush), F("uSurface", ...d.surface), F("uColor", ...d.color), F("uEdgeClear", d.edgeClear), F("uBorder", ...d.border ?? d.color);
		let Ke = d.outline && d.outline.alpha > 0 ? Math.max(0, d.outline.width) : 0;
		F("uBorderWidth", d.border ? (Math.max(0, d.borderWidth ?? 1) + Ke) / _ : 0), F("uOutline", ...d.outline?.color ?? d.color, Ke ? C(d.outline.alpha) : 0), F("uOutlineWidth", Ke / _), F("uBorderAlpha", C(d.borderAlpha ?? 1));
		let { aim: W, mix: qe } = Qe(d);
		F("uLightDir", Math.cos(W), Math.sin(W)), F("uLightMix", qe);
		let G = d.glow ?? Je(e);
		F("uGlow", (G?.x ?? 0) / _, (G?.y ?? 0) / _, (G?.r ?? 0) / _, Math.max(0, G?.amount ?? 0)), F("uGlowHalo", G?.halo ? G.halo.around === "blob" && L ? 2 : 1 : 0, C(G?.halo?.amount ?? 0)), F("uGlowBlob", C(G?.blob ?? 1));
		let K = H.get(e), q = d.lightOf && d.lightOf !== e ? H.get(d.lightOf) : void 0;
		if (q) K = {
			...q,
			x: q.x + q.sx - q.bodyX - d.screenX,
			y: q.y + q.sy - d.screenY
		};
		else if (s.on && d.pointerLight !== !1) {
			if (!K) {
				let t = U(e);
				K = {
					glow: {
						x: 0,
						v: 0
					},
					x: 0,
					y: 0,
					press: !1,
					key: !1,
					free: !!t && getComputedStyle(t).pointerEvents === "none",
					sx: 0,
					sy: 0,
					hx: 0,
					hy: 0,
					bodyX: 0,
					blob: null,
					onBlob: !1
				}, H.set(e, K);
			}
			K.sx = d.screenX + d.bodyX, K.sy = d.screenY, K.hx = d.hx, K.hy = d.hy, K.bodyX = d.bodyX, K.blob = L ? {
				x: L.x,
				y: L.y,
				hx: L.hx,
				hy: L.hy
			} : null;
			let t = K.press || V.id !== -1 && Ue(e, K) && We(e);
			t !== K.press && (Ve = !0, t && (K.x = V.x - d.screenX, K.y = V.y - d.screenY, K.onBlob = He(K) && (Math.abs(V.x - K.sx) > K.hx || Math.abs(V.y - K.sy) > K.hy))), K.press = t;
		}
		let Ye = K ? $e(K, d) : null;
		Ye ? F("uLight", Ye[0] / _, Ye[1] / _, Ye[2] / _, Ye[3]) : F("uLight", 0, 0, 1, 0);
		let J = e.button === !0 && u.on ? X.get(e) : void 0, Xe = J ? Math.min(4, J.length / nt) : 0;
		if (F("uNearCount", Xe), Xe && F("uNearFade", Math.max(.01, u.lightFade)), J) for (let e = 0; e < Xe; e++) {
			let t = et[e];
			if (t) for (let n = 0; n < t.length; n++) {
				let r = t[n];
				if (!r) continue;
				let i = e * nt + n * 4;
				F(r, J[i] ?? 0, J[i + 1] ?? 0, J[i + 2] ?? 0, J[i + 3] ?? 0);
			}
			let n = tt[e];
			n && F(n, J[e * nt + nt - 2] ?? 0, J[e * nt + nt - 1] ?? 0);
		}
		if (y && f.sent.length === je.length && je.every((e, t) => e === f.sent[t])) return;
		f.sent = je.slice(), (a.width < h || a.height < g) && (a.width = Math.max(a.width, h), a.height = Math.max(a.height, g)), o.viewport(0, 0, h, g), o.activeTexture(o.TEXTURE0), b && x ? b.held = te(b.back, x.back.canvas, !0, re) : o.bindTexture(o.TEXTURE_2D, b?.back.tex ?? Ce.back), o.activeTexture(o.TEXTURE1), b && x?.front && ee ? te(b.front, x.front.canvas, !1) : o.bindTexture(o.TEXTURE_2D, ee && b?.front.tex || Ce.front), E && se ? ([E.pic, E.was] = [E.was, E.pic], o.activeTexture(o.TEXTURE5), te(E.next, O.canvas, !0)) : E && (o.activeTexture(E.since ? o.TEXTURE5 : o.TEXTURE2), te(E.since ? E.next : E.pic, O.canvas, !0)), ce?.since && (le >= 1 ? ye(ce) : be(ce, le, h, g)), o.activeTexture(o.TEXTURE2), o.bindTexture(o.TEXTURE_2D, ce?.pic.tex || Ce.back), Fe();
		let Ze = v && !L?.material ? Math.max(0, v.blur ?? 0) * Math.min(1, Math.max(.05, z.frostEdge ?? 1)) * m : 0, Y = Ze >= Te.sigma && 4 * d.hx * d.hy * m * m >= Te.area ? Math.min(Te.most, Math.floor(Ze / Te.texel)) : 0, rt = Y >= 2 ? Math.ceil(h / Y) + 1 : 0, it = Y >= 2 ? Math.ceil(g / Y) + 1 : 0;
		if (Y >= 2 && Oe(rt, it)) {
			let e = 1 / (Y * P.w), t = 1 / (Y * P.h);
			o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, Ce.front), o.bindFramebuffer(o.FRAMEBUFFER, P.fbo), o.invalidateFramebuffer(o.FRAMEBUFFER, [o.COLOR_ATTACHMENT0]), o.viewport(0, 0, rt, it), o.uniform4f(Ee, 1, Y, e, t), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, h, g), o.bindTexture(o.TEXTURE_2D, P.tex), o.uniform4f(Ee, 2, Y, e, t), De = 2;
		} else De &&= (o.uniform4f(Ee, 0, 1, 0, 0), 0);
		let Z = mt(d, m, h, g, Xe, !!G?.halo);
		Z && (o.enable(o.SCISSOR_TEST), o.scissor(Z.x, g - Z.y - Z.h, Z.w, Z.h)), o.drawArrays(o.TRIANGLES, 0, 3), e.ctx.clearRect(0, 0, h, g), Z ? (o.disable(o.SCISSOR_TEST), e.ctx.drawImage(a, Z.x, a.height - g + Z.y, Z.w, Z.h, Z.x, Z.y, Z.w, Z.h)) : e.ctx.drawImage(a, 0, a.height - g, h, g, 0, 0, h, g), e.drawn?.();
	}, gt = /* @__PURE__ */ new Set(), _t = (e) => {
		let t = !1;
		for (let n of [...gt]) n(e) ? t = !0 : gt.delete(n);
		return t;
	}, vt = !1, yt = 0, bt = (e) => {
		let t = yt ? Math.min((e - yt) / 1e3, 1 / 30) : 1 / 60;
		yt = e, vt = _t(t), vt ? requestAnimationFrame(bt) : yt = 0;
	}, xt = () => {
		!vt && gt.size && (vt = !0, requestAnimationFrame(bt));
	}, St = 0, Ct = 0, wt = (e) => {
		if (St = 0, L) return;
		let t = Ct ? Math.min((e - Ct) / 1e3, 1 / 30) : 1 / 60;
		Ct = e;
		let n = Le.matches, r = B.active && !n ? 1 : 0, i = B.mix;
		B.mix += (r - B.mix) * Math.min(1, t * 6), Math.abs(B.mix - r) < .002 && (B.mix = r);
		let a = B.moved || B.mix !== i;
		B.moved = !1;
		let o = B.mix !== r;
		xe = Se || o, _t(t) && (o = xe = !0);
		let s = u.on;
		if (!s && X.size) {
			for (let e of X.keys()) e.near = void 0, e.dirty = !0;
			X.clear();
		}
		let c = [], l = !1, d = !1, f = at;
		at = !1;
		for (let e of I) {
			let r = e.step(t, n), i = Ze(e, t, n), u = r || i, p = Ge(e, t, n), m = K(e, t, n), h = p || m;
			(u || h) && (o = xe = !0);
			let g = s && e.button === !0;
			g && e.visible !== Z.has(e) && (f = !0);
			let _ = me.delete(e);
			if (!e.visible) continue;
			let v = e.repaint === !0;
			if (e.around === "changed") {
				let t = k.get(e);
				t && l ? d = !0 : (e.around = void 0, t && (l = _ = t.due = !0));
			}
			if (u || h || e.dirty || v || a || _) {
				let t = !(u || h || e.dirty || v || a), n = e.dirty;
				e.dirty = !1, e.repaint = !1;
				let r = !(u || h || n || v);
				g ? c.push({
					v: e,
					refresh: n,
					repaint: u || n || v,
					kept: t,
					lightOnly: r
				}) : ht(e, n, u || n || v, void 0, t, r);
			}
		}
		if (s && (c.length || f)) {
			let e = /* @__PURE__ */ new Map();
			for (let t of c) e.set(t.v, t.v.lens(t.refresh));
			let { changed: t, regrouped: n } = lt(e);
			for (let r of c) ht(r.v, r.refresh, r.repaint || n.has(r.v), e.get(r.v), r.kept, r.lightOnly && !t.has(r.v) && !n.has(r.v));
			for (let r of t) r.visible && !c.some((e) => e.v === r) && ht(r, !1, n.has(r), e.get(r));
		}
		if (Ve && (o = !0), Ve = !1, o) for (let e of pe) e.busy = !0;
		if (pe.length = 0, Se = o, o) Q();
		else {
			St || (Ct = 0);
			let e = !1;
			for (let [t, n] of k) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
			e && Q();
		}
		(me.size || d) && Q();
	}, Q = () => {
		!St && !L && (St = requestAnimationFrame(wt));
	}, Tt = () => {
		for (let e of I) e.dirty = !0;
		Q();
	}, $ = {
		at: 0,
		timer: 0,
		boxes: /* @__PURE__ */ new Set(),
		beside: /* @__PURE__ */ new Set()
	}, Et = () => {
		let e = 120 - (performance.now() - $.at);
		if (e > 1) {
			$.timer = window.setTimeout(Et, e);
			return;
		}
		$.timer = 0, $.boxes.clear();
		let t = !1;
		for (let e of $.beside) I.has(e) && (e.around = "changed", t = !0);
		$.beside.clear(), t && Q();
	};
	window.addEventListener("scroll", (e) => {
		let t = e.target instanceof Element ? e.target : null;
		if (t && k.size) {
			if (!$.boxes.has(t)) {
				$.boxes.add(t);
				let e;
				for (let [n, r] of k) {
					if (!n.visible || !r.w || $.beside.has(n) || t.contains(n.canvas)) continue;
					e ??= t.getBoundingClientRect();
					let i = n.canvas.getBoundingClientRect();
					e.right > i.left - r.reach && e.left < i.right + r.reach && e.bottom > i.top - r.reach && e.top < i.bottom + r.reach && ($.beside.add(n), n.around = "moving");
				}
			}
			$.at = e.timeStamp, $.timer ||= window.setTimeout(Et, 120);
		}
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (B.x = e.clientX, B.y = e.clientY, B.active = !0, B.moved = !0, Q());
	}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
		B.active = !1, B.moved = !0, Q();
	}), window.addEventListener("pointerdown", (e) => {
		if (!l.on || e.button !== 0 || Le.matches || !(e.target instanceof Node) || p.has(e)) return;
		let t = null, n = null;
		for (let r of I) {
			let i = U(r);
			if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (q.get(r)?.by) return;
				(!n || n.contains(i)) && (t = r, n = i);
			}
		}
		if (!t || !n) return;
		let r = Ye(t);
		if (!r.moved) {
			let e = getComputedStyle(n).translate;
			r.own = !e || e === "none" ? null : e.split(" ");
		}
		let i = J(n, r);
		r.by = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			nowX: e.clientX,
			nowY: e.clientY,
			cx: i.x,
			cy: i.y,
			lastX: i.x,
			lastY: i.y,
			size: Math.max(n.offsetWidth, n.offsetHeight)
		}, r.driftX = r.driftY = 0, t.held = !0, Q();
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		for (let t of q.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, Q());
	}, {
		passive: !0,
		capture: !0
	});
	let Dt = (e) => {
		for (let [t, n] of q) n.by?.id === e.pointerId && (Xe(t, n), Q());
	};
	window.addEventListener("pointerup", Dt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", Dt, {
		passive: !0,
		capture: !0
	});
	let Ot = () => {
		B.moved = !0, Q();
	};
	window.addEventListener("pointermove", (e) => {
		s.on && e.pointerId === V.id && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, Ot());
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		s.on && e.button === 0 && !p.has(e) && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, V.id = e.pointerId, Ot());
	}, {
		passive: !0,
		capture: !0
	});
	let kt = (e) => {
		if (e.pointerId === V.id) {
			V.id = -1;
			for (let e of H.values()) e.press = !1;
			Ot();
		}
	};
	window.addEventListener("pointerup", kt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", kt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		if (e.button !== 0 || p.has(e) || !(e.target instanceof Node)) return;
		let t = e.target instanceof Element ? e.target.closest(Ke) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
		for (let t of I) {
			let a = U(t);
			a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
		}
		let a = r && G(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
		a && (a.by = e.pointerId);
	}, {
		passive: !0,
		capture: !0
	});
	let At = (e) => {
		for (let t of W.values()) t.by === e.pointerId && (t.by = -1, Q());
	};
	window.addEventListener("pointerup", At, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", At, {
		passive: !0,
		capture: !0
	});
	let jt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && e.repeat) return;
		if (!t) {
			for (let e of W.values()) e.key = !1;
			return Q();
		}
		let n = document.activeElement;
		if (!n) return;
		let r = n.closest(Ke), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
		for (let e of I) {
			let t = U(e);
			if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (e.button === !0) {
					if (!n.contains(e.canvas)) continue;
					let t = G(e);
					t && (t.key = !0);
				} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
			}
		}
		if (a && i) {
			let e = i.getBoundingClientRect(), t = G(a, e.left + e.width / 2, e.top + e.height / 2, i);
			t && (t.key = !0);
		}
		Q();
	};
	window.addEventListener("keydown", jt, !0), window.addEventListener("keyup", jt, !0), window.addEventListener("focusout", () => {
		for (let e of W.values()) e.key = !1;
		Q();
	}, !0);
	let Mt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && (!s.on || e.repeat)) return;
		let n = document.activeElement;
		for (let [e, r] of H) {
			let i = t && !r.free && !!n && n.contains(e.canvas);
			i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
		}
		Q();
	};
	return window.addEventListener("keydown", Mt, !0), window.addEventListener("keyup", Mt, !0), window.addEventListener("focusout", () => {
		for (let e of H.values()) e.key = !1;
		Q();
	}, !0), new MutationObserver(Tt).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [
			"class",
			"data-theme",
			"style"
		]
	}), new MutationObserver(Tt).observe(document.body, {
		attributes: !0,
		attributeFilter: ["data-theme"],
		subtree: !0
	}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", Tt), window.addEventListener("resize", Tt, { passive: !0 }), a.addEventListener("webglcontextlost", () => {
		L = !0;
		for (let e of I) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
		for (let [e, t] of q) {
			let n = U(e);
			e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
		}
		q.clear(), xt(), D = void 0;
	}), {
		add: (e) => {
			I.add(e), at = !0, Q();
		},
		remove: (e) => {
			I.delete(e), H.delete(e), W.delete(e), e.button === !0 && (at = !0, Q()), X.delete(e), Z.delete(e), e.near = void 0;
			let t = q.get(e);
			if (t) {
				q.delete(e), e.held = !1;
				let n = U(e);
				n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
			}
			let n = k.get(e);
			n && (k.delete(e), me.delete(e), clearTimeout(n.timer), o.deleteTexture(n.pic.tex), o.deleteTexture(n.was.tex), o.deleteTexture(n.next.tex));
			let r = fe.get(e);
			r && (fe.delete(e), o.deleteTexture(r.back.tex), o.deleteTexture(r.front.tex));
		},
		wake: Q,
		light: (e, t) => {
			e.button === !0 || t?.press ? G(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : G(e, void 0, void 0, t?.on ?? U(e) ?? void 0, void 0, !1, t?.brief);
		},
		lit: (e) => (W.get(e)?.glow.x ?? 0) > .004 || (H.get(e)?.glow.x ?? 0) > .004,
		drive: (e) => (gt.add(e), L ? xt() : Q(), () => void gt.delete(e)),
		resolveColor: Be
	};
}
var D;
function de() {
	return typeof window > "u" ? null : (D === void 0 && (D = ue()), D);
}
export { ee as C, ae as D, e as E, b as O, T as S, ie as T, de as _, p as a, w as b, S as c, l as d, m as f, d as g, C as h, te as i, a as l, x as m, t as n, s as o, c as p, r, ne as s, f as t, o as u, _ as v, v as w, y as x, re as y };
