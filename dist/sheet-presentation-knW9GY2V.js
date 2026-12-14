import { D as e, T as t, _ as n, a as r, b as i, c as a, f as o, g as s, i as c, l, m as u, n as d, o as f, r as p, s as m, t as h, u as g, v as _, w as v, x as y } from "./physics-DrXtE7Vm.js";
import { c as b, n as x, o as S } from "./style-XpKMQ9Zh.js";
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/handoff.js
function C(e) {
	return e.towardMore ? !e.atLargest && e.expandOnScroll ? "sheet" : "scroll" : e.scrollAtStart ? "sheet" : "scroll";
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/content-scroll.js
var w = [], T = {
	claim(e, t, n, r) {
		if (t.scroll && C({
			towardMore: n,
			scrollAtStart: t.scroll.atStart,
			atLargest: e.extent >= p(r) - .5,
			expandOnScroll: r.expandOnScroll
		}) === "scroll") return {
			phase: "scrolling",
			extent: e.extent,
			restingIndex: e.restingIndex,
			lastY: t.y
		};
	},
	move(e, t) {
		return t.y > e.lastY && t.scroll?.atStart ? {
			state: r(e, t.y),
			effects: w
		} : {
			state: {
				...e,
				lastY: t.y
			},
			effects: w
		};
	},
	drag(e, t, n, r, i) {
		let a = t.scroll;
		if (!a) return;
		if (e.isScrollingContent && (n > 0 ? !a.atEnd : !a.atStart)) {
			let r = [{
				type: "scroll",
				delta: n
			}];
			return {
				state: {
					...e,
					lastY: t.y
				},
				effects: r
			};
		}
		let o = p(i);
		if (!(n > 0 && r > o && e.extent <= o && !a.atEnd)) return;
		let s = [{
			type: "scroll",
			delta: r - o
		}];
		return e.extent !== o && s.unshift({
			type: "move",
			extent: o
		}), {
			state: {
				...e,
				extent: o,
				anchorY: t.y,
				anchorExtent: o,
				lastY: t.y,
				isScrollingContent: !0
			},
			effects: s
		};
	},
	release(e, t, n) {
		if (!e.isScrollingContent) return;
		let r = n.snapPoints.length - 1, i = [{
			type: "fling-scroll",
			velocity: -t.velocity
		}];
		return e.restingIndex !== r && i.push({
			type: "snap",
			id: n.snapPoints[r].id,
			reason: "swipe"
		}), {
			state: d(e.extent, r),
			effects: i
		};
	}
};
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/snap-points.js
function E(e) {
	return String(e);
}
function D(e, t) {
	if (typeof e == "number") return e <= 1 ? e * t.container : e;
	if (e === "content") return t.content;
	let n = parseFloat(e);
	return e.endsWith("rem") ? n * t.rootFontSize : e.endsWith("%") ? n / 100 * t.container : e.endsWith("px") ? n : NaN;
}
function O(e, t) {
	let n = e.map((e, n) => ({
		value: e,
		index: n,
		extent: Math.min(D(e, t), t.content)
	})).filter((e) => e.extent > 0).sort((e, t) => e.extent - t.extent || e.index - t.index), r = [];
	for (let e of n) {
		let t = E(e.value), n = r[r.length - 1];
		n && e.extent - n.extent < 1 ? (n.ids.push(t), e.index > n.index && Object.assign(n, {
			id: t,
			value: e.value,
			index: e.index
		}), n.extent = Math.max(n.extent, e.extent)) : r.push({
			id: t,
			value: e.value,
			extent: Math.round(e.extent * 100) / 100,
			ids: [t],
			index: e.index
		});
	}
	return r.map(({ index: e, ...t }) => t);
}
function k(e, t) {
	if (t == null) return -1;
	let n = String(t);
	return e.findIndex((e) => e.ids.includes(n));
}
function A(e, t, n) {
	let r = k(e, n), i = k(e, t);
	return r >= 0 && i >= 0 && i <= r;
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-axis.js
function j(e, n) {
	return i(e, _(e) ? t(n) : !1);
}
var M = (e) => e === "bottom" || e === "top", N = (e) => e === "bottom" || e === "right" ? 1 : -1;
function P(e, t, n, r) {
	let i = M(e);
	return r.y = (i ? n : t) * N(e), r.x = i ? t : n, r;
}
function F(e, t) {
	let n = `${Math.round(t * N(e) * 100) / 100}px`;
	return M(e) ? `0 ${n}` : `${n} 0`;
}
function I(e, t) {
	return M(t) ? e.offsetHeight : e.offsetWidth;
}
function ee(e, t, n) {
	let r = te(e, t, n);
	if (!r) return null;
	let { start: i, end: a } = L(r, n);
	return {
		atStart: i,
		atEnd: a,
		area: r
	};
}
function te(e, t, n) {
	let r = t.ownerDocument.defaultView;
	if (!r || !(e instanceof Element) || !t.contains(e)) return null;
	let i = M(n);
	for (let n = e; n && n !== t.parentElement; n = n.parentElement) {
		if (!(i ? n.scrollHeight > n.clientHeight + 1 : n.scrollWidth > n.clientWidth + 1) || !(n instanceof HTMLElement)) continue;
		let e = i ? r.getComputedStyle(n).overflowY : r.getComputedStyle(n).overflowX;
		if (/auto|scroll/.test(e)) return n;
	}
	return null;
}
function ne(e, n) {
	if (M(n)) {
		let t = e.scrollHeight - e.clientHeight;
		return {
			position: n === "bottom" ? e.scrollTop : t - e.scrollTop,
			max: t
		};
	}
	let r = e.scrollWidth - e.clientWidth, i = Math.abs(e.scrollLeft), a = t(e) ? r - i : i;
	return {
		position: n === "right" ? a : r - a,
		max: r
	};
}
function L(e, t) {
	let { position: n, max: r } = ne(e, t);
	return {
		start: n <= .5,
		end: n >= r - 1
	};
}
function R(e, n, r) {
	if (M(n)) e.scrollTop += n === "bottom" ? r : -r;
	else {
		let i = n === "right" ? r : -r;
		e.scrollLeft += t(e) ? -i : i;
	}
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-driver.js
var re = 1e3;
function z(e, t) {
	t > performance.now() ? e.pause() : e.startTime = t;
}
function B(e, t) {
	e.requestAnimationFrame(() => e.requestAnimationFrame(t));
}
function V(e) {
	return e === "bottom" ? -120 : -32;
}
function ie(e, t) {
	let n = [];
	for (let r = 0; r < e.duration; r += 1e3 / 60) n.push(t(e.extentAt(r)));
	return n.push(t(e.extentAt(e.duration))), n;
}
var H = 200, ae = 150;
function oe(e, t, n) {
	let r = n ? ae : H, i = (e) => 1 - (1 - e) ** 3;
	return {
		duration: r,
		easing: "cubic-bezier(0.33, 1, 0.68, 1)",
		extentAt: (n) => e + (t - e) * i(Math.min(1, Math.max(0, n / r)))
	};
}
function U(e, t) {
	let n = Object.entries(t).map(([t, n]) => S(e, t, n));
	return () => n.forEach((e) => e());
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/motion/curves.js
var W = (e) => Math.max(0, Math.min(1, e));
function G(e, t, n = -1) {
	let r = n < 0 ? 0 : t[n], i = n < 0 ? t[0] : t[n + 1];
	return i === void 0 || i <= r ? +(e > r) : W((e - r) / (i - r));
}
function K(e, t) {
	let n = t[t.length - 1], r = t.length > 1 ? t[t.length - 2] : 0;
	return n <= r ? +(e >= n) : W((e - r) / (n - r));
}
function se(e, t) {
	let n = t[t.length - 1];
	return n > 0 ? W(e / n) : 0;
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-effects.js
var ce = 1e3 / 60, q = [
	"--drawer-progress",
	"--drawer-dim",
	"--drawer-expand",
	"--drawer-stack"
], J = /* @__PURE__ */ new WeakSet();
function le(e) {
	let t = e.defaultView?.CSS;
	if (!J.has(e) && t?.registerProperty) {
		J.add(e);
		for (let e of q) try {
			t.registerProperty({
				name: e,
				syntax: "<number>",
				inherits: !1,
				initialValue: "0"
			});
		} catch {}
	}
}
function ue() {
	typeof document < "u" && !J.has(document) && x(() => le(document));
}
var de = () => y("animation-timing-function", "linear(0, 1)"), Y = (e) => Math.round(e * 1e4) / 1e4;
function fe(e) {
	le(e.sheet.ownerDocument);
	let t = [1], n = -1, r = [], i = /* @__PURE__ */ new Map(), a = {
		dim: 0,
		progress: 0,
		expand: 0
	}, o;
	function s(e) {
		t = e.snapExtents.length ? e.snapExtents : [1], n = e.undimmedIndex;
	}
	function c(e, r = a) {
		return r.dim = Y(G(e, t, n)), r.progress = Y(se(e, t)), r.expand = Y(K(e, t)), r;
	}
	let l = !1;
	function u(t, { rest: n = !1 } = {}) {
		if (!l) {
			x(), c(t), d(a.dim), m(e.sheet, a), p(a.progress);
			for (let t of e.outlets()) m(t.el, a), t.keyframes && h(t, a.expand, n);
			n && e.themeColor?.(a.dim);
		}
	}
	function d(t) {
		let n = e.backdrop();
		n && (n.style.opacity = String(t));
		let r = f();
		r && (r.currentTime = t * 1e3);
	}
	function f() {
		return !e.dimmed || o || (o = e.dimmed.animate({ opacity: [0, 1] }, {
			...pe,
			duration: 1e3,
			fill: "both"
		}), o.pause(), o.currentTime = 0), o;
	}
	function p(t) {
		let n = e.ancestors();
		for (let e = 0; e < n.length; e++) n[e].style.setProperty("--drawer-stack", String(e + t));
	}
	function m(e, { dim: t, progress: n, expand: r }) {
		e.style.setProperty("--drawer-progress", String(n)), e.style.setProperty("--drawer-dim", String(t)), e.style.setProperty("--drawer-expand", String(r));
	}
	function h(e, t, n) {
		let r = i.get(e.el);
		r || (r = e.el.animate(X(e.keyframes), {
			duration: 1e3,
			fill: "both"
		}), r.pause(), i.set(e.el, r)), r.currentTime = t * 1e3, n && (r.commitStyles?.(), r.cancel(), i.delete(e.el));
	}
	function g(t) {
		if (l) return;
		if (x(), S(), !de()) return u(t.type === "settle" ? t.extentAt(t.duration) : 0, { rest: !0 });
		let n = y(t);
		f();
		let i = t.type === "settle" ? {
			duration: Math.max(1, t.duration),
			fill: "both"
		} : {
			timeline: t.timeline,
			fill: "both"
		}, a = (e, n, a, o) => {
			let s = e.animate(n, {
				...i,
				...o,
				easing: me(a)
			});
			t.type === "settle" && z(s, t.startTime), r.push(s);
		}, o = e.backdrop();
		o && a(o, { opacity: [0, 1] }, n.dim), e.dimmed && a(e.dimmed, { opacity: [0, 1] }, n.dim, pe), _(e.sheet, n, a), e.ancestors().forEach((e, t) => a(e, { "--drawer-stack": [t, t + 1] }, n.progress));
		for (let t of e.outlets()) _(t.el, n, a), t.keyframes && a(t.el, X(t.keyframes), n.expand);
		if (t.type !== "settle") return;
		v(t.extentAt(t.duration));
		let s = r;
		s[0] && (s[0].onfinish = () => r === s && x());
	}
	function _(e, t, n) {
		n(e, { "--drawer-progress": [0, 1] }, t.progress), n(e, { "--drawer-dim": [0, 1] }, t.dim), n(e, { "--drawer-expand": [0, 1] }, t.expand);
	}
	function v(t) {
		let n = c(t, {
			dim: 0,
			progress: 0,
			expand: 0
		});
		d(n.dim), m(e.sheet, n), p(n.progress);
		for (let t of e.outlets()) if (m(t.el, n), t.keyframes) for (let [e, r] of Object.entries(t.keyframes)) {
			let i = r[n.expand >= .5 ? r.length - 1 : 0];
			t.el.style.setProperty(Z(e), String(i));
		}
		e.themeColor?.(n.dim);
	}
	function y(e) {
		let t = {
			dim: [],
			progress: [],
			expand: []
		}, n = {
			dim: 0,
			progress: 0,
			expand: 0
		}, r = e.type === "settle" ? Math.max(2, Math.ceil(e.duration / ce) + 1) : 61;
		for (let i = 0; i < r; i++) {
			let a = i / (r - 1);
			c(e.type === "settle" ? e.extentAt(Math.min(e.duration, i * ce)) : e.extentAt(a), n), t.dim.push(n.dim), t.progress.push(n.progress), t.expand.push(n.expand);
		}
		return t;
	}
	function b(e) {
		for (let t of r) t.startTime = e;
	}
	function x() {
		if (r.length) {
			for (let e of r) e.cancel();
			r = [];
		}
	}
	function S() {
		for (let e of i.values()) e.cancel();
		i.clear();
	}
	function C() {
		l = !0, x(), S(), e.backdrop()?.style.removeProperty("opacity"), o?.cancel();
		for (let t of q.slice(0, 3)) e.sheet.style.removeProperty(t);
		for (let t of e.outlets()) {
			for (let e of q.slice(0, 3)) t.el.style.removeProperty(e);
			for (let e of Object.keys(t.keyframes ?? {})) t.el.style.removeProperty(Z(e));
		}
	}
	return {
		configure: s,
		compute: c,
		apply: u,
		play: g,
		sync: b,
		follow: g,
		stop: x,
		destroy: C
	};
}
var pe = { pseudoElement: "::backdrop" };
function me(e) {
	return `linear(${e.map(Y).join(", ")})`;
}
var X = (e) => e;
function Z(e) {
	return e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-pointer.js
var he = .998, ge = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [data-drawer-no-drag]";
function Q(t) {
	let { sheet: r } = t, i = r.ownerDocument, l = i.defaultView ?? window, u = d(0, -1), p = 0, h = null, _ = 0, v = 0, y = null, b = null, x = null, S = null, w = null, T = null, E = null, D = !1, O = !1, k = null, A = null, j = null, N = {
		x: 0,
		y: 0
	}, I = o({ horizon: t.config().physics.velocityHorizon }), te = [
		e(i, "touchstart", le, {
			capture: !0,
			passive: !0
		}),
		e(i, "touchmove", ue, {
			capture: !0,
			passive: !1
		}),
		e(i, "touchend", fe, {
			capture: !0,
			passive: !0
		}),
		e(i, "touchcancel", fe, {
			capture: !0,
			passive: !0
		}),
		e(r, "pointerdown", me)
	], ne = !1;
	function L(e) {
		ne || (r.style.translate = F(t.side(), t.size() - e), p = e);
	}
	function V(e, n) {
		if (ne) return;
		let r = c(u, e, t.config());
		u = r.state;
		let i = "time" in e ? e.time : performance.now();
		for (let e of r.effects) H(e, i, n);
		let a = u.phase === "dragging";
		a !== D && (D = a, t.onDragChange(D));
	}
	function H(e, n, r) {
		switch (e.type) {
			case "move":
				y ? (W(), L(e.extent), t.onFrame(e.extent)) : (h = e.extent, K());
				return;
			case "settle": return ae(e, n);
			case "scroll": return _ += e.delta, K();
			case "fling-scroll": return w && (S = {
				velocity: e.velocity,
				startTime: n,
				startScroll: 0,
				area: w
			}), K();
			case "snap": return A = e.id, t.onSnap(e.id, e.reason, r);
			case "dismiss": return e.reason === "swipe" ? (x = "swipe", t.onDismiss(r)) : void 0;
			case "attempt-dismiss": return t.onDismissAttempt(r);
		}
	}
	function ae(e, n) {
		W(), h = null;
		let i = t.closedExtent(), a = e.from <= 0 ? i : e.from, o = e.to <= 0 ? i : e.to, s = t.reducedMotion() && (a === i || o === i), c = t.reducedMotion() ? oe(a, o, s) : U(a, o, e);
		if (L(s ? Math.max(a, o) : o), Math.abs(o - a) < .5 && e.velocity === 0 || c.duration === 0) return G();
		let l = t.size(), u = t.side();
		y = s ? r.animate({ opacity: a === i ? [0, 1] : [1, 0] }, {
			duration: c.duration,
			fill: "both"
		}) : Math.abs(o - a) < 1 || !de() ? r.animate({ translate: ie(c, (e) => F(u, l - e)) }, {
			duration: c.duration,
			fill: "backwards"
		}) : r.animate({ translate: [F(u, l - a), F(u, l - o)] }, {
			duration: c.duration,
			easing: c.easing,
			fill: "backwards"
		}), s && (b = y);
		let d = y;
		y.onfinish = () => {
			y === d && G();
		}, z(y, n), t.onMotion({
			type: "settle",
			extentAt: c.extentAt,
			startTime: n,
			duration: c.duration
		});
	}
	function U(e, t, n) {
		let r = m(n.response, n.dampingRatio, e - t, n.velocity), i = f(r);
		return {
			duration: i,
			easing: a(r, e, t, i),
			extentAt: (e) => t + r.position(e)
		};
	}
	function W() {
		y?.cancel(), y = null, b &&= (b.cancel(), null);
	}
	function G() {
		if (W(), V({ type: "settled" }), u.phase === "idle") {
			if (u.restingIndex < 0) return x = null, A = null, L(t.closedExtent()), t.onRest(null);
			A = t.config().snapPoints[u.restingIndex].id, t.onRest(A);
		}
	}
	function K() {
		v ||= l.requestAnimationFrame(se);
	}
	function se(e) {
		v = 0, _ && w && (R(w, t.side(), _), _ = 0), S && ce(e), h !== null && (L(h), h = null, t.onFrame(p));
	}
	function ce(e) {
		if (!S) return;
		let n = Math.max(0, e - S.startTime), r = S.velocity * (he ** n - 1) / Math.log(he);
		R(S.area, t.side(), r - S.startScroll), S.startScroll = r, Math.abs(S.velocity * he ** n) < .01 ? S = null : K();
	}
	function q(e) {
		return e instanceof Element && e.closest(ge) !== null;
	}
	function J(e) {
		let n = ee(e, r, t.side());
		return w = n?.area ?? null, n && {
			atStart: n.atStart,
			atEnd: n.atEnd
		};
	}
	function le(e) {
		let n = k !== null && s(k);
		if (k = null, T || e.touches.length > 1 || x || b || n || !t.owns(e.target) || q(e.target)) return;
		let r = e.changedTouches[0];
		T = {
			id: r.identifier,
			originX: r.clientX,
			originY: r.clientY
		}, S = null, I.reset(), P(t.side(), r.clientX, r.clientY, N), I.add(e.timeStamp, N.y), V({
			type: "down",
			time: e.timeStamp,
			x: N.x,
			y: N.y,
			pointer: "touch"
		}, e);
	}
	function ue(e) {
		let n = pe(e.changedTouches);
		if (!n) return;
		P(t.side(), n.clientX, n.clientY, N), I.add(e.timeStamp, N.y);
		let r = u.phase === "dragging", i = J(e.target);
		if (V({
			type: "move",
			time: e.timeStamp,
			x: N.x,
			y: N.y,
			scroll: i
		}, e), u.phase === "pending") return Y(e, n, i);
		u.phase === "dragging" && (e.cancelable ? e.preventDefault() : !r && w && (w.style.overscrollBehavior = "none"));
	}
	function Y(e, n, r) {
		if (!e.cancelable || !T) return;
		let i = P(t.side(), T.originX, T.originY, {
			x: 0,
			y: 0
		});
		if (Math.abs(N.y - i.y) < Math.abs(N.x - i.x)) return;
		let a = t.config().snapPoints.at(-1)?.extent ?? 0;
		(r ? C({
			towardMore: N.y < i.y,
			scrollAtStart: r.atStart,
			atLargest: p >= a - .5,
			expandOnScroll: t.config().expandOnScroll
		}) : "sheet") === "sheet" && e.preventDefault();
	}
	function fe(e) {
		if (!pe(e.changedTouches)) return;
		T = null, w && w.style.removeProperty("overscroll-behavior");
		let t = e.type === "touchcancel" ? 0 : I.velocity(e.timeStamp);
		V({
			type: "up",
			time: e.timeStamp,
			velocity: t
		}, e);
	}
	function pe(e) {
		if (!T) return null;
		for (let t = 0; t < e.length; t++) if (e[t].identifier === T.id) return e[t];
		return null;
	}
	function me(n) {
		if (k = n, n.pointerType === "touch" || n.button !== 0 || E !== null || x || b) return;
		let r = n.target;
		if (!t.owns(r) || q(r) || !(r instanceof Element) || !t.canMouseDrag(r)) return;
		E = n.pointerId, O = !1, j = u.phase === "settling" && u.targetIndex >= 0 ? A : null, S = null, I.reset(), P(t.side(), n.clientX, n.clientY, N), I.add(n.timeStamp, N.y), X = [
			e(i, "pointermove", Z, { capture: !0 }),
			e(i, "pointerup", Q, { capture: !0 }),
			e(i, "pointercancel", Q, { capture: !0 })
		];
		let a = n.pointerType === "pen" ? "pen" : "mouse";
		V({
			type: "down",
			time: n.timeStamp,
			x: N.x,
			y: N.y,
			pointer: a
		}, n);
	}
	let X = [];
	function Z(e) {
		if (e.pointerId !== E) return;
		if (k && s(k)) return $(e, 0, j);
		let n = e.getCoalescedEvents?.();
		for (let r of n?.length ? n : [e]) I.add(r.timeStamp, P(t.side(), r.clientX, r.clientY, N).y);
		if (P(t.side(), e.clientX, e.clientY, N), V({
			type: "move",
			time: e.timeStamp,
			x: N.x,
			y: N.y,
			scroll: J(e.target)
		}, e), !(u.phase !== "dragging" || O)) {
			O = !0, i.getSelection()?.removeAllRanges(), r.style.userSelect = "none";
			try {
				r.setPointerCapture(e.pointerId);
			} catch {}
		}
	}
	function Q(e) {
		if (e.pointerId === E) {
			if (k && s(k)) return $(e, 0, j);
			$(e, e.type === "pointercancel" ? 0 : I.velocity(e.timeStamp));
		}
	}
	function $(e, a, o = null) {
		E = null, k = null, X.forEach((e) => e()), X = [], r.style.removeProperty("user-select");
		let s = e.timeStamp, c = t.config().snapPoints.findIndex((e) => e.id === o);
		o !== null && c >= 0 ? (u = d(u.extent, c), V({
			type: "snap-to",
			time: s,
			id: o,
			reason: "imperative"
		})) : V({
			type: "up",
			time: s,
			velocity: a
		}, e), O && n(i);
	}
	let _e = () => {
		let e = M(t.side()) ? /height|block-size/ : /width|inline-size/;
		return !!r.getAnimations?.().some((t) => "transitionProperty" in t && e.test(t.transitionProperty));
	};
	return {
		open(e, n) {
			x = null, A = e, W();
			let r = t.config().snapPoints.findIndex((t) => t.id === e);
			if (!n && r >= 0) return u = d(t.config().snapPoints[r].extent, r), L(u.extent), t.onRest(e);
			u = d(0, -1), L(t.closedExtent()), V({
				type: "snap-to",
				time: performance.now() + re,
				id: e,
				reason: "imperative"
			});
			let i = y;
			i && B(l, (e) => {
				y === i && u.phase === "settling" && (i.startTime = e, u = {
					...u,
					startTime: e
				}, t.onMotionStart(e));
			});
		},
		close() {
			let e = x;
			x = "close", e || V({
				type: "close",
				time: performance.now()
			});
		},
		snapTo(e, n) {
			x !== "close" && (x = null, V({
				type: "snap-to",
				time: performance.now(),
				id: e,
				reason: n
			}), u.phase === "settling" && (A = t.config().snapPoints[u.targetIndex]?.id ?? A));
		},
		nudge() {
			!x && !t.reducedMotion() && V({
				type: "nudge",
				time: performance.now()
			});
		},
		relayout(e, n) {
			let r = t.config().snapPoints;
			if (x || A === null || u.phase === "dragging" || u.phase === "pending") return L(p);
			let i = r.findIndex((e) => e.id === A), a = r.findIndex((e) => e.id === n), o = i >= 0 ? i : a >= 0 ? a : g(r.map((e) => e.extent), p), { id: s, extent: c } = r[o];
			if (u.phase === "idle") {
				let n = Math.min(p, t.size());
				if (u = d(n, i), e || _e() || Math.abs(c - n) < .5) {
					if (u = d(c, o), L(c), !e && s === A) {
						t.onFrame(c);
						return;
					}
					return s !== A && H({
						type: "snap",
						id: s,
						reason: "content-resize"
					}, performance.now()), t.onRest(s);
				}
			}
			V({
				type: "snap-to",
				time: performance.now(),
				id: s,
				reason: "content-resize"
			});
		},
		target: () => x ? null : A,
		isMoving: () => u.phase !== "idle",
		destroy() {
			ne = !0, W(), v && l.cancelAnimationFrame(v), te.forEach((e) => e()), X.forEach((e) => e()), D && t.onDragChange(!1);
			for (let e of [
				"translate",
				"user-select",
				"opacity"
			]) r.style.removeProperty(e);
		}
	};
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-scroll-snap.js
var $ = 120, _e = 24, ve = 2;
function ye(t) {
	let { sheet: n, host: r } = t, i = n.ownerDocument, o = i.defaultView ?? window, s = d(0, -1), u = 0, p = [], h = null, _ = null, y = !1, b = !1, x = !1, C = 0, w = l($), T = !1, E = !1, D = null, O, k = 0, A = 0, j = null, M = /* @__PURE__ */ new Map(), N = /* @__PURE__ */ new Map(), P = null, F = U(r, {
		inset: "0 0 calc(var(--keyboard-inset, 0px) - 120px) 0",
		display: "block",
		"overflow-y": "scroll",
		"overflow-x": "hidden",
		"scroll-snap-type": "y mandatory",
		"scrollbar-width": "none",
		"overscroll-behavior": "contain",
		"pointer-events": "auto"
	}), I = U(n, {
		position: "absolute",
		left: "0",
		right: "0"
	}), ee = "onscrollend" in r, te = o.ScrollTimeline, ne = [
		e(r, "scroll", se, { passive: !0 }),
		...ee ? [e(r, "scrollend", Y)] : [],
		e(r, "touchstart", () => {
			y = !0, T = !1, h && !D && me();
		}, { passive: !0 }),
		e(r, "touchend", le, { passive: !0 }),
		e(r, "touchcancel", le, { passive: !0 }),
		e(r, "touchmove", q, { passive: !0 }),
		e(r, "wheel", ce, { passive: !0 })
	], L = v() ? 1 : 121, R = new IntersectionObserver(fe, {
		root: r,
		rootMargin: `0px 0px -${L}px 0px`,
		threshold: 0
	});
	R.observe(n);
	let V = () => t.config().dimension, H = () => t.config().snapPoints.at(-1)?.extent ?? 0, ae = () => H() + _e - u, W = () => Math.min(r.scrollTop + u, H());
	function G() {
		let e = t.config();
		u = e.dismissible ? -120 : e.snapPoints[0].extent, n.style.top = `${V() - u}px`;
		for (let e of p) e.remove();
		let i = e.snapPoints.map((e) => e.extent);
		p = (e.dismissible ? [u, ...i] : i).map((e) => K(e - u, "start")), p.push(K(ae() + r.clientHeight - 1, "none")), r.append(...p);
		for (let e of M.keys()) n.contains(e) || (M.delete(e), N.delete(e));
		for (let e of xe(n)) M.has(e) || M.set(e, [e.style.getPropertyValue("overflow-y"), e.style.getPropertyPriority("overflow-y")]), !N.has(e) && !be(e, n) && N.set(e, S(e, "overscroll-behavior", "auto"));
	}
	function K(e, t) {
		let n = i.createElement("div");
		return n.setAttribute("aria-hidden", "true"), n.style.cssText = `position:absolute;left:0;width:1px;height:1px;top:${e}px;scroll-snap-align:${t};pointer-events:none`, n;
	}
	function se() {
		h || D || ((y || x) && (b = !0), P && y && Math.abs(r.scrollTop - P.offsetTop) > 1 && X(), y && !E && ue(!0), te || (A ||= o.requestAnimationFrame(J)), o.clearTimeout(k), ee && !w.held() || y || (k = o.setTimeout(Y, $)));
	}
	function ce(e) {
		w.wheel(e, !0) && q();
	}
	function q() {
		x = !0, o.clearTimeout(C), y || (C = o.setTimeout(() => x = !1, $));
	}
	function J() {
		A = 0, t.onFrame(W());
	}
	function le() {
		if (y = !1, x && q(), ue(!1), P) {
			X();
			let e = t.config().snapPoints;
			return Se(e[g(e.map((e) => e.extent), W())].id, "swipe");
		}
		!t.config().dismissible && r.scrollTop < -2 && t.onDismissAttempt(), (T || !ee) && (k = o.setTimeout(Y, $)), T = !1;
	}
	function ue(e) {
		E !== e && (E = e, t.onDragChange(e));
	}
	function Y() {
		if (y) {
			T = !0;
			return;
		}
		if (h || D) return;
		if (w.holds()) {
			o.clearTimeout(k), k = o.setTimeout(Y, $);
			return;
		}
		let e = t.config(), n = e.snapPoints.find((e) => e.id === j);
		if (!b && n && W() < e.snapPoints[0].extent - 1) return Z(n.extent, W(), performance.now(), () => Q(n.id));
		if (e.dismissible && j !== null && r.scrollTop + u <= ve - 120) return pe();
		let i = c(s, {
			type: "rest",
			extent: W()
		}, e);
		s = i.state;
		for (let e of i.effects) e.type === "snap" && (j = e.id, t.onSnap(e.id, e.reason));
		s.restingIndex >= 0 && Q(e.snapPoints[s.restingIndex].id);
	}
	function fe(e) {
		e[e.length - 1].isIntersecting || !b || h || D || j === null || !t.config().dismissible || pe();
	}
	function pe() {
		D = "swipe", j = null, t.onDismiss();
	}
	function me() {
		if (!h) return;
		let e = Math.max(0, h.extentAt(performance.now() - h.startTime) - u);
		ge(), P = K(e, "start"), r.append(P), r.scrollTop = e, J(), ye();
	}
	function X() {
		P?.remove(), P = null;
	}
	function Z(e, i, a, o) {
		ge();
		let s = t.reducedMotion(), c = s && Math.min(i, e) <= -120, l = c ? Math.max(i, e) : e, d = Math.max(u, l);
		r.scrollTop = d - u;
		let f = s ? oe(i, e, c) : he(i, e), p = f.easing === null, m = n.animate(c ? { opacity: i < e ? [0, 1] : [1, 0] } : { translate: p ? ie(f, (e) => `0 ${d - e}px`) : [`0 ${d - i}px`, `0 ${d - e}px`] }, {
			duration: f.duration,
			easing: c ? "linear" : f.easing ?? "linear",
			fill: "both"
		});
		z(m, a), h = {
			animation: m,
			to: e,
			extentAt: c ? () => l : f.extentAt,
			startTime: a,
			isFade: c
		}, t.onMotion({
			type: "settle",
			extentAt: f.extentAt,
			startTime: a,
			duration: f.duration
		}), m.onfinish = () => {
			if (h?.animation === m) {
				if (h = null, o(), e <= -120) _ = m;
				else if (m.cancel(), v()) {
					let { minHeight: e } = n.style;
					n.style.minHeight = `${n.offsetHeight + 1}px`, r.scrollHeight, n.style.minHeight = e;
				}
			}
		};
	}
	function he(e, n) {
		let r = t.config().physics, i = m(r.response, r.dampingRatio, e - n, 0), o = Math.max(1, f(i));
		return {
			duration: o,
			easing: Math.abs(n - e) < .5 ? "linear" : de() ? a(i, e, n, o) : null,
			extentAt: (e) => n + i.position(Math.max(0, e))
		};
	}
	function ge() {
		h?.animation.cancel(), h = null, _?.cancel(), _ = null;
	}
	function Q(e) {
		let n = t.config(), i = n.snapPoints.findIndex((t) => t.id === e);
		s = d(n.snapPoints[i].extent, i), j = e, b = !1, r.style.pointerEvents = t.isInteractive(e) ? "none" : "auto";
		let a = i === n.snapPoints.length - 1;
		for (let [e, [t, n]] of M) a ? e.style.setProperty("overflow-y", t, n) : e.style.overflowY = "hidden";
		t.onRest(e), ye();
	}
	function ye() {
		if (!te) return;
		let e = ae(), n = new te({
			source: r,
			axis: "block"
		});
		t.onMotion({
			type: "timeline",
			timeline: n,
			extentAt: (t) => Math.min(H(), t * e + u)
		});
	}
	function Se(e, n) {
		let r = t.config().snapPoints.find((t) => t.id === e);
		if (!r || D === "close") return;
		D = null, e !== j && (j = e, t.onSnap(e, n));
		let i = h ? h.extentAt(performance.now() - h.startTime) : W();
		Z(r.extent, i, performance.now(), () => Q(e));
	}
	return {
		open(e, n) {
			D = null, ge(), O?.(), j = e, G();
			let i = t.config().snapPoints.find((t) => t.id === e);
			if (!i) return;
			if (!n) return r.scrollTop = i.extent - u, Q(e);
			Z(i.extent, -120, performance.now() + re, () => Q(e));
			let a = h;
			B(o, (e) => {
				a && h === a && (a.animation.startTime = e, a.startTime = e, t.onMotionStart(e));
			});
		},
		close() {
			let e = D;
			D = "close", e || (j = null, O = S(r, "overflow-y", "hidden"), Z(-120, h ? h.extentAt(performance.now() - h.startTime) : W(), performance.now(), () => t.onRest(null)));
		},
		snapTo: Se,
		nudge() {
			if (D || t.reducedMotion() || j === null) return;
			let e = t.config().snapPoints.find((e) => e.id === j);
			e && Z(e.extent, e.extent - 20, performance.now(), () => Q(e.id));
		},
		relayout(e, n) {
			if (D || y) return;
			let i = t.config().snapPoints, a = i.findIndex((e) => e.id === j), o = i.findIndex((e) => e.id === n), s = a >= 0 ? a : o >= 0 ? o : g(i.map((e) => e.extent), W()), c = u;
			G();
			let l = i[s];
			if (l.id !== j && (j = l.id, t.onSnap(l.id, "content-resize")), h) {
				let e = h, t = performance.now();
				(e.to !== l.extent || u !== c) && (Z(l.extent, e.isFade ? -120 : e.extentAt(t - e.startTime), e.isFade ? e.startTime : Math.max(t, e.startTime), () => Q(l.id)), h = Object.assign(e, h));
			} else r.scrollTop = l.extent - u, Q(l.id);
		},
		target: () => D ? null : j,
		isMoving: () => !!h || E,
		destroy() {
			ge(), X(), o.clearTimeout(k), o.clearTimeout(C), A && o.cancelAnimationFrame(A), R.disconnect(), ne.forEach((e) => e());
			for (let e of p) e.remove();
			for (let [e, [t, n]] of M) e.style.setProperty("overflow-y", t, n);
			N.forEach((e) => e()), E && t.onDragChange(!1), n.style.removeProperty("top"), O?.(), I(), F();
		}
	};
}
function be(e, t) {
	let n = e.closest("[popover]");
	return !!n && n !== t && t.contains(n);
}
function xe(e) {
	let t = e.ownerDocument.defaultView ?? window;
	return Array.from(e.querySelectorAll("*")).filter((e) => /auto|scroll/.test(t.getComputedStyle(e).overflowY));
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-layers.js
var Se = /* @__PURE__ */ new WeakMap();
function Ce(e) {
	for (let t = e.parent; t; t = t.parent) {
		let e = Se.get(t);
		if (e) return e;
	}
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/theme-color.js
function we(e) {
	let t = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e);
	return t ? [
		t[1],
		t[2],
		t[3]
	].map(Number) : null;
}
function Te(e, t) {
	let n = Array.from(e.querySelectorAll("meta[name=\"theme-color\"]")), r = n.map((e) => e.content), i = r.map((t) => we(Ee(e, t))), a = -1;
	function o(e) {
		let o = Math.round(e * t * 100) / 100;
		o !== a && (a = o, n.forEach((e, t) => {
			let n = i[t];
			n && (e.content = o ? `rgb(${n.map((e) => Math.round(e * (1 - o))).join(" ")})` : r[t]);
		}));
	}
	function s() {
		n.forEach((e, t) => e.content = r[t]), a = -1;
	}
	return {
		write: o,
		restore: s
	};
}
function Ee(e, t) {
	let n = e.createElement("span");
	n.style.color = t, n.style.display = "none", e.body.append(n);
	let r = e.defaultView?.getComputedStyle(n).color ?? t;
	return n.remove(), r;
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet.js
var De = "a[href], button, label, summary, [tabindex]:not([tabindex=\"-1\"]), [role=\"button\"], [role=\"checkbox\"], [role=\"link\"], [role=\"menuitem\"], [role=\"menuitemcheckbox\"], [role=\"menuitemradio\"], [role=\"option\"], [role=\"radio\"], [role=\"slider\"], [role=\"switch\"], [role=\"tab\"], [role=\"treeitem\"]", Oe = (e) => !e.closest(De), ke = () => {};
function Ae(e) {
	return {
		side: () => "bottom",
		snapPoints: () => ["content"],
		snapPoint: () => null,
		dismissible: () => !0,
		modalAbove: () => void 0,
		driver: () => "auto",
		expandOnScroll: () => !0,
		physics: () => void 0,
		backdrop: () => void 0,
		hostBackdrop: !1,
		outlets: () => [],
		parent: () => void 0,
		themeColor: () => !1,
		preventEdgeSwipe: () => !1,
		canMouseDrag: Oe,
		onSnap: ke,
		onRest: ke,
		onDismissAttempt: ke,
		onDragChange: ke,
		onLayout: ke,
		...je(e)
	};
}
function je(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
var Me = /* @__PURE__ */ new WeakSet();
function Ne(e) {
	for (let t = e instanceof Element ? e : null; t;) {
		if (Me.has(t)) return t;
		let e = t.getRootNode();
		t = t.parentElement ?? (e instanceof ShadowRoot ? e.host : null);
	}
	return null;
}
function Pe(e, t) {
	let n = e.closest("[popover]");
	return !!n && n !== t && t.contains(n);
}
var Fe = 24;
function Ie(e, t) {
	let n = t.driver();
	return n === "auto" ? t.modalAbove() === void 0 && t.expandOnScroll() && !!e.matchMedia?.("(hover: none) and (pointer: coarse)").matches : n === "scroll-snap";
}
var Le = {
	duration: 250,
	easing: "cubic-bezier(0.38, 0.7, 0.125, 1)"
};
function Re(t, n) {
	let r = Ae(n), { host: i } = r, a = t.ownerDocument, o = a.defaultView ?? window, s = o.matchMedia?.("(prefers-reduced-motion: reduce)"), c = j(r.side(), t), l = [], d = 0, f, p = h.ios, m, g, _ = {
		snapPoints: [],
		dimension: 0,
		dismissible: !0,
		expandOnScroll: !0,
		physics: p,
		contentScroll: T
	}, y = c === "bottom" && Ie(o, r);
	Me.add(t);
	let b = ze(i, c, t), x = [Be(i, c, b), Ve(t, y)], S = [], C = fe({
		sheet: t,
		backdrop: r.backdrop,
		dimmed: r.hostBackdrop ? i : void 0,
		outlets: r.outlets,
		ancestors: () => S,
		themeColor: (e) => m?.write(e)
	});
	function w() {
		let e = r.physics();
		return e !== f && (f = e, p = e ? {
			...h.ios,
			...e
		} : h.ios), _.physics = p, _.dismissible = r.dismissible(), _.expandOnScroll = r.expandOnScroll(), _;
	}
	let E = !1;
	function D() {
		E = !0;
		let e = j(r.side(), t), n = ze(i, e, t);
		(e !== c || n !== b) && (c = e, b = n, x[0](), x[0] = Be(i, c, b));
		let s = i.clientHeight - (y ? 120 : 0), u = i.clientWidth, f = M(c) ? s : u;
		t.style.setProperty("--available-height", `${s}px`), t.style.setProperty("--available-width", `${u}px`), z ??= o.visualViewport?.height, d = I(t, c);
		let p = parseFloat(o.getComputedStyle(a.documentElement).fontSize) || 16, m = O(r.snapPoints(), {
			container: f,
			content: d,
			rootFontSize: p
		});
		m.length || m.push({
			id: "content",
			value: "content",
			extent: d,
			ids: ["content"]
		});
		let h = f !== _.dimension || m.length !== l.length || m.some((e, t) => e.id !== l[t].id || Math.abs(e.extent - l[t].extent) >= .5);
		return l = m, _.dimension = f, _.snapPoints = l.map(({ id: e, extent: t }) => ({
			id: e,
			extent: t
		})), C.configure({
			snapExtents: _.snapPoints.map((e) => e.extent),
			undimmedIndex: k(l, r.modalAbove())
		}), h && ne(), h;
	}
	let N = !1, P = (e) => e === null ? null : l.find((t) => t.id === e)?.value ?? null, F = {
		sheet: t,
		host: i,
		side: () => c,
		config: w,
		size: () => d,
		closedExtent: () => V(c),
		reducedMotion: () => !!s?.matches,
		owns: (e) => Ne(e) === t,
		canMouseDrag: r.canMouseDrag,
		onSnap: (e, t, n) => {
			let i = P(e);
			i !== null && r.onSnap(i, t, n);
		},
		onRest(e) {
			if (N) return;
			let t = l.find((t) => t.id === e);
			C.apply(t?.extent ?? V(c), { rest: !0 }), r.onRest(P(e)), W && e !== null && K(), W = !1;
		},
		onDismiss: r.onDismiss,
		onDismissAttempt: r.onDismissAttempt,
		onDragChange: r.onDragChange,
		isInteractive: (e) => q.isInteractiveAt(P(e)),
		onFrame: (e) => N || C.apply(e),
		onMotion: (e) => N || C.play(e),
		onMotionStart: (e) => N || C.sync(e)
	}, ee = !0;
	function ne() {
		if (!ee) return r.onLayout({
			side: c,
			snapPoints: l
		});
		queueMicrotask(() => N || r.onLayout({
			side: c,
			snapPoints: l
		}));
	}
	w();
	let L = y ? ye(F) : Q(F);
	t.setAttribute("data-driver", y ? "scroll-snap" : "pointer"), ee = !1;
	let R = new ResizeObserver(() => {
		se(!1);
	});
	R.observe(t), R.observe(i);
	let re = 0, z, B = null, ie = [
		u(i, {
			before: () => re = t.getBoundingClientRect().top,
			after: H
		}),
		...r.preventEdgeSwipe() ? [e(a, "touchstart", ae, {
			capture: !0,
			passive: !1
		})] : [],
		...v() ? [e(a, "touchend", oe, {
			capture: !0,
			passive: !1
		})] : [],
		e(t, "focusin", G)
	];
	function H() {
		se(!0), K();
		let e = o.visualViewport?.height;
		if (e === z) return;
		z = e, B?.cancel(), B = null;
		let n = re - t.getBoundingClientRect().top;
		Math.abs(n) < 1 || s?.matches || (B = i.animate({ translate: [`0 ${n}px`, "0 0"] }, Le));
	}
	function ae(e) {
		if (!e.cancelable) return;
		let t = e.touches[0];
		if (!t || t.clientX > Fe && t.clientX < o.innerWidth - Fe) return;
		let n = e.target;
		n && (i.contains(n) || r.backdrop()?.contains(n)) && e.preventDefault();
	}
	function oe(e) {
		let n = e.target;
		(n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) && t.contains(n) && n !== a.activeElement && !L.isMoving() && e.cancelable && (e.preventDefault(), n.focus({ preventScroll: !0 }));
	}
	let W = !1;
	function G() {
		L.isMoving() ? W = !0 : K();
	}
	function K() {
		let e = a.activeElement;
		if (!(e instanceof HTMLElement) || !t.contains(e) || e === t || Pe(e, t)) return;
		let n = te(e, t, "bottom");
		if (!n) return;
		let r = o.visualViewport, i = Math.min(n.getBoundingClientRect().bottom, r ? r.offsetTop + r.height : o.innerHeight), { top: c, bottom: l } = e.getBoundingClientRect(), u = n.getBoundingClientRect().top, d = l + 16 > i ? l + 16 - i : c - 16 < u ? c - 16 - u : 0;
		d && n.scrollBy({
			top: d,
			behavior: s?.matches ? "instant" : "smooth"
		});
	}
	function se(e) {
		let t = !E;
		D() && !t && L.relayout(e, l[k(l, r.snapPoint())]?.id);
	}
	function ce(e) {
		let t = k(l, e);
		return l[t >= 0 ? t : 0]?.id;
	}
	let q = {
		element: t,
		parent: r.parent,
		open(e) {
			if (N) return;
			S = [];
			for (let e = r.parent(); e; e = e.parent()) S.push(e.element);
			D(), w(), r.themeColor() && (m ??= Te(a, p.dim)), e && C.apply(V(c)), g?.();
			let t = r.backdrop();
			g = t && U(t, { "will-change": "opacity" }), L.open(ce(r.snapPoint()), e);
		},
		close: () => N || L.close(),
		snapTo(e, t) {
			let n = k(l, e);
			n >= 0 && l[n].id !== L.target() && L.snapTo(l[n].id, t);
		},
		nudge: () => L.nudge(),
		snapPoints: () => l,
		target: () => P(L.target()),
		isInteractiveAt: (e) => A(l, e, r.modalAbove()),
		refresh() {
			se(!1);
		},
		destroy() {
			N = !0, R.disconnect(), B?.cancel(), ie.forEach((e) => e()), L.destroy(), C.destroy(), g?.(), m?.restore(), x.forEach((e) => e()), t.style.removeProperty("--available-height"), t.style.removeProperty("--available-width"), t.removeAttribute("data-driver"), Me.delete(t);
		}
	};
	return q;
}
var ze = (e, t, n) => M(t) ? t === "bottom" : t === "right" != (n.ownerDocument.defaultView?.getComputedStyle(e).direction === "rtl");
function Be(e, t, n) {
	return U(e, {
		position: "fixed",
		inset: "0 0 var(--keyboard-inset, 0px) 0",
		width: "auto",
		height: "auto",
		"max-width": "none",
		"max-height": "none",
		margin: "0",
		padding: "0",
		border: "0",
		background: "transparent",
		color: "inherit",
		overflow: "visible",
		display: "flex",
		"flex-direction": M(t) ? "column" : "row",
		"justify-content": n ? "flex-end" : "flex-start",
		"pointer-events": "none"
	});
}
function Ve(e, t) {
	return U(e, {
		"pointer-events": "auto",
		"overscroll-behavior": t ? "auto" : "contain",
		"will-change": "translate"
	});
}
// node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.25/node_modules/@ui-sdk/core/dist/foundation/popups/sheet-presentation.js
function He(e) {
	let t = e.getAttribute("data-slot");
	t && b(e.ownerDocument, `ui-sdk-sheet-${t}`, `@layer ui-sdk { :where([data-slot="${t}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`);
}
function Ue(e, t) {
	let n = [], r = (e) => {
		for (let i of Array.from(e.children)) t.includes(i) || (t.some((e) => e && i.contains(e)) ? r(i) : i instanceof HTMLElement && n.push(S(i, "display", "none")));
	};
	return r(e), () => n.forEach((e) => e());
}
function We(e, t, n) {
	let r, i = t.bind(e, {
		...n,
		position: void 0,
		inline: !0,
		onShow() {
			let [t, i] = n.drillIn();
			return t && (r = Ue(t, [e, i])), () => r?.();
		},
		onClose() {
			r?.(), r = S(e, "display", "none");
		}
	});
	return () => {
		i(), r?.();
	};
}
function Ge(e, t, n) {
	if (n.drillIn) return We(e, t, n);
	let r = n.host?.() ?? e.parentElement;
	if (!r) return;
	He(r);
	let i;
	return t.bind(e, {
		...n,
		position: void 0,
		host: () => r,
		onShow(a) {
			let o = Ke(e, r, t, n, a);
			return i = o.sheet, () => {
				o.hide(), i = void 0;
			};
		},
		onClose: () => i?.close()
	});
}
function Ke(t, n, r, i, a) {
	let o = null, s = Ce(a), c = !i.backdrop?.(), l = Re(t, {
		host: n,
		snapPoints: () => i.snapPoints ?? ["content"],
		snapPoint: () => o,
		backdrop: i.backdrop,
		hostBackdrop: c,
		dismissible: i.dismissible,
		onDismissAttempt: i.onDismissAttempt,
		parent: () => s?.(),
		onSnap: (e) => o = e,
		onDismiss(e) {
			r.requestClose("swipe", e), requestAnimationFrame(() => {
				let e = o ?? l.snapPoints()[0]?.value;
				a.active() && e !== void 0 && l.snapTo(e, "imperative");
			});
		}
	});
	Se.set(a, () => l), i.onSheet?.(l);
	let u = e(t, "focusin", (e) => {
		let t = l.snapPoints().at(-1);
		t && l.snapPoints().length > 1 && e.target.matches("input, textarea") && l.snapTo(t.value, "imperative");
	}), d = c ? getComputedStyle(t).getPropertyValue("--sheet-backdrop") : "transparent";
	return d && n.style.setProperty("--sheet-backdrop", d), a.active() && l.open(r.opener() !== "initial"), {
		sheet: l,
		hide() {
			u(), Se.delete(a), l.destroy(), i.onSheet?.(void 0), n.style.removeProperty("--sheet-backdrop");
		}
	};
}
export { ue as prepareVariables, Ge as presentSheet };
