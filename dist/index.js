import e, { createContext as t, useCallback as n, useContext as r, useDebugValue as i, useEffect as a, useReducer as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
//#region node_modules/jotai/esm/vanilla/internals.mjs
function l(e) {
	return "init" in e;
}
function u(e) {
	return !!e.write;
}
function d(e) {
	return "v" in e || "e" in e;
}
function f(e) {
	if ("e" in e) throw e.e;
	return e.v;
}
function p(e) {
	return typeof e?.then == "function";
}
function m(e, t, n) {
	if (!n.p.has(e)) {
		n.p.add(e);
		let r = () => n.p.delete(e);
		t.then(r, r);
	}
}
function h(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	for (let t of n.get(e)?.t || []) r.add(t);
	for (let e of t.p) r.add(e);
	return r;
}
var g = (e, t, ...n) => t.read(...n), _ = (e, t, ...n) => t.write(...n), v = (e, t) => t.INTERNAL_onInit?.call(t, e), y = (e, t, n) => t.onMount?.call(t, n), b = (e, t) => {
	var n;
	let r = N(e), i = r[0], a = r[6], o = r[9], s = i.get(t);
	return s || (s = {
		d: /* @__PURE__ */ new Map(),
		p: /* @__PURE__ */ new Set(),
		n: 0
	}, i.set(t, s), (n = a.i) == null || n.call(a, t), o?.(e, t)), s;
}, ee = (e) => {
	let t = N(e), n = t[1], r = t[3], i = t[4], a = t[5], o = t[6], s = t[13], c = [], l = (e) => {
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
}, x = (e) => {
	let t = N(e), n = t[1], r = t[2], i = t[3], a = t[11], o = t[14], s = t[17], c = [], l = /* @__PURE__ */ new WeakSet(), u = /* @__PURE__ */ new WeakSet(), d = Array.from(i);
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
		for (let e of h(t, i, n)) l.has(e) || d.push(e);
	}
	for (let t = c.length - 1; t >= 0; --t) {
		let [n, a] = c[t], l = !1;
		for (let e of a.d.keys()) if (e !== n && i.has(e)) {
			l = !0;
			break;
		}
		l && (r.set(n, a.n), o(e, n), s(e, n)), r.delete(n);
	}
}, te = (e, t) => {
	var n, r;
	let i = N(e), a = i[1], o = i[2], s = i[3], c = i[6], h = i[7], g = i[11], _ = i[12], v = i[13], y = i[14], b = i[16], ee = i[17], x = i[20], te = i[26], S = i[28], C = g(e, t), w = S[0];
	if (d(C)) {
		if (a.has(t) && o.get(t) !== C.n || C.m === w) return C.m = w, C;
		let n = !1;
		for (let [t, r] of C.d) if (y(e, t).n !== r) {
			n = !0;
			break;
		}
		if (!n) return C.m = w, C;
	}
	let T = !0, E = new Set(C.d.keys()), ne = /* @__PURE__ */ new Map(), D = () => {
		for (let e of E) ne.has(e) || C.d.delete(e);
	}, O = () => {
		if (a.has(t)) {
			let n = !s.size;
			ee(e, t), n && (v(e), _(e));
		}
	}, k = (n) => {
		var r;
		if (n === t) {
			let t = g(e, n);
			if (!d(t)) if (l(n)) x(e, n, n.init);
			else throw Error("no atom init");
			return f(t);
		}
		let i = y(e, n);
		try {
			return f(i);
		} finally {
			ne.set(n, i.n), C.d.set(n, i.n), p(C.v) && m(t, C.v, i), a.has(t) && ((r = a.get(n)) == null || r.t.add(t)), T || O();
		}
	}, A, j, M = {
		get signal() {
			return A ||= new AbortController(), A.signal;
		},
		get setSelf() {
			return !j && u(t) && (j = (...n) => {
				if (!T) try {
					return b(e, t, ...n);
				} finally {
					v(e), _(e);
				}
			}), j;
		}
	}, P = C.n, re = o.get(t) === P;
	try {
		let r = h(e, t, k, M);
		if (x(e, t, r), p(r)) {
			te(e, r, () => A?.abort());
			let t = () => {
				D(), O();
			};
			r.then(t, t);
		} else D();
		return (n = c.r) == null || n.call(c, t), C.m = w, C;
	} catch (e) {
		return delete C.v, C.e = e, ++C.n, C.m = w, C;
	} finally {
		T = !1, C.n !== P && re && (o.set(t, C.n), s.add(t), (r = c.c) == null || r.call(c, t));
	}
}, S = (e, t) => {
	let n = N(e), r = n[1], i = n[2], a = n[11], o = [t];
	for (; o.length;) {
		let t = o.pop(), n = a(e, t);
		for (let s of h(t, n, r)) {
			let t = a(e, s);
			i.get(s) !== t.n && (i.set(s, t.n), o.push(s));
		}
	}
}, C = (e, t, ...n) => {
	let r = N(e), i = r[3], a = r[6], o = r[8], s = r[11], c = r[12], u = r[13], d = r[14], p = r[15], m = r[16], h = r[17], g = r[20], _ = r[28], v = !0, y = (t) => f(d(e, t)), b = (n, ...r) => {
		var o;
		let d = s(e, n);
		try {
			if (n === t) {
				if (!l(n)) throw Error("atom not writable");
				let t = d.n, s = r[0];
				g(e, n, s), h(e, n), t !== d.n && (++_[0], i.add(n), p(e, n), (o = a.c) == null || o.call(a, n));
				return;
			} else return m(e, n, ...r);
		} finally {
			v || (u(e), c(e));
		}
	};
	try {
		return o(e, t, y, b, ...n);
	} finally {
		v = !1;
	}
}, w = (e, t) => {
	var n;
	let r = N(e), i = r[1], a = r[3], o = r[6], s = r[11], c = r[15], l = r[18], u = r[19], d = s(e, t), f = i.get(t);
	if (f) {
		for (let [r, i] of d.d) if (!f.d.has(r)) {
			let u = s(e, r);
			l(e, r).t.add(t), f.d.add(r), i !== u.n && (a.add(r), c(e, r), (n = o.c) == null || n.call(o, r));
		}
		for (let n of f.d) d.d.has(n) || (f.d.delete(n), u(e, n)?.t.delete(t));
	}
}, T = (e, t) => {
	var n;
	let r = N(e), i = r[1], a = r[4], o = r[6], s = r[10], c = r[11], l = r[12], d = r[13], f = r[14], p = r[16], m = r[18], h = c(e, t), g = i.get(t);
	if (!g) {
		f(e, t);
		for (let n of h.d.keys()) m(e, n).t.add(t);
		g = {
			l: /* @__PURE__ */ new Set(),
			d: new Set(h.d.keys()),
			t: /* @__PURE__ */ new Set()
		}, i.set(t, g), u(t) && a.add(() => {
			let n = !0, r = (...r) => {
				try {
					return p(e, t, ...r);
				} finally {
					n || (d(e), l(e));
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
}, E = (e, t) => {
	var n;
	let r = N(e), i = r[1], a = r[5], o = r[6], s = r[11], c = r[19], l = s(e, t), u = i.get(t);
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
}, ne = (e, t, n) => {
	let r = N(e), i = r[11], a = r[27], o = i(e, t), s = "v" in o, c = o.v;
	if (p(n)) for (let r of o.d.keys()) m(t, n, i(e, r));
	o.v = n, delete o.e, (!s || !Object.is(c, o.v)) && (++o.n, p(c) && a(e, c));
}, D = (e, t) => {
	let n = N(e)[14];
	return f(n(e, t));
}, O = (e, t, ...n) => {
	let r = N(e), i = r[3], a = r[12], o = r[13], s = r[16], c = i.size;
	try {
		return s(e, t, ...n);
	} finally {
		i.size !== c && (o(e), a(e));
	}
}, k = (e, t, n) => {
	let r = N(e), i = r[12], a = r[18], o = r[19], s = a(e, t).l;
	return s.add(n), i(e), () => {
		s.delete(n), o(e, t), i(e);
	};
}, A = (e, t, n) => {
	let r = N(e)[25], i = r.get(t);
	if (!i) {
		i = /* @__PURE__ */ new Set(), r.set(t, i);
		let e = () => r.delete(t);
		t.then(e, e);
	}
	i.add(n);
}, j = (e, t) => {
	N(e)[25].get(t)?.forEach((e) => e());
}, M = /* @__PURE__ */ new WeakMap(), N = (e) => M.get(e);
function P(e) {
	let t = N(e), n = t[24];
	return n ? n(t) : t;
}
function re(...e) {
	let t = {
		get(e) {
			let n = N(t)[21];
			return n(t, e);
		},
		set(e, ...n) {
			let r = N(t)[22];
			return r(t, e, ...n);
		},
		sub(e, n) {
			let r = N(t)[23];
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
		g,
		_,
		v,
		y,
		b,
		ee,
		x,
		te,
		S,
		C,
		w,
		T,
		E,
		ne,
		D,
		O,
		k,
		void 0,
		/* @__PURE__ */ new WeakMap(),
		A,
		j,
		[0]
	].map((t, n) => e[n] || t);
	return M.set(t, Object.freeze(n)), t;
}
//#endregion
//#region node_modules/jotai/esm/vanilla.mjs
var ie = 0;
function F(e, t) {
	let n = `atom${++ie}`, r = { toString() {
		return n;
	} };
	return typeof e == "function" ? r.read = e : (r.init = e, r.read = I, r.write = L), t && (r.write = t), r;
}
function I(e) {
	return e(this);
}
function L(e, t, n) {
	return t(this, typeof n == "function" ? n(e(this)) : n);
}
var R;
function ae() {
	return R ? R() : re();
}
var z;
function oe() {
	return z ||= ae(), z;
}
//#endregion
//#region node_modules/jotai/esm/react.mjs
var B = t(void 0);
function V(e) {
	let t = r(B);
	return e?.store || t || oe();
}
var H = (e) => typeof e?.then == "function", U = (e) => {
	e.status || (e.status = "pending", e.then((t) => {
		e.status = "fulfilled", e.value = t;
	}, (t) => {
		e.status = "rejected", e.reason = t;
	}));
}, se = e.use || ((e) => {
	if (e.status === "pending") throw e;
	if (e.status === "fulfilled") return e.value;
	throw e.status === "rejected" ? e.reason : (U(e), e);
}), ce = /* @__PURE__ */ new WeakMap(), le = (e, t, n) => {
	let r = P(e)[26], i = ce.get(t);
	return i || (i = new Promise((a, o) => {
		let s = t, c = (e) => (t) => {
			s === e && a(t);
		}, l = (e) => (t) => {
			s === e && o(t);
		}, u = () => {
			try {
				let t = n();
				H(t) ? (ce.set(t, i), s = t, t.then(c(t), l(t)), r(e, t, u)) : a(t);
			} catch (e) {
				o(e);
			}
		};
		t.then(c(t), l(t)), r(e, t, u);
	}), ce.set(t, i)), i;
};
function ue(t, n) {
	let { delay: r, unstable_promiseStatus: s = !e.use } = n || {}, c = V(n), [[l, u, d], f] = o((e) => {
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
				H(e) && U(le(c, e, () => c.get(t)));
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
		let e = le(c, p, () => c.get(t));
		return s && U(e), se(e);
	}
	return p;
}
function de(e, t) {
	let r = V(t);
	return n((...t) => r.set(e, ...t), [r, e]);
}
//#endregion
//#region src/atoms/agentra.ts
var fe = F(""), pe = F(!1);
F([]);
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function me(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = me(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function he() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = me(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
var ge = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, _e = (e, t) => ({
	classGroupId: e,
	validator: t
}), ve = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), ye = "-", be = [], xe = "arbitrary..", Se = (e) => {
	let t = Te(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return we(e);
			let n = e.split(ye);
			return Ce(n, n[0] === "" && n.length > 1 ? 1 : 0, t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? ge(i, t) : t : i || be;
			}
			return n[e] || be;
		}
	};
}, Ce = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Ce(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(ye) : e.slice(t).join(ye), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, we = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? xe + r : void 0;
})(), Te = (e) => {
	let { theme: t, classGroups: n } = e;
	return Ee(n, t);
}, Ee = (e, t) => {
	let n = ve();
	for (let r in e) {
		let i = e[r];
		De(i, n, r, t);
	}
	return n;
}, De = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		Oe(i, t, n, r);
	}
}, Oe = (e, t, n, r) => {
	if (typeof e == "string") {
		ke(e, t, n);
		return;
	}
	if (typeof e == "function") {
		Ae(e, t, n, r);
		return;
	}
	je(e, t, n, r);
}, ke = (e, t, n) => {
	let r = e === "" ? t : Me(t, e);
	r.classGroupId = n;
}, Ae = (e, t, n, r) => {
	if (Ne(e)) {
		De(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(_e(n, e));
}, je = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		De(o, Me(t, a), n, r);
	}
}, Me = (e, t) => {
	let n = e, r = t.split(ye), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = ve(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Ne = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Pe = (e) => {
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
}, Fe = "!", Ie = ":", Le = [], Re = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), ze = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Ie) {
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
		s.endsWith(Fe) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Fe) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Re(t, l, c, u);
	};
	if (t) {
		let e = t + Ie, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Re(Le, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Be = (e) => {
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
}, Ve = (e) => ({
	cache: Pe(e.cacheSize),
	parseClassName: ze(e),
	sortModifiers: Be(e),
	...Se(e)
}), He = /\s+/, Ue = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(He), c = "";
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
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + Fe : g, v = _ + h;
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
}, We = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Ge(n)) && (i && (i += " "), i += r);
	return i;
}, Ge = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Ge(e[r])) && (n && (n += " "), n += t);
	return n;
}, Ke = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = Ve(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Ue(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(We(...e));
}, qe = [], W = (e) => {
	let t = (t) => t[e] || qe;
	return t.isThemeGetter = !0, t;
}, Je = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Ye = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Xe = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Ze = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Qe = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, $e = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, et = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, tt = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, G = (e) => Xe.test(e), K = (e) => !!e && !Number.isNaN(Number(e)), q = (e) => !!e && Number.isInteger(Number(e)), nt = (e) => e.endsWith("%") && K(e.slice(0, -1)), J = (e) => Ze.test(e), rt = () => !0, it = (e) => Qe.test(e) && !$e.test(e), at = () => !1, ot = (e) => et.test(e), st = (e) => tt.test(e), ct = (e) => !Y(e) && !Z(e), lt = (e) => Q(e, Tt, at), Y = (e) => Je.test(e), X = (e) => Q(e, Et, it), ut = (e) => Q(e, Dt, K), dt = (e) => Q(e, kt, rt), ft = (e) => Q(e, Ot, at), pt = (e) => Q(e, Ct, at), mt = (e) => Q(e, wt, st), ht = (e) => Q(e, At, ot), Z = (e) => Ye.test(e), gt = (e) => $(e, Et), _t = (e) => $(e, Ot), vt = (e) => $(e, Ct), yt = (e) => $(e, Tt), bt = (e) => $(e, wt), xt = (e) => $(e, At, !0), St = (e) => $(e, kt, !0), Q = (e, t, n) => {
	let r = Je.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, $ = (e, t, n = !1) => {
	let r = Ye.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Ct = (e) => e === "position" || e === "percentage", wt = (e) => e === "image" || e === "url", Tt = (e) => e === "length" || e === "size" || e === "bg-size", Et = (e) => e === "length", Dt = (e) => e === "number", Ot = (e) => e === "family-name", kt = (e) => e === "number" || e === "weight", At = (e) => e === "shadow", jt = /* @__PURE__ */ Ke(() => {
	let e = W("color"), t = W("font"), n = W("text"), r = W("font-weight"), i = W("tracking"), a = W("leading"), o = W("breakpoint"), s = W("container"), c = W("spacing"), l = W("radius"), u = W("shadow"), d = W("inset-shadow"), f = W("text-shadow"), p = W("drop-shadow"), m = W("blur"), h = W("perspective"), g = W("aspect"), _ = W("ease"), v = W("animate"), y = () => [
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
	], ee = () => [
		...b(),
		Z,
		Y
	], x = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], te = () => [
		"auto",
		"contain",
		"none"
	], S = () => [
		Z,
		Y,
		c
	], C = () => [
		G,
		"full",
		"auto",
		...S()
	], w = () => [
		q,
		"none",
		"subgrid",
		Z,
		Y
	], T = () => [
		"auto",
		{ span: [
			"full",
			q,
			Z,
			Y
		] },
		q,
		Z,
		Y
	], E = () => [
		q,
		"auto",
		Z,
		Y
	], ne = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		Y
	], D = () => [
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
	], O = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], k = () => ["auto", ...S()], A = () => [
		G,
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
		...S()
	], j = () => [
		G,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...S()
	], M = () => [
		G,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...S()
	], N = () => [
		e,
		Z,
		Y
	], P = () => [
		...b(),
		vt,
		pt,
		{ position: [Z, Y] }
	], re = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ie = () => [
		"auto",
		"cover",
		"contain",
		yt,
		lt,
		{ size: [Z, Y] }
	], F = () => [
		nt,
		gt,
		X
	], I = () => [
		"",
		"none",
		"full",
		l,
		Z,
		Y
	], L = () => [
		"",
		K,
		gt,
		X
	], R = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ae = () => [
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
	], z = () => [
		K,
		nt,
		vt,
		pt
	], oe = () => [
		"",
		"none",
		m,
		Z,
		Y
	], B = () => [
		"none",
		K,
		Z,
		Y
	], V = () => [
		"none",
		K,
		Z,
		Y
	], H = () => [
		K,
		Z,
		Y
	], U = () => [
		G,
		"full",
		...S()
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
			blur: [J],
			breakpoint: [J],
			color: [rt],
			container: [J],
			"drop-shadow": [J],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [ct],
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
			"inset-shadow": [J],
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
			radius: [J],
			shadow: [J],
			spacing: ["px", K],
			text: [J],
			"text-shadow": [J],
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
				G,
				Y,
				Z,
				g
			] }],
			container: ["container"],
			columns: [{ columns: [
				K,
				Y,
				Z,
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
			"object-position": [{ object: ee() }],
			overflow: [{ overflow: x() }],
			"overflow-x": [{ "overflow-x": x() }],
			"overflow-y": [{ "overflow-y": x() }],
			overscroll: [{ overscroll: te() }],
			"overscroll-x": [{ "overscroll-x": te() }],
			"overscroll-y": [{ "overscroll-y": te() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: C() }],
			"inset-x": [{ "inset-x": C() }],
			"inset-y": [{ "inset-y": C() }],
			start: [{
				"inset-s": C(),
				start: C()
			}],
			end: [{
				"inset-e": C(),
				end: C()
			}],
			"inset-bs": [{ "inset-bs": C() }],
			"inset-be": [{ "inset-be": C() }],
			top: [{ top: C() }],
			right: [{ right: C() }],
			bottom: [{ bottom: C() }],
			left: [{ left: C() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				q,
				"auto",
				Z,
				Y
			] }],
			basis: [{ basis: [
				G,
				"full",
				"auto",
				s,
				...S()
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
				K,
				G,
				"auto",
				"initial",
				"none",
				Y
			] }],
			grow: [{ grow: [
				"",
				K,
				Z,
				Y
			] }],
			shrink: [{ shrink: [
				"",
				K,
				Z,
				Y
			] }],
			order: [{ order: [
				q,
				"first",
				"last",
				"none",
				Z,
				Y
			] }],
			"grid-cols": [{ "grid-cols": w() }],
			"col-start-end": [{ col: T() }],
			"col-start": [{ "col-start": E() }],
			"col-end": [{ "col-end": E() }],
			"grid-rows": [{ "grid-rows": w() }],
			"row-start-end": [{ row: T() }],
			"row-start": [{ "row-start": E() }],
			"row-end": [{ "row-end": E() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": ne() }],
			"auto-rows": [{ "auto-rows": ne() }],
			gap: [{ gap: S() }],
			"gap-x": [{ "gap-x": S() }],
			"gap-y": [{ "gap-y": S() }],
			"justify-content": [{ justify: [...D(), "normal"] }],
			"justify-items": [{ "justify-items": [...O(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...O()] }],
			"align-content": [{ content: ["normal", ...D()] }],
			"align-items": [{ items: [...O(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...O(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": D() }],
			"place-items": [{ "place-items": [...O(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...O()] }],
			p: [{ p: S() }],
			px: [{ px: S() }],
			py: [{ py: S() }],
			ps: [{ ps: S() }],
			pe: [{ pe: S() }],
			pbs: [{ pbs: S() }],
			pbe: [{ pbe: S() }],
			pt: [{ pt: S() }],
			pr: [{ pr: S() }],
			pb: [{ pb: S() }],
			pl: [{ pl: S() }],
			m: [{ m: k() }],
			mx: [{ mx: k() }],
			my: [{ my: k() }],
			ms: [{ ms: k() }],
			me: [{ me: k() }],
			mbs: [{ mbs: k() }],
			mbe: [{ mbe: k() }],
			mt: [{ mt: k() }],
			mr: [{ mr: k() }],
			mb: [{ mb: k() }],
			ml: [{ ml: k() }],
			"space-x": [{ "space-x": S() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": S() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: A() }],
			"inline-size": [{ inline: ["auto", ...j()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...j()] }],
			"max-inline-size": [{ "max-inline": ["none", ...j()] }],
			"block-size": [{ block: ["auto", ...M()] }],
			"min-block-size": [{ "min-block": ["auto", ...M()] }],
			"max-block-size": [{ "max-block": ["none", ...M()] }],
			w: [{ w: [
				s,
				"screen",
				...A()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...A()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...A()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...A()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...A()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...A()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				gt,
				X
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				St,
				dt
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
				nt,
				Y
			] }],
			"font-family": [{ font: [
				_t,
				ft,
				t
			] }],
			"font-features": [{ "font-features": [Y] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Z,
				Y
			] }],
			"line-clamp": [{ "line-clamp": [
				K,
				"none",
				Z,
				ut
			] }],
			leading: [{ leading: [a, ...S()] }],
			"list-image": [{ "list-image": [
				"none",
				Z,
				Y
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Z,
				Y
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...R(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				K,
				"from-font",
				"auto",
				Z,
				X
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				K,
				"auto",
				Z,
				Y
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
			indent: [{ indent: S() }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				Z,
				Y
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
				Z,
				Y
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
			"bg-position": [{ bg: P() }],
			"bg-repeat": [{ bg: re() }],
			"bg-size": [{ bg: ie() }],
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
						q,
						Z,
						Y
					],
					radial: [
						"",
						Z,
						Y
					],
					conic: [
						q,
						Z,
						Y
					]
				},
				bt,
				mt
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: F() }],
			"gradient-via-pos": [{ via: F() }],
			"gradient-to-pos": [{ to: F() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: I() }],
			"rounded-s": [{ "rounded-s": I() }],
			"rounded-e": [{ "rounded-e": I() }],
			"rounded-t": [{ "rounded-t": I() }],
			"rounded-r": [{ "rounded-r": I() }],
			"rounded-b": [{ "rounded-b": I() }],
			"rounded-l": [{ "rounded-l": I() }],
			"rounded-ss": [{ "rounded-ss": I() }],
			"rounded-se": [{ "rounded-se": I() }],
			"rounded-ee": [{ "rounded-ee": I() }],
			"rounded-es": [{ "rounded-es": I() }],
			"rounded-tl": [{ "rounded-tl": I() }],
			"rounded-tr": [{ "rounded-tr": I() }],
			"rounded-br": [{ "rounded-br": I() }],
			"rounded-bl": [{ "rounded-bl": I() }],
			"border-w": [{ border: L() }],
			"border-w-x": [{ "border-x": L() }],
			"border-w-y": [{ "border-y": L() }],
			"border-w-s": [{ "border-s": L() }],
			"border-w-e": [{ "border-e": L() }],
			"border-w-bs": [{ "border-bs": L() }],
			"border-w-be": [{ "border-be": L() }],
			"border-w-t": [{ "border-t": L() }],
			"border-w-r": [{ "border-r": L() }],
			"border-w-b": [{ "border-b": L() }],
			"border-w-l": [{ "border-l": L() }],
			"divide-x": [{ "divide-x": L() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": L() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...R(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...R(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: N() }],
			"border-color-x": [{ "border-x": N() }],
			"border-color-y": [{ "border-y": N() }],
			"border-color-s": [{ "border-s": N() }],
			"border-color-e": [{ "border-e": N() }],
			"border-color-bs": [{ "border-bs": N() }],
			"border-color-be": [{ "border-be": N() }],
			"border-color-t": [{ "border-t": N() }],
			"border-color-r": [{ "border-r": N() }],
			"border-color-b": [{ "border-b": N() }],
			"border-color-l": [{ "border-l": N() }],
			"divide-color": [{ divide: N() }],
			"outline-style": [{ outline: [
				...R(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				K,
				Z,
				Y
			] }],
			"outline-w": [{ outline: [
				"",
				K,
				gt,
				X
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				xt,
				ht
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				xt,
				ht
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: L() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [K, X] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": L() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				xt,
				ht
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				K,
				Z,
				Y
			] }],
			"mix-blend": [{ "mix-blend": [
				...ae(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ae() }],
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
			"mask-image-linear-pos": [{ "mask-linear": [K] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": z() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": z() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": z() }],
			"mask-image-t-to-pos": [{ "mask-t-to": z() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": z() }],
			"mask-image-r-to-pos": [{ "mask-r-to": z() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": z() }],
			"mask-image-b-to-pos": [{ "mask-b-to": z() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": z() }],
			"mask-image-l-to-pos": [{ "mask-l-to": z() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": z() }],
			"mask-image-x-to-pos": [{ "mask-x-to": z() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": z() }],
			"mask-image-y-to-pos": [{ "mask-y-to": z() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [Z, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": z() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": z() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [K] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": z() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": z() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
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
			"mask-position": [{ mask: P() }],
			"mask-repeat": [{ mask: re() }],
			"mask-size": [{ mask: ie() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Z,
				Y
			] }],
			filter: [{ filter: [
				"",
				"none",
				Z,
				Y
			] }],
			blur: [{ blur: oe() }],
			brightness: [{ brightness: [
				K,
				Z,
				Y
			] }],
			contrast: [{ contrast: [
				K,
				Z,
				Y
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				xt,
				ht
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				K,
				Z,
				Y
			] }],
			"hue-rotate": [{ "hue-rotate": [
				K,
				Z,
				Y
			] }],
			invert: [{ invert: [
				"",
				K,
				Z,
				Y
			] }],
			saturate: [{ saturate: [
				K,
				Z,
				Y
			] }],
			sepia: [{ sepia: [
				"",
				K,
				Z,
				Y
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Z,
				Y
			] }],
			"backdrop-blur": [{ "backdrop-blur": oe() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				K,
				Z,
				Y
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				K,
				Z,
				Y
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				K,
				Z,
				Y
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				K,
				Z,
				Y
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				K,
				Z,
				Y
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				K,
				Z,
				Y
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				K,
				Z,
				Y
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				K,
				Z,
				Y
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": S() }],
			"border-spacing-x": [{ "border-spacing-x": S() }],
			"border-spacing-y": [{ "border-spacing-y": S() }],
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
				Z,
				Y
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				K,
				"initial",
				Z,
				Y
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Z,
				Y
			] }],
			delay: [{ delay: [
				K,
				Z,
				Y
			] }],
			animate: [{ animate: [
				"none",
				v,
				Z,
				Y
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Z,
				Y
			] }],
			"perspective-origin": [{ "perspective-origin": ee() }],
			rotate: [{ rotate: B() }],
			"rotate-x": [{ "rotate-x": B() }],
			"rotate-y": [{ "rotate-y": B() }],
			"rotate-z": [{ "rotate-z": B() }],
			scale: [{ scale: V() }],
			"scale-x": [{ "scale-x": V() }],
			"scale-y": [{ "scale-y": V() }],
			"scale-z": [{ "scale-z": V() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: H() }],
			"skew-x": [{ "skew-x": H() }],
			"skew-y": [{ "skew-y": H() }],
			transform: [{ transform: [
				Z,
				Y,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: ee() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: U() }],
			"translate-x": [{ "translate-x": U() }],
			"translate-y": [{ "translate-y": U() }],
			"translate-z": [{ "translate-z": U() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: N() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: N() }],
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
				Z,
				Y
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
			"scroll-m": [{ "scroll-m": S() }],
			"scroll-mx": [{ "scroll-mx": S() }],
			"scroll-my": [{ "scroll-my": S() }],
			"scroll-ms": [{ "scroll-ms": S() }],
			"scroll-me": [{ "scroll-me": S() }],
			"scroll-mbs": [{ "scroll-mbs": S() }],
			"scroll-mbe": [{ "scroll-mbe": S() }],
			"scroll-mt": [{ "scroll-mt": S() }],
			"scroll-mr": [{ "scroll-mr": S() }],
			"scroll-mb": [{ "scroll-mb": S() }],
			"scroll-ml": [{ "scroll-ml": S() }],
			"scroll-p": [{ "scroll-p": S() }],
			"scroll-px": [{ "scroll-px": S() }],
			"scroll-py": [{ "scroll-py": S() }],
			"scroll-ps": [{ "scroll-ps": S() }],
			"scroll-pe": [{ "scroll-pe": S() }],
			"scroll-pbs": [{ "scroll-pbs": S() }],
			"scroll-pbe": [{ "scroll-pbe": S() }],
			"scroll-pt": [{ "scroll-pt": S() }],
			"scroll-pr": [{ "scroll-pr": S() }],
			"scroll-pb": [{ "scroll-pb": S() }],
			"scroll-pl": [{ "scroll-pl": S() }],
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
				Z,
				Y
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				K,
				gt,
				X,
				ut
			] }],
			stroke: [{ stroke: ["none", ...N()] }],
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
function Mt(...e) {
	return jt(he(e));
}
//#endregion
//#region src/context/AgentraProvider.tsx
function Nt({ organizationId: e }) {
	let t = de(fe);
	return a(() => {
		t(e);
	}, [e, t]), null;
}
function Pt({ children: e, organizationId: t, className: n, theme: r = "light" }) {
	return /* @__PURE__ */ c("div", {
		className: Mt("agentra", r === "dark" && "dark", n),
		children: [/* @__PURE__ */ s(Nt, { organizationId: t }), e]
	});
}
//#endregion
//#region src/hook/useAgentra.ts
function Ft() {
	let e = ue(fe), t = de(pe);
	return {
		organizationId: e,
		openChat: () => t(!0)
	};
}
//#endregion
//#region src/components/ui/card.tsx
function It({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ s("div", {
		"data-slot": "card",
		"data-size": t,
		className: Mt("group/card flex flex-col gap-6 overflow-hidden rounded-xl bg-card py-6 text-sm text-card-foreground shadow-xs ring-1 ring-foreground/10 has-[>img:first-child]:pt-0 data-[size=sm]:gap-4 data-[size=sm]:py-4 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", e),
		...n
	});
}
function Lt({ className: e, ...t }) {
	return /* @__PURE__ */ s("div", {
		"data-slot": "card-content",
		className: Mt("px-6 group-data-[size=sm]/card:px-4", e),
		...t
	});
}
//#endregion
//#region src/components/chat/ChatWidget.tsx
function Rt() {
	let { organizationId: e } = Ft();
	return /* @__PURE__ */ s(It, {
		className: "w-87.5 rounded-2xl shadow-lg",
		children: /* @__PURE__ */ c(Lt, {
			className: "p-4",
			children: [/* @__PURE__ */ s("h2", {
				className: "text-lg font-semibold",
				children: "Agentra IA"
			}), /* @__PURE__ */ c("p", {
				className: "text-sm text-muted-foreground",
				children: ["Organização: ", e]
			})]
		})
	});
}
//#endregion
//#region src/components/chat/FloatingButton.tsx
function zt() {
	let { organizationId: e, openChat: t } = Ft();
	return /* @__PURE__ */ c("button", {
		onClick: t,
		children: ["Abrir chat da org ", e]
	});
}
//#endregion
export { Rt as AgentChatWidget, zt as AgentFloatingButton, Pt as AgentraProvider, Ft as useAgentra };
