import e, { createContext as t, useCallback as n, useContext as r, useDebugValue as i, useEffect as a, useReducer as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
//#region node_modules/jotai/esm/vanilla/internals.mjs
function u(e) {
	return "init" in e;
}
function d(e) {
	return !!e.write;
}
function f(e) {
	return "v" in e || "e" in e;
}
function p(e) {
	if ("e" in e) throw e.e;
	return e.v;
}
function m(e) {
	return typeof e?.then == "function";
}
function h(e, t, n) {
	if (!n.p.has(e)) {
		n.p.add(e);
		let r = () => n.p.delete(e);
		t.then(r, r);
	}
}
function g(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let t of n.get(e)?.t || []) r.add(t);
	for (let e of t.p) r.add(e);
	return r;
}
var _ = (e, t, ...n) => t.read(...n), v = (e, t, ...n) => t.write(...n), y = (e, t) => t.INTERNAL_onInit?.call(t, e), b = (e, t, n) => t.onMount?.call(t, n), x = (e, t) => {
	var n;
	let r = L(e), i = r[0], a = r[6], o = r[9], s = i.get(t);
	return s || (s = {
		d: /* @__PURE__ */ new Map(),
		p: /* @__PURE__ */ new Set(),
		n: 0
	}, i.set(t, s), (n = a.i) == null || n.call(a, t), o?.(e, t)), s;
}, S = (e) => {
	let t = L(e), n = t[1], r = t[3], i = t[4], a = t[5], o = t[6], s = t[13], c = [], l = (e) => {
		try {
			e();
		} catch (e) {
			c.push(e);
		}
	};
	do {
		o.f && l(o.f);
		let t = /* @__PURE__ */ new Set(), c = t.add.bind(t);
		r.forEach((e) => n.get(e)?.l.forEach(c)), r.clear(), a.forEach(c), a.clear(), i.forEach(c), i.clear(), t.forEach(l), r.size && s(e);
	} while (r.size || a.size || i.size);
	if (c.length) throw AggregateError(c);
}, C = (e) => {
	let t = L(e), n = t[1], r = t[2], i = t[3], a = t[11], o = t[14], s = t[17], c = [], l = /* @__PURE__ */ new WeakSet(), u = /* @__PURE__ */ new WeakSet(), d = Array.from(i);
	for (; d.length;) {
		let t = d[d.length - 1], i = a(e, t);
		if (u.has(t)) {
			d.pop();
			continue;
		}
		if (l.has(t)) {
			r.get(t) === i.n && c.push([t, i]), u.add(t), d.pop();
			continue;
		}
		l.add(t);
		for (let e of g(t, i, n)) l.has(e) || d.push(e);
	}
	for (let t = c.length - 1; t >= 0; --t) {
		let [n, a] = c[t], l = !1;
		for (let e of a.d.keys()) if (e !== n && i.has(e)) {
			l = !0;
			break;
		}
		l && (r.set(n, a.n), o(e, n), s(e, n)), r.delete(n);
	}
}, w = (e, t) => {
	var n, r;
	let i = L(e), a = i[1], o = i[2], s = i[3], c = i[6], l = i[7], g = i[11], _ = i[12], v = i[13], y = i[14], b = i[16], x = i[17], S = i[20], C = i[26], w = i[28], T = g(e, t), E = w[0];
	if (f(T)) {
		if (a.has(t) && o.get(t) !== T.n || T.m === E) return T.m = E, T;
		let n = !1;
		for (let [t, r] of T.d) if (y(e, t).n !== r) {
			n = !0;
			break;
		}
		if (!n) return T.m = E, T;
	}
	let D = !0, O = new Set(T.d.keys()), k = /* @__PURE__ */ new Map(), A = () => {
		for (let e of O) k.has(e) || T.d.delete(e);
	}, j = () => {
		if (a.has(t)) {
			let n = !s.size;
			x(e, t), n && (v(e), _(e));
		}
	}, M = (n) => {
		var r;
		if (n === t) {
			let t = g(e, n);
			if (!f(t)) if (u(n)) S(e, n, n.init);
			else throw Error("no atom init");
			return p(t);
		}
		let i = y(e, n);
		try {
			return p(i);
		} finally {
			k.set(n, i.n), T.d.set(n, i.n), m(T.v) && h(t, T.v, i), a.has(t) && ((r = a.get(n)) == null || r.t.add(t)), D || j();
		}
	}, N, P, F = {
		get signal() {
			return N ||= new AbortController(), N.signal;
		},
		get setSelf() {
			return !P && d(t) && (P = (...n) => {
				if (!D) try {
					return b(e, t, ...n);
				} finally {
					v(e), _(e);
				}
			}), P;
		}
	}, I = T.n, ee = o.get(t) === I;
	try {
		let r = l(e, t, M, F);
		if (S(e, t, r), m(r)) {
			C(e, r, () => N?.abort());
			let t = () => {
				A(), j();
			};
			r.then(t, t);
		} else A();
		return (n = c.r) == null || n.call(c, t), T.m = E, T;
	} catch (e) {
		return delete T.v, T.e = e, ++T.n, T.m = E, T;
	} finally {
		D = !1, T.n !== I && ee && (o.set(t, T.n), s.add(t), (r = c.c) == null || r.call(c, t));
	}
}, T = (e, t) => {
	let n = L(e), r = n[1], i = n[2], a = n[11], o = [t];
	for (; o.length;) {
		let t = o.pop(), n = a(e, t);
		for (let s of g(t, n, r)) {
			let t = a(e, s);
			i.get(s) !== t.n && (i.set(s, t.n), o.push(s));
		}
	}
}, E = (e, t, ...n) => {
	let r = L(e), i = r[3], a = r[6], o = r[8], s = r[11], c = r[12], l = r[13], d = r[14], f = r[15], m = r[16], h = r[17], g = r[20], _ = r[28], v = !0, y = (t) => p(d(e, t)), b = (n, ...r) => {
		var o;
		let d = s(e, n);
		try {
			if (n === t) {
				if (!u(n)) throw Error("atom not writable");
				let t = d.n, s = r[0];
				g(e, n, s), h(e, n), t !== d.n && (++_[0], i.add(n), f(e, n), (o = a.c) == null || o.call(a, n));
				return;
			} else return m(e, n, ...r);
		} finally {
			v || (l(e), c(e));
		}
	};
	try {
		return o(e, t, y, b, ...n);
	} finally {
		v = !1;
	}
}, D = (e, t) => {
	var n;
	let r = L(e), i = r[1], a = r[3], o = r[6], s = r[11], c = r[15], l = r[18], u = r[19], d = s(e, t), f = i.get(t);
	if (f) {
		for (let [r, i] of d.d) if (!f.d.has(r)) {
			let u = s(e, r);
			l(e, r).t.add(t), f.d.add(r), i !== u.n && (a.add(r), c(e, r), (n = o.c) == null || n.call(o, r));
		}
		for (let n of f.d) d.d.has(n) || (f.d.delete(n), u(e, n)?.t.delete(t));
	}
}, O = (e, t) => {
	var n;
	let r = L(e), i = r[1], a = r[4], o = r[6], s = r[10], c = r[11], l = r[12], u = r[13], f = r[14], p = r[16], m = r[18], h = c(e, t), g = i.get(t);
	if (!g) {
		f(e, t);
		for (let n of h.d.keys()) m(e, n).t.add(t);
		g = {
			l: /* @__PURE__ */ new Set(),
			d: new Set(h.d.keys()),
			t: /* @__PURE__ */ new Set()
		}, i.set(t, g), d(t) && a.add(() => {
			let n = !0, r = (...r) => {
				try {
					return p(e, t, ...r);
				} finally {
					n || (u(e), l(e));
				}
			};
			try {
				let i = s(e, t, r);
				i && (g.u = () => {
					n = !0;
					try {
						i();
					} finally {
						n = !1;
					}
				});
			} finally {
				n = !1;
			}
		}), (n = o.m) == null || n.call(o, t);
	}
	return g;
}, k = (e, t) => {
	var n;
	let r = L(e), i = r[1], a = r[5], o = r[6], s = r[11], c = r[19], l = s(e, t), u = i.get(t);
	if (!u || u.l.size) return u;
	let d = !1;
	for (let e of u.t) if (i.get(e)?.d.has(t)) {
		d = !0;
		break;
	}
	if (!d) {
		u.u && a.add(u.u), u = void 0, i.delete(t);
		for (let n of l.d.keys()) c(e, n)?.t.delete(t);
		(n = o.u) == null || n.call(o, t);
		return;
	}
	return u;
}, A = (e, t, n) => {
	let r = L(e), i = r[11], a = r[27], o = i(e, t), s = "v" in o, c = o.v;
	if (m(n)) for (let r of o.d.keys()) h(t, n, i(e, r));
	o.v = n, delete o.e, (!s || !Object.is(c, o.v)) && (++o.n, m(c) && a(e, c));
}, j = (e, t) => {
	let n = L(e)[14];
	return p(n(e, t));
}, M = (e, t, ...n) => {
	let r = L(e), i = r[3], a = r[12], o = r[13], s = r[16], c = i.size;
	try {
		return s(e, t, ...n);
	} finally {
		i.size !== c && (o(e), a(e));
	}
}, N = (e, t, n) => {
	let r = L(e), i = r[12], a = r[18], o = r[19], s = a(e, t).l;
	return s.add(n), i(e), () => {
		s.delete(n), o(e, t), i(e);
	};
}, P = (e, t, n) => {
	let r = L(e)[25], i = r.get(t);
	if (!i) {
		i = /* @__PURE__ */ new Set(), r.set(t, i);
		let e = () => r.delete(t);
		t.then(e, e);
	}
	i.add(n);
}, F = (e, t) => {
	L(e)[25].get(t)?.forEach((e) => e());
}, I = /* @__PURE__ */ new WeakMap(), L = (e) => I.get(e);
function ee(e) {
	let t = L(e), n = t[24];
	return n ? n(t) : t;
}
function te(...e) {
	let t = {
		get(e) {
			let n = L(t)[21];
			return n(t, e);
		},
		set(e, ...n) {
			let r = L(t)[22];
			return r(t, e, ...n);
		},
		sub(e, n) {
			let r = L(t)[23];
			return r(t, e, n);
		}
	}, n = [
		/* @__PURE__ */ new WeakMap(),
		/* @__PURE__ */ new WeakMap(),
		/* @__PURE__ */ new WeakMap(),
		/* @__PURE__ */ new Set(),
		/* @__PURE__ */ new Set(),
		/* @__PURE__ */ new Set(),
		{},
		_,
		v,
		y,
		b,
		x,
		S,
		C,
		w,
		T,
		E,
		D,
		O,
		k,
		A,
		j,
		M,
		N,
		void 0,
		/* @__PURE__ */ new WeakMap(),
		P,
		F,
		[0]
	].map((t, n) => e[n] || t);
	return I.set(t, Object.freeze(n)), t;
}
//#endregion
//#region node_modules/jotai/esm/vanilla.mjs
var ne = 0;
function R(e, t) {
	let n = `atom${++ne}`, r = { toString() {
		return n;
	} };
	return typeof e == "function" ? r.read = e : (r.init = e, r.read = z, r.write = B), t && (r.write = t), r;
}
function z(e) {
	return e(this);
}
function B(e, t, n) {
	return t(this, typeof n == "function" ? n(e(this)) : n);
}
var re;
function V() {
	return re ? re() : te();
}
var ie;
function ae() {
	return ie ||= V(), ie;
}
//#endregion
//#region node_modules/jotai/esm/react.mjs
var oe = t(void 0);
function se(e) {
	let t = r(oe);
	return e?.store || t || ae();
}
var H = (e) => typeof e?.then == "function", ce = (e) => {
	e.status || (e.status = "pending", e.then((t) => {
		e.status = "fulfilled", e.value = t;
	}, (t) => {
		e.status = "rejected", e.reason = t;
	}));
}, le = e.use || ((e) => {
	if (e.status === "pending") throw e;
	if (e.status === "fulfilled") return e.value;
	throw e.status === "rejected" ? e.reason : (ce(e), e);
}), ue = /* @__PURE__ */ new WeakMap(), de = (e, t, n) => {
	let r = ee(e)[26], i = ue.get(t);
	return i || (i = new Promise((a, o) => {
		let s = t, c = (e) => (t) => {
			s === e && a(t);
		}, l = (e) => (t) => {
			s === e && o(t);
		}, u = () => {
			try {
				let t = n();
				H(t) ? (ue.set(t, i), s = t, t.then(c(t), l(t)), r(e, t, u)) : a(t);
			} catch (e) {
				o(e);
			}
		};
		t.then(c(t), l(t)), r(e, t, u);
	}), ue.set(t, i)), i;
};
function fe(t, n) {
	let { delay: r, unstable_promiseStatus: s = !e.use } = n || {}, c = se(n), [[l, u, d], f] = o((e) => {
		let n = c.get(t);
		return Object.is(e[0], n) && e[1] === c && e[2] === t ? e : [
			n,
			c,
			t
		];
	}, void 0, () => [
		c.get(t),
		c,
		t
	]), p = l;
	if ((u !== c || d !== t) && (f(), p = c.get(t)), a(() => {
		let e = c.sub(t, () => {
			if (s) try {
				let e = c.get(t);
				H(e) && ce(de(c, e, () => c.get(t)));
			} catch {}
			if (typeof r == "number") {
				console.warn("[DEPRECATED] delay option is deprecated and will be removed in v3.\n\nMigration guide:\n\nCreate a custom hook like the following.\n\nfunction useAtomValueWithDelay<Value>(\n  atom: Atom<Value>,\n  options: { delay: number },\n): Value {\n  const { delay } = options\n  const store = useStore(options)\n  const [value, setValue] = useState(() => store.get(atom))\n  useEffect(() => {\n    const unsub = store.sub(atom, () => {\n      setTimeout(() => setValue(store.get(atom)), delay)\n    })\n    return unsub\n  }, [store, atom, delay])\n  return value\n}\n"), setTimeout(f, r);
				return;
			}
			f();
		});
		return f(), e;
	}, [
		c,
		t,
		r,
		s
	]), i(p), H(p)) {
		let e = de(c, p, () => c.get(t));
		return s && ce(e), le(e);
	}
	return p;
}
function pe(e, t) {
	let r = se(t);
	return n((...t) => r.set(e, ...t), [r, e]);
}
//#endregion
//#region src/atoms/agentra.ts
var me = R(""), he = R(!1);
R([]);
//#endregion
//#region src/context/AgentraProvider.tsx
function ge({ organizationId: e }) {
	let t = pe(me);
	return a(() => {
		t(e);
	}, [e, t]), null;
}
function _e({ children: e, organizationId: t }) {
	return /* @__PURE__ */ l(s, { children: [/* @__PURE__ */ c(ge, { organizationId: t }), e] });
}
//#endregion
//#region src/hook/useAgentra.ts
function ve() {
	let e = fe(me), t = pe(he);
	return {
		organizationId: e,
		openChat: () => t(!0)
	};
}
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function ye(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = ye(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function be() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ye(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
var xe = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Se = (e, t) => ({
	classGroupId: e,
	validator: t
}), Ce = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), we = "-", Te = [], Ee = "arbitrary..", De = (e) => {
	let t = Ae(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return ke(e);
			let n = e.split(we);
			return Oe(n, n[0] === "" && n.length > 1 ? 1 : 0, t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? xe(i, t) : t : i || Te;
			}
			return n[e] || Te;
		}
	};
}, Oe = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Oe(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(we) : e.slice(t).join(we), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, ke = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Ee + r : void 0;
})(), Ae = (e) => {
	let { theme: t, classGroups: n } = e;
	return je(n, t);
}, je = (e, t) => {
	let n = Ce();
	for (let r in e) {
		let i = e[r];
		Me(i, n, r, t);
	}
	return n;
}, Me = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		Ne(i, t, n, r);
	}
}, Ne = (e, t, n, r) => {
	if (typeof e == "string") {
		Pe(e, t, n);
		return;
	}
	if (typeof e == "function") {
		Fe(e, t, n, r);
		return;
	}
	Ie(e, t, n, r);
}, Pe = (e, t, n) => {
	let r = e === "" ? t : Le(t, e);
	r.classGroupId = n;
}, Fe = (e, t, n, r) => {
	if (Re(e)) {
		Me(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(Se(n, e));
}, Ie = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Me(o, Le(t, a), n, r);
	}
}, Le = (e, t) => {
	let n = e, r = t.split(we), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Ce(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Re = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ze = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, Be = "!", Ve = ":", He = [], Ue = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), We = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Ve) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(Be) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Be) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Ue(t, l, c, u);
	};
	if (t) {
		let e = t + Ve, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Ue(He, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Ge = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, Ke = (e) => ({
	cache: ze(e.cacheSize),
	parseClassName: We(e),
	sortModifiers: Ge(e),
	...De(e)
}), qe = /\s+/, Je = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(qe), c = "";
	for (let e = s.length - 1; e >= 0; --e) {
		let t = s[e], { isExternal: l, modifiers: u, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: p } = n(t);
		if (l) {
			c = t + (c.length > 0 ? " " + c : c);
			continue;
		}
		let m = !!p, h = r(m ? f.substring(0, p) : f);
		if (!h) {
			if (!m) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			if (h = r(f), !h) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			m = !1;
		}
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + Be : g, v = _ + h;
		if (o.indexOf(v) > -1) continue;
		o.push(v);
		let y = i(h, m);
		for (let e = 0; e < y.length; ++e) {
			let t = y[e];
			o.push(_ + t);
		}
		c = t + (c.length > 0 ? " " + c : c);
	}
	return c;
}, Ye = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Xe(n)) && (i && (i += " "), i += r);
	return i;
}, Xe = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Xe(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ze = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Ke(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Je(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Ye(...e));
}, Qe = [], U = (e) => {
	let t = (t) => t[e] || Qe;
	return t.isThemeGetter = !0, t;
}, $e = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, et = /^\((?:(\w[\w-]*):)?(.+)\)$/i, tt = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, nt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, rt = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, it = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, at = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ot = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, W = (e) => tt.test(e), G = (e) => !!e && !Number.isNaN(Number(e)), K = (e) => !!e && Number.isInteger(Number(e)), st = (e) => e.endsWith("%") && G(e.slice(0, -1)), q = (e) => nt.test(e), ct = () => !0, lt = (e) => rt.test(e) && !it.test(e), ut = () => !1, dt = (e) => at.test(e), ft = (e) => ot.test(e), pt = (e) => !J(e) && !X(e), mt = (e) => Q(e, kt, ut), J = (e) => $e.test(e), Y = (e) => Q(e, At, lt), ht = (e) => Q(e, jt, G), gt = (e) => Q(e, Nt, ct), _t = (e) => Q(e, Mt, ut), vt = (e) => Q(e, Dt, ut), yt = (e) => Q(e, Ot, ft), bt = (e) => Q(e, Pt, dt), X = (e) => et.test(e), Z = (e) => $(e, At), xt = (e) => $(e, Mt), St = (e) => $(e, Dt), Ct = (e) => $(e, kt), wt = (e) => $(e, Ot), Tt = (e) => $(e, Pt, !0), Et = (e) => $(e, Nt, !0), Q = (e, t, n) => {
	let r = $e.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, $ = (e, t, n = !1) => {
	let r = et.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Dt = (e) => e === "position" || e === "percentage", Ot = (e) => e === "image" || e === "url", kt = (e) => e === "length" || e === "size" || e === "bg-size", At = (e) => e === "length", jt = (e) => e === "number", Mt = (e) => e === "family-name", Nt = (e) => e === "number" || e === "weight", Pt = (e) => e === "shadow", Ft = /* @__PURE__ */ Ze(() => {
	let e = U("color"), t = U("font"), n = U("text"), r = U("font-weight"), i = U("tracking"), a = U("leading"), o = U("breakpoint"), s = U("container"), c = U("spacing"), l = U("radius"), u = U("shadow"), d = U("inset-shadow"), f = U("text-shadow"), p = U("drop-shadow"), m = U("blur"), h = U("perspective"), g = U("aspect"), _ = U("ease"), v = U("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		X,
		J
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		X,
		J,
		c
	], T = () => [
		W,
		"full",
		"auto",
		...w()
	], E = () => [
		K,
		"none",
		"subgrid",
		X,
		J
	], D = () => [
		"auto",
		{ span: [
			"full",
			K,
			X,
			J
		] },
		K,
		X,
		J
	], O = () => [
		K,
		"auto",
		X,
		J
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		X,
		J
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		W,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		W,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], F = () => [
		W,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], I = () => [
		e,
		X,
		J
	], L = () => [
		...b(),
		St,
		vt,
		{ position: [X, J] }
	], ee = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], te = () => [
		"auto",
		"cover",
		"contain",
		Ct,
		mt,
		{ size: [X, J] }
	], ne = () => [
		st,
		Z,
		Y
	], R = () => [
		"",
		"none",
		"full",
		l,
		X,
		J
	], z = () => [
		"",
		G,
		Z,
		Y
	], B = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], re = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], V = () => [
		G,
		st,
		St,
		vt
	], ie = () => [
		"",
		"none",
		m,
		X,
		J
	], ae = () => [
		"none",
		G,
		X,
		J
	], oe = () => [
		"none",
		G,
		X,
		J
	], se = () => [
		G,
		X,
		J
	], H = () => [
		W,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [q],
			breakpoint: [q],
			color: [ct],
			container: [q],
			"drop-shadow": [q],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [pt],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [q],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [q],
			shadow: [q],
			spacing: ["px", G],
			text: [q],
			"text-shadow": [q],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				W,
				J,
				X,
				g
			] }],
			container: ["container"],
			columns: [{ columns: [
				G,
				J,
				X,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				K,
				"auto",
				X,
				J
			] }],
			basis: [{ basis: [
				W,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				G,
				W,
				"auto",
				"initial",
				"none",
				J
			] }],
			grow: [{ grow: [
				"",
				G,
				X,
				J
			] }],
			shrink: [{ shrink: [
				"",
				G,
				X,
				J
			] }],
			order: [{ order: [
				K,
				"first",
				"last",
				"none",
				X,
				J
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...P()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...P()] }],
			"max-inline-size": [{ "max-inline": ["none", ...P()] }],
			"block-size": [{ block: ["auto", ...F()] }],
			"min-block-size": [{ "min-block": ["auto", ...F()] }],
			"max-block-size": [{ "max-block": ["none", ...F()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Z,
				Y
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Et,
				gt
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				st,
				J
			] }],
			"font-family": [{ font: [
				xt,
				_t,
				t
			] }],
			"font-features": [{ "font-features": [J] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				X,
				J
			] }],
			"line-clamp": [{ "line-clamp": [
				G,
				"none",
				X,
				ht
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				X,
				J
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				X,
				J
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: I() }],
			"text-color": [{ text: I() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...B(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				G,
				"from-font",
				"auto",
				X,
				Y
			] }],
			"text-decoration-color": [{ decoration: I() }],
			"underline-offset": [{ "underline-offset": [
				G,
				"auto",
				X,
				J
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				X,
				J
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				X,
				J
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: L() }],
			"bg-repeat": [{ bg: ee() }],
			"bg-size": [{ bg: te() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						K,
						X,
						J
					],
					radial: [
						"",
						X,
						J
					],
					conic: [
						K,
						X,
						J
					]
				},
				wt,
				yt
			] }],
			"bg-color": [{ bg: I() }],
			"gradient-from-pos": [{ from: ne() }],
			"gradient-via-pos": [{ via: ne() }],
			"gradient-to-pos": [{ to: ne() }],
			"gradient-from": [{ from: I() }],
			"gradient-via": [{ via: I() }],
			"gradient-to": [{ to: I() }],
			rounded: [{ rounded: R() }],
			"rounded-s": [{ "rounded-s": R() }],
			"rounded-e": [{ "rounded-e": R() }],
			"rounded-t": [{ "rounded-t": R() }],
			"rounded-r": [{ "rounded-r": R() }],
			"rounded-b": [{ "rounded-b": R() }],
			"rounded-l": [{ "rounded-l": R() }],
			"rounded-ss": [{ "rounded-ss": R() }],
			"rounded-se": [{ "rounded-se": R() }],
			"rounded-ee": [{ "rounded-ee": R() }],
			"rounded-es": [{ "rounded-es": R() }],
			"rounded-tl": [{ "rounded-tl": R() }],
			"rounded-tr": [{ "rounded-tr": R() }],
			"rounded-br": [{ "rounded-br": R() }],
			"rounded-bl": [{ "rounded-bl": R() }],
			"border-w": [{ border: z() }],
			"border-w-x": [{ "border-x": z() }],
			"border-w-y": [{ "border-y": z() }],
			"border-w-s": [{ "border-s": z() }],
			"border-w-e": [{ "border-e": z() }],
			"border-w-bs": [{ "border-bs": z() }],
			"border-w-be": [{ "border-be": z() }],
			"border-w-t": [{ "border-t": z() }],
			"border-w-r": [{ "border-r": z() }],
			"border-w-b": [{ "border-b": z() }],
			"border-w-l": [{ "border-l": z() }],
			"divide-x": [{ "divide-x": z() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": z() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...B(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...B(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: I() }],
			"border-color-x": [{ "border-x": I() }],
			"border-color-y": [{ "border-y": I() }],
			"border-color-s": [{ "border-s": I() }],
			"border-color-e": [{ "border-e": I() }],
			"border-color-bs": [{ "border-bs": I() }],
			"border-color-be": [{ "border-be": I() }],
			"border-color-t": [{ "border-t": I() }],
			"border-color-r": [{ "border-r": I() }],
			"border-color-b": [{ "border-b": I() }],
			"border-color-l": [{ "border-l": I() }],
			"divide-color": [{ divide: I() }],
			"outline-style": [{ outline: [
				...B(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				G,
				X,
				J
			] }],
			"outline-w": [{ outline: [
				"",
				G,
				Z,
				Y
			] }],
			"outline-color": [{ outline: I() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Tt,
				bt
			] }],
			"shadow-color": [{ shadow: I() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Tt,
				bt
			] }],
			"inset-shadow-color": [{ "inset-shadow": I() }],
			"ring-w": [{ ring: z() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: I() }],
			"ring-offset-w": [{ "ring-offset": [G, Y] }],
			"ring-offset-color": [{ "ring-offset": I() }],
			"inset-ring-w": [{ "inset-ring": z() }],
			"inset-ring-color": [{ "inset-ring": I() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Tt,
				bt
			] }],
			"text-shadow-color": [{ "text-shadow": I() }],
			opacity: [{ opacity: [
				G,
				X,
				J
			] }],
			"mix-blend": [{ "mix-blend": [
				...re(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": re() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [G] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": V() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": V() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": I() }],
			"mask-image-t-from-pos": [{ "mask-t-from": V() }],
			"mask-image-t-to-pos": [{ "mask-t-to": V() }],
			"mask-image-t-from-color": [{ "mask-t-from": I() }],
			"mask-image-t-to-color": [{ "mask-t-to": I() }],
			"mask-image-r-from-pos": [{ "mask-r-from": V() }],
			"mask-image-r-to-pos": [{ "mask-r-to": V() }],
			"mask-image-r-from-color": [{ "mask-r-from": I() }],
			"mask-image-r-to-color": [{ "mask-r-to": I() }],
			"mask-image-b-from-pos": [{ "mask-b-from": V() }],
			"mask-image-b-to-pos": [{ "mask-b-to": V() }],
			"mask-image-b-from-color": [{ "mask-b-from": I() }],
			"mask-image-b-to-color": [{ "mask-b-to": I() }],
			"mask-image-l-from-pos": [{ "mask-l-from": V() }],
			"mask-image-l-to-pos": [{ "mask-l-to": V() }],
			"mask-image-l-from-color": [{ "mask-l-from": I() }],
			"mask-image-l-to-color": [{ "mask-l-to": I() }],
			"mask-image-x-from-pos": [{ "mask-x-from": V() }],
			"mask-image-x-to-pos": [{ "mask-x-to": V() }],
			"mask-image-x-from-color": [{ "mask-x-from": I() }],
			"mask-image-x-to-color": [{ "mask-x-to": I() }],
			"mask-image-y-from-pos": [{ "mask-y-from": V() }],
			"mask-image-y-to-pos": [{ "mask-y-to": V() }],
			"mask-image-y-from-color": [{ "mask-y-from": I() }],
			"mask-image-y-to-color": [{ "mask-y-to": I() }],
			"mask-image-radial": [{ "mask-radial": [X, J] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": V() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": V() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": I() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [G] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": V() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": V() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": I() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: L() }],
			"mask-repeat": [{ mask: ee() }],
			"mask-size": [{ mask: te() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				X,
				J
			] }],
			filter: [{ filter: [
				"",
				"none",
				X,
				J
			] }],
			blur: [{ blur: ie() }],
			brightness: [{ brightness: [
				G,
				X,
				J
			] }],
			contrast: [{ contrast: [
				G,
				X,
				J
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Tt,
				bt
			] }],
			"drop-shadow-color": [{ "drop-shadow": I() }],
			grayscale: [{ grayscale: [
				"",
				G,
				X,
				J
			] }],
			"hue-rotate": [{ "hue-rotate": [
				G,
				X,
				J
			] }],
			invert: [{ invert: [
				"",
				G,
				X,
				J
			] }],
			saturate: [{ saturate: [
				G,
				X,
				J
			] }],
			sepia: [{ sepia: [
				"",
				G,
				X,
				J
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				X,
				J
			] }],
			"backdrop-blur": [{ "backdrop-blur": ie() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				G,
				X,
				J
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				G,
				X,
				J
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				G,
				X,
				J
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				G,
				X,
				J
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				G,
				X,
				J
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				G,
				X,
				J
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				G,
				X,
				J
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				G,
				X,
				J
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				X,
				J
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				G,
				"initial",
				X,
				J
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				X,
				J
			] }],
			delay: [{ delay: [
				G,
				X,
				J
			] }],
			animate: [{ animate: [
				"none",
				v,
				X,
				J
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				X,
				J
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ae() }],
			"rotate-x": [{ "rotate-x": ae() }],
			"rotate-y": [{ "rotate-y": ae() }],
			"rotate-z": [{ "rotate-z": ae() }],
			scale: [{ scale: oe() }],
			"scale-x": [{ "scale-x": oe() }],
			"scale-y": [{ "scale-y": oe() }],
			"scale-z": [{ "scale-z": oe() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: se() }],
			"skew-x": [{ "skew-x": se() }],
			"skew-y": [{ "skew-y": se() }],
			transform: [{ transform: [
				X,
				J,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: H() }],
			"translate-x": [{ "translate-x": H() }],
			"translate-y": [{ "translate-y": H() }],
			"translate-z": [{ "translate-z": H() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: I() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: I() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				X,
				J
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				X,
				J
			] }],
			fill: [{ fill: ["none", ...I()] }],
			"stroke-w": [{ stroke: [
				G,
				Z,
				Y,
				ht
			] }],
			stroke: [{ stroke: ["none", ...I()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/lib/utils.ts
function It(...e) {
	return Ft(be(e));
}
//#endregion
//#region src/components/ui/card.tsx
function Lt({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ c("div", {
		"data-slot": "card",
		"data-size": t,
		className: It("group/card flex flex-col gap-6 overflow-hidden rounded-xl bg-card py-6 text-sm text-card-foreground shadow-xs ring-1 ring-foreground/10 has-[>img:first-child]:pt-0 data-[size=sm]:gap-4 data-[size=sm]:py-4 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", e),
		...n
	});
}
function Rt({ className: e, ...t }) {
	return /* @__PURE__ */ c("div", {
		"data-slot": "card-content",
		className: It("px-6 group-data-[size=sm]/card:px-4", e),
		...t
	});
}
//#endregion
//#region src/components/chat/ChatWidget.tsx
function zt() {
	let { organizationId: e } = ve();
	return /* @__PURE__ */ c(Lt, {
		className: "w-87.5 rounded-2xl shadow-lg",
		children: /* @__PURE__ */ l(Rt, {
			className: "p-4",
			children: [/* @__PURE__ */ c("h2", {
				className: "text-lg font-semibold",
				children: "Agentra IA"
			}), /* @__PURE__ */ l("p", {
				className: "text-sm text-muted-foreground",
				children: ["Organização: ", e]
			})]
		})
	});
}
//#endregion
//#region src/components/chat/FloatingButton.tsx
function Bt() {
	let { organizationId: e, openChat: t } = ve();
	return /* @__PURE__ */ l("button", {
		onClick: t,
		children: ["Abrir chat da org ", e]
	});
}
//#endregion
export { zt as AgentChatWidget, Bt as AgentFloatingButton, _e as AgentraProvider, ve as useAgentra };
