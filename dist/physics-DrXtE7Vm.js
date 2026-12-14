// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function e(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
var t = /* @__PURE__ */ new WeakMap();
function n(e, n, r, i = !1) {
	let a = t.get(e);
	a || t.set(e, a = /* @__PURE__ */ new Map());
	let o = i ? `${n} capture` : n, s = a.get(o);
	if (!s) {
		let t = /* @__PURE__ */ new Set();
		s = {
			listeners: t,
			dispatch: (e) => {
				for (let n of [...t]) if (t.has(n)) try {
					n(e);
				} catch (e) {
					typeof reportError == "function" ? reportError(e) : setTimeout(() => {
						throw e;
					});
				}
			}
		}, a.set(o, s), e.addEventListener(n, s.dispatch, i);
	}
	let { listeners: c, dispatch: l } = s, u = r;
	return c.add(u), () => {
		c.delete(u), !c.size && a.get(o) === s && (a.delete(o), e.removeEventListener(n, l, i));
	};
}
var r = () => new Event("select", { cancelable: !0 });
function i(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/platform/env.js
var a = typeof window < "u" && typeof document < "u";
function o() {
	return a && (/iP(hone|ad|od)/.test(navigator.platform) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function s() {
	return a && /Android/i.test(navigator.userAgent);
}
function c(e) {
	return !!e && a && getComputedStyle(e).direction === "rtl";
}
function l(e, t) {
	return typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports(e, t);
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
var u = (e) => e === "start" || e === "end" || e === "inline-start" || e === "inline-end";
function d(e, t = !1) {
	return e === "start" || e === "inline-start" ? t ? "right" : "left" : e === "end" || e === "inline-end" ? t ? "left" : "right" : e;
}
var f = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
function p(e, t, n) {
	h.add(t);
	let r = e.ownerDocument.defaultView ?? window, i = t.pointerId, a = 0, o = !1, s = {
		x: 0,
		y: 0,
		movementX: 0,
		movementY: 0,
		locked: !1,
		event: t
	}, c = t.clientX, l = t.clientY, u = !n.threshold && !n.onStart, d = !1, f = () => {
		try {
			e.setPointerCapture(i);
		} catch {}
	};
	n.threshold || f();
	let p = () => e.ownerDocument.pointerLockElement === e, g = () => {
		a = 0, o && (o = !1, n.onMove(s), s.movementX = 0, s.movementY = 0);
	}, _ = (m) => {
		if (m.pointerId !== i) return;
		if (m.pointerType === "mouse" && m.buttons === 0) return E(m, !1);
		if (!u) {
			let r = n.threshold ?? 0, i = Math.abs(m.clientX - t.clientX), a = Math.abs(m.clientY - t.clientY);
			if (r && i < r && a < r) return;
			if (u = !0, n.onStart?.(m) === !1) return T();
			r && f(), n.cancelOnEscape && e.ownerDocument.addEventListener("keydown", S, !0);
		}
		!d && y(m.clientX - t.clientX, m.clientY - t.clientY) && (d = !0, n.lock && t.pointerType === "mouse" && ee(e));
		let h = p();
		s.movementX += h ? m.movementX : m.clientX - c, s.movementY += h ? m.movementY : m.clientY - l, s.x = c = m.clientX, s.y = l = m.clientY, s.locked = h, s.event = m, o = !0, a ||= r.requestAnimationFrame(g);
	}, v = (t) => {
		t.pointerId === i && (d && b(e.ownerDocument), E(t, !1));
	}, x = (e) => {
		e.pointerId === i && E(e, !0);
	}, S = (t) => {
		t.key === "Escape" && (t.preventDefault(), t.stopPropagation(), d && b(e.ownerDocument, !0, i), E(s.event, !0));
	}, C = () => E(m(r, s.event), !0), w = [
		["pointermove", _],
		["pointerup", v],
		["pointercancel", x]
	];
	for (let [t, n] of w) e.ownerDocument.addEventListener(t, n);
	u && n.cancelOnEscape && e.ownerDocument.addEventListener("keydown", S, !0), r.addEventListener("blur", C);
	function T() {
		a && r.cancelAnimationFrame(a), a = 0;
		for (let [t, n] of w) e.ownerDocument.removeEventListener(t, n);
		e.ownerDocument.removeEventListener("keydown", S, !0), r.removeEventListener("blur", C), e.hasPointerCapture?.(i) && e.releasePointerCapture(i), p() && e.ownerDocument.exitPointerLock();
	}
	function E(e, t) {
		g(), T(), n.onEnd(e, t);
	}
	return T;
}
function m(e, t) {
	return new e.PointerEvent("pointercancel", {
		pointerId: t.pointerId,
		pointerType: t.pointerType,
		isPrimary: t.isPrimary,
		clientX: t.clientX,
		clientY: t.clientY
	});
}
var h = /* @__PURE__ */ new WeakSet(), g = (e) => h.has(e), _ = (e) => !e.isPrimary && e.pointerType !== "mouse" && e.pointerType !== "";
function v(t) {
	let n;
	t?.(() => n?.cancel());
	let r = {
		accepts(e) {
			return e.button !== 0 || _(e) || e.defaultPrevented ? !1 : (n && n.down !== e && n.down.pointerType === e.pointerType && n.cancel(), !n);
		},
		start(e, t, r) {
			let i = () => {
				n === s && (n = void 0);
			}, a = r.onStart, o = p(e, t, {
				...r,
				onStart: a && ((e) => {
					let t = a(e);
					return t === !1 && i(), t;
				}),
				onEnd(e, t) {
					i(), r.onEnd(e, t);
				}
			}), s = {
				down: t,
				cancel() {
					i(), o(), r.onEnd(t, !0);
				}
			};
			n = s;
		},
		startOnMove(t, i, { pick: a, onTap: o, ...s }) {
			let c = t.ownerDocument, l = (e) => e.pointerId === i.pointerId, u = () => {
				d.forEach((e) => e()), n === f && (n = void 0);
			}, d = [
				e(c, "pointermove", (e) => {
					if (!l(e)) return;
					let n = a(e);
					n !== void 0 && (u(), n && r.start(t, e, {
						...s,
						onEnd(t, n) {
							let r = (e) => y(t.clientX - e.clientX, t.clientY - e.clientY);
							!n && r(i) && !r(e) && b(c), s.onEnd(t, n);
						}
					}));
				}),
				e(c, "pointerup", (e) => {
					l(e) && (u(), o?.(e));
				}),
				e(c, "pointercancel", (e) => l(e) && u())
			], f = {
				down: i,
				cancel: u
			};
			n = f;
		},
		cancel: () => n?.cancel()
	};
	return r;
}
function y(e, t) {
	return Math.abs(e) >= 3 || Math.abs(t) >= 3;
}
function ee(e) {
	if (typeof e.requestPointerLock == "function") try {
		let t = e.requestPointerLock();
		t instanceof Promise && t.catch(() => {});
	} catch {}
}
function b(e, t = !1, n, r = []) {
	let i = e.defaultView ?? window, a = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, o = (t) => {
		a(t) && (r.some((e) => e.contains(t.target)) || (t.preventDefault(), t.stopPropagation()), e.removeEventListener("click", o, !0), e.removeEventListener("auxclick", o, !0));
	}, s = () => {
		e.removeEventListener("click", o, !0), e.removeEventListener("auxclick", o, !0), e.removeEventListener("pointerdown", c, !0), e.removeEventListener("pointerup", l, !0), e.removeEventListener("pointercancel", l, !0);
	}, c = (e) => a(e) && s(), l = (e) => a(e) && i.setTimeout(s);
	if (e.addEventListener("click", o, !0), e.addEventListener("auxclick", o, !0), e.addEventListener("pointerdown", c, !0), !t) return i.setTimeout(s);
	e.addEventListener("pointerup", l, !0), e.addEventListener("pointercancel", l, !0);
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/platform/field.js
var x = /* @__PURE__ */ new Set([
	"button",
	"checkbox",
	"color",
	"file",
	"hidden",
	"image",
	"radio",
	"range",
	"reset",
	"submit"
]);
function S(e) {
	let t = e;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t?.tagName ? t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "IFRAME" ? !0 : t.tagName === "INPUT" && !x.has(t.type) : !1;
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/platform/keyboard.js
function C(e) {
	let t = {
		width: 0,
		height: 0
	}, n = e.matchMedia?.("(any-pointer: coarse)"), r = e.matchMedia?.("(pointer: fine)"), i = e.outerHeight;
	return (a, o) => {
		let s = {
			width: a.width * a.scale,
			height: a.height * a.scale
		};
		e.outerHeight !== i && (i = e.outerHeight, r?.matches && Math.abs(s.width - t.width) <= 1 && (t = s));
		let c = o?.type === "focusout" && S(o.relatedTarget);
		return n && !n.matches ? 0 : !S(e.document.activeElement) && !c ? (o?.type.startsWith("focus") || (t = s), 0) : (Math.abs(s.width - t.width) > 1 && (t = {
			width: s.width,
			height: a.layoutHeight * a.scale
		}), Math.max(0, Math.round((t.height - s.height) / a.scale)));
	};
}
var w = /* @__PURE__ */ new WeakMap();
function T(e, t, n) {
	return n > 0 || E(e, t, 0) > 0;
}
function E(e, t, n) {
	let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
	return Math.abs(t.height - t.layoutHeight) <= 1 && w.set(e, t.scale), n > 0 ? Math.round(Math.min(n, r)) : t.scale > (w.get(e) ?? 1) + .01 ? 0 : Math.round(r);
}
function te(e, t) {
	let n = e.ownerDocument.defaultView, r = n?.visualViewport;
	if (!n || !r) return () => {};
	let i = null, a = (t, n) => {
		let r = `${n}px`;
		e.style.getPropertyValue(t) !== r && e.style.setProperty(t, r);
	}, o = (r, o) => {
		let s = E(n, r, 0), c = i !== null && s !== i;
		i = s, c && t?.before(), a("--keyboard-inset", s), a("--visual-viewport-width", Math.round(r.width)), a("--visual-viewport-height", Math.round(r.height)), a("--visual-viewport-top", Math.round(r.offsetTop)), e.toggleAttribute("data-keyboard", T(n, r, o)), c && t?.after();
	}, s = M.get(n), c = ne(n, o, s && s.layoutHeight - s.offsetTop - s.height <= 1 ? s : D(n, r));
	return () => {
		c();
		for (let t of [
			"--keyboard-inset",
			"--visual-viewport-width",
			"--visual-viewport-height",
			"--visual-viewport-top"
		]) e.style.removeProperty(t);
		e.removeAttribute("data-keyboard");
	};
}
function D(e, t) {
	return {
		width: t.width,
		layoutHeight: e.innerHeight,
		height: t.height,
		offsetTop: t.offsetTop,
		scale: t.scale
	};
}
function O(e) {
	let t = e.visualViewport;
	return t ? D(e, t) : {
		width: e.innerWidth,
		layoutHeight: e.innerHeight,
		height: e.innerHeight,
		offsetTop: 0,
		scale: 1
	};
}
var k = /* @__PURE__ */ new WeakMap();
function A(e, t) {
	let n = /* @__PURE__ */ new Set(), r = C(e), i = {
		followers: n,
		height: 0,
		stop: () => {}
	}, a = (e, t) => {
		let a = r(e, t);
		i.height = a;
		for (let r of n) r(e, a, t);
	}, o = (t) => a(O(e), t), s = e.visualViewport, c = s ? ie(e, s, a) : () => {};
	return e.addEventListener("resize", o), e.document.addEventListener("focusin", o), e.document.addEventListener("focusout", o), i.stop = () => {
		c(), e.removeEventListener("resize", o), e.document.removeEventListener("focusin", o), e.document.removeEventListener("focusout", o), k.delete(e);
	}, i.height = r(t), k.set(e, i), i;
}
function ne(e, t, n = O(e)) {
	let r = k.get(e) ?? A(e, n), { followers: i, stop: a } = r;
	return i.add(t), t(n, r.height), () => {
		i.delete(t) && !i.size && a();
	};
}
var j = /* @__PURE__ */ new WeakMap();
function re(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (r) => {
		let i = D(e, t);
		for (let e of n) e(i, r);
	};
	t.addEventListener("resize", r), t.addEventListener("scroll", r);
	let i = {
		followers: n,
		stop: () => {
			t.removeEventListener("resize", r), t.removeEventListener("scroll", r), j.delete(t);
		}
	};
	return j.set(t, i), i;
}
function ie(e, t, n) {
	let { followers: r, stop: i } = j.get(t) ?? re(e, t);
	return r.add(n), () => {
		r.delete(n) && !r.size && i();
	};
}
var M = /* @__PURE__ */ new WeakMap();
function ae(e) {
	let t = e?.visualViewport;
	e && t && !M.has(e) && (M.set(e, D(e, t)), setTimeout(() => M.delete(e)));
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/velocity.js
var oe = {
	horizon: 70,
	staleAfter: 40,
	maxSpeed: 8,
	capacity: 20
};
function se(e, t, n = 0, r = e.length) {
	let i = r - n;
	if (i < 2) return 0;
	let a = e[r - 1];
	if (i < 4) return N(e, t, n, r);
	let o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0;
	for (let i = n; i < r; i++) {
		let n = e[i] - a, r = t[i], m = n * n;
		o += 1, s += n, c += m, l += m * n, u += m * m, d += r, f += r * n, p += r * m;
	}
	let m = o * (c * u - l * l) - s * (s * u - l * c) + c * (s * l - c * c);
	return Math.abs(m) < 1e-9 ? N(e, t, n, r) : (o * (f * u - l * p) - d * (s * u - l * c) + c * (s * p - f * c)) / m;
}
function N(e, t, n, r) {
	let i = 0, a = 0, o = r - n;
	for (let s = n; s < r; s++) i += e[s] / o, a += t[s] / o;
	let s = 0, c = 0;
	for (let o = n; o < r; o++) {
		let n = e[o] - i;
		s += n * (t[o] - a), c += n * n;
	}
	return c > 0 ? s / c : 0;
}
function ce(e = {}) {
	let { horizon: t, staleAfter: n, maxSpeed: r, capacity: i } = {
		...oe,
		...e
	}, a = new Float64Array(i), o = new Float64Array(i), s = new Float64Array(i), c = new Float64Array(i), l = 0, u = -1;
	function d(e, t) {
		l > 0 && e <= a[u] || (u = (u + 1) % i, a[u] = e, o[u] = t, l = Math.min(l + 1, i));
	}
	function f(e) {
		if (l < 2) return 0;
		let d = a[u];
		if (e - d > n) return 0;
		let f = 0;
		for (let e = l - 1; e >= 0; e--) {
			let n = (u - e + i) % i;
			d - a[n] > t || (s[f] = a[n], c[f] = o[n], f++);
		}
		let p = se(s, c, 0, f);
		return Math.max(-r, Math.min(r, p));
	}
	function p() {
		l = 0, u = -1;
	}
	return {
		add: d,
		velocity: f,
		reset: p
	};
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/rubber-band.js
var P = .55;
function F(e, t, n = P) {
	return e <= 0 ? 0 : (1 - 1 / (e * n / t + 1)) * t;
}
function I(e, t, n = P) {
	return e <= 0 ? 0 : (1 / (1 - Math.min(e / t, .999999)) - 1) * t / n;
}
function le(e, t, n = P) {
	if (e <= 0) return 1;
	let r = e * n / t + 1;
	return n / (r * r);
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/projection.js
function L(e, t) {
	return e * t / (1 - t);
}
function R(e) {
	let { extent: t, velocity: n, candidates: r } = e;
	if (Math.abs(n) < e.minFlingVelocity) return z(r, t);
	let i = t + L(n, e.rate), a = B(r, t, Math.sign(n)), o = z(r, i);
	return (n > 0 ? r[o] <= t + .5 : r[o] >= t - .5) && a !== -1 && (o = a), !e.skipSnapPoints && a !== -1 && (o = n > 0 ? Math.min(o, a) : Math.max(o, a)), o;
}
function z(e, t) {
	let n = 0;
	for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
	return n;
}
function B(e, t, n) {
	if (n > 0) return e.findIndex((e) => e > t + .5);
	for (let n = e.length - 1; n >= 0; n--) if (e[n] < t - .5) return n;
	return -1;
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/wheel-rest.js
function V(e) {
	let t = -1e400, n = !1;
	return {
		wheel(e, n) {
			let r = e.shiftKey && !e.deltaX, i = r ? e.deltaY : e.deltaX, a = r ? 0 : e.deltaY;
			return (n ? a : i) ? (t = performance.now(), !0) : !1;
		},
		holds() {
			return n = performance.now() - t < e;
		},
		held: () => n
	};
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/spring.js
function H(e, t, n, r) {
	let i = 2 * Math.PI / (e * 1e3), a = t;
	return Math.abs(a - 1) < 1e-6 ? ue(i, n, r) : a < 1 ? U(i, a, n, r) : de(i, a, n, r);
}
function U(e, t, n, r) {
	let i = t * e, a = e * Math.sqrt(1 - t * t), o = (r + i * n) / a;
	return {
		position: (e) => Math.exp(-i * e) * (n * Math.cos(a * e) + o * Math.sin(a * e)),
		velocity: (e) => {
			let t = Math.cos(a * e), r = Math.sin(a * e);
			return Math.exp(-i * e) * ((o * a - i * n) * t - (n * a + i * o) * r);
		}
	};
}
function ue(e, t, n) {
	let r = n + e * t;
	return {
		position: (n) => Math.exp(-e * n) * (t + r * n),
		velocity: (n) => Math.exp(-e * n) * (r - e * (t + r * n))
	};
}
function de(e, t, n, r) {
	let i = Math.sqrt(t * t - 1), a = -e * (t + i), o = -e * (t - i), s = (r - a * n) / (o - a), c = n - s;
	return {
		position: (e) => s * Math.exp(o * e) + c * Math.exp(a * e),
		velocity: (e) => s * o * Math.exp(o * e) + c * a * Math.exp(a * e)
	};
}
function fe(e, { positionTolerance: t = .5, velocityTolerance: n = .02, step: r = 1, limit: i = 1e4 } = {}) {
	for (let a = 0; a <= i; a += r) if (Math.abs(e.position(a)) <= t && Math.abs(e.velocity(a)) <= n) return a;
	return i;
}
function pe(e, t, n, r, i = 1e3 / 120) {
	let a = n - t;
	if (Math.abs(a) < 1e-6) return "linear";
	let o = [];
	for (let t = 0; t < r; t += i) o.push(me(1 + e.position(t) / a));
	return o.push("1"), `linear(${o.join(", ")})`;
}
function me(e) {
	return String(Math.round(e * 1e4) / 1e4);
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/machine.js
var W = [], he = 1;
function G(e, t) {
	return {
		phase: "idle",
		extent: e,
		restingIndex: t
	};
}
function ge(e, t, n) {
	switch (t.type) {
		case "down": return _e(e, t, n);
		case "move": return ve(e, t, n);
		case "up": return xe(e, t, n);
		case "settled": return Se(e);
		case "rest": return J(e, t, n);
		case "snap-to": return Ce(e, t, n);
		case "nudge": return we(e, t, n);
		case "close": return Y(e, n, {
			targetIndex: -1,
			motion: K(e, t.time),
			time: t.time,
			reason: "imperative",
			outcome: {
				type: "dismiss",
				reason: "imperative"
			}
		});
	}
}
function K(e, t) {
	if (e.phase !== "settling") return {
		extent: e.extent,
		velocity: 0
	};
	let n = H(e.response, e.dampingRatio, e.from - e.to, e.velocity), r = Math.max(0, t - e.startTime);
	return {
		extent: e.to + n.position(r),
		velocity: n.velocity(r)
	};
}
function _e(e, t, n) {
	let r = t.pointer === "mouse" ? n.physics.mouseSlop : n.physics.touchSlop;
	if (e.phase === "idle" && e.restingIndex >= 0) return {
		state: {
			...e,
			phase: "pending",
			originX: t.x,
			originY: t.y,
			slop: r
		},
		effects: W
	};
	if (e.phase !== "settling") return {
		state: e,
		effects: W
	};
	let { extent: i } = K(e, t.time);
	return {
		state: {
			phase: "dragging",
			extent: i,
			restingIndex: e.restingIndex,
			anchorY: t.y,
			anchorExtent: Te(i, n),
			lastY: t.y,
			isScrollingContent: !1,
			resume: e.targetIndex >= 0 ? {
				index: e.targetIndex,
				x: t.x,
				y: t.y,
				slop: r
			} : void 0
		},
		effects: [{
			type: "move",
			extent: i
		}]
	};
}
function ve(e, t, n) {
	return e.phase === "pending" ? ye(e, t, n) : e.phase === "scrolling" && n.contentScroll ? n.contentScroll.move(e, t) : e.phase === "dragging" ? be(e, t, n) : {
		state: e,
		effects: W
	};
}
function ye(e, t, n) {
	let r = t.x - e.originX, i = t.y - e.originY;
	if (Math.max(Math.abs(r), Math.abs(i)) < e.slop) return {
		state: e,
		effects: W
	};
	if (Math.abs(r) > Math.abs(i)) return {
		state: G(e.extent, e.restingIndex),
		effects: W
	};
	let a = n.contentScroll?.claim(e, t, i < 0, n);
	if (a) return {
		state: a,
		effects: W
	};
	let o = {
		...q(e, e.originY + Math.sign(i) * e.slop),
		lastY: t.y
	}, s = X(o.anchorExtent + (o.anchorY - t.y), n);
	return {
		state: {
			...o,
			extent: s
		},
		effects: [{
			type: "move",
			extent: s
		}]
	};
}
function q(e, t) {
	return {
		phase: "dragging",
		extent: e.extent,
		restingIndex: e.restingIndex,
		anchorY: t,
		anchorExtent: e.extent,
		lastY: t,
		isScrollingContent: !1
	};
}
function be(e, t, n) {
	let { resume: r } = e, i = r && Math.max(Math.abs(t.x - r.x), Math.abs(t.y - r.y)) >= r.slop ? {
		...e,
		resume: void 0
	} : e, a = i.lastY - t.y, o = i.isScrollingContent ? {
		anchorY: i.lastY,
		anchorExtent: i.extent
	} : i, s = o.anchorExtent + (o.anchorY - t.y), c = n.contentScroll?.drag(i, t, a, s, n);
	if (c) return c;
	let l = X(s, n);
	return {
		state: {
			...i,
			anchorY: o.anchorY,
			anchorExtent: o.anchorExtent,
			extent: l,
			lastY: t.y,
			isScrollingContent: !1
		},
		effects: [{
			type: "move",
			extent: l
		}]
	};
}
function xe(e, t, n) {
	if (e.phase === "pending" || e.phase === "scrolling") return {
		state: G(e.extent, e.restingIndex),
		effects: W
	};
	if (e.phase !== "dragging") return {
		state: e,
		effects: W
	};
	if (e.resume) return Y({
		...e,
		restingIndex: e.resume.index
	}, n, {
		targetIndex: e.resume.index,
		motion: {
			extent: e.extent,
			velocity: 0
		},
		time: t.time,
		reason: "imperative"
	});
	let r = n.contentScroll?.release(e, t, n);
	if (r) return r;
	let i = -t.velocity * Ee(e.extent, n), a = [0, ...$(n)], o = n.physics, s = {
		candidates: a,
		rate: o.projectionRate,
		minFlingVelocity: o.minFlingVelocity,
		skipSnapPoints: o.skipSnapPoints
	}, c = R({
		...s,
		extent: e.extent,
		velocity: i
	}), l = {
		motion: {
			extent: e.extent,
			velocity: i
		},
		time: t.time,
		reason: "swipe"
	};
	if (n.dismissible) return c > 0 ? Y(e, n, {
		...l,
		targetIndex: c - 1
	}) : Y(e, n, {
		...l,
		targetIndex: -1,
		outcome: {
			type: "dismiss",
			reason: "swipe"
		}
	});
	let u = e.anchorExtent + (e.anchorY - e.lastY), d = R({
		...s,
		extent: u,
		velocity: -t.velocity
	}) === 0, f = Math.max(0, c - 1);
	return d ? Y(e, n, {
		...l,
		targetIndex: 0,
		outcome: {
			type: "attempt-dismiss",
			reason: "swipe"
		}
	}) : Y(e, n, {
		...l,
		targetIndex: f
	});
}
function Se(e) {
	return e.phase === "settling" ? {
		state: G(e.to, e.targetIndex),
		effects: W
	} : {
		state: e,
		effects: W
	};
}
function J(e, t, n) {
	if (t.extent < 1 && n.dismissible) return {
		state: G(0, -1),
		effects: [{
			type: "dismiss",
			reason: "swipe"
		}]
	};
	let r = z($(n), t.extent), i = r === e.restingIndex ? [] : [{
		type: "snap",
		id: n.snapPoints[r].id,
		reason: "swipe"
	}];
	return {
		state: G(t.extent, r),
		effects: i
	};
}
function Ce(e, t, n) {
	let r = n.snapPoints.findIndex((e) => e.id === t.id);
	return r === -1 || e.phase === "dragging" ? {
		state: e,
		effects: W
	} : Y(e, n, {
		targetIndex: r,
		motion: K(e, t.time),
		time: t.time,
		reason: t.reason
	});
}
function we(e, t, n) {
	return e.phase !== "idle" || e.restingIndex < 0 ? {
		state: e,
		effects: W
	} : Y(e, n, {
		targetIndex: e.restingIndex,
		motion: {
			extent: e.extent,
			velocity: -he
		},
		time: t.time,
		reason: "imperative"
	});
}
function Y(e, t, n) {
	let { targetIndex: r, motion: i, time: a, reason: o } = n, s = t.physics, c = r < 0 ? 0 : t.snapPoints[r].extent, l = Math.abs(i.velocity) >= s.minFlingVelocity ? s.momentumDampingRatio : s.dampingRatio, u = {
		phase: "settling",
		extent: i.extent,
		restingIndex: e.restingIndex,
		targetIndex: r,
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l,
		startTime: a
	}, d = [{
		type: "settle",
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l
	}];
	return r >= 0 && r !== e.restingIndex && d.push({
		type: "snap",
		id: t.snapPoints[r].id,
		reason: o
	}), n.outcome && d.push(n.outcome), {
		state: u,
		effects: d
	};
}
function X(e, t) {
	let n = Q(t), { coefficient: r, dimension: i } = Z(t);
	if (e > n) return n + F(e - n, i, r);
	if (t.dismissible) return Math.max(0, e);
	let a = t.snapPoints[0].extent;
	return e < a ? a - F(a - e, i, r) : e;
}
function Te(e, t) {
	let n = Q(t), { coefficient: r, dimension: i } = Z(t);
	if (e > n) return n + I(e - n, i, r);
	let a = t.snapPoints[0].extent;
	return !t.dismissible && e < a ? a - I(a - e, i, r) : e;
}
function Z(e) {
	return {
		coefficient: e.physics.rubberBand,
		dimension: e.physics.rubberBandDimension ?? e.dimension
	};
}
function Ee(e, t) {
	let { coefficient: n, dimension: r } = Z(t), i = Q(t), a = t.snapPoints[0].extent, o = e > i ? e - i : !t.dismissible && e < a ? a - e : 0;
	return o <= 0 ? 1 : le(I(o, r, n), r, n);
}
function Q(e) {
	return e.snapPoints[e.snapPoints.length - 1].extent;
}
function $(e) {
	return e.snapPoints.map((e) => e.extent);
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/physics.js
var De = { ios: {
	response: .34,
	dampingRatio: 1,
	momentumDampingRatio: .88,
	projectionRate: .99,
	minFlingVelocity: .5,
	skipSnapPoints: !0,
	rubberBand: 1.9,
	rubberBandDimension: 24,
	touchSlop: 8,
	mouseSlop: 4,
	dim: .2,
	velocityHorizon: 70
} };
export { a as C, e as D, i as E, n as O, s as S, c as T, b as _, q as a, d as b, pe as c, L as d, ce as f, g, v as h, ge as i, r as k, V as l, te as m, G as n, fe as o, ae as p, Q as r, H as s, De as t, z as u, u as v, o as w, l as x, f as y };
