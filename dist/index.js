import e, { createContext as t, useCallback as n, useContext as r, useDebugValue as i, useEffect as a, useReducer as o } from "react";
//#region \0rolldown/runtime.js
var s = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports), c = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
//#endregion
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
	let r = F(e), i = r[0], a = r[6], o = r[9], s = i.get(t);
	return s || (s = {
		d: /* @__PURE__ */ new Map(),
		p: /* @__PURE__ */ new Set(),
		n: 0
	}, i.set(t, s), (n = a.i) == null || n.call(a, t), o?.(e, t)), s;
}, ee = (e) => {
	let t = F(e), n = t[1], r = t[3], i = t[4], a = t[5], o = t[6], s = t[13], c = [], l = (e) => {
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
	let t = F(e), n = t[1], r = t[2], i = t[3], a = t[11], o = t[14], s = t[17], c = [], l = /* @__PURE__ */ new WeakSet(), u = /* @__PURE__ */ new WeakSet(), d = Array.from(i);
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
}, S = (e, t) => {
	var n, r;
	let i = F(e), a = i[1], o = i[2], s = i[3], c = i[6], h = i[7], g = i[11], _ = i[12], v = i[13], y = i[14], b = i[16], ee = i[17], x = i[20], S = i[26], C = i[28], w = g(e, t), T = C[0];
	if (d(w)) {
		if (a.has(t) && o.get(t) !== w.n || w.m === T) return w.m = T, w;
		let n = !1;
		for (let [t, r] of w.d) if (y(e, t).n !== r) {
			n = !0;
			break;
		}
		if (!n) return w.m = T, w;
	}
	let E = !0, D = new Set(w.d.keys()), O = /* @__PURE__ */ new Map(), k = () => {
		for (let e of D) O.has(e) || w.d.delete(e);
	}, A = () => {
		if (a.has(t)) {
			let n = !s.size;
			ee(e, t), n && (v(e), _(e));
		}
	}, j = (n) => {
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
			O.set(n, i.n), w.d.set(n, i.n), p(w.v) && m(t, w.v, i), a.has(t) && ((r = a.get(n)) == null || r.t.add(t)), E || A();
		}
	}, M, N, P = {
		get signal() {
			return M ||= new AbortController(), M.signal;
		},
		get setSelf() {
			return !N && u(t) && (N = (...n) => {
				if (!E) try {
					return b(e, t, ...n);
				} finally {
					v(e), _(e);
				}
			}), N;
		}
	}, I = w.n, te = o.get(t) === I;
	try {
		let r = h(e, t, j, P);
		if (x(e, t, r), p(r)) {
			S(e, r, () => M?.abort());
			let t = () => {
				k(), A();
			};
			r.then(t, t);
		} else k();
		return (n = c.r) == null || n.call(c, t), w.m = T, w;
	} catch (e) {
		return delete w.v, w.e = e, ++w.n, w.m = T, w;
	} finally {
		E = !1, w.n !== I && te && (o.set(t, w.n), s.add(t), (r = c.c) == null || r.call(c, t));
	}
}, C = (e, t) => {
	let n = F(e), r = n[1], i = n[2], a = n[11], o = [t];
	for (; o.length;) {
		let t = o.pop(), n = a(e, t);
		for (let s of h(t, n, r)) {
			let t = a(e, s);
			i.get(s) !== t.n && (i.set(s, t.n), o.push(s));
		}
	}
}, w = (e, t, ...n) => {
	let r = F(e), i = r[3], a = r[6], o = r[8], s = r[11], c = r[12], u = r[13], d = r[14], p = r[15], m = r[16], h = r[17], g = r[20], _ = r[28], v = !0, y = (t) => f(d(e, t)), b = (n, ...r) => {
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
}, T = (e, t) => {
	var n;
	let r = F(e), i = r[1], a = r[3], o = r[6], s = r[11], c = r[15], l = r[18], u = r[19], d = s(e, t), f = i.get(t);
	if (f) {
		for (let [r, i] of d.d) if (!f.d.has(r)) {
			let u = s(e, r);
			l(e, r).t.add(t), f.d.add(r), i !== u.n && (a.add(r), c(e, r), (n = o.c) == null || n.call(o, r));
		}
		for (let n of f.d) d.d.has(n) || (f.d.delete(n), u(e, n)?.t.delete(t));
	}
}, E = (e, t) => {
	var n;
	let r = F(e), i = r[1], a = r[4], o = r[6], s = r[10], c = r[11], l = r[12], d = r[13], f = r[14], p = r[16], m = r[18], h = c(e, t), g = i.get(t);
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
}, D = (e, t) => {
	var n;
	let r = F(e), i = r[1], a = r[5], o = r[6], s = r[11], c = r[19], l = s(e, t), u = i.get(t);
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
}, O = (e, t, n) => {
	let r = F(e), i = r[11], a = r[27], o = i(e, t), s = "v" in o, c = o.v;
	if (p(n)) for (let r of o.d.keys()) m(t, n, i(e, r));
	o.v = n, delete o.e, (!s || !Object.is(c, o.v)) && (++o.n, p(c) && a(e, c));
}, k = (e, t) => {
	let n = F(e)[14];
	return f(n(e, t));
}, A = (e, t, ...n) => {
	let r = F(e), i = r[3], a = r[12], o = r[13], s = r[16], c = i.size;
	try {
		return s(e, t, ...n);
	} finally {
		i.size !== c && (o(e), a(e));
	}
}, j = (e, t, n) => {
	let r = F(e), i = r[12], a = r[18], o = r[19], s = a(e, t).l;
	return s.add(n), i(e), () => {
		s.delete(n), o(e, t), i(e);
	};
}, M = (e, t, n) => {
	let r = F(e)[25], i = r.get(t);
	if (!i) {
		i = /* @__PURE__ */ new Set(), r.set(t, i);
		let e = () => r.delete(t);
		t.then(e, e);
	}
	i.add(n);
}, N = (e, t) => {
	F(e)[25].get(t)?.forEach((e) => e());
}, P = /* @__PURE__ */ new WeakMap(), F = (e) => P.get(e);
function I(e) {
	let t = F(e), n = t[24];
	return n ? n(t) : t;
}
function te(...e) {
	let t = {
		get(e) {
			let n = F(t)[21];
			return n(t, e);
		},
		set(e, ...n) {
			let r = F(t)[22];
			return r(t, e, ...n);
		},
		sub(e, n) {
			let r = F(t)[23];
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
		void 0,
		/* @__PURE__ */ new WeakMap(),
		M,
		N,
		[0]
	].map((t, n) => e[n] || t);
	return P.set(t, Object.freeze(n)), t;
}
//#endregion
//#region node_modules/jotai/esm/vanilla.mjs
var ne = 0;
function re(e, t) {
	let n = `atom${++ne}`, r = { toString() {
		return n;
	} };
	return typeof e == "function" ? r.read = e : (r.init = e, r.read = L, r.write = R), t && (r.write = t), r;
}
function L(e) {
	return e(this);
}
function R(e, t, n) {
	return t(this, typeof n == "function" ? n(e(this)) : n);
}
var ie;
function ae() {
	return ie ? ie() : te();
}
var z;
function oe() {
	return z ||= ae(), z;
}
//#endregion
//#region node_modules/jotai/esm/react.mjs
var se = t(void 0);
function B(e) {
	let t = r(se);
	return e?.store || t || oe();
}
var V = (e) => typeof e?.then == "function", H = (e) => {
	e.status || (e.status = "pending", e.then((t) => {
		e.status = "fulfilled", e.value = t;
	}, (t) => {
		e.status = "rejected", e.reason = t;
	}));
}, ce = e.use || ((e) => {
	if (e.status === "pending") throw e;
	if (e.status === "fulfilled") return e.value;
	throw e.status === "rejected" ? e.reason : (H(e), e);
}), le = /* @__PURE__ */ new WeakMap(), ue = (e, t, n) => {
	let r = I(e)[26], i = le.get(t);
	return i || (i = new Promise((a, o) => {
		let s = t, c = (e) => (t) => {
			s === e && a(t);
		}, l = (e) => (t) => {
			s === e && o(t);
		}, u = () => {
			try {
				let t = n();
				V(t) ? (le.set(t, i), s = t, t.then(c(t), l(t)), r(e, t, u)) : a(t);
			} catch (e) {
				o(e);
			}
		};
		t.then(c(t), l(t)), r(e, t, u);
	}), le.set(t, i)), i;
};
function de(t, n) {
	let { delay: r, unstable_promiseStatus: s = !e.use } = n || {}, c = B(n), [[l, u, d], f] = o((e) => {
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
				V(e) && H(ue(c, e, () => c.get(t)));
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
	]), i(p), V(p)) {
		let e = ue(c, p, () => c.get(t));
		return s && H(e), ce(e);
	}
	return p;
}
function fe(e, t) {
	let r = B(t);
	return n((...t) => r.set(e, ...t), [r, e]);
}
//#endregion
//#region src/atoms/agentra.ts
var pe = re(""), me = re(!1);
re([]);
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var he = /* @__PURE__ */ s(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), ge = /* @__PURE__ */ s(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === O ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case v: return "Fragment";
				case b: return "Profiler";
				case y: return "StrictMode";
				case C: return "Suspense";
				case w: return "SuspenseList";
				case D: return "Activity";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case _: return "Portal";
				case x: return e.displayName || "Context";
				case ee: return (e._context.displayName || "Context") + ".Consumer";
				case S:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
				case T: return n = e.displayName || null, n === null ? t(e.type) || "Memo" : n;
				case E:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === v) return "<>";
			if (typeof e == "object" && e && e.$$typeof === E) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			var e = k.A;
			return e === null ? null : e.getOwner();
		}
		function o() {
			return Error("react-stack-top-frame");
		}
		function s(e) {
			if (A.call(e, "key")) {
				var t = Object.getOwnPropertyDescriptor(e, "key").get;
				if (t && t.isReactWarning) return !1;
			}
			return e.key !== void 0;
		}
		function l(e, t) {
			function n() {
				N || (N = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
			}
			n.isReactWarning = !0, Object.defineProperty(e, "key", {
				get: n,
				configurable: !0
			});
		}
		function u() {
			var e = t(this.type);
			return P[e] || (P[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), e = this.props.ref, e === void 0 ? null : e;
		}
		function d(e, t, n, r, i, a) {
			var o = n.ref;
			return e = {
				$$typeof: g,
				type: e,
				key: t,
				props: n,
				_owner: r
			}, (o === void 0 ? null : o) === null ? Object.defineProperty(e, "ref", {
				enumerable: !1,
				value: null
			}) : Object.defineProperty(e, "ref", {
				enumerable: !1,
				get: u
			}), e._store = {}, Object.defineProperty(e._store, "validated", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: 0
			}), Object.defineProperty(e, "_debugInfo", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: null
			}), Object.defineProperty(e, "_debugStack", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: i
			}), Object.defineProperty(e, "_debugTask", {
				configurable: !1,
				enumerable: !1,
				writable: !0,
				value: a
			}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
		}
		function f(e, n, i, o, c, u) {
			var f = n.children;
			if (f !== void 0) if (o) if (j(f)) {
				for (o = 0; o < f.length; o++) p(f[o]);
				Object.freeze && Object.freeze(f);
			} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
			else p(f);
			if (A.call(n, "key")) {
				f = t(e);
				var m = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				o = 0 < m.length ? "{key: someKey, " + m.join(": ..., ") + ": ...}" : "{key: someKey}", te[f + o] || (m = 0 < m.length ? "{" + m.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", o, f, m, f), te[f + o] = !0);
			}
			if (f = null, i !== void 0 && (r(i), f = "" + i), s(n) && (r(n.key), f = "" + n.key), "key" in n) for (var h in i = {}, n) h !== "key" && (i[h] = n[h]);
			else i = n;
			return f && l(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), d(e, f, i, a(), c, u);
		}
		function p(e) {
			m(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === E && (e._payload.status === "fulfilled" ? m(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function m(e) {
			return typeof e == "object" && !!e && e.$$typeof === g;
		}
		var h = c("react"), g = Symbol.for("react.transitional.element"), _ = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), y = Symbol.for("react.strict_mode"), b = Symbol.for("react.profiler"), ee = Symbol.for("react.consumer"), x = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), D = Symbol.for("react.activity"), O = Symbol.for("react.client.reference"), k = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, A = Object.prototype.hasOwnProperty, j = Array.isArray, M = console.createTask ? console.createTask : function() {
			return null;
		};
		h = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var N, P = {}, F = h.react_stack_bottom_frame.bind(h, o)(), I = M(i(o)), te = {};
		e.Fragment = v, e.jsx = function(e, t, n) {
			var r = 1e4 > k.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !1, r ? Error("react-stack-top-frame") : F, r ? M(i(e)) : I);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > k.recentlyCreatedOwnerStacks++;
			return f(e, t, n, !0, r ? Error("react-stack-top-frame") : F, r ? M(i(e)) : I);
		};
	})();
})), U = (/* @__PURE__ */ s(((e, t) => {
	process.env.NODE_ENV === "production" ? t.exports = he() : t.exports = ge();
})))();
function _e({ organizationId: e }) {
	let t = fe(pe);
	return a(() => {
		t(e);
	}, [e, t]), null;
}
function ve({ children: e, organizationId: t }) {
	return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(_e, { organizationId: t }), e] });
}
//#endregion
//#region src/hook/useAgentra.ts
function ye() {
	let e = de(pe), t = fe(me);
	return {
		organizationId: e,
		openChat: () => t(!0)
	};
}
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function be(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = be(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function xe() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = be(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Se = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Ce = (e, t) => ({
	classGroupId: e,
	validator: t
}), we = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Te = "-", Ee = [], De = "arbitrary..", Oe = (e) => {
	let t = je(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Ae(e);
			let n = e.split(Te);
			return ke(n, n[0] === "" && n.length > 1 ? 1 : 0, t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Se(i, t) : t : i || Ee;
			}
			return n[e] || Ee;
		}
	};
}, ke = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = ke(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Te) : e.slice(t).join(Te), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Ae = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? De + r : void 0;
})(), je = (e) => {
	let { theme: t, classGroups: n } = e;
	return Me(n, t);
}, Me = (e, t) => {
	let n = we();
	for (let r in e) {
		let i = e[r];
		Ne(i, n, r, t);
	}
	return n;
}, Ne = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		Pe(i, t, n, r);
	}
}, Pe = (e, t, n, r) => {
	if (typeof e == "string") {
		Fe(e, t, n);
		return;
	}
	if (typeof e == "function") {
		Ie(e, t, n, r);
		return;
	}
	Le(e, t, n, r);
}, Fe = (e, t, n) => {
	let r = e === "" ? t : Re(t, e);
	r.classGroupId = n;
}, Ie = (e, t, n, r) => {
	if (ze(e)) {
		Ne(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(Ce(n, e));
}, Le = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Ne(o, Re(t, a), n, r);
	}
}, Re = (e, t) => {
	let n = e, r = t.split(Te), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = we(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, ze = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Be = (e) => {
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
}, Ve = "!", He = ":", Ue = [], We = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Ge = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === He) {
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
		s.endsWith(Ve) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Ve) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return We(t, l, c, u);
	};
	if (t) {
		let e = t + He, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : We(Ue, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Ke = (e) => {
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
}, qe = (e) => ({
	cache: Be(e.cacheSize),
	parseClassName: Ge(e),
	sortModifiers: Ke(e),
	...Oe(e)
}), Je = /\s+/, Ye = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(Je), c = "";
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
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + Ve : g, v = _ + h;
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
}, Xe = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = Ze(n)) && (i && (i += " "), i += r);
	return i;
}, Ze = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = Ze(e[r])) && (n && (n += " "), n += t);
	return n;
}, Qe = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = qe(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = Ye(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(Xe(...e));
}, $e = [], W = (e) => {
	let t = (t) => t[e] || $e;
	return t.isThemeGetter = !0, t;
}, et = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, tt = /^\((?:(\w[\w-]*):)?(.+)\)$/i, nt = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, rt = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, it = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, at = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, ot = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, st = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, G = (e) => nt.test(e), K = (e) => !!e && !Number.isNaN(Number(e)), q = (e) => !!e && Number.isInteger(Number(e)), ct = (e) => e.endsWith("%") && K(e.slice(0, -1)), J = (e) => rt.test(e), lt = () => !0, ut = (e) => it.test(e) && !at.test(e), dt = () => !1, ft = (e) => ot.test(e), pt = (e) => st.test(e), mt = (e) => !Y(e) && !Z(e), ht = (e) => Q(e, jt, dt), Y = (e) => et.test(e), X = (e) => Q(e, Mt, ut), gt = (e) => Q(e, Nt, K), _t = (e) => Q(e, Ft, lt), vt = (e) => Q(e, Pt, dt), yt = (e) => Q(e, kt, dt), bt = (e) => Q(e, At, pt), xt = (e) => Q(e, It, ft), Z = (e) => tt.test(e), St = (e) => $(e, Mt), Ct = (e) => $(e, Pt), wt = (e) => $(e, kt), Tt = (e) => $(e, jt), Et = (e) => $(e, At), Dt = (e) => $(e, It, !0), Ot = (e) => $(e, Ft, !0), Q = (e, t, n) => {
	let r = et.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, $ = (e, t, n = !1) => {
	let r = tt.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, kt = (e) => e === "position" || e === "percentage", At = (e) => e === "image" || e === "url", jt = (e) => e === "length" || e === "size" || e === "bg-size", Mt = (e) => e === "length", Nt = (e) => e === "number", Pt = (e) => e === "family-name", Ft = (e) => e === "number" || e === "weight", It = (e) => e === "shadow", Lt = /* @__PURE__ */ Qe(() => {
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
	], S = () => [
		"auto",
		"contain",
		"none"
	], C = () => [
		Z,
		Y,
		c
	], w = () => [
		G,
		"full",
		"auto",
		...C()
	], T = () => [
		q,
		"none",
		"subgrid",
		Z,
		Y
	], E = () => [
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
	], D = () => [
		q,
		"auto",
		Z,
		Y
	], O = () => [
		"auto",
		"min",
		"max",
		"fr",
		Z,
		Y
	], k = () => [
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
	], A = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], j = () => ["auto", ...C()], M = () => [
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
		...C()
	], N = () => [
		G,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...C()
	], P = () => [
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
		...C()
	], F = () => [
		e,
		Z,
		Y
	], I = () => [
		...b(),
		wt,
		yt,
		{ position: [Z, Y] }
	], te = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ne = () => [
		"auto",
		"cover",
		"contain",
		Tt,
		ht,
		{ size: [Z, Y] }
	], re = () => [
		ct,
		St,
		X
	], L = () => [
		"",
		"none",
		"full",
		l,
		Z,
		Y
	], R = () => [
		"",
		K,
		St,
		X
	], ie = () => [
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
		ct,
		wt,
		yt
	], oe = () => [
		"",
		"none",
		m,
		Z,
		Y
	], se = () => [
		"none",
		K,
		Z,
		Y
	], B = () => [
		"none",
		K,
		Z,
		Y
	], V = () => [
		K,
		Z,
		Y
	], H = () => [
		G,
		"full",
		...C()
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
			color: [lt],
			container: [J],
			"drop-shadow": [J],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [mt],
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
			overscroll: [{ overscroll: S() }],
			"overscroll-x": [{ "overscroll-x": S() }],
			"overscroll-y": [{ "overscroll-y": S() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: w() }],
			"inset-x": [{ "inset-x": w() }],
			"inset-y": [{ "inset-y": w() }],
			start: [{
				"inset-s": w(),
				start: w()
			}],
			end: [{
				"inset-e": w(),
				end: w()
			}],
			"inset-bs": [{ "inset-bs": w() }],
			"inset-be": [{ "inset-be": w() }],
			top: [{ top: w() }],
			right: [{ right: w() }],
			bottom: [{ bottom: w() }],
			left: [{ left: w() }],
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
				...C()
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
			"grid-cols": [{ "grid-cols": T() }],
			"col-start-end": [{ col: E() }],
			"col-start": [{ "col-start": D() }],
			"col-end": [{ "col-end": D() }],
			"grid-rows": [{ "grid-rows": T() }],
			"row-start-end": [{ row: E() }],
			"row-start": [{ "row-start": D() }],
			"row-end": [{ "row-end": D() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": O() }],
			"auto-rows": [{ "auto-rows": O() }],
			gap: [{ gap: C() }],
			"gap-x": [{ "gap-x": C() }],
			"gap-y": [{ "gap-y": C() }],
			"justify-content": [{ justify: [...k(), "normal"] }],
			"justify-items": [{ "justify-items": [...A(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...A()] }],
			"align-content": [{ content: ["normal", ...k()] }],
			"align-items": [{ items: [...A(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...A(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": k() }],
			"place-items": [{ "place-items": [...A(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...A()] }],
			p: [{ p: C() }],
			px: [{ px: C() }],
			py: [{ py: C() }],
			ps: [{ ps: C() }],
			pe: [{ pe: C() }],
			pbs: [{ pbs: C() }],
			pbe: [{ pbe: C() }],
			pt: [{ pt: C() }],
			pr: [{ pr: C() }],
			pb: [{ pb: C() }],
			pl: [{ pl: C() }],
			m: [{ m: j() }],
			mx: [{ mx: j() }],
			my: [{ my: j() }],
			ms: [{ ms: j() }],
			me: [{ me: j() }],
			mbs: [{ mbs: j() }],
			mbe: [{ mbe: j() }],
			mt: [{ mt: j() }],
			mr: [{ mr: j() }],
			mb: [{ mb: j() }],
			ml: [{ ml: j() }],
			"space-x": [{ "space-x": C() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": C() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: M() }],
			"inline-size": [{ inline: ["auto", ...N()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...N()] }],
			"max-inline-size": [{ "max-inline": ["none", ...N()] }],
			"block-size": [{ block: ["auto", ...P()] }],
			"min-block-size": [{ "min-block": ["auto", ...P()] }],
			"max-block-size": [{ "max-block": ["none", ...P()] }],
			w: [{ w: [
				s,
				"screen",
				...M()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...M()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...M()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...M()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...M()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...M()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				St,
				X
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Ot,
				_t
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
				ct,
				Y
			] }],
			"font-family": [{ font: [
				Ct,
				vt,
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
				gt
			] }],
			leading: [{ leading: [a, ...C()] }],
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
			"placeholder-color": [{ placeholder: F() }],
			"text-color": [{ text: F() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ie(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				K,
				"from-font",
				"auto",
				Z,
				X
			] }],
			"text-decoration-color": [{ decoration: F() }],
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
			indent: [{ indent: C() }],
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
			"bg-position": [{ bg: I() }],
			"bg-repeat": [{ bg: te() }],
			"bg-size": [{ bg: ne() }],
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
				Et,
				bt
			] }],
			"bg-color": [{ bg: F() }],
			"gradient-from-pos": [{ from: re() }],
			"gradient-via-pos": [{ via: re() }],
			"gradient-to-pos": [{ to: re() }],
			"gradient-from": [{ from: F() }],
			"gradient-via": [{ via: F() }],
			"gradient-to": [{ to: F() }],
			rounded: [{ rounded: L() }],
			"rounded-s": [{ "rounded-s": L() }],
			"rounded-e": [{ "rounded-e": L() }],
			"rounded-t": [{ "rounded-t": L() }],
			"rounded-r": [{ "rounded-r": L() }],
			"rounded-b": [{ "rounded-b": L() }],
			"rounded-l": [{ "rounded-l": L() }],
			"rounded-ss": [{ "rounded-ss": L() }],
			"rounded-se": [{ "rounded-se": L() }],
			"rounded-ee": [{ "rounded-ee": L() }],
			"rounded-es": [{ "rounded-es": L() }],
			"rounded-tl": [{ "rounded-tl": L() }],
			"rounded-tr": [{ "rounded-tr": L() }],
			"rounded-br": [{ "rounded-br": L() }],
			"rounded-bl": [{ "rounded-bl": L() }],
			"border-w": [{ border: R() }],
			"border-w-x": [{ "border-x": R() }],
			"border-w-y": [{ "border-y": R() }],
			"border-w-s": [{ "border-s": R() }],
			"border-w-e": [{ "border-e": R() }],
			"border-w-bs": [{ "border-bs": R() }],
			"border-w-be": [{ "border-be": R() }],
			"border-w-t": [{ "border-t": R() }],
			"border-w-r": [{ "border-r": R() }],
			"border-w-b": [{ "border-b": R() }],
			"border-w-l": [{ "border-l": R() }],
			"divide-x": [{ "divide-x": R() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": R() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ie(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ie(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: F() }],
			"border-color-x": [{ "border-x": F() }],
			"border-color-y": [{ "border-y": F() }],
			"border-color-s": [{ "border-s": F() }],
			"border-color-e": [{ "border-e": F() }],
			"border-color-bs": [{ "border-bs": F() }],
			"border-color-be": [{ "border-be": F() }],
			"border-color-t": [{ "border-t": F() }],
			"border-color-r": [{ "border-r": F() }],
			"border-color-b": [{ "border-b": F() }],
			"border-color-l": [{ "border-l": F() }],
			"divide-color": [{ divide: F() }],
			"outline-style": [{ outline: [
				...ie(),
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
				St,
				X
			] }],
			"outline-color": [{ outline: F() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Dt,
				xt
			] }],
			"shadow-color": [{ shadow: F() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Dt,
				xt
			] }],
			"inset-shadow-color": [{ "inset-shadow": F() }],
			"ring-w": [{ ring: R() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: F() }],
			"ring-offset-w": [{ "ring-offset": [K, X] }],
			"ring-offset-color": [{ "ring-offset": F() }],
			"inset-ring-w": [{ "inset-ring": R() }],
			"inset-ring-color": [{ "inset-ring": F() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Dt,
				xt
			] }],
			"text-shadow-color": [{ "text-shadow": F() }],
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
			"mask-image-linear-from-color": [{ "mask-linear-from": F() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": F() }],
			"mask-image-t-from-pos": [{ "mask-t-from": z() }],
			"mask-image-t-to-pos": [{ "mask-t-to": z() }],
			"mask-image-t-from-color": [{ "mask-t-from": F() }],
			"mask-image-t-to-color": [{ "mask-t-to": F() }],
			"mask-image-r-from-pos": [{ "mask-r-from": z() }],
			"mask-image-r-to-pos": [{ "mask-r-to": z() }],
			"mask-image-r-from-color": [{ "mask-r-from": F() }],
			"mask-image-r-to-color": [{ "mask-r-to": F() }],
			"mask-image-b-from-pos": [{ "mask-b-from": z() }],
			"mask-image-b-to-pos": [{ "mask-b-to": z() }],
			"mask-image-b-from-color": [{ "mask-b-from": F() }],
			"mask-image-b-to-color": [{ "mask-b-to": F() }],
			"mask-image-l-from-pos": [{ "mask-l-from": z() }],
			"mask-image-l-to-pos": [{ "mask-l-to": z() }],
			"mask-image-l-from-color": [{ "mask-l-from": F() }],
			"mask-image-l-to-color": [{ "mask-l-to": F() }],
			"mask-image-x-from-pos": [{ "mask-x-from": z() }],
			"mask-image-x-to-pos": [{ "mask-x-to": z() }],
			"mask-image-x-from-color": [{ "mask-x-from": F() }],
			"mask-image-x-to-color": [{ "mask-x-to": F() }],
			"mask-image-y-from-pos": [{ "mask-y-from": z() }],
			"mask-image-y-to-pos": [{ "mask-y-to": z() }],
			"mask-image-y-from-color": [{ "mask-y-from": F() }],
			"mask-image-y-to-color": [{ "mask-y-to": F() }],
			"mask-image-radial": [{ "mask-radial": [Z, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": z() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": z() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": F() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": F() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [K] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": z() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": z() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": F() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": F() }],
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
			"mask-position": [{ mask: I() }],
			"mask-repeat": [{ mask: te() }],
			"mask-size": [{ mask: ne() }],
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
				Dt,
				xt
			] }],
			"drop-shadow-color": [{ "drop-shadow": F() }],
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
			"border-spacing": [{ "border-spacing": C() }],
			"border-spacing-x": [{ "border-spacing-x": C() }],
			"border-spacing-y": [{ "border-spacing-y": C() }],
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
			rotate: [{ rotate: se() }],
			"rotate-x": [{ "rotate-x": se() }],
			"rotate-y": [{ "rotate-y": se() }],
			"rotate-z": [{ "rotate-z": se() }],
			scale: [{ scale: B() }],
			"scale-x": [{ "scale-x": B() }],
			"scale-y": [{ "scale-y": B() }],
			"scale-z": [{ "scale-z": B() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: V() }],
			"skew-x": [{ "skew-x": V() }],
			"skew-y": [{ "skew-y": V() }],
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
			translate: [{ translate: H() }],
			"translate-x": [{ "translate-x": H() }],
			"translate-y": [{ "translate-y": H() }],
			"translate-z": [{ "translate-z": H() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: F() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: F() }],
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
			"scroll-m": [{ "scroll-m": C() }],
			"scroll-mx": [{ "scroll-mx": C() }],
			"scroll-my": [{ "scroll-my": C() }],
			"scroll-ms": [{ "scroll-ms": C() }],
			"scroll-me": [{ "scroll-me": C() }],
			"scroll-mbs": [{ "scroll-mbs": C() }],
			"scroll-mbe": [{ "scroll-mbe": C() }],
			"scroll-mt": [{ "scroll-mt": C() }],
			"scroll-mr": [{ "scroll-mr": C() }],
			"scroll-mb": [{ "scroll-mb": C() }],
			"scroll-ml": [{ "scroll-ml": C() }],
			"scroll-p": [{ "scroll-p": C() }],
			"scroll-px": [{ "scroll-px": C() }],
			"scroll-py": [{ "scroll-py": C() }],
			"scroll-ps": [{ "scroll-ps": C() }],
			"scroll-pe": [{ "scroll-pe": C() }],
			"scroll-pbs": [{ "scroll-pbs": C() }],
			"scroll-pbe": [{ "scroll-pbe": C() }],
			"scroll-pt": [{ "scroll-pt": C() }],
			"scroll-pr": [{ "scroll-pr": C() }],
			"scroll-pb": [{ "scroll-pb": C() }],
			"scroll-pl": [{ "scroll-pl": C() }],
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
			fill: [{ fill: ["none", ...F()] }],
			"stroke-w": [{ stroke: [
				K,
				St,
				X,
				gt
			] }],
			stroke: [{ stroke: ["none", ...F()] }],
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
function Rt(...e) {
	return Lt(xe(e));
}
//#endregion
//#region src/components/ui/card.tsx
function zt({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ (0, U.jsx)("div", {
		"data-slot": "card",
		"data-size": t,
		className: Rt("group/card flex flex-col gap-6 overflow-hidden rounded-xl bg-card py-6 text-sm text-card-foreground shadow-xs ring-1 ring-foreground/10 has-[>img:first-child]:pt-0 data-[size=sm]:gap-4 data-[size=sm]:py-4 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", e),
		...n
	});
}
function Bt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, U.jsx)("div", {
		"data-slot": "card-content",
		className: Rt("px-6 group-data-[size=sm]/card:px-4", e),
		...t
	});
}
//#endregion
//#region src/components/chat/ChatWidget.tsx
function Vt() {
	let { organizationId: e } = ye();
	return /* @__PURE__ */ (0, U.jsx)(zt, {
		className: "w-87.5 rounded-2xl shadow-lg",
		children: /* @__PURE__ */ (0, U.jsxs)(Bt, {
			className: "p-4",
			children: [/* @__PURE__ */ (0, U.jsx)("h2", {
				className: "text-lg font-semibold",
				children: "Agentra IA"
			}), /* @__PURE__ */ (0, U.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: ["Organização: ", e]
			})]
		})
	});
}
//#endregion
//#region src/components/chat/FloatingButton.tsx
function Ht() {
	let { organizationId: e, openChat: t } = ye();
	return /* @__PURE__ */ (0, U.jsxs)("button", {
		onClick: t,
		children: ["Abrir chat da org ", e]
	});
}
//#endregion
export { Vt as AgentChatWidget, Ht as AgentFloatingButton, ve as AgentraProvider, ye as useAgentra };
