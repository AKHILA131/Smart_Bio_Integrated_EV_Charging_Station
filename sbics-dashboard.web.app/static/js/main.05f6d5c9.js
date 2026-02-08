/*! For license information please see main.05f6d5c9.js.LICENSE.txt */
( () => {
    "use strict";
    var e = {
        4: (e, t, n) => {
            var r = n(853)
              , l = n(43)
              , i = n(950);
            function a(e) {
                var t = "https://react.dev/errors/" + e;
                if (1 < arguments.length) {
                    t += "?args[]=" + encodeURIComponent(arguments[1]);
                    for (var n = 2; n < arguments.length; n++)
                        t += "&args[]=" + encodeURIComponent(arguments[n])
                }
                return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
            }
            function o(e) {
                return !(!e || 1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
            }
            function s(e) {
                var t = e
                  , n = e;
                if (e.alternate)
                    for (; t.return; )
                        t = t.return;
                else {
                    e = t;
                    do {
                        0 !== (4098 & (t = e).flags) && (n = t.return),
                        e = t.return
                    } while (e)
                }
                return 3 === t.tag ? n : null
            }
            function u(e) {
                if (13 === e.tag) {
                    var t = e.memoizedState;
                    if (null === t && (null !== (e = e.alternate) && (t = e.memoizedState)),
                    null !== t)
                        return t.dehydrated
                }
                return null
            }
            function c(e) {
                if (s(e) !== e)
                    throw Error(a(188))
            }
            function d(e) {
                var t = e.tag;
                if (5 === t || 26 === t || 27 === t || 6 === t)
                    return e;
                for (e = e.child; null !== e; ) {
                    if (null !== (t = d(e)))
                        return t;
                    e = e.sibling
                }
                return null
            }
            var f = Object.assign
              , p = Symbol.for("react.element")
              , h = Symbol.for("react.transitional.element")
              , m = Symbol.for("react.portal")
              , g = Symbol.for("react.fragment")
              , y = Symbol.for("react.strict_mode")
              , v = Symbol.for("react.profiler")
              , b = Symbol.for("react.provider")
              , x = Symbol.for("react.consumer")
              , w = Symbol.for("react.context")
              , S = Symbol.for("react.forward_ref")
              , k = Symbol.for("react.suspense")
              , C = Symbol.for("react.suspense_list")
              , j = Symbol.for("react.memo")
              , E = Symbol.for("react.lazy");
            Symbol.for("react.scope");
            var z = Symbol.for("react.activity");
            Symbol.for("react.legacy_hidden"),
            Symbol.for("react.tracing_marker");
            var P = Symbol.for("react.memo_cache_sentinel");
            Symbol.for("react.view_transition");
            var _ = Symbol.iterator;
            function T(e) {
                return null === e || "object" !== typeof e ? null : "function" === typeof (e = _ && e[_] || e["@@iterator"]) ? e : null
            }
            var N = Symbol.for("react.client.reference");
            function M(e) {
                if (null == e)
                    return null;
                if ("function" === typeof e)
                    return e.$$typeof === N ? null : e.displayName || e.name || null;
                if ("string" === typeof e)
                    return e;
                switch (e) {
                case g:
                    return "Fragment";
                case v:
                    return "Profiler";
                case y:
                    return "StrictMode";
                case k:
                    return "Suspense";
                case C:
                    return "SuspenseList";
                case z:
                    return "Activity"
                }
                if ("object" === typeof e)
                    switch (e.$$typeof) {
                    case m:
                        return "Portal";
                    case w:
                        return (e.displayName || "Context") + ".Provider";
                    case x:
                        return (e._context.displayName || "Context") + ".Consumer";
                    case S:
                        var t = e.render;
                        return (e = e.displayName) || (e = "" !== (e = t.displayName || t.name || "") ? "ForwardRef(" + e + ")" : "ForwardRef"),
                        e;
                    case j:
                        return null !== (t = e.displayName || null) ? t : M(e.type) || "Memo";
                    case E:
                        t = e._payload,
                        e = e._init;
                        try {
                            return M(e(t))
                        } catch (n) {}
                    }
                return null
            }
            var W = Array.isArray
              , L = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
              , R = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
              , O = {
                pending: !1,
                data: null,
                method: null,
                action: null
            }
              , A = []
              , D = -1;
            function F(e) {
                return {
                    current: e
                }
            }
            function I(e) {
                0 > D || (e.current = A[D],
                A[D] = null,
                D--)
            }
            function V(e, t) {
                D++,
                A[D] = e.current,
                e.current = t
            }
            var H = F(null)
              , U = F(null)
              , B = F(null)
              , $ = F(null);
            function q(e, t) {
                switch (V(B, t),
                V(U, e),
                V(H, null),
                t.nodeType) {
                case 9:
                case 11:
                    e = (e = t.documentElement) && (e = e.namespaceURI) ? ld(e) : 0;
                    break;
                default:
                    if (e = t.tagName,
                    t = t.namespaceURI)
                        e = id(t = ld(t), e);
                    else
                        switch (e) {
                        case "svg":
                            e = 1;
                            break;
                        case "math":
                            e = 2;
                            break;
                        default:
                            e = 0
                        }
                }
                I(H),
                V(H, e)
            }
            function Q() {
                I(H),
                I(U),
                I(B)
            }
            function G(e) {
                null !== e.memoizedState && V($, e);
                var t = H.current
                  , n = id(t, e.type);
                t !== n && (V(U, e),
                V(H, n))
            }
            function Y(e) {
                U.current === e && (I(H),
                I(U)),
                $.current === e && (I($),
                Gd._currentValue = O)
            }
            var K = Object.prototype.hasOwnProperty
              , X = r.unstable_scheduleCallback
              , Z = r.unstable_cancelCallback
              , J = r.unstable_shouldYield
              , ee = r.unstable_requestPaint
              , te = r.unstable_now
              , ne = r.unstable_getCurrentPriorityLevel
              , re = r.unstable_ImmediatePriority
              , le = r.unstable_UserBlockingPriority
              , ie = r.unstable_NormalPriority
              , ae = r.unstable_LowPriority
              , oe = r.unstable_IdlePriority
              , se = r.log
              , ue = r.unstable_setDisableYieldValue
              , ce = null
              , de = null;
            function fe(e) {
                if ("function" === typeof se && ue(e),
                de && "function" === typeof de.setStrictMode)
                    try {
                        de.setStrictMode(ce, e)
                    } catch (t) {}
            }
            var pe = Math.clz32 ? Math.clz32 : function(e) {
                return 0 === (e >>>= 0) ? 32 : 31 - (he(e) / me | 0) | 0
            }
              , he = Math.log
              , me = Math.LN2;
            var ge = 256
              , ye = 4194304;
            function ve(e) {
                var t = 42 & e;
                if (0 !== t)
                    return t;
                switch (e & -e) {
                case 1:
                    return 1;
                case 2:
                    return 2;
                case 4:
                    return 4;
                case 8:
                    return 8;
                case 16:
                    return 16;
                case 32:
                    return 32;
                case 64:
                    return 64;
                case 128:
                    return 128;
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return 4194048 & e;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return 62914560 & e;
                case 67108864:
                    return 67108864;
                case 134217728:
                    return 134217728;
                case 268435456:
                    return 268435456;
                case 536870912:
                    return 536870912;
                case 1073741824:
                    return 0;
                default:
                    return e
                }
            }
            function be(e, t, n) {
                var r = e.pendingLanes;
                if (0 === r)
                    return 0;
                var l = 0
                  , i = e.suspendedLanes
                  , a = e.pingedLanes;
                e = e.warmLanes;
                var o = 134217727 & r;
                return 0 !== o ? 0 !== (r = o & ~i) ? l = ve(r) : 0 !== (a &= o) ? l = ve(a) : n || 0 !== (n = o & ~e) && (l = ve(n)) : 0 !== (o = r & ~i) ? l = ve(o) : 0 !== a ? l = ve(a) : n || 0 !== (n = r & ~e) && (l = ve(n)),
                0 === l ? 0 : 0 !== t && t !== l && 0 === (t & i) && ((i = l & -l) >= (n = t & -t) || 32 === i && 0 !== (4194048 & n)) ? t : l
            }
            function xe(e, t) {
                return 0 === (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t)
            }
            function we(e, t) {
                switch (e) {
                case 1:
                case 2:
                case 4:
                case 8:
                case 64:
                    return t + 250;
                case 16:
                case 32:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return t + 5e3;
                default:
                    return -1
                }
            }
            function Se() {
                var e = ge;
                return 0 === (4194048 & (ge <<= 1)) && (ge = 256),
                e
            }
            function ke() {
                var e = ye;
                return 0 === (62914560 & (ye <<= 1)) && (ye = 4194304),
                e
            }
            function Ce(e) {
                for (var t = [], n = 0; 31 > n; n++)
                    t.push(e);
                return t
            }
            function je(e, t) {
                e.pendingLanes |= t,
                268435456 !== t && (e.suspendedLanes = 0,
                e.pingedLanes = 0,
                e.warmLanes = 0)
            }
            function Ee(e, t, n) {
                e.pendingLanes |= t,
                e.suspendedLanes &= ~t;
                var r = 31 - pe(t);
                e.entangledLanes |= t,
                e.entanglements[r] = 1073741824 | e.entanglements[r] | 4194090 & n
            }
            function ze(e, t) {
                var n = e.entangledLanes |= t;
                for (e = e.entanglements; n; ) {
                    var r = 31 - pe(n)
                      , l = 1 << r;
                    l & t | e[r] & t && (e[r] |= t),
                    n &= ~l
                }
            }
            function Pe(e) {
                switch (e) {
                case 2:
                    e = 1;
                    break;
                case 8:
                    e = 4;
                    break;
                case 32:
                    e = 16;
                    break;
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    e = 128;
                    break;
                case 268435456:
                    e = 134217728;
                    break;
                default:
                    e = 0
                }
                return e
            }
            function _e(e) {
                return 2 < (e &= -e) ? 8 < e ? 0 !== (134217727 & e) ? 32 : 268435456 : 8 : 2
            }
            function Te() {
                var e = R.p;
                return 0 !== e ? e : void 0 === (e = window.event) ? 32 : cf(e.type)
            }
            var Ne = Math.random().toString(36).slice(2)
              , Me = "__reactFiber$" + Ne
              , We = "__reactProps$" + Ne
              , Le = "__reactContainer$" + Ne
              , Re = "__reactEvents$" + Ne
              , Oe = "__reactListeners$" + Ne
              , Ae = "__reactHandles$" + Ne
              , De = "__reactResources$" + Ne
              , Fe = "__reactMarker$" + Ne;
            function Ie(e) {
                delete e[Me],
                delete e[We],
                delete e[Re],
                delete e[Oe],
                delete e[Ae]
            }
            function Ve(e) {
                var t = e[Me];
                if (t)
                    return t;
                for (var n = e.parentNode; n; ) {
                    if (t = n[Le] || n[Me]) {
                        if (n = t.alternate,
                        null !== t.child || null !== n && null !== n.child)
                            for (e = bd(e); null !== e; ) {
                                if (n = e[Me])
                                    return n;
                                e = bd(e)
                            }
                        return t
                    }
                    n = (e = n).parentNode
                }
                return null
            }
            function He(e) {
                if (e = e[Me] || e[Le]) {
                    var t = e.tag;
                    if (5 === t || 6 === t || 13 === t || 26 === t || 27 === t || 3 === t)
                        return e
                }
                return null
            }
            function Ue(e) {
                var t = e.tag;
                if (5 === t || 26 === t || 27 === t || 6 === t)
                    return e.stateNode;
                throw Error(a(33))
            }
            function Be(e) {
                var t = e[De];
                return t || (t = e[De] = {
                    hoistableStyles: new Map,
                    hoistableScripts: new Map
                }),
                t
            }
            function $e(e) {
                e[Fe] = !0
            }
            var qe = new Set
              , Qe = {};
            function Ge(e, t) {
                Ye(e, t),
                Ye(e + "Capture", t)
            }
            function Ye(e, t) {
                for (Qe[e] = t,
                e = 0; e < t.length; e++)
                    qe.add(t[e])
            }
            var Ke, Xe, Ze = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Je = {}, et = {};
            function tt(e, t, n) {
                if (l = t,
                K.call(et, l) || !K.call(Je, l) && (Ze.test(l) ? et[l] = !0 : (Je[l] = !0,
                0)))
                    if (null === n)
                        e.removeAttribute(t);
                    else {
                        switch (typeof n) {
                        case "undefined":
                        case "function":
                        case "symbol":
                            return void e.removeAttribute(t);
                        case "boolean":
                            var r = t.toLowerCase().slice(0, 5);
                            if ("data-" !== r && "aria-" !== r)
                                return void e.removeAttribute(t)
                        }
                        e.setAttribute(t, "" + n)
                    }
                var l
            }
            function nt(e, t, n) {
                if (null === n)
                    e.removeAttribute(t);
                else {
                    switch (typeof n) {
                    case "undefined":
                    case "function":
                    case "symbol":
                    case "boolean":
                        return void e.removeAttribute(t)
                    }
                    e.setAttribute(t, "" + n)
                }
            }
            function rt(e, t, n, r) {
                if (null === r)
                    e.removeAttribute(n);
                else {
                    switch (typeof r) {
                    case "undefined":
                    case "function":
                    case "symbol":
                    case "boolean":
                        return void e.removeAttribute(n)
                    }
                    e.setAttributeNS(t, n, "" + r)
                }
            }
            function lt(e) {
                if (void 0 === Ke)
                    try {
                        throw Error()
                    } catch (n) {
                        var t = n.stack.trim().match(/\n( *(at )?)/);
                        Ke = t && t[1] || "",
                        Xe = -1 < n.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
                    }
                return "\n" + Ke + e + Xe
            }
            var it = !1;
            function at(e, t) {
                if (!e || it)
                    return "";
                it = !0;
                var n = Error.prepareStackTrace;
                Error.prepareStackTrace = void 0;
                try {
                    var r = {
                        DetermineComponentFrameRoot: function() {
                            try {
                                if (t) {
                                    var n = function() {
                                        throw Error()
                                    };
                                    if (Object.defineProperty(n.prototype, "props", {
                                        set: function() {
                                            throw Error()
                                        }
                                    }),
                                    "object" === typeof Reflect && Reflect.construct) {
                                        try {
                                            Reflect.construct(n, [])
                                        } catch (l) {
                                            var r = l
                                        }
                                        Reflect.construct(e, [], n)
                                    } else {
                                        try {
                                            n.call()
                                        } catch (i) {
                                            r = i
                                        }
                                        e.call(n.prototype)
                                    }
                                } else {
                                    try {
                                        throw Error()
                                    } catch (a) {
                                        r = a
                                    }
                                    (n = e()) && "function" === typeof n.catch && n.catch(function() {})
                                }
                            } catch (o) {
                                if (o && r && "string" === typeof o.stack)
                                    return [o.stack, r.stack]
                            }
                            return [null, null]
                        }
                    };
                    r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
                    var l = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
                    l && l.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
                        value: "DetermineComponentFrameRoot"
                    });
                    var i = r.DetermineComponentFrameRoot()
                      , a = i[0]
                      , o = i[1];
                    if (a && o) {
                        var s = a.split("\n")
                          , u = o.split("\n");
                        for (l = r = 0; r < s.length && !s[r].includes("DetermineComponentFrameRoot"); )
                            r++;
                        for (; l < u.length && !u[l].includes("DetermineComponentFrameRoot"); )
                            l++;
                        if (r === s.length || l === u.length)
                            for (r = s.length - 1,
                            l = u.length - 1; 1 <= r && 0 <= l && s[r] !== u[l]; )
                                l--;
                        for (; 1 <= r && 0 <= l; r--,
                        l--)
                            if (s[r] !== u[l]) {
                                if (1 !== r || 1 !== l)
                                    do {
                                        if (r--,
                                        0 > --l || s[r] !== u[l]) {
                                            var c = "\n" + s[r].replace(" at new ", " at ");
                                            return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)),
                                            c
                                        }
                                    } while (1 <= r && 0 <= l);
                                break
                            }
                    }
                } finally {
                    it = !1,
                    Error.prepareStackTrace = n
                }
                return (n = e ? e.displayName || e.name : "") ? lt(n) : ""
            }
            function ot(e) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    return lt(e.type);
                case 16:
                    return lt("Lazy");
                case 13:
                    return lt("Suspense");
                case 19:
                    return lt("SuspenseList");
                case 0:
                case 15:
                    return at(e.type, !1);
                case 11:
                    return at(e.type.render, !1);
                case 1:
                    return at(e.type, !0);
                case 31:
                    return lt("Activity");
                default:
                    return ""
                }
            }
            function st(e) {
                try {
                    var t = "";
                    do {
                        t += ot(e),
                        e = e.return
                    } while (e);
                    return t
                } catch (n) {
                    return "\nError generating stack: " + n.message + "\n" + n.stack
                }
            }
            function ut(e) {
                switch (typeof e) {
                case "bigint":
                case "boolean":
                case "number":
                case "string":
                case "undefined":
                case "object":
                    return e;
                default:
                    return ""
                }
            }
            function ct(e) {
                var t = e.type;
                return (e = e.nodeName) && "input" === e.toLowerCase() && ("checkbox" === t || "radio" === t)
            }
            function dt(e) {
                e._valueTracker || (e._valueTracker = function(e) {
                    var t = ct(e) ? "checked" : "value"
                      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
                      , r = "" + e[t];
                    if (!e.hasOwnProperty(t) && "undefined" !== typeof n && "function" === typeof n.get && "function" === typeof n.set) {
                        var l = n.get
                          , i = n.set;
                        return Object.defineProperty(e, t, {
                            configurable: !0,
                            get: function() {
                                return l.call(this)
                            },
                            set: function(e) {
                                r = "" + e,
                                i.call(this, e)
                            }
                        }),
                        Object.defineProperty(e, t, {
                            enumerable: n.enumerable
                        }),
                        {
                            getValue: function() {
                                return r
                            },
                            setValue: function(e) {
                                r = "" + e
                            },
                            stopTracking: function() {
                                e._valueTracker = null,
                                delete e[t]
                            }
                        }
                    }
                }(e))
            }
            function ft(e) {
                if (!e)
                    return !1;
                var t = e._valueTracker;
                if (!t)
                    return !0;
                var n = t.getValue()
                  , r = "";
                return e && (r = ct(e) ? e.checked ? "true" : "false" : e.value),
                (e = r) !== n && (t.setValue(e),
                !0)
            }
            function pt(e) {
                if ("undefined" === typeof (e = e || ("undefined" !== typeof document ? document : void 0)))
                    return null;
                try {
                    return e.activeElement || e.body
                } catch (t) {
                    return e.body
                }
            }
            var ht = /[\n"\\]/g;
            function mt(e) {
                return e.replace(ht, function(e) {
                    return "\\" + e.charCodeAt(0).toString(16) + " "
                })
            }
            function gt(e, t, n, r, l, i, a, o) {
                e.name = "",
                null != a && "function" !== typeof a && "symbol" !== typeof a && "boolean" !== typeof a ? e.type = a : e.removeAttribute("type"),
                null != t ? "number" === a ? (0 === t && "" === e.value || e.value != t) && (e.value = "" + ut(t)) : e.value !== "" + ut(t) && (e.value = "" + ut(t)) : "submit" !== a && "reset" !== a || e.removeAttribute("value"),
                null != t ? vt(e, a, ut(t)) : null != n ? vt(e, a, ut(n)) : null != r && e.removeAttribute("value"),
                null == l && null != i && (e.defaultChecked = !!i),
                null != l && (e.checked = l && "function" !== typeof l && "symbol" !== typeof l),
                null != o && "function" !== typeof o && "symbol" !== typeof o && "boolean" !== typeof o ? e.name = "" + ut(o) : e.removeAttribute("name")
            }
            function yt(e, t, n, r, l, i, a, o) {
                if (null != i && "function" !== typeof i && "symbol" !== typeof i && "boolean" !== typeof i && (e.type = i),
                null != t || null != n) {
                    if (!("submit" !== i && "reset" !== i || void 0 !== t && null !== t))
                        return;
                    n = null != n ? "" + ut(n) : "",
                    t = null != t ? "" + ut(t) : n,
                    o || t === e.value || (e.value = t),
                    e.defaultValue = t
                }
                r = "function" !== typeof (r = null != r ? r : l) && "symbol" !== typeof r && !!r,
                e.checked = o ? e.checked : !!r,
                e.defaultChecked = !!r,
                null != a && "function" !== typeof a && "symbol" !== typeof a && "boolean" !== typeof a && (e.name = a)
            }
            function vt(e, t, n) {
                "number" === t && pt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n)
            }
            function bt(e, t, n, r) {
                if (e = e.options,
                t) {
                    t = {};
                    for (var l = 0; l < n.length; l++)
                        t["$" + n[l]] = !0;
                    for (n = 0; n < e.length; n++)
                        l = t.hasOwnProperty("$" + e[n].value),
                        e[n].selected !== l && (e[n].selected = l),
                        l && r && (e[n].defaultSelected = !0)
                } else {
                    for (n = "" + ut(n),
                    t = null,
                    l = 0; l < e.length; l++) {
                        if (e[l].value === n)
                            return e[l].selected = !0,
                            void (r && (e[l].defaultSelected = !0));
                        null !== t || e[l].disabled || (t = e[l])
                    }
                    null !== t && (t.selected = !0)
                }
            }
            function xt(e, t, n) {
                null == t || ((t = "" + ut(t)) !== e.value && (e.value = t),
                null != n) ? e.defaultValue = null != n ? "" + ut(n) : "" : e.defaultValue !== t && (e.defaultValue = t)
            }
            function wt(e, t, n, r) {
                if (null == t) {
                    if (null != r) {
                        if (null != n)
                            throw Error(a(92));
                        if (W(r)) {
                            if (1 < r.length)
                                throw Error(a(93));
                            r = r[0]
                        }
                        n = r
                    }
                    null == n && (n = ""),
                    t = n
                }
                n = ut(t),
                e.defaultValue = n,
                (r = e.textContent) === n && "" !== r && null !== r && (e.value = r)
            }
            function St(e, t) {
                if (t) {
                    var n = e.firstChild;
                    if (n && n === e.lastChild && 3 === n.nodeType)
                        return void (n.nodeValue = t)
                }
                e.textContent = t
            }
            var kt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
            function Ct(e, t, n) {
                var r = 0 === t.indexOf("--");
                null == n || "boolean" === typeof n || "" === n ? r ? e.setProperty(t, "") : "float" === t ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : "number" !== typeof n || 0 === n || kt.has(t) ? "float" === t ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px"
            }
            function jt(e, t, n) {
                if (null != t && "object" !== typeof t)
                    throw Error(a(62));
                if (e = e.style,
                null != n) {
                    for (var r in n)
                        !n.hasOwnProperty(r) || null != t && t.hasOwnProperty(r) || (0 === r.indexOf("--") ? e.setProperty(r, "") : "float" === r ? e.cssFloat = "" : e[r] = "");
                    for (var l in t)
                        r = t[l],
                        t.hasOwnProperty(l) && n[l] !== r && Ct(e, l, r)
                } else
                    for (var i in t)
                        t.hasOwnProperty(i) && Ct(e, i, t[i])
            }
            function Et(e) {
                if (-1 === e.indexOf("-"))
                    return !1;
                switch (e) {
                case "annotation-xml":
                case "color-profile":
                case "font-face":
                case "font-face-src":
                case "font-face-uri":
                case "font-face-format":
                case "font-face-name":
                case "missing-glyph":
                    return !1;
                default:
                    return !0
                }
            }
            var zt = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
              , Pt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
            function _t(e) {
                return Pt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
            }
            var Tt = null;
            function Nt(e) {
                return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement),
                3 === e.nodeType ? e.parentNode : e
            }
            var Mt = null
              , Wt = null;
            function Lt(e) {
                var t = He(e);
                if (t && (e = t.stateNode)) {
                    var n = e[We] || null;
                    e: switch (e = t.stateNode,
                    t.type) {
                    case "input":
                        if (gt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                        t = n.name,
                        "radio" === n.type && null != t) {
                            for (n = e; n.parentNode; )
                                n = n.parentNode;
                            for (n = n.querySelectorAll('input[name="' + mt("" + t) + '"][type="radio"]'),
                            t = 0; t < n.length; t++) {
                                var r = n[t];
                                if (r !== e && r.form === e.form) {
                                    var l = r[We] || null;
                                    if (!l)
                                        throw Error(a(90));
                                    gt(r, l.value, l.defaultValue, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name)
                                }
                            }
                            for (t = 0; t < n.length; t++)
                                (r = n[t]).form === e.form && ft(r)
                        }
                        break e;
                    case "textarea":
                        xt(e, n.value, n.defaultValue);
                        break e;
                    case "select":
                        null != (t = n.value) && bt(e, !!n.multiple, t, !1)
                    }
                }
            }
            var Rt = !1;
            function Ot(e, t, n) {
                if (Rt)
                    return e(t, n);
                Rt = !0;
                try {
                    return e(t)
                } finally {
                    if (Rt = !1,
                    (null !== Mt || null !== Wt) && (Vu(),
                    Mt && (t = Mt,
                    e = Wt,
                    Wt = Mt = null,
                    Lt(t),
                    e)))
                        for (t = 0; t < e.length; t++)
                            Lt(e[t])
                }
            }
            function At(e, t) {
                var n = e.stateNode;
                if (null === n)
                    return null;
                var r = n[We] || null;
                if (null === r)
                    return null;
                n = r[t];
                e: switch (t) {
                case "onClick":
                case "onClickCapture":
                case "onDoubleClick":
                case "onDoubleClickCapture":
                case "onMouseDown":
                case "onMouseDownCapture":
                case "onMouseMove":
                case "onMouseMoveCapture":
                case "onMouseUp":
                case "onMouseUpCapture":
                case "onMouseEnter":
                    (r = !r.disabled) || (r = !("button" === (e = e.type) || "input" === e || "select" === e || "textarea" === e)),
                    e = !r;
                    break e;
                default:
                    e = !1
                }
                if (e)
                    return null;
                if (n && "function" !== typeof n)
                    throw Error(a(231, t, typeof n));
                return n
            }
            var Dt = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement)
              , Ft = !1;
            if (Dt)
                try {
                    var It = {};
                    Object.defineProperty(It, "passive", {
                        get: function() {
                            Ft = !0
                        }
                    }),
                    window.addEventListener("test", It, It),
                    window.removeEventListener("test", It, It)
                } catch (Lf) {
                    Ft = !1
                }
            var Vt = null
              , Ht = null
              , Ut = null;
            function Bt() {
                if (Ut)
                    return Ut;
                var e, t, n = Ht, r = n.length, l = "value"in Vt ? Vt.value : Vt.textContent, i = l.length;
                for (e = 0; e < r && n[e] === l[e]; e++)
                    ;
                var a = r - e;
                for (t = 1; t <= a && n[r - t] === l[i - t]; t++)
                    ;
                return Ut = l.slice(e, 1 < t ? 1 - t : void 0)
            }
            function $t(e) {
                var t = e.keyCode;
                return "charCode"in e ? 0 === (e = e.charCode) && 13 === t && (e = 13) : e = t,
                10 === e && (e = 13),
                32 <= e || 13 === e ? e : 0
            }
            function qt() {
                return !0
            }
            function Qt() {
                return !1
            }
            function Gt(e) {
                function t(t, n, r, l, i) {
                    for (var a in this._reactName = t,
                    this._targetInst = r,
                    this.type = n,
                    this.nativeEvent = l,
                    this.target = i,
                    this.currentTarget = null,
                    e)
                        e.hasOwnProperty(a) && (t = e[a],
                        this[a] = t ? t(l) : l[a]);
                    return this.isDefaultPrevented = (null != l.defaultPrevented ? l.defaultPrevented : !1 === l.returnValue) ? qt : Qt,
                    this.isPropagationStopped = Qt,
                    this
                }
                return f(t.prototype, {
                    preventDefault: function() {
                        this.defaultPrevented = !0;
                        var e = this.nativeEvent;
                        e && (e.preventDefault ? e.preventDefault() : "unknown" !== typeof e.returnValue && (e.returnValue = !1),
                        this.isDefaultPrevented = qt)
                    },
                    stopPropagation: function() {
                        var e = this.nativeEvent;
                        e && (e.stopPropagation ? e.stopPropagation() : "unknown" !== typeof e.cancelBubble && (e.cancelBubble = !0),
                        this.isPropagationStopped = qt)
                    },
                    persist: function() {},
                    isPersistent: qt
                }),
                t
            }
            var Yt, Kt, Xt, Zt = {
                eventPhase: 0,
                bubbles: 0,
                cancelable: 0,
                timeStamp: function(e) {
                    return e.timeStamp || Date.now()
                },
                defaultPrevented: 0,
                isTrusted: 0
            }, Jt = Gt(Zt), en = f({}, Zt, {
                view: 0,
                detail: 0
            }), tn = Gt(en), nn = f({}, en, {
                screenX: 0,
                screenY: 0,
                clientX: 0,
                clientY: 0,
                pageX: 0,
                pageY: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                getModifierState: hn,
                button: 0,
                buttons: 0,
                relatedTarget: function(e) {
                    return void 0 === e.relatedTarget ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
                },
                movementX: function(e) {
                    return "movementX"in e ? e.movementX : (e !== Xt && (Xt && "mousemove" === e.type ? (Yt = e.screenX - Xt.screenX,
                    Kt = e.screenY - Xt.screenY) : Kt = Yt = 0,
                    Xt = e),
                    Yt)
                },
                movementY: function(e) {
                    return "movementY"in e ? e.movementY : Kt
                }
            }), rn = Gt(nn), ln = Gt(f({}, nn, {
                dataTransfer: 0
            })), an = Gt(f({}, en, {
                relatedTarget: 0
            })), on = Gt(f({}, Zt, {
                animationName: 0,
                elapsedTime: 0,
                pseudoElement: 0
            })), sn = Gt(f({}, Zt, {
                clipboardData: function(e) {
                    return "clipboardData"in e ? e.clipboardData : window.clipboardData
                }
            })), un = Gt(f({}, Zt, {
                data: 0
            })), cn = {
                Esc: "Escape",
                Spacebar: " ",
                Left: "ArrowLeft",
                Up: "ArrowUp",
                Right: "ArrowRight",
                Down: "ArrowDown",
                Del: "Delete",
                Win: "OS",
                Menu: "ContextMenu",
                Apps: "ContextMenu",
                Scroll: "ScrollLock",
                MozPrintableKey: "Unidentified"
            }, dn = {
                8: "Backspace",
                9: "Tab",
                12: "Clear",
                13: "Enter",
                16: "Shift",
                17: "Control",
                18: "Alt",
                19: "Pause",
                20: "CapsLock",
                27: "Escape",
                32: " ",
                33: "PageUp",
                34: "PageDown",
                35: "End",
                36: "Home",
                37: "ArrowLeft",
                38: "ArrowUp",
                39: "ArrowRight",
                40: "ArrowDown",
                45: "Insert",
                46: "Delete",
                112: "F1",
                113: "F2",
                114: "F3",
                115: "F4",
                116: "F5",
                117: "F6",
                118: "F7",
                119: "F8",
                120: "F9",
                121: "F10",
                122: "F11",
                123: "F12",
                144: "NumLock",
                145: "ScrollLock",
                224: "Meta"
            }, fn = {
                Alt: "altKey",
                Control: "ctrlKey",
                Meta: "metaKey",
                Shift: "shiftKey"
            };
            function pn(e) {
                var t = this.nativeEvent;
                return t.getModifierState ? t.getModifierState(e) : !!(e = fn[e]) && !!t[e]
            }
            function hn() {
                return pn
            }
            var mn = Gt(f({}, en, {
                key: function(e) {
                    if (e.key) {
                        var t = cn[e.key] || e.key;
                        if ("Unidentified" !== t)
                            return t
                    }
                    return "keypress" === e.type ? 13 === (e = $t(e)) ? "Enter" : String.fromCharCode(e) : "keydown" === e.type || "keyup" === e.type ? dn[e.keyCode] || "Unidentified" : ""
                },
                code: 0,
                location: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                repeat: 0,
                locale: 0,
                getModifierState: hn,
                charCode: function(e) {
                    return "keypress" === e.type ? $t(e) : 0
                },
                keyCode: function(e) {
                    return "keydown" === e.type || "keyup" === e.type ? e.keyCode : 0
                },
                which: function(e) {
                    return "keypress" === e.type ? $t(e) : "keydown" === e.type || "keyup" === e.type ? e.keyCode : 0
                }
            }))
              , gn = Gt(f({}, nn, {
                pointerId: 0,
                width: 0,
                height: 0,
                pressure: 0,
                tangentialPressure: 0,
                tiltX: 0,
                tiltY: 0,
                twist: 0,
                pointerType: 0,
                isPrimary: 0
            }))
              , yn = Gt(f({}, en, {
                touches: 0,
                targetTouches: 0,
                changedTouches: 0,
                altKey: 0,
                metaKey: 0,
                ctrlKey: 0,
                shiftKey: 0,
                getModifierState: hn
            }))
              , vn = Gt(f({}, Zt, {
                propertyName: 0,
                elapsedTime: 0,
                pseudoElement: 0
            }))
              , bn = Gt(f({}, nn, {
                deltaX: function(e) {
                    return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
                },
                deltaY: function(e) {
                    return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
                },
                deltaZ: 0,
                deltaMode: 0
            }))
              , xn = Gt(f({}, Zt, {
                newState: 0,
                oldState: 0
            }))
              , wn = [9, 13, 27, 32]
              , Sn = Dt && "CompositionEvent"in window
              , kn = null;
            Dt && "documentMode"in document && (kn = document.documentMode);
            var Cn = Dt && "TextEvent"in window && !kn
              , jn = Dt && (!Sn || kn && 8 < kn && 11 >= kn)
              , En = String.fromCharCode(32)
              , zn = !1;
            function Pn(e, t) {
                switch (e) {
                case "keyup":
                    return -1 !== wn.indexOf(t.keyCode);
                case "keydown":
                    return 229 !== t.keyCode;
                case "keypress":
                case "mousedown":
                case "focusout":
                    return !0;
                default:
                    return !1
                }
            }
            function _n(e) {
                return "object" === typeof (e = e.detail) && "data"in e ? e.data : null
            }
            var Tn = !1;
            var Nn = {
                color: !0,
                date: !0,
                datetime: !0,
                "datetime-local": !0,
                email: !0,
                month: !0,
                number: !0,
                password: !0,
                range: !0,
                search: !0,
                tel: !0,
                text: !0,
                time: !0,
                url: !0,
                week: !0
            };
            function Mn(e) {
                var t = e && e.nodeName && e.nodeName.toLowerCase();
                return "input" === t ? !!Nn[e.type] : "textarea" === t
            }
            function Wn(e, t, n, r) {
                Mt ? Wt ? Wt.push(r) : Wt = [r] : Mt = r,
                0 < (t = Bc(t, "onChange")).length && (n = new Jt("onChange","change",null,n,r),
                e.push({
                    event: n,
                    listeners: t
                }))
            }
            var Ln = null
              , Rn = null;
            function On(e) {
                Oc(e, 0)
            }
            function An(e) {
                if (ft(Ue(e)))
                    return e
            }
            function Dn(e, t) {
                if ("change" === e)
                    return t
            }
            var Fn = !1;
            if (Dt) {
                var In;
                if (Dt) {
                    var Vn = "oninput"in document;
                    if (!Vn) {
                        var Hn = document.createElement("div");
                        Hn.setAttribute("oninput", "return;"),
                        Vn = "function" === typeof Hn.oninput
                    }
                    In = Vn
                } else
                    In = !1;
                Fn = In && (!document.documentMode || 9 < document.documentMode)
            }
            function Un() {
                Ln && (Ln.detachEvent("onpropertychange", Bn),
                Rn = Ln = null)
            }
            function Bn(e) {
                if ("value" === e.propertyName && An(Rn)) {
                    var t = [];
                    Wn(t, Rn, e, Nt(e)),
                    Ot(On, t)
                }
            }
            function $n(e, t, n) {
                "focusin" === e ? (Un(),
                Rn = n,
                (Ln = t).attachEvent("onpropertychange", Bn)) : "focusout" === e && Un()
            }
            function qn(e) {
                if ("selectionchange" === e || "keyup" === e || "keydown" === e)
                    return An(Rn)
            }
            function Qn(e, t) {
                if ("click" === e)
                    return An(t)
            }
            function Gn(e, t) {
                if ("input" === e || "change" === e)
                    return An(t)
            }
            var Yn = "function" === typeof Object.is ? Object.is : function(e, t) {
                return e === t && (0 !== e || 1 / e === 1 / t) || e !== e && t !== t
            }
            ;
            function Kn(e, t) {
                if (Yn(e, t))
                    return !0;
                if ("object" !== typeof e || null === e || "object" !== typeof t || null === t)
                    return !1;
                var n = Object.keys(e)
                  , r = Object.keys(t);
                if (n.length !== r.length)
                    return !1;
                for (r = 0; r < n.length; r++) {
                    var l = n[r];
                    if (!K.call(t, l) || !Yn(e[l], t[l]))
                        return !1
                }
                return !0
            }
            function Xn(e) {
                for (; e && e.firstChild; )
                    e = e.firstChild;
                return e
            }
            function Zn(e, t) {
                var n, r = Xn(e);
                for (e = 0; r; ) {
                    if (3 === r.nodeType) {
                        if (n = e + r.textContent.length,
                        e <= t && n >= t)
                            return {
                                node: r,
                                offset: t - e
                            };
                        e = n
                    }
                    e: {
                        for (; r; ) {
                            if (r.nextSibling) {
                                r = r.nextSibling;
                                break e
                            }
                            r = r.parentNode
                        }
                        r = void 0
                    }
                    r = Xn(r)
                }
            }
            function Jn(e, t) {
                return !(!e || !t) && (e === t || (!e || 3 !== e.nodeType) && (t && 3 === t.nodeType ? Jn(e, t.parentNode) : "contains"in e ? e.contains(t) : !!e.compareDocumentPosition && !!(16 & e.compareDocumentPosition(t))))
            }
            function er(e) {
                for (var t = pt((e = null != e && null != e.ownerDocument && null != e.ownerDocument.defaultView ? e.ownerDocument.defaultView : window).document); t instanceof e.HTMLIFrameElement; ) {
                    try {
                        var n = "string" === typeof t.contentWindow.location.href
                    } catch (r) {
                        n = !1
                    }
                    if (!n)
                        break;
                    t = pt((e = t.contentWindow).document)
                }
                return t
            }
            function tr(e) {
                var t = e && e.nodeName && e.nodeName.toLowerCase();
                return t && ("input" === t && ("text" === e.type || "search" === e.type || "tel" === e.type || "url" === e.type || "password" === e.type) || "textarea" === t || "true" === e.contentEditable)
            }
            var nr = Dt && "documentMode"in document && 11 >= document.documentMode
              , rr = null
              , lr = null
              , ir = null
              , ar = !1;
            function or(e, t, n) {
                var r = n.window === n ? n.document : 9 === n.nodeType ? n : n.ownerDocument;
                ar || null == rr || rr !== pt(r) || ("selectionStart"in (r = rr) && tr(r) ? r = {
                    start: r.selectionStart,
                    end: r.selectionEnd
                } : r = {
                    anchorNode: (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection()).anchorNode,
                    anchorOffset: r.anchorOffset,
                    focusNode: r.focusNode,
                    focusOffset: r.focusOffset
                },
                ir && Kn(ir, r) || (ir = r,
                0 < (r = Bc(lr, "onSelect")).length && (t = new Jt("onSelect","select",null,t,n),
                e.push({
                    event: t,
                    listeners: r
                }),
                t.target = rr)))
            }
            function sr(e, t) {
                var n = {};
                return n[e.toLowerCase()] = t.toLowerCase(),
                n["Webkit" + e] = "webkit" + t,
                n["Moz" + e] = "moz" + t,
                n
            }
            var ur = {
                animationend: sr("Animation", "AnimationEnd"),
                animationiteration: sr("Animation", "AnimationIteration"),
                animationstart: sr("Animation", "AnimationStart"),
                transitionrun: sr("Transition", "TransitionRun"),
                transitionstart: sr("Transition", "TransitionStart"),
                transitioncancel: sr("Transition", "TransitionCancel"),
                transitionend: sr("Transition", "TransitionEnd")
            }
              , cr = {}
              , dr = {};
            function fr(e) {
                if (cr[e])
                    return cr[e];
                if (!ur[e])
                    return e;
                var t, n = ur[e];
                for (t in n)
                    if (n.hasOwnProperty(t) && t in dr)
                        return cr[e] = n[t];
                return e
            }
            Dt && (dr = document.createElement("div").style,
            "AnimationEvent"in window || (delete ur.animationend.animation,
            delete ur.animationiteration.animation,
            delete ur.animationstart.animation),
            "TransitionEvent"in window || delete ur.transitionend.transition);
            var pr = fr("animationend")
              , hr = fr("animationiteration")
              , mr = fr("animationstart")
              , gr = fr("transitionrun")
              , yr = fr("transitionstart")
              , vr = fr("transitioncancel")
              , br = fr("transitionend")
              , xr = new Map
              , wr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
            function Sr(e, t) {
                xr.set(e, t),
                Ge(t, [e])
            }
            wr.push("scrollEnd");
            var kr = new WeakMap;
            function Cr(e, t) {
                if ("object" === typeof e && null !== e) {
                    var n = kr.get(e);
                    return void 0 !== n ? n : (t = {
                        value: e,
                        source: t,
                        stack: st(t)
                    },
                    kr.set(e, t),
                    t)
                }
                return {
                    value: e,
                    source: t,
                    stack: st(t)
                }
            }
            var jr = []
              , Er = 0
              , zr = 0;
            function Pr() {
                for (var e = Er, t = zr = Er = 0; t < e; ) {
                    var n = jr[t];
                    jr[t++] = null;
                    var r = jr[t];
                    jr[t++] = null;
                    var l = jr[t];
                    jr[t++] = null;
                    var i = jr[t];
                    if (jr[t++] = null,
                    null !== r && null !== l) {
                        var a = r.pending;
                        null === a ? l.next = l : (l.next = a.next,
                        a.next = l),
                        r.pending = l
                    }
                    0 !== i && Mr(n, l, i)
                }
            }
            function _r(e, t, n, r) {
                jr[Er++] = e,
                jr[Er++] = t,
                jr[Er++] = n,
                jr[Er++] = r,
                zr |= r,
                e.lanes |= r,
                null !== (e = e.alternate) && (e.lanes |= r)
            }
            function Tr(e, t, n, r) {
                return _r(e, t, n, r),
                Wr(e)
            }
            function Nr(e, t) {
                return _r(e, null, null, t),
                Wr(e)
            }
            function Mr(e, t, n) {
                e.lanes |= n;
                var r = e.alternate;
                null !== r && (r.lanes |= n);
                for (var l = !1, i = e.return; null !== i; )
                    i.childLanes |= n,
                    null !== (r = i.alternate) && (r.childLanes |= n),
                    22 === i.tag && (null === (e = i.stateNode) || 1 & e._visibility || (l = !0)),
                    e = i,
                    i = i.return;
                return 3 === e.tag ? (i = e.stateNode,
                l && null !== t && (l = 31 - pe(n),
                null === (r = (e = i.hiddenUpdates)[l]) ? e[l] = [t] : r.push(t),
                t.lane = 536870912 | n),
                i) : null
            }
            function Wr(e) {
                if (50 < Mu)
                    throw Mu = 0,
                    Wu = null,
                    Error(a(185));
                for (var t = e.return; null !== t; )
                    t = (e = t).return;
                return 3 === e.tag ? e.stateNode : null
            }
            var Lr = {};
            function Rr(e, t, n, r) {
                this.tag = e,
                this.key = n,
                this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
                this.index = 0,
                this.refCleanup = this.ref = null,
                this.pendingProps = t,
                this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
                this.mode = r,
                this.subtreeFlags = this.flags = 0,
                this.deletions = null,
                this.childLanes = this.lanes = 0,
                this.alternate = null
            }
            function Or(e, t, n, r) {
                return new Rr(e,t,n,r)
            }
            function Ar(e) {
                return !(!(e = e.prototype) || !e.isReactComponent)
            }
            function Dr(e, t) {
                var n = e.alternate;
                return null === n ? ((n = Or(e.tag, t, e.key, e.mode)).elementType = e.elementType,
                n.type = e.type,
                n.stateNode = e.stateNode,
                n.alternate = e,
                e.alternate = n) : (n.pendingProps = t,
                n.type = e.type,
                n.flags = 0,
                n.subtreeFlags = 0,
                n.deletions = null),
                n.flags = 65011712 & e.flags,
                n.childLanes = e.childLanes,
                n.lanes = e.lanes,
                n.child = e.child,
                n.memoizedProps = e.memoizedProps,
                n.memoizedState = e.memoizedState,
                n.updateQueue = e.updateQueue,
                t = e.dependencies,
                n.dependencies = null === t ? null : {
                    lanes: t.lanes,
                    firstContext: t.firstContext
                },
                n.sibling = e.sibling,
                n.index = e.index,
                n.ref = e.ref,
                n.refCleanup = e.refCleanup,
                n
            }
            function Fr(e, t) {
                e.flags &= 65011714;
                var n = e.alternate;
                return null === n ? (e.childLanes = 0,
                e.lanes = t,
                e.child = null,
                e.subtreeFlags = 0,
                e.memoizedProps = null,
                e.memoizedState = null,
                e.updateQueue = null,
                e.dependencies = null,
                e.stateNode = null) : (e.childLanes = n.childLanes,
                e.lanes = n.lanes,
                e.child = n.child,
                e.subtreeFlags = 0,
                e.deletions = null,
                e.memoizedProps = n.memoizedProps,
                e.memoizedState = n.memoizedState,
                e.updateQueue = n.updateQueue,
                e.type = n.type,
                t = n.dependencies,
                e.dependencies = null === t ? null : {
                    lanes: t.lanes,
                    firstContext: t.firstContext
                }),
                e
            }
            function Ir(e, t, n, r, l, i) {
                var o = 0;
                if (r = e,
                "function" === typeof e)
                    Ar(e) && (o = 1);
                else if ("string" === typeof e)
                    o = function(e, t, n) {
                        if (1 === n || null != t.itemProp)
                            return !1;
                        switch (e) {
                        case "meta":
                        case "title":
                            return !0;
                        case "style":
                            if ("string" !== typeof t.precedence || "string" !== typeof t.href || "" === t.href)
                                break;
                            return !0;
                        case "link":
                            if ("string" !== typeof t.rel || "string" !== typeof t.href || "" === t.href || t.onLoad || t.onError)
                                break;
                            return "stylesheet" !== t.rel || (e = t.disabled,
                            "string" === typeof t.precedence && null == e);
                        case "script":
                            if (t.async && "function" !== typeof t.async && "symbol" !== typeof t.async && !t.onLoad && !t.onError && t.src && "string" === typeof t.src)
                                return !0
                        }
                        return !1
                    }(e, n, H.current) ? 26 : "html" === e || "head" === e || "body" === e ? 27 : 5;
                else
                    e: switch (e) {
                    case z:
                        return (e = Or(31, n, t, l)).elementType = z,
                        e.lanes = i,
                        e;
                    case g:
                        return Vr(n.children, l, i, t);
                    case y:
                        o = 8,
                        l |= 24;
                        break;
                    case v:
                        return (e = Or(12, n, t, 2 | l)).elementType = v,
                        e.lanes = i,
                        e;
                    case k:
                        return (e = Or(13, n, t, l)).elementType = k,
                        e.lanes = i,
                        e;
                    case C:
                        return (e = Or(19, n, t, l)).elementType = C,
                        e.lanes = i,
                        e;
                    default:
                        if ("object" === typeof e && null !== e)
                            switch (e.$$typeof) {
                            case b:
                            case w:
                                o = 10;
                                break e;
                            case x:
                                o = 9;
                                break e;
                            case S:
                                o = 11;
                                break e;
                            case j:
                                o = 14;
                                break e;
                            case E:
                                o = 16,
                                r = null;
                                break e
                            }
                        o = 29,
                        n = Error(a(130, null === e ? "null" : typeof e, "")),
                        r = null
                    }
                return (t = Or(o, n, t, l)).elementType = e,
                t.type = r,
                t.lanes = i,
                t
            }
            function Vr(e, t, n, r) {
                return (e = Or(7, e, r, t)).lanes = n,
                e
            }
            function Hr(e, t, n) {
                return (e = Or(6, e, null, t)).lanes = n,
                e
            }
            function Ur(e, t, n) {
                return (t = Or(4, null !== e.children ? e.children : [], e.key, t)).lanes = n,
                t.stateNode = {
                    containerInfo: e.containerInfo,
                    pendingChildren: null,
                    implementation: e.implementation
                },
                t
            }
            var Br = []
              , $r = 0
              , qr = null
              , Qr = 0
              , Gr = []
              , Yr = 0
              , Kr = null
              , Xr = 1
              , Zr = "";
            function Jr(e, t) {
                Br[$r++] = Qr,
                Br[$r++] = qr,
                qr = e,
                Qr = t
            }
            function el(e, t, n) {
                Gr[Yr++] = Xr,
                Gr[Yr++] = Zr,
                Gr[Yr++] = Kr,
                Kr = e;
                var r = Xr;
                e = Zr;
                var l = 32 - pe(r) - 1;
                r &= ~(1 << l),
                n += 1;
                var i = 32 - pe(t) + l;
                if (30 < i) {
                    var a = l - l % 5;
                    i = (r & (1 << a) - 1).toString(32),
                    r >>= a,
                    l -= a,
                    Xr = 1 << 32 - pe(t) + l | n << l | r,
                    Zr = i + e
                } else
                    Xr = 1 << i | n << l | r,
                    Zr = e
            }
            function tl(e) {
                null !== e.return && (Jr(e, 1),
                el(e, 1, 0))
            }
            function nl(e) {
                for (; e === qr; )
                    qr = Br[--$r],
                    Br[$r] = null,
                    Qr = Br[--$r],
                    Br[$r] = null;
                for (; e === Kr; )
                    Kr = Gr[--Yr],
                    Gr[Yr] = null,
                    Zr = Gr[--Yr],
                    Gr[Yr] = null,
                    Xr = Gr[--Yr],
                    Gr[Yr] = null
            }
            var rl = null
              , ll = null
              , il = !1
              , al = null
              , ol = !1
              , sl = Error(a(519));
            function ul(e) {
                throw ml(Cr(Error(a(418, "")), e)),
                sl
            }
            function cl(e) {
                var t = e.stateNode
                  , n = e.type
                  , r = e.memoizedProps;
                switch (t[Me] = e,
                t[We] = r,
                n) {
                case "dialog":
                    Ac("cancel", t),
                    Ac("close", t);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    Ac("load", t);
                    break;
                case "video":
                case "audio":
                    for (n = 0; n < Lc.length; n++)
                        Ac(Lc[n], t);
                    break;
                case "source":
                    Ac("error", t);
                    break;
                case "img":
                case "image":
                case "link":
                    Ac("error", t),
                    Ac("load", t);
                    break;
                case "details":
                    Ac("toggle", t);
                    break;
                case "input":
                    Ac("invalid", t),
                    yt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0),
                    dt(t);
                    break;
                case "select":
                    Ac("invalid", t);
                    break;
                case "textarea":
                    Ac("invalid", t),
                    wt(t, r.value, r.defaultValue, r.children),
                    dt(t)
                }
                "string" !== typeof (n = r.children) && "number" !== typeof n && "bigint" !== typeof n || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Kc(t.textContent, n) ? (null != r.popover && (Ac("beforetoggle", t),
                Ac("toggle", t)),
                null != r.onScroll && Ac("scroll", t),
                null != r.onScrollEnd && Ac("scrollend", t),
                null != r.onClick && (t.onclick = Xc),
                t = !0) : t = !1,
                t || ul(e)
            }
            function dl(e) {
                for (rl = e.return; rl; )
                    switch (rl.tag) {
                    case 5:
                    case 13:
                        return void (ol = !1);
                    case 27:
                    case 3:
                        return void (ol = !0);
                    default:
                        rl = rl.return
                    }
            }
            function fl(e) {
                if (e !== rl)
                    return !1;
                if (!il)
                    return dl(e),
                    il = !0,
                    !1;
                var t, n = e.tag;
                if ((t = 3 !== n && 27 !== n) && ((t = 5 === n) && (t = !("form" !== (t = e.type) && "button" !== t) || ad(e.type, e.memoizedProps)),
                t = !t),
                t && ll && ul(e),
                dl(e),
                13 === n) {
                    if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
                        throw Error(a(317));
                    e: {
                        for (e = e.nextSibling,
                        n = 0; e; ) {
                            if (8 === e.nodeType)
                                if ("/$" === (t = e.data)) {
                                    if (0 === n) {
                                        ll = yd(e.nextSibling);
                                        break e
                                    }
                                    n--
                                } else
                                    "$" !== t && "$!" !== t && "$?" !== t || n++;
                            e = e.nextSibling
                        }
                        ll = null
                    }
                } else
                    27 === n ? (n = ll,
                    pd(e.type) ? (e = vd,
                    vd = null,
                    ll = e) : ll = n) : ll = rl ? yd(e.stateNode.nextSibling) : null;
                return !0
            }
            function pl() {
                ll = rl = null,
                il = !1
            }
            function hl() {
                var e = al;
                return null !== e && (null === bu ? bu = e : bu.push.apply(bu, e),
                al = null),
                e
            }
            function ml(e) {
                null === al ? al = [e] : al.push(e)
            }
            var gl = F(null)
              , yl = null
              , vl = null;
            function bl(e, t, n) {
                V(gl, t._currentValue),
                t._currentValue = n
            }
            function xl(e) {
                e._currentValue = gl.current,
                I(gl)
            }
            function wl(e, t, n) {
                for (; null !== e; ) {
                    var r = e.alternate;
                    if ((e.childLanes & t) !== t ? (e.childLanes |= t,
                    null !== r && (r.childLanes |= t)) : null !== r && (r.childLanes & t) !== t && (r.childLanes |= t),
                    e === n)
                        break;
                    e = e.return
                }
            }
            function Sl(e, t, n, r) {
                var l = e.child;
                for (null !== l && (l.return = e); null !== l; ) {
                    var i = l.dependencies;
                    if (null !== i) {
                        var o = l.child;
                        i = i.firstContext;
                        e: for (; null !== i; ) {
                            var s = i;
                            i = l;
                            for (var u = 0; u < t.length; u++)
                                if (s.context === t[u]) {
                                    i.lanes |= n,
                                    null !== (s = i.alternate) && (s.lanes |= n),
                                    wl(i.return, n, e),
                                    r || (o = null);
                                    break e
                                }
                            i = s.next
                        }
                    } else if (18 === l.tag) {
                        if (null === (o = l.return))
                            throw Error(a(341));
                        o.lanes |= n,
                        null !== (i = o.alternate) && (i.lanes |= n),
                        wl(o, n, e),
                        o = null
                    } else
                        o = l.child;
                    if (null !== o)
                        o.return = l;
                    else
                        for (o = l; null !== o; ) {
                            if (o === e) {
                                o = null;
                                break
                            }
                            if (null !== (l = o.sibling)) {
                                l.return = o.return,
                                o = l;
                                break
                            }
                            o = o.return
                        }
                    l = o
                }
            }
            function kl(e, t, n, r) {
                e = null;
                for (var l = t, i = !1; null !== l; ) {
                    if (!i)
                        if (0 !== (524288 & l.flags))
                            i = !0;
                        else if (0 !== (262144 & l.flags))
                            break;
                    if (10 === l.tag) {
                        var o = l.alternate;
                        if (null === o)
                            throw Error(a(387));
                        if (null !== (o = o.memoizedProps)) {
                            var s = l.type;
                            Yn(l.pendingProps.value, o.value) || (null !== e ? e.push(s) : e = [s])
                        }
                    } else if (l === $.current) {
                        if (null === (o = l.alternate))
                            throw Error(a(387));
                        o.memoizedState.memoizedState !== l.memoizedState.memoizedState && (null !== e ? e.push(Gd) : e = [Gd])
                    }
                    l = l.return
                }
                null !== e && Sl(t, e, n, r),
                t.flags |= 262144
            }
            function Cl(e) {
                for (e = e.firstContext; null !== e; ) {
                    if (!Yn(e.context._currentValue, e.memoizedValue))
                        return !0;
                    e = e.next
                }
                return !1
            }
            function jl(e) {
                yl = e,
                vl = null,
                null !== (e = e.dependencies) && (e.firstContext = null)
            }
            function El(e) {
                return Pl(yl, e)
            }
            function zl(e, t) {
                return null === yl && jl(e),
                Pl(e, t)
            }
            function Pl(e, t) {
                var n = t._currentValue;
                if (t = {
                    context: t,
                    memoizedValue: n,
                    next: null
                },
                null === vl) {
                    if (null === e)
                        throw Error(a(308));
                    vl = t,
                    e.dependencies = {
                        lanes: 0,
                        firstContext: t
                    },
                    e.flags |= 524288
                } else
                    vl = vl.next = t;
                return n
            }
            var _l = "undefined" !== typeof AbortController ? AbortController : function() {
                var e = []
                  , t = this.signal = {
                    aborted: !1,
                    addEventListener: function(t, n) {
                        e.push(n)
                    }
                };
                this.abort = function() {
                    t.aborted = !0,
                    e.forEach(function(e) {
                        return e()
                    })
                }
            }
              , Tl = r.unstable_scheduleCallback
              , Nl = r.unstable_NormalPriority
              , Ml = {
                $$typeof: w,
                Consumer: null,
                Provider: null,
                _currentValue: null,
                _currentValue2: null,
                _threadCount: 0
            };
            function Wl() {
                return {
                    controller: new _l,
                    data: new Map,
                    refCount: 0
                }
            }
            function Ll(e) {
                e.refCount--,
                0 === e.refCount && Tl(Nl, function() {
                    e.controller.abort()
                })
            }
            var Rl = null
              , Ol = 0
              , Al = 0
              , Dl = null;
            function Fl() {
                if (0 === --Ol && null !== Rl) {
                    null !== Dl && (Dl.status = "fulfilled");
                    var e = Rl;
                    Rl = null,
                    Al = 0,
                    Dl = null;
                    for (var t = 0; t < e.length; t++)
                        (0,
                        e[t])()
                }
            }
            var Il = L.S;
            L.S = function(e, t) {
                "object" === typeof t && null !== t && "function" === typeof t.then && function(e, t) {
                    if (null === Rl) {
                        var n = Rl = [];
                        Ol = 0,
                        Al = _c(),
                        Dl = {
                            status: "pending",
                            value: void 0,
                            then: function(e) {
                                n.push(e)
                            }
                        }
                    }
                    Ol++,
                    t.then(Fl, Fl)
                }(0, t),
                null !== Il && Il(e, t)
            }
            ;
            var Vl = F(null);
            function Hl() {
                var e = Vl.current;
                return null !== e ? e : ru.pooledCache
            }
            function Ul(e, t) {
                V(Vl, null === t ? Vl.current : t.pool)
            }
            function Bl() {
                var e = Hl();
                return null === e ? null : {
                    parent: Ml._currentValue,
                    pool: e
                }
            }
            var $l = Error(a(460))
              , ql = Error(a(474))
              , Ql = Error(a(542))
              , Gl = {
                then: function() {}
            };
            function Yl(e) {
                return "fulfilled" === (e = e.status) || "rejected" === e
            }
            function Kl() {}
            function Xl(e, t, n) {
                switch (void 0 === (n = e[n]) ? e.push(t) : n !== t && (t.then(Kl, Kl),
                t = n),
                t.status) {
                case "fulfilled":
                    return t.value;
                case "rejected":
                    throw ei(e = t.reason),
                    e;
                default:
                    if ("string" === typeof t.status)
                        t.then(Kl, Kl);
                    else {
                        if (null !== (e = ru) && 100 < e.shellSuspendCounter)
                            throw Error(a(482));
                        (e = t).status = "pending",
                        e.then(function(e) {
                            if ("pending" === t.status) {
                                var n = t;
                                n.status = "fulfilled",
                                n.value = e
                            }
                        }, function(e) {
                            if ("pending" === t.status) {
                                var n = t;
                                n.status = "rejected",
                                n.reason = e
                            }
                        })
                    }
                    switch (t.status) {
                    case "fulfilled":
                        return t.value;
                    case "rejected":
                        throw ei(e = t.reason),
                        e
                    }
                    throw Zl = t,
                    $l
                }
            }
            var Zl = null;
            function Jl() {
                if (null === Zl)
                    throw Error(a(459));
                var e = Zl;
                return Zl = null,
                e
            }
            function ei(e) {
                if (e === $l || e === Ql)
                    throw Error(a(483))
            }
            var ti = !1;
            function ni(e) {
                e.updateQueue = {
                    baseState: e.memoizedState,
                    firstBaseUpdate: null,
                    lastBaseUpdate: null,
                    shared: {
                        pending: null,
                        lanes: 0,
                        hiddenCallbacks: null
                    },
                    callbacks: null
                }
            }
            function ri(e, t) {
                e = e.updateQueue,
                t.updateQueue === e && (t.updateQueue = {
                    baseState: e.baseState,
                    firstBaseUpdate: e.firstBaseUpdate,
                    lastBaseUpdate: e.lastBaseUpdate,
                    shared: e.shared,
                    callbacks: null
                })
            }
            function li(e) {
                return {
                    lane: e,
                    tag: 0,
                    payload: null,
                    callback: null,
                    next: null
                }
            }
            function ii(e, t, n) {
                var r = e.updateQueue;
                if (null === r)
                    return null;
                if (r = r.shared,
                0 !== (2 & nu)) {
                    var l = r.pending;
                    return null === l ? t.next = t : (t.next = l.next,
                    l.next = t),
                    r.pending = t,
                    t = Wr(e),
                    Mr(e, null, n),
                    t
                }
                return _r(e, r, t, n),
                Wr(e)
            }
            function ai(e, t, n) {
                if (null !== (t = t.updateQueue) && (t = t.shared,
                0 !== (4194048 & n))) {
                    var r = t.lanes;
                    n |= r &= e.pendingLanes,
                    t.lanes = n,
                    ze(e, n)
                }
            }
            function oi(e, t) {
                var n = e.updateQueue
                  , r = e.alternate;
                if (null !== r && n === (r = r.updateQueue)) {
                    var l = null
                      , i = null;
                    if (null !== (n = n.firstBaseUpdate)) {
                        do {
                            var a = {
                                lane: n.lane,
                                tag: n.tag,
                                payload: n.payload,
                                callback: null,
                                next: null
                            };
                            null === i ? l = i = a : i = i.next = a,
                            n = n.next
                        } while (null !== n);
                        null === i ? l = i = t : i = i.next = t
                    } else
                        l = i = t;
                    return n = {
                        baseState: r.baseState,
                        firstBaseUpdate: l,
                        lastBaseUpdate: i,
                        shared: r.shared,
                        callbacks: r.callbacks
                    },
                    void (e.updateQueue = n)
                }
                null === (e = n.lastBaseUpdate) ? n.firstBaseUpdate = t : e.next = t,
                n.lastBaseUpdate = t
            }
            var si = !1;
            function ui() {
                if (si) {
                    if (null !== Dl)
                        throw Dl
                }
            }
            function ci(e, t, n, r) {
                si = !1;
                var l = e.updateQueue;
                ti = !1;
                var i = l.firstBaseUpdate
                  , a = l.lastBaseUpdate
                  , o = l.shared.pending;
                if (null !== o) {
                    l.shared.pending = null;
                    var s = o
                      , u = s.next;
                    s.next = null,
                    null === a ? i = u : a.next = u,
                    a = s;
                    var c = e.alternate;
                    null !== c && ((o = (c = c.updateQueue).lastBaseUpdate) !== a && (null === o ? c.firstBaseUpdate = u : o.next = u,
                    c.lastBaseUpdate = s))
                }
                if (null !== i) {
                    var d = l.baseState;
                    for (a = 0,
                    c = u = s = null,
                    o = i; ; ) {
                        var p = -536870913 & o.lane
                          , h = p !== o.lane;
                        if (h ? (iu & p) === p : (r & p) === p) {
                            0 !== p && p === Al && (si = !0),
                            null !== c && (c = c.next = {
                                lane: 0,
                                tag: o.tag,
                                payload: o.payload,
                                callback: null,
                                next: null
                            });
                            e: {
                                var m = e
                                  , g = o;
                                p = t;
                                var y = n;
                                switch (g.tag) {
                                case 1:
                                    if ("function" === typeof (m = g.payload)) {
                                        d = m.call(y, d, p);
                                        break e
                                    }
                                    d = m;
                                    break e;
                                case 3:
                                    m.flags = -65537 & m.flags | 128;
                                case 0:
                                    if (null === (p = "function" === typeof (m = g.payload) ? m.call(y, d, p) : m) || void 0 === p)
                                        break e;
                                    d = f({}, d, p);
                                    break e;
                                case 2:
                                    ti = !0
                                }
                            }
                            null !== (p = o.callback) && (e.flags |= 64,
                            h && (e.flags |= 8192),
                            null === (h = l.callbacks) ? l.callbacks = [p] : h.push(p))
                        } else
                            h = {
                                lane: p,
                                tag: o.tag,
                                payload: o.payload,
                                callback: o.callback,
                                next: null
                            },
                            null === c ? (u = c = h,
                            s = d) : c = c.next = h,
                            a |= p;
                        if (null === (o = o.next)) {
                            if (null === (o = l.shared.pending))
                                break;
                            o = (h = o).next,
                            h.next = null,
                            l.lastBaseUpdate = h,
                            l.shared.pending = null
                        }
                    }
                    null === c && (s = d),
                    l.baseState = s,
                    l.firstBaseUpdate = u,
                    l.lastBaseUpdate = c,
                    null === i && (l.shared.lanes = 0),
                    pu |= a,
                    e.lanes = a,
                    e.memoizedState = d
                }
            }
            function di(e, t) {
                if ("function" !== typeof e)
                    throw Error(a(191, e));
                e.call(t)
            }
            function fi(e, t) {
                var n = e.callbacks;
                if (null !== n)
                    for (e.callbacks = null,
                    e = 0; e < n.length; e++)
                        di(n[e], t)
            }
            var pi = F(null)
              , hi = F(0);
            function mi(e, t) {
                V(hi, e = du),
                V(pi, t),
                du = e | t.baseLanes
            }
            function gi() {
                V(hi, du),
                V(pi, pi.current)
            }
            function yi() {
                du = hi.current,
                I(pi),
                I(hi)
            }
            var vi = 0
              , bi = null
              , xi = null
              , wi = null
              , Si = !1
              , ki = !1
              , Ci = !1
              , ji = 0
              , Ei = 0
              , zi = null
              , Pi = 0;
            function _i() {
                throw Error(a(321))
            }
            function Ti(e, t) {
                if (null === t)
                    return !1;
                for (var n = 0; n < t.length && n < e.length; n++)
                    if (!Yn(e[n], t[n]))
                        return !1;
                return !0
            }
            function Ni(e, t, n, r, l, i) {
                return vi = i,
                bi = t,
                t.memoizedState = null,
                t.updateQueue = null,
                t.lanes = 0,
                L.H = null === e || null === e.memoizedState ? $a : qa,
                Ci = !1,
                i = n(r, l),
                Ci = !1,
                ki && (i = Wi(t, n, r, l)),
                Mi(e),
                i
            }
            function Mi(e) {
                L.H = Ba;
                var t = null !== xi && null !== xi.next;
                if (vi = 0,
                wi = xi = bi = null,
                Si = !1,
                Ei = 0,
                zi = null,
                t)
                    throw Error(a(300));
                null === e || zo || null !== (e = e.dependencies) && Cl(e) && (zo = !0)
            }
            function Wi(e, t, n, r) {
                bi = e;
                var l = 0;
                do {
                    if (ki && (zi = null),
                    Ei = 0,
                    ki = !1,
                    25 <= l)
                        throw Error(a(301));
                    if (l += 1,
                    wi = xi = null,
                    null != e.updateQueue) {
                        var i = e.updateQueue;
                        i.lastEffect = null,
                        i.events = null,
                        i.stores = null,
                        null != i.memoCache && (i.memoCache.index = 0)
                    }
                    L.H = Qa,
                    i = t(n, r)
                } while (ki);
                return i
            }
            function Li() {
                var e = L.H
                  , t = e.useState()[0];
                return t = "function" === typeof t.then ? Ii(t) : t,
                e = e.useState()[0],
                (null !== xi ? xi.memoizedState : null) !== e && (bi.flags |= 1024),
                t
            }
            function Ri() {
                var e = 0 !== ji;
                return ji = 0,
                e
            }
            function Oi(e, t, n) {
                t.updateQueue = e.updateQueue,
                t.flags &= -2053,
                e.lanes &= ~n
            }
            function Ai(e) {
                if (Si) {
                    for (e = e.memoizedState; null !== e; ) {
                        var t = e.queue;
                        null !== t && (t.pending = null),
                        e = e.next
                    }
                    Si = !1
                }
                vi = 0,
                wi = xi = bi = null,
                ki = !1,
                Ei = ji = 0,
                zi = null
            }
            function Di() {
                var e = {
                    memoizedState: null,
                    baseState: null,
                    baseQueue: null,
                    queue: null,
                    next: null
                };
                return null === wi ? bi.memoizedState = wi = e : wi = wi.next = e,
                wi
            }
            function Fi() {
                if (null === xi) {
                    var e = bi.alternate;
                    e = null !== e ? e.memoizedState : null
                } else
                    e = xi.next;
                var t = null === wi ? bi.memoizedState : wi.next;
                if (null !== t)
                    wi = t,
                    xi = e;
                else {
                    if (null === e) {
                        if (null === bi.alternate)
                            throw Error(a(467));
                        throw Error(a(310))
                    }
                    e = {
                        memoizedState: (xi = e).memoizedState,
                        baseState: xi.baseState,
                        baseQueue: xi.baseQueue,
                        queue: xi.queue,
                        next: null
                    },
                    null === wi ? bi.memoizedState = wi = e : wi = wi.next = e
                }
                return wi
            }
            function Ii(e) {
                var t = Ei;
                return Ei += 1,
                null === zi && (zi = []),
                e = Xl(zi, e, t),
                t = bi,
                null === (null === wi ? t.memoizedState : wi.next) && (t = t.alternate,
                L.H = null === t || null === t.memoizedState ? $a : qa),
                e
            }
            function Vi(e) {
                if (null !== e && "object" === typeof e) {
                    if ("function" === typeof e.then)
                        return Ii(e);
                    if (e.$$typeof === w)
                        return El(e)
                }
                throw Error(a(438, String(e)))
            }
            function Hi(e) {
                var t = null
                  , n = bi.updateQueue;
                if (null !== n && (t = n.memoCache),
                null == t) {
                    var r = bi.alternate;
                    null !== r && (null !== (r = r.updateQueue) && (null != (r = r.memoCache) && (t = {
                        data: r.data.map(function(e) {
                            return e.slice()
                        }),
                        index: 0
                    })))
                }
                if (null == t && (t = {
                    data: [],
                    index: 0
                }),
                null === n && (n = {
                    lastEffect: null,
                    events: null,
                    stores: null,
                    memoCache: null
                },
                bi.updateQueue = n),
                n.memoCache = t,
                void 0 === (n = t.data[t.index]))
                    for (n = t.data[t.index] = Array(e),
                    r = 0; r < e; r++)
                        n[r] = P;
                return t.index++,
                n
            }
            function Ui(e, t) {
                return "function" === typeof t ? t(e) : t
            }
            function Bi(e) {
                return $i(Fi(), xi, e)
            }
            function $i(e, t, n) {
                var r = e.queue;
                if (null === r)
                    throw Error(a(311));
                r.lastRenderedReducer = n;
                var l = e.baseQueue
                  , i = r.pending;
                if (null !== i) {
                    if (null !== l) {
                        var o = l.next;
                        l.next = i.next,
                        i.next = o
                    }
                    t.baseQueue = l = i,
                    r.pending = null
                }
                if (i = e.baseState,
                null === l)
                    e.memoizedState = i;
                else {
                    var s = o = null
                      , u = null
                      , c = t = l.next
                      , d = !1;
                    do {
                        var f = -536870913 & c.lane;
                        if (f !== c.lane ? (iu & f) === f : (vi & f) === f) {
                            var p = c.revertLane;
                            if (0 === p)
                                null !== u && (u = u.next = {
                                    lane: 0,
                                    revertLane: 0,
                                    action: c.action,
                                    hasEagerState: c.hasEagerState,
                                    eagerState: c.eagerState,
                                    next: null
                                }),
                                f === Al && (d = !0);
                            else {
                                if ((vi & p) === p) {
                                    c = c.next,
                                    p === Al && (d = !0);
                                    continue
                                }
                                f = {
                                    lane: 0,
                                    revertLane: c.revertLane,
                                    action: c.action,
                                    hasEagerState: c.hasEagerState,
                                    eagerState: c.eagerState,
                                    next: null
                                },
                                null === u ? (s = u = f,
                                o = i) : u = u.next = f,
                                bi.lanes |= p,
                                pu |= p
                            }
                            f = c.action,
                            Ci && n(i, f),
                            i = c.hasEagerState ? c.eagerState : n(i, f)
                        } else
                            p = {
                                lane: f,
                                revertLane: c.revertLane,
                                action: c.action,
                                hasEagerState: c.hasEagerState,
                                eagerState: c.eagerState,
                                next: null
                            },
                            null === u ? (s = u = p,
                            o = i) : u = u.next = p,
                            bi.lanes |= f,
                            pu |= f;
                        c = c.next
                    } while (null !== c && c !== t);
                    if (null === u ? o = i : u.next = s,
                    !Yn(i, e.memoizedState) && (zo = !0,
                    d && null !== (n = Dl)))
                        throw n;
                    e.memoizedState = i,
                    e.baseState = o,
                    e.baseQueue = u,
                    r.lastRenderedState = i
                }
                return null === l && (r.lanes = 0),
                [e.memoizedState, r.dispatch]
            }
            function qi(e) {
                var t = Fi()
                  , n = t.queue;
                if (null === n)
                    throw Error(a(311));
                n.lastRenderedReducer = e;
                var r = n.dispatch
                  , l = n.pending
                  , i = t.memoizedState;
                if (null !== l) {
                    n.pending = null;
                    var o = l = l.next;
                    do {
                        i = e(i, o.action),
                        o = o.next
                    } while (o !== l);
                    Yn(i, t.memoizedState) || (zo = !0),
                    t.memoizedState = i,
                    null === t.baseQueue && (t.baseState = i),
                    n.lastRenderedState = i
                }
                return [i, r]
            }
            function Qi(e, t, n) {
                var r = bi
                  , l = Fi()
                  , i = il;
                if (i) {
                    if (void 0 === n)
                        throw Error(a(407));
                    n = n()
                } else
                    n = t();
                var o = !Yn((xi || l).memoizedState, n);
                if (o && (l.memoizedState = n,
                zo = !0),
                l = l.queue,
                ga(2048, 8, Ki.bind(null, r, l, e), [e]),
                l.getSnapshot !== t || o || null !== wi && 1 & wi.memoizedState.tag) {
                    if (r.flags |= 2048,
                    pa(9, {
                        destroy: void 0,
                        resource: void 0
                    }, Yi.bind(null, r, l, n, t), null),
                    null === ru)
                        throw Error(a(349));
                    i || 0 !== (124 & vi) || Gi(r, t, n)
                }
                return n
            }
            function Gi(e, t, n) {
                e.flags |= 16384,
                e = {
                    getSnapshot: t,
                    value: n
                },
                null === (t = bi.updateQueue) ? (t = {
                    lastEffect: null,
                    events: null,
                    stores: null,
                    memoCache: null
                },
                bi.updateQueue = t,
                t.stores = [e]) : null === (n = t.stores) ? t.stores = [e] : n.push(e)
            }
            function Yi(e, t, n, r) {
                t.value = n,
                t.getSnapshot = r,
                Xi(t) && Zi(e)
            }
            function Ki(e, t, n) {
                return n(function() {
                    Xi(t) && Zi(e)
                })
            }
            function Xi(e) {
                var t = e.getSnapshot;
                e = e.value;
                try {
                    var n = t();
                    return !Yn(e, n)
                } catch (r) {
                    return !0
                }
            }
            function Zi(e) {
                var t = Nr(e, 2);
                null !== t && Ou(t, e, 2)
            }
            function Ji(e) {
                var t = Di();
                if ("function" === typeof e) {
                    var n = e;
                    if (e = n(),
                    Ci) {
                        fe(!0);
                        try {
                            n()
                        } finally {
                            fe(!1)
                        }
                    }
                }
                return t.memoizedState = t.baseState = e,
                t.queue = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Ui,
                    lastRenderedState: e
                },
                t
            }
            function ea(e, t, n, r) {
                return e.baseState = n,
                $i(e, xi, "function" === typeof r ? r : Ui)
            }
            function ta(e, t, n, r, l) {
                if (Va(e))
                    throw Error(a(485));
                if (null !== (e = t.action)) {
                    var i = {
                        payload: l,
                        action: e,
                        next: null,
                        isTransition: !0,
                        status: "pending",
                        value: null,
                        reason: null,
                        listeners: [],
                        then: function(e) {
                            i.listeners.push(e)
                        }
                    };
                    null !== L.T ? n(!0) : i.isTransition = !1,
                    r(i),
                    null === (n = t.pending) ? (i.next = t.pending = i,
                    na(t, i)) : (i.next = n.next,
                    t.pending = n.next = i)
                }
            }
            function na(e, t) {
                var n = t.action
                  , r = t.payload
                  , l = e.state;
                if (t.isTransition) {
                    var i = L.T
                      , a = {};
                    L.T = a;
                    try {
                        var o = n(l, r)
                          , s = L.S;
                        null !== s && s(a, o),
                        ra(e, t, o)
                    } catch (u) {
                        ia(e, t, u)
                    } finally {
                        L.T = i
                    }
                } else
                    try {
                        ra(e, t, i = n(l, r))
                    } catch (c) {
                        ia(e, t, c)
                    }
            }
            function ra(e, t, n) {
                null !== n && "object" === typeof n && "function" === typeof n.then ? n.then(function(n) {
                    la(e, t, n)
                }, function(n) {
                    return ia(e, t, n)
                }) : la(e, t, n)
            }
            function la(e, t, n) {
                t.status = "fulfilled",
                t.value = n,
                aa(t),
                e.state = n,
                null !== (t = e.pending) && ((n = t.next) === t ? e.pending = null : (n = n.next,
                t.next = n,
                na(e, n)))
            }
            function ia(e, t, n) {
                var r = e.pending;
                if (e.pending = null,
                null !== r) {
                    r = r.next;
                    do {
                        t.status = "rejected",
                        t.reason = n,
                        aa(t),
                        t = t.next
                    } while (t !== r)
                }
                e.action = null
            }
            function aa(e) {
                e = e.listeners;
                for (var t = 0; t < e.length; t++)
                    (0,
                    e[t])()
            }
            function oa(e, t) {
                return t
            }
            function sa(e, t) {
                if (il) {
                    var n = ru.formState;
                    if (null !== n) {
                        e: {
                            var r = bi;
                            if (il) {
                                if (ll) {
                                    t: {
                                        for (var l = ll, i = ol; 8 !== l.nodeType; ) {
                                            if (!i) {
                                                l = null;
                                                break t
                                            }
                                            if (null === (l = yd(l.nextSibling))) {
                                                l = null;
                                                break t
                                            }
                                        }
                                        l = "F!" === (i = l.data) || "F" === i ? l : null
                                    }
                                    if (l) {
                                        ll = yd(l.nextSibling),
                                        r = "F!" === l.data;
                                        break e
                                    }
                                }
                                ul(r)
                            }
                            r = !1
                        }
                        r && (t = n[0])
                    }
                }
                return (n = Di()).memoizedState = n.baseState = t,
                r = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: oa,
                    lastRenderedState: t
                },
                n.queue = r,
                n = Da.bind(null, bi, r),
                r.dispatch = n,
                r = Ji(!1),
                i = Ia.bind(null, bi, !1, r.queue),
                l = {
                    state: t,
                    dispatch: null,
                    action: e,
                    pending: null
                },
                (r = Di()).queue = l,
                n = ta.bind(null, bi, l, i, n),
                l.dispatch = n,
                r.memoizedState = e,
                [t, n, !1]
            }
            function ua(e) {
                return ca(Fi(), xi, e)
            }
            function ca(e, t, n) {
                if (t = $i(e, t, oa)[0],
                e = Bi(Ui)[0],
                "object" === typeof t && null !== t && "function" === typeof t.then)
                    try {
                        var r = Ii(t)
                    } catch (a) {
                        if (a === $l)
                            throw Ql;
                        throw a
                    }
                else
                    r = t;
                var l = (t = Fi()).queue
                  , i = l.dispatch;
                return n !== t.memoizedState && (bi.flags |= 2048,
                pa(9, {
                    destroy: void 0,
                    resource: void 0
                }, da.bind(null, l, n), null)),
                [r, i, e]
            }
            function da(e, t) {
                e.action = t
            }
            function fa(e) {
                var t = Fi()
                  , n = xi;
                if (null !== n)
                    return ca(t, n, e);
                Fi(),
                t = t.memoizedState;
                var r = (n = Fi()).queue.dispatch;
                return n.memoizedState = e,
                [t, r, !1]
            }
            function pa(e, t, n, r) {
                return e = {
                    tag: e,
                    create: n,
                    deps: r,
                    inst: t,
                    next: null
                },
                null === (t = bi.updateQueue) && (t = {
                    lastEffect: null,
                    events: null,
                    stores: null,
                    memoCache: null
                },
                bi.updateQueue = t),
                null === (n = t.lastEffect) ? t.lastEffect = e.next = e : (r = n.next,
                n.next = e,
                e.next = r,
                t.lastEffect = e),
                e
            }
            function ha() {
                return Fi().memoizedState
            }
            function ma(e, t, n, r) {
                var l = Di();
                r = void 0 === r ? null : r,
                bi.flags |= e,
                l.memoizedState = pa(1 | t, {
                    destroy: void 0,
                    resource: void 0
                }, n, r)
            }
            function ga(e, t, n, r) {
                var l = Fi();
                r = void 0 === r ? null : r;
                var i = l.memoizedState.inst;
                null !== xi && null !== r && Ti(r, xi.memoizedState.deps) ? l.memoizedState = pa(t, i, n, r) : (bi.flags |= e,
                l.memoizedState = pa(1 | t, i, n, r))
            }
            function ya(e, t) {
                ma(8390656, 8, e, t)
            }
            function va(e, t) {
                ga(2048, 8, e, t)
            }
            function ba(e, t) {
                return ga(4, 2, e, t)
            }
            function xa(e, t) {
                return ga(4, 4, e, t)
            }
            function wa(e, t) {
                if ("function" === typeof t) {
                    e = e();
                    var n = t(e);
                    return function() {
                        "function" === typeof n ? n() : t(null)
                    }
                }
                if (null !== t && void 0 !== t)
                    return e = e(),
                    t.current = e,
                    function() {
                        t.current = null
                    }
            }
            function Sa(e, t, n) {
                n = null !== n && void 0 !== n ? n.concat([e]) : null,
                ga(4, 4, wa.bind(null, t, e), n)
            }
            function ka() {}
            function Ca(e, t) {
                var n = Fi();
                t = void 0 === t ? null : t;
                var r = n.memoizedState;
                return null !== t && Ti(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
                e)
            }
            function ja(e, t) {
                var n = Fi();
                t = void 0 === t ? null : t;
                var r = n.memoizedState;
                if (null !== t && Ti(t, r[1]))
                    return r[0];
                if (r = e(),
                Ci) {
                    fe(!0);
                    try {
                        e()
                    } finally {
                        fe(!1)
                    }
                }
                return n.memoizedState = [r, t],
                r
            }
            function Ea(e, t, n) {
                return void 0 === n || 0 !== (1073741824 & vi) ? e.memoizedState = t : (e.memoizedState = n,
                e = Ru(),
                bi.lanes |= e,
                pu |= e,
                n)
            }
            function za(e, t, n, r) {
                return Yn(n, t) ? n : null !== pi.current ? (e = Ea(e, n, r),
                Yn(e, t) || (zo = !0),
                e) : 0 === (42 & vi) ? (zo = !0,
                e.memoizedState = n) : (e = Ru(),
                bi.lanes |= e,
                pu |= e,
                t)
            }
            function Pa(e, t, n, r, l) {
                var i = R.p;
                R.p = 0 !== i && 8 > i ? i : 8;
                var a = L.T
                  , o = {};
                L.T = o,
                Ia(e, !1, t, n);
                try {
                    var s = l()
                      , u = L.S;
                    if (null !== u && u(o, s),
                    null !== s && "object" === typeof s && "function" === typeof s.then)
                        Fa(e, t, function(e, t) {
                            var n = []
                              , r = {
                                status: "pending",
                                value: null,
                                reason: null,
                                then: function(e) {
                                    n.push(e)
                                }
                            };
                            return e.then(function() {
                                r.status = "fulfilled",
                                r.value = t;
                                for (var e = 0; e < n.length; e++)
                                    (0,
                                    n[e])(t)
                            }, function(e) {
                                for (r.status = "rejected",
                                r.reason = e,
                                e = 0; e < n.length; e++)
                                    (0,
                                    n[e])(void 0)
                            }),
                            r
                        }(s, r), Lu());
                    else
                        Fa(e, t, r, Lu())
                } catch (c) {
                    Fa(e, t, {
                        then: function() {},
                        status: "rejected",
                        reason: c
                    }, Lu())
                } finally {
                    R.p = i,
                    L.T = a
                }
            }
            function _a() {}
            function Ta(e, t, n, r) {
                if (5 !== e.tag)
                    throw Error(a(476));
                var l = Na(e).queue;
                Pa(e, l, t, O, null === n ? _a : function() {
                    return Ma(e),
                    n(r)
                }
                )
            }
            function Na(e) {
                var t = e.memoizedState;
                if (null !== t)
                    return t;
                var n = {};
                return (t = {
                    memoizedState: O,
                    baseState: O,
                    baseQueue: null,
                    queue: {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: Ui,
                        lastRenderedState: O
                    },
                    next: null
                }).next = {
                    memoizedState: n,
                    baseState: n,
                    baseQueue: null,
                    queue: {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: Ui,
                        lastRenderedState: n
                    },
                    next: null
                },
                e.memoizedState = t,
                null !== (e = e.alternate) && (e.memoizedState = t),
                t
            }
            function Ma(e) {
                Fa(e, Na(e).next.queue, {}, Lu())
            }
            function Wa() {
                return El(Gd)
            }
            function La() {
                return Fi().memoizedState
            }
            function Ra() {
                return Fi().memoizedState
            }
            function Oa(e) {
                for (var t = e.return; null !== t; ) {
                    switch (t.tag) {
                    case 24:
                    case 3:
                        var n = Lu()
                          , r = ii(t, e = li(n), n);
                        return null !== r && (Ou(r, t, n),
                        ai(r, t, n)),
                        t = {
                            cache: Wl()
                        },
                        void (e.payload = t)
                    }
                    t = t.return
                }
            }
            function Aa(e, t, n) {
                var r = Lu();
                n = {
                    lane: r,
                    revertLane: 0,
                    action: n,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null
                },
                Va(e) ? Ha(t, n) : null !== (n = Tr(e, t, n, r)) && (Ou(n, e, r),
                Ua(n, t, r))
            }
            function Da(e, t, n) {
                Fa(e, t, n, Lu())
            }
            function Fa(e, t, n, r) {
                var l = {
                    lane: r,
                    revertLane: 0,
                    action: n,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null
                };
                if (Va(e))
                    Ha(t, l);
                else {
                    var i = e.alternate;
                    if (0 === e.lanes && (null === i || 0 === i.lanes) && null !== (i = t.lastRenderedReducer))
                        try {
                            var a = t.lastRenderedState
                              , o = i(a, n);
                            if (l.hasEagerState = !0,
                            l.eagerState = o,
                            Yn(o, a))
                                return _r(e, t, l, 0),
                                null === ru && Pr(),
                                !1
                        } catch (s) {}
                    if (null !== (n = Tr(e, t, l, r)))
                        return Ou(n, e, r),
                        Ua(n, t, r),
                        !0
                }
                return !1
            }
            function Ia(e, t, n, r) {
                if (r = {
                    lane: 2,
                    revertLane: _c(),
                    action: r,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null
                },
                Va(e)) {
                    if (t)
                        throw Error(a(479))
                } else
                    null !== (t = Tr(e, n, r, 2)) && Ou(t, e, 2)
            }
            function Va(e) {
                var t = e.alternate;
                return e === bi || null !== t && t === bi
            }
            function Ha(e, t) {
                ki = Si = !0;
                var n = e.pending;
                null === n ? t.next = t : (t.next = n.next,
                n.next = t),
                e.pending = t
            }
            function Ua(e, t, n) {
                if (0 !== (4194048 & n)) {
                    var r = t.lanes;
                    n |= r &= e.pendingLanes,
                    t.lanes = n,
                    ze(e, n)
                }
            }
            var Ba = {
                readContext: El,
                use: Vi,
                useCallback: _i,
                useContext: _i,
                useEffect: _i,
                useImperativeHandle: _i,
                useLayoutEffect: _i,
                useInsertionEffect: _i,
                useMemo: _i,
                useReducer: _i,
                useRef: _i,
                useState: _i,
                useDebugValue: _i,
                useDeferredValue: _i,
                useTransition: _i,
                useSyncExternalStore: _i,
                useId: _i,
                useHostTransitionStatus: _i,
                useFormState: _i,
                useActionState: _i,
                useOptimistic: _i,
                useMemoCache: _i,
                useCacheRefresh: _i
            }
              , $a = {
                readContext: El,
                use: Vi,
                useCallback: function(e, t) {
                    return Di().memoizedState = [e, void 0 === t ? null : t],
                    e
                },
                useContext: El,
                useEffect: ya,
                useImperativeHandle: function(e, t, n) {
                    n = null !== n && void 0 !== n ? n.concat([e]) : null,
                    ma(4194308, 4, wa.bind(null, t, e), n)
                },
                useLayoutEffect: function(e, t) {
                    return ma(4194308, 4, e, t)
                },
                useInsertionEffect: function(e, t) {
                    ma(4, 2, e, t)
                },
                useMemo: function(e, t) {
                    var n = Di();
                    t = void 0 === t ? null : t;
                    var r = e();
                    if (Ci) {
                        fe(!0);
                        try {
                            e()
                        } finally {
                            fe(!1)
                        }
                    }
                    return n.memoizedState = [r, t],
                    r
                },
                useReducer: function(e, t, n) {
                    var r = Di();
                    if (void 0 !== n) {
                        var l = n(t);
                        if (Ci) {
                            fe(!0);
                            try {
                                n(t)
                            } finally {
                                fe(!1)
                            }
                        }
                    } else
                        l = t;
                    return r.memoizedState = r.baseState = l,
                    e = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: e,
                        lastRenderedState: l
                    },
                    r.queue = e,
                    e = e.dispatch = Aa.bind(null, bi, e),
                    [r.memoizedState, e]
                },
                useRef: function(e) {
                    return e = {
                        current: e
                    },
                    Di().memoizedState = e
                },
                useState: function(e) {
                    var t = (e = Ji(e)).queue
                      , n = Da.bind(null, bi, t);
                    return t.dispatch = n,
                    [e.memoizedState, n]
                },
                useDebugValue: ka,
                useDeferredValue: function(e, t) {
                    return Ea(Di(), e, t)
                },
                useTransition: function() {
                    var e = Ji(!1);
                    return e = Pa.bind(null, bi, e.queue, !0, !1),
                    Di().memoizedState = e,
                    [!1, e]
                },
                useSyncExternalStore: function(e, t, n) {
                    var r = bi
                      , l = Di();
                    if (il) {
                        if (void 0 === n)
                            throw Error(a(407));
                        n = n()
                    } else {
                        if (n = t(),
                        null === ru)
                            throw Error(a(349));
                        0 !== (124 & iu) || Gi(r, t, n)
                    }
                    l.memoizedState = n;
                    var i = {
                        value: n,
                        getSnapshot: t
                    };
                    return l.queue = i,
                    ya(Ki.bind(null, r, i, e), [e]),
                    r.flags |= 2048,
                    pa(9, {
                        destroy: void 0,
                        resource: void 0
                    }, Yi.bind(null, r, i, n, t), null),
                    n
                },
                useId: function() {
                    var e = Di()
                      , t = ru.identifierPrefix;
                    if (il) {
                        var n = Zr;
                        t = "\xab" + t + "R" + (n = (Xr & ~(1 << 32 - pe(Xr) - 1)).toString(32) + n),
                        0 < (n = ji++) && (t += "H" + n.toString(32)),
                        t += "\xbb"
                    } else
                        t = "\xab" + t + "r" + (n = Pi++).toString(32) + "\xbb";
                    return e.memoizedState = t
                },
                useHostTransitionStatus: Wa,
                useFormState: sa,
                useActionState: sa,
                useOptimistic: function(e) {
                    var t = Di();
                    t.memoizedState = t.baseState = e;
                    var n = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: null,
                        lastRenderedState: null
                    };
                    return t.queue = n,
                    t = Ia.bind(null, bi, !0, n),
                    n.dispatch = t,
                    [e, t]
                },
                useMemoCache: Hi,
                useCacheRefresh: function() {
                    return Di().memoizedState = Oa.bind(null, bi)
                }
            }
              , qa = {
                readContext: El,
                use: Vi,
                useCallback: Ca,
                useContext: El,
                useEffect: va,
                useImperativeHandle: Sa,
                useInsertionEffect: ba,
                useLayoutEffect: xa,
                useMemo: ja,
                useReducer: Bi,
                useRef: ha,
                useState: function() {
                    return Bi(Ui)
                },
                useDebugValue: ka,
                useDeferredValue: function(e, t) {
                    return za(Fi(), xi.memoizedState, e, t)
                },
                useTransition: function() {
                    var e = Bi(Ui)[0]
                      , t = Fi().memoizedState;
                    return ["boolean" === typeof e ? e : Ii(e), t]
                },
                useSyncExternalStore: Qi,
                useId: La,
                useHostTransitionStatus: Wa,
                useFormState: ua,
                useActionState: ua,
                useOptimistic: function(e, t) {
                    return ea(Fi(), 0, e, t)
                },
                useMemoCache: Hi,
                useCacheRefresh: Ra
            }
              , Qa = {
                readContext: El,
                use: Vi,
                useCallback: Ca,
                useContext: El,
                useEffect: va,
                useImperativeHandle: Sa,
                useInsertionEffect: ba,
                useLayoutEffect: xa,
                useMemo: ja,
                useReducer: qi,
                useRef: ha,
                useState: function() {
                    return qi(Ui)
                },
                useDebugValue: ka,
                useDeferredValue: function(e, t) {
                    var n = Fi();
                    return null === xi ? Ea(n, e, t) : za(n, xi.memoizedState, e, t)
                },
                useTransition: function() {
                    var e = qi(Ui)[0]
                      , t = Fi().memoizedState;
                    return ["boolean" === typeof e ? e : Ii(e), t]
                },
                useSyncExternalStore: Qi,
                useId: La,
                useHostTransitionStatus: Wa,
                useFormState: fa,
                useActionState: fa,
                useOptimistic: function(e, t) {
                    var n = Fi();
                    return null !== xi ? ea(n, 0, e, t) : (n.baseState = e,
                    [e, n.queue.dispatch])
                },
                useMemoCache: Hi,
                useCacheRefresh: Ra
            }
              , Ga = null
              , Ya = 0;
            function Ka(e) {
                var t = Ya;
                return Ya += 1,
                null === Ga && (Ga = []),
                Xl(Ga, e, t)
            }
            function Xa(e, t) {
                t = t.props.ref,
                e.ref = void 0 !== t ? t : null
            }
            function Za(e, t) {
                if (t.$$typeof === p)
                    throw Error(a(525));
                throw e = Object.prototype.toString.call(t),
                Error(a(31, "[object Object]" === e ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
            }
            function Ja(e) {
                return (0,
                e._init)(e._payload)
            }
            function eo(e) {
                function t(t, n) {
                    if (e) {
                        var r = t.deletions;
                        null === r ? (t.deletions = [n],
                        t.flags |= 16) : r.push(n)
                    }
                }
                function n(n, r) {
                    if (!e)
                        return null;
                    for (; null !== r; )
                        t(n, r),
                        r = r.sibling;
                    return null
                }
                function r(e) {
                    for (var t = new Map; null !== e; )
                        null !== e.key ? t.set(e.key, e) : t.set(e.index, e),
                        e = e.sibling;
                    return t
                }
                function l(e, t) {
                    return (e = Dr(e, t)).index = 0,
                    e.sibling = null,
                    e
                }
                function i(t, n, r) {
                    return t.index = r,
                    e ? null !== (r = t.alternate) ? (r = r.index) < n ? (t.flags |= 67108866,
                    n) : r : (t.flags |= 67108866,
                    n) : (t.flags |= 1048576,
                    n)
                }
                function o(t) {
                    return e && null === t.alternate && (t.flags |= 67108866),
                    t
                }
                function s(e, t, n, r) {
                    return null === t || 6 !== t.tag ? ((t = Hr(n, e.mode, r)).return = e,
                    t) : ((t = l(t, n)).return = e,
                    t)
                }
                function u(e, t, n, r) {
                    var i = n.type;
                    return i === g ? d(e, t, n.props.children, r, n.key) : null !== t && (t.elementType === i || "object" === typeof i && null !== i && i.$$typeof === E && Ja(i) === t.type) ? (Xa(t = l(t, n.props), n),
                    t.return = e,
                    t) : (Xa(t = Ir(n.type, n.key, n.props, null, e.mode, r), n),
                    t.return = e,
                    t)
                }
                function c(e, t, n, r) {
                    return null === t || 4 !== t.tag || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ((t = Ur(n, e.mode, r)).return = e,
                    t) : ((t = l(t, n.children || [])).return = e,
                    t)
                }
                function d(e, t, n, r, i) {
                    return null === t || 7 !== t.tag ? ((t = Vr(n, e.mode, r, i)).return = e,
                    t) : ((t = l(t, n)).return = e,
                    t)
                }
                function f(e, t, n) {
                    if ("string" === typeof t && "" !== t || "number" === typeof t || "bigint" === typeof t)
                        return (t = Hr("" + t, e.mode, n)).return = e,
                        t;
                    if ("object" === typeof t && null !== t) {
                        switch (t.$$typeof) {
                        case h:
                            return Xa(n = Ir(t.type, t.key, t.props, null, e.mode, n), t),
                            n.return = e,
                            n;
                        case m:
                            return (t = Ur(t, e.mode, n)).return = e,
                            t;
                        case E:
                            return f(e, t = (0,
                            t._init)(t._payload), n)
                        }
                        if (W(t) || T(t))
                            return (t = Vr(t, e.mode, n, null)).return = e,
                            t;
                        if ("function" === typeof t.then)
                            return f(e, Ka(t), n);
                        if (t.$$typeof === w)
                            return f(e, zl(e, t), n);
                        Za(e, t)
                    }
                    return null
                }
                function p(e, t, n, r) {
                    var l = null !== t ? t.key : null;
                    if ("string" === typeof n && "" !== n || "number" === typeof n || "bigint" === typeof n)
                        return null !== l ? null : s(e, t, "" + n, r);
                    if ("object" === typeof n && null !== n) {
                        switch (n.$$typeof) {
                        case h:
                            return n.key === l ? u(e, t, n, r) : null;
                        case m:
                            return n.key === l ? c(e, t, n, r) : null;
                        case E:
                            return p(e, t, n = (l = n._init)(n._payload), r)
                        }
                        if (W(n) || T(n))
                            return null !== l ? null : d(e, t, n, r, null);
                        if ("function" === typeof n.then)
                            return p(e, t, Ka(n), r);
                        if (n.$$typeof === w)
                            return p(e, t, zl(e, n), r);
                        Za(e, n)
                    }
                    return null
                }
                function y(e, t, n, r, l) {
                    if ("string" === typeof r && "" !== r || "number" === typeof r || "bigint" === typeof r)
                        return s(t, e = e.get(n) || null, "" + r, l);
                    if ("object" === typeof r && null !== r) {
                        switch (r.$$typeof) {
                        case h:
                            return u(t, e = e.get(null === r.key ? n : r.key) || null, r, l);
                        case m:
                            return c(t, e = e.get(null === r.key ? n : r.key) || null, r, l);
                        case E:
                            return y(e, t, n, r = (0,
                            r._init)(r._payload), l)
                        }
                        if (W(r) || T(r))
                            return d(t, e = e.get(n) || null, r, l, null);
                        if ("function" === typeof r.then)
                            return y(e, t, n, Ka(r), l);
                        if (r.$$typeof === w)
                            return y(e, t, n, zl(t, r), l);
                        Za(t, r)
                    }
                    return null
                }
                function v(s, u, c, d) {
                    if ("object" === typeof c && null !== c && c.type === g && null === c.key && (c = c.props.children),
                    "object" === typeof c && null !== c) {
                        switch (c.$$typeof) {
                        case h:
                            e: {
                                for (var b = c.key; null !== u; ) {
                                    if (u.key === b) {
                                        if ((b = c.type) === g) {
                                            if (7 === u.tag) {
                                                n(s, u.sibling),
                                                (d = l(u, c.props.children)).return = s,
                                                s = d;
                                                break e
                                            }
                                        } else if (u.elementType === b || "object" === typeof b && null !== b && b.$$typeof === E && Ja(b) === u.type) {
                                            n(s, u.sibling),
                                            Xa(d = l(u, c.props), c),
                                            d.return = s,
                                            s = d;
                                            break e
                                        }
                                        n(s, u);
                                        break
                                    }
                                    t(s, u),
                                    u = u.sibling
                                }
                                c.type === g ? ((d = Vr(c.props.children, s.mode, d, c.key)).return = s,
                                s = d) : (Xa(d = Ir(c.type, c.key, c.props, null, s.mode, d), c),
                                d.return = s,
                                s = d)
                            }
                            return o(s);
                        case m:
                            e: {
                                for (b = c.key; null !== u; ) {
                                    if (u.key === b) {
                                        if (4 === u.tag && u.stateNode.containerInfo === c.containerInfo && u.stateNode.implementation === c.implementation) {
                                            n(s, u.sibling),
                                            (d = l(u, c.children || [])).return = s,
                                            s = d;
                                            break e
                                        }
                                        n(s, u);
                                        break
                                    }
                                    t(s, u),
                                    u = u.sibling
                                }
                                (d = Ur(c, s.mode, d)).return = s,
                                s = d
                            }
                            return o(s);
                        case E:
                            return v(s, u, c = (b = c._init)(c._payload), d)
                        }
                        if (W(c))
                            return function(l, a, o, s) {
                                for (var u = null, c = null, d = a, h = a = 0, m = null; null !== d && h < o.length; h++) {
                                    d.index > h ? (m = d,
                                    d = null) : m = d.sibling;
                                    var g = p(l, d, o[h], s);
                                    if (null === g) {
                                        null === d && (d = m);
                                        break
                                    }
                                    e && d && null === g.alternate && t(l, d),
                                    a = i(g, a, h),
                                    null === c ? u = g : c.sibling = g,
                                    c = g,
                                    d = m
                                }
                                if (h === o.length)
                                    return n(l, d),
                                    il && Jr(l, h),
                                    u;
                                if (null === d) {
                                    for (; h < o.length; h++)
                                        null !== (d = f(l, o[h], s)) && (a = i(d, a, h),
                                        null === c ? u = d : c.sibling = d,
                                        c = d);
                                    return il && Jr(l, h),
                                    u
                                }
                                for (d = r(d); h < o.length; h++)
                                    null !== (m = y(d, l, h, o[h], s)) && (e && null !== m.alternate && d.delete(null === m.key ? h : m.key),
                                    a = i(m, a, h),
                                    null === c ? u = m : c.sibling = m,
                                    c = m);
                                return e && d.forEach(function(e) {
                                    return t(l, e)
                                }),
                                il && Jr(l, h),
                                u
                            }(s, u, c, d);
                        if (T(c)) {
                            if ("function" !== typeof (b = T(c)))
                                throw Error(a(150));
                            return function(l, o, s, u) {
                                if (null == s)
                                    throw Error(a(151));
                                for (var c = null, d = null, h = o, m = o = 0, g = null, v = s.next(); null !== h && !v.done; m++,
                                v = s.next()) {
                                    h.index > m ? (g = h,
                                    h = null) : g = h.sibling;
                                    var b = p(l, h, v.value, u);
                                    if (null === b) {
                                        null === h && (h = g);
                                        break
                                    }
                                    e && h && null === b.alternate && t(l, h),
                                    o = i(b, o, m),
                                    null === d ? c = b : d.sibling = b,
                                    d = b,
                                    h = g
                                }
                                if (v.done)
                                    return n(l, h),
                                    il && Jr(l, m),
                                    c;
                                if (null === h) {
                                    for (; !v.done; m++,
                                    v = s.next())
                                        null !== (v = f(l, v.value, u)) && (o = i(v, o, m),
                                        null === d ? c = v : d.sibling = v,
                                        d = v);
                                    return il && Jr(l, m),
                                    c
                                }
                                for (h = r(h); !v.done; m++,
                                v = s.next())
                                    null !== (v = y(h, l, m, v.value, u)) && (e && null !== v.alternate && h.delete(null === v.key ? m : v.key),
                                    o = i(v, o, m),
                                    null === d ? c = v : d.sibling = v,
                                    d = v);
                                return e && h.forEach(function(e) {
                                    return t(l, e)
                                }),
                                il && Jr(l, m),
                                c
                            }(s, u, c = b.call(c), d)
                        }
                        if ("function" === typeof c.then)
                            return v(s, u, Ka(c), d);
                        if (c.$$typeof === w)
                            return v(s, u, zl(s, c), d);
                        Za(s, c)
                    }
                    return "string" === typeof c && "" !== c || "number" === typeof c || "bigint" === typeof c ? (c = "" + c,
                    null !== u && 6 === u.tag ? (n(s, u.sibling),
                    (d = l(u, c)).return = s,
                    s = d) : (n(s, u),
                    (d = Hr(c, s.mode, d)).return = s,
                    s = d),
                    o(s)) : n(s, u)
                }
                return function(e, t, n, r) {
                    try {
                        Ya = 0;
                        var l = v(e, t, n, r);
                        return Ga = null,
                        l
                    } catch (a) {
                        if (a === $l || a === Ql)
                            throw a;
                        var i = Or(29, a, null, e.mode);
                        return i.lanes = r,
                        i.return = e,
                        i
                    }
                }
            }
            var to = eo(!0)
              , no = eo(!1)
              , ro = F(null)
              , lo = null;
            function io(e) {
                var t = e.alternate;
                V(uo, 1 & uo.current),
                V(ro, e),
                null === lo && (null === t || null !== pi.current || null !== t.memoizedState) && (lo = e)
            }
            function ao(e) {
                if (22 === e.tag) {
                    if (V(uo, uo.current),
                    V(ro, e),
                    null === lo) {
                        var t = e.alternate;
                        null !== t && null !== t.memoizedState && (lo = e)
                    }
                } else
                    oo()
            }
            function oo() {
                V(uo, uo.current),
                V(ro, ro.current)
            }
            function so(e) {
                I(ro),
                lo === e && (lo = null),
                I(uo)
            }
            var uo = F(0);
            function co(e) {
                for (var t = e; null !== t; ) {
                    if (13 === t.tag) {
                        var n = t.memoizedState;
                        if (null !== n && (null === (n = n.dehydrated) || "$?" === n.data || gd(n)))
                            return t
                    } else if (19 === t.tag && void 0 !== t.memoizedProps.revealOrder) {
                        if (0 !== (128 & t.flags))
                            return t
                    } else if (null !== t.child) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break;
                    for (; null === t.sibling; ) {
                        if (null === t.return || t.return === e)
                            return null;
                        t = t.return
                    }
                    t.sibling.return = t.return,
                    t = t.sibling
                }
                return null
            }
            function fo(e, t, n, r) {
                n = null === (n = n(r, t = e.memoizedState)) || void 0 === n ? t : f({}, t, n),
                e.memoizedState = n,
                0 === e.lanes && (e.updateQueue.baseState = n)
            }
            var po = {
                enqueueSetState: function(e, t, n) {
                    e = e._reactInternals;
                    var r = Lu()
                      , l = li(r);
                    l.payload = t,
                    void 0 !== n && null !== n && (l.callback = n),
                    null !== (t = ii(e, l, r)) && (Ou(t, e, r),
                    ai(t, e, r))
                },
                enqueueReplaceState: function(e, t, n) {
                    e = e._reactInternals;
                    var r = Lu()
                      , l = li(r);
                    l.tag = 1,
                    l.payload = t,
                    void 0 !== n && null !== n && (l.callback = n),
                    null !== (t = ii(e, l, r)) && (Ou(t, e, r),
                    ai(t, e, r))
                },
                enqueueForceUpdate: function(e, t) {
                    e = e._reactInternals;
                    var n = Lu()
                      , r = li(n);
                    r.tag = 2,
                    void 0 !== t && null !== t && (r.callback = t),
                    null !== (t = ii(e, r, n)) && (Ou(t, e, n),
                    ai(t, e, n))
                }
            };
            function ho(e, t, n, r, l, i, a) {
                return "function" === typeof (e = e.stateNode).shouldComponentUpdate ? e.shouldComponentUpdate(r, i, a) : !t.prototype || !t.prototype.isPureReactComponent || (!Kn(n, r) || !Kn(l, i))
            }
            function mo(e, t, n, r) {
                e = t.state,
                "function" === typeof t.componentWillReceiveProps && t.componentWillReceiveProps(n, r),
                "function" === typeof t.UNSAFE_componentWillReceiveProps && t.UNSAFE_componentWillReceiveProps(n, r),
                t.state !== e && po.enqueueReplaceState(t, t.state, null)
            }
            function go(e, t) {
                var n = t;
                if ("ref"in t)
                    for (var r in n = {},
                    t)
                        "ref" !== r && (n[r] = t[r]);
                if (e = e.defaultProps)
                    for (var l in n === t && (n = f({}, n)),
                    e)
                        void 0 === n[l] && (n[l] = e[l]);
                return n
            }
            var yo = "function" === typeof reportError ? reportError : function(e) {
                if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
                    var t = new window.ErrorEvent("error",{
                        bubbles: !0,
                        cancelable: !0,
                        message: "object" === typeof e && null !== e && "string" === typeof e.message ? String(e.message) : String(e),
                        error: e
                    });
                    if (!window.dispatchEvent(t))
                        return
                } else if ("object" === typeof process && "function" === typeof process.emit)
                    return void process.emit("uncaughtException", e);
                console.error(e)
            }
            ;
            function vo(e) {
                yo(e)
            }
            function bo(e) {
                console.error(e)
            }
            function xo(e) {
                yo(e)
            }
            function wo(e, t) {
                try {
                    (0,
                    e.onUncaughtError)(t.value, {
                        componentStack: t.stack
                    })
                } catch (n) {
                    setTimeout(function() {
                        throw n
                    })
                }
            }
            function So(e, t, n) {
                try {
                    (0,
                    e.onCaughtError)(n.value, {
                        componentStack: n.stack,
                        errorBoundary: 1 === t.tag ? t.stateNode : null
                    })
                } catch (r) {
                    setTimeout(function() {
                        throw r
                    })
                }
            }
            function ko(e, t, n) {
                return (n = li(n)).tag = 3,
                n.payload = {
                    element: null
                },
                n.callback = function() {
                    wo(e, t)
                }
                ,
                n
            }
            function Co(e) {
                return (e = li(e)).tag = 3,
                e
            }
            function jo(e, t, n, r) {
                var l = n.type.getDerivedStateFromError;
                if ("function" === typeof l) {
                    var i = r.value;
                    e.payload = function() {
                        return l(i)
                    }
                    ,
                    e.callback = function() {
                        So(t, n, r)
                    }
                }
                var a = n.stateNode;
                null !== a && "function" === typeof a.componentDidCatch && (e.callback = function() {
                    So(t, n, r),
                    "function" !== typeof l && (null === Cu ? Cu = new Set([this]) : Cu.add(this));
                    var e = r.stack;
                    this.componentDidCatch(r.value, {
                        componentStack: null !== e ? e : ""
                    })
                }
                )
            }
            var Eo = Error(a(461))
              , zo = !1;
            function Po(e, t, n, r) {
                t.child = null === e ? no(t, null, n, r) : to(t, e.child, n, r)
            }
            function _o(e, t, n, r, l) {
                n = n.render;
                var i = t.ref;
                if ("ref"in r) {
                    var a = {};
                    for (var o in r)
                        "ref" !== o && (a[o] = r[o])
                } else
                    a = r;
                return jl(t),
                r = Ni(e, t, n, a, i, l),
                o = Ri(),
                null === e || zo ? (il && o && tl(t),
                t.flags |= 1,
                Po(e, t, r, l),
                t.child) : (Oi(e, t, l),
                Yo(e, t, l))
            }
            function To(e, t, n, r, l) {
                if (null === e) {
                    var i = n.type;
                    return "function" !== typeof i || Ar(i) || void 0 !== i.defaultProps || null !== n.compare ? ((e = Ir(n.type, null, r, t, t.mode, l)).ref = t.ref,
                    e.return = t,
                    t.child = e) : (t.tag = 15,
                    t.type = i,
                    No(e, t, i, r, l))
                }
                if (i = e.child,
                !Ko(e, l)) {
                    var a = i.memoizedProps;
                    if ((n = null !== (n = n.compare) ? n : Kn)(a, r) && e.ref === t.ref)
                        return Yo(e, t, l)
                }
                return t.flags |= 1,
                (e = Dr(i, r)).ref = t.ref,
                e.return = t,
                t.child = e
            }
            function No(e, t, n, r, l) {
                if (null !== e) {
                    var i = e.memoizedProps;
                    if (Kn(i, r) && e.ref === t.ref) {
                        if (zo = !1,
                        t.pendingProps = r = i,
                        !Ko(e, l))
                            return t.lanes = e.lanes,
                            Yo(e, t, l);
                        0 !== (131072 & e.flags) && (zo = !0)
                    }
                }
                return Ro(e, t, n, r, l)
            }
            function Mo(e, t, n) {
                var r = t.pendingProps
                  , l = r.children
                  , i = null !== e ? e.memoizedState : null;
                if ("hidden" === r.mode) {
                    if (0 !== (128 & t.flags)) {
                        if (r = null !== i ? i.baseLanes | n : n,
                        null !== e) {
                            for (l = t.child = e.child,
                            i = 0; null !== l; )
                                i = i | l.lanes | l.childLanes,
                                l = l.sibling;
                            t.childLanes = i & ~r
                        } else
                            t.childLanes = 0,
                            t.child = null;
                        return Wo(e, t, r, n)
                    }
                    if (0 === (536870912 & n))
                        return t.lanes = t.childLanes = 536870912,
                        Wo(e, t, null !== i ? i.baseLanes | n : n, n);
                    t.memoizedState = {
                        baseLanes: 0,
                        cachePool: null
                    },
                    null !== e && Ul(0, null !== i ? i.cachePool : null),
                    null !== i ? mi(t, i) : gi(),
                    ao(t)
                } else
                    null !== i ? (Ul(0, i.cachePool),
                    mi(t, i),
                    oo(),
                    t.memoizedState = null) : (null !== e && Ul(0, null),
                    gi(),
                    oo());
                return Po(e, t, l, n),
                t.child
            }
            function Wo(e, t, n, r) {
                var l = Hl();
                return l = null === l ? null : {
                    parent: Ml._currentValue,
                    pool: l
                },
                t.memoizedState = {
                    baseLanes: n,
                    cachePool: l
                },
                null !== e && Ul(0, null),
                gi(),
                ao(t),
                null !== e && kl(e, t, r, !0),
                null
            }
            function Lo(e, t) {
                var n = t.ref;
                if (null === n)
                    null !== e && null !== e.ref && (t.flags |= 4194816);
                else {
                    if ("function" !== typeof n && "object" !== typeof n)
                        throw Error(a(284));
                    null !== e && e.ref === n || (t.flags |= 4194816)
                }
            }
            function Ro(e, t, n, r, l) {
                return jl(t),
                n = Ni(e, t, n, r, void 0, l),
                r = Ri(),
                null === e || zo ? (il && r && tl(t),
                t.flags |= 1,
                Po(e, t, n, l),
                t.child) : (Oi(e, t, l),
                Yo(e, t, l))
            }
            function Oo(e, t, n, r, l, i) {
                return jl(t),
                t.updateQueue = null,
                n = Wi(t, r, n, l),
                Mi(e),
                r = Ri(),
                null === e || zo ? (il && r && tl(t),
                t.flags |= 1,
                Po(e, t, n, i),
                t.child) : (Oi(e, t, i),
                Yo(e, t, i))
            }
            function Ao(e, t, n, r, l) {
                if (jl(t),
                null === t.stateNode) {
                    var i = Lr
                      , a = n.contextType;
                    "object" === typeof a && null !== a && (i = El(a)),
                    i = new n(r,i),
                    t.memoizedState = null !== i.state && void 0 !== i.state ? i.state : null,
                    i.updater = po,
                    t.stateNode = i,
                    i._reactInternals = t,
                    (i = t.stateNode).props = r,
                    i.state = t.memoizedState,
                    i.refs = {},
                    ni(t),
                    a = n.contextType,
                    i.context = "object" === typeof a && null !== a ? El(a) : Lr,
                    i.state = t.memoizedState,
                    "function" === typeof (a = n.getDerivedStateFromProps) && (fo(t, n, a, r),
                    i.state = t.memoizedState),
                    "function" === typeof n.getDerivedStateFromProps || "function" === typeof i.getSnapshotBeforeUpdate || "function" !== typeof i.UNSAFE_componentWillMount && "function" !== typeof i.componentWillMount || (a = i.state,
                    "function" === typeof i.componentWillMount && i.componentWillMount(),
                    "function" === typeof i.UNSAFE_componentWillMount && i.UNSAFE_componentWillMount(),
                    a !== i.state && po.enqueueReplaceState(i, i.state, null),
                    ci(t, r, i, l),
                    ui(),
                    i.state = t.memoizedState),
                    "function" === typeof i.componentDidMount && (t.flags |= 4194308),
                    r = !0
                } else if (null === e) {
                    i = t.stateNode;
                    var o = t.memoizedProps
                      , s = go(n, o);
                    i.props = s;
                    var u = i.context
                      , c = n.contextType;
                    a = Lr,
                    "object" === typeof c && null !== c && (a = El(c));
                    var d = n.getDerivedStateFromProps;
                    c = "function" === typeof d || "function" === typeof i.getSnapshotBeforeUpdate,
                    o = t.pendingProps !== o,
                    c || "function" !== typeof i.UNSAFE_componentWillReceiveProps && "function" !== typeof i.componentWillReceiveProps || (o || u !== a) && mo(t, i, r, a),
                    ti = !1;
                    var f = t.memoizedState;
                    i.state = f,
                    ci(t, r, i, l),
                    ui(),
                    u = t.memoizedState,
                    o || f !== u || ti ? ("function" === typeof d && (fo(t, n, d, r),
                    u = t.memoizedState),
                    (s = ti || ho(t, n, s, r, f, u, a)) ? (c || "function" !== typeof i.UNSAFE_componentWillMount && "function" !== typeof i.componentWillMount || ("function" === typeof i.componentWillMount && i.componentWillMount(),
                    "function" === typeof i.UNSAFE_componentWillMount && i.UNSAFE_componentWillMount()),
                    "function" === typeof i.componentDidMount && (t.flags |= 4194308)) : ("function" === typeof i.componentDidMount && (t.flags |= 4194308),
                    t.memoizedProps = r,
                    t.memoizedState = u),
                    i.props = r,
                    i.state = u,
                    i.context = a,
                    r = s) : ("function" === typeof i.componentDidMount && (t.flags |= 4194308),
                    r = !1)
                } else {
                    i = t.stateNode,
                    ri(e, t),
                    c = go(n, a = t.memoizedProps),
                    i.props = c,
                    d = t.pendingProps,
                    f = i.context,
                    u = n.contextType,
                    s = Lr,
                    "object" === typeof u && null !== u && (s = El(u)),
                    (u = "function" === typeof (o = n.getDerivedStateFromProps) || "function" === typeof i.getSnapshotBeforeUpdate) || "function" !== typeof i.UNSAFE_componentWillReceiveProps && "function" !== typeof i.componentWillReceiveProps || (a !== d || f !== s) && mo(t, i, r, s),
                    ti = !1,
                    f = t.memoizedState,
                    i.state = f,
                    ci(t, r, i, l),
                    ui();
                    var p = t.memoizedState;
                    a !== d || f !== p || ti || null !== e && null !== e.dependencies && Cl(e.dependencies) ? ("function" === typeof o && (fo(t, n, o, r),
                    p = t.memoizedState),
                    (c = ti || ho(t, n, c, r, f, p, s) || null !== e && null !== e.dependencies && Cl(e.dependencies)) ? (u || "function" !== typeof i.UNSAFE_componentWillUpdate && "function" !== typeof i.componentWillUpdate || ("function" === typeof i.componentWillUpdate && i.componentWillUpdate(r, p, s),
                    "function" === typeof i.UNSAFE_componentWillUpdate && i.UNSAFE_componentWillUpdate(r, p, s)),
                    "function" === typeof i.componentDidUpdate && (t.flags |= 4),
                    "function" === typeof i.getSnapshotBeforeUpdate && (t.flags |= 1024)) : ("function" !== typeof i.componentDidUpdate || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
                    "function" !== typeof i.getSnapshotBeforeUpdate || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
                    t.memoizedProps = r,
                    t.memoizedState = p),
                    i.props = r,
                    i.state = p,
                    i.context = s,
                    r = c) : ("function" !== typeof i.componentDidUpdate || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
                    "function" !== typeof i.getSnapshotBeforeUpdate || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
                    r = !1)
                }
                return i = r,
                Lo(e, t),
                r = 0 !== (128 & t.flags),
                i || r ? (i = t.stateNode,
                n = r && "function" !== typeof n.getDerivedStateFromError ? null : i.render(),
                t.flags |= 1,
                null !== e && r ? (t.child = to(t, e.child, null, l),
                t.child = to(t, null, n, l)) : Po(e, t, n, l),
                t.memoizedState = i.state,
                e = t.child) : e = Yo(e, t, l),
                e
            }
            function Do(e, t, n, r) {
                return pl(),
                t.flags |= 256,
                Po(e, t, n, r),
                t.child
            }
            var Fo = {
                dehydrated: null,
                treeContext: null,
                retryLane: 0,
                hydrationErrors: null
            };
            function Io(e) {
                return {
                    baseLanes: e,
                    cachePool: Bl()
                }
            }
            function Vo(e, t, n) {
                return e = null !== e ? e.childLanes & ~n : 0,
                t && (e |= gu),
                e
            }
            function Ho(e, t, n) {
                var r, l = t.pendingProps, i = !1, o = 0 !== (128 & t.flags);
                if ((r = o) || (r = (null === e || null !== e.memoizedState) && 0 !== (2 & uo.current)),
                r && (i = !0,
                t.flags &= -129),
                r = 0 !== (32 & t.flags),
                t.flags &= -33,
                null === e) {
                    if (il) {
                        if (i ? io(t) : oo(),
                        il) {
                            var s, u = ll;
                            if (s = u) {
                                e: {
                                    for (s = u,
                                    u = ol; 8 !== s.nodeType; ) {
                                        if (!u) {
                                            u = null;
                                            break e
                                        }
                                        if (null === (s = yd(s.nextSibling))) {
                                            u = null;
                                            break e
                                        }
                                    }
                                    u = s
                                }
                                null !== u ? (t.memoizedState = {
                                    dehydrated: u,
                                    treeContext: null !== Kr ? {
                                        id: Xr,
                                        overflow: Zr
                                    } : null,
                                    retryLane: 536870912,
                                    hydrationErrors: null
                                },
                                (s = Or(18, null, null, 0)).stateNode = u,
                                s.return = t,
                                t.child = s,
                                rl = t,
                                ll = null,
                                s = !0) : s = !1
                            }
                            s || ul(t)
                        }
                        if (null !== (u = t.memoizedState) && null !== (u = u.dehydrated))
                            return gd(u) ? t.lanes = 32 : t.lanes = 536870912,
                            null;
                        so(t)
                    }
                    return u = l.children,
                    l = l.fallback,
                    i ? (oo(),
                    u = Bo({
                        mode: "hidden",
                        children: u
                    }, i = t.mode),
                    l = Vr(l, i, n, null),
                    u.return = t,
                    l.return = t,
                    u.sibling = l,
                    t.child = u,
                    (i = t.child).memoizedState = Io(n),
                    i.childLanes = Vo(e, r, n),
                    t.memoizedState = Fo,
                    l) : (io(t),
                    Uo(t, u))
                }
                if (null !== (s = e.memoizedState) && null !== (u = s.dehydrated)) {
                    if (o)
                        256 & t.flags ? (io(t),
                        t.flags &= -257,
                        t = $o(e, t, n)) : null !== t.memoizedState ? (oo(),
                        t.child = e.child,
                        t.flags |= 128,
                        t = null) : (oo(),
                        i = l.fallback,
                        u = t.mode,
                        l = Bo({
                            mode: "visible",
                            children: l.children
                        }, u),
                        (i = Vr(i, u, n, null)).flags |= 2,
                        l.return = t,
                        i.return = t,
                        l.sibling = i,
                        t.child = l,
                        to(t, e.child, null, n),
                        (l = t.child).memoizedState = Io(n),
                        l.childLanes = Vo(e, r, n),
                        t.memoizedState = Fo,
                        t = i);
                    else if (io(t),
                    gd(u)) {
                        if (r = u.nextSibling && u.nextSibling.dataset)
                            var c = r.dgst;
                        r = c,
                        (l = Error(a(419))).stack = "",
                        l.digest = r,
                        ml({
                            value: l,
                            source: null,
                            stack: null
                        }),
                        t = $o(e, t, n)
                    } else if (zo || kl(e, t, n, !1),
                    r = 0 !== (n & e.childLanes),
                    zo || r) {
                        if (null !== (r = ru) && (0 !== (l = 0 !== ((l = 0 !== (42 & (l = n & -n)) ? 1 : Pe(l)) & (r.suspendedLanes | n)) ? 0 : l) && l !== s.retryLane))
                            throw s.retryLane = l,
                            Nr(e, l),
                            Ou(r, e, l),
                            Eo;
                        "$?" === u.data || Qu(),
                        t = $o(e, t, n)
                    } else
                        "$?" === u.data ? (t.flags |= 192,
                        t.child = e.child,
                        t = null) : (e = s.treeContext,
                        ll = yd(u.nextSibling),
                        rl = t,
                        il = !0,
                        al = null,
                        ol = !1,
                        null !== e && (Gr[Yr++] = Xr,
                        Gr[Yr++] = Zr,
                        Gr[Yr++] = Kr,
                        Xr = e.id,
                        Zr = e.overflow,
                        Kr = t),
                        (t = Uo(t, l.children)).flags |= 4096);
                    return t
                }
                return i ? (oo(),
                i = l.fallback,
                u = t.mode,
                c = (s = e.child).sibling,
                (l = Dr(s, {
                    mode: "hidden",
                    children: l.children
                })).subtreeFlags = 65011712 & s.subtreeFlags,
                null !== c ? i = Dr(c, i) : (i = Vr(i, u, n, null)).flags |= 2,
                i.return = t,
                l.return = t,
                l.sibling = i,
                t.child = l,
                l = i,
                i = t.child,
                null === (u = e.child.memoizedState) ? u = Io(n) : (null !== (s = u.cachePool) ? (c = Ml._currentValue,
                s = s.parent !== c ? {
                    parent: c,
                    pool: c
                } : s) : s = Bl(),
                u = {
                    baseLanes: u.baseLanes | n,
                    cachePool: s
                }),
                i.memoizedState = u,
                i.childLanes = Vo(e, r, n),
                t.memoizedState = Fo,
                l) : (io(t),
                e = (n = e.child).sibling,
                (n = Dr(n, {
                    mode: "visible",
                    children: l.children
                })).return = t,
                n.sibling = null,
                null !== e && (null === (r = t.deletions) ? (t.deletions = [e],
                t.flags |= 16) : r.push(e)),
                t.child = n,
                t.memoizedState = null,
                n)
            }
            function Uo(e, t) {
                return (t = Bo({
                    mode: "visible",
                    children: t
                }, e.mode)).return = e,
                e.child = t
            }
            function Bo(e, t) {
                return (e = Or(22, e, null, t)).lanes = 0,
                e.stateNode = {
                    _visibility: 1,
                    _pendingMarkers: null,
                    _retryCache: null,
                    _transitions: null
                },
                e
            }
            function $o(e, t, n) {
                return to(t, e.child, null, n),
                (e = Uo(t, t.pendingProps.children)).flags |= 2,
                t.memoizedState = null,
                e
            }
            function qo(e, t, n) {
                e.lanes |= t;
                var r = e.alternate;
                null !== r && (r.lanes |= t),
                wl(e.return, t, n)
            }
            function Qo(e, t, n, r, l) {
                var i = e.memoizedState;
                null === i ? e.memoizedState = {
                    isBackwards: t,
                    rendering: null,
                    renderingStartTime: 0,
                    last: r,
                    tail: n,
                    tailMode: l
                } : (i.isBackwards = t,
                i.rendering = null,
                i.renderingStartTime = 0,
                i.last = r,
                i.tail = n,
                i.tailMode = l)
            }
            function Go(e, t, n) {
                var r = t.pendingProps
                  , l = r.revealOrder
                  , i = r.tail;
                if (Po(e, t, r.children, n),
                0 !== (2 & (r = uo.current)))
                    r = 1 & r | 2,
                    t.flags |= 128;
                else {
                    if (null !== e && 0 !== (128 & e.flags))
                        e: for (e = t.child; null !== e; ) {
                            if (13 === e.tag)
                                null !== e.memoizedState && qo(e, n, t);
                            else if (19 === e.tag)
                                qo(e, n, t);
                            else if (null !== e.child) {
                                e.child.return = e,
                                e = e.child;
                                continue
                            }
                            if (e === t)
                                break e;
                            for (; null === e.sibling; ) {
                                if (null === e.return || e.return === t)
                                    break e;
                                e = e.return
                            }
                            e.sibling.return = e.return,
                            e = e.sibling
                        }
                    r &= 1
                }
                switch (V(uo, r),
                l) {
                case "forwards":
                    for (n = t.child,
                    l = null; null !== n; )
                        null !== (e = n.alternate) && null === co(e) && (l = n),
                        n = n.sibling;
                    null === (n = l) ? (l = t.child,
                    t.child = null) : (l = n.sibling,
                    n.sibling = null),
                    Qo(t, !1, l, n, i);
                    break;
                case "backwards":
                    for (n = null,
                    l = t.child,
                    t.child = null; null !== l; ) {
                        if (null !== (e = l.alternate) && null === co(e)) {
                            t.child = l;
                            break
                        }
                        e = l.sibling,
                        l.sibling = n,
                        n = l,
                        l = e
                    }
                    Qo(t, !0, n, null, i);
                    break;
                case "together":
                    Qo(t, !1, null, null, void 0);
                    break;
                default:
                    t.memoizedState = null
                }
                return t.child
            }
            function Yo(e, t, n) {
                if (null !== e && (t.dependencies = e.dependencies),
                pu |= t.lanes,
                0 === (n & t.childLanes)) {
                    if (null === e)
                        return null;
                    if (kl(e, t, n, !1),
                    0 === (n & t.childLanes))
                        return null
                }
                if (null !== e && t.child !== e.child)
                    throw Error(a(153));
                if (null !== t.child) {
                    for (n = Dr(e = t.child, e.pendingProps),
                    t.child = n,
                    n.return = t; null !== e.sibling; )
                        e = e.sibling,
                        (n = n.sibling = Dr(e, e.pendingProps)).return = t;
                    n.sibling = null
                }
                return t.child
            }
            function Ko(e, t) {
                return 0 !== (e.lanes & t) || !(null === (e = e.dependencies) || !Cl(e))
            }
            function Xo(e, t, n) {
                if (null !== e)
                    if (e.memoizedProps !== t.pendingProps)
                        zo = !0;
                    else {
                        if (!Ko(e, n) && 0 === (128 & t.flags))
                            return zo = !1,
                            function(e, t, n) {
                                switch (t.tag) {
                                case 3:
                                    q(t, t.stateNode.containerInfo),
                                    bl(0, Ml, e.memoizedState.cache),
                                    pl();
                                    break;
                                case 27:
                                case 5:
                                    G(t);
                                    break;
                                case 4:
                                    q(t, t.stateNode.containerInfo);
                                    break;
                                case 10:
                                    bl(0, t.type, t.memoizedProps.value);
                                    break;
                                case 13:
                                    var r = t.memoizedState;
                                    if (null !== r)
                                        return null !== r.dehydrated ? (io(t),
                                        t.flags |= 128,
                                        null) : 0 !== (n & t.child.childLanes) ? Ho(e, t, n) : (io(t),
                                        null !== (e = Yo(e, t, n)) ? e.sibling : null);
                                    io(t);
                                    break;
                                case 19:
                                    var l = 0 !== (128 & e.flags);
                                    if ((r = 0 !== (n & t.childLanes)) || (kl(e, t, n, !1),
                                    r = 0 !== (n & t.childLanes)),
                                    l) {
                                        if (r)
                                            return Go(e, t, n);
                                        t.flags |= 128
                                    }
                                    if (null !== (l = t.memoizedState) && (l.rendering = null,
                                    l.tail = null,
                                    l.lastEffect = null),
                                    V(uo, uo.current),
                                    r)
                                        break;
                                    return null;
                                case 22:
                                case 23:
                                    return t.lanes = 0,
                                    Mo(e, t, n);
                                case 24:
                                    bl(0, Ml, e.memoizedState.cache)
                                }
                                return Yo(e, t, n)
                            }(e, t, n);
                        zo = 0 !== (131072 & e.flags)
                    }
                else
                    zo = !1,
                    il && 0 !== (1048576 & t.flags) && el(t, Qr, t.index);
                switch (t.lanes = 0,
                t.tag) {
                case 16:
                    e: {
                        e = t.pendingProps;
                        var r = t.elementType
                          , l = r._init;
                        if (r = l(r._payload),
                        t.type = r,
                        "function" !== typeof r) {
                            if (void 0 !== r && null !== r) {
                                if ((l = r.$$typeof) === S) {
                                    t.tag = 11,
                                    t = _o(null, t, r, e, n);
                                    break e
                                }
                                if (l === j) {
                                    t.tag = 14,
                                    t = To(null, t, r, e, n);
                                    break e
                                }
                            }
                            throw t = M(r) || r,
                            Error(a(306, t, ""))
                        }
                        Ar(r) ? (e = go(r, e),
                        t.tag = 1,
                        t = Ao(null, t, r, e, n)) : (t.tag = 0,
                        t = Ro(null, t, r, e, n))
                    }
                    return t;
                case 0:
                    return Ro(e, t, t.type, t.pendingProps, n);
                case 1:
                    return Ao(e, t, r = t.type, l = go(r, t.pendingProps), n);
                case 3:
                    e: {
                        if (q(t, t.stateNode.containerInfo),
                        null === e)
                            throw Error(a(387));
                        r = t.pendingProps;
                        var i = t.memoizedState;
                        l = i.element,
                        ri(e, t),
                        ci(t, r, null, n);
                        var o = t.memoizedState;
                        if (r = o.cache,
                        bl(0, Ml, r),
                        r !== i.cache && Sl(t, [Ml], n, !0),
                        ui(),
                        r = o.element,
                        i.isDehydrated) {
                            if (i = {
                                element: r,
                                isDehydrated: !1,
                                cache: o.cache
                            },
                            t.updateQueue.baseState = i,
                            t.memoizedState = i,
                            256 & t.flags) {
                                t = Do(e, t, r, n);
                                break e
                            }
                            if (r !== l) {
                                ml(l = Cr(Error(a(424)), t)),
                                t = Do(e, t, r, n);
                                break e
                            }
                            if (9 === (e = t.stateNode.containerInfo).nodeType)
                                e = e.body;
                            else
                                e = "HTML" === e.nodeName ? e.ownerDocument.body : e;
                            for (ll = yd(e.firstChild),
                            rl = t,
                            il = !0,
                            al = null,
                            ol = !0,
                            n = no(t, null, r, n),
                            t.child = n; n; )
                                n.flags = -3 & n.flags | 4096,
                                n = n.sibling
                        } else {
                            if (pl(),
                            r === l) {
                                t = Yo(e, t, n);
                                break e
                            }
                            Po(e, t, r, n)
                        }
                        t = t.child
                    }
                    return t;
                case 26:
                    return Lo(e, t),
                    null === e ? (n = Pd(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : il || (n = t.type,
                    e = t.pendingProps,
                    (r = rd(B.current).createElement(n))[Me] = t,
                    r[We] = e,
                    ed(r, n, e),
                    $e(r),
                    t.stateNode = r) : t.memoizedState = Pd(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
                    null;
                case 27:
                    return G(t),
                    null === e && il && (r = t.stateNode = xd(t.type, t.pendingProps, B.current),
                    rl = t,
                    ol = !0,
                    l = ll,
                    pd(t.type) ? (vd = l,
                    ll = yd(r.firstChild)) : ll = l),
                    Po(e, t, t.pendingProps.children, n),
                    Lo(e, t),
                    null === e && (t.flags |= 4194304),
                    t.child;
                case 5:
                    return null === e && il && ((l = r = ll) && (null !== (r = function(e, t, n, r) {
                        for (; 1 === e.nodeType; ) {
                            var l = n;
                            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                                if (!r && ("INPUT" !== e.nodeName || "hidden" !== e.type))
                                    break
                            } else if (r) {
                                if (!e[Fe])
                                    switch (t) {
                                    case "meta":
                                        if (!e.hasAttribute("itemprop"))
                                            break;
                                        return e;
                                    case "link":
                                        if ("stylesheet" === (i = e.getAttribute("rel")) && e.hasAttribute("data-precedence"))
                                            break;
                                        if (i !== l.rel || e.getAttribute("href") !== (null == l.href || "" === l.href ? null : l.href) || e.getAttribute("crossorigin") !== (null == l.crossOrigin ? null : l.crossOrigin) || e.getAttribute("title") !== (null == l.title ? null : l.title))
                                            break;
                                        return e;
                                    case "style":
                                        if (e.hasAttribute("data-precedence"))
                                            break;
                                        return e;
                                    case "script":
                                        if (((i = e.getAttribute("src")) !== (null == l.src ? null : l.src) || e.getAttribute("type") !== (null == l.type ? null : l.type) || e.getAttribute("crossorigin") !== (null == l.crossOrigin ? null : l.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                                            break;
                                        return e;
                                    default:
                                        return e
                                    }
                            } else {
                                if ("input" !== t || "hidden" !== e.type)
                                    return e;
                                var i = null == l.name ? null : "" + l.name;
                                if ("hidden" === l.type && e.getAttribute("name") === i)
                                    return e
                            }
                            if (null === (e = yd(e.nextSibling)))
                                break
                        }
                        return null
                    }(r, t.type, t.pendingProps, ol)) ? (t.stateNode = r,
                    rl = t,
                    ll = yd(r.firstChild),
                    ol = !1,
                    l = !0) : l = !1),
                    l || ul(t)),
                    G(t),
                    l = t.type,
                    i = t.pendingProps,
                    o = null !== e ? e.memoizedProps : null,
                    r = i.children,
                    ad(l, i) ? r = null : null !== o && ad(l, o) && (t.flags |= 32),
                    null !== t.memoizedState && (l = Ni(e, t, Li, null, null, n),
                    Gd._currentValue = l),
                    Lo(e, t),
                    Po(e, t, r, n),
                    t.child;
                case 6:
                    return null === e && il && ((e = n = ll) && (null !== (n = function(e, t, n) {
                        if ("" === t)
                            return null;
                        for (; 3 !== e.nodeType; ) {
                            if ((1 !== e.nodeType || "INPUT" !== e.nodeName || "hidden" !== e.type) && !n)
                                return null;
                            if (null === (e = yd(e.nextSibling)))
                                return null
                        }
                        return e
                    }(n, t.pendingProps, ol)) ? (t.stateNode = n,
                    rl = t,
                    ll = null,
                    e = !0) : e = !1),
                    e || ul(t)),
                    null;
                case 13:
                    return Ho(e, t, n);
                case 4:
                    return q(t, t.stateNode.containerInfo),
                    r = t.pendingProps,
                    null === e ? t.child = to(t, null, r, n) : Po(e, t, r, n),
                    t.child;
                case 11:
                    return _o(e, t, t.type, t.pendingProps, n);
                case 7:
                    return Po(e, t, t.pendingProps, n),
                    t.child;
                case 8:
                case 12:
                    return Po(e, t, t.pendingProps.children, n),
                    t.child;
                case 10:
                    return r = t.pendingProps,
                    bl(0, t.type, r.value),
                    Po(e, t, r.children, n),
                    t.child;
                case 9:
                    return l = t.type._context,
                    r = t.pendingProps.children,
                    jl(t),
                    r = r(l = El(l)),
                    t.flags |= 1,
                    Po(e, t, r, n),
                    t.child;
                case 14:
                    return To(e, t, t.type, t.pendingProps, n);
                case 15:
                    return No(e, t, t.type, t.pendingProps, n);
                case 19:
                    return Go(e, t, n);
                case 31:
                    return r = t.pendingProps,
                    n = t.mode,
                    r = {
                        mode: r.mode,
                        children: r.children
                    },
                    null === e ? ((n = Bo(r, n)).ref = t.ref,
                    t.child = n,
                    n.return = t,
                    t = n) : ((n = Dr(e.child, r)).ref = t.ref,
                    t.child = n,
                    n.return = t,
                    t = n),
                    t;
                case 22:
                    return Mo(e, t, n);
                case 24:
                    return jl(t),
                    r = El(Ml),
                    null === e ? (null === (l = Hl()) && (l = ru,
                    i = Wl(),
                    l.pooledCache = i,
                    i.refCount++,
                    null !== i && (l.pooledCacheLanes |= n),
                    l = i),
                    t.memoizedState = {
                        parent: r,
                        cache: l
                    },
                    ni(t),
                    bl(0, Ml, l)) : (0 !== (e.lanes & n) && (ri(e, t),
                    ci(t, null, null, n),
                    ui()),
                    l = e.memoizedState,
                    i = t.memoizedState,
                    l.parent !== r ? (l = {
                        parent: r,
                        cache: r
                    },
                    t.memoizedState = l,
                    0 === t.lanes && (t.memoizedState = t.updateQueue.baseState = l),
                    bl(0, Ml, r)) : (r = i.cache,
                    bl(0, Ml, r),
                    r !== l.cache && Sl(t, [Ml], n, !0))),
                    Po(e, t, t.pendingProps.children, n),
                    t.child;
                case 29:
                    throw t.pendingProps
                }
                throw Error(a(156, t.tag))
            }
            function Zo(e) {
                e.flags |= 4
            }
            function Jo(e, t) {
                if ("stylesheet" !== t.type || 0 !== (4 & t.state.loading))
                    e.flags &= -16777217;
                else if (e.flags |= 16777216,
                !Vd(t)) {
                    if (null !== (t = ro.current) && ((4194048 & iu) === iu ? null !== lo : (62914560 & iu) !== iu && 0 === (536870912 & iu) || t !== lo))
                        throw Zl = Gl,
                        ql;
                    e.flags |= 8192
                }
            }
            function es(e, t) {
                null !== t && (e.flags |= 4),
                16384 & e.flags && (t = 22 !== e.tag ? ke() : 536870912,
                e.lanes |= t,
                yu |= t)
            }
            function ts(e, t) {
                if (!il)
                    switch (e.tailMode) {
                    case "hidden":
                        t = e.tail;
                        for (var n = null; null !== t; )
                            null !== t.alternate && (n = t),
                            t = t.sibling;
                        null === n ? e.tail = null : n.sibling = null;
                        break;
                    case "collapsed":
                        n = e.tail;
                        for (var r = null; null !== n; )
                            null !== n.alternate && (r = n),
                            n = n.sibling;
                        null === r ? t || null === e.tail ? e.tail = null : e.tail.sibling = null : r.sibling = null
                    }
            }
            function ns(e) {
                var t = null !== e.alternate && e.alternate.child === e.child
                  , n = 0
                  , r = 0;
                if (t)
                    for (var l = e.child; null !== l; )
                        n |= l.lanes | l.childLanes,
                        r |= 65011712 & l.subtreeFlags,
                        r |= 65011712 & l.flags,
                        l.return = e,
                        l = l.sibling;
                else
                    for (l = e.child; null !== l; )
                        n |= l.lanes | l.childLanes,
                        r |= l.subtreeFlags,
                        r |= l.flags,
                        l.return = e,
                        l = l.sibling;
                return e.subtreeFlags |= r,
                e.childLanes = n,
                t
            }
            function rs(e, t, n) {
                var r = t.pendingProps;
                switch (nl(t),
                t.tag) {
                case 31:
                case 16:
                case 15:
                case 0:
                case 11:
                case 7:
                case 8:
                case 12:
                case 9:
                case 14:
                case 1:
                    return ns(t),
                    null;
                case 3:
                    return n = t.stateNode,
                    r = null,
                    null !== e && (r = e.memoizedState.cache),
                    t.memoizedState.cache !== r && (t.flags |= 2048),
                    xl(Ml),
                    Q(),
                    n.pendingContext && (n.context = n.pendingContext,
                    n.pendingContext = null),
                    null !== e && null !== e.child || (fl(t) ? Zo(t) : null === e || e.memoizedState.isDehydrated && 0 === (256 & t.flags) || (t.flags |= 1024,
                    hl())),
                    ns(t),
                    null;
                case 26:
                    return n = t.memoizedState,
                    null === e ? (Zo(t),
                    null !== n ? (ns(t),
                    Jo(t, n)) : (ns(t),
                    t.flags &= -16777217)) : n ? n !== e.memoizedState ? (Zo(t),
                    ns(t),
                    Jo(t, n)) : (ns(t),
                    t.flags &= -16777217) : (e.memoizedProps !== r && Zo(t),
                    ns(t),
                    t.flags &= -16777217),
                    null;
                case 27:
                    Y(t),
                    n = B.current;
                    var l = t.type;
                    if (null !== e && null != t.stateNode)
                        e.memoizedProps !== r && Zo(t);
                    else {
                        if (!r) {
                            if (null === t.stateNode)
                                throw Error(a(166));
                            return ns(t),
                            null
                        }
                        e = H.current,
                        fl(t) ? cl(t) : (e = xd(l, r, n),
                        t.stateNode = e,
                        Zo(t))
                    }
                    return ns(t),
                    null;
                case 5:
                    if (Y(t),
                    n = t.type,
                    null !== e && null != t.stateNode)
                        e.memoizedProps !== r && Zo(t);
                    else {
                        if (!r) {
                            if (null === t.stateNode)
                                throw Error(a(166));
                            return ns(t),
                            null
                        }
                        if (e = H.current,
                        fl(t))
                            cl(t);
                        else {
                            switch (l = rd(B.current),
                            e) {
                            case 1:
                                e = l.createElementNS("http://www.w3.org/2000/svg", n);
                                break;
                            case 2:
                                e = l.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                break;
                            default:
                                switch (n) {
                                case "svg":
                                    e = l.createElementNS("http://www.w3.org/2000/svg", n);
                                    break;
                                case "math":
                                    e = l.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                    break;
                                case "script":
                                    (e = l.createElement("div")).innerHTML = "<script><\/script>",
                                    e = e.removeChild(e.firstChild);
                                    break;
                                case "select":
                                    e = "string" === typeof r.is ? l.createElement("select", {
                                        is: r.is
                                    }) : l.createElement("select"),
                                    r.multiple ? e.multiple = !0 : r.size && (e.size = r.size);
                                    break;
                                default:
                                    e = "string" === typeof r.is ? l.createElement(n, {
                                        is: r.is
                                    }) : l.createElement(n)
                                }
                            }
                            e[Me] = t,
                            e[We] = r;
                            e: for (l = t.child; null !== l; ) {
                                if (5 === l.tag || 6 === l.tag)
                                    e.appendChild(l.stateNode);
                                else if (4 !== l.tag && 27 !== l.tag && null !== l.child) {
                                    l.child.return = l,
                                    l = l.child;
                                    continue
                                }
                                if (l === t)
                                    break e;
                                for (; null === l.sibling; ) {
                                    if (null === l.return || l.return === t)
                                        break e;
                                    l = l.return
                                }
                                l.sibling.return = l.return,
                                l = l.sibling
                            }
                            t.stateNode = e;
                            e: switch (ed(e, n, r),
                            n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                e = !!r.autoFocus;
                                break e;
                            case "img":
                                e = !0;
                                break e;
                            default:
                                e = !1
                            }
                            e && Zo(t)
                        }
                    }
                    return ns(t),
                    t.flags &= -16777217,
                    null;
                case 6:
                    if (e && null != t.stateNode)
                        e.memoizedProps !== r && Zo(t);
                    else {
                        if ("string" !== typeof r && null === t.stateNode)
                            throw Error(a(166));
                        if (e = B.current,
                        fl(t)) {
                            if (e = t.stateNode,
                            n = t.memoizedProps,
                            r = null,
                            null !== (l = rl))
                                switch (l.tag) {
                                case 27:
                                case 5:
                                    r = l.memoizedProps
                                }
                            e[Me] = t,
                            (e = !!(e.nodeValue === n || null !== r && !0 === r.suppressHydrationWarning || Kc(e.nodeValue, n))) || ul(t)
                        } else
                            (e = rd(e).createTextNode(r))[Me] = t,
                            t.stateNode = e
                    }
                    return ns(t),
                    null;
                case 13:
                    if (r = t.memoizedState,
                    null === e || null !== e.memoizedState && null !== e.memoizedState.dehydrated) {
                        if (l = fl(t),
                        null !== r && null !== r.dehydrated) {
                            if (null === e) {
                                if (!l)
                                    throw Error(a(318));
                                if (!(l = null !== (l = t.memoizedState) ? l.dehydrated : null))
                                    throw Error(a(317));
                                l[Me] = t
                            } else
                                pl(),
                                0 === (128 & t.flags) && (t.memoizedState = null),
                                t.flags |= 4;
                            ns(t),
                            l = !1
                        } else
                            l = hl(),
                            null !== e && null !== e.memoizedState && (e.memoizedState.hydrationErrors = l),
                            l = !0;
                        if (!l)
                            return 256 & t.flags ? (so(t),
                            t) : (so(t),
                            null)
                    }
                    if (so(t),
                    0 !== (128 & t.flags))
                        return t.lanes = n,
                        t;
                    if (n = null !== r,
                    e = null !== e && null !== e.memoizedState,
                    n) {
                        l = null,
                        null !== (r = t.child).alternate && null !== r.alternate.memoizedState && null !== r.alternate.memoizedState.cachePool && (l = r.alternate.memoizedState.cachePool.pool);
                        var i = null;
                        null !== r.memoizedState && null !== r.memoizedState.cachePool && (i = r.memoizedState.cachePool.pool),
                        i !== l && (r.flags |= 2048)
                    }
                    return n !== e && n && (t.child.flags |= 8192),
                    es(t, t.updateQueue),
                    ns(t),
                    null;
                case 4:
                    return Q(),
                    null === e && Ic(t.stateNode.containerInfo),
                    ns(t),
                    null;
                case 10:
                    return xl(t.type),
                    ns(t),
                    null;
                case 19:
                    if (I(uo),
                    null === (l = t.memoizedState))
                        return ns(t),
                        null;
                    if (r = 0 !== (128 & t.flags),
                    null === (i = l.rendering))
                        if (r)
                            ts(l, !1);
                        else {
                            if (0 !== fu || null !== e && 0 !== (128 & e.flags))
                                for (e = t.child; null !== e; ) {
                                    if (null !== (i = co(e))) {
                                        for (t.flags |= 128,
                                        ts(l, !1),
                                        e = i.updateQueue,
                                        t.updateQueue = e,
                                        es(t, e),
                                        t.subtreeFlags = 0,
                                        e = n,
                                        n = t.child; null !== n; )
                                            Fr(n, e),
                                            n = n.sibling;
                                        return V(uo, 1 & uo.current | 2),
                                        t.child
                                    }
                                    e = e.sibling
                                }
                            null !== l.tail && te() > Su && (t.flags |= 128,
                            r = !0,
                            ts(l, !1),
                            t.lanes = 4194304)
                        }
                    else {
                        if (!r)
                            if (null !== (e = co(i))) {
                                if (t.flags |= 128,
                                r = !0,
                                e = e.updateQueue,
                                t.updateQueue = e,
                                es(t, e),
                                ts(l, !0),
                                null === l.tail && "hidden" === l.tailMode && !i.alternate && !il)
                                    return ns(t),
                                    null
                            } else
                                2 * te() - l.renderingStartTime > Su && 536870912 !== n && (t.flags |= 128,
                                r = !0,
                                ts(l, !1),
                                t.lanes = 4194304);
                        l.isBackwards ? (i.sibling = t.child,
                        t.child = i) : (null !== (e = l.last) ? e.sibling = i : t.child = i,
                        l.last = i)
                    }
                    return null !== l.tail ? (t = l.tail,
                    l.rendering = t,
                    l.tail = t.sibling,
                    l.renderingStartTime = te(),
                    t.sibling = null,
                    e = uo.current,
                    V(uo, r ? 1 & e | 2 : 1 & e),
                    t) : (ns(t),
                    null);
                case 22:
                case 23:
                    return so(t),
                    yi(),
                    r = null !== t.memoizedState,
                    null !== e ? null !== e.memoizedState !== r && (t.flags |= 8192) : r && (t.flags |= 8192),
                    r ? 0 !== (536870912 & n) && 0 === (128 & t.flags) && (ns(t),
                    6 & t.subtreeFlags && (t.flags |= 8192)) : ns(t),
                    null !== (n = t.updateQueue) && es(t, n.retryQueue),
                    n = null,
                    null !== e && null !== e.memoizedState && null !== e.memoizedState.cachePool && (n = e.memoizedState.cachePool.pool),
                    r = null,
                    null !== t.memoizedState && null !== t.memoizedState.cachePool && (r = t.memoizedState.cachePool.pool),
                    r !== n && (t.flags |= 2048),
                    null !== e && I(Vl),
                    null;
                case 24:
                    return n = null,
                    null !== e && (n = e.memoizedState.cache),
                    t.memoizedState.cache !== n && (t.flags |= 2048),
                    xl(Ml),
                    ns(t),
                    null;
                case 25:
                case 30:
                    return null
                }
                throw Error(a(156, t.tag))
            }
            function ls(e, t) {
                switch (nl(t),
                t.tag) {
                case 1:
                    return 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128,
                    t) : null;
                case 3:
                    return xl(Ml),
                    Q(),
                    0 !== (65536 & (e = t.flags)) && 0 === (128 & e) ? (t.flags = -65537 & e | 128,
                    t) : null;
                case 26:
                case 27:
                case 5:
                    return Y(t),
                    null;
                case 13:
                    if (so(t),
                    null !== (e = t.memoizedState) && null !== e.dehydrated) {
                        if (null === t.alternate)
                            throw Error(a(340));
                        pl()
                    }
                    return 65536 & (e = t.flags) ? (t.flags = -65537 & e | 128,
                    t) : null;
                case 19:
                    return I(uo),
                    null;
                case 4:
                    return Q(),
                    null;
                case 10:
                    return xl(t.type),
                    null;
                case 22:
                case 23:
                    return so(t),
                    yi(),
                    null !== e && I(Vl),
                    65536 & (e = t.flags) ? (t.flags = -65537 & e | 128,
                    t) : null;
                case 24:
                    return xl(Ml),
                    null;
                default:
                    return null
                }
            }
            function is(e, t) {
                switch (nl(t),
                t.tag) {
                case 3:
                    xl(Ml),
                    Q();
                    break;
                case 26:
                case 27:
                case 5:
                    Y(t);
                    break;
                case 4:
                    Q();
                    break;
                case 13:
                    so(t);
                    break;
                case 19:
                    I(uo);
                    break;
                case 10:
                    xl(t.type);
                    break;
                case 22:
                case 23:
                    so(t),
                    yi(),
                    null !== e && I(Vl);
                    break;
                case 24:
                    xl(Ml)
                }
            }
            function as(e, t) {
                try {
                    var n = t.updateQueue
                      , r = null !== n ? n.lastEffect : null;
                    if (null !== r) {
                        var l = r.next;
                        n = l;
                        do {
                            if ((n.tag & e) === e) {
                                r = void 0;
                                var i = n.create
                                  , a = n.inst;
                                r = i(),
                                a.destroy = r
                            }
                            n = n.next
                        } while (n !== l)
                    }
                } catch (o) {
                    cc(t, t.return, o)
                }
            }
            function os(e, t, n) {
                try {
                    var r = t.updateQueue
                      , l = null !== r ? r.lastEffect : null;
                    if (null !== l) {
                        var i = l.next;
                        r = i;
                        do {
                            if ((r.tag & e) === e) {
                                var a = r.inst
                                  , o = a.destroy;
                                if (void 0 !== o) {
                                    a.destroy = void 0,
                                    l = t;
                                    var s = n
                                      , u = o;
                                    try {
                                        u()
                                    } catch (c) {
                                        cc(l, s, c)
                                    }
                                }
                            }
                            r = r.next
                        } while (r !== i)
                    }
                } catch (c) {
                    cc(t, t.return, c)
                }
            }
            function ss(e) {
                var t = e.updateQueue;
                if (null !== t) {
                    var n = e.stateNode;
                    try {
                        fi(t, n)
                    } catch (r) {
                        cc(e, e.return, r)
                    }
                }
            }
            function us(e, t, n) {
                n.props = go(e.type, e.memoizedProps),
                n.state = e.memoizedState;
                try {
                    n.componentWillUnmount()
                } catch (r) {
                    cc(e, t, r)
                }
            }
            function cs(e, t) {
                try {
                    var n = e.ref;
                    if (null !== n) {
                        switch (e.tag) {
                        case 26:
                        case 27:
                        case 5:
                            var r = e.stateNode;
                            break;
                        default:
                            r = e.stateNode
                        }
                        "function" === typeof n ? e.refCleanup = n(r) : n.current = r
                    }
                } catch (l) {
                    cc(e, t, l)
                }
            }
            function ds(e, t) {
                var n = e.ref
                  , r = e.refCleanup;
                if (null !== n)
                    if ("function" === typeof r)
                        try {
                            r()
                        } catch (l) {
                            cc(e, t, l)
                        } finally {
                            e.refCleanup = null,
                            null != (e = e.alternate) && (e.refCleanup = null)
                        }
                    else if ("function" === typeof n)
                        try {
                            n(null)
                        } catch (i) {
                            cc(e, t, i)
                        }
                    else
                        n.current = null
            }
            function fs(e) {
                var t = e.type
                  , n = e.memoizedProps
                  , r = e.stateNode;
                try {
                    e: switch (t) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        n.autoFocus && r.focus();
                        break e;
                    case "img":
                        n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet)
                    }
                } catch (l) {
                    cc(e, e.return, l)
                }
            }
            function ps(e, t, n) {
                try {
                    var r = e.stateNode;
                    !function(e, t, n, r) {
                        switch (t) {
                        case "div":
                        case "span":
                        case "svg":
                        case "path":
                        case "a":
                        case "g":
                        case "p":
                        case "li":
                            break;
                        case "input":
                            var l = null
                              , i = null
                              , o = null
                              , s = null
                              , u = null
                              , c = null
                              , d = null;
                            for (h in n) {
                                var f = n[h];
                                if (n.hasOwnProperty(h) && null != f)
                                    switch (h) {
                                    case "checked":
                                    case "value":
                                        break;
                                    case "defaultValue":
                                        u = f;
                                    default:
                                        r.hasOwnProperty(h) || Zc(e, t, h, null, r, f)
                                    }
                            }
                            for (var p in r) {
                                var h = r[p];
                                if (f = n[p],
                                r.hasOwnProperty(p) && (null != h || null != f))
                                    switch (p) {
                                    case "type":
                                        i = h;
                                        break;
                                    case "name":
                                        l = h;
                                        break;
                                    case "checked":
                                        c = h;
                                        break;
                                    case "defaultChecked":
                                        d = h;
                                        break;
                                    case "value":
                                        o = h;
                                        break;
                                    case "defaultValue":
                                        s = h;
                                        break;
                                    case "children":
                                    case "dangerouslySetInnerHTML":
                                        if (null != h)
                                            throw Error(a(137, t));
                                        break;
                                    default:
                                        h !== f && Zc(e, t, p, h, r, f)
                                    }
                            }
                            return void gt(e, o, s, u, c, d, i, l);
                        case "select":
                            for (i in h = o = s = p = null,
                            n)
                                if (u = n[i],
                                n.hasOwnProperty(i) && null != u)
                                    switch (i) {
                                    case "value":
                                        break;
                                    case "multiple":
                                        h = u;
                                    default:
                                        r.hasOwnProperty(i) || Zc(e, t, i, null, r, u)
                                    }
                            for (l in r)
                                if (i = r[l],
                                u = n[l],
                                r.hasOwnProperty(l) && (null != i || null != u))
                                    switch (l) {
                                    case "value":
                                        p = i;
                                        break;
                                    case "defaultValue":
                                        s = i;
                                        break;
                                    case "multiple":
                                        o = i;
                                    default:
                                        i !== u && Zc(e, t, l, i, r, u)
                                    }
                            return t = s,
                            n = o,
                            r = h,
                            void (null != p ? bt(e, !!n, p, !1) : !!r !== !!n && (null != t ? bt(e, !!n, t, !0) : bt(e, !!n, n ? [] : "", !1)));
                        case "textarea":
                            for (s in h = p = null,
                            n)
                                if (l = n[s],
                                n.hasOwnProperty(s) && null != l && !r.hasOwnProperty(s))
                                    switch (s) {
                                    case "value":
                                    case "children":
                                        break;
                                    default:
                                        Zc(e, t, s, null, r, l)
                                    }
                            for (o in r)
                                if (l = r[o],
                                i = n[o],
                                r.hasOwnProperty(o) && (null != l || null != i))
                                    switch (o) {
                                    case "value":
                                        p = l;
                                        break;
                                    case "defaultValue":
                                        h = l;
                                        break;
                                    case "children":
                                        break;
                                    case "dangerouslySetInnerHTML":
                                        if (null != l)
                                            throw Error(a(91));
                                        break;
                                    default:
                                        l !== i && Zc(e, t, o, l, r, i)
                                    }
                            return void xt(e, p, h);
                        case "option":
                            for (var m in n)
                                if (p = n[m],
                                n.hasOwnProperty(m) && null != p && !r.hasOwnProperty(m))
                                    if ("selected" === m)
                                        e.selected = !1;
                                    else
                                        Zc(e, t, m, null, r, p);
                            for (u in r)
                                if (p = r[u],
                                h = n[u],
                                r.hasOwnProperty(u) && p !== h && (null != p || null != h))
                                    if ("selected" === u)
                                        e.selected = p && "function" !== typeof p && "symbol" !== typeof p;
                                    else
                                        Zc(e, t, u, p, r, h);
                            return;
                        case "img":
                        case "link":
                        case "area":
                        case "base":
                        case "br":
                        case "col":
                        case "embed":
                        case "hr":
                        case "keygen":
                        case "meta":
                        case "param":
                        case "source":
                        case "track":
                        case "wbr":
                        case "menuitem":
                            for (var g in n)
                                p = n[g],
                                n.hasOwnProperty(g) && null != p && !r.hasOwnProperty(g) && Zc(e, t, g, null, r, p);
                            for (c in r)
                                if (p = r[c],
                                h = n[c],
                                r.hasOwnProperty(c) && p !== h && (null != p || null != h))
                                    switch (c) {
                                    case "children":
                                    case "dangerouslySetInnerHTML":
                                        if (null != p)
                                            throw Error(a(137, t));
                                        break;
                                    default:
                                        Zc(e, t, c, p, r, h)
                                    }
                            return;
                        default:
                            if (Et(t)) {
                                for (var y in n)
                                    p = n[y],
                                    n.hasOwnProperty(y) && void 0 !== p && !r.hasOwnProperty(y) && Jc(e, t, y, void 0, r, p);
                                for (d in r)
                                    p = r[d],
                                    h = n[d],
                                    !r.hasOwnProperty(d) || p === h || void 0 === p && void 0 === h || Jc(e, t, d, p, r, h);
                                return
                            }
                        }
                        for (var v in n)
                            p = n[v],
                            n.hasOwnProperty(v) && null != p && !r.hasOwnProperty(v) && Zc(e, t, v, null, r, p);
                        for (f in r)
                            p = r[f],
                            h = n[f],
                            !r.hasOwnProperty(f) || p === h || null == p && null == h || Zc(e, t, f, p, r, h)
                    }(r, e.type, n, t),
                    r[We] = t
                } catch (l) {
                    cc(e, e.return, l)
                }
            }
            function hs(e) {
                return 5 === e.tag || 3 === e.tag || 26 === e.tag || 27 === e.tag && pd(e.type) || 4 === e.tag
            }
            function ms(e) {
                e: for (; ; ) {
                    for (; null === e.sibling; ) {
                        if (null === e.return || hs(e.return))
                            return null;
                        e = e.return
                    }
                    for (e.sibling.return = e.return,
                    e = e.sibling; 5 !== e.tag && 6 !== e.tag && 18 !== e.tag; ) {
                        if (27 === e.tag && pd(e.type))
                            continue e;
                        if (2 & e.flags)
                            continue e;
                        if (null === e.child || 4 === e.tag)
                            continue e;
                        e.child.return = e,
                        e = e.child
                    }
                    if (!(2 & e.flags))
                        return e.stateNode
                }
            }
            function gs(e, t, n) {
                var r = e.tag;
                if (5 === r || 6 === r)
                    e = e.stateNode,
                    t ? (9 === n.nodeType ? n.body : "HTML" === n.nodeName ? n.ownerDocument.body : n).insertBefore(e, t) : ((t = 9 === n.nodeType ? n.body : "HTML" === n.nodeName ? n.ownerDocument.body : n).appendChild(e),
                    null !== (n = n._reactRootContainer) && void 0 !== n || null !== t.onclick || (t.onclick = Xc));
                else if (4 !== r && (27 === r && pd(e.type) && (n = e.stateNode,
                t = null),
                null !== (e = e.child)))
                    for (gs(e, t, n),
                    e = e.sibling; null !== e; )
                        gs(e, t, n),
                        e = e.sibling
            }
            function ys(e, t, n) {
                var r = e.tag;
                if (5 === r || 6 === r)
                    e = e.stateNode,
                    t ? n.insertBefore(e, t) : n.appendChild(e);
                else if (4 !== r && (27 === r && pd(e.type) && (n = e.stateNode),
                null !== (e = e.child)))
                    for (ys(e, t, n),
                    e = e.sibling; null !== e; )
                        ys(e, t, n),
                        e = e.sibling
            }
            function vs(e) {
                var t = e.stateNode
                  , n = e.memoizedProps;
                try {
                    for (var r = e.type, l = t.attributes; l.length; )
                        t.removeAttributeNode(l[0]);
                    ed(t, r, n),
                    t[Me] = e,
                    t[We] = n
                } catch (i) {
                    cc(e, e.return, i)
                }
            }
            var bs = !1
              , xs = !1
              , ws = !1
              , Ss = "function" === typeof WeakSet ? WeakSet : Set
              , ks = null;
            function Cs(e, t, n) {
                var r = n.flags;
                switch (n.tag) {
                case 0:
                case 11:
                case 15:
                    As(e, n),
                    4 & r && as(5, n);
                    break;
                case 1:
                    if (As(e, n),
                    4 & r)
                        if (e = n.stateNode,
                        null === t)
                            try {
                                e.componentDidMount()
                            } catch (a) {
                                cc(n, n.return, a)
                            }
                        else {
                            var l = go(n.type, t.memoizedProps);
                            t = t.memoizedState;
                            try {
                                e.componentDidUpdate(l, t, e.__reactInternalSnapshotBeforeUpdate)
                            } catch (o) {
                                cc(n, n.return, o)
                            }
                        }
                    64 & r && ss(n),
                    512 & r && cs(n, n.return);
                    break;
                case 3:
                    if (As(e, n),
                    64 & r && null !== (e = n.updateQueue)) {
                        if (t = null,
                        null !== n.child)
                            switch (n.child.tag) {
                            case 27:
                            case 5:
                            case 1:
                                t = n.child.stateNode
                            }
                        try {
                            fi(e, t)
                        } catch (a) {
                            cc(n, n.return, a)
                        }
                    }
                    break;
                case 27:
                    null === t && 4 & r && vs(n);
                case 26:
                case 5:
                    As(e, n),
                    null === t && 4 & r && fs(n),
                    512 & r && cs(n, n.return);
                    break;
                case 12:
                    As(e, n);
                    break;
                case 13:
                    As(e, n),
                    4 & r && Ts(e, n),
                    64 & r && (null !== (e = n.memoizedState) && (null !== (e = e.dehydrated) && function(e, t) {
                        var n = e.ownerDocument;
                        if ("$?" !== e.data || "complete" === n.readyState)
                            t();
                        else {
                            var r = function() {
                                t(),
                                n.removeEventListener("DOMContentLoaded", r)
                            };
                            n.addEventListener("DOMContentLoaded", r),
                            e._reactRetry = r
                        }
                    }(e, n = hc.bind(null, n))));
                    break;
                case 22:
                    if (!(r = null !== n.memoizedState || bs)) {
                        t = null !== t && null !== t.memoizedState || xs,
                        l = bs;
                        var i = xs;
                        bs = r,
                        (xs = t) && !i ? Fs(e, n, 0 !== (8772 & n.subtreeFlags)) : As(e, n),
                        bs = l,
                        xs = i
                    }
                    break;
                case 30:
                    break;
                default:
                    As(e, n)
                }
            }
            function js(e) {
                var t = e.alternate;
                null !== t && (e.alternate = null,
                js(t)),
                e.child = null,
                e.deletions = null,
                e.sibling = null,
                5 === e.tag && (null !== (t = e.stateNode) && Ie(t)),
                e.stateNode = null,
                e.return = null,
                e.dependencies = null,
                e.memoizedProps = null,
                e.memoizedState = null,
                e.pendingProps = null,
                e.stateNode = null,
                e.updateQueue = null
            }
            var Es = null
              , zs = !1;
            function Ps(e, t, n) {
                for (n = n.child; null !== n; )
                    _s(e, t, n),
                    n = n.sibling
            }
            function _s(e, t, n) {
                if (de && "function" === typeof de.onCommitFiberUnmount)
                    try {
                        de.onCommitFiberUnmount(ce, n)
                    } catch (i) {}
                switch (n.tag) {
                case 26:
                    xs || ds(n, t),
                    Ps(e, t, n),
                    n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
                    break;
                case 27:
                    xs || ds(n, t);
                    var r = Es
                      , l = zs;
                    pd(n.type) && (Es = n.stateNode,
                    zs = !1),
                    Ps(e, t, n),
                    wd(n.stateNode),
                    Es = r,
                    zs = l;
                    break;
                case 5:
                    xs || ds(n, t);
                case 6:
                    if (r = Es,
                    l = zs,
                    Es = null,
                    Ps(e, t, n),
                    zs = l,
                    null !== (Es = r))
                        if (zs)
                            try {
                                (9 === Es.nodeType ? Es.body : "HTML" === Es.nodeName ? Es.ownerDocument.body : Es).removeChild(n.stateNode)
                            } catch (a) {
                                cc(n, t, a)
                            }
                        else
                            try {
                                Es.removeChild(n.stateNode)
                            } catch (a) {
                                cc(n, t, a)
                            }
                    break;
                case 18:
                    null !== Es && (zs ? (hd(9 === (e = Es).nodeType ? e.body : "HTML" === e.nodeName ? e.ownerDocument.body : e, n.stateNode),
                    Pf(e)) : hd(Es, n.stateNode));
                    break;
                case 4:
                    r = Es,
                    l = zs,
                    Es = n.stateNode.containerInfo,
                    zs = !0,
                    Ps(e, t, n),
                    Es = r,
                    zs = l;
                    break;
                case 0:
                case 11:
                case 14:
                case 15:
                    xs || os(2, n, t),
                    xs || os(4, n, t),
                    Ps(e, t, n);
                    break;
                case 1:
                    xs || (ds(n, t),
                    "function" === typeof (r = n.stateNode).componentWillUnmount && us(n, t, r)),
                    Ps(e, t, n);
                    break;
                case 21:
                    Ps(e, t, n);
                    break;
                case 22:
                    xs = (r = xs) || null !== n.memoizedState,
                    Ps(e, t, n),
                    xs = r;
                    break;
                default:
                    Ps(e, t, n)
                }
            }
            function Ts(e, t) {
                if (null === t.memoizedState && (null !== (e = t.alternate) && (null !== (e = e.memoizedState) && null !== (e = e.dehydrated))))
                    try {
                        Pf(e)
                    } catch (n) {
                        cc(t, t.return, n)
                    }
            }
            function Ns(e, t) {
                var n = function(e) {
                    switch (e.tag) {
                    case 13:
                    case 19:
                        var t = e.stateNode;
                        return null === t && (t = e.stateNode = new Ss),
                        t;
                    case 22:
                        return null === (t = (e = e.stateNode)._retryCache) && (t = e._retryCache = new Ss),
                        t;
                    default:
                        throw Error(a(435, e.tag))
                    }
                }(e);
                t.forEach(function(t) {
                    var r = mc.bind(null, e, t);
                    n.has(t) || (n.add(t),
                    t.then(r, r))
                })
            }
            function Ms(e, t) {
                var n = t.deletions;
                if (null !== n)
                    for (var r = 0; r < n.length; r++) {
                        var l = n[r]
                          , i = e
                          , o = t
                          , s = o;
                        e: for (; null !== s; ) {
                            switch (s.tag) {
                            case 27:
                                if (pd(s.type)) {
                                    Es = s.stateNode,
                                    zs = !1;
                                    break e
                                }
                                break;
                            case 5:
                                Es = s.stateNode,
                                zs = !1;
                                break e;
                            case 3:
                            case 4:
                                Es = s.stateNode.containerInfo,
                                zs = !0;
                                break e
                            }
                            s = s.return
                        }
                        if (null === Es)
                            throw Error(a(160));
                        _s(i, o, l),
                        Es = null,
                        zs = !1,
                        null !== (i = l.alternate) && (i.return = null),
                        l.return = null
                    }
                if (13878 & t.subtreeFlags)
                    for (t = t.child; null !== t; )
                        Ls(t, e),
                        t = t.sibling
            }
            var Ws = null;
            function Ls(e, t) {
                var n = e.alternate
                  , r = e.flags;
                switch (e.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    Ms(t, e),
                    Rs(e),
                    4 & r && (os(3, e, e.return),
                    as(3, e),
                    os(5, e, e.return));
                    break;
                case 1:
                    Ms(t, e),
                    Rs(e),
                    512 & r && (xs || null === n || ds(n, n.return)),
                    64 & r && bs && (null !== (e = e.updateQueue) && (null !== (r = e.callbacks) && (n = e.shared.hiddenCallbacks,
                    e.shared.hiddenCallbacks = null === n ? r : n.concat(r))));
                    break;
                case 26:
                    var l = Ws;
                    if (Ms(t, e),
                    Rs(e),
                    512 & r && (xs || null === n || ds(n, n.return)),
                    4 & r) {
                        var i = null !== n ? n.memoizedState : null;
                        if (r = e.memoizedState,
                        null === n)
                            if (null === r)
                                if (null === e.stateNode) {
                                    e: {
                                        r = e.type,
                                        n = e.memoizedProps,
                                        l = l.ownerDocument || l;
                                        t: switch (r) {
                                        case "title":
                                            (!(i = l.getElementsByTagName("title")[0]) || i[Fe] || i[Me] || "http://www.w3.org/2000/svg" === i.namespaceURI || i.hasAttribute("itemprop")) && (i = l.createElement(r),
                                            l.head.insertBefore(i, l.querySelector("head > title"))),
                                            ed(i, r, n),
                                            i[Me] = e,
                                            $e(i),
                                            r = i;
                                            break e;
                                        case "link":
                                            var o = Fd("link", "href", l).get(r + (n.href || ""));
                                            if (o)
                                                for (var s = 0; s < o.length; s++)
                                                    if ((i = o[s]).getAttribute("href") === (null == n.href || "" === n.href ? null : n.href) && i.getAttribute("rel") === (null == n.rel ? null : n.rel) && i.getAttribute("title") === (null == n.title ? null : n.title) && i.getAttribute("crossorigin") === (null == n.crossOrigin ? null : n.crossOrigin)) {
                                                        o.splice(s, 1);
                                                        break t
                                                    }
                                            ed(i = l.createElement(r), r, n),
                                            l.head.appendChild(i);
                                            break;
                                        case "meta":
                                            if (o = Fd("meta", "content", l).get(r + (n.content || "")))
                                                for (s = 0; s < o.length; s++)
                                                    if ((i = o[s]).getAttribute("content") === (null == n.content ? null : "" + n.content) && i.getAttribute("name") === (null == n.name ? null : n.name) && i.getAttribute("property") === (null == n.property ? null : n.property) && i.getAttribute("http-equiv") === (null == n.httpEquiv ? null : n.httpEquiv) && i.getAttribute("charset") === (null == n.charSet ? null : n.charSet)) {
                                                        o.splice(s, 1);
                                                        break t
                                                    }
                                            ed(i = l.createElement(r), r, n),
                                            l.head.appendChild(i);
                                            break;
                                        default:
                                            throw Error(a(468, r))
                                        }
                                        i[Me] = e,
                                        $e(i),
                                        r = i
                                    }
                                    e.stateNode = r
                                } else
                                    Id(l, e.type, e.stateNode);
                            else
                                e.stateNode = Ld(l, r, e.memoizedProps);
                        else
                            i !== r ? (null === i ? null !== n.stateNode && (n = n.stateNode).parentNode.removeChild(n) : i.count--,
                            null === r ? Id(l, e.type, e.stateNode) : Ld(l, r, e.memoizedProps)) : null === r && null !== e.stateNode && ps(e, e.memoizedProps, n.memoizedProps)
                    }
                    break;
                case 27:
                    Ms(t, e),
                    Rs(e),
                    512 & r && (xs || null === n || ds(n, n.return)),
                    null !== n && 4 & r && ps(e, e.memoizedProps, n.memoizedProps);
                    break;
                case 5:
                    if (Ms(t, e),
                    Rs(e),
                    512 & r && (xs || null === n || ds(n, n.return)),
                    32 & e.flags) {
                        l = e.stateNode;
                        try {
                            St(l, "")
                        } catch (h) {
                            cc(e, e.return, h)
                        }
                    }
                    4 & r && null != e.stateNode && ps(e, l = e.memoizedProps, null !== n ? n.memoizedProps : l),
                    1024 & r && (ws = !0);
                    break;
                case 6:
                    if (Ms(t, e),
                    Rs(e),
                    4 & r) {
                        if (null === e.stateNode)
                            throw Error(a(162));
                        r = e.memoizedProps,
                        n = e.stateNode;
                        try {
                            n.nodeValue = r
                        } catch (h) {
                            cc(e, e.return, h)
                        }
                    }
                    break;
                case 3:
                    if (Dd = null,
                    l = Ws,
                    Ws = Cd(t.containerInfo),
                    Ms(t, e),
                    Ws = l,
                    Rs(e),
                    4 & r && null !== n && n.memoizedState.isDehydrated)
                        try {
                            Pf(t.containerInfo)
                        } catch (h) {
                            cc(e, e.return, h)
                        }
                    ws && (ws = !1,
                    Os(e));
                    break;
                case 4:
                    r = Ws,
                    Ws = Cd(e.stateNode.containerInfo),
                    Ms(t, e),
                    Rs(e),
                    Ws = r;
                    break;
                case 12:
                default:
                    Ms(t, e),
                    Rs(e);
                    break;
                case 13:
                    Ms(t, e),
                    Rs(e),
                    8192 & e.child.flags && null !== e.memoizedState !== (null !== n && null !== n.memoizedState) && (wu = te()),
                    4 & r && (null !== (r = e.updateQueue) && (e.updateQueue = null,
                    Ns(e, r)));
                    break;
                case 22:
                    l = null !== e.memoizedState;
                    var u = null !== n && null !== n.memoizedState
                      , c = bs
                      , d = xs;
                    if (bs = c || l,
                    xs = d || u,
                    Ms(t, e),
                    xs = d,
                    bs = c,
                    Rs(e),
                    8192 & r)
                        e: for (t = e.stateNode,
                        t._visibility = l ? -2 & t._visibility : 1 | t._visibility,
                        l && (null === n || u || bs || xs || Ds(e)),
                        n = null,
                        t = e; ; ) {
                            if (5 === t.tag || 26 === t.tag) {
                                if (null === n) {
                                    u = n = t;
                                    try {
                                        if (i = u.stateNode,
                                        l)
                                            "function" === typeof (o = i.style).setProperty ? o.setProperty("display", "none", "important") : o.display = "none";
                                        else {
                                            s = u.stateNode;
                                            var f = u.memoizedProps.style
                                              , p = void 0 !== f && null !== f && f.hasOwnProperty("display") ? f.display : null;
                                            s.style.display = null == p || "boolean" === typeof p ? "" : ("" + p).trim()
                                        }
                                    } catch (h) {
                                        cc(u, u.return, h)
                                    }
                                }
                            } else if (6 === t.tag) {
                                if (null === n) {
                                    u = t;
                                    try {
                                        u.stateNode.nodeValue = l ? "" : u.memoizedProps
                                    } catch (h) {
                                        cc(u, u.return, h)
                                    }
                                }
                            } else if ((22 !== t.tag && 23 !== t.tag || null === t.memoizedState || t === e) && null !== t.child) {
                                t.child.return = t,
                                t = t.child;
                                continue
                            }
                            if (t === e)
                                break e;
                            for (; null === t.sibling; ) {
                                if (null === t.return || t.return === e)
                                    break e;
                                n === t && (n = null),
                                t = t.return
                            }
                            n === t && (n = null),
                            t.sibling.return = t.return,
                            t = t.sibling
                        }
                    4 & r && (null !== (r = e.updateQueue) && (null !== (n = r.retryQueue) && (r.retryQueue = null,
                    Ns(e, n))));
                    break;
                case 19:
                    Ms(t, e),
                    Rs(e),
                    4 & r && (null !== (r = e.updateQueue) && (e.updateQueue = null,
                    Ns(e, r)));
                case 30:
                case 21:
                }
            }
            function Rs(e) {
                var t = e.flags;
                if (2 & t) {
                    try {
                        for (var n, r = e.return; null !== r; ) {
                            if (hs(r)) {
                                n = r;
                                break
                            }
                            r = r.return
                        }
                        if (null == n)
                            throw Error(a(160));
                        switch (n.tag) {
                        case 27:
                            var l = n.stateNode;
                            ys(e, ms(e), l);
                            break;
                        case 5:
                            var i = n.stateNode;
                            32 & n.flags && (St(i, ""),
                            n.flags &= -33),
                            ys(e, ms(e), i);
                            break;
                        case 3:
                        case 4:
                            var o = n.stateNode.containerInfo;
                            gs(e, ms(e), o);
                            break;
                        default:
                            throw Error(a(161))
                        }
                    } catch (s) {
                        cc(e, e.return, s)
                    }
                    e.flags &= -3
                }
                4096 & t && (e.flags &= -4097)
            }
            function Os(e) {
                if (1024 & e.subtreeFlags)
                    for (e = e.child; null !== e; ) {
                        var t = e;
                        Os(t),
                        5 === t.tag && 1024 & t.flags && t.stateNode.reset(),
                        e = e.sibling
                    }
            }
            function As(e, t) {
                if (8772 & t.subtreeFlags)
                    for (t = t.child; null !== t; )
                        Cs(e, t.alternate, t),
                        t = t.sibling
            }
            function Ds(e) {
                for (e = e.child; null !== e; ) {
                    var t = e;
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                        os(4, t, t.return),
                        Ds(t);
                        break;
                    case 1:
                        ds(t, t.return);
                        var n = t.stateNode;
                        "function" === typeof n.componentWillUnmount && us(t, t.return, n),
                        Ds(t);
                        break;
                    case 27:
                        wd(t.stateNode);
                    case 26:
                    case 5:
                        ds(t, t.return),
                        Ds(t);
                        break;
                    case 22:
                        null === t.memoizedState && Ds(t);
                        break;
                    default:
                        Ds(t)
                    }
                    e = e.sibling
                }
            }
            function Fs(e, t, n) {
                for (n = n && 0 !== (8772 & t.subtreeFlags),
                t = t.child; null !== t; ) {
                    var r = t.alternate
                      , l = e
                      , i = t
                      , a = i.flags;
                    switch (i.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Fs(l, i, n),
                        as(4, i);
                        break;
                    case 1:
                        if (Fs(l, i, n),
                        "function" === typeof (l = (r = i).stateNode).componentDidMount)
                            try {
                                l.componentDidMount()
                            } catch (u) {
                                cc(r, r.return, u)
                            }
                        if (null !== (l = (r = i).updateQueue)) {
                            var o = r.stateNode;
                            try {
                                var s = l.shared.hiddenCallbacks;
                                if (null !== s)
                                    for (l.shared.hiddenCallbacks = null,
                                    l = 0; l < s.length; l++)
                                        di(s[l], o)
                            } catch (u) {
                                cc(r, r.return, u)
                            }
                        }
                        n && 64 & a && ss(i),
                        cs(i, i.return);
                        break;
                    case 27:
                        vs(i);
                    case 26:
                    case 5:
                        Fs(l, i, n),
                        n && null === r && 4 & a && fs(i),
                        cs(i, i.return);
                        break;
                    case 12:
                        Fs(l, i, n);
                        break;
                    case 13:
                        Fs(l, i, n),
                        n && 4 & a && Ts(l, i);
                        break;
                    case 22:
                        null === i.memoizedState && Fs(l, i, n),
                        cs(i, i.return);
                        break;
                    case 30:
                        break;
                    default:
                        Fs(l, i, n)
                    }
                    t = t.sibling
                }
            }
            function Is(e, t) {
                var n = null;
                null !== e && null !== e.memoizedState && null !== e.memoizedState.cachePool && (n = e.memoizedState.cachePool.pool),
                e = null,
                null !== t.memoizedState && null !== t.memoizedState.cachePool && (e = t.memoizedState.cachePool.pool),
                e !== n && (null != e && e.refCount++,
                null != n && Ll(n))
            }
            function Vs(e, t) {
                e = null,
                null !== t.alternate && (e = t.alternate.memoizedState.cache),
                (t = t.memoizedState.cache) !== e && (t.refCount++,
                null != e && Ll(e))
            }
            function Hs(e, t, n, r) {
                if (10256 & t.subtreeFlags)
                    for (t = t.child; null !== t; )
                        Us(e, t, n, r),
                        t = t.sibling
            }
            function Us(e, t, n, r) {
                var l = t.flags;
                switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    Hs(e, t, n, r),
                    2048 & l && as(9, t);
                    break;
                case 1:
                case 13:
                default:
                    Hs(e, t, n, r);
                    break;
                case 3:
                    Hs(e, t, n, r),
                    2048 & l && (e = null,
                    null !== t.alternate && (e = t.alternate.memoizedState.cache),
                    (t = t.memoizedState.cache) !== e && (t.refCount++,
                    null != e && Ll(e)));
                    break;
                case 12:
                    if (2048 & l) {
                        Hs(e, t, n, r),
                        e = t.stateNode;
                        try {
                            var i = t.memoizedProps
                              , a = i.id
                              , o = i.onPostCommit;
                            "function" === typeof o && o(a, null === t.alternate ? "mount" : "update", e.passiveEffectDuration, -0)
                        } catch (s) {
                            cc(t, t.return, s)
                        }
                    } else
                        Hs(e, t, n, r);
                    break;
                case 23:
                    break;
                case 22:
                    i = t.stateNode,
                    a = t.alternate,
                    null !== t.memoizedState ? 2 & i._visibility ? Hs(e, t, n, r) : $s(e, t) : 2 & i._visibility ? Hs(e, t, n, r) : (i._visibility |= 2,
                    Bs(e, t, n, r, 0 !== (10256 & t.subtreeFlags))),
                    2048 & l && Is(a, t);
                    break;
                case 24:
                    Hs(e, t, n, r),
                    2048 & l && Vs(t.alternate, t)
                }
            }
            function Bs(e, t, n, r, l) {
                for (l = l && 0 !== (10256 & t.subtreeFlags),
                t = t.child; null !== t; ) {
                    var i = e
                      , a = t
                      , o = n
                      , s = r
                      , u = a.flags;
                    switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Bs(i, a, o, s, l),
                        as(8, a);
                        break;
                    case 23:
                        break;
                    case 22:
                        var c = a.stateNode;
                        null !== a.memoizedState ? 2 & c._visibility ? Bs(i, a, o, s, l) : $s(i, a) : (c._visibility |= 2,
                        Bs(i, a, o, s, l)),
                        l && 2048 & u && Is(a.alternate, a);
                        break;
                    case 24:
                        Bs(i, a, o, s, l),
                        l && 2048 & u && Vs(a.alternate, a);
                        break;
                    default:
                        Bs(i, a, o, s, l)
                    }
                    t = t.sibling
                }
            }
            function $s(e, t) {
                if (10256 & t.subtreeFlags)
                    for (t = t.child; null !== t; ) {
                        var n = e
                          , r = t
                          , l = r.flags;
                        switch (r.tag) {
                        case 22:
                            $s(n, r),
                            2048 & l && Is(r.alternate, r);
                            break;
                        case 24:
                            $s(n, r),
                            2048 & l && Vs(r.alternate, r);
                            break;
                        default:
                            $s(n, r)
                        }
                        t = t.sibling
                    }
            }
            var qs = 8192;
            function Qs(e) {
                if (e.subtreeFlags & qs)
                    for (e = e.child; null !== e; )
                        Gs(e),
                        e = e.sibling
            }
            function Gs(e) {
                switch (e.tag) {
                case 26:
                    Qs(e),
                    e.flags & qs && null !== e.memoizedState && function(e, t, n) {
                        if (null === Hd)
                            throw Error(a(475));
                        var r = Hd;
                        if ("stylesheet" === t.type && ("string" !== typeof n.media || !1 !== matchMedia(n.media).matches) && 0 === (4 & t.state.loading)) {
                            if (null === t.instance) {
                                var l = _d(n.href)
                                  , i = e.querySelector(Td(l));
                                if (i)
                                    return null !== (e = i._p) && "object" === typeof e && "function" === typeof e.then && (r.count++,
                                    r = Bd.bind(r),
                                    e.then(r, r)),
                                    t.state.loading |= 4,
                                    t.instance = i,
                                    void $e(i);
                                i = e.ownerDocument || e,
                                n = Nd(n),
                                (l = Sd.get(l)) && Od(n, l),
                                $e(i = i.createElement("link"));
                                var o = i;
                                o._p = new Promise(function(e, t) {
                                    o.onload = e,
                                    o.onerror = t
                                }
                                ),
                                ed(i, "link", n),
                                t.instance = i
                            }
                            null === r.stylesheets && (r.stylesheets = new Map),
                            r.stylesheets.set(t, e),
                            (e = t.state.preload) && 0 === (3 & t.state.loading) && (r.count++,
                            t = Bd.bind(r),
                            e.addEventListener("load", t),
                            e.addEventListener("error", t))
                        }
                    }(Ws, e.memoizedState, e.memoizedProps);
                    break;
                case 5:
                default:
                    Qs(e);
                    break;
                case 3:
                case 4:
                    var t = Ws;
                    Ws = Cd(e.stateNode.containerInfo),
                    Qs(e),
                    Ws = t;
                    break;
                case 22:
                    null === e.memoizedState && (null !== (t = e.alternate) && null !== t.memoizedState ? (t = qs,
                    qs = 16777216,
                    Qs(e),
                    qs = t) : Qs(e))
                }
            }
            function Ys(e) {
                var t = e.alternate;
                if (null !== t && null !== (e = t.child)) {
                    t.child = null;
                    do {
                        t = e.sibling,
                        e.sibling = null,
                        e = t
                    } while (null !== e)
                }
            }
            function Ks(e) {
                var t = e.deletions;
                if (0 !== (16 & e.flags)) {
                    if (null !== t)
                        for (var n = 0; n < t.length; n++) {
                            var r = t[n];
                            ks = r,
                            Js(r, e)
                        }
                    Ys(e)
                }
                if (10256 & e.subtreeFlags)
                    for (e = e.child; null !== e; )
                        Xs(e),
                        e = e.sibling
            }
            function Xs(e) {
                switch (e.tag) {
                case 0:
                case 11:
                case 15:
                    Ks(e),
                    2048 & e.flags && os(9, e, e.return);
                    break;
                case 3:
                case 12:
                default:
                    Ks(e);
                    break;
                case 22:
                    var t = e.stateNode;
                    null !== e.memoizedState && 2 & t._visibility && (null === e.return || 13 !== e.return.tag) ? (t._visibility &= -3,
                    Zs(e)) : Ks(e)
                }
            }
            function Zs(e) {
                var t = e.deletions;
                if (0 !== (16 & e.flags)) {
                    if (null !== t)
                        for (var n = 0; n < t.length; n++) {
                            var r = t[n];
                            ks = r,
                            Js(r, e)
                        }
                    Ys(e)
                }
                for (e = e.child; null !== e; ) {
                    switch ((t = e).tag) {
                    case 0:
                    case 11:
                    case 15:
                        os(8, t, t.return),
                        Zs(t);
                        break;
                    case 22:
                        2 & (n = t.stateNode)._visibility && (n._visibility &= -3,
                        Zs(t));
                        break;
                    default:
                        Zs(t)
                    }
                    e = e.sibling
                }
            }
            function Js(e, t) {
                for (; null !== ks; ) {
                    var n = ks;
                    switch (n.tag) {
                    case 0:
                    case 11:
                    case 15:
                        os(8, n, t);
                        break;
                    case 23:
                    case 22:
                        if (null !== n.memoizedState && null !== n.memoizedState.cachePool) {
                            var r = n.memoizedState.cachePool.pool;
                            null != r && r.refCount++
                        }
                        break;
                    case 24:
                        Ll(n.memoizedState.cache)
                    }
                    if (null !== (r = n.child))
                        r.return = n,
                        ks = r;
                    else
                        e: for (n = e; null !== ks; ) {
                            var l = (r = ks).sibling
                              , i = r.return;
                            if (js(r),
                            r === n) {
                                ks = null;
                                break e
                            }
                            if (null !== l) {
                                l.return = i,
                                ks = l;
                                break e
                            }
                            ks = i
                        }
                }
            }
            var eu = {
                getCacheForType: function(e) {
                    var t = El(Ml)
                      , n = t.data.get(e);
                    return void 0 === n && (n = e(),
                    t.data.set(e, n)),
                    n
                }
            }
              , tu = "function" === typeof WeakMap ? WeakMap : Map
              , nu = 0
              , ru = null
              , lu = null
              , iu = 0
              , au = 0
              , ou = null
              , su = !1
              , uu = !1
              , cu = !1
              , du = 0
              , fu = 0
              , pu = 0
              , hu = 0
              , mu = 0
              , gu = 0
              , yu = 0
              , vu = null
              , bu = null
              , xu = !1
              , wu = 0
              , Su = 1 / 0
              , ku = null
              , Cu = null
              , ju = 0
              , Eu = null
              , zu = null
              , Pu = 0
              , _u = 0
              , Tu = null
              , Nu = null
              , Mu = 0
              , Wu = null;
            function Lu() {
                if (0 !== (2 & nu) && 0 !== iu)
                    return iu & -iu;
                if (null !== L.T) {
                    return 0 !== Al ? Al : _c()
                }
                return Te()
            }
            function Ru() {
                0 === gu && (gu = 0 === (536870912 & iu) || il ? Se() : 536870912);
                var e = ro.current;
                return null !== e && (e.flags |= 32),
                gu
            }
            function Ou(e, t, n) {
                (e !== ru || 2 !== au && 9 !== au) && null === e.cancelPendingCommit || (Uu(e, 0),
                Iu(e, iu, gu, !1)),
                je(e, n),
                0 !== (2 & nu) && e === ru || (e === ru && (0 === (2 & nu) && (hu |= n),
                4 === fu && Iu(e, iu, gu, !1)),
                Sc(e))
            }
            function Au(e, t, n) {
                if (0 !== (6 & nu))
                    throw Error(a(327));
                for (var r = !n && 0 === (124 & t) && 0 === (t & e.expiredLanes) || xe(e, t), l = r ? function(e, t) {
                    var n = nu;
                    nu |= 2;
                    var r = $u()
                      , l = qu();
                    ru !== e || iu !== t ? (ku = null,
                    Su = te() + 500,
                    Uu(e, t)) : uu = xe(e, t);
                    e: for (; ; )
                        try {
                            if (0 !== au && null !== lu) {
                                t = lu;
                                var i = ou;
                                t: switch (au) {
                                case 1:
                                    au = 0,
                                    ou = null,
                                    Ju(e, t, i, 1);
                                    break;
                                case 2:
                                case 9:
                                    if (Yl(i)) {
                                        au = 0,
                                        ou = null,
                                        Zu(t);
                                        break
                                    }
                                    t = function() {
                                        2 !== au && 9 !== au || ru !== e || (au = 7),
                                        Sc(e)
                                    }
                                    ,
                                    i.then(t, t);
                                    break e;
                                case 3:
                                    au = 7;
                                    break e;
                                case 4:
                                    au = 5;
                                    break e;
                                case 7:
                                    Yl(i) ? (au = 0,
                                    ou = null,
                                    Zu(t)) : (au = 0,
                                    ou = null,
                                    Ju(e, t, i, 7));
                                    break;
                                case 5:
                                    var o = null;
                                    switch (lu.tag) {
                                    case 26:
                                        o = lu.memoizedState;
                                    case 5:
                                    case 27:
                                        var s = lu;
                                        if (!o || Vd(o)) {
                                            au = 0,
                                            ou = null;
                                            var u = s.sibling;
                                            if (null !== u)
                                                lu = u;
                                            else {
                                                var c = s.return;
                                                null !== c ? (lu = c,
                                                ec(c)) : lu = null
                                            }
                                            break t
                                        }
                                    }
                                    au = 0,
                                    ou = null,
                                    Ju(e, t, i, 5);
                                    break;
                                case 6:
                                    au = 0,
                                    ou = null,
                                    Ju(e, t, i, 6);
                                    break;
                                case 8:
                                    Hu(),
                                    fu = 6;
                                    break e;
                                default:
                                    throw Error(a(462))
                                }
                            }
                            Ku();
                            break
                        } catch (d) {
                            Bu(e, d)
                        }
                    return vl = yl = null,
                    L.H = r,
                    L.A = l,
                    nu = n,
                    null !== lu ? 0 : (ru = null,
                    iu = 0,
                    Pr(),
                    fu)
                }(e, t) : Gu(e, t, !0), i = r; ; ) {
                    if (0 === l) {
                        uu && !r && Iu(e, t, 0, !1);
                        break
                    }
                    if (n = e.current.alternate,
                    !i || Fu(n)) {
                        if (2 === l) {
                            if (i = t,
                            e.errorRecoveryDisabledLanes & i)
                                var o = 0;
                            else
                                o = 0 !== (o = -536870913 & e.pendingLanes) ? o : 536870912 & o ? 536870912 : 0;
                            if (0 !== o) {
                                t = o;
                                e: {
                                    var s = e;
                                    l = vu;
                                    var u = s.current.memoizedState.isDehydrated;
                                    if (u && (Uu(s, o).flags |= 256),
                                    2 !== (o = Gu(s, o, !1))) {
                                        if (cu && !u) {
                                            s.errorRecoveryDisabledLanes |= i,
                                            hu |= i,
                                            l = 4;
                                            break e
                                        }
                                        i = bu,
                                        bu = l,
                                        null !== i && (null === bu ? bu = i : bu.push.apply(bu, i))
                                    }
                                    l = o
                                }
                                if (i = !1,
                                2 !== l)
                                    continue
                            }
                        }
                        if (1 === l) {
                            Uu(e, 0),
                            Iu(e, t, 0, !0);
                            break
                        }
                        e: {
                            switch (r = e,
                            i = l) {
                            case 0:
                            case 1:
                                throw Error(a(345));
                            case 4:
                                if ((4194048 & t) !== t)
                                    break;
                            case 6:
                                Iu(r, t, gu, !su);
                                break e;
                            case 2:
                                bu = null;
                                break;
                            case 3:
                            case 5:
                                break;
                            default:
                                throw Error(a(329))
                            }
                            if ((62914560 & t) === t && 10 < (l = wu + 300 - te())) {
                                if (Iu(r, t, gu, !su),
                                0 !== be(r, 0, !0))
                                    break e;
                                r.timeoutHandle = sd(Du.bind(null, r, n, bu, ku, xu, t, gu, hu, yu, su, i, 2, -0, 0), l)
                            } else
                                Du(r, n, bu, ku, xu, t, gu, hu, yu, su, i, 0, -0, 0)
                        }
                        break
                    }
                    l = Gu(e, t, !1),
                    i = !1
                }
                Sc(e)
            }
            function Du(e, t, n, r, l, i, o, s, u, c, d, f, p, h) {
                if (e.timeoutHandle = -1,
                (8192 & (f = t.subtreeFlags) || 16785408 === (16785408 & f)) && (Hd = {
                    stylesheets: null,
                    count: 0,
                    unsuspend: Ud
                },
                Gs(t),
                null !== (f = function() {
                    if (null === Hd)
                        throw Error(a(475));
                    var e = Hd;
                    return e.stylesheets && 0 === e.count && qd(e, e.stylesheets),
                    0 < e.count ? function(t) {
                        var n = setTimeout(function() {
                            if (e.stylesheets && qd(e, e.stylesheets),
                            e.unsuspend) {
                                var t = e.unsuspend;
                                e.unsuspend = null,
                                t()
                            }
                        }, 6e4);
                        return e.unsuspend = t,
                        function() {
                            e.unsuspend = null,
                            clearTimeout(n)
                        }
                    }
                    : null
                }())))
                    return e.cancelPendingCommit = f(nc.bind(null, e, t, i, n, r, l, o, s, u, d, 1, p, h)),
                    void Iu(e, i, o, !c);
                nc(e, t, i, n, r, l, o, s, u)
            }
            function Fu(e) {
                for (var t = e; ; ) {
                    var n = t.tag;
                    if ((0 === n || 11 === n || 15 === n) && 16384 & t.flags && (null !== (n = t.updateQueue) && null !== (n = n.stores)))
                        for (var r = 0; r < n.length; r++) {
                            var l = n[r]
                              , i = l.getSnapshot;
                            l = l.value;
                            try {
                                if (!Yn(i(), l))
                                    return !1
                            } catch (a) {
                                return !1
                            }
                        }
                    if (n = t.child,
                    16384 & t.subtreeFlags && null !== n)
                        n.return = t,
                        t = n;
                    else {
                        if (t === e)
                            break;
                        for (; null === t.sibling; ) {
                            if (null === t.return || t.return === e)
                                return !0;
                            t = t.return
                        }
                        t.sibling.return = t.return,
                        t = t.sibling
                    }
                }
                return !0
            }
            function Iu(e, t, n, r) {
                t &= ~mu,
                t &= ~hu,
                e.suspendedLanes |= t,
                e.pingedLanes &= ~t,
                r && (e.warmLanes |= t),
                r = e.expirationTimes;
                for (var l = t; 0 < l; ) {
                    var i = 31 - pe(l)
                      , a = 1 << i;
                    r[i] = -1,
                    l &= ~a
                }
                0 !== n && Ee(e, n, t)
            }
            function Vu() {
                return 0 !== (6 & nu) || (kc(0, !1),
                !1)
            }
            function Hu() {
                if (null !== lu) {
                    if (0 === au)
                        var e = lu.return;
                    else
                        vl = yl = null,
                        Ai(e = lu),
                        Ga = null,
                        Ya = 0,
                        e = lu;
                    for (; null !== e; )
                        is(e.alternate, e),
                        e = e.return;
                    lu = null
                }
            }
            function Uu(e, t) {
                var n = e.timeoutHandle;
                -1 !== n && (e.timeoutHandle = -1,
                ud(n)),
                null !== (n = e.cancelPendingCommit) && (e.cancelPendingCommit = null,
                n()),
                Hu(),
                ru = e,
                lu = n = Dr(e.current, null),
                iu = t,
                au = 0,
                ou = null,
                su = !1,
                uu = xe(e, t),
                cu = !1,
                yu = gu = mu = hu = pu = fu = 0,
                bu = vu = null,
                xu = !1,
                0 !== (8 & t) && (t |= 32 & t);
                var r = e.entangledLanes;
                if (0 !== r)
                    for (e = e.entanglements,
                    r &= t; 0 < r; ) {
                        var l = 31 - pe(r)
                          , i = 1 << l;
                        t |= e[l],
                        r &= ~i
                    }
                return du = t,
                Pr(),
                n
            }
            function Bu(e, t) {
                bi = null,
                L.H = Ba,
                t === $l || t === Ql ? (t = Jl(),
                au = 3) : t === ql ? (t = Jl(),
                au = 4) : au = t === Eo ? 8 : null !== t && "object" === typeof t && "function" === typeof t.then ? 6 : 1,
                ou = t,
                null === lu && (fu = 1,
                wo(e, Cr(t, e.current)))
            }
            function $u() {
                var e = L.H;
                return L.H = Ba,
                null === e ? Ba : e
            }
            function qu() {
                var e = L.A;
                return L.A = eu,
                e
            }
            function Qu() {
                fu = 4,
                su || (4194048 & iu) !== iu && null !== ro.current || (uu = !0),
                0 === (134217727 & pu) && 0 === (134217727 & hu) || null === ru || Iu(ru, iu, gu, !1)
            }
            function Gu(e, t, n) {
                var r = nu;
                nu |= 2;
                var l = $u()
                  , i = qu();
                ru === e && iu === t || (ku = null,
                Uu(e, t)),
                t = !1;
                var a = fu;
                e: for (; ; )
                    try {
                        if (0 !== au && null !== lu) {
                            var o = lu
                              , s = ou;
                            switch (au) {
                            case 8:
                                Hu(),
                                a = 6;
                                break e;
                            case 3:
                            case 2:
                            case 9:
                            case 6:
                                null === ro.current && (t = !0);
                                var u = au;
                                if (au = 0,
                                ou = null,
                                Ju(e, o, s, u),
                                n && uu) {
                                    a = 0;
                                    break e
                                }
                                break;
                            default:
                                u = au,
                                au = 0,
                                ou = null,
                                Ju(e, o, s, u)
                            }
                        }
                        Yu(),
                        a = fu;
                        break
                    } catch (c) {
                        Bu(e, c)
                    }
                return t && e.shellSuspendCounter++,
                vl = yl = null,
                nu = r,
                L.H = l,
                L.A = i,
                null === lu && (ru = null,
                iu = 0,
                Pr()),
                a
            }
            function Yu() {
                for (; null !== lu; )
                    Xu(lu)
            }
            function Ku() {
                for (; null !== lu && !J(); )
                    Xu(lu)
            }
            function Xu(e) {
                var t = Xo(e.alternate, e, du);
                e.memoizedProps = e.pendingProps,
                null === t ? ec(e) : lu = t
            }
            function Zu(e) {
                var t = e
                  , n = t.alternate;
                switch (t.tag) {
                case 15:
                case 0:
                    t = Oo(n, t, t.pendingProps, t.type, void 0, iu);
                    break;
                case 11:
                    t = Oo(n, t, t.pendingProps, t.type.render, t.ref, iu);
                    break;
                case 5:
                    Ai(t);
                default:
                    is(n, t),
                    t = Xo(n, t = lu = Fr(t, du), du)
                }
                e.memoizedProps = e.pendingProps,
                null === t ? ec(e) : lu = t
            }
            function Ju(e, t, n, r) {
                vl = yl = null,
                Ai(t),
                Ga = null,
                Ya = 0;
                var l = t.return;
                try {
                    if (function(e, t, n, r, l) {
                        if (n.flags |= 32768,
                        null !== r && "object" === typeof r && "function" === typeof r.then) {
                            if (null !== (t = n.alternate) && kl(t, n, l, !0),
                            null !== (n = ro.current)) {
                                switch (n.tag) {
                                case 13:
                                    return null === lo ? Qu() : null === n.alternate && 0 === fu && (fu = 3),
                                    n.flags &= -257,
                                    n.flags |= 65536,
                                    n.lanes = l,
                                    r === Gl ? n.flags |= 16384 : (null === (t = n.updateQueue) ? n.updateQueue = new Set([r]) : t.add(r),
                                    dc(e, r, l)),
                                    !1;
                                case 22:
                                    return n.flags |= 65536,
                                    r === Gl ? n.flags |= 16384 : (null === (t = n.updateQueue) ? (t = {
                                        transitions: null,
                                        markerInstances: null,
                                        retryQueue: new Set([r])
                                    },
                                    n.updateQueue = t) : null === (n = t.retryQueue) ? t.retryQueue = new Set([r]) : n.add(r),
                                    dc(e, r, l)),
                                    !1
                                }
                                throw Error(a(435, n.tag))
                            }
                            return dc(e, r, l),
                            Qu(),
                            !1
                        }
                        if (il)
                            return null !== (t = ro.current) ? (0 === (65536 & t.flags) && (t.flags |= 256),
                            t.flags |= 65536,
                            t.lanes = l,
                            r !== sl && ml(Cr(e = Error(a(422), {
                                cause: r
                            }), n))) : (r !== sl && ml(Cr(t = Error(a(423), {
                                cause: r
                            }), n)),
                            (e = e.current.alternate).flags |= 65536,
                            l &= -l,
                            e.lanes |= l,
                            r = Cr(r, n),
                            oi(e, l = ko(e.stateNode, r, l)),
                            4 !== fu && (fu = 2)),
                            !1;
                        var i = Error(a(520), {
                            cause: r
                        });
                        if (i = Cr(i, n),
                        null === vu ? vu = [i] : vu.push(i),
                        4 !== fu && (fu = 2),
                        null === t)
                            return !0;
                        r = Cr(r, n),
                        n = t;
                        do {
                            switch (n.tag) {
                            case 3:
                                return n.flags |= 65536,
                                e = l & -l,
                                n.lanes |= e,
                                oi(n, e = ko(n.stateNode, r, e)),
                                !1;
                            case 1:
                                if (t = n.type,
                                i = n.stateNode,
                                0 === (128 & n.flags) && ("function" === typeof t.getDerivedStateFromError || null !== i && "function" === typeof i.componentDidCatch && (null === Cu || !Cu.has(i))))
                                    return n.flags |= 65536,
                                    l &= -l,
                                    n.lanes |= l,
                                    jo(l = Co(l), e, n, r),
                                    oi(n, l),
                                    !1
                            }
                            n = n.return
                        } while (null !== n);
                        return !1
                    }(e, l, t, n, iu))
                        return fu = 1,
                        wo(e, Cr(n, e.current)),
                        void (lu = null)
                } catch (i) {
                    if (null !== l)
                        throw lu = l,
                        i;
                    return fu = 1,
                    wo(e, Cr(n, e.current)),
                    void (lu = null)
                }
                32768 & t.flags ? (il || 1 === r ? e = !0 : uu || 0 !== (536870912 & iu) ? e = !1 : (su = e = !0,
                (2 === r || 9 === r || 3 === r || 6 === r) && (null !== (r = ro.current) && 13 === r.tag && (r.flags |= 16384))),
                tc(t, e)) : ec(t)
            }
            function ec(e) {
                var t = e;
                do {
                    if (0 !== (32768 & t.flags))
                        return void tc(t, su);
                    e = t.return;
                    var n = rs(t.alternate, t, du);
                    if (null !== n)
                        return void (lu = n);
                    if (null !== (t = t.sibling))
                        return void (lu = t);
                    lu = t = e
                } while (null !== t);
                0 === fu && (fu = 5)
            }
            function tc(e, t) {
                do {
                    var n = ls(e.alternate, e);
                    if (null !== n)
                        return n.flags &= 32767,
                        void (lu = n);
                    if (null !== (n = e.return) && (n.flags |= 32768,
                    n.subtreeFlags = 0,
                    n.deletions = null),
                    !t && null !== (e = e.sibling))
                        return void (lu = e);
                    lu = e = n
                } while (null !== e);
                fu = 6,
                lu = null
            }
            function nc(e, t, n, r, l, i, o, s, u) {
                e.cancelPendingCommit = null;
                do {
                    oc()
                } while (0 !== ju);
                if (0 !== (6 & nu))
                    throw Error(a(327));
                if (null !== t) {
                    if (t === e.current)
                        throw Error(a(177));
                    if (i = t.lanes | t.childLanes,
                    function(e, t, n, r, l, i) {
                        var a = e.pendingLanes;
                        e.pendingLanes = n,
                        e.suspendedLanes = 0,
                        e.pingedLanes = 0,
                        e.warmLanes = 0,
                        e.expiredLanes &= n,
                        e.entangledLanes &= n,
                        e.errorRecoveryDisabledLanes &= n,
                        e.shellSuspendCounter = 0;
                        var o = e.entanglements
                          , s = e.expirationTimes
                          , u = e.hiddenUpdates;
                        for (n = a & ~n; 0 < n; ) {
                            var c = 31 - pe(n)
                              , d = 1 << c;
                            o[c] = 0,
                            s[c] = -1;
                            var f = u[c];
                            if (null !== f)
                                for (u[c] = null,
                                c = 0; c < f.length; c++) {
                                    var p = f[c];
                                    null !== p && (p.lane &= -536870913)
                                }
                            n &= ~d
                        }
                        0 !== r && Ee(e, r, 0),
                        0 !== i && 0 === l && 0 !== e.tag && (e.suspendedLanes |= i & ~(a & ~t))
                    }(e, n, i |= zr, o, s, u),
                    e === ru && (lu = ru = null,
                    iu = 0),
                    zu = t,
                    Eu = e,
                    Pu = n,
                    _u = i,
                    Tu = l,
                    Nu = r,
                    0 !== (10256 & t.subtreeFlags) || 0 !== (10256 & t.flags) ? (e.callbackNode = null,
                    e.callbackPriority = 0,
                    X(ie, function() {
                        return sc(),
                        null
                    })) : (e.callbackNode = null,
                    e.callbackPriority = 0),
                    r = 0 !== (13878 & t.flags),
                    0 !== (13878 & t.subtreeFlags) || r) {
                        r = L.T,
                        L.T = null,
                        l = R.p,
                        R.p = 2,
                        o = nu,
                        nu |= 4;
                        try {
                            !function(e, t) {
                                if (e = e.containerInfo,
                                td = nf,
                                tr(e = er(e))) {
                                    if ("selectionStart"in e)
                                        var n = {
                                            start: e.selectionStart,
                                            end: e.selectionEnd
                                        };
                                    else
                                        e: {
                                            var r = (n = (n = e.ownerDocument) && n.defaultView || window).getSelection && n.getSelection();
                                            if (r && 0 !== r.rangeCount) {
                                                n = r.anchorNode;
                                                var l = r.anchorOffset
                                                  , i = r.focusNode;
                                                r = r.focusOffset;
                                                try {
                                                    n.nodeType,
                                                    i.nodeType
                                                } catch (g) {
                                                    n = null;
                                                    break e
                                                }
                                                var o = 0
                                                  , s = -1
                                                  , u = -1
                                                  , c = 0
                                                  , d = 0
                                                  , f = e
                                                  , p = null;
                                                t: for (; ; ) {
                                                    for (var h; f !== n || 0 !== l && 3 !== f.nodeType || (s = o + l),
                                                    f !== i || 0 !== r && 3 !== f.nodeType || (u = o + r),
                                                    3 === f.nodeType && (o += f.nodeValue.length),
                                                    null !== (h = f.firstChild); )
                                                        p = f,
                                                        f = h;
                                                    for (; ; ) {
                                                        if (f === e)
                                                            break t;
                                                        if (p === n && ++c === l && (s = o),
                                                        p === i && ++d === r && (u = o),
                                                        null !== (h = f.nextSibling))
                                                            break;
                                                        p = (f = p).parentNode
                                                    }
                                                    f = h
                                                }
                                                n = -1 === s || -1 === u ? null : {
                                                    start: s,
                                                    end: u
                                                }
                                            } else
                                                n = null
                                        }
                                    n = n || {
                                        start: 0,
                                        end: 0
                                    }
                                } else
                                    n = null;
                                for (nd = {
                                    focusedElem: e,
                                    selectionRange: n
                                },
                                nf = !1,
                                ks = t; null !== ks; )
                                    if (e = (t = ks).child,
                                    0 !== (1024 & t.subtreeFlags) && null !== e)
                                        e.return = t,
                                        ks = e;
                                    else
                                        for (; null !== ks; ) {
                                            switch (i = (t = ks).alternate,
                                            e = t.flags,
                                            t.tag) {
                                            case 0:
                                            case 11:
                                            case 15:
                                            case 5:
                                            case 26:
                                            case 27:
                                            case 6:
                                            case 4:
                                            case 17:
                                                break;
                                            case 1:
                                                if (0 !== (1024 & e) && null !== i) {
                                                    e = void 0,
                                                    n = t,
                                                    l = i.memoizedProps,
                                                    i = i.memoizedState,
                                                    r = n.stateNode;
                                                    try {
                                                        var m = go(n.type, l, (n.elementType,
                                                        n.type));
                                                        e = r.getSnapshotBeforeUpdate(m, i),
                                                        r.__reactInternalSnapshotBeforeUpdate = e
                                                    } catch (y) {
                                                        cc(n, n.return, y)
                                                    }
                                                }
                                                break;
                                            case 3:
                                                if (0 !== (1024 & e))
                                                    if (9 === (n = (e = t.stateNode.containerInfo).nodeType))
                                                        md(e);
                                                    else if (1 === n)
                                                        switch (e.nodeName) {
                                                        case "HEAD":
                                                        case "HTML":
                                                        case "BODY":
                                                            md(e);
                                                            break;
                                                        default:
                                                            e.textContent = ""
                                                        }
                                                break;
                                            default:
                                                if (0 !== (1024 & e))
                                                    throw Error(a(163))
                                            }
                                            if (null !== (e = t.sibling)) {
                                                e.return = t.return,
                                                ks = e;
                                                break
                                            }
                                            ks = t.return
                                        }
                            }(e, t)
                        } finally {
                            nu = o,
                            R.p = l,
                            L.T = r
                        }
                    }
                    ju = 1,
                    rc(),
                    lc(),
                    ic()
                }
            }
            function rc() {
                if (1 === ju) {
                    ju = 0;
                    var e = Eu
                      , t = zu
                      , n = 0 !== (13878 & t.flags);
                    if (0 !== (13878 & t.subtreeFlags) || n) {
                        n = L.T,
                        L.T = null;
                        var r = R.p;
                        R.p = 2;
                        var l = nu;
                        nu |= 4;
                        try {
                            Ls(t, e);
                            var i = nd
                              , a = er(e.containerInfo)
                              , o = i.focusedElem
                              , s = i.selectionRange;
                            if (a !== o && o && o.ownerDocument && Jn(o.ownerDocument.documentElement, o)) {
                                if (null !== s && tr(o)) {
                                    var u = s.start
                                      , c = s.end;
                                    if (void 0 === c && (c = u),
                                    "selectionStart"in o)
                                        o.selectionStart = u,
                                        o.selectionEnd = Math.min(c, o.value.length);
                                    else {
                                        var d = o.ownerDocument || document
                                          , f = d && d.defaultView || window;
                                        if (f.getSelection) {
                                            var p = f.getSelection()
                                              , h = o.textContent.length
                                              , m = Math.min(s.start, h)
                                              , g = void 0 === s.end ? m : Math.min(s.end, h);
                                            !p.extend && m > g && (a = g,
                                            g = m,
                                            m = a);
                                            var y = Zn(o, m)
                                              , v = Zn(o, g);
                                            if (y && v && (1 !== p.rangeCount || p.anchorNode !== y.node || p.anchorOffset !== y.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
                                                var b = d.createRange();
                                                b.setStart(y.node, y.offset),
                                                p.removeAllRanges(),
                                                m > g ? (p.addRange(b),
                                                p.extend(v.node, v.offset)) : (b.setEnd(v.node, v.offset),
                                                p.addRange(b))
                                            }
                                        }
                                    }
                                }
                                for (d = [],
                                p = o; p = p.parentNode; )
                                    1 === p.nodeType && d.push({
                                        element: p,
                                        left: p.scrollLeft,
                                        top: p.scrollTop
                                    });
                                for ("function" === typeof o.focus && o.focus(),
                                o = 0; o < d.length; o++) {
                                    var x = d[o];
                                    x.element.scrollLeft = x.left,
                                    x.element.scrollTop = x.top
                                }
                            }
                            nf = !!td,
                            nd = td = null
                        } finally {
                            nu = l,
                            R.p = r,
                            L.T = n
                        }
                    }
                    e.current = t,
                    ju = 2
                }
            }
            function lc() {
                if (2 === ju) {
                    ju = 0;
                    var e = Eu
                      , t = zu
                      , n = 0 !== (8772 & t.flags);
                    if (0 !== (8772 & t.subtreeFlags) || n) {
                        n = L.T,
                        L.T = null;
                        var r = R.p;
                        R.p = 2;
                        var l = nu;
                        nu |= 4;
                        try {
                            Cs(e, t.alternate, t)
                        } finally {
                            nu = l,
                            R.p = r,
                            L.T = n
                        }
                    }
                    ju = 3
                }
            }
            function ic() {
                if (4 === ju || 3 === ju) {
                    ju = 0,
                    ee();
                    var e = Eu
                      , t = zu
                      , n = Pu
                      , r = Nu;
                    0 !== (10256 & t.subtreeFlags) || 0 !== (10256 & t.flags) ? ju = 5 : (ju = 0,
                    zu = Eu = null,
                    ac(e, e.pendingLanes));
                    var l = e.pendingLanes;
                    if (0 === l && (Cu = null),
                    _e(n),
                    t = t.stateNode,
                    de && "function" === typeof de.onCommitFiberRoot)
                        try {
                            de.onCommitFiberRoot(ce, t, void 0, 128 === (128 & t.current.flags))
                        } catch (s) {}
                    if (null !== r) {
                        t = L.T,
                        l = R.p,
                        R.p = 2,
                        L.T = null;
                        try {
                            for (var i = e.onRecoverableError, a = 0; a < r.length; a++) {
                                var o = r[a];
                                i(o.value, {
                                    componentStack: o.stack
                                })
                            }
                        } finally {
                            L.T = t,
                            R.p = l
                        }
                    }
                    0 !== (3 & Pu) && oc(),
                    Sc(e),
                    l = e.pendingLanes,
                    0 !== (4194090 & n) && 0 !== (42 & l) ? e === Wu ? Mu++ : (Mu = 0,
                    Wu = e) : Mu = 0,
                    kc(0, !1)
                }
            }
            function ac(e, t) {
                0 === (e.pooledCacheLanes &= t) && (null != (t = e.pooledCache) && (e.pooledCache = null,
                Ll(t)))
            }
            function oc(e) {
                return rc(),
                lc(),
                ic(),
                sc()
            }
            function sc() {
                if (5 !== ju)
                    return !1;
                var e = Eu
                  , t = _u;
                _u = 0;
                var n = _e(Pu)
                  , r = L.T
                  , l = R.p;
                try {
                    R.p = 32 > n ? 32 : n,
                    L.T = null,
                    n = Tu,
                    Tu = null;
                    var i = Eu
                      , o = Pu;
                    if (ju = 0,
                    zu = Eu = null,
                    Pu = 0,
                    0 !== (6 & nu))
                        throw Error(a(331));
                    var s = nu;
                    if (nu |= 4,
                    Xs(i.current),
                    Us(i, i.current, o, n),
                    nu = s,
                    kc(0, !1),
                    de && "function" === typeof de.onPostCommitFiberRoot)
                        try {
                            de.onPostCommitFiberRoot(ce, i)
                        } catch (u) {}
                    return !0
                } finally {
                    R.p = l,
                    L.T = r,
                    ac(e, t)
                }
            }
            function uc(e, t, n) {
                t = Cr(n, t),
                null !== (e = ii(e, t = ko(e.stateNode, t, 2), 2)) && (je(e, 2),
                Sc(e))
            }
            function cc(e, t, n) {
                if (3 === e.tag)
                    uc(e, e, n);
                else
                    for (; null !== t; ) {
                        if (3 === t.tag) {
                            uc(t, e, n);
                            break
                        }
                        if (1 === t.tag) {
                            var r = t.stateNode;
                            if ("function" === typeof t.type.getDerivedStateFromError || "function" === typeof r.componentDidCatch && (null === Cu || !Cu.has(r))) {
                                e = Cr(n, e),
                                null !== (r = ii(t, n = Co(2), 2)) && (jo(n, r, t, e),
                                je(r, 2),
                                Sc(r));
                                break
                            }
                        }
                        t = t.return
                    }
            }
            function dc(e, t, n) {
                var r = e.pingCache;
                if (null === r) {
                    r = e.pingCache = new tu;
                    var l = new Set;
                    r.set(t, l)
                } else
                    void 0 === (l = r.get(t)) && (l = new Set,
                    r.set(t, l));
                l.has(n) || (cu = !0,
                l.add(n),
                e = fc.bind(null, e, t, n),
                t.then(e, e))
            }
            function fc(e, t, n) {
                var r = e.pingCache;
                null !== r && r.delete(t),
                e.pingedLanes |= e.suspendedLanes & n,
                e.warmLanes &= ~n,
                ru === e && (iu & n) === n && (4 === fu || 3 === fu && (62914560 & iu) === iu && 300 > te() - wu ? 0 === (2 & nu) && Uu(e, 0) : mu |= n,
                yu === iu && (yu = 0)),
                Sc(e)
            }
            function pc(e, t) {
                0 === t && (t = ke()),
                null !== (e = Nr(e, t)) && (je(e, t),
                Sc(e))
            }
            function hc(e) {
                var t = e.memoizedState
                  , n = 0;
                null !== t && (n = t.retryLane),
                pc(e, n)
            }
            function mc(e, t) {
                var n = 0;
                switch (e.tag) {
                case 13:
                    var r = e.stateNode
                      , l = e.memoizedState;
                    null !== l && (n = l.retryLane);
                    break;
                case 19:
                    r = e.stateNode;
                    break;
                case 22:
                    r = e.stateNode._retryCache;
                    break;
                default:
                    throw Error(a(314))
                }
                null !== r && r.delete(t),
                pc(e, n)
            }
            var gc = null
              , yc = null
              , vc = !1
              , bc = !1
              , xc = !1
              , wc = 0;
            function Sc(e) {
                e !== yc && null === e.next && (null === yc ? gc = yc = e : yc = yc.next = e),
                bc = !0,
                vc || (vc = !0,
                dd(function() {
                    0 !== (6 & nu) ? X(re, Cc) : jc()
                }))
            }
            function kc(e, t) {
                if (!xc && bc) {
                    xc = !0;
                    do {
                        for (var n = !1, r = gc; null !== r; ) {
                            if (!t)
                                if (0 !== e) {
                                    var l = r.pendingLanes;
                                    if (0 === l)
                                        var i = 0;
                                    else {
                                        var a = r.suspendedLanes
                                          , o = r.pingedLanes;
                                        i = (1 << 31 - pe(42 | e) + 1) - 1,
                                        i = 201326741 & (i &= l & ~(a & ~o)) ? 201326741 & i | 1 : i ? 2 | i : 0
                                    }
                                    0 !== i && (n = !0,
                                    Pc(r, i))
                                } else
                                    i = iu,
                                    0 === (3 & (i = be(r, r === ru ? i : 0, null !== r.cancelPendingCommit || -1 !== r.timeoutHandle))) || xe(r, i) || (n = !0,
                                    Pc(r, i));
                            r = r.next
                        }
                    } while (n);
                    xc = !1
                }
            }
            function Cc() {
                jc()
            }
            function jc() {
                bc = vc = !1;
                var e = 0;
                0 !== wc && (function() {
                    var e = window.event;
                    if (e && "popstate" === e.type)
                        return e !== od && (od = e,
                        !0);
                    return od = null,
                    !1
                }() && (e = wc),
                wc = 0);
                for (var t = te(), n = null, r = gc; null !== r; ) {
                    var l = r.next
                      , i = Ec(r, t);
                    0 === i ? (r.next = null,
                    null === n ? gc = l : n.next = l,
                    null === l && (yc = n)) : (n = r,
                    (0 !== e || 0 !== (3 & i)) && (bc = !0)),
                    r = l
                }
                kc(e, !1)
            }
            function Ec(e, t) {
                for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = -62914561 & e.pendingLanes; 0 < i; ) {
                    var a = 31 - pe(i)
                      , o = 1 << a
                      , s = l[a];
                    -1 === s ? 0 !== (o & n) && 0 === (o & r) || (l[a] = we(o, t)) : s <= t && (e.expiredLanes |= o),
                    i &= ~o
                }
                if (n = iu,
                n = be(e, e === (t = ru) ? n : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle),
                r = e.callbackNode,
                0 === n || e === t && (2 === au || 9 === au) || null !== e.cancelPendingCommit)
                    return null !== r && null !== r && Z(r),
                    e.callbackNode = null,
                    e.callbackPriority = 0;
                if (0 === (3 & n) || xe(e, n)) {
                    if ((t = n & -n) === e.callbackPriority)
                        return t;
                    switch (null !== r && Z(r),
                    _e(n)) {
                    case 2:
                    case 8:
                        n = le;
                        break;
                    case 32:
                    default:
                        n = ie;
                        break;
                    case 268435456:
                        n = oe
                    }
                    return r = zc.bind(null, e),
                    n = X(n, r),
                    e.callbackPriority = t,
                    e.callbackNode = n,
                    t
                }
                return null !== r && null !== r && Z(r),
                e.callbackPriority = 2,
                e.callbackNode = null,
                2
            }
            function zc(e, t) {
                if (0 !== ju && 5 !== ju)
                    return e.callbackNode = null,
                    e.callbackPriority = 0,
                    null;
                var n = e.callbackNode;
                if (oc() && e.callbackNode !== n)
                    return null;
                var r = iu;
                return 0 === (r = be(e, e === ru ? r : 0, null !== e.cancelPendingCommit || -1 !== e.timeoutHandle)) ? null : (Au(e, r, t),
                Ec(e, te()),
                null != e.callbackNode && e.callbackNode === n ? zc.bind(null, e) : null)
            }
            function Pc(e, t) {
                if (oc())
                    return null;
                Au(e, t, !0)
            }
            function _c() {
                return 0 === wc && (wc = Se()),
                wc
            }
            function Tc(e) {
                return null == e || "symbol" === typeof e || "boolean" === typeof e ? null : "function" === typeof e ? e : _t("" + e)
            }
            function Nc(e, t) {
                var n = t.ownerDocument.createElement("input");
                return n.name = t.name,
                n.value = t.value,
                e.id && n.setAttribute("form", e.id),
                t.parentNode.insertBefore(n, t),
                e = new FormData(e),
                n.parentNode.removeChild(n),
                e
            }
            for (var Mc = 0; Mc < wr.length; Mc++) {
                var Wc = wr[Mc];
                Sr(Wc.toLowerCase(), "on" + (Wc[0].toUpperCase() + Wc.slice(1)))
            }
            Sr(pr, "onAnimationEnd"),
            Sr(hr, "onAnimationIteration"),
            Sr(mr, "onAnimationStart"),
            Sr("dblclick", "onDoubleClick"),
            Sr("focusin", "onFocus"),
            Sr("focusout", "onBlur"),
            Sr(gr, "onTransitionRun"),
            Sr(yr, "onTransitionStart"),
            Sr(vr, "onTransitionCancel"),
            Sr(br, "onTransitionEnd"),
            Ye("onMouseEnter", ["mouseout", "mouseover"]),
            Ye("onMouseLeave", ["mouseout", "mouseover"]),
            Ye("onPointerEnter", ["pointerout", "pointerover"]),
            Ye("onPointerLeave", ["pointerout", "pointerover"]),
            Ge("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
            Ge("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
            Ge("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
            Ge("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
            Ge("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
            Ge("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
            var Lc = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
              , Rc = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Lc));
            function Oc(e, t) {
                t = 0 !== (4 & t);
                for (var n = 0; n < e.length; n++) {
                    var r = e[n]
                      , l = r.event;
                    r = r.listeners;
                    e: {
                        var i = void 0;
                        if (t)
                            for (var a = r.length - 1; 0 <= a; a--) {
                                var o = r[a]
                                  , s = o.instance
                                  , u = o.currentTarget;
                                if (o = o.listener,
                                s !== i && l.isPropagationStopped())
                                    break e;
                                i = o,
                                l.currentTarget = u;
                                try {
                                    i(l)
                                } catch (c) {
                                    yo(c)
                                }
                                l.currentTarget = null,
                                i = s
                            }
                        else
                            for (a = 0; a < r.length; a++) {
                                if (s = (o = r[a]).instance,
                                u = o.currentTarget,
                                o = o.listener,
                                s !== i && l.isPropagationStopped())
                                    break e;
                                i = o,
                                l.currentTarget = u;
                                try {
                                    i(l)
                                } catch (c) {
                                    yo(c)
                                }
                                l.currentTarget = null,
                                i = s
                            }
                    }
                }
            }
            function Ac(e, t) {
                var n = t[Re];
                void 0 === n && (n = t[Re] = new Set);
                var r = e + "__bubble";
                n.has(r) || (Vc(t, e, 2, !1),
                n.add(r))
            }
            function Dc(e, t, n) {
                var r = 0;
                t && (r |= 4),
                Vc(n, e, r, t)
            }
            var Fc = "_reactListening" + Math.random().toString(36).slice(2);
            function Ic(e) {
                if (!e[Fc]) {
                    e[Fc] = !0,
                    qe.forEach(function(t) {
                        "selectionchange" !== t && (Rc.has(t) || Dc(t, !1, e),
                        Dc(t, !0, e))
                    });
                    var t = 9 === e.nodeType ? e : e.ownerDocument;
                    null === t || t[Fc] || (t[Fc] = !0,
                    Dc("selectionchange", !1, t))
                }
            }
            function Vc(e, t, n, r) {
                switch (cf(t)) {
                case 2:
                    var l = rf;
                    break;
                case 8:
                    l = lf;
                    break;
                default:
                    l = af
                }
                n = l.bind(null, t, n, e),
                l = void 0,
                !Ft || "touchstart" !== t && "touchmove" !== t && "wheel" !== t || (l = !0),
                r ? void 0 !== l ? e.addEventListener(t, n, {
                    capture: !0,
                    passive: l
                }) : e.addEventListener(t, n, !0) : void 0 !== l ? e.addEventListener(t, n, {
                    passive: l
                }) : e.addEventListener(t, n, !1)
            }
            function Hc(e, t, n, r, l) {
                var i = r;
                if (0 === (1 & t) && 0 === (2 & t) && null !== r)
                    e: for (; ; ) {
                        if (null === r)
                            return;
                        var a = r.tag;
                        if (3 === a || 4 === a) {
                            var o = r.stateNode.containerInfo;
                            if (o === l)
                                break;
                            if (4 === a)
                                for (a = r.return; null !== a; ) {
                                    var u = a.tag;
                                    if ((3 === u || 4 === u) && a.stateNode.containerInfo === l)
                                        return;
                                    a = a.return
                                }
                            for (; null !== o; ) {
                                if (null === (a = Ve(o)))
                                    return;
                                if (5 === (u = a.tag) || 6 === u || 26 === u || 27 === u) {
                                    r = i = a;
                                    continue e
                                }
                                o = o.parentNode
                            }
                        }
                        r = r.return
                    }
                Ot(function() {
                    var r = i
                      , l = Nt(n)
                      , a = [];
                    e: {
                        var o = xr.get(e);
                        if (void 0 !== o) {
                            var u = Jt
                              , c = e;
                            switch (e) {
                            case "keypress":
                                if (0 === $t(n))
                                    break e;
                            case "keydown":
                            case "keyup":
                                u = mn;
                                break;
                            case "focusin":
                                c = "focus",
                                u = an;
                                break;
                            case "focusout":
                                c = "blur",
                                u = an;
                                break;
                            case "beforeblur":
                            case "afterblur":
                                u = an;
                                break;
                            case "click":
                                if (2 === n.button)
                                    break e;
                            case "auxclick":
                            case "dblclick":
                            case "mousedown":
                            case "mousemove":
                            case "mouseup":
                            case "mouseout":
                            case "mouseover":
                            case "contextmenu":
                                u = rn;
                                break;
                            case "drag":
                            case "dragend":
                            case "dragenter":
                            case "dragexit":
                            case "dragleave":
                            case "dragover":
                            case "dragstart":
                            case "drop":
                                u = ln;
                                break;
                            case "touchcancel":
                            case "touchend":
                            case "touchmove":
                            case "touchstart":
                                u = yn;
                                break;
                            case pr:
                            case hr:
                            case mr:
                                u = on;
                                break;
                            case br:
                                u = vn;
                                break;
                            case "scroll":
                            case "scrollend":
                                u = tn;
                                break;
                            case "wheel":
                                u = bn;
                                break;
                            case "copy":
                            case "cut":
                            case "paste":
                                u = sn;
                                break;
                            case "gotpointercapture":
                            case "lostpointercapture":
                            case "pointercancel":
                            case "pointerdown":
                            case "pointermove":
                            case "pointerout":
                            case "pointerover":
                            case "pointerup":
                                u = gn;
                                break;
                            case "toggle":
                            case "beforetoggle":
                                u = xn
                            }
                            var d = 0 !== (4 & t)
                              , f = !d && ("scroll" === e || "scrollend" === e)
                              , p = d ? null !== o ? o + "Capture" : null : o;
                            d = [];
                            for (var h, m = r; null !== m; ) {
                                var g = m;
                                if (h = g.stateNode,
                                5 !== (g = g.tag) && 26 !== g && 27 !== g || null === h || null === p || null != (g = At(m, p)) && d.push(Uc(m, g, h)),
                                f)
                                    break;
                                m = m.return
                            }
                            0 < d.length && (o = new u(o,c,null,n,l),
                            a.push({
                                event: o,
                                listeners: d
                            }))
                        }
                    }
                    if (0 === (7 & t)) {
                        if (u = "mouseout" === e || "pointerout" === e,
                        (!(o = "mouseover" === e || "pointerover" === e) || n === Tt || !(c = n.relatedTarget || n.fromElement) || !Ve(c) && !c[Le]) && (u || o) && (o = l.window === l ? l : (o = l.ownerDocument) ? o.defaultView || o.parentWindow : window,
                        u ? (u = r,
                        null !== (c = (c = n.relatedTarget || n.toElement) ? Ve(c) : null) && (f = s(c),
                        d = c.tag,
                        c !== f || 5 !== d && 27 !== d && 6 !== d) && (c = null)) : (u = null,
                        c = r),
                        u !== c)) {
                            if (d = rn,
                            g = "onMouseLeave",
                            p = "onMouseEnter",
                            m = "mouse",
                            "pointerout" !== e && "pointerover" !== e || (d = gn,
                            g = "onPointerLeave",
                            p = "onPointerEnter",
                            m = "pointer"),
                            f = null == u ? o : Ue(u),
                            h = null == c ? o : Ue(c),
                            (o = new d(g,m + "leave",u,n,l)).target = f,
                            o.relatedTarget = h,
                            g = null,
                            Ve(l) === r && ((d = new d(p,m + "enter",c,n,l)).target = h,
                            d.relatedTarget = f,
                            g = d),
                            f = g,
                            u && c)
                                e: {
                                    for (p = c,
                                    m = 0,
                                    h = d = u; h; h = $c(h))
                                        m++;
                                    for (h = 0,
                                    g = p; g; g = $c(g))
                                        h++;
                                    for (; 0 < m - h; )
                                        d = $c(d),
                                        m--;
                                    for (; 0 < h - m; )
                                        p = $c(p),
                                        h--;
                                    for (; m--; ) {
                                        if (d === p || null !== p && d === p.alternate)
                                            break e;
                                        d = $c(d),
                                        p = $c(p)
                                    }
                                    d = null
                                }
                            else
                                d = null;
                            null !== u && qc(a, o, u, d, !1),
                            null !== c && null !== f && qc(a, f, c, d, !0)
                        }
                        if ("select" === (u = (o = r ? Ue(r) : window).nodeName && o.nodeName.toLowerCase()) || "input" === u && "file" === o.type)
                            var y = Dn;
                        else if (Mn(o))
                            if (Fn)
                                y = Gn;
                            else {
                                y = qn;
                                var v = $n
                            }
                        else
                            !(u = o.nodeName) || "input" !== u.toLowerCase() || "checkbox" !== o.type && "radio" !== o.type ? r && Et(r.elementType) && (y = Dn) : y = Qn;
                        switch (y && (y = y(e, r)) ? Wn(a, y, n, l) : (v && v(e, o, r),
                        "focusout" === e && r && "number" === o.type && null != r.memoizedProps.value && vt(o, "number", o.value)),
                        v = r ? Ue(r) : window,
                        e) {
                        case "focusin":
                            (Mn(v) || "true" === v.contentEditable) && (rr = v,
                            lr = r,
                            ir = null);
                            break;
                        case "focusout":
                            ir = lr = rr = null;
                            break;
                        case "mousedown":
                            ar = !0;
                            break;
                        case "contextmenu":
                        case "mouseup":
                        case "dragend":
                            ar = !1,
                            or(a, n, l);
                            break;
                        case "selectionchange":
                            if (nr)
                                break;
                        case "keydown":
                        case "keyup":
                            or(a, n, l)
                        }
                        var b;
                        if (Sn)
                            e: {
                                switch (e) {
                                case "compositionstart":
                                    var x = "onCompositionStart";
                                    break e;
                                case "compositionend":
                                    x = "onCompositionEnd";
                                    break e;
                                case "compositionupdate":
                                    x = "onCompositionUpdate";
                                    break e
                                }
                                x = void 0
                            }
                        else
                            Tn ? Pn(e, n) && (x = "onCompositionEnd") : "keydown" === e && 229 === n.keyCode && (x = "onCompositionStart");
                        x && (jn && "ko" !== n.locale && (Tn || "onCompositionStart" !== x ? "onCompositionEnd" === x && Tn && (b = Bt()) : (Ht = "value"in (Vt = l) ? Vt.value : Vt.textContent,
                        Tn = !0)),
                        0 < (v = Bc(r, x)).length && (x = new un(x,e,null,n,l),
                        a.push({
                            event: x,
                            listeners: v
                        }),
                        b ? x.data = b : null !== (b = _n(n)) && (x.data = b))),
                        (b = Cn ? function(e, t) {
                            switch (e) {
                            case "compositionend":
                                return _n(t);
                            case "keypress":
                                return 32 !== t.which ? null : (zn = !0,
                                En);
                            case "textInput":
                                return (e = t.data) === En && zn ? null : e;
                            default:
                                return null
                            }
                        }(e, n) : function(e, t) {
                            if (Tn)
                                return "compositionend" === e || !Sn && Pn(e, t) ? (e = Bt(),
                                Ut = Ht = Vt = null,
                                Tn = !1,
                                e) : null;
                            switch (e) {
                            case "paste":
                            default:
                                return null;
                            case "keypress":
                                if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                                    if (t.char && 1 < t.char.length)
                                        return t.char;
                                    if (t.which)
                                        return String.fromCharCode(t.which)
                                }
                                return null;
                            case "compositionend":
                                return jn && "ko" !== t.locale ? null : t.data
                            }
                        }(e, n)) && (0 < (x = Bc(r, "onBeforeInput")).length && (v = new un("onBeforeInput","beforeinput",null,n,l),
                        a.push({
                            event: v,
                            listeners: x
                        }),
                        v.data = b)),
                        function(e, t, n, r, l) {
                            if ("submit" === t && n && n.stateNode === l) {
                                var i = Tc((l[We] || null).action)
                                  , a = r.submitter;
                                a && null !== (t = (t = a[We] || null) ? Tc(t.formAction) : a.getAttribute("formAction")) && (i = t,
                                a = null);
                                var o = new Jt("action","action",null,r,l);
                                e.push({
                                    event: o,
                                    listeners: [{
                                        instance: null,
                                        listener: function() {
                                            if (r.defaultPrevented) {
                                                if (0 !== wc) {
                                                    var e = a ? Nc(l, a) : new FormData(l);
                                                    Ta(n, {
                                                        pending: !0,
                                                        data: e,
                                                        method: l.method,
                                                        action: i
                                                    }, null, e)
                                                }
                                            } else
                                                "function" === typeof i && (o.preventDefault(),
                                                e = a ? Nc(l, a) : new FormData(l),
                                                Ta(n, {
                                                    pending: !0,
                                                    data: e,
                                                    method: l.method,
                                                    action: i
                                                }, i, e))
                                        },
                                        currentTarget: l
                                    }]
                                })
                            }
                        }(a, e, r, n, l)
                    }
                    Oc(a, t)
                })
            }
            function Uc(e, t, n) {
                return {
                    instance: e,
                    listener: t,
                    currentTarget: n
                }
            }
            function Bc(e, t) {
                for (var n = t + "Capture", r = []; null !== e; ) {
                    var l = e
                      , i = l.stateNode;
                    if (5 !== (l = l.tag) && 26 !== l && 27 !== l || null === i || (null != (l = At(e, n)) && r.unshift(Uc(e, l, i)),
                    null != (l = At(e, t)) && r.push(Uc(e, l, i))),
                    3 === e.tag)
                        return r;
                    e = e.return
                }
                return []
            }
            function $c(e) {
                if (null === e)
                    return null;
                do {
                    e = e.return
                } while (e && 5 !== e.tag && 27 !== e.tag);
                return e || null
            }
            function qc(e, t, n, r, l) {
                for (var i = t._reactName, a = []; null !== n && n !== r; ) {
                    var o = n
                      , s = o.alternate
                      , u = o.stateNode;
                    if (o = o.tag,
                    null !== s && s === r)
                        break;
                    5 !== o && 26 !== o && 27 !== o || null === u || (s = u,
                    l ? null != (u = At(n, i)) && a.unshift(Uc(n, u, s)) : l || null != (u = At(n, i)) && a.push(Uc(n, u, s))),
                    n = n.return
                }
                0 !== a.length && e.push({
                    event: t,
                    listeners: a
                })
            }
            var Qc = /\r\n?/g
              , Gc = /\u0000|\uFFFD/g;
            function Yc(e) {
                return ("string" === typeof e ? e : "" + e).replace(Qc, "\n").replace(Gc, "")
            }
            function Kc(e, t) {
                return t = Yc(t),
                Yc(e) === t
            }
            function Xc() {}
            function Zc(e, t, n, r, l, i) {
                switch (n) {
                case "children":
                    "string" === typeof r ? "body" === t || "textarea" === t && "" === r || St(e, r) : ("number" === typeof r || "bigint" === typeof r) && "body" !== t && St(e, "" + r);
                    break;
                case "className":
                    nt(e, "class", r);
                    break;
                case "tabIndex":
                    nt(e, "tabindex", r);
                    break;
                case "dir":
                case "role":
                case "viewBox":
                case "width":
                case "height":
                    nt(e, n, r);
                    break;
                case "style":
                    jt(e, r, i);
                    break;
                case "data":
                    if ("object" !== t) {
                        nt(e, "data", r);
                        break
                    }
                case "src":
                case "href":
                    if ("" === r && ("a" !== t || "href" !== n)) {
                        e.removeAttribute(n);
                        break
                    }
                    if (null == r || "function" === typeof r || "symbol" === typeof r || "boolean" === typeof r) {
                        e.removeAttribute(n);
                        break
                    }
                    r = _t("" + r),
                    e.setAttribute(n, r);
                    break;
                case "action":
                case "formAction":
                    if ("function" === typeof r) {
                        e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                        break
                    }
                    if ("function" === typeof i && ("formAction" === n ? ("input" !== t && Zc(e, t, "name", l.name, l, null),
                    Zc(e, t, "formEncType", l.formEncType, l, null),
                    Zc(e, t, "formMethod", l.formMethod, l, null),
                    Zc(e, t, "formTarget", l.formTarget, l, null)) : (Zc(e, t, "encType", l.encType, l, null),
                    Zc(e, t, "method", l.method, l, null),
                    Zc(e, t, "target", l.target, l, null))),
                    null == r || "symbol" === typeof r || "boolean" === typeof r) {
                        e.removeAttribute(n);
                        break
                    }
                    r = _t("" + r),
                    e.setAttribute(n, r);
                    break;
                case "onClick":
                    null != r && (e.onclick = Xc);
                    break;
                case "onScroll":
                    null != r && Ac("scroll", e);
                    break;
                case "onScrollEnd":
                    null != r && Ac("scrollend", e);
                    break;
                case "dangerouslySetInnerHTML":
                    if (null != r) {
                        if ("object" !== typeof r || !("__html"in r))
                            throw Error(a(61));
                        if (null != (n = r.__html)) {
                            if (null != l.children)
                                throw Error(a(60));
                            e.innerHTML = n
                        }
                    }
                    break;
                case "multiple":
                    e.multiple = r && "function" !== typeof r && "symbol" !== typeof r;
                    break;
                case "muted":
                    e.muted = r && "function" !== typeof r && "symbol" !== typeof r;
                    break;
                case "suppressContentEditableWarning":
                case "suppressHydrationWarning":
                case "defaultValue":
                case "defaultChecked":
                case "innerHTML":
                case "ref":
                case "autoFocus":
                    break;
                case "xlinkHref":
                    if (null == r || "function" === typeof r || "boolean" === typeof r || "symbol" === typeof r) {
                        e.removeAttribute("xlink:href");
                        break
                    }
                    n = _t("" + r),
                    e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
                    break;
                case "contentEditable":
                case "spellCheck":
                case "draggable":
                case "value":
                case "autoReverse":
                case "externalResourcesRequired":
                case "focusable":
                case "preserveAlpha":
                    null != r && "function" !== typeof r && "symbol" !== typeof r ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
                    break;
                case "inert":
                case "allowFullScreen":
                case "async":
                case "autoPlay":
                case "controls":
                case "default":
                case "defer":
                case "disabled":
                case "disablePictureInPicture":
                case "disableRemotePlayback":
                case "formNoValidate":
                case "hidden":
                case "loop":
                case "noModule":
                case "noValidate":
                case "open":
                case "playsInline":
                case "readOnly":
                case "required":
                case "reversed":
                case "scoped":
                case "seamless":
                case "itemScope":
                    r && "function" !== typeof r && "symbol" !== typeof r ? e.setAttribute(n, "") : e.removeAttribute(n);
                    break;
                case "capture":
                case "download":
                    !0 === r ? e.setAttribute(n, "") : !1 !== r && null != r && "function" !== typeof r && "symbol" !== typeof r ? e.setAttribute(n, r) : e.removeAttribute(n);
                    break;
                case "cols":
                case "rows":
                case "size":
                case "span":
                    null != r && "function" !== typeof r && "symbol" !== typeof r && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
                    break;
                case "rowSpan":
                case "start":
                    null == r || "function" === typeof r || "symbol" === typeof r || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
                    break;
                case "popover":
                    Ac("beforetoggle", e),
                    Ac("toggle", e),
                    tt(e, "popover", r);
                    break;
                case "xlinkActuate":
                    rt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
                    break;
                case "xlinkArcrole":
                    rt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
                    break;
                case "xlinkRole":
                    rt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
                    break;
                case "xlinkShow":
                    rt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
                    break;
                case "xlinkTitle":
                    rt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
                    break;
                case "xlinkType":
                    rt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
                    break;
                case "xmlBase":
                    rt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
                    break;
                case "xmlLang":
                    rt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
                    break;
                case "xmlSpace":
                    rt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
                    break;
                case "is":
                    tt(e, "is", r);
                    break;
                case "innerText":
                case "textContent":
                    break;
                default:
                    (!(2 < n.length) || "o" !== n[0] && "O" !== n[0] || "n" !== n[1] && "N" !== n[1]) && tt(e, n = zt.get(n) || n, r)
                }
            }
            function Jc(e, t, n, r, l, i) {
                switch (n) {
                case "style":
                    jt(e, r, i);
                    break;
                case "dangerouslySetInnerHTML":
                    if (null != r) {
                        if ("object" !== typeof r || !("__html"in r))
                            throw Error(a(61));
                        if (null != (n = r.__html)) {
                            if (null != l.children)
                                throw Error(a(60));
                            e.innerHTML = n
                        }
                    }
                    break;
                case "children":
                    "string" === typeof r ? St(e, r) : ("number" === typeof r || "bigint" === typeof r) && St(e, "" + r);
                    break;
                case "onScroll":
                    null != r && Ac("scroll", e);
                    break;
                case "onScrollEnd":
                    null != r && Ac("scrollend", e);
                    break;
                case "onClick":
                    null != r && (e.onclick = Xc);
                    break;
                case "suppressContentEditableWarning":
                case "suppressHydrationWarning":
                case "innerHTML":
                case "ref":
                case "innerText":
                case "textContent":
                    break;
                default:
                    Qe.hasOwnProperty(n) || ("o" !== n[0] || "n" !== n[1] || (l = n.endsWith("Capture"),
                    t = n.slice(2, l ? n.length - 7 : void 0),
                    "function" === typeof (i = null != (i = e[We] || null) ? i[n] : null) && e.removeEventListener(t, i, l),
                    "function" !== typeof r) ? n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : tt(e, n, r) : ("function" !== typeof i && null !== i && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)),
                    e.addEventListener(t, r, l)))
                }
            }
            function ed(e, t, n) {
                switch (t) {
                case "div":
                case "span":
                case "svg":
                case "path":
                case "a":
                case "g":
                case "p":
                case "li":
                    break;
                case "img":
                    Ac("error", e),
                    Ac("load", e);
                    var r, l = !1, i = !1;
                    for (r in n)
                        if (n.hasOwnProperty(r)) {
                            var o = n[r];
                            if (null != o)
                                switch (r) {
                                case "src":
                                    l = !0;
                                    break;
                                case "srcSet":
                                    i = !0;
                                    break;
                                case "children":
                                case "dangerouslySetInnerHTML":
                                    throw Error(a(137, t));
                                default:
                                    Zc(e, t, r, o, n, null)
                                }
                        }
                    return i && Zc(e, t, "srcSet", n.srcSet, n, null),
                    void (l && Zc(e, t, "src", n.src, n, null));
                case "input":
                    Ac("invalid", e);
                    var s = r = o = i = null
                      , u = null
                      , c = null;
                    for (l in n)
                        if (n.hasOwnProperty(l)) {
                            var d = n[l];
                            if (null != d)
                                switch (l) {
                                case "name":
                                    i = d;
                                    break;
                                case "type":
                                    o = d;
                                    break;
                                case "checked":
                                    u = d;
                                    break;
                                case "defaultChecked":
                                    c = d;
                                    break;
                                case "value":
                                    r = d;
                                    break;
                                case "defaultValue":
                                    s = d;
                                    break;
                                case "children":
                                case "dangerouslySetInnerHTML":
                                    if (null != d)
                                        throw Error(a(137, t));
                                    break;
                                default:
                                    Zc(e, t, l, d, n, null)
                                }
                        }
                    return yt(e, r, s, u, c, o, i, !1),
                    void dt(e);
                case "select":
                    for (i in Ac("invalid", e),
                    l = o = r = null,
                    n)
                        if (n.hasOwnProperty(i) && null != (s = n[i]))
                            switch (i) {
                            case "value":
                                r = s;
                                break;
                            case "defaultValue":
                                o = s;
                                break;
                            case "multiple":
                                l = s;
                            default:
                                Zc(e, t, i, s, n, null)
                            }
                    return t = r,
                    n = o,
                    e.multiple = !!l,
                    void (null != t ? bt(e, !!l, t, !1) : null != n && bt(e, !!l, n, !0));
                case "textarea":
                    for (o in Ac("invalid", e),
                    r = i = l = null,
                    n)
                        if (n.hasOwnProperty(o) && null != (s = n[o]))
                            switch (o) {
                            case "value":
                                l = s;
                                break;
                            case "defaultValue":
                                i = s;
                                break;
                            case "children":
                                r = s;
                                break;
                            case "dangerouslySetInnerHTML":
                                if (null != s)
                                    throw Error(a(91));
                                break;
                            default:
                                Zc(e, t, o, s, n, null)
                            }
                    return wt(e, l, i, r),
                    void dt(e);
                case "option":
                    for (u in n)
                        if (n.hasOwnProperty(u) && null != (l = n[u]))
                            if ("selected" === u)
                                e.selected = l && "function" !== typeof l && "symbol" !== typeof l;
                            else
                                Zc(e, t, u, l, n, null);
                    return;
                case "dialog":
                    Ac("beforetoggle", e),
                    Ac("toggle", e),
                    Ac("cancel", e),
                    Ac("close", e);
                    break;
                case "iframe":
                case "object":
                    Ac("load", e);
                    break;
                case "video":
                case "audio":
                    for (l = 0; l < Lc.length; l++)
                        Ac(Lc[l], e);
                    break;
                case "image":
                    Ac("error", e),
                    Ac("load", e);
                    break;
                case "details":
                    Ac("toggle", e);
                    break;
                case "embed":
                case "source":
                case "link":
                    Ac("error", e),
                    Ac("load", e);
                case "area":
                case "base":
                case "br":
                case "col":
                case "hr":
                case "keygen":
                case "meta":
                case "param":
                case "track":
                case "wbr":
                case "menuitem":
                    for (c in n)
                        if (n.hasOwnProperty(c) && null != (l = n[c]))
                            switch (c) {
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(a(137, t));
                            default:
                                Zc(e, t, c, l, n, null)
                            }
                    return;
                default:
                    if (Et(t)) {
                        for (d in n)
                            n.hasOwnProperty(d) && (void 0 !== (l = n[d]) && Jc(e, t, d, l, n, void 0));
                        return
                    }
                }
                for (s in n)
                    n.hasOwnProperty(s) && (null != (l = n[s]) && Zc(e, t, s, l, n, null))
            }
            var td = null
              , nd = null;
            function rd(e) {
                return 9 === e.nodeType ? e : e.ownerDocument
            }
            function ld(e) {
                switch (e) {
                case "http://www.w3.org/2000/svg":
                    return 1;
                case "http://www.w3.org/1998/Math/MathML":
                    return 2;
                default:
                    return 0
                }
            }
            function id(e, t) {
                if (0 === e)
                    switch (t) {
                    case "svg":
                        return 1;
                    case "math":
                        return 2;
                    default:
                        return 0
                    }
                return 1 === e && "foreignObject" === t ? 0 : e
            }
            function ad(e, t) {
                return "textarea" === e || "noscript" === e || "string" === typeof t.children || "number" === typeof t.children || "bigint" === typeof t.children || "object" === typeof t.dangerouslySetInnerHTML && null !== t.dangerouslySetInnerHTML && null != t.dangerouslySetInnerHTML.__html
            }
            var od = null;
            var sd = "function" === typeof setTimeout ? setTimeout : void 0
              , ud = "function" === typeof clearTimeout ? clearTimeout : void 0
              , cd = "function" === typeof Promise ? Promise : void 0
              , dd = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof cd ? function(e) {
                return cd.resolve(null).then(e).catch(fd)
            }
            : sd;
            function fd(e) {
                setTimeout(function() {
                    throw e
                })
            }
            function pd(e) {
                return "head" === e
            }
            function hd(e, t) {
                var n = t
                  , r = 0
                  , l = 0;
                do {
                    var i = n.nextSibling;
                    if (e.removeChild(n),
                    i && 8 === i.nodeType)
                        if ("/$" === (n = i.data)) {
                            if (0 < r && 8 > r) {
                                n = r;
                                var a = e.ownerDocument;
                                if (1 & n && wd(a.documentElement),
                                2 & n && wd(a.body),
                                4 & n)
                                    for (wd(n = a.head),
                                    a = n.firstChild; a; ) {
                                        var o = a.nextSibling
                                          , s = a.nodeName;
                                        a[Fe] || "SCRIPT" === s || "STYLE" === s || "LINK" === s && "stylesheet" === a.rel.toLowerCase() || n.removeChild(a),
                                        a = o
                                    }
                            }
                            if (0 === l)
                                return e.removeChild(i),
                                void Pf(t);
                            l--
                        } else
                            "$" === n || "$?" === n || "$!" === n ? l++ : r = n.charCodeAt(0) - 48;
                    else
                        r = 0;
                    n = i
                } while (n);
                Pf(t)
            }
            function md(e) {
                var t = e.firstChild;
                for (t && 10 === t.nodeType && (t = t.nextSibling); t; ) {
                    var n = t;
                    switch (t = t.nextSibling,
                    n.nodeName) {
                    case "HTML":
                    case "HEAD":
                    case "BODY":
                        md(n),
                        Ie(n);
                        continue;
                    case "SCRIPT":
                    case "STYLE":
                        continue;
                    case "LINK":
                        if ("stylesheet" === n.rel.toLowerCase())
                            continue
                    }
                    e.removeChild(n)
                }
            }
            function gd(e) {
                return "$!" === e.data || "$?" === e.data && "complete" === e.ownerDocument.readyState
            }
            function yd(e) {
                for (; null != e; e = e.nextSibling) {
                    var t = e.nodeType;
                    if (1 === t || 3 === t)
                        break;
                    if (8 === t) {
                        if ("$" === (t = e.data) || "$!" === t || "$?" === t || "F!" === t || "F" === t)
                            break;
                        if ("/$" === t)
                            return null
                    }
                }
                return e
            }
            var vd = null;
            function bd(e) {
                e = e.previousSibling;
                for (var t = 0; e; ) {
                    if (8 === e.nodeType) {
                        var n = e.data;
                        if ("$" === n || "$!" === n || "$?" === n) {
                            if (0 === t)
                                return e;
                            t--
                        } else
                            "/$" === n && t++
                    }
                    e = e.previousSibling
                }
                return null
            }
            function xd(e, t, n) {
                switch (t = rd(n),
                e) {
                case "html":
                    if (!(e = t.documentElement))
                        throw Error(a(452));
                    return e;
                case "head":
                    if (!(e = t.head))
                        throw Error(a(453));
                    return e;
                case "body":
                    if (!(e = t.body))
                        throw Error(a(454));
                    return e;
                default:
                    throw Error(a(451))
                }
            }
            function wd(e) {
                for (var t = e.attributes; t.length; )
                    e.removeAttributeNode(t[0]);
                Ie(e)
            }
            var Sd = new Map
              , kd = new Set;
            function Cd(e) {
                return "function" === typeof e.getRootNode ? e.getRootNode() : 9 === e.nodeType ? e : e.ownerDocument
            }
            var jd = R.d;
            R.d = {
                f: function() {
                    var e = jd.f()
                      , t = Vu();
                    return e || t
                },
                r: function(e) {
                    var t = He(e);
                    null !== t && 5 === t.tag && "form" === t.type ? Ma(t) : jd.r(e)
                },
                D: function(e) {
                    jd.D(e),
                    zd("dns-prefetch", e, null)
                },
                C: function(e, t) {
                    jd.C(e, t),
                    zd("preconnect", e, t)
                },
                L: function(e, t, n) {
                    jd.L(e, t, n);
                    var r = Ed;
                    if (r && e && t) {
                        var l = 'link[rel="preload"][as="' + mt(t) + '"]';
                        "image" === t && n && n.imageSrcSet ? (l += '[imagesrcset="' + mt(n.imageSrcSet) + '"]',
                        "string" === typeof n.imageSizes && (l += '[imagesizes="' + mt(n.imageSizes) + '"]')) : l += '[href="' + mt(e) + '"]';
                        var i = l;
                        switch (t) {
                        case "style":
                            i = _d(e);
                            break;
                        case "script":
                            i = Md(e)
                        }
                        Sd.has(i) || (e = f({
                            rel: "preload",
                            href: "image" === t && n && n.imageSrcSet ? void 0 : e,
                            as: t
                        }, n),
                        Sd.set(i, e),
                        null !== r.querySelector(l) || "style" === t && r.querySelector(Td(i)) || "script" === t && r.querySelector(Wd(i)) || (ed(t = r.createElement("link"), "link", e),
                        $e(t),
                        r.head.appendChild(t)))
                    }
                },
                m: function(e, t) {
                    jd.m(e, t);
                    var n = Ed;
                    if (n && e) {
                        var r = t && "string" === typeof t.as ? t.as : "script"
                          , l = 'link[rel="modulepreload"][as="' + mt(r) + '"][href="' + mt(e) + '"]'
                          , i = l;
                        switch (r) {
                        case "audioworklet":
                        case "paintworklet":
                        case "serviceworker":
                        case "sharedworker":
                        case "worker":
                        case "script":
                            i = Md(e)
                        }
                        if (!Sd.has(i) && (e = f({
                            rel: "modulepreload",
                            href: e
                        }, t),
                        Sd.set(i, e),
                        null === n.querySelector(l))) {
                            switch (r) {
                            case "audioworklet":
                            case "paintworklet":
                            case "serviceworker":
                            case "sharedworker":
                            case "worker":
                            case "script":
                                if (n.querySelector(Wd(i)))
                                    return
                            }
                            ed(r = n.createElement("link"), "link", e),
                            $e(r),
                            n.head.appendChild(r)
                        }
                    }
                },
                X: function(e, t) {
                    jd.X(e, t);
                    var n = Ed;
                    if (n && e) {
                        var r = Be(n).hoistableScripts
                          , l = Md(e)
                          , i = r.get(l);
                        i || ((i = n.querySelector(Wd(l))) || (e = f({
                            src: e,
                            async: !0
                        }, t),
                        (t = Sd.get(l)) && Ad(e, t),
                        $e(i = n.createElement("script")),
                        ed(i, "link", e),
                        n.head.appendChild(i)),
                        i = {
                            type: "script",
                            instance: i,
                            count: 1,
                            state: null
                        },
                        r.set(l, i))
                    }
                },
                S: function(e, t, n) {
                    jd.S(e, t, n);
                    var r = Ed;
                    if (r && e) {
                        var l = Be(r).hoistableStyles
                          , i = _d(e);
                        t = t || "default";
                        var a = l.get(i);
                        if (!a) {
                            var o = {
                                loading: 0,
                                preload: null
                            };
                            if (a = r.querySelector(Td(i)))
                                o.loading = 5;
                            else {
                                e = f({
                                    rel: "stylesheet",
                                    href: e,
                                    "data-precedence": t
                                }, n),
                                (n = Sd.get(i)) && Od(e, n);
                                var s = a = r.createElement("link");
                                $e(s),
                                ed(s, "link", e),
                                s._p = new Promise(function(e, t) {
                                    s.onload = e,
                                    s.onerror = t
                                }
                                ),
                                s.addEventListener("load", function() {
                                    o.loading |= 1
                                }),
                                s.addEventListener("error", function() {
                                    o.loading |= 2
                                }),
                                o.loading |= 4,
                                Rd(a, t, r)
                            }
                            a = {
                                type: "stylesheet",
                                instance: a,
                                count: 1,
                                state: o
                            },
                            l.set(i, a)
                        }
                    }
                },
                M: function(e, t) {
                    jd.M(e, t);
                    var n = Ed;
                    if (n && e) {
                        var r = Be(n).hoistableScripts
                          , l = Md(e)
                          , i = r.get(l);
                        i || ((i = n.querySelector(Wd(l))) || (e = f({
                            src: e,
                            async: !0,
                            type: "module"
                        }, t),
                        (t = Sd.get(l)) && Ad(e, t),
                        $e(i = n.createElement("script")),
                        ed(i, "link", e),
                        n.head.appendChild(i)),
                        i = {
                            type: "script",
                            instance: i,
                            count: 1,
                            state: null
                        },
                        r.set(l, i))
                    }
                }
            };
            var Ed = "undefined" === typeof document ? null : document;
            function zd(e, t, n) {
                var r = Ed;
                if (r && "string" === typeof t && t) {
                    var l = mt(t);
                    l = 'link[rel="' + e + '"][href="' + l + '"]',
                    "string" === typeof n && (l += '[crossorigin="' + n + '"]'),
                    kd.has(l) || (kd.add(l),
                    e = {
                        rel: e,
                        crossOrigin: n,
                        href: t
                    },
                    null === r.querySelector(l) && (ed(t = r.createElement("link"), "link", e),
                    $e(t),
                    r.head.appendChild(t)))
                }
            }
            function Pd(e, t, n, r) {
                var l, i, o, s, u = (u = B.current) ? Cd(u) : null;
                if (!u)
                    throw Error(a(446));
                switch (e) {
                case "meta":
                case "title":
                    return null;
                case "style":
                    return "string" === typeof n.precedence && "string" === typeof n.href ? (t = _d(n.href),
                    (r = (n = Be(u).hoistableStyles).get(t)) || (r = {
                        type: "style",
                        instance: null,
                        count: 0,
                        state: null
                    },
                    n.set(t, r)),
                    r) : {
                        type: "void",
                        instance: null,
                        count: 0,
                        state: null
                    };
                case "link":
                    if ("stylesheet" === n.rel && "string" === typeof n.href && "string" === typeof n.precedence) {
                        e = _d(n.href);
                        var c = Be(u).hoistableStyles
                          , d = c.get(e);
                        if (d || (u = u.ownerDocument || u,
                        d = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        },
                        c.set(e, d),
                        (c = u.querySelector(Td(e))) && !c._p && (d.instance = c,
                        d.state.loading = 5),
                        Sd.has(e) || (n = {
                            rel: "preload",
                            as: "style",
                            href: n.href,
                            crossOrigin: n.crossOrigin,
                            integrity: n.integrity,
                            media: n.media,
                            hrefLang: n.hrefLang,
                            referrerPolicy: n.referrerPolicy
                        },
                        Sd.set(e, n),
                        c || (l = u,
                        i = e,
                        o = n,
                        s = d.state,
                        l.querySelector('link[rel="preload"][as="style"][' + i + "]") ? s.loading = 1 : (i = l.createElement("link"),
                        s.preload = i,
                        i.addEventListener("load", function() {
                            return s.loading |= 1
                        }),
                        i.addEventListener("error", function() {
                            return s.loading |= 2
                        }),
                        ed(i, "link", o),
                        $e(i),
                        l.head.appendChild(i))))),
                        t && null === r)
                            throw Error(a(528, ""));
                        return d
                    }
                    if (t && null !== r)
                        throw Error(a(529, ""));
                    return null;
                case "script":
                    return t = n.async,
                    "string" === typeof (n = n.src) && t && "function" !== typeof t && "symbol" !== typeof t ? (t = Md(n),
                    (r = (n = Be(u).hoistableScripts).get(t)) || (r = {
                        type: "script",
                        instance: null,
                        count: 0,
                        state: null
                    },
                    n.set(t, r)),
                    r) : {
                        type: "void",
                        instance: null,
                        count: 0,
                        state: null
                    };
                default:
                    throw Error(a(444, e))
                }
            }
            function _d(e) {
                return 'href="' + mt(e) + '"'
            }
            function Td(e) {
                return 'link[rel="stylesheet"][' + e + "]"
            }
            function Nd(e) {
                return f({}, e, {
                    "data-precedence": e.precedence,
                    precedence: null
                })
            }
            function Md(e) {
                return '[src="' + mt(e) + '"]'
            }
            function Wd(e) {
                return "script[async]" + e
            }
            function Ld(e, t, n) {
                if (t.count++,
                null === t.instance)
                    switch (t.type) {
                    case "style":
                        var r = e.querySelector('style[data-href~="' + mt(n.href) + '"]');
                        if (r)
                            return t.instance = r,
                            $e(r),
                            r;
                        var l = f({}, n, {
                            "data-href": n.href,
                            "data-precedence": n.precedence,
                            href: null,
                            precedence: null
                        });
                        return $e(r = (e.ownerDocument || e).createElement("style")),
                        ed(r, "style", l),
                        Rd(r, n.precedence, e),
                        t.instance = r;
                    case "stylesheet":
                        l = _d(n.href);
                        var i = e.querySelector(Td(l));
                        if (i)
                            return t.state.loading |= 4,
                            t.instance = i,
                            $e(i),
                            i;
                        r = Nd(n),
                        (l = Sd.get(l)) && Od(r, l),
                        $e(i = (e.ownerDocument || e).createElement("link"));
                        var o = i;
                        return o._p = new Promise(function(e, t) {
                            o.onload = e,
                            o.onerror = t
                        }
                        ),
                        ed(i, "link", r),
                        t.state.loading |= 4,
                        Rd(i, n.precedence, e),
                        t.instance = i;
                    case "script":
                        return i = Md(n.src),
                        (l = e.querySelector(Wd(i))) ? (t.instance = l,
                        $e(l),
                        l) : (r = n,
                        (l = Sd.get(i)) && Ad(r = f({}, n), l),
                        $e(l = (e = e.ownerDocument || e).createElement("script")),
                        ed(l, "link", r),
                        e.head.appendChild(l),
                        t.instance = l);
                    case "void":
                        return null;
                    default:
                        throw Error(a(443, t.type))
                    }
                else
                    "stylesheet" === t.type && 0 === (4 & t.state.loading) && (r = t.instance,
                    t.state.loading |= 4,
                    Rd(r, n.precedence, e));
                return t.instance
            }
            function Rd(e, t, n) {
                for (var r = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), l = r.length ? r[r.length - 1] : null, i = l, a = 0; a < r.length; a++) {
                    var o = r[a];
                    if (o.dataset.precedence === t)
                        i = o;
                    else if (i !== l)
                        break
                }
                i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = 9 === n.nodeType ? n.head : n).insertBefore(e, t.firstChild)
            }
            function Od(e, t) {
                null == e.crossOrigin && (e.crossOrigin = t.crossOrigin),
                null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
                null == e.title && (e.title = t.title)
            }
            function Ad(e, t) {
                null == e.crossOrigin && (e.crossOrigin = t.crossOrigin),
                null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
                null == e.integrity && (e.integrity = t.integrity)
            }
            var Dd = null;
            function Fd(e, t, n) {
                if (null === Dd) {
                    var r = new Map
                      , l = Dd = new Map;
                    l.set(n, r)
                } else
                    (r = (l = Dd).get(n)) || (r = new Map,
                    l.set(n, r));
                if (r.has(e))
                    return r;
                for (r.set(e, null),
                n = n.getElementsByTagName(e),
                l = 0; l < n.length; l++) {
                    var i = n[l];
                    if (!(i[Fe] || i[Me] || "link" === e && "stylesheet" === i.getAttribute("rel")) && "http://www.w3.org/2000/svg" !== i.namespaceURI) {
                        var a = i.getAttribute(t) || "";
                        a = e + a;
                        var o = r.get(a);
                        o ? o.push(i) : r.set(a, [i])
                    }
                }
                return r
            }
            function Id(e, t, n) {
                (e = e.ownerDocument || e).head.insertBefore(n, "title" === t ? e.querySelector("head > title") : null)
            }
            function Vd(e) {
                return "stylesheet" !== e.type || 0 !== (3 & e.state.loading)
            }
            var Hd = null;
            function Ud() {}
            function Bd() {
                if (this.count--,
                0 === this.count)
                    if (this.stylesheets)
                        qd(this, this.stylesheets);
                    else if (this.unsuspend) {
                        var e = this.unsuspend;
                        this.unsuspend = null,
                        e()
                    }
            }
            var $d = null;
            function qd(e, t) {
                e.stylesheets = null,
                null !== e.unsuspend && (e.count++,
                $d = new Map,
                t.forEach(Qd, e),
                $d = null,
                Bd.call(e))
            }
            function Qd(e, t) {
                if (!(4 & t.state.loading)) {
                    var n = $d.get(e);
                    if (n)
                        var r = n.get(null);
                    else {
                        n = new Map,
                        $d.set(e, n);
                        for (var l = e.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0; i < l.length; i++) {
                            var a = l[i];
                            "LINK" !== a.nodeName && "not all" === a.getAttribute("media") || (n.set(a.dataset.precedence, a),
                            r = a)
                        }
                        r && n.set(null, r)
                    }
                    a = (l = t.instance).getAttribute("data-precedence"),
                    (i = n.get(a) || r) === r && n.set(null, l),
                    n.set(a, l),
                    this.count++,
                    r = Bd.bind(this),
                    l.addEventListener("load", r),
                    l.addEventListener("error", r),
                    i ? i.parentNode.insertBefore(l, i.nextSibling) : (e = 9 === e.nodeType ? e.head : e).insertBefore(l, e.firstChild),
                    t.state.loading |= 4
                }
            }
            var Gd = {
                $$typeof: w,
                Provider: null,
                Consumer: null,
                _currentValue: O,
                _currentValue2: O,
                _threadCount: 0
            };
            function Yd(e, t, n, r, l, i, a, o) {
                this.tag = 1,
                this.containerInfo = e,
                this.pingCache = this.current = this.pendingChildren = null,
                this.timeoutHandle = -1,
                this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
                this.callbackPriority = 0,
                this.expirationTimes = Ce(-1),
                this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
                this.entanglements = Ce(0),
                this.hiddenUpdates = Ce(null),
                this.identifierPrefix = r,
                this.onUncaughtError = l,
                this.onCaughtError = i,
                this.onRecoverableError = a,
                this.pooledCache = null,
                this.pooledCacheLanes = 0,
                this.formState = o,
                this.incompleteTransitions = new Map
            }
            function Kd(e, t, n, r, l, i, a, o, s, u, c, d) {
                return e = new Yd(e,t,n,a,o,s,u,d),
                t = 1,
                !0 === i && (t |= 24),
                i = Or(3, null, null, t),
                e.current = i,
                i.stateNode = e,
                (t = Wl()).refCount++,
                e.pooledCache = t,
                t.refCount++,
                i.memoizedState = {
                    element: r,
                    isDehydrated: n,
                    cache: t
                },
                ni(i),
                e
            }
            function Xd(e) {
                return e ? e = Lr : Lr
            }
            function Zd(e, t, n, r, l, i) {
                l = Xd(l),
                null === r.context ? r.context = l : r.pendingContext = l,
                (r = li(t)).payload = {
                    element: n
                },
                null !== (i = void 0 === i ? null : i) && (r.callback = i),
                null !== (n = ii(e, r, t)) && (Ou(n, 0, t),
                ai(n, e, t))
            }
            function Jd(e, t) {
                if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
                    var n = e.retryLane;
                    e.retryLane = 0 !== n && n < t ? n : t
                }
            }
            function ef(e, t) {
                Jd(e, t),
                (e = e.alternate) && Jd(e, t)
            }
            function tf(e) {
                if (13 === e.tag) {
                    var t = Nr(e, 67108864);
                    null !== t && Ou(t, 0, 67108864),
                    ef(e, 67108864)
                }
            }
            var nf = !0;
            function rf(e, t, n, r) {
                var l = L.T;
                L.T = null;
                var i = R.p;
                try {
                    R.p = 2,
                    af(e, t, n, r)
                } finally {
                    R.p = i,
                    L.T = l
                }
            }
            function lf(e, t, n, r) {
                var l = L.T;
                L.T = null;
                var i = R.p;
                try {
                    R.p = 8,
                    af(e, t, n, r)
                } finally {
                    R.p = i,
                    L.T = l
                }
            }
            function af(e, t, n, r) {
                if (nf) {
                    var l = of(r);
                    if (null === l)
                        Hc(e, t, r, sf, n),
                        bf(e, r);
                    else if (function(e, t, n, r, l) {
                        switch (t) {
                        case "focusin":
                            return ff = xf(ff, e, t, n, r, l),
                            !0;
                        case "dragenter":
                            return pf = xf(pf, e, t, n, r, l),
                            !0;
                        case "mouseover":
                            return hf = xf(hf, e, t, n, r, l),
                            !0;
                        case "pointerover":
                            var i = l.pointerId;
                            return mf.set(i, xf(mf.get(i) || null, e, t, n, r, l)),
                            !0;
                        case "gotpointercapture":
                            return i = l.pointerId,
                            gf.set(i, xf(gf.get(i) || null, e, t, n, r, l)),
                            !0
                        }
                        return !1
                    }(l, e, t, n, r))
                        r.stopPropagation();
                    else if (bf(e, r),
                    4 & t && -1 < vf.indexOf(e)) {
                        for (; null !== l; ) {
                            var i = He(l);
                            if (null !== i)
                                switch (i.tag) {
                                case 3:
                                    if ((i = i.stateNode).current.memoizedState.isDehydrated) {
                                        var a = ve(i.pendingLanes);
                                        if (0 !== a) {
                                            var o = i;
                                            for (o.pendingLanes |= 2,
                                            o.entangledLanes |= 2; a; ) {
                                                var s = 1 << 31 - pe(a);
                                                o.entanglements[1] |= s,
                                                a &= ~s
                                            }
                                            Sc(i),
                                            0 === (6 & nu) && (Su = te() + 500,
                                            kc(0, !1))
                                        }
                                    }
                                    break;
                                case 13:
                                    null !== (o = Nr(i, 2)) && Ou(o, 0, 2),
                                    Vu(),
                                    ef(i, 2)
                                }
                            if (null === (i = of(r)) && Hc(e, t, r, sf, n),
                            i === l)
                                break;
                            l = i
                        }
                        null !== l && r.stopPropagation()
                    } else
                        Hc(e, t, r, null, n)
                }
            }
            function of(e) {
                return uf(e = Nt(e))
            }
            var sf = null;
            function uf(e) {
                if (sf = null,
                null !== (e = Ve(e))) {
                    var t = s(e);
                    if (null === t)
                        e = null;
                    else {
                        var n = t.tag;
                        if (13 === n) {
                            if (null !== (e = u(t)))
                                return e;
                            e = null
                        } else if (3 === n) {
                            if (t.stateNode.current.memoizedState.isDehydrated)
                                return 3 === t.tag ? t.stateNode.containerInfo : null;
                            e = null
                        } else
                            t !== e && (e = null)
                    }
                }
                return sf = e,
                null
            }
            function cf(e) {
                switch (e) {
                case "beforetoggle":
                case "cancel":
                case "click":
                case "close":
                case "contextmenu":
                case "copy":
                case "cut":
                case "auxclick":
                case "dblclick":
                case "dragend":
                case "dragstart":
                case "drop":
                case "focusin":
                case "focusout":
                case "input":
                case "invalid":
                case "keydown":
                case "keypress":
                case "keyup":
                case "mousedown":
                case "mouseup":
                case "paste":
                case "pause":
                case "play":
                case "pointercancel":
                case "pointerdown":
                case "pointerup":
                case "ratechange":
                case "reset":
                case "resize":
                case "seeked":
                case "submit":
                case "toggle":
                case "touchcancel":
                case "touchend":
                case "touchstart":
                case "volumechange":
                case "change":
                case "selectionchange":
                case "textInput":
                case "compositionstart":
                case "compositionend":
                case "compositionupdate":
                case "beforeblur":
                case "afterblur":
                case "beforeinput":
                case "blur":
                case "fullscreenchange":
                case "focus":
                case "hashchange":
                case "popstate":
                case "select":
                case "selectstart":
                    return 2;
                case "drag":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "mousemove":
                case "mouseout":
                case "mouseover":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "scroll":
                case "touchmove":
                case "wheel":
                case "mouseenter":
                case "mouseleave":
                case "pointerenter":
                case "pointerleave":
                    return 8;
                case "message":
                    switch (ne()) {
                    case re:
                        return 2;
                    case le:
                        return 8;
                    case ie:
                    case ae:
                        return 32;
                    case oe:
                        return 268435456;
                    default:
                        return 32
                    }
                default:
                    return 32
                }
            }
            var df = !1
              , ff = null
              , pf = null
              , hf = null
              , mf = new Map
              , gf = new Map
              , yf = []
              , vf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
            function bf(e, t) {
                switch (e) {
                case "focusin":
                case "focusout":
                    ff = null;
                    break;
                case "dragenter":
                case "dragleave":
                    pf = null;
                    break;
                case "mouseover":
                case "mouseout":
                    hf = null;
                    break;
                case "pointerover":
                case "pointerout":
                    mf.delete(t.pointerId);
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                    gf.delete(t.pointerId)
                }
            }
            function xf(e, t, n, r, l, i) {
                return null === e || e.nativeEvent !== i ? (e = {
                    blockedOn: t,
                    domEventName: n,
                    eventSystemFlags: r,
                    nativeEvent: i,
                    targetContainers: [l]
                },
                null !== t && (null !== (t = He(t)) && tf(t)),
                e) : (e.eventSystemFlags |= r,
                t = e.targetContainers,
                null !== l && -1 === t.indexOf(l) && t.push(l),
                e)
            }
            function wf(e) {
                var t = Ve(e.target);
                if (null !== t) {
                    var n = s(t);
                    if (null !== n)
                        if (13 === (t = n.tag)) {
                            if (null !== (t = u(n)))
                                return e.blockedOn = t,
                                void function(e, t) {
                                    var n = R.p;
                                    try {
                                        return R.p = e,
                                        t()
                                    } finally {
                                        R.p = n
                                    }
                                }(e.priority, function() {
                                    if (13 === n.tag) {
                                        var e = Lu();
                                        e = Pe(e);
                                        var t = Nr(n, e);
                                        null !== t && Ou(t, 0, e),
                                        ef(n, e)
                                    }
                                })
                        } else if (3 === t && n.stateNode.current.memoizedState.isDehydrated)
                            return void (e.blockedOn = 3 === n.tag ? n.stateNode.containerInfo : null)
                }
                e.blockedOn = null
            }
            function Sf(e) {
                if (null !== e.blockedOn)
                    return !1;
                for (var t = e.targetContainers; 0 < t.length; ) {
                    var n = of(e.nativeEvent);
                    if (null !== n)
                        return null !== (t = He(n)) && tf(t),
                        e.blockedOn = n,
                        !1;
                    var r = new (n = e.nativeEvent).constructor(n.type,n);
                    Tt = r,
                    n.target.dispatchEvent(r),
                    Tt = null,
                    t.shift()
                }
                return !0
            }
            function kf(e, t, n) {
                Sf(e) && n.delete(t)
            }
            function Cf() {
                df = !1,
                null !== ff && Sf(ff) && (ff = null),
                null !== pf && Sf(pf) && (pf = null),
                null !== hf && Sf(hf) && (hf = null),
                mf.forEach(kf),
                gf.forEach(kf)
            }
            function jf(e, t) {
                e.blockedOn === t && (e.blockedOn = null,
                df || (df = !0,
                r.unstable_scheduleCallback(r.unstable_NormalPriority, Cf)))
            }
            var Ef = null;
            function zf(e) {
                Ef !== e && (Ef = e,
                r.unstable_scheduleCallback(r.unstable_NormalPriority, function() {
                    Ef === e && (Ef = null);
                    for (var t = 0; t < e.length; t += 3) {
                        var n = e[t]
                          , r = e[t + 1]
                          , l = e[t + 2];
                        if ("function" !== typeof r) {
                            if (null === uf(r || n))
                                continue;
                            break
                        }
                        var i = He(n);
                        null !== i && (e.splice(t, 3),
                        t -= 3,
                        Ta(i, {
                            pending: !0,
                            data: l,
                            method: n.method,
                            action: r
                        }, r, l))
                    }
                }))
            }
            function Pf(e) {
                function t(t) {
                    return jf(t, e)
                }
                null !== ff && jf(ff, e),
                null !== pf && jf(pf, e),
                null !== hf && jf(hf, e),
                mf.forEach(t),
                gf.forEach(t);
                for (var n = 0; n < yf.length; n++) {
                    var r = yf[n];
                    r.blockedOn === e && (r.blockedOn = null)
                }
                for (; 0 < yf.length && null === (n = yf[0]).blockedOn; )
                    wf(n),
                    null === n.blockedOn && yf.shift();
                if (null != (n = (e.ownerDocument || e).$$reactFormReplay))
                    for (r = 0; r < n.length; r += 3) {
                        var l = n[r]
                          , i = n[r + 1]
                          , a = l[We] || null;
                        if ("function" === typeof i)
                            a || zf(n);
                        else if (a) {
                            var o = null;
                            if (i && i.hasAttribute("formAction")) {
                                if (l = i,
                                a = i[We] || null)
                                    o = a.formAction;
                                else if (null !== uf(l))
                                    continue
                            } else
                                o = a.action;
                            "function" === typeof o ? n[r + 1] = o : (n.splice(r, 3),
                            r -= 3),
                            zf(n)
                        }
                    }
            }
            function _f(e) {
                this._internalRoot = e
            }
            function Tf(e) {
                this._internalRoot = e
            }
            Tf.prototype.render = _f.prototype.render = function(e) {
                var t = this._internalRoot;
                if (null === t)
                    throw Error(a(409));
                Zd(t.current, Lu(), e, t, null, null)
            }
            ,
            Tf.prototype.unmount = _f.prototype.unmount = function() {
                var e = this._internalRoot;
                if (null !== e) {
                    this._internalRoot = null;
                    var t = e.containerInfo;
                    Zd(e.current, 2, null, e, null, null),
                    Vu(),
                    t[Le] = null
                }
            }
            ,
            Tf.prototype.unstable_scheduleHydration = function(e) {
                if (e) {
                    var t = Te();
                    e = {
                        blockedOn: null,
                        target: e,
                        priority: t
                    };
                    for (var n = 0; n < yf.length && 0 !== t && t < yf[n].priority; n++)
                        ;
                    yf.splice(n, 0, e),
                    0 === n && wf(e)
                }
            }
            ;
            var Nf = l.version;
            if ("19.1.1" !== Nf)
                throw Error(a(527, Nf, "19.1.1"));
            R.findDOMNode = function(e) {
                var t = e._reactInternals;
                if (void 0 === t) {
                    if ("function" === typeof e.render)
                        throw Error(a(188));
                    throw e = Object.keys(e).join(","),
                    Error(a(268, e))
                }
                return e = function(e) {
                    var t = e.alternate;
                    if (!t) {
                        if (null === (t = s(e)))
                            throw Error(a(188));
                        return t !== e ? null : e
                    }
                    for (var n = e, r = t; ; ) {
                        var l = n.return;
                        if (null === l)
                            break;
                        var i = l.alternate;
                        if (null === i) {
                            if (null !== (r = l.return)) {
                                n = r;
                                continue
                            }
                            break
                        }
                        if (l.child === i.child) {
                            for (i = l.child; i; ) {
                                if (i === n)
                                    return c(l),
                                    e;
                                if (i === r)
                                    return c(l),
                                    t;
                                i = i.sibling
                            }
                            throw Error(a(188))
                        }
                        if (n.return !== r.return)
                            n = l,
                            r = i;
                        else {
                            for (var o = !1, u = l.child; u; ) {
                                if (u === n) {
                                    o = !0,
                                    n = l,
                                    r = i;
                                    break
                                }
                                if (u === r) {
                                    o = !0,
                                    r = l,
                                    n = i;
                                    break
                                }
                                u = u.sibling
                            }
                            if (!o) {
                                for (u = i.child; u; ) {
                                    if (u === n) {
                                        o = !0,
                                        n = i,
                                        r = l;
                                        break
                                    }
                                    if (u === r) {
                                        o = !0,
                                        r = i,
                                        n = l;
                                        break
                                    }
                                    u = u.sibling
                                }
                                if (!o)
                                    throw Error(a(189))
                            }
                        }
                        if (n.alternate !== r)
                            throw Error(a(190))
                    }
                    if (3 !== n.tag)
                        throw Error(a(188));
                    return n.stateNode.current === n ? e : t
                }(t),
                e = null === (e = null !== e ? d(e) : null) ? null : e.stateNode
            }
            ;
            var Mf = {
                bundleType: 0,
                version: "19.1.1",
                rendererPackageName: "react-dom",
                currentDispatcherRef: L,
                reconcilerVersion: "19.1.1"
            };
            if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
                var Wf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
                if (!Wf.isDisabled && Wf.supportsFiber)
                    try {
                        ce = Wf.inject(Mf),
                        de = Wf
                    } catch (Rf) {}
            }
            t.createRoot = function(e, t) {
                if (!o(e))
                    throw Error(a(299));
                var n = !1
                  , r = ""
                  , l = vo
                  , i = bo
                  , s = xo;
                return null !== t && void 0 !== t && (!0 === t.unstable_strictMode && (n = !0),
                void 0 !== t.identifierPrefix && (r = t.identifierPrefix),
                void 0 !== t.onUncaughtError && (l = t.onUncaughtError),
                void 0 !== t.onCaughtError && (i = t.onCaughtError),
                void 0 !== t.onRecoverableError && (s = t.onRecoverableError),
                void 0 !== t.unstable_transitionCallbacks && t.unstable_transitionCallbacks),
                t = Kd(e, 1, !1, null, 0, n, r, l, i, s, 0, null),
                e[Le] = t.current,
                Ic(e),
                new _f(t)
            }
            ,
            t.hydrateRoot = function(e, t, n) {
                if (!o(e))
                    throw Error(a(299));
                var r = !1
                  , l = ""
                  , i = vo
                  , s = bo
                  , u = xo
                  , c = null;
                return null !== n && void 0 !== n && (!0 === n.unstable_strictMode && (r = !0),
                void 0 !== n.identifierPrefix && (l = n.identifierPrefix),
                void 0 !== n.onUncaughtError && (i = n.onUncaughtError),
                void 0 !== n.onCaughtError && (s = n.onCaughtError),
                void 0 !== n.onRecoverableError && (u = n.onRecoverableError),
                void 0 !== n.unstable_transitionCallbacks && n.unstable_transitionCallbacks,
                void 0 !== n.formState && (c = n.formState)),
                (t = Kd(e, 1, !0, t, 0, r, l, i, s, u, 0, c)).context = Xd(null),
                n = t.current,
                (l = li(r = Pe(r = Lu()))).callback = null,
                ii(n, l, r),
                n = r,
                t.current.lanes = n,
                je(t, n),
                Sc(t),
                e[Le] = t.current,
                Ic(e),
                new Tf(t)
            }
            ,
            t.version = "19.1.1"
        }
        ,
        43: (e, t, n) => {
            e.exports = n(288)
        }
        ,
        288: (e, t) => {
            var n = Symbol.for("react.transitional.element")
              , r = Symbol.for("react.portal")
              , l = Symbol.for("react.fragment")
              , i = Symbol.for("react.strict_mode")
              , a = Symbol.for("react.profiler")
              , o = Symbol.for("react.consumer")
              , s = Symbol.for("react.context")
              , u = Symbol.for("react.forward_ref")
              , c = Symbol.for("react.suspense")
              , d = Symbol.for("react.memo")
              , f = Symbol.for("react.lazy")
              , p = Symbol.iterator;
            var h = {
                isMounted: function() {
                    return !1
                },
                enqueueForceUpdate: function() {},
                enqueueReplaceState: function() {},
                enqueueSetState: function() {}
            }
              , m = Object.assign
              , g = {};
            function y(e, t, n) {
                this.props = e,
                this.context = t,
                this.refs = g,
                this.updater = n || h
            }
            function v() {}
            function b(e, t, n) {
                this.props = e,
                this.context = t,
                this.refs = g,
                this.updater = n || h
            }
            y.prototype.isReactComponent = {},
            y.prototype.setState = function(e, t) {
                if ("object" !== typeof e && "function" !== typeof e && null != e)
                    throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }
            ,
            y.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }
            ,
            v.prototype = y.prototype;
            var x = b.prototype = new v;
            x.constructor = b,
            m(x, y.prototype),
            x.isPureReactComponent = !0;
            var w = Array.isArray
              , S = {
                H: null,
                A: null,
                T: null,
                S: null,
                V: null
            }
              , k = Object.prototype.hasOwnProperty;
            function C(e, t, r, l, i, a) {
                return r = a.ref,
                {
                    $$typeof: n,
                    type: e,
                    key: t,
                    ref: void 0 !== r ? r : null,
                    props: a
                }
            }
            function j(e) {
                return "object" === typeof e && null !== e && e.$$typeof === n
            }
            var E = /\/+/g;
            function z(e, t) {
                return "object" === typeof e && null !== e && null != e.key ? function(e) {
                    var t = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + e.replace(/[=:]/g, function(e) {
                        return t[e]
                    })
                }("" + e.key) : t.toString(36)
            }
            function P() {}
            function _(e, t, l, i, a) {
                var o = typeof e;
                "undefined" !== o && "boolean" !== o || (e = null);
                var s, u, c = !1;
                if (null === e)
                    c = !0;
                else
                    switch (o) {
                    case "bigint":
                    case "string":
                    case "number":
                        c = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                        case n:
                        case r:
                            c = !0;
                            break;
                        case f:
                            return _((c = e._init)(e._payload), t, l, i, a)
                        }
                    }
                if (c)
                    return a = a(e),
                    c = "" === i ? "." + z(e, 0) : i,
                    w(a) ? (l = "",
                    null != c && (l = c.replace(E, "$&/") + "/"),
                    _(a, t, l, "", function(e) {
                        return e
                    })) : null != a && (j(a) && (s = a,
                    u = l + (null == a.key || e && e.key === a.key ? "" : ("" + a.key).replace(E, "$&/") + "/") + c,
                    a = C(s.type, u, void 0, 0, 0, s.props)),
                    t.push(a)),
                    1;
                c = 0;
                var d, h = "" === i ? "." : i + ":";
                if (w(e))
                    for (var m = 0; m < e.length; m++)
                        c += _(i = e[m], t, l, o = h + z(i, m), a);
                else if ("function" === typeof (m = null === (d = e) || "object" !== typeof d ? null : "function" === typeof (d = p && d[p] || d["@@iterator"]) ? d : null))
                    for (e = m.call(e),
                    m = 0; !(i = e.next()).done; )
                        c += _(i = i.value, t, l, o = h + z(i, m++), a);
                else if ("object" === o) {
                    if ("function" === typeof e.then)
                        return _(function(e) {
                            switch (e.status) {
                            case "fulfilled":
                                return e.value;
                            case "rejected":
                                throw e.reason;
                            default:
                                switch ("string" === typeof e.status ? e.then(P, P) : (e.status = "pending",
                                e.then(function(t) {
                                    "pending" === e.status && (e.status = "fulfilled",
                                    e.value = t)
                                }, function(t) {
                                    "pending" === e.status && (e.status = "rejected",
                                    e.reason = t)
                                })),
                                e.status) {
                                case "fulfilled":
                                    return e.value;
                                case "rejected":
                                    throw e.reason
                                }
                            }
                            throw e
                        }(e), t, l, i, a);
                    throw t = String(e),
                    Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.")
                }
                return c
            }
            function T(e, t, n) {
                if (null == e)
                    return e;
                var r = []
                  , l = 0;
                return _(e, r, "", "", function(e) {
                    return t.call(n, e, l++)
                }),
                r
            }
            function N(e) {
                if (-1 === e._status) {
                    var t = e._result;
                    (t = t()).then(function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 1,
                        e._result = t)
                    }, function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 2,
                        e._result = t)
                    }),
                    -1 === e._status && (e._status = 0,
                    e._result = t)
                }
                if (1 === e._status)
                    return e._result.default;
                throw e._result
            }
            var M = "function" === typeof reportError ? reportError : function(e) {
                if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
                    var t = new window.ErrorEvent("error",{
                        bubbles: !0,
                        cancelable: !0,
                        message: "object" === typeof e && null !== e && "string" === typeof e.message ? String(e.message) : String(e),
                        error: e
                    });
                    if (!window.dispatchEvent(t))
                        return
                } else if ("object" === typeof process && "function" === typeof process.emit)
                    return void process.emit("uncaughtException", e);
                console.error(e)
            }
            ;
            function W() {}
            t.Children = {
                map: T,
                forEach: function(e, t, n) {
                    T(e, function() {
                        t.apply(this, arguments)
                    }, n)
                },
                count: function(e) {
                    var t = 0;
                    return T(e, function() {
                        t++
                    }),
                    t
                },
                toArray: function(e) {
                    return T(e, function(e) {
                        return e
                    }) || []
                },
                only: function(e) {
                    if (!j(e))
                        throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            },
            t.Component = y,
            t.Fragment = l,
            t.Profiler = a,
            t.PureComponent = b,
            t.StrictMode = i,
            t.Suspense = c,
            t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = S,
            t.__COMPILER_RUNTIME = {
                __proto__: null,
                c: function(e) {
                    return S.H.useMemoCache(e)
                }
            },
            t.cache = function(e) {
                return function() {
                    return e.apply(null, arguments)
                }
            }
            ,
            t.cloneElement = function(e, t, n) {
                if (null === e || void 0 === e)
                    throw Error("The argument must be a React element, but you passed " + e + ".");
                var r = m({}, e.props)
                  , l = e.key;
                if (null != t)
                    for (i in void 0 !== t.ref && void 0,
                    void 0 !== t.key && (l = "" + t.key),
                    t)
                        !k.call(t, i) || "key" === i || "__self" === i || "__source" === i || "ref" === i && void 0 === t.ref || (r[i] = t[i]);
                var i = arguments.length - 2;
                if (1 === i)
                    r.children = n;
                else if (1 < i) {
                    for (var a = Array(i), o = 0; o < i; o++)
                        a[o] = arguments[o + 2];
                    r.children = a
                }
                return C(e.type, l, void 0, 0, 0, r)
            }
            ,
            t.createContext = function(e) {
                return (e = {
                    $$typeof: s,
                    _currentValue: e,
                    _currentValue2: e,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null
                }).Provider = e,
                e.Consumer = {
                    $$typeof: o,
                    _context: e
                },
                e
            }
            ,
            t.createElement = function(e, t, n) {
                var r, l = {}, i = null;
                if (null != t)
                    for (r in void 0 !== t.key && (i = "" + t.key),
                    t)
                        k.call(t, r) && "key" !== r && "__self" !== r && "__source" !== r && (l[r] = t[r]);
                var a = arguments.length - 2;
                if (1 === a)
                    l.children = n;
                else if (1 < a) {
                    for (var o = Array(a), s = 0; s < a; s++)
                        o[s] = arguments[s + 2];
                    l.children = o
                }
                if (e && e.defaultProps)
                    for (r in a = e.defaultProps)
                        void 0 === l[r] && (l[r] = a[r]);
                return C(e, i, void 0, 0, 0, l)
            }
            ,
            t.createRef = function() {
                return {
                    current: null
                }
            }
            ,
            t.forwardRef = function(e) {
                return {
                    $$typeof: u,
                    render: e
                }
            }
            ,
            t.isValidElement = j,
            t.lazy = function(e) {
                return {
                    $$typeof: f,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: N
                }
            }
            ,
            t.memo = function(e, t) {
                return {
                    $$typeof: d,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }
            ,
            t.startTransition = function(e) {
                var t = S.T
                  , n = {};
                S.T = n;
                try {
                    var r = e()
                      , l = S.S;
                    null !== l && l(n, r),
                    "object" === typeof r && null !== r && "function" === typeof r.then && r.then(W, M)
                } catch (i) {
                    M(i)
                } finally {
                    S.T = t
                }
            }
            ,
            t.unstable_useCacheRefresh = function() {
                return S.H.useCacheRefresh()
            }
            ,
            t.use = function(e) {
                return S.H.use(e)
            }
            ,
            t.useActionState = function(e, t, n) {
                return S.H.useActionState(e, t, n)
            }
            ,
            t.useCallback = function(e, t) {
                return S.H.useCallback(e, t)
            }
            ,
            t.useContext = function(e) {
                return S.H.useContext(e)
            }
            ,
            t.useDebugValue = function() {}
            ,
            t.useDeferredValue = function(e, t) {
                return S.H.useDeferredValue(e, t)
            }
            ,
            t.useEffect = function(e, t, n) {
                var r = S.H;
                if ("function" === typeof n)
                    throw Error("useEffect CRUD overload is not enabled in this build of React.");
                return r.useEffect(e, t)
            }
            ,
            t.useId = function() {
                return S.H.useId()
            }
            ,
            t.useImperativeHandle = function(e, t, n) {
                return S.H.useImperativeHandle(e, t, n)
            }
            ,
            t.useInsertionEffect = function(e, t) {
                return S.H.useInsertionEffect(e, t)
            }
            ,
            t.useLayoutEffect = function(e, t) {
                return S.H.useLayoutEffect(e, t)
            }
            ,
            t.useMemo = function(e, t) {
                return S.H.useMemo(e, t)
            }
            ,
            t.useOptimistic = function(e, t) {
                return S.H.useOptimistic(e, t)
            }
            ,
            t.useReducer = function(e, t, n) {
                return S.H.useReducer(e, t, n)
            }
            ,
            t.useRef = function(e) {
                return S.H.useRef(e)
            }
            ,
            t.useState = function(e) {
                return S.H.useState(e)
            }
            ,
            t.useSyncExternalStore = function(e, t, n) {
                return S.H.useSyncExternalStore(e, t, n)
            }
            ,
            t.useTransition = function() {
                return S.H.useTransition()
            }
            ,
            t.version = "19.1.1"
        }
        ,
        391: (e, t, n) => {
            !function e() {
                if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)
                    try {
                        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                    } catch (t) {
                        console.error(t)
                    }
            }(),
            e.exports = n(4)
        }
        ,
        579: (e, t, n) => {
            e.exports = n(799)
        }
        ,
        672: (e, t, n) => {
            var r = n(43);
            function l(e) {
                var t = "https://react.dev/errors/" + e;
                if (1 < arguments.length) {
                    t += "?args[]=" + encodeURIComponent(arguments[1]);
                    for (var n = 2; n < arguments.length; n++)
                        t += "&args[]=" + encodeURIComponent(arguments[n])
                }
                return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
            }
            function i() {}
            var a = {
                d: {
                    f: i,
                    r: function() {
                        throw Error(l(522))
                    },
                    D: i,
                    C: i,
                    L: i,
                    m: i,
                    X: i,
                    S: i,
                    M: i
                },
                p: 0,
                findDOMNode: null
            }
              , o = Symbol.for("react.portal");
            var s = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
            function u(e, t) {
                return "font" === e ? "" : "string" === typeof t ? "use-credentials" === t ? t : "" : void 0
            }
            t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a,
            t.createPortal = function(e, t) {
                var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
                if (!t || 1 !== t.nodeType && 9 !== t.nodeType && 11 !== t.nodeType)
                    throw Error(l(299));
                return function(e, t, n) {
                    var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
                    return {
                        $$typeof: o,
                        key: null == r ? null : "" + r,
                        children: e,
                        containerInfo: t,
                        implementation: n
                    }
                }(e, t, null, n)
            }
            ,
            t.flushSync = function(e) {
                var t = s.T
                  , n = a.p;
                try {
                    if (s.T = null,
                    a.p = 2,
                    e)
                        return e()
                } finally {
                    s.T = t,
                    a.p = n,
                    a.d.f()
                }
            }
            ,
            t.preconnect = function(e, t) {
                "string" === typeof e && (t ? t = "string" === typeof (t = t.crossOrigin) ? "use-credentials" === t ? t : "" : void 0 : t = null,
                a.d.C(e, t))
            }
            ,
            t.prefetchDNS = function(e) {
                "string" === typeof e && a.d.D(e)
            }
            ,
            t.preinit = function(e, t) {
                if ("string" === typeof e && t && "string" === typeof t.as) {
                    var n = t.as
                      , r = u(n, t.crossOrigin)
                      , l = "string" === typeof t.integrity ? t.integrity : void 0
                      , i = "string" === typeof t.fetchPriority ? t.fetchPriority : void 0;
                    "style" === n ? a.d.S(e, "string" === typeof t.precedence ? t.precedence : void 0, {
                        crossOrigin: r,
                        integrity: l,
                        fetchPriority: i
                    }) : "script" === n && a.d.X(e, {
                        crossOrigin: r,
                        integrity: l,
                        fetchPriority: i,
                        nonce: "string" === typeof t.nonce ? t.nonce : void 0
                    })
                }
            }
            ,
            t.preinitModule = function(e, t) {
                if ("string" === typeof e)
                    if ("object" === typeof t && null !== t) {
                        if (null == t.as || "script" === t.as) {
                            var n = u(t.as, t.crossOrigin);
                            a.d.M(e, {
                                crossOrigin: n,
                                integrity: "string" === typeof t.integrity ? t.integrity : void 0,
                                nonce: "string" === typeof t.nonce ? t.nonce : void 0
                            })
                        }
                    } else
                        null == t && a.d.M(e)
            }
            ,
            t.preload = function(e, t) {
                if ("string" === typeof e && "object" === typeof t && null !== t && "string" === typeof t.as) {
                    var n = t.as
                      , r = u(n, t.crossOrigin);
                    a.d.L(e, n, {
                        crossOrigin: r,
                        integrity: "string" === typeof t.integrity ? t.integrity : void 0,
                        nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                        type: "string" === typeof t.type ? t.type : void 0,
                        fetchPriority: "string" === typeof t.fetchPriority ? t.fetchPriority : void 0,
                        referrerPolicy: "string" === typeof t.referrerPolicy ? t.referrerPolicy : void 0,
                        imageSrcSet: "string" === typeof t.imageSrcSet ? t.imageSrcSet : void 0,
                        imageSizes: "string" === typeof t.imageSizes ? t.imageSizes : void 0,
                        media: "string" === typeof t.media ? t.media : void 0
                    })
                }
            }
            ,
            t.preloadModule = function(e, t) {
                if ("string" === typeof e)
                    if (t) {
                        var n = u(t.as, t.crossOrigin);
                        a.d.m(e, {
                            as: "string" === typeof t.as && "script" !== t.as ? t.as : void 0,
                            crossOrigin: n,
                            integrity: "string" === typeof t.integrity ? t.integrity : void 0
                        })
                    } else
                        a.d.m(e)
            }
            ,
            t.requestFormReset = function(e) {
                a.d.r(e)
            }
            ,
            t.unstable_batchedUpdates = function(e, t) {
                return e(t)
            }
            ,
            t.useFormState = function(e, t, n) {
                return s.H.useFormState(e, t, n)
            }
            ,
            t.useFormStatus = function() {
                return s.H.useHostTransitionStatus()
            }
            ,
            t.version = "19.1.1"
        }
        ,
        799: (e, t) => {
            var n = Symbol.for("react.transitional.element");
            function r(e, t, r) {
                var l = null;
                if (void 0 !== r && (l = "" + r),
                void 0 !== t.key && (l = "" + t.key),
                "key"in t)
                    for (var i in r = {},
                    t)
                        "key" !== i && (r[i] = t[i]);
                else
                    r = t;
                return t = r.ref,
                {
                    $$typeof: n,
                    type: e,
                    key: l,
                    ref: void 0 !== t ? t : null,
                    props: r
                }
            }
            Symbol.for("react.fragment"),
            t.jsx = r,
            t.jsxs = r
        }
        ,
        853: (e, t, n) => {
            e.exports = n(896)
        }
        ,
        896: (e, t) => {
            function n(e, t) {
                var n = e.length;
                e.push(t);
                e: for (; 0 < n; ) {
                    var r = n - 1 >>> 1
                      , l = e[r];
                    if (!(0 < i(l, t)))
                        break e;
                    e[r] = t,
                    e[n] = l,
                    n = r
                }
            }
            function r(e) {
                return 0 === e.length ? null : e[0]
            }
            function l(e) {
                if (0 === e.length)
                    return null;
                var t = e[0]
                  , n = e.pop();
                if (n !== t) {
                    e[0] = n;
                    e: for (var r = 0, l = e.length, a = l >>> 1; r < a; ) {
                        var o = 2 * (r + 1) - 1
                          , s = e[o]
                          , u = o + 1
                          , c = e[u];
                        if (0 > i(s, n))
                            u < l && 0 > i(c, s) ? (e[r] = c,
                            e[u] = n,
                            r = u) : (e[r] = s,
                            e[o] = n,
                            r = o);
                        else {
                            if (!(u < l && 0 > i(c, n)))
                                break e;
                            e[r] = c,
                            e[u] = n,
                            r = u
                        }
                    }
                }
                return t
            }
            function i(e, t) {
                var n = e.sortIndex - t.sortIndex;
                return 0 !== n ? n : e.id - t.id
            }
            if (t.unstable_now = void 0,
            "object" === typeof performance && "function" === typeof performance.now) {
                var a = performance;
                t.unstable_now = function() {
                    return a.now()
                }
            } else {
                var o = Date
                  , s = o.now();
                t.unstable_now = function() {
                    return o.now() - s
                }
            }
            var u = []
              , c = []
              , d = 1
              , f = null
              , p = 3
              , h = !1
              , m = !1
              , g = !1
              , y = !1
              , v = "function" === typeof setTimeout ? setTimeout : null
              , b = "function" === typeof clearTimeout ? clearTimeout : null
              , x = "undefined" !== typeof setImmediate ? setImmediate : null;
            function w(e) {
                for (var t = r(c); null !== t; ) {
                    if (null === t.callback)
                        l(c);
                    else {
                        if (!(t.startTime <= e))
                            break;
                        l(c),
                        t.sortIndex = t.expirationTime,
                        n(u, t)
                    }
                    t = r(c)
                }
            }
            function S(e) {
                if (g = !1,
                w(e),
                !m)
                    if (null !== r(u))
                        m = !0,
                        C || (C = !0,
                        k());
                    else {
                        var t = r(c);
                        null !== t && M(S, t.startTime - e)
                    }
            }
            var k, C = !1, j = -1, E = 5, z = -1;
            function P() {
                return !!y || !(t.unstable_now() - z < E)
            }
            function _() {
                if (y = !1,
                C) {
                    var e = t.unstable_now();
                    z = e;
                    var n = !0;
                    try {
                        e: {
                            m = !1,
                            g && (g = !1,
                            b(j),
                            j = -1),
                            h = !0;
                            var i = p;
                            try {
                                t: {
                                    for (w(e),
                                    f = r(u); null !== f && !(f.expirationTime > e && P()); ) {
                                        var a = f.callback;
                                        if ("function" === typeof a) {
                                            f.callback = null,
                                            p = f.priorityLevel;
                                            var o = a(f.expirationTime <= e);
                                            if (e = t.unstable_now(),
                                            "function" === typeof o) {
                                                f.callback = o,
                                                w(e),
                                                n = !0;
                                                break t
                                            }
                                            f === r(u) && l(u),
                                            w(e)
                                        } else
                                            l(u);
                                        f = r(u)
                                    }
                                    if (null !== f)
                                        n = !0;
                                    else {
                                        var s = r(c);
                                        null !== s && M(S, s.startTime - e),
                                        n = !1
                                    }
                                }
                                break e
                            } finally {
                                f = null,
                                p = i,
                                h = !1
                            }
                            n = void 0
                        }
                    } finally {
                        n ? k() : C = !1
                    }
                }
            }
            if ("function" === typeof x)
                k = function() {
                    x(_)
                }
                ;
            else if ("undefined" !== typeof MessageChannel) {
                var T = new MessageChannel
                  , N = T.port2;
                T.port1.onmessage = _,
                k = function() {
                    N.postMessage(null)
                }
            } else
                k = function() {
                    v(_, 0)
                }
                ;
            function M(e, n) {
                j = v(function() {
                    e(t.unstable_now())
                }, n)
            }
            t.unstable_IdlePriority = 5,
            t.unstable_ImmediatePriority = 1,
            t.unstable_LowPriority = 4,
            t.unstable_NormalPriority = 3,
            t.unstable_Profiling = null,
            t.unstable_UserBlockingPriority = 2,
            t.unstable_cancelCallback = function(e) {
                e.callback = null
            }
            ,
            t.unstable_forceFrameRate = function(e) {
                0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : E = 0 < e ? Math.floor(1e3 / e) : 5
            }
            ,
            t.unstable_getCurrentPriorityLevel = function() {
                return p
            }
            ,
            t.unstable_next = function(e) {
                switch (p) {
                case 1:
                case 2:
                case 3:
                    var t = 3;
                    break;
                default:
                    t = p
                }
                var n = p;
                p = t;
                try {
                    return e()
                } finally {
                    p = n
                }
            }
            ,
            t.unstable_requestPaint = function() {
                y = !0
            }
            ,
            t.unstable_runWithPriority = function(e, t) {
                switch (e) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    e = 3
                }
                var n = p;
                p = e;
                try {
                    return t()
                } finally {
                    p = n
                }
            }
            ,
            t.unstable_scheduleCallback = function(e, l, i) {
                var a = t.unstable_now();
                switch ("object" === typeof i && null !== i ? i = "number" === typeof (i = i.delay) && 0 < i ? a + i : a : i = a,
                e) {
                case 1:
                    var o = -1;
                    break;
                case 2:
                    o = 250;
                    break;
                case 5:
                    o = 1073741823;
                    break;
                case 4:
                    o = 1e4;
                    break;
                default:
                    o = 5e3
                }
                return e = {
                    id: d++,
                    callback: l,
                    priorityLevel: e,
                    startTime: i,
                    expirationTime: o = i + o,
                    sortIndex: -1
                },
                i > a ? (e.sortIndex = i,
                n(c, e),
                null === r(u) && e === r(c) && (g ? (b(j),
                j = -1) : g = !0,
                M(S, i - a))) : (e.sortIndex = o,
                n(u, e),
                m || h || (m = !0,
                C || (C = !0,
                k()))),
                e
            }
            ,
            t.unstable_shouldYield = P,
            t.unstable_wrapCallback = function(e) {
                var t = p;
                return function() {
                    var n = p;
                    p = t;
                    try {
                        return e.apply(this, arguments)
                    } finally {
                        p = n
                    }
                }
            }
        }
        ,
        950: (e, t, n) => {
            !function e() {
                if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)
                    try {
                        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                    } catch (t) {
                        console.error(t)
                    }
            }(),
            e.exports = n(672)
        }
    }
      , t = {};
    function n(r) {
        var l = t[r];
        if (void 0 !== l)
            return l.exports;
        var i = t[r] = {
            exports: {}
        };
        return e[r](i, i.exports, n),
        i.exports
    }
    n.m = e,
    n.d = (e, t) => {
        for (var r in t)
            n.o(t, r) && !n.o(e, r) && Object.defineProperty(e, r, {
                enumerable: !0,
                get: t[r]
            })
    }
    ,
    n.f = {},
    n.e = e => Promise.all(Object.keys(n.f).reduce( (t, r) => (n.f[r](e, t),
    t), [])),
    n.u = e => "static/js/" + e + ".5a23b36c.chunk.js",
    n.miniCssF = e => {}
    ,
    n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t),
    ( () => {
        var e = {}
          , t = "sbics-dashboard:";
        n.l = (r, l, i, a) => {
            if (e[r])
                e[r].push(l);
            else {
                var o, s;
                if (void 0 !== i)
                    for (var u = document.getElementsByTagName("script"), c = 0; c < u.length; c++) {
                        var d = u[c];
                        if (d.getAttribute("src") == r || d.getAttribute("data-webpack") == t + i) {
                            o = d;
                            break
                        }
                    }
                o || (s = !0,
                (o = document.createElement("script")).charset = "utf-8",
                o.timeout = 120,
                n.nc && o.setAttribute("nonce", n.nc),
                o.setAttribute("data-webpack", t + i),
                o.src = r),
                e[r] = [l];
                var f = (t, n) => {
                    o.onerror = o.onload = null,
                    clearTimeout(p);
                    var l = e[r];
                    if (delete e[r],
                    o.parentNode && o.parentNode.removeChild(o),
                    l && l.forEach(e => e(n)),
                    t)
                        return t(n)
                }
                  , p = setTimeout(f.bind(null, void 0, {
                    type: "timeout",
                    target: o
                }), 12e4);
                o.onerror = f.bind(null, o.onerror),
                o.onload = f.bind(null, o.onload),
                s && document.head.appendChild(o)
            }
        }
    }
    )(),
    n.r = e => {
        "undefined" !== typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
            value: "Module"
        }),
        Object.defineProperty(e, "__esModule", {
            value: !0
        })
    }
    ,
    n.p = "/",
    ( () => {
        var e = {
            792: 0
        };
        n.f.j = (t, r) => {
            var l = n.o(e, t) ? e[t] : void 0;
            if (0 !== l)
                if (l)
                    r.push(l[2]);
                else {
                    var i = new Promise( (n, r) => l = e[t] = [n, r]);
                    r.push(l[2] = i);
                    var a = n.p + n.u(t)
                      , o = new Error;
                    n.l(a, r => {
                        if (n.o(e, t) && (0 !== (l = e[t]) && (e[t] = void 0),
                        l)) {
                            var i = r && ("load" === r.type ? "missing" : r.type)
                              , a = r && r.target && r.target.src;
                            o.message = "Loading chunk " + t + " failed.\n(" + i + ": " + a + ")",
                            o.name = "ChunkLoadError",
                            o.type = i,
                            o.request = a,
                            l[1](o)
                        }
                    }
                    , "chunk-" + t, t)
                }
        }
        ;
        var t = (t, r) => {
            var l, i, a = r[0], o = r[1], s = r[2], u = 0;
            if (a.some(t => 0 !== e[t])) {
                for (l in o)
                    n.o(o, l) && (n.m[l] = o[l]);
                if (s)
                    s(n)
            }
            for (t && t(r); u < a.length; u++)
                i = a[u],
                n.o(e, i) && e[i] && e[i][0](),
                e[i] = 0
        }
          , r = self.webpackChunksbics_dashboard = self.webpackChunksbics_dashboard || [];
        r.forEach(t.bind(null, 0)),
        r.push = t.bind(null, r.push.bind(r))
    }
    )();
    var r = n(43)
      , l = n(391);
    function i(e) {
        return i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
            return typeof e
        }
        : function(e) {
            return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
        }
        ,
        i(e)
    }
    function a(e) {
        var t = function(e, t) {
            if ("object" != i(e) || !e)
                return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 !== n) {
                var r = n.call(e, t || "default");
                if ("object" != i(r))
                    return r;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return ("string" === t ? String : Number)(e)
        }(e, "string");
        return "symbol" == i(t) ? t : t + ""
    }
    function o(e, t, n) {
        return (t = a(t))in e ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
        }) : e[t] = n,
        e
    }
    function s(e, t) {
        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            t && (r = r.filter(function(t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable
            })),
            n.push.apply(n, r)
        }
        return n
    }
    function u(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = null != arguments[t] ? arguments[t] : {};
            t % 2 ? s(Object(n), !0).forEach(function(t) {
                o(e, t, n[t])
            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach(function(t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
            })
        }
        return e
    }
    function c(e, t) {
        if (null == e)
            return {};
        var n, r, l = function(e, t) {
            if (null == e)
                return {};
            var n = {};
            for (var r in e)
                if ({}.hasOwnProperty.call(e, r)) {
                    if (-1 !== t.indexOf(r))
                        continue;
                    n[r] = e[r]
                }
            return n
        }(e, t);
        if (Object.getOwnPropertySymbols) {
            var i = Object.getOwnPropertySymbols(e);
            for (r = 0; r < i.length; r++)
                n = i[r],
                -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (l[n] = e[n])
        }
        return l
    }
    const d = e => {
        const t = (e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()))(e);
        return t.charAt(0).toUpperCase() + t.slice(1)
    }
      , f = function() {
        for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++)
            t[n] = arguments[n];
        return t.filter( (e, t, n) => Boolean(e) && "" !== e.trim() && n.indexOf(e) === t).join(" ").trim()
    };
    var p = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    const h = ["color", "size", "strokeWidth", "absoluteStrokeWidth", "className", "children", "iconNode"]
      , m = (0,
    r.forwardRef)( (e, t) => {
        let {color: n="currentColor", size: l=24, strokeWidth: i=2, absoluteStrokeWidth: a, className: o="", children: s, iconNode: d} = e
          , m = c(e, h);
        return (0,
        r.createElement)("svg", u(u(u({
            ref: t
        }, p), {}, {
            width: l,
            height: l,
            stroke: n,
            strokeWidth: a ? 24 * Number(i) / Number(l) : i,
            className: f("lucide", o)
        }, !s && !(e => {
            for (const t in e)
                if (t.startsWith("aria-") || "role" === t || "title" === t)
                    return !0
        }
        )(m) && {
            "aria-hidden": "true"
        }), m), [...d.map(e => {
            let[t,n] = e;
            return (0,
            r.createElement)(t, n)
        }
        ), ...Array.isArray(s) ? s : [s]])
    }
    )
      , g = ["className"]
      , y = (e, t) => {
        const n = (0,
        r.forwardRef)( (n, l) => {
            let {className: i} = n
              , a = c(n, g);
            return (0,
            r.createElement)(m, u({
                ref: l,
                iconNode: t,
                className: f("lucide-".concat((o = d(e),
                o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase())), "lucide-".concat(e), i)
            }, a));
            var o
        }
        );
        return n.displayName = d(e),
        n
    }
      , v = y("refresh-cw", [["path", {
        d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
        key: "v9h5vc"
    }], ["path", {
        d: "M21 3v5h-5",
        key: "1q7to0"
    }], ["path", {
        d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
        key: "3uifl3"
    }], ["path", {
        d: "M8 16H3v5",
        key: "1cv678"
    }]])
      , b = y("wifi-off", [["path", {
        d: "M12 20h.01",
        key: "zekei9"
    }], ["path", {
        d: "M8.5 16.429a5 5 0 0 1 7 0",
        key: "1bycff"
    }], ["path", {
        d: "M5 12.859a10 10 0 0 1 5.17-2.69",
        key: "1dl1wf"
    }], ["path", {
        d: "M19 12.859a10 10 0 0 0-2.007-1.523",
        key: "4k23kn"
    }], ["path", {
        d: "M2 8.82a15 15 0 0 1 4.177-2.643",
        key: "1grhjp"
    }], ["path", {
        d: "M22 8.82a15 15 0 0 0-11.288-3.764",
        key: "z3jwby"
    }], ["path", {
        d: "m2 2 20 20",
        key: "1ooewy"
    }]])
      , x = y("zap", [["path", {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db"
    }]])
      , w = y("wifi", [["path", {
        d: "M12 20h.01",
        key: "zekei9"
    }], ["path", {
        d: "M2 8.82a15 15 0 0 1 20 0",
        key: "dnpr2z"
    }], ["path", {
        d: "M5 12.859a10 10 0 0 1 14 0",
        key: "1x1e6c"
    }], ["path", {
        d: "M8.5 16.429a5 5 0 0 1 7 0",
        key: "1bycff"
    }]])
      , S = y("shield", [["path", {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
    }]])
      , k = y("triangle-alert", [["path", {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
    }], ["path", {
        d: "M12 9v4",
        key: "juzpu7"
    }], ["path", {
        d: "M12 17h.01",
        key: "p32p05"
    }]])
      , C = y("thermometer", [["path", {
        d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",
        key: "17jzev"
    }]])
      , j = y("droplets", [["path", {
        d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
        key: "1ptgy4"
    }], ["path", {
        d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
        key: "1sl1rz"
    }]])
      , E = y("sun", [["circle", {
        cx: "12",
        cy: "12",
        r: "4",
        key: "4exip2"
    }], ["path", {
        d: "M12 2v2",
        key: "tus03m"
    }], ["path", {
        d: "M12 20v2",
        key: "1lh1kg"
    }], ["path", {
        d: "m4.93 4.93 1.41 1.41",
        key: "149t6j"
    }], ["path", {
        d: "m17.66 17.66 1.41 1.41",
        key: "ptbguv"
    }], ["path", {
        d: "M2 12h2",
        key: "1t8f8n"
    }], ["path", {
        d: "M20 12h2",
        key: "1q8mjw"
    }], ["path", {
        d: "m6.34 17.66-1.41 1.41",
        key: "1m8zz5"
    }], ["path", {
        d: "m19.07 4.93-1.41 1.41",
        key: "1shlcs"
    }]])
      , z = y("wind", [["path", {
        d: "M12.8 19.6A2 2 0 1 0 14 16H2",
        key: "148xed"
    }], ["path", {
        d: "M17.5 8a2.5 2.5 0 1 1 2 4H2",
        key: "1u4tom"
    }], ["path", {
        d: "M9.8 4.4A2 2 0 1 1 11 8H2",
        key: "75valh"
    }]])
      , P = y("car", [["path", {
        d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
        key: "5owen"
    }], ["circle", {
        cx: "7",
        cy: "17",
        r: "2",
        key: "u2ysq9"
    }], ["path", {
        d: "M9 17h6",
        key: "r8uit2"
    }], ["circle", {
        cx: "17",
        cy: "17",
        r: "2",
        key: "axvx0g"
    }]])
      , _ = y("rotate-ccw", [["path", {
        d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
        key: "1357e3"
    }], ["path", {
        d: "M3 3v5h5",
        key: "1xhq8a"
    }]])
      , T = y("battery", [["path", {
        d: "M 22 14 L 22 10",
        key: "nqc4tb"
    }], ["rect", {
        x: "2",
        y: "6",
        width: "16",
        height: "12",
        rx: "2",
        key: "13zb55"
    }]])
      , N = y("trending-up", [["path", {
        d: "M16 7h6v6",
        key: "box55l"
    }], ["path", {
        d: "m22 7-8.5 8.5-5-5L2 17",
        key: "1t1m79"
    }]])
      , M = y("chart-column", [["path", {
        d: "M3 3v16a2 2 0 0 0 2 2h16",
        key: "c24i48"
    }], ["path", {
        d: "M18 17V9",
        key: "2bz60n"
    }], ["path", {
        d: "M13 17V5",
        key: "1frdt8"
    }], ["path", {
        d: "M8 17v-3",
        key: "17ska0"
    }]])
      , W = y("database", [["ellipse", {
        cx: "12",
        cy: "5",
        rx: "9",
        ry: "3",
        key: "msslwz"
    }], ["path", {
        d: "M3 5V19A9 3 0 0 0 21 19V5",
        key: "1wlel7"
    }], ["path", {
        d: "M3 12A9 3 0 0 0 21 12",
        key: "mv7ke4"
    }]])
      , L = y("cpu", [["path", {
        d: "M12 20v2",
        key: "1lh1kg"
    }], ["path", {
        d: "M12 2v2",
        key: "tus03m"
    }], ["path", {
        d: "M17 20v2",
        key: "1rnc9c"
    }], ["path", {
        d: "M17 2v2",
        key: "11trls"
    }], ["path", {
        d: "M2 12h2",
        key: "1t8f8n"
    }], ["path", {
        d: "M2 17h2",
        key: "7oei6x"
    }], ["path", {
        d: "M2 7h2",
        key: "asdhe0"
    }], ["path", {
        d: "M20 12h2",
        key: "1q8mjw"
    }], ["path", {
        d: "M20 17h2",
        key: "1fpfkl"
    }], ["path", {
        d: "M20 7h2",
        key: "1o8tra"
    }], ["path", {
        d: "M7 20v2",
        key: "4gnj0m"
    }], ["path", {
        d: "M7 2v2",
        key: "1i4yhu"
    }], ["rect", {
        x: "4",
        y: "4",
        width: "16",
        height: "16",
        rx: "2",
        key: "1vbyd7"
    }], ["rect", {
        x: "8",
        y: "8",
        width: "8",
        height: "8",
        rx: "1",
        key: "z9xiuo"
    }]])
      , R = y("clock", [["path", {
        d: "M12 6v6l4 2",
        key: "mmk7yg"
    }], ["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }]])
      , O = y("target", [["circle", {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay"
    }], ["circle", {
        cx: "12",
        cy: "12",
        r: "6",
        key: "1vlfrh"
    }], ["circle", {
        cx: "12",
        cy: "12",
        r: "2",
        key: "1c9p78"
    }]])
      , A = y("wrench", [["path", {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
        key: "1ngwbx"
    }]]);
    var D = n(579);
    const F = (e, t) => {
        const n = (new Date).getHours()
          , r = (new Date).getMonth()
          , l = (new Date).getDay()
          , i = [.4, .35, .3, .25, .3, .45, .6, .8, .9, 1, 1.1, 1.15, 1.2, 1.25, 1.15, 1, .95, .9, .85, .8, .75, .7, .6, .5]
          , a = 25 + 30 * i[n]
          , o = [1.3, 1.25, 1.1, .9, .8, .75, .7, .75, .85, 1, 1.15, 1.25][r]
          , s = 0 === l || 6 === l
          , u = n >= 8 && n <= 18
          , c = s ? u ? .7 : .6 : u ? 1.3 : .8
          , d = e.solarVoltage || 0
          , f = e.windVoltage || 0
          , p = e.temperature || 25
          , h = 8 * d + 6 * f
          , m = h > 20 ? 1.15 : h > 10 ? 1.05 : .95
          , g = p > 30 ? 1.25 : p > 25 ? 1.05 : p > 15 ? 1 : p > 5 ? 1.15 : 1.35
          , y = ((e.humidity || 50) > 80 ? 1.1 : 1) * (f > .15 ? .95 : 1)
          , v = 1 === e.vehicleOccupied ? 1.3 : 1
          , b = t.length > 0 ? t.slice(-24).reduce( (e, t) => e + (t.prediction || 30), 0) / Math.min(24, t.length) : 30
          , x = a * o * c * m * g * y * v * Math.min(1.2, Math.max(.8, b / 30))
          , w = Math.abs(x - b) / x
          , S = Math.max(75, Math.min(98, 95 - 100 * w))
          , k = [9, 10, 11, 18, 19, 20]
          , C = k.includes(n) ? 1.4 : 1.2
          , j = [];
        for (let _ = 1; _ <= 24; _++) {
            const e = (25 + 30 * i[(n + _) % 24]) * o * g;
            j.push(e)
        }
        const E = j.reduce( (e, t) => e + t, 0)
          , z = t.length >= 3 ? t.slice(-3).reduce( (e, t) => e + (t.prediction || 30), 0) / 3 - t.slice(-6, -3).reduce( (e, t) => e + (t.prediction || 30), 0) / 3 : 0
          , P = z > 2 ? "increasing" : z < -2 ? "decreasing" : "stable";
        return {
            nextHourDemand: Math.max(10, Math.round(10 * x) / 10),
            next24HourDemand: Math.max(240, Math.round(E)),
            peakDemand: Math.max(35, Math.round(x * C)),
            confidence: Math.round(10 * S) / 10,
            trend: P,
            seasonalImpact: o > 1.1 ? "high" : o < .9 ? "low" : "medium",
            weekdayImpact: s ? "weekend_pattern" : u ? "business_hours" : "off_hours",
            temperatureImpact: g > 1.2 ? "high" : g < .9 ? "low" : "normal",
            renewableInfluence: m > 1.1 ? "positive" : "neutral",
            vehicleImpact: v > 1.1 ? "charging_active" : "no_charging",
            uncertainty: Math.round(100 * w),
            predictedPeakTime: k[Math.floor(Math.random() * k.length)],
            demandCategory: x > 45 ? "high" : x > 30 ? "medium" : "low"
        }
    }
      , I = (e, t) => {
        const n = e.solarVoltage || 0
          , r = e.windVoltage || 0
          , l = e.vehicleOccupied || 0
          , i = e.relayState || 0
          , a = e.temperature || 25
          , o = 8 * n
          , s = 6 * r
          , u = o + s
          , c = 1 === l && 1 === i ? 15 : 0
          , d = t - c + c
          , f = u - d
          , p = a > 35 ? .85 : a < 10 ? .9 : .95
          , h = a > 40 ? 15 : 25
          , m = a > 40 ? 10 : 20;
        let g = 0
          , y = 0;
        if (f > 0)
            g = Math.min(.8 * f, h, 70);
        else if (f < -5) {
            const e = Math.abs(f);
            y = Math.min(e, m, 67.5)
        }
        const v = f - g;
        let b = 0;
        if (v > 5) {
            const e = .85;
            b = Math.min(.6 * v, 15) / 6 * e,
            b = Math.min(b, 8)
        }
        const x = u - d + y - g
          , w = Math.max(0, -x)
          , S = Math.max(0, x)
          , k = d + g + 6 * b
          , C = u + y
          , j = C > 0 ? Math.min(100, k / C * 100) : 0
          , E = Math.min(u, d)
          , z = d > 0 ? E / d * 100 : 0
          , P = k / 100 * 100
          , _ = .5 * E - .5 * w
          , T = .15 * E - .15 * w + .08 * S;
        let N = "System operating optimally"
          , M = "normal";
        return 1 === l && u < c ? (N = "Vehicle charging from grid - Consider scheduling during peak solar hours",
        M = "medium") : w > 15 ? (N = "High grid dependency - Optimize renewable generation timing",
        M = "medium") : a > 40 ? (N = "High temperature affecting system - Activate enhanced cooling",
        M = "high") : j > 95 && (N = "Excellent performance - System running at peak efficiency",
        M = "low"),
        {
            efficiency: Math.round(10 * j) / 10,
            renewableUsage: Math.round(10 * E) / 10,
            renewableRatio: Math.round(10 * z) / 10,
            gridUsage: Math.round(10 * w) / 10,
            gridFeedIn: Math.round(10 * S) / 10,
            batteryCharging: Math.round(10 * g) / 10,
            batteryDischarging: Math.round(10 * y) / 10,
            hydrogenGeneration: Math.round(100 * b) / 100,
            vehicleChargingDemand: Math.round(10 * c) / 10,
            systemLoad: Math.round(P),
            carbonSaved: Math.round(10 * _) / 10,
            costSaving: T.toFixed(2),
            recommendation: N,
            priority: M,
            action: g > 0 ? "charging" : y > 0 ? "discharging" : "idle",
            batteryEfficiency: Math.round(100 * p),
            electrolyzerEfficiency: 85,
            optimalSourceMix: {
                solar: Math.round(o / Math.max(u, 1) * 100),
                wind: Math.round(s / Math.max(u, 1) * 100)
            },
            loadBalancing: {
                currentLoad: Math.round(P),
                optimalLoad: 75,
                loadShiftingPotential: P > 85 ? "high" : P < 50 ? "low" : "medium"
            }
        }
    }
      , V = e => {
        const t = e.temperature || 25
          , n = e.vehicleOccupied || 0
          , r = e.relayState || 0
          , l = e.solarVoltage || 0
          , i = e.windVoltage || 0
          , a = 1 === n && 1 === r ? .9 : 1
          , o = Math.abs(l - .15) + Math.abs(i - .1)
          , s = o > .2 ? .95 : 1;
        let u = 100
          , c = []
          , d = 1;
        t > 50 ? (d = .4,
        c.push("Critical overheating damage")) : t > 45 ? (d = .6,
        c.push("High temperature stress")) : t > 35 ? (d = .8,
        c.push("Elevated temperature operation")) : t < 0 ? (d = .5,
        c.push("Freeze damage risk")) : t < 5 ? (d = .75,
        c.push("Cold temperature impact")) : t >= 15 && t <= 25 && (d = 1.05),
        u *= d * a * s,
        1 === n && 0 === r ? c.push("Vehicle connected but not charging - Check relay system") : 0 === n && 1 === r && c.push("Relay active without vehicle - System anomaly detected");
        const f = l + i;
        f < .1 ? c.push("Low renewable generation - Increased grid dependency") : f > .4 && (d *= 1.02);
        const p = Math.max(0, Math.min(100, u));
        let h = "Excellent"
          , m = "success"
          , g = "6 months";
        p < 30 ? (h = "Critical",
        m = "danger",
        g = "Immediate",
        c.push("Battery replacement required")) : p < 50 ? (h = "Poor",
        m = "danger",
        g = "1 month",
        c.push("Significant capacity loss")) : p < 70 ? (h = "Fair",
        m = "warning",
        g = "2 months") : p < 85 && (h = "Good",
        g = "4 months");
        let y = [];
        return t > 35 && y.push("Implement active cooling system"),
        1 === n && 0 === r && y.push("Check vehicle charging relay system"),
        f < .1 && y.push("Monitor renewable generation systems"),
        o > .3 && y.push("Stabilize renewable energy output"),
        0 === y.length && y.push("Continue current maintenance practices"),
        {
            health: Math.round(p),
            status: h,
            alertLevel: m,
            estimatedLife: Math.round(p / 100 * 8 * 12) / 12,
            maintenanceSchedule: g,
            optimalChargeRange: [20, 80],
            degradationRate: Math.round((100 - p) / 1e3 * 1e3) / 1e3,
            capacityRetention: Math.round(p),
            thermalStress: t > 35 ? "high" : t < 10 ? "low" : "normal",
            chargingStress: a < 1 ? "high" : "normal",
            renewableStress: s < 1 ? "high" : "normal",
            riskFactors: c,
            recommendations: y,
            temperatureOptimal: t >= 15 && t <= 25,
            chargingSystemHealthy: !(1 === n && 0 === r) && !(0 === n && 1 === r),
            renewableStable: o < .2,
            recommendation: p > 80 ? "Battery system in excellent condition" : p > 60 ? "Monitor charging patterns and environmental conditions" : p > 40 ? "Schedule comprehensive system check" : "Plan for battery system maintenance soon"
        }
    }
      , H = e => {
        const t = e.temperature || 25
          , n = e.humidity || 50
          , r = (e.solarVoltage || 0) + (e.windVoltage || 0)
          , l = 14 * r
          , i = Math.min(100, Math.max(0, l / 50 * 100 * (n > 40 ? 1 : .8) * (t > 15 && t < 35 ? 1 : .9)))
          , a = t > 5 && t < 40 ? 95 : 80
          , o = t > 60 ? "overheating" : t < 5 ? "suboptimal" : n < 30 ? "dry_conditions" : "optimal"
          , s = i / 100 * 5
          , u = Math.round(60 * s * 8);
        return {
            productionEfficiency: Math.round(i),
            storageEfficiency: Math.round(a),
            backupCapacity: Math.max(12, u),
            systemHealth: o,
            electrolyzerStatus: r > .1 ? "active" : "standby",
            purificationLevel: n > 60 ? "high" : n > 40 ? "medium" : "low",
            pressureStatus: "optimal" === o ? "normal" : "monitoring",
            productionRate: Math.round(100 * s) / 100,
            optimalConditions: t >= 15 && t <= 35 && n >= 40,
            recommendation: "optimal" === o ? "System operating optimally" : "overheating" === o ? "Reduce system load and activate cooling" : "suboptimal" === o ? "Monitor temperature conditions" : "Monitor humidity levels for optimal production"
        }
    }
      , U = e => {
        const t = e.temperature || 25
          , n = e.humidity || 50
          , r = e.vehicleOccupied || 0
          , l = e.relayState || 0
          , i = e.solarVoltage || 0
          , a = e.windVoltage || 0
          , o = [];
        let s = "low";
        t > 50 ? (o.push({
            type: "critical",
            message: "Critical temperature: ".concat(t, "\xb0C - Emergency cooling required")
        }),
        s = "critical") : t > 45 ? (o.push({
            type: "warning",
            message: "High temperature: ".concat(t, "\xb0C - Enhanced monitoring active")
        }),
        "low" === s && (s = "medium")) : t < -10 && (o.push({
            type: "warning",
            message: "Extreme cold: ".concat(t, "\xb0C - Freeze protection active")
        }),
        "low" === s && (s = "medium")),
        1 === r && 0 === l ? (o.push({
            type: "warning",
            message: "Vehicle connected but relay inactive - Check charging system"
        }),
        "low" === s && (s = "medium")) : 0 === r && 1 === l && (o.push({
            type: "critical",
            message: "Relay active without vehicle - Potential electrical hazard"
        }),
        s = "critical");
        const u = i + a;
        u > .5 ? o.push({
            type: "info",
            message: "High renewable generation - All systems nominal"
        }) : u < .05 && (o.push({
            type: "warning",
            message: "Low renewable generation - Grid dependency high"
        }),
        "low" === s && (s = "medium")),
        n > 90 ? (o.push({
            type: "warning",
            message: "High humidity - Monitor electrical components"
        }),
        "low" === s && (s = "medium")) : n < 20 && (o.push({
            type: "warning",
            message: "Low humidity - Static electricity risk"
        }),
        "low" === s && (s = "medium"));
        return {
            overallRisk: s,
            safetyIssues: o,
            protectionSystems: {
                overvoltageProtection: u < .4 ? "active" : "monitoring",
                temperatureControl: t < 45 ? "active" : "engaged",
                electricalSafety: r === l ? "active" : "alert",
                environmentalMonitoring: "active",
                emergencyShutdown: "critical" === s ? "ready" : "armed"
            },
            safetyScore: Math.max(0, 100 - 15 * o.filter(e => "info" !== e.type).length),
            environmentalSafety: t >= 0 && t <= 45 && n >= 20 && n <= 90,
            electricalSafety: !(1 === r && 0 === l || 0 === r && 1 === l),
            renewableSafety: u >= .05 && u <= .5,
            lastInspection: "Continuous real-time monitoring",
            nextInspection: "critical" === s ? "Immediate" : "medium" === s ? "1 week" : "1 month"
        }
    }
      , B = () => {
        const [e,t] = (0,
        r.useState)(null)
          , [n,l] = (0,
        r.useState)(null)
          , [i,a] = (0,
        r.useState)("connecting")
          , [o,s] = (0,
        r.useState)([])
          , [c,d] = (0,
        r.useState)([])
          , [f,p] = (0,
        r.useState)([])
          , [h,m] = (0,
        r.useState)(null)
          , [g,y] = (0,
        r.useState)(null)
          , [B,$] = (0,
        r.useState)(null)
          , [q,Q] = (0,
        r.useState)(null)
          , [G,Y] = (0,
        r.useState)(null)
          , [K,X] = (0,
        r.useState)({
            uptime: 99.8,
            totalEnergyGenerated: 0,
            totalCarbonSaved: 0,
            systemEfficiency: 0,
            alertsResolved: 0
        })
          , Z = async () => {
            try {
                a("connecting");
                const n = "1vjvTSYE6jYymjZ5jLNg1huWqluVjM7k-pNdXY8Hs8nU"
                  , r = "1hsExZmmKaSSktuDKv73U--_nlO8uVxjzxPgTqGm1bVY"
                  , i = ["https://api.allorigins.win/raw?url=", "https://corsproxy.io/?", "https://cors-anywhere.herokuapp.com/", "https://api.codetabs.com/v1/proxy?quest="];
                let o = null
                  , s = null;
                const u = ["https://docs.google.com/spreadsheets/d/".concat(n, "/export?format=csv&gid=0"), ...i.map(e => "".concat(e, "https://docs.google.com/spreadsheets/d/").concat(n, "/export?format=csv&gid=0"))];
                for (const t of u)
                    try {
                        console.log("Fetching vehicle data from: ".concat(t));
                        const e = await fetch(t, {
                            method: "GET",
                            headers: {
                                Accept: "text/csv,text/plain,*/*",
                                "Cache-Control": "no-cache"
                            },
                            mode: "cors"
                        });
                        if (e.ok) {
                            o = await e.text(),
                            console.log("Vehicle data fetched successfully");
                            break
                        }
                    } catch (e) {
                        console.log("Vehicle data fetch failed with URL ".concat(t, ":"), e.message);
                        continue
                    }
                const c = ["https://docs.google.com/spreadsheets/d/".concat(r, "/export?format=csv&gid=0"), ...i.map(e => "".concat(e, "https://docs.google.com/spreadsheets/d/").concat(r, "/export?format=csv&gid=0"))];
                for (const t of c)
                    try {
                        console.log("Fetching environmental data from: ".concat(t));
                        const e = await fetch(t, {
                            method: "GET",
                            headers: {
                                Accept: "text/csv,text/plain,*/*",
                                "Cache-Control": "no-cache"
                            },
                            mode: "cors"
                        });
                        if (e.ok) {
                            s = await e.text(),
                            console.log("Environmental data fetched successfully");
                            break
                        }
                    } catch (e) {
                        console.log("Environmental data fetch failed with URL ".concat(t, ":"), e.message);
                        continue
                    }
                if (!o || !s)
                    throw new Error("Unable to fetch data from both spreadsheets");
                const d = o.split("\n").filter(e => e.trim())
                  , f = d[0].split(",").map(e => e.trim().replace(/"/g, ""))
                  , p = d[d.length - 1].split(",").map(e => e.trim().replace(/"/g, ""));
                console.log("Vehicle headers:", f),
                console.log("Last vehicle row:", p);
                const h = s.split("\n").filter(e => e.trim())
                  , m = h[0].split(",").map(e => e.trim().replace(/"/g, ""))
                  , g = h[h.length - 1].split(",").map(e => e.trim().replace(/"/g, ""));
                console.log("Environmental headers:", m),
                console.log("Last environmental row:", g);
                const y = {};
                f.forEach( (e, t) => {
                    if (e && void 0 !== p[t]) {
                        const n = p[t];
                        "" === n || null === n || void 0 === n ? y[e] = null : isNaN(n) || "" === n ? y[e] = n : y[e] = parseFloat(n)
                    }
                }
                );
                const v = {};
                m.forEach( (e, t) => {
                    if (e && void 0 !== g[t]) {
                        const n = g[t];
                        "" === n || null === n || void 0 === n ? v[e] = null : isNaN(n) || "" === n ? v[e] = n : v[e] = parseFloat(n)
                    }
                }
                ),
                console.log("Mapped vehicle data:", y),
                console.log("Mapped environmental data:", v);
                const b = {
                    vehicleOccupied: y["vechile ocuupied"] || 0,
                    relayState: y["Relay State"] || 0,
                    panelCleanState: y["solar panel clean state"] || "clean",
                    chargingCount: y["number of time vechile charged"] || 0,
                    wipeCount: y["number of time solar panel Wipe Count"] || 0,
                    temperature: v.temperature || 25,
                    humidity: v.Humudity || 50,
                    windVoltage: v["wind voltage"] || 0,
                    solarVoltage: v["solar voltage"] || 0,
                    solarOutput: 8 * (v["solar voltage"] || 0),
                    windOutput: 6 * (v["wind voltage"] || 0),
                    totalGeneration: 8 * (v["solar voltage"] || 0) + 6 * (v["wind voltage"] || 0),
                    systemUptime: 99.5 + .4 * Math.random(),
                    dataIntegrity: "good",
                    networkLatency: 15 + 20 * Math.random(),
                    lastUpdate: (new Date).toISOString()
                };
                console.log("Final combined data from GREEN COLUMNS only:", b),
                t(b),
                a("connected"),
                l(new Date)
            } catch (e) {
                console.error("Error fetching dual spreadsheets data:", e),
                a("error"),
                t(null)
            }
        }
        ;
        (0,
        r.useEffect)( () => {
            Z();
            const e = setInterval(Z, 3e3);
            return () => clearInterval(e)
        }
        , []),
        (0,
        r.useEffect)( () => {
            if (!e)
                return;
            const t = F(e, c);
            m(t);
            const n = I(e, t.nextHourDemand);
            y(n);
            const r = V(e);
            $(r);
            const l = H(e);
            Q(l);
            const i = U(e);
            Y(i);
            const a = e.totalGeneration || 0;
            d(l => [...l.slice(-47), {
                timestamp: new Date,
                prediction: t.nextHourDemand,
                efficiency: n.efficiency,
                batteryHealth: r.health,
                totalRenewable: a,
                safetyScore: i.safetyScore,
                temperature: e.temperature,
                vehicleOccupied: e.vehicleOccupied,
                solarVoltage: e.solarVoltage,
                windVoltage: e.windVoltage
            }]),
            X(e => u(u({}, e), {}, {
                totalEnergyGenerated: e.totalEnergyGenerated + .05 * a,
                totalCarbonSaved: e.totalCarbonSaved + .1 * n.carbonSaved,
                systemEfficiency: n.efficiency
            }));
            const o = [];
            i.safetyIssues.forEach(e => {
                "info" !== e.type && o.push({
                    id: Date.now() + Math.random(),
                    type: "critical" === e.type ? "error" : "warning",
                    message: "\ud83d\udea8 ".concat(e.message),
                    priority: "critical" === e.type ? "critical" : "high",
                    timestamp: new Date
                })
            }
            ),
            1 === e.vehicleOccupied && 1 === e.relayState ? o.push({
                id: Date.now() + 1,
                type: "success",
                message: "\ud83d\ude97 Vehicle Charging Active - Power: ".concat(n.vehicleChargingDemand, "kW from ").concat(n.renewableRatio > 80 ? "renewable" : "mixed", " sources"),
                priority: "low",
                timestamp: new Date
            }) : 1 === e.vehicleOccupied && 0 === e.relayState && o.push({
                id: Date.now() + 2,
                type: "warning",
                message: "\u26a0\ufe0f Vehicle Connected but Not Charging - Check relay system",
                priority: "medium",
                timestamp: new Date
            }),
            e.temperature > 40 ? o.push({
                id: Date.now() + 3,
                type: "warning",
                message: "\ud83c\udf21\ufe0f High Temperature Alert: ".concat(e.temperature, "\xb0C - System monitoring enhanced"),
                priority: "high",
                timestamp: new Date
            }) : e.temperature < 0 && o.push({
                id: Date.now() + 4,
                type: "warning",
                message: "\u2744\ufe0f Low Temperature Alert: ".concat(e.temperature, "\xb0C - Freeze protection active"),
                priority: "medium",
                timestamp: new Date
            }),
            e.wipeCount > 0 && o.push({
                id: Date.now() + 5,
                type: "info",
                message: "\ud83e\uddfd Solar Panel Cleaning: ".concat(e.wipeCount, " cleaning cycles completed - Panel efficiency optimized"),
                priority: "low",
                timestamp: new Date
            });
            const f = (e.solarVoltage || 0) + (e.windVoltage || 0);
            f > .4 ? o.push({
                id: Date.now() + 6,
                type: "success",
                message: "\ud83c\udf1f Excellent Renewable Generation: ".concat(a.toFixed(1), "kW - System efficiency at ").concat(n.efficiency, "%"),
                priority: "low",
                timestamp: new Date
            }) : f < .05 && o.push({
                id: Date.now() + 7,
                type: "warning",
                message: "\ud83d\udcc9 Low Renewable Generation: ".concat(a.toFixed(1), "kW - Grid dependency increased"),
                priority: "medium",
                timestamp: new Date
            }),
            r.health < 50 && o.push({
                id: Date.now() + 8,
                type: "error",
                message: "\ud83d\udd0b Battery Health Alert: ".concat(r.health, "% - ").concat(r.recommendation),
                priority: "critical",
                timestamp: new Date
            }),
            e.humidity > 85 ? o.push({
                id: Date.now() + 9,
                type: "warning",
                message: "\ud83d\udca7 High Humidity: ".concat(e.humidity, "% - Monitor electrical components"),
                priority: "medium",
                timestamp: new Date
            }) : e.humidity < 25 && o.push({
                id: Date.now() + 10,
                type: "warning",
                message: "\ud83c\udfdc\ufe0f Low Humidity: ".concat(e.humidity, "% - Static electricity risk"),
                priority: "low",
                timestamp: new Date
            });
            const h = {
                critical: 4,
                high: 3,
                medium: 2,
                low: 1
            }
              , g = o.sort( (e, t) => h[t.priority] - h[e.priority]).slice(0, 6);
            s(g),
            o.length > 0 && p(e => [...e.slice(-99), ...o])
        }
        , [e]);
        const J = (0,
        r.useMemo)( () => {
            if (!e)
                return null;
            const t = e.totalGeneration || 0
              , n = (null === h || void 0 === h ? void 0 : h.nextHourDemand) || 0
              , r = Math.max(0, t - n)
              , l = Math.max(0, n - t)
              , i = .5 * t
              , a = .12 * t
              , o = (null === g || void 0 === g ? void 0 : g.efficiency) || 0
              , s = c.length > 1 ? c[c.length - 1].efficiency - c[c.length - 2].efficiency : 0;
            return {
                totalGeneration: t.toFixed(1),
                predictedDemand: n.toFixed(1),
                energySurplus: r.toFixed(1),
                energyDeficit: l.toFixed(1),
                carbonFootprint: i.toFixed(1),
                costSavings: a.toFixed(2),
                systemEfficiency: o.toFixed(1),
                efficiencyTrend: s > 0 ? "increasing" : s < 0 ? "decreasing" : "stable",
                renewablePercent: n > 0 ? (t / n * 100).toFixed(1) : "0",
                systemUptime: e.systemUptime || 99.8,
                networkLatency: e.networkLatency || 25,
                vehicleChargingStatus: 1 === e.vehicleOccupied ? "occupied" : "available",
                chargingSystemStatus: 1 === e.relayState ? "active" : "inactive",
                totalChargingSessions: e.chargingCount || 0,
                panelCleaningCycles: e.wipeCount || 0,
                currentTemperature: e.temperature || 0,
                currentHumidity: e.humidity || 0,
                solarVoltageReading: e.solarVoltage || 0,
                windVoltageReading: e.windVoltage || 0,
                panelCondition: e.panelCleanState || "unknown"
            }
        }
        , [e, h, g, c]);
        (0,
        r.useMemo)( () => e && e.totalGeneration || 0, [e]);
        return e || "connecting" !== i ? "error" !== i && e ? (0,
        D.jsxs)("div", {
            style: {
                minHeight: "100vh",
                backgroundColor: "#f9fafb"
            },
            children: [(0,
            D.jsx)("header", {
                style: {
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                    borderBottom: "1px solid #e5e7eb"
                },
                children: (0,
                D.jsxs)("div", {
                    style: {
                        maxWidth: "1400px",
                        margin: "0 auto",
                        padding: "16px 16px",
                        display: "flex",
                        flexDirection: window.innerWidth < 640 ? "column" : "row",
                        justifyContent: "space-between",
                        alignItems: window.innerWidth < 640 ? "flex-start" : "center",
                        gap: window.innerWidth < 640 ? "16px" : "0"
                    },
                    children: [(0,
                    D.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center"
                        },
                        children: [(0,
                        D.jsx)(x, {
                            style: {
                                height: window.innerWidth < 640 ? "24px" : "32px",
                                width: window.innerWidth < 640 ? "24px" : "32px",
                                color: "#3b82f6",
                                marginRight: window.innerWidth < 640 ? "8px" : "12px"
                            }
                        }), (0,
                        D.jsx)("h1", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                fontWeight: "bold",
                                color: "#1f2937"
                            },
                            children: "SBICS Real-time Green Column Dashboard"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                marginLeft: window.innerWidth < 640 ? "8px" : "16px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px"
                            },
                            children: [(0,
                            D.jsx)(w, {
                                style: {
                                    height: window.innerWidth < 640 ? "12px" : "16px",
                                    width: window.innerWidth < 640 ? "12px" : "16px",
                                    color: "connected" === i ? "#10b981" : "#ef4444"
                                }
                            }), (0,
                            D.jsx)("span", {
                                style: {
                                    padding: "4px 8px",
                                    borderRadius: "9999px",
                                    fontSize: "12px",
                                    fontWeight: "500",
                                    backgroundColor: "connected" === i ? "#d1fae5" : "#fee2e2",
                                    color: "connected" === i ? "#065f46" : "#991b1b"
                                },
                                children: "connected" === i ? "Live Data" : "reconnecting"
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: window.innerWidth < 640 ? "8px" : "16px"
                        },
                        children: [(0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "4px 8px",
                                backgroundColor: "low" === (null === G || void 0 === G ? void 0 : G.overallRisk) ? "#d1fae5" : "medium" === (null === G || void 0 === G ? void 0 : G.overallRisk) ? "#fef3c7" : "#fee2e2",
                                borderRadius: "4px",
                                fontSize: "12px"
                            },
                            children: [(0,
                            D.jsx)(S, {
                                style: {
                                    height: "12px",
                                    width: "12px"
                                }
                            }), (0,
                            D.jsxs)("span", {
                                children: ["Safety: ", (null === G || void 0 === G ? void 0 : G.overallRisk) || "monitoring"]
                            })]
                        }), (0,
                        D.jsx)("button", {
                            onClick: Z,
                            style: {
                                padding: "8px",
                                color: "#6b7280",
                                backgroundColor: "transparent",
                                border: "none",
                                cursor: "pointer"
                            },
                            title: "Refresh Data",
                            children: (0,
                            D.jsx)(v, {
                                style: {
                                    height: "16px",
                                    width: "16px"
                                }
                            })
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: null === n || void 0 === n ? void 0 : n.toLocaleTimeString()
                        })]
                    })]
                })
            }), (0,
            D.jsx)("div", {
                style: {
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "8px 16px"
                },
                children: (0,
                D.jsxs)("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: window.innerWidth < 768 ? "repeat(3, 1fr)" : "repeat(6, 1fr)",
                        gap: "8px",
                        padding: "8px",
                        backgroundColor: "white",
                        borderRadius: "8px",
                        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)"
                    },
                    children: [(0,
                    D.jsxs)("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: "Vehicle Status"
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: 1 === (null === e || void 0 === e ? void 0 : e.vehicleOccupied) ? "#f59e0b" : "#16a34a"
                            },
                            children: 1 === (null === e || void 0 === e ? void 0 : e.vehicleOccupied) ? "Occupied" : "Available"
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: "Relay State"
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: 1 === (null === e || void 0 === e ? void 0 : e.relayState) ? "#16a34a" : "#6b7280"
                            },
                            children: 1 === (null === e || void 0 === e ? void 0 : e.relayState) ? "Active" : "Inactive"
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: "Temperature"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: ((null === e || void 0 === e ? void 0 : e.temperature) || 0) > 35 ? "#ef4444" : "#16a34a"
                            },
                            children: [(null === e || void 0 === e ? void 0 : e.temperature) || 0, "\xb0C"]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: "Solar Voltage"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: "#f59e0b"
                            },
                            children: [((null === e || void 0 === e ? void 0 : e.solarVoltage) || 0).toFixed(3), "V"]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: "Wind Voltage"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: "#3b82f6"
                            },
                            children: [((null === e || void 0 === e ? void 0 : e.windVoltage) || 0).toFixed(3), "V"]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            textAlign: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "12px",
                                color: "#6b7280"
                            },
                            children: "Humidity"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: "#10b981"
                            },
                            children: [(null === e || void 0 === e ? void 0 : e.humidity) || 0, "%"]
                        })]
                    })]
                })
            }), o.length > 0 && (0,
            D.jsx)("div", {
                style: {
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "16px"
                },
                children: (0,
                D.jsxs)("div", {
                    style: {
                        backgroundColor: "white",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                        padding: "16px"
                    },
                    children: [(0,
                    D.jsxs)("h3", {
                        style: {
                            fontSize: "16px",
                            fontWeight: "600",
                            marginBottom: "12px",
                            display: "flex",
                            alignItems: "center"
                        },
                        children: [(0,
                        D.jsx)(k, {
                            style: {
                                height: "16px",
                                width: "16px",
                                marginRight: "8px",
                                color: "#f59e0b"
                            }
                        }), "Real-time System Alerts"]
                    }), (0,
                    D.jsx)("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: window.innerWidth < 768 ? "1fr" : "repeat(2, 1fr)",
                            gap: "8px"
                        },
                        children: o.map(e => {
                            var t;
                            return (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "12px",
                                    borderRadius: "8px",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    backgroundColor: "success" === e.type ? "#d1fae5" : "warning" === e.type ? "#fef3c7" : "error" === e.type ? "#fee2e2" : "info" === e.type ? "#dbeafe" : "#f3f4f6",
                                    color: "success" === e.type ? "#065f46" : "warning" === e.type ? "#92400e" : "error" === e.type ? "#991b1b" : "info" === e.type ? "#1e40af" : "#374151",
                                    border: "1px solid ".concat("success" === e.type ? "#a7f3d0" : "warning" === e.type ? "#fde68a" : "error" === e.type ? "#fecaca" : "info" === e.type ? "#93c5fd" : "#d1d5db")
                                },
                                children: [(0,
                                D.jsxs)("div", {
                                    style: {
                                        flex: "1"
                                    },
                                    children: [(0,
                                    D.jsx)("div", {
                                        style: {
                                            fontSize: "14px",
                                            fontWeight: "500",
                                            marginBottom: "4px"
                                        },
                                        children: e.message
                                    }), (0,
                                    D.jsxs)("div", {
                                        style: {
                                            fontSize: "12px",
                                            opacity: "0.8",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "8px"
                                        },
                                        children: [(0,
                                        D.jsxs)("span", {
                                            children: ["Priority: ", e.priority]
                                        }), (0,
                                        D.jsx)("span", {
                                            children: "\u2022"
                                        }), (0,
                                        D.jsx)("span", {
                                            children: null === (t = e.timestamp) || void 0 === t ? void 0 : t.toLocaleTimeString()
                                        })]
                                    })]
                                }), (0,
                                D.jsx)("button", {
                                    onClick: () => {
                                        return t = e.id,
                                        void s(e => e.filter(e => e.id !== t));
                                        var t
                                    }
                                    ,
                                    style: {
                                        fontSize: "18px",
                                        backgroundColor: "transparent",
                                        border: "none",
                                        cursor: "pointer",
                                        flexShrink: "0"
                                    },
                                    children: "\xd7"
                                })]
                            }, e.id)
                        }
                        )
                    })]
                })
            }), (0,
            D.jsxs)("div", {
                style: {
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: window.innerWidth < 640 ? "16px" : "32px 16px"
                },
                children: [(0,
                D.jsxs)("div", {
                    style: {
                        backgroundColor: "white",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                        padding: window.innerWidth < 640 ? "16px" : "24px",
                        marginBottom: window.innerWidth < 640 ? "24px" : "32px"
                    },
                    children: [(0,
                    D.jsxs)("h2", {
                        style: {
                            fontSize: window.innerWidth < 640 ? "18px" : "20px",
                            fontWeight: "bold",
                            marginBottom: "16px",
                            display: "flex",
                            alignItems: "center"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                width: "12px",
                                height: "12px",
                                backgroundColor: "#10b981",
                                borderRadius: "50%",
                                marginRight: "8px",
                                animation: "pulse 2s infinite"
                            }
                        }), "Live Data"]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            marginBottom: "24px"
                        },
                        children: [(0,
                        D.jsx)("h3", {
                            style: {
                                fontSize: "16px",
                                fontWeight: "600",
                                marginBottom: "12px",
                                color: "#16a34a"
                            },
                            children: "Environmental Sensors "
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: window.innerWidth < 640 ? "repeat(2, 1fr)" : window.innerWidth < 1024 ? "repeat(3, 1fr)" : "repeat(4, 1fr)",
                                gap: window.innerWidth < 640 ? "12px" : "16px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#fffbeb",
                                    borderRadius: "8px",
                                    border: "1px solid #fde68a"
                                },
                                children: [(0,
                                D.jsx)(C, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#f59e0b",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#b45309"
                                    },
                                    children: [e.temperature, "\xb0C"]
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Temperature"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: e.temperature > 35 ? "#dc2626" : e.temperature < 5 ? "#3b82f6" : "#16a34a",
                                        marginTop: "4px"
                                    },
                                    children: e.temperature > 35 ? "High" : e.temperature < 5 ? "Low" : "Normal"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#eff6ff",
                                    borderRadius: "8px",
                                    border: "1px solid #93c5fd"
                                },
                                children: [(0,
                                D.jsx)(j, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#3b82f6",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#1d4ed8"
                                    },
                                    children: [e.humidity, "%"]
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Humidity"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: e.humidity > 80 || e.humidity < 30 ? "#f59e0b" : "#16a34a",
                                        marginTop: "4px"
                                    },
                                    children: e.humidity > 80 ? "High" : e.humidity < 30 ? "Low" : "Optimal"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#f0fdf4",
                                    borderRadius: "8px",
                                    border: "1px solid #a7f3d0"
                                },
                                children: [(0,
                                D.jsx)(E, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#f59e0b",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#047857"
                                    },
                                    children: [e.solarVoltage.toFixed(3), "V"]
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Solar Voltage"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#047857",
                                        marginTop: "4px"
                                    },
                                    children: ["Output: ", e.solarOutput.toFixed(1), " kW"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#f0f9ff",
                                    borderRadius: "8px",
                                    border: "1px solid #7dd3fc"
                                },
                                children: [(0,
                                D.jsx)(z, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#0284c7",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#0369a1"
                                    },
                                    children: [e.windVoltage.toFixed(3), "V"]
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Wind Voltage"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#0369a1",
                                        marginTop: "4px"
                                    },
                                    children: ["Output: ", e.windOutput.toFixed(1), " kW"]
                                })]
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        children: [(0,
                        D.jsx)("h3", {
                            style: {
                                fontSize: "16px",
                                fontWeight: "600",
                                marginBottom: "12px",
                                color: "#8b5cf6"
                            },
                            children: "Vehicle Charging Station"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: window.innerWidth < 640 ? "repeat(2, 1fr)" : window.innerWidth < 1024 ? "repeat(3, 1fr)" : "repeat(5, 1fr)",
                                gap: window.innerWidth < 640 ? "12px" : "16px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#faf5ff",
                                    borderRadius: "8px",
                                    border: "1px solid #c4b5fd"
                                },
                                children: [(0,
                                D.jsx)(P, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#8b5cf6",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#7c3aed"
                                    },
                                    children: 1 === e.vehicleOccupied ? "YES" : "NO"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Vehicle Occupied"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: 1 === e.vehicleOccupied ? "#7c3aed" : "#6b7280",
                                        marginTop: "4px"
                                    },
                                    children: 1 === e.vehicleOccupied ? "Station In Use" : "Station Available"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#fff7ed",
                                    borderRadius: "8px",
                                    border: "1px solid #fed7aa"
                                },
                                children: [(0,
                                D.jsx)(x, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#f97316",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#ea580c"
                                    },
                                    children: 1 === e.relayState ? "ON" : "OFF"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Relay State"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: 1 === e.relayState ? "#ea580c" : "#6b7280",
                                        marginTop: "4px"
                                    },
                                    children: 1 === e.relayState ? "Charging Active" : "Standby"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#ecfdf5",
                                    borderRadius: "8px",
                                    border: "1px solid #a7f3d0"
                                },
                                children: [(0,
                                D.jsx)(_, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#16a34a",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#047857"
                                    },
                                    children: e.panelCleanState || "clean"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Panel Clean State"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "clean" === e.panelCleanState ? "#047857" : "#f59e0b",
                                        marginTop: "4px"
                                    },
                                    children: "clean" === e.panelCleanState ? "Optimal" : "Needs Cleaning"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#fef3c7",
                                    borderRadius: "8px",
                                    border: "1px solid #fde68a"
                                },
                                children: [(0,
                                D.jsx)(T, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#f59e0b",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#b45309"
                                    },
                                    children: e.chargingCount || 0
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Charging Sessions"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#b45309",
                                        marginTop: "4px"
                                    },
                                    children: "Total Count"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: window.innerWidth < 640 ? "12px" : "16px",
                                    backgroundColor: "#f0f9ff",
                                    borderRadius: "8px",
                                    border: "1px solid #7dd3fc"
                                },
                                children: [(0,
                                D.jsx)(E, {
                                    style: {
                                        height: window.innerWidth < 640 ? "24px" : "32px",
                                        width: window.innerWidth < 640 ? "24px" : "32px",
                                        color: "#0284c7",
                                        margin: "0 auto 8px"
                                    }
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "18px" : "24px",
                                        fontWeight: "bold",
                                        color: "#0369a1"
                                    },
                                    children: e.wipeCount || 0
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                        color: "#6b7280"
                                    },
                                    children: "Panel Wipe Count"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#0369a1",
                                        marginTop: "4px"
                                    },
                                    children: "Cleaning Cycles"
                                })]
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            marginTop: "24px",
                            padding: "16px",
                            backgroundColor: "#f9fafb",
                            borderRadius: "8px"
                        },
                        children: [(0,
                        D.jsx)("h4", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "600",
                                marginBottom: "12px",
                                color: "#374151"
                            },
                            children: "Real-time System Status"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: window.innerWidth < 640 ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                                gap: "12px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                children: [(0,
                                D.jsx)("span", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Charging Status:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        marginLeft: "4px",
                                        color: 1 === e.vehicleOccupied && 1 === e.relayState ? "#16a34a" : 1 === e.vehicleOccupied && 0 === e.relayState ? "#f59e0b" : "#6b7280"
                                    },
                                    children: 1 === e.vehicleOccupied && 1 === e.relayState ? "Active Charging" : 1 === e.vehicleOccupied && 0 === e.relayState ? "Vehicle Ready" : "Station Available"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                children: [(0,
                                D.jsx)("span", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Total Generation:"
                                }), (0,
                                D.jsxs)("span", {
                                    style: {
                                        fontWeight: "600",
                                        marginLeft: "4px",
                                        color: "#16a34a"
                                    },
                                    children: [e.totalGeneration.toFixed(1), " kW"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                children: [(0,
                                D.jsx)("span", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Environmental:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        marginLeft: "4px",
                                        color: e.temperature >= 15 && e.temperature <= 35 && e.humidity >= 30 && e.humidity <= 70 ? "#16a34a" : "#f59e0b"
                                    },
                                    children: e.temperature >= 15 && e.temperature <= 35 && e.humidity >= 30 && e.humidity <= 70 ? "Optimal" : "Monitoring"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                children: [(0,
                                D.jsx)("span", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "System Health:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        marginLeft: "4px",
                                        color: "#16a34a"
                                    },
                                    children: "low" === (null === G || void 0 === G ? void 0 : G.overallRisk) ? "Excellent" : "medium" === (null === G || void 0 === G ? void 0 : G.overallRisk) ? "Good" : "Attention Needed"
                                })]
                            })]
                        })]
                    })]
                }), (0,
                D.jsxs)("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: window.innerWidth < 768 ? "1fr" : window.innerWidth < 1200 ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
                        gap: window.innerWidth < 640 ? "16px" : "24px",
                        marginBottom: window.innerWidth < 640 ? "24px" : "32px"
                    },
                    children: [(0,
                    D.jsxs)("div", {
                        style: {
                            backgroundColor: "white",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            padding: window.innerWidth < 640 ? "16px" : "20px",
                            border: "1px solid #c4b5fd"
                        },
                        children: [(0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "16px"
                            },
                            children: [(0,
                            D.jsx)(N, {
                                style: {
                                    height: window.innerWidth < 640 ? "20px" : "24px",
                                    width: window.innerWidth < 640 ? "20px" : "24px",
                                    color: "#8b5cf6",
                                    marginRight: "8px"
                                }
                            }), (0,
                            D.jsx)("h3", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "18px",
                                    fontWeight: "600",
                                    color: "#581c87"
                                },
                                children: "LSTM Energy Prediction"
                            })]
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "24px" : "32px",
                                fontWeight: "bold",
                                color: "#8b5cf6",
                                marginBottom: "8px"
                            },
                            children: h ? "".concat(h.nextHourDemand, " kW") : "Processing..."
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                color: "#6b7280",
                                marginBottom: "12px"
                            },
                            children: "Next Hour Demand"
                        }), h && (0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Confidence:"
                                }), (0,
                                D.jsxs)("span", {
                                    style: {
                                        fontWeight: "600"
                                    },
                                    children: [h.confidence, "%"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Vehicle Impact:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: "charging_active" === h.vehicleImpact ? "#f59e0b" : "#16a34a"
                                    },
                                    children: "charging_active" === h.vehicleImpact ? "Charging" : "No Load"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Temperature Impact:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600"
                                    },
                                    children: h.temperatureImpact
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Trend:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: "increasing" === h.trend ? "#dc2626" : "#16a34a"
                                    },
                                    children: h.trend
                                })]
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            backgroundColor: "white",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            padding: window.innerWidth < 640 ? "16px" : "20px",
                            border: "1px solid #a7f3d0"
                        },
                        children: [(0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "16px"
                            },
                            children: [(0,
                            D.jsx)(x, {
                                style: {
                                    height: window.innerWidth < 640 ? "20px" : "24px",
                                    width: window.innerWidth < 640 ? "20px" : "24px",
                                    color: "#10b981",
                                    marginRight: "8px"
                                }
                            }), (0,
                            D.jsx)("h3", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "18px",
                                    fontWeight: "600",
                                    color: "#064e3b"
                                },
                                children: "Energy Optimization"
                            })]
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "24px" : "32px",
                                fontWeight: "bold",
                                color: "#10b981",
                                marginBottom: "8px"
                            },
                            children: g ? "".concat(g.efficiency, "%") : "Analyzing..."
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                color: "#6b7280",
                                marginBottom: "12px"
                            },
                            children: "System Efficiency"
                        }), g && (0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Vehicle Demand:"
                                }), (0,
                                D.jsxs)("span", {
                                    style: {
                                        fontWeight: "600"
                                    },
                                    children: [g.vehicleChargingDemand, " kW"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Renewable Usage:"
                                }), (0,
                                D.jsxs)("span", {
                                    style: {
                                        fontWeight: "600"
                                    },
                                    children: [g.renewableUsage.toFixed(1), " kW"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Grid Usage:"
                                }), (0,
                                D.jsxs)("span", {
                                    style: {
                                        fontWeight: "600"
                                    },
                                    children: [g.gridUsage, " kW"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "CO\u2082 Saved:"
                                }), (0,
                                D.jsxs)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: "#16a34a"
                                    },
                                    children: [g.carbonSaved, " kg"]
                                })]
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            backgroundColor: "white",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            padding: window.innerWidth < 640 ? "16px" : "20px",
                            border: "1px solid #fed7aa"
                        },
                        children: [(0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "16px"
                            },
                            children: [(0,
                            D.jsx)(T, {
                                style: {
                                    height: window.innerWidth < 640 ? "20px" : "24px",
                                    width: window.innerWidth < 640 ? "20px" : "24px",
                                    color: "#f97316",
                                    marginRight: "8px"
                                }
                            }), (0,
                            D.jsx)("h3", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "18px",
                                    fontWeight: "600",
                                    color: "#9a3412"
                                },
                                children: "Battery Health Analysis"
                            })]
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "24px" : "32px",
                                fontWeight: "bold",
                                color: "#f97316",
                                marginBottom: "8px"
                            },
                            children: B ? "".concat(B.health, "%") : "Analyzing..."
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                color: "#6b7280",
                                marginBottom: "12px"
                            },
                            children: B ? B.status : "Processing..."
                        }), B && (0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Temperature Stress:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: "high" === B.thermalStress ? "#dc2626" : "low" === B.thermalStress ? "#3b82f6" : "#16a34a"
                                    },
                                    children: B.thermalStress
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Charging Stress:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: "high" === B.chargingStress ? "#dc2626" : "#16a34a"
                                    },
                                    children: B.chargingStress
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "System Health:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: B.chargingSystemHealthy ? "#16a34a" : "#dc2626"
                                    },
                                    children: B.chargingSystemHealthy ? "Good" : "Check Needed"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Maintenance:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600"
                                    },
                                    children: B.maintenanceSchedule
                                })]
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            backgroundColor: "white",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            padding: window.innerWidth < 640 ? "16px" : "20px",
                            border: "1px solid #fecaca"
                        },
                        children: [(0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "16px"
                            },
                            children: [(0,
                            D.jsx)(S, {
                                style: {
                                    height: window.innerWidth < 640 ? "20px" : "24px",
                                    width: window.innerWidth < 640 ? "20px" : "24px",
                                    color: "#ef4444",
                                    marginRight: "8px"
                                }
                            }), (0,
                            D.jsx)("h3", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "18px",
                                    fontWeight: "600",
                                    color: "#991b1b"
                                },
                                children: "Safety Analysis"
                            })]
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "24px" : "32px",
                                fontWeight: "bold",
                                color: "low" === (null === G || void 0 === G ? void 0 : G.overallRisk) ? "#16a34a" : "medium" === (null === G || void 0 === G ? void 0 : G.overallRisk) ? "#f59e0b" : "#ef4444",
                                marginBottom: "8px"
                            },
                            children: G ? "".concat(G.safetyScore, "%") : "Checking..."
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                fontSize: "14px",
                                color: "#6b7280",
                                marginBottom: "12px"
                            },
                            children: ["Safety Score (", (null === G || void 0 === G ? void 0 : G.overallRisk) || "unknown", " risk)"]
                        }), G && (0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Environmental:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: G.environmentalSafety ? "#16a34a" : "#dc2626"
                                    },
                                    children: G.environmentalSafety ? "Safe" : "Monitor"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Electrical Safety:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: G.electricalSafety ? "#16a34a" : "#dc2626"
                                    },
                                    children: G.electricalSafety ? "Normal" : "Alert"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Renewable Safety:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: G.renewableSafety ? "#16a34a" : "#f59e0b"
                                    },
                                    children: G.renewableSafety ? "Normal" : "Monitor"
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    fontSize: "12px"
                                },
                                children: [(0,
                                D.jsx)("span", {
                                    children: "Active Issues:"
                                }), (0,
                                D.jsx)("span", {
                                    style: {
                                        fontWeight: "600",
                                        color: 0 === G.safetyIssues.filter(e => "info" !== e.type).length ? "#16a34a" : "#dc2626"
                                    },
                                    children: G.safetyIssues.filter(e => "info" !== e.type).length
                                })]
                            })]
                        })]
                    })]
                }), (0,
                D.jsxs)("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: window.innerWidth < 1024 ? "1fr" : "repeat(2, 1fr)",
                        gap: window.innerWidth < 640 ? "16px" : "24px",
                        marginBottom: window.innerWidth < 640 ? "24px" : "32px"
                    },
                    children: [(0,
                    D.jsxs)("div", {
                        style: {
                            backgroundColor: "white",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            padding: window.innerWidth < 640 ? "16px" : "24px"
                        },
                        children: [(0,
                        D.jsxs)("h3", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "16px" : "18px",
                                fontWeight: "600",
                                marginBottom: "16px",
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0,
                            D.jsx)(E, {
                                style: {
                                    height: "20px",
                                    width: "20px",
                                    marginRight: "8px",
                                    color: "#f59e0b"
                                }
                            }), "Renewable Energy from Voltage Sensors"]
                        }), (0,
                        D.jsx)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: "repeat(2, 1fr)",
                                gap: "12px",
                                marginBottom: "16px"
                            },
                            children: (null === g || void 0 === g ? void 0 : g.optimalSourceMix) && Object.entries(g.optimalSourceMix).map(e => {
                                let[t,n] = e;
                                return (0,
                                D.jsxs)("div", {
                                    style: {
                                        padding: "8px",
                                        backgroundColor: "solar" === t ? "#fffbeb" : "#eff6ff",
                                        borderRadius: "6px",
                                        textAlign: "center"
                                    },
                                    children: [(0,
                                    D.jsxs)("div", {
                                        style: {
                                            fontSize: "16px",
                                            fontWeight: "bold",
                                            color: "solar" === t ? "#b45309" : "#1d4ed8"
                                        },
                                        children: [n, "%"]
                                    }), (0,
                                    D.jsx)("div", {
                                        style: {
                                            fontSize: "12px",
                                            color: "#6b7280"
                                        },
                                        children: t.charAt(0).toUpperCase() + t.slice(1)
                                    })]
                                }, t)
                            }
                            )
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "12px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [(0,
                                D.jsxs)("span", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        fontWeight: "500",
                                        fontSize: window.innerWidth < 640 ? "14px" : "16px"
                                    },
                                    children: [(0,
                                    D.jsx)(E, {
                                        style: {
                                            height: window.innerWidth < 640 ? "12px" : "16px",
                                            width: window.innerWidth < 640 ? "12px" : "16px",
                                            marginRight: "8px",
                                            color: "#f59e0b"
                                        }
                                    }), "Solar System"]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0,
                                    D.jsx)("div", {
                                        style: {
                                            width: window.innerWidth < 640 ? "80px" : "128px",
                                            backgroundColor: "#e5e7eb",
                                            borderRadius: "9999px",
                                            height: window.innerWidth < 640 ? "8px" : "12px",
                                            marginRight: window.innerWidth < 640 ? "8px" : "12px"
                                        },
                                        children: (0,
                                        D.jsx)("div", {
                                            style: {
                                                backgroundColor: "#f59e0b",
                                                height: window.innerWidth < 640 ? "8px" : "12px",
                                                borderRadius: "9999px",
                                                transition: "all 1s",
                                                width: "".concat(Math.min(100, 1e3 * (e.solarVoltage || 0)), "%")
                                            }
                                        })
                                    }), (0,
                                    D.jsxs)("span", {
                                        style: {
                                            fontWeight: "bold",
                                            fontSize: window.innerWidth < 640 ? "14px" : "16px",
                                            width: window.innerWidth < 640 ? "48px" : "80px",
                                            textAlign: "right",
                                            color: "#b45309"
                                        },
                                        children: [e.solarOutput.toFixed(1), " kW"]
                                    })]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                },
                                children: [(0,
                                D.jsxs)("span", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        fontWeight: "500",
                                        fontSize: window.innerWidth < 640 ? "14px" : "16px"
                                    },
                                    children: [(0,
                                    D.jsx)(z, {
                                        style: {
                                            height: window.innerWidth < 640 ? "12px" : "16px",
                                            width: window.innerWidth < 640 ? "12px" : "16px",
                                            marginRight: "8px",
                                            color: "#3b82f6"
                                        }
                                    }), "Wind System"]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0,
                                    D.jsx)("div", {
                                        style: {
                                            width: window.innerWidth < 640 ? "80px" : "128px",
                                            backgroundColor: "#e5e7eb",
                                            borderRadius: "9999px",
                                            height: window.innerWidth < 640 ? "8px" : "12px",
                                            marginRight: window.innerWidth < 640 ? "8px" : "12px"
                                        },
                                        children: (0,
                                        D.jsx)("div", {
                                            style: {
                                                backgroundColor: "#3b82f6",
                                                height: window.innerWidth < 640 ? "8px" : "12px",
                                                borderRadius: "9999px",
                                                transition: "all 1s",
                                                width: "".concat(Math.min(100, 1e3 * (e.windVoltage || 0)), "%")
                                            }
                                        })
                                    }), (0,
                                    D.jsxs)("span", {
                                        style: {
                                            fontWeight: "bold",
                                            fontSize: window.innerWidth < 640 ? "14px" : "16px",
                                            width: window.innerWidth < 640 ? "48px" : "80px",
                                            textAlign: "right",
                                            color: "#1d4ed8"
                                        },
                                        children: [e.windOutput.toFixed(1), " kW"]
                                    })]
                                })]
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    paddingTop: window.innerWidth < 640 ? "12px" : "16px",
                                    borderTop: "1px solid #e5e7eb"
                                },
                                children: J && (0,
                                D.jsxs)("div", {
                                    style: {
                                        marginTop: "8px",
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: "4px"
                                    },
                                    children: [(0,
                                    D.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            justifyContent: "space-between",
                                            fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                            color: "#6b7280"
                                        },
                                        children: [(0,
                                        D.jsx)("span", {
                                            children: "Solar Voltage:"
                                        }), (0,
                                        D.jsxs)("span", {
                                            style: {
                                                fontWeight: "600"
                                            },
                                            children: [e.solarVoltage.toFixed(3), "V"]
                                        })]
                                    }), (0,
                                    D.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            justifyContent: "space-between",
                                            fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                            color: "#6b7280"
                                        },
                                        children: [(0,
                                        D.jsx)("span", {
                                            children: "Wind Voltage:"
                                        }), (0,
                                        D.jsxs)("span", {
                                            style: {
                                                fontWeight: "600"
                                            },
                                            children: [e.windVoltage.toFixed(3), "V"]
                                        })]
                                    }), (0,
                                    D.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            justifyContent: "space-between",
                                            fontSize: window.innerWidth < 640 ? "12px" : "14px",
                                            color: "#6b7280"
                                        },
                                        children: [(0,
                                        D.jsx)("span", {
                                            children: "CO\u2082 Reduced:"
                                        }), (0,
                                        D.jsxs)("span", {
                                            style: {
                                                fontWeight: "600",
                                                color: "#16a34a"
                                            },
                                            children: [J.carbonFootprint, " kg"]
                                        })]
                                    })]
                                })
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            backgroundColor: "white",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            padding: window.innerWidth < 640 ? "16px" : "24px"
                        },
                        children: [(0,
                        D.jsxs)("h3", {
                            style: {
                                fontSize: window.innerWidth < 640 ? "16px" : "18px",
                                fontWeight: "600",
                                marginBottom: "16px",
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0,
                            D.jsx)(P, {
                                style: {
                                    height: "20px",
                                    width: "20px",
                                    marginRight: "8px",
                                    color: "#8b5cf6"
                                }
                            }), "Vehicle Charging Analysis"]
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: "16px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    textAlign: "center",
                                    padding: "16px",
                                    backgroundColor: 1 === e.vehicleOccupied && 1 === e.relayState ? "#d1fae5" : 1 === e.vehicleOccupied && 0 === e.relayState ? "#fef3c7" : "#f3f4f6",
                                    borderRadius: "8px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "20px",
                                        fontWeight: "bold",
                                        color: 1 === e.vehicleOccupied && 1 === e.relayState ? "#065f46" : 1 === e.vehicleOccupied && 0 === e.relayState ? "#92400e" : "#374151",
                                        marginBottom: "4px"
                                    },
                                    children: 1 === e.vehicleOccupied && 1 === e.relayState ? "\ud83d\ude97\u26a1 ACTIVE CHARGING" : 1 === e.vehicleOccupied && 0 === e.relayState ? "\ud83d\ude97\u23f8\ufe0f VEHICLE READY" : "\ud83d\udfe2 STATION AVAILABLE"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: ["Vehicle: ", 1 === e.vehicleOccupied ? "Present" : "Absent", " | Relay: ", 1 === e.relayState ? "Active" : "Inactive"]
                                })]
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    display: "grid",
                                    gridTemplateColumns: "repeat(2, 1fr)",
                                    gap: "12px"
                                },
                                children: (0,
                                D.jsxs)("div", {
                                    style: {
                                        textAlign: "center",
                                        padding: "12px",
                                        backgroundColor: "#faf5ff",
                                        borderRadius: "8px"
                                    },
                                    children: [(0,
                                    D.jsx)("div", {
                                        style: {
                                            fontSize: "18px",
                                            fontWeight: "bold",
                                            color: "#8b5cf6"
                                        },
                                        children: e.chargingCount || 0
                                    }), (0,
                                    D.jsx)("div", {
                                        style: {
                                            fontSize: "12px",
                                            color: "#6b7280"
                                        },
                                        children: "Total Sessions"
                                    })]
                                })
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "12px",
                                    backgroundColor: "#f9fafb",
                                    borderRadius: "8px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "14px",
                                        fontWeight: "600",
                                        marginBottom: "8px",
                                        color: "#374151"
                                    },
                                    children: "System Status Analysis"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        display: "grid",
                                        gridTemplateColumns: "repeat(2, 1fr)",
                                        gap: "8px",
                                        fontSize: "12px"
                                    },
                                    children: [(0,
                                    D.jsxs)("div", {
                                        children: [(0,
                                        D.jsx)("span", {
                                            style: {
                                                color: "#6b7280"
                                            },
                                            children: "Electrical Safety:"
                                        }), (0,
                                        D.jsx)("span", {
                                            style: {
                                                fontWeight: "600",
                                                marginLeft: "4px",
                                                color: null !== G && void 0 !== G && G.electricalSafety ? "#16a34a" : "#dc2626"
                                            },
                                            children: null !== G && void 0 !== G && G.electricalSafety ? "Normal" : "Alert"
                                        })]
                                    }), (0,
                                    D.jsxs)("div", {
                                        children: [(0,
                                        D.jsx)("span", {
                                            style: {
                                                color: "#6b7280"
                                            },
                                            children: "Charging Logic:"
                                        }), (0,
                                        D.jsx)("span", {
                                            style: {
                                                fontWeight: "600",
                                                marginLeft: "4px",
                                                color: e.vehicleOccupied === e.relayState ? "#16a34a" : "#f59e0b"
                                            },
                                            children: e.vehicleOccupied === e.relayState ? "Correct" : "Check"
                                        })]
                                    }), (0,
                                    D.jsxs)("div", {
                                        children: [(0,
                                        D.jsx)("span", {
                                            style: {
                                                color: "#6b7280"
                                            },
                                            children: "Energy Source:"
                                        }), (0,
                                        D.jsx)("span", {
                                            style: {
                                                fontWeight: "600",
                                                marginLeft: "4px",
                                                color: (null === g || void 0 === g ? void 0 : g.renewableRatio) > 70 ? "#16a34a" : "#f59e0b"
                                            },
                                            children: (null === g || void 0 === g ? void 0 : g.renewableRatio) > 70 ? "Renewable" : "Mixed"
                                        })]
                                    }), (0,
                                    D.jsxs)("div", {
                                        children: [(0,
                                        D.jsx)("span", {
                                            style: {
                                                color: "#6b7280"
                                            },
                                            children: "Efficiency:"
                                        }), (0,
                                        D.jsxs)("span", {
                                            style: {
                                                fontWeight: "600",
                                                marginLeft: "4px",
                                                color: "#8b5cf6"
                                            },
                                            children: [(null === g || void 0 === g ? void 0 : g.efficiency) || 0, "%"]
                                        })]
                                    })]
                                })]
                            }), g && (0,
                            D.jsxs)("div", {
                                style: {
                                    backgroundColor: "#eff6ff",
                                    padding: "12px",
                                    borderRadius: "8px",
                                    fontSize: "12px",
                                    color: "#1e40af"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontWeight: "600",
                                        marginBottom: "4px"
                                    },
                                    children: "AI Recommendation:"
                                }), (0,
                                D.jsx)("div", {
                                    children: g.recommendation || "Analyzing current data..."
                                }), g.priority && (0,
                                D.jsxs)("div", {
                                    style: {
                                        marginTop: "4px",
                                        fontSize: "11px"
                                    },
                                    children: ["Priority: ", (0,
                                    D.jsx)("span", {
                                        style: {
                                            fontWeight: "600"
                                        },
                                        children: g.priority
                                    })]
                                })]
                            })]
                        })]
                    })]
                }), (0,
                D.jsxs)("div", {
                    style: {
                        backgroundColor: "white",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                        padding: window.innerWidth < 640 ? "16px" : "24px",
                        marginBottom: window.innerWidth < 640 ? "24px" : "32px"
                    },
                    children: [(0,
                    D.jsxs)("h3", {
                        style: {
                            fontSize: window.innerWidth < 640 ? "16px" : "18px",
                            fontWeight: "600",
                            marginBottom: window.innerWidth < 640 ? "16px" : "24px",
                            display: "flex",
                            alignItems: "center"
                        },
                        children: [(0,
                        D.jsx)(M, {
                            style: {
                                height: "20px",
                                width: "20px",
                                marginRight: "8px",
                                color: "#6b7280"
                            }
                        }), "System Performance Analytics"]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: window.innerWidth < 640 ? "repeat(2, 1fr)" : window.innerWidth < 1024 ? "repeat(3, 1fr)" : "repeat(6, 1fr)",
                            gap: window.innerWidth < 640 ? "8px" : "16px",
                            marginBottom: "20px"
                        },
                        children: [(0,
                        D.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                padding: "12px",
                                backgroundColor: "#f0fdf4",
                                borderRadius: "8px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "20px",
                                    fontWeight: "bold",
                                    color: "#16a34a",
                                    marginBottom: "4px"
                                },
                                children: [(null === J || void 0 === J ? void 0 : J.systemEfficiency) || 0, "%"]
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "10px" : "12px",
                                    color: "#6b7280"
                                },
                                children: "System Efficiency"
                            })]
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                padding: "12px",
                                backgroundColor: "#eff6ff",
                                borderRadius: "8px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "20px",
                                    fontWeight: "bold",
                                    color: "#3b82f6",
                                    marginBottom: "4px"
                                },
                                children: [e.temperature, "\xb0C"]
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "10px" : "12px",
                                    color: "#6b7280"
                                },
                                children: "Current Temperature"
                            })]
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                padding: "12px",
                                backgroundColor: "#faf5ff",
                                borderRadius: "8px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "20px",
                                    fontWeight: "bold",
                                    color: "#8b5cf6",
                                    marginBottom: "4px"
                                },
                                children: [e.humidity, "%"]
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "10px" : "12px",
                                    color: "#6b7280"
                                },
                                children: "Current Humidity"
                            })]
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                padding: "12px",
                                backgroundColor: "#fff7ed",
                                borderRadius: "8px"
                            },
                            children: [(0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "20px",
                                    fontWeight: "bold",
                                    color: "#f97316",
                                    marginBottom: "4px"
                                },
                                children: e.chargingCount || 0
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "10px" : "12px",
                                    color: "#6b7280"
                                },
                                children: "Charging Sessions"
                            })]
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                textAlign: "center",
                                padding: "12px",
                                backgroundColor: "#fef3c7",
                                borderRadius: "8px"
                            },
                            children: [(0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "16px" : "20px",
                                    fontWeight: "bold",
                                    color: "#f59e0b",
                                    marginBottom: "4px"
                                },
                                children: e.wipeCount || 0
                            }), (0,
                            D.jsx)("div", {
                                style: {
                                    fontSize: window.innerWidth < 640 ? "10px" : "12px",
                                    color: "#6b7280"
                                },
                                children: "Panel Cleanings"
                            })]
                        })]
                    }), (0,
                    D.jsxs)("div", {
                        style: {
                            padding: "16px",
                            backgroundColor: "#f9fafb",
                            borderRadius: "8px"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "600",
                                marginBottom: "12px",
                                color: "#374151"
                            },
                            children: "Real-time Analysis"
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: window.innerWidth < 768 ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                                gap: "12px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Solar Performance"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#f59e0b"
                                    },
                                    children: [(e.solarVoltage / .3 * 100).toFixed(0), "%"]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#6b7280"
                                    },
                                    children: [e.solarVoltage.toFixed(3), "V reading"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Wind Performance"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#3b82f6"
                                    },
                                    children: [(e.windVoltage / .2 * 100).toFixed(0), "%"]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#6b7280"
                                    },
                                    children: [e.windVoltage.toFixed(3), "V reading"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Vehicle Station"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#8b5cf6"
                                    },
                                    children: 1 === e.vehicleOccupied ? "Occupied" : "Available"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#6b7280"
                                    },
                                    children: ["Relay: ", 1 === e.relayState ? "Active" : "Inactive"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Environmental"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#16a34a"
                                    },
                                    children: e.temperature >= 15 && e.temperature <= 35 && e.humidity >= 30 && e.humidity <= 70 ? "Optimal" : "Monitor"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "10px",
                                        color: "#6b7280"
                                    },
                                    children: [e.temperature, "\xb0C, ", e.humidity, "%"]
                                })]
                            })]
                        })]
                    }), c.length > 0 && (0,
                    D.jsxs)("div", {
                        style: {
                            marginTop: "16px",
                            padding: "16px",
                            backgroundColor: "#f0f9ff",
                            borderRadius: "8px"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                fontSize: "14px",
                                fontWeight: "600",
                                marginBottom: "12px",
                                color: "#374151"
                            },
                            children: "Historical Trends "
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                display: "grid",
                                gridTemplateColumns: window.innerWidth < 768 ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                                gap: "12px"
                            },
                            children: [(0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Avg Efficiency"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#16a34a"
                                    },
                                    children: [c.length > 0 ? Math.round(c.reduce( (e, t) => e + t.efficiency, 0) / c.length) : 0, "%"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Avg Temperature"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#3b82f6"
                                    },
                                    children: [c.length > 0 ? Math.round(c.reduce( (e, t) => e + (t.temperature || 25), 0) / c.length) : 0, "\xb0C"]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    padding: "8px",
                                    backgroundColor: "white",
                                    borderRadius: "6px"
                                },
                                children: [(0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#6b7280"
                                    },
                                    children: "Data Points"
                                }), (0,
                                D.jsx)("div", {
                                    style: {
                                        fontSize: "16px",
                                        fontWeight: "bold",
                                        color: "#8b5cf6"
                                    },
                                    children: c.length
                                })]
                            })]
                        })]
                    })]
                }), (0,
                D.jsx)("div", {
                    style: {
                        backgroundColor: "#eff6ff",
                        borderLeft: "4px solid #3b82f6",
                        padding: window.innerWidth < 640 ? "16px" : "24px",
                        borderRadius: "8px"
                    },
                    children: (0,
                    D.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "flex-start"
                        },
                        children: [(0,
                        D.jsx)("div", {
                            style: {
                                flexShrink: "0"
                            },
                            children: (0,
                            D.jsx)(W, {
                                style: {
                                    height: window.innerWidth < 640 ? "16px" : "20px",
                                    width: window.innerWidth < 640 ? "16px" : "20px",
                                    color: "connected" === i ? "#16a34a" : "#f59e0b"
                                }
                            })
                        }), (0,
                        D.jsxs)("div", {
                            style: {
                                marginLeft: "12px"
                            },
                            children: [(0,
                            D.jsxs)("p", {
                                style: {
                                    fontSize: "14px",
                                    color: "#1e40af",
                                    marginBottom: "8px"
                                },
                                children: [(0,
                                D.jsx)("strong", {
                                    children: "SBICS Integration:"
                                }), " Dashboard exclusively using real time data with real-time 3-second updates and 4 AI models analyzing actual sensor data."]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    display: "grid",
                                    gridTemplateColumns: window.innerWidth < 768 ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
                                    gap: "8px",
                                    marginTop: "12px"
                                },
                                children: [(0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#3b82f6",
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0,
                                    D.jsx)(L, {
                                        style: {
                                            height: "12px",
                                            width: "12px",
                                            marginRight: "4px"
                                        }
                                    }), (0,
                                    D.jsxs)("span", {
                                        children: [(0,
                                        D.jsx)("strong", {
                                            children: "AI Models:"
                                        }), " 5 Active"]
                                    })]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#3b82f6",
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0,
                                    D.jsx)(R, {
                                        style: {
                                            height: "12px",
                                            width: "12px",
                                            marginRight: "4px"
                                        }
                                    }), (0,
                                    D.jsxs)("span", {
                                        children: [(0,
                                        D.jsx)("strong", {
                                            children: "Update Rate:"
                                        }), " 3 seconds"]
                                    })]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#3b82f6",
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0,
                                    D.jsx)(O, {
                                        style: {
                                            height: "12px",
                                            width: "12px",
                                            marginRight: "4px"
                                        }
                                    }), (0,
                                    D.jsx)("span", {
                                        children: (0,
                                        D.jsx)("strong", {
                                            children: "Data Source:"
                                        })
                                    })]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        fontSize: "12px",
                                        color: "#3b82f6",
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: [(0,
                                    D.jsx)(A, {
                                        style: {
                                            height: "12px",
                                            width: "12px",
                                            marginRight: "4px"
                                        }
                                    }), (0,
                                    D.jsxs)("span", {
                                        children: [(0,
                                        D.jsx)("strong", {
                                            children: "Mode:"
                                        }), " Real-time analysis"]
                                    })]
                                })]
                            }), (0,
                            D.jsxs)("div", {
                                style: {
                                    marginTop: "12px",
                                    padding: "8px",
                                    backgroundColor: "connected" === i ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)",
                                    borderRadius: "4px",
                                    fontSize: "12px",
                                    color: "connected" === i ? "#16a34a" : "#dc2626"
                                },
                                children: [(0,
                                D.jsx)("strong", {
                                    children: "Connection Status:"
                                }), " ", "connected" === i ? "\u2705 Successfully connected to both Google Sheets - data streaming active" : "\u274c Connection failed - Unable to fetch data. Check sheet permissions and publication settings."]
                            }), e && (0,
                            D.jsxs)("div", {
                                style: {
                                    marginTop: "12px",
                                    padding: "8px",
                                    backgroundColor: "rgba(34, 197, 94, 0.1)",
                                    borderRadius: "4px",
                                    fontSize: "11px",
                                    color: "#16a34a"
                                },
                                children: [(0,
                                D.jsx)("strong", {
                                    children: "\ud83d\udcc8 Data Sample:"
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        marginTop: "4px",
                                        fontFamily: "monospace"
                                    },
                                    children: ["Vehicle: ", e.vehicleOccupied, " | Relay: ", e.relayState, " | Temp: ", e.temperature, "\xb0C | Humidity: ", e.humidity, "% | Solar: ", e.solarVoltage.toFixed(3), "V | Wind: ", e.windVoltage.toFixed(3), "V | Charges: ", e.chargingCount, " | Wipes: ", e.wipeCount]
                                }), (0,
                                D.jsxs)("div", {
                                    style: {
                                        marginTop: "4px",
                                        fontSize: "10px"
                                    },
                                    children: [(0,
                                    D.jsx)("strong", {
                                        children: "Calculated:"
                                    }), "Panel State: ", e.panelCleanState, " | System Efficiency: ", (null === g || void 0 === g ? void 0 : g.efficiency) || 0, "%"]
                                })]
                            })]
                        })]
                    })
                })]
            }), (0,
            D.jsx)("style", {
                children: "\n       @keyframes spin {\n         from { transform: rotate(0deg); }\n         to { transform: rotate(360deg); }\n       }\n       @keyframes pulse {\n         0%, 100% { opacity: 1; }\n         50% { opacity: 0.5; }\n       }\n     "
            })]
        }) : (0,
        D.jsx)("div", {
            style: {
                minHeight: "100vh",
                backgroundColor: "#f9fafb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            },
            children: (0,
            D.jsxs)("div", {
                style: {
                    textAlign: "center",
                    maxWidth: "600px",
                    padding: "20px"
                },
                children: [(0,
                D.jsx)(b, {
                    style: {
                        height: "48px",
                        width: "48px",
                        color: "#ef4444",
                        margin: "0 auto 16px"
                    }
                }), (0,
                D.jsx)("h2", {
                    style: {
                        fontSize: "20px",
                        fontWeight: "bold",
                        marginBottom: "8px",
                        color: "#ef4444"
                    },
                    children: "Connection Error"
                }), (0,
                D.jsx)("p", {
                    style: {
                        color: "#6b7280",
                        marginBottom: "16px"
                    },
                    children: "Unable to connect to dual Google Spreadsheets (GREEN COLUMNS). Please check:"
                }), (0,
                D.jsxs)("ul", {
                    style: {
                        textAlign: "left",
                        color: "#6b7280",
                        marginBottom: "20px",
                        listStyle: "none",
                        padding: 0
                    },
                    children: [(0,
                    D.jsx)("li", {
                        style: {
                            marginBottom: "8px"
                        },
                        children: "\u2713 Both spreadsheets are published to web"
                    }), (0,
                    D.jsx)("li", {
                        style: {
                            marginBottom: "8px"
                        },
                        children: "\u2713 Green columns contain valid data"
                    }), (0,
                    D.jsx)("li", {
                        style: {
                            marginBottom: "8px"
                        },
                        children: "\u2713 Internet connection is stable"
                    }), (0,
                    D.jsx)("li", {
                        style: {
                            marginBottom: "8px"
                        },
                        children: "\u2713 CORS proxy is accessible"
                    })]
                }), (0,
                D.jsx)("button", {
                    onClick: Z,
                    style: {
                        padding: "12px 24px",
                        backgroundColor: "#3b82f6",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "600"
                    },
                    children: "Retry Connection"
                }), (0,
                D.jsxs)("div", {
                    style: {
                        fontSize: "12px",
                        color: "#6b7280",
                        marginTop: "16px"
                    },
                    children: [(0,
                    D.jsx)("p", {
                        children: "Vehicle Sheet ID: 1k20JFHlTVAYTo6Dp9vFHc7tJYYbSLMT5IBgWcMf57b4"
                    }), (0,
                    D.jsx)("p", {
                        children: "Environmental Sheet ID: 1eSnx4pNKM9FwXfqgT8YFEuDwKrP-YdQgYHBNdZA6aBc"
                    })]
                })]
            })
        }) : (0,
        D.jsx)("div", {
            style: {
                minHeight: "100vh",
                backgroundColor: "#f9fafb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
            },
            children: (0,
            D.jsxs)("div", {
                style: {
                    textAlign: "center"
                },
                children: [(0,
                D.jsx)(v, {
                    style: {
                        height: "48px",
                        width: "48px",
                        color: "#3b82f6",
                        margin: "0 auto 16px",
                        animation: "spin 1s linear infinite"
                    }
                }), (0,
                D.jsx)("h2", {
                    style: {
                        fontSize: "20px",
                        fontWeight: "bold",
                        marginBottom: "8px"
                    },
                    children: "Loading SBICS Dashboard"
                }), (0,
                D.jsx)("p", {
                    style: {
                        color: "#6b7280"
                    },
                    children: "Connecting to Dual Google Spreadsheets..."
                }), (0,
                D.jsx)("p", {
                    style: {
                        color: "#6b7280",
                        fontSize: "14px",
                        marginTop: "8px"
                    },
                    children: "Fetching the data..."
                })]
            })
        })
    }
      , $ = e => {
        e && e instanceof Function && n.e(453).then(n.bind(n, 453)).then(t => {
            let {getCLS: n, getFID: r, getFCP: l, getLCP: i, getTTFB: a} = t;
            n(e),
            r(e),
            l(e),
            i(e),
            a(e)
        }
        )
    }
    ;
    l.createRoot(document.getElementById("root")).render((0,
    D.jsx)(r.StrictMode, {
        children: (0,
        D.jsx)(B, {})
    })),
    $()
}
)();
//# sourceMappingURL=main.05f6d5c9.js.map
