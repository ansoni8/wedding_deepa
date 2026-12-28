import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  C as t,
  D as n,
  E as r,
  F as i,
  I as a,
  L as o,
  M as s,
  N as c,
  O as l,
  P as u,
  R as d,
  S as f,
  T as p,
  a as m,
  b as h,
  c as g,
  d as _,
  f as v,
  g as y,
  h as b,
  i as x,
  j as S,
  k as C,
  l as w,
  m as T,
  o as E,
  p as D,
  s as O,
  u as ee,
  v as k,
  w as A,
  x as j,
  y as te,
  z as M,
} from "./react.CH8lQWY-.mjs";
import {
  A as N,
  B as ne,
  C as P,
  D as re,
  E as F,
  F as ie,
  G as ae,
  H as oe,
  I as se,
  L as ce,
  M as le,
  N as ue,
  O as de,
  P as fe,
  R as pe,
  S as me,
  T as he,
  U as I,
  V as ge,
  W as L,
  _ as R,
  a as _e,
  b as ve,
  c as z,
  d as ye,
  f as be,
  h as xe,
  i as Se,
  j as Ce,
  k as we,
  l as Te,
  m as Ee,
  n as De,
  o as Oe,
  p as ke,
  r as Ae,
  s as je,
  u as Me,
  v as Ne,
  w as Pe,
  x as Fe,
  y as Ie,
} from "./motion.BWP_iqxe.mjs";
function Le(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function Re(e) {
  return typeof e == `function`;
}
function ze(e) {
  return typeof e == `boolean`;
}
function B(e) {
  return typeof e == `string`;
}
function V(e) {
  return Number.isFinite(e);
}
function Be(e) {
  return Array.isArray(e);
}
function H(e) {
  return typeof e == `object` && !!e && !Be(e);
}
function Ve(e) {
  for (let t in e) return !1;
  return !0;
}
function He(e) {
  return e === void 0;
}
function Ue(e) {
  return e === null;
}
function We(e) {
  return e instanceof Promise;
}
function Ge(e) {
  return `url('${Le(e)}')`;
}
function Ke(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${
    e
      ? `${e}
`
      : ``
  }In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${
    n
      ? `:
${n}`
      : `.`
  }`;
}
function U(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function qe(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
//! Credit to Astro | MIT License
function Je(e, t) {
  if (!e) return;
  if (document.ariaNotify) {
    document.ariaNotify(e, { priority: t });
    return;
  }
  let n = xt[t];
  n?.isConnected ||
    ((n = document.createElement(`div`)),
    n.setAttribute(`aria-live`, t === `high` ? `assertive` : `polite`),
    n.setAttribute(`aria-atomic`, `true`),
    Object.assign(n.style, { position: `absolute`, transform: `scale(0)` }),
    document.body.append(n),
    (xt[t] = n));
  let r = n;
  ((r.textContent = ``),
    setTimeout(() => {
      let t = St.get(r) === e ? `${e} ` : e;
      ((r.textContent = t), St.set(r, t));
    }, 60));
}
function Ye() {
  return W.location.origin === `https://screenshot.framer.invalid`;
}
function Xe(e, t, n = wt) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!Tt) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) Tt = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = Tt;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function Ze(e) {
  return /^\p{White_Space}*$/u.test(e);
}
function Qe(e) {
  let t = /* @__PURE__ */ new Set();
  for (let n of e.elements)
    $e(n) && !n.disabled && n.name && (n.name.startsWith(`__framer`) || t.add(n.name));
  return Array.from(t);
}
function $e(e) {
  return (
    e instanceof HTMLSelectElement ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLInputElement &&
      ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type))
  );
}
function et(e, t) {
  let n = Array.from(t.keys()).filter((t) => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function tt(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function nt(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? q.variable(e) : e === `` ? `""` : e;
}
function rt(e) {
  return e !== It && e !== Lt;
}
function it(e) {
  for (let t in e) if (rt(t) && e?.[t] === !0) return !0;
  return !1;
}
function at(e) {
  return (
    e.required &&
    e.willValidate &&
    e.type !== `checkbox` &&
    e.type !== `radio` &&
    e.value !== `` &&
    Ze(e.value)
  );
}
function ot(e) {
  let t = e.ownerDocument.createElement(e.tagName === `SELECT` ? `select` : `input`);
  return ((t.required = !0), t.validationMessage);
}
function st({ controlRef: e, onValid: t, onInvalid: n, onChange: r, onBlur: i, onFocus: a }) {
  let o = f.useRef(!1),
    s = f.useRef(),
    c = f.useRef(),
    l = f.useId(),
    u = f.useRef(),
    d = f.useCallback((e, t) => {
      let n = u.current;
      if (t) {
        let t = e.getAttribute(`aria-invalid`);
        ((n?.element !== e || t !== `true`) && (u.current = { element: e, value: t }),
          t !== `true` && e.setAttribute(`aria-invalid`, `true`));
      } else
        n &&
          (n.element === e &&
            e.getAttribute(`aria-invalid`) === `true` &&
            (n.value === null
              ? e.removeAttribute(`aria-invalid`)
              : n.value !== `true` && e.setAttribute(`aria-invalid`, n.value)),
          (u.current = void 0));
    }, []),
    p = f.useCallback(
      (e, t) => {
        let n = c.current,
          r = (e.getAttribute(`aria-describedby`) ?? ``).split(/\s+/u).filter((e) => e && e !== l);
        t
          ? (n ||
              ((n = e.ownerDocument.createElement(`div`)),
              (n.id = l),
              (n.hidden = !0),
              e.ownerDocument.body.append(n),
              (c.current = n)),
            n.textContent !== e.validationMessage && (n.textContent = e.validationMessage),
            r.push(l))
          : (n?.remove(), (c.current = void 0));
        let i = r.join(` `);
        i && e.getAttribute(`aria-describedby`) !== i
          ? e.setAttribute(`aria-describedby`, i)
          : !i && e.hasAttribute(`aria-describedby`) && e.removeAttribute(`aria-describedby`);
      },
      [l]
    ),
    m = f.useCallback(
      (e, t = !1) => {
        if (!e.willValidate) return !1;
        let n = s.current,
          r = e.validity.customError && (n?.element !== e || n.message !== e.validationMessage),
          i = o.current,
          a = at(e);
        if (r) s.current = void 0;
        else {
          let t = a ? ot(e) : ``;
          ((t || e.validity.customError) && e.setCustomValidity(t),
            (s.current = t ? { element: e, message: t } : void 0));
        }
        return (
          (o.current = t || (i && !e.validity.valid)),
          d(e, o.current),
          (i || o.current) && p(e, o.current),
          i && !o.current
        );
      },
      [d, p]
    );
  (f.useEffect(function () {
    return () => {
      (c.current?.remove(), (c.current = void 0));
    };
  }, []),
    f.useEffect(function () {
      let n = e.current;
      n ? m(n) && t?.() : (c.current?.remove(), (c.current = void 0));
    }));
  let h = f.useCallback(
      (e) => {
        let t = e.currentTarget,
          r = t.form ?? t,
          i = e.type === `invalid` && !Rt.has(r);
        if (i) {
          Rt.add(r);
          let e = (e) => {
              let t = e.target;
              (t instanceof HTMLInputElement ||
                t instanceof HTMLSelectElement ||
                t instanceof HTMLTextAreaElement) &&
                (t.form ?? t) === r &&
                e.preventDefault();
            },
            i = t.ownerDocument;
          (n && (r.addEventListener(`invalid`, e, !0), i.addEventListener(`invalid`, e, !0)),
            setTimeout(() => {
              (Rt.delete(r),
                r.removeEventListener(`invalid`, e, !0),
                i.removeEventListener(`invalid`, e, !0));
            }, 0));
        }
        if (!n) return;
        e.preventDefault();
        let a = o.current;
        (m(t, !0),
          i && (t.ownerDocument.activeElement === t && Je(t.validationMessage, `high`), t.focus()),
          a || n(e));
      },
      [n, m]
    ),
    g = f.useCallback(
      (e) => {
        let n = m(e.currentTarget);
        (r?.(e), n && (e.target.reportValidity(), t?.()));
      },
      [t, r, m]
    ),
    _ = f.useCallback(
      (e) => {
        n
          ? o.current || (it(e.currentTarget.validity) || at(e.currentTarget) ? h(e) : i?.(e))
          : i?.(e);
      },
      [h, i, n]
    );
  return f.useMemo(() => ({ onInvalid: h, onChange: g, onBlur: _, onFocus: a }), [h, g, _, a]);
}
function ct(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return lt(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return ut(r);
    case `lower-roman`:
    case `upper-roman`:
      return ft(r);
    default:
      return lt(r);
  }
}
function lt(e) {
  return String(e).length;
}
function ut(e) {
  let t = 1;
  for (; dt(t) < e;) t++;
  return t;
}
function dt(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function ft(e) {
  let t = 0;
  for (let n of Ut) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
var pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  W,
  xt,
  St,
  Ct,
  G,
  wt,
  Tt,
  Et,
  Dt,
  K,
  Ot,
  kt,
  At,
  jt,
  q,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut;
function Wt() {
  return (Wt = e(() => {
    (o(),
      p(),
      (pt = () => {}),
      (mt = M !== void 0),
      (ht =
        mt &&
        (d.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(d.userAgent))),
      (gt = mt && typeof M.requestIdleCallback == `function`),
      (_t = gt ? M.requestIdleCallback : setTimeout),
      (vt = () => pt),
      (yt = () => !0),
      (bt = () => !1),
      (W = mt
        ? M
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (xt = {}),
      (St = /* @__PURE__ */ new WeakMap()),
      (Ct = { target: Ye() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (G = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => Ct.target,
        hasRestrictions: () => {
          let e = Ct.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (wt = /* @__PURE__ */ new Set()),
      (Et = `__framer`),
      (Dt = /* @__PURE__ */ (function (e) {
        return (
          (e.Padding = `--framer-input-padding`),
          (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
          (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
          (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
          (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
          (e.CornerShape = `--framer-input-corner-shape`),
          (e.BorderColor = `--framer-input-border-color`),
          (e.BorderTopWidth = `--framer-input-border-top-width`),
          (e.BorderRightWidth = `--framer-input-border-right-width`),
          (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
          (e.BorderLeftWidth = `--framer-input-border-left-width`),
          (e.BorderStyle = `--framer-input-border-style`),
          (e.Background = `--framer-input-background`),
          (e.FontFamily = `--framer-input-font-family`),
          (e.FontWeight = `--framer-input-font-weight`),
          (e.FontSize = `--framer-input-font-size`),
          (e.FontColor = `--framer-input-font-color`),
          (e.FontStyle = `--framer-input-font-style`),
          (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
          (e.FontTextAlignment = `--framer-input-font-text-alignment`),
          (e.FontLineHeight = `--framer-input-font-line-height`),
          (e.FontOpenType = `--framer-input-font-open-type-features`),
          (e.FontVariationAxes = `--framer-input-font-variation-axes`),
          (e.PlaceholderColor = `--framer-input-placeholder-color`),
          (e.BoxShadow = `--framer-input-box-shadow`),
          (e.FocusedBorderColor = `--framer-input-focused-border-color`),
          (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
          (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
          (e.FocusedBackground = `--framer-input-focused-background`),
          (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
          (e.FocusedTransition = `--framer-input-focused-transition`),
          (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
          (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
          (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
          (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
          (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
          (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
          (e.InvalidTextColor = `--framer-input-invalid-text-color`),
          (e.IconBackgroundImage = `--framer-input-icon-image`),
          (e.IconMaskImage = `--framer-input-icon-mask-image`),
          (e.IconColor = `--framer-input-icon-color`),
          (e.IconContent = `--framer-input-icon-content`),
          (e.WrapperHeight = `--framer-input-wrapper-height`),
          e
        );
      })({})),
      (K = Dt),
      (Ot = `framer-form-input`),
      (kt = `framer-form-input-wrapper`),
      (At = `framer-form-input-empty`),
      (jt = `framer-form-input-forced-focus`),
      (q = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (U(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${nt(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            U(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (Mt = [
        q(`.${Ot}`, {
          padding: q.variable(K.Padding),
          background: `transparent`,
          fontFamily: q.variable(K.FontFamily),
          fontWeight: q.variable(K.FontWeight),
          fontSize: q.variable(K.FontSize),
          fontStyle: q.variable(K.FontStyle),
          color: q.variable(K.FontColor),
          fontFeatureSettings: q.variable(K.FontOpenType),
          fontVariationSettings: q.variable(K.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: q.variable(K.WrapperHeight, `100%`),
          letterSpacing: q.variable(K.FontLetterSpacing),
          textAlign: q.variable(K.FontTextAlignment),
          lineHeight: q.variable(K.FontLineHeight),
        }),
        q(`.${Ot}:focus-visible`, { outline: `none` }),
      ]),
      (Nt = [q(`.${kt}`, { overflow: `hidden` })]),
      (Pt = `var(${K.BorderTopWidth}) var(${K.BorderRightWidth}) var(${K.BorderBottomWidth}) var(${K.BorderLeftWidth})`),
      (Ft = [
        `.${kt}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${K.BorderRadiusTopLeft});
        border-top-right-radius: var(${K.BorderRadiusTopRight});
        border-bottom-right-radius: var(${K.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${K.BorderRadiusBottomLeft});
        corner-shape: var(${K.CornerShape});
        border-color: var(${K.BorderColor});
        border-top-width: var(${K.BorderTopWidth});
        border-right-width: var(${K.BorderRightWidth});
        border-bottom-width: var(${K.BorderBottomWidth});
        border-left-width: var(${K.BorderLeftWidth});
        border-style: var(${K.BorderStyle});
        transition: var(${K.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (It = `customError`),
      (Lt = `valid`),
      (Rt = /* @__PURE__ */ new WeakSet()),
      (zt = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `16px`,
        maskRepeat: `no-repeat`,
        maskSize: `16px`,
        backgroundColor: q.variable(K.IconColor),
      }),
      (Bt = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `16px`,
        boxSizing: `content-box`,
        padding: q.variable(K.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...zt,
      }),
      (Vt = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      (Ht = `--max-list-digits`),
      (Ut = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]));
  }))();
}
function Gt(e, t, n) {
  if (Hm.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (Hm.set(e, t), t))
    .catch((t) => {
      throw (Hm.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(pt), Hm.set(e, r));
}
function Kt(e, t) {
  mt && (Um.set(e, t), Wm.has(e) && Gt(e, t, `registered loader ${e}`));
}
function qt() {
  if (!mt) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(Gm),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    Wm.add(i);
    let a = Um.get(i);
    a
      ? Gt(i, a, `registered loader ${i}`)
      : r &&
        Gt(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function Jt(e) {
  return typeof e == `object` && !!e && !b(e) && qm in e;
}
function Yt(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function Xt(e, t = `default`, n) {
  n && Kt(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !Hm.has(n)) return;
      let e = Hm.get(n);
      We(e) ? s(() => e) : (i = Yt(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : (r ||= e()
            .then((e) => {
              let n = Yt(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
    c = !1,
    l = T(function (t, r) {
      if (
        (h(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && Km !== void 0 && Km.add(n), !i)) throw s(e);
      return /* @__PURE__ */ O(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function Zt(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function Qt(e) {
  return e === null || !(Ym in e) ? !1 : typeof e.equals == `function`;
}
function $t(e, t) {
  return e === t || (e !== e && t !== t);
}
function en(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!$t(e[r], t[r])) return !1;
  return !0;
}
function tn(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!cn(e[r], t[r], !0)) return !1;
  return !0;
}
function nn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!$t(r, t.get(n))) return !1;
  return !0;
}
function rn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!cn(r, t.get(n), !0)) return !1;
  return !0;
}
function an(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function on(e, t) {
  let n = Jm(e);
  if (n.length !== Jm(t).length) return !1;
  for (let r of n)
    if (!Zt(t, r) || (!(r === `_owner` && Zt(e, `$$typeof`) && e.$$typeof) && !$t(e[r], t[r])))
      return !1;
  return !0;
}
function sn(e, t) {
  let n = Jm(e);
  if (n.length !== Jm(t).length) return !1;
  for (let r of n)
    if (!Zt(t, r) || (!(r === `_owner` && Zt(e, `$$typeof`) && e.$$typeof) && !cn(e[r], t[r], !0)))
      return !1;
  return !0;
}
function cn(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? tn(e, t) : en(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? rn(e, t) : nn(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return an(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? Qt(e) && Qt(t)
        ? e.equals(t)
        : n
          ? sn(e, t)
          : on(e, t)
      : !1;
}
function ln(e, t, n = !0) {
  try {
    return cn(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function un(e) {
  return f.useCallback((t) => e[t], [e]);
}
function dn({ api: e, children: t }) {
  return /* @__PURE__ */ O(Xm.Provider, { value: e, children: t });
}
function fn() {
  return f.useContext(Xm);
}
function pn({ routes: e, children: t }) {
  let n = un(e),
    r = s(() => ({ getRoute: n }), [n]);
  return /* @__PURE__ */ O(Xm.Provider, { value: r, children: t });
}
function mn() {
  let e = fn(),
    t = S(Qm),
    n = t?.routeId ?? e.currentRouteId,
    r = t?.routeId ? t.pathVariables : e.currentPathVariables,
    i = t?.routeId ? void 0 : e.currentCanonicalPathVariables,
    a = n ? e.getRoute?.(n) : void 0;
  return s(() => {
    if (n && a) return { ...a, id: n, pathVariables: r, canonicalPathVariables: i };
  }, [i, n, r, a]);
}
function hn() {
  let e = mn();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function gn(e) {
  let t = mn(),
    n = f.useRef(t);
  !ln(n.current, t) && t && ((n.current = t), e(t));
}
function _n(e) {
  let t = fn();
  if (e) return t.getRoute?.(e);
}
function vn(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function yn(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function bn(e, t) {
  let n = mn(),
    r = _n(t) ?? n;
  return f.useMemo(() => (r ? vn(r, e) : e), [e, r]);
}
function xn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > ih);
}
function Sn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > rh);
}
function Cn(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function wn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function Tn(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function En(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function Dn(e, t, n) {
  return On(JSON.parse(e), t, n);
}
function On(e, t, n) {
  let r = En(uh, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(sh(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!Sn(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!xn(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function kn(e, t, n = `lazy`) {
  switch ((W.__framer_events?.push([e, An(t), n]), e)) {
    case `published_site_click`: {
      let e = t,
        { trackingId: n, href: r } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: n, href: r, ...jn(e) } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:formsubmit`, { detail: { trackingId: n, ...jn(e) } })
        );
      break;
    }
    case `published_site_pageview`: {
      let e = t;
      document.dispatchEvent(
        new CustomEvent(`framer:pageview`, { detail: { framerLocale: e.framerLocale, ...jn(e) } })
      );
      break;
    }
    case `published_site_trigger_invoke`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: n, ...jn(e) } })
        );
      break;
    }
  }
}
function An(e) {
  if (!(`controlWebPageId` in e) && !(`abTestingVariantName` in e)) return e;
  let { controlWebPageId: t, abTestingVariantName: n, ...r } = e;
  return r;
}
function jn({ abTestId: e, webPageId: t, controlWebPageId: n, abTestingVariantName: r }) {
  return {
    abTestId: e,
    abTestingVariantId: n === void 0 ? void 0 : (t ?? void 0),
    abTestingVariantName: n === void 0 ? void 0 : r,
    webPageId: n ?? t,
  };
}
function Mn(e) {
  return B(e) && (e === `` || dh.test(e));
}
function Nn() {
  return {
    [fh.QueryCache]: /* @__PURE__ */ new Map(),
    [fh.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
    [fh.ServerDatabaseClient]: /* @__PURE__ */ new Map(),
  };
}
function Pn(e) {
  let t = mt ? M.__framer_handover : void 0;
  return t ? t.then(e) : e();
}
function Fn() {
  if (!mt) return;
  if (ph !== void 0) return ph;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      ph = Dn(e.text) ?? Nn();
    } catch (e) {
      ((ph = Nn()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      _t(() => {
        (e?.remove(), (e = null));
      }),
      ph
    );
  }
}
function In(e, t) {
  let n = Fn();
  return n ? n[e].has(t) : !1;
}
function Ln(e, t) {
  let n = Fn();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (_t(() => r.delete(t)), i);
}
function Rn(e) {
  return e?.id ?? `default`;
}
function zn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function Bn(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (_h.has(n)) return _h.get(n);
    let r = new yh(n, t);
    return (_h.set(n, r), r);
  };
}
function Vn({ children: e, collectionUtils: t }) {
  let n = s(() => ({ get: Bn(t) }), [t]);
  return /* @__PURE__ */ O(vh.Provider, { value: n, children: e });
}
function Hn() {
  return S(vh);
}
function Un({ client: e, children: t }) {
  return /* @__PURE__ */ O(bh.Provider, { value: e, children: t });
}
function Wn() {
  return S(bh);
}
function Gn(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function Kn() {
  return d === void 0 ? void 0 : d;
}
function qn() {
  let e = Kn();
  return e ? Sh.test(e.platform) : !1;
}
function Jn() {
  let e = Kn();
  return e
    ? Ch.test(e.platform)
      ? !0
      : wh.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function Yn() {
  return qn() || Jn();
}
function Xn() {
  let e = Kn();
  return e ? Th.test(e.userAgent) : !1;
}
function Zn() {
  let e = Kn();
  return e ? Eh.test(e.userAgent) && Dh.test(e.vendor) && !Xn() : !1;
}
function Qn() {
  let e = Kn();
  return e ? Oh.test(e.userAgent) && kh.test(e.vendor) : !1;
}
function $n() {
  let e = Kn();
  return e ? Ah.test(e.userAgent) : !1;
}
function er() {
  return typeof document == `object`;
}
function tr() {
  let e = Kn();
  if (!e) return -1;
  let t = jh.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function nr() {
  let e = Kn();
  return e ? Mh.test(e.userAgent) : !1;
}
function rr() {
  return !1;
}
function ir(e) {
  return Yn() ? e.metaKey : e.ctrlKey;
}
function ar() {}
async function or() {}
function sr() {
  if (typeof scheduler < `u`) return scheduler;
}
function cr(e, t) {
  let n = e?.priority,
    r = sr();
  return n === `background`
    ? (t?.() ?? Gn(1))
    : r?.yield
      ? r.yield(e).catch(ar)
      : r?.postTask
        ? r.postTask(ar, e).catch(ar)
        : t
          ? t()
          : n === `user-blocking`
            ? Ih
            : Gn(0);
}
function lr(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    er() && (document.addEventListener(`visibilitychange`, s), M.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, Lh),
        e(() => {
          cr(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return er()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : cr(a, t);
    return i ? u(o) : o;
  }
  function f(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function p(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? Nh : Ph),
        s = er() && document.hidden ? Fh : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return f(a, e, o);
  }
  function m(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !er() && !t ? (n ? void 0 : Ih) : n ? p(i, r) : d(i);
  }
  return m;
}
function ur(e, t = !1) {
  let n = ``;
  if (M !== void 0) {
    if (t) n = M.location.search;
    else {
      let e = M.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? M.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? dr(n, e) : e;
}
function dr(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== Bh && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function fr(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(Vh)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !B(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = We(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = We(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = We(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function pr(e, t) {
  return t ? `/${t}${e}` : e;
}
async function mr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await fr(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = pr(u.path, t.slug)),
    o && u.path && (u.path = ur(u.path, !0)),
    u
  );
}
async function hr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(Vh)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (B(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function gr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await hr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function _r({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await gr({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await mr({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return ln(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
function vr() {
  return f.useContext(Wh);
}
function yr() {
  let e = Hn(),
    t = Wn(),
    { getRoute: n } = fn(),
    { activeLocale: r, locales: i } = vr();
  return C(
    (a, o, s) => {
      if (!a || !n) return;
      let c = n(a),
        { pathVariables: l } = o;
      return xr(
        c,
        {
          routeId: a,
          pathVariables: l,
          locale: o.locale ?? r ?? void 0,
          locales: i,
          collectionUtils: e,
          serverDatabaseClient: t,
        },
        s
      );
    },
    [n, e, t, r, i]
  );
}
function br(e, t = !0) {
  let n = yr();
  h(() => {
    if (t && Kh) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function xr(e, t, n = {}) {
  if (!Kh || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !Jt(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await zh({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await Sr(n, e, t, r));
    } catch {}
  }
}
async function Sr(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await _r({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === eh),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
      serverDatabaseClient: n.serverDatabaseClient,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function Cr() {
  if (qh) return;
  qh = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (M.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((M.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), kn(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function wr({ children: e, value: t }) {
  return /* @__PURE__ */ O(Jh.Provider, { value: t, children: e });
}
function Tr() {
  return f.useContext(Jh);
}
function Er(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function Dr(e) {
  let t = Yh,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < Xh;) ((n = e.next(t)), r.push(n.value), (t += Yh));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - Yh }
  );
}
function Or(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function kr(e) {
  let { innerWidth: t, innerHeight: n } = M,
    [r, i] = Or(e.x),
    [a, o] = Or(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function Ar(e) {
  let [t, n] = Or(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function jr(e) {
  let { x: t, y: n } = kr(e);
  return Math.hypot(Math.max(t, M.innerWidth - t), Math.max(n, M.innerHeight - n));
}
function Mr(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Nr(e) {
  return e ? Qh[e] : void 0;
}
function Pr(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Fr(t)) {
    let { easing: e, duration: n } = Dr(
      de({ keyframes: [0, 1], ...Ir(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Nr(n?.mask?.type),
    o = Mr(n, `start`, e, a),
    s = Mr({ ...$h, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Fr(e) {
  return e.type === `spring`;
}
function Ir(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function Lr({ exit: e = tg, enter: t }) {
  let n = document.createElement(`style`);
  n.id = eg;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Pr(`exit`, e)),
    (r += Pr(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function Rr() {
  _t(() => {
    R.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(eg);
      e && document.head.removeChild(e);
    });
  });
}
function zr() {
  return !!document.startViewTransition;
}
function Br(e) {
  return new Promise((t) => {
    R.render(() => {
      (performance.mark(`framer-vt-style`), Lr(e), t());
    });
  });
}
async function Vr(e, t, n) {
  if (!zr()) {
    e();
    return;
  }
  if ((await Br(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      n?.aborted || (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(ng),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), Rr());
      })
      .catch(ng),
    r
  );
}
function Hr() {
  let e = Tr(),
    t = j(void 0);
  return (
    h(() => {
      t.current &&= (t.current(), void 0);
    }),
    C(
      (n, r, i, a) => {
        let o = Er(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return Vr(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function Ur(e, t) {
  _t(() => {
    let n = new URL(e, t);
    n.search = ``;
    let r = document.querySelector(ig);
    if (r) {
      r.setAttribute(`href`, n.toString());
      return;
    }
    let i = document.querySelector(rg),
      a = i?.getAttribute(`href`);
    if (!i || !a) return;
    let o = new URL(a, document.baseURI);
    ((o.hash = n.hash), i.setAttribute(`href`, o.toString()));
  });
}
function Wr(e, t) {
  _t(() => {
    let n = document.querySelector(rg);
    if (!e || document.querySelector(ig)) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = M.location.hash));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function Gr(e) {
  _t(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(ig)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (t && r.has(t)) || e.remove();
    }
  });
}
function Kr(e, t, r, i = n) {
  i(() => {
    let t = async (e) => (await zh({ ...r, continueAfter: `paint` }), e()),
      n = t(e);
    return () => {
      (async () => {
        let e = await n;
        e && t(e);
      })();
    };
  }, t);
}
function qr(e) {
  let t = j(/* @__PURE__ */ new Set());
  return (
    Kr(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    C(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function Jr(e) {
  return H(e) && `routeId` in e;
}
function Yr(e = M.history.state) {
  return Jr(e) ? e : void 0;
}
function Xr(e) {
  return e?.entryId;
}
function Zr(e) {
  og = e;
}
function Qr() {
  return og;
}
function $r() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function ei(e, t) {
  return ti(e, Xr(e) ?? Xr(t));
}
function ti(e, t = $r()) {
  return { ...e, entryId: t };
}
function ni(e, t) {
  (performance.mark(`framer-history-replace`), Zr(ei(e, Yr())), t && Ur(t, M.location.href));
  let n =
    !t || t === M.location.href
      ? M.History.prototype.replaceState.bind(M.history)
      : M.history.replaceState.bind(M.history);
  try {
    n(og, ``, t);
  } catch {}
}
function ri(e) {
  (performance.mark(`framer-history-replace`),
    Zr(ti(e)),
    History.prototype.replaceState.call(M.history, og, ``, void 0));
}
function ii(e, t) {
  (performance.mark(`framer-history-push`), Zr(ti(e)), Ur(t, M.location.href), Cr());
  try {
    M.history.pushState(og, ``, t);
  } catch {}
}
function ai({
  disabled: e,
  routes: t,
  routeId: r,
  initialPathVariables: i,
  initialLocaleId: a,
  initialContentLocaleId: o,
  initialCanonicalPathVariables: s,
}) {
  let c = j(!1),
    l = j();
  return (
    n(() => {
      if (e || c.current) return;
      c.current = !0;
      let n = Yr();
      if (n && t[n.routeId]?.page) {
        let e = performance.getEntriesByType?.(`navigation`)[0];
        if (e?.type === `back_forward` && new URL(e.name).pathname !== M.location.pathname) {
          l.current = n;
          return;
        }
      }
      performance.mark(`framer-history-set-initial-state`);
      let u = M.location.hash ? M.location.hash.slice(1) : void 0;
      ni({
        ...n,
        routeId: r,
        hash: u,
        pathVariables: i,
        localeId: a,
        contentLocaleId: o,
        canonicalPathVariables: s,
      });
    }, []),
    l
  );
}
function oi(e, t, r, i) {
  let a = Hr(),
    o = qr(`framer-route-change`),
    { onHistoryTraversal: s, usesCustomScrollRestoration: c } = e,
    l = c ? `manual` : `after-transition`,
    u = j(void 0),
    d = C(() => {
      (u.current?.resolve(), (u.current = void 0));
    }, []),
    f = C(
      async ({ state: e }) => {
        if (!Jr(e)) return;
        let n = o({ popstate: !0 }),
          i = yn();
        (n.promise.finally(i), Xr(Qr()) !== (Xr(e) ?? Xr(Yr())) && s(), Zr(e));
        let {
            routeId: c,
            hash: u,
            pathVariables: f,
            localeId: p,
            contentLocaleId: m,
            canonicalPathVariables: h,
          } = e,
          g = B(u) ? u : M.location.hash ? M.location.hash.slice(1) : void 0,
          _ = !1,
          v = () => {
            _ ||=
              (r(
                c,
                B(p) ? p : void 0,
                g,
                M.location.pathname + M.location.search + M.location.hash,
                H(f) ? f : void 0,
                m,
                h,
                !0,
                n,
                !1
              ),
              !0);
          },
          y = l === `after-transition`;
        (await Promise.resolve(a(t.current, c, v))
          .then((e) => e?.updateCallbackDone)
          .catch(v)
          .finally(() => {
            y || d();
          }),
          await n.promise,
          y && d(),
          await M.navigation?.transition?.finished.catch(pt),
          ag(),
          Ur(M.location.href));
      },
      [t, o, s, d, r, a, l]
    ),
    p = C(
      (e) => {
        e.navigationType === `traverse` &&
          e.canIntercept &&
          Jr(e.destination?.getState()) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                u.current = { resolve: e, reject: t };
              }),
                (u.current = void 0));
            },
            scroll: l,
          });
      },
      [l]
    );
  n(() => {
    if (
      (M.addEventListener(`popstate`, f),
      sg && M.navigation.addEventListener(`navigate`, p),
      i?.current)
    ) {
      let e = i.current;
      ((i.current = void 0), f({ state: e }));
    }
    return () => {
      (M.removeEventListener(`popstate`, f), sg && M.navigation.removeEventListener(`navigate`, p));
    };
  }, [f, i, p]);
}
async function si(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((M.location.href = M.location.origin + e), !0)
  );
}
function ci() {
  let e = Hn();
  return C((t) => li({ ...t, collectionUtils: e }), [e]);
}
async function li({ sitePrefix: e, ...t }) {
  let n = await mr(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!B(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await si(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function ui(e) {
  let t = j(Promise.resolve()),
    n = j(),
    r = C(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return C(
    (e, i, a) => {
      sg
        ? ((t.current = e),
          (n.current = i),
          M.navigation.addEventListener(`navigate`, r),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), M.navigation.removeEventListener(`navigate`, r));
          }))
        : a?.();
    },
    [r]
  );
}
function di(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`;) t++;
  for (; n > t && e[n - 1] === `-`;) n--;
  return e.slice(t, n);
}
function fi(e) {
  return di(e.trim().toLowerCase().replace(cg, `-`));
}
function pi({ children: e, value: t }) {
  return /* @__PURE__ */ O(ug.Provider, { value: t, children: e });
}
function mi() {
  return S(ug);
}
function hi(e, t) {
  let n = k(() => ({ inputs: t, result: e() }))[0],
    r = j(!0),
    i = j(n),
    a =
      r.current || (t && i.current.inputs && ln(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    h(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function gi(e, t) {
  return hi(() => e, t);
}
function _i() {
  return M.location.search;
}
function vi() {
  return ``;
}
function yi(e) {
  return (
    fg.add(e),
    M.addEventListener(`popstate`, e),
    () => {
      (fg.delete(e), M.removeEventListener(`popstate`, e));
    }
  );
}
function bi() {
  for (let e of fg) e();
}
function xi({ children: e, routerRenderKey: t, currentRouteId: n, isNavigationCommitPending: r }) {
  let i = mi() === `preview`,
    [a, o] = k({ routeId: n, search: `` });
  i && a.routeId !== n && o({ routeId: n, search: `` });
  let s = a.search,
    c = j(t);
  dg(() => {
    c.current = t;
  }, [t]);
  let d = l(yi, _i, vi),
    f = te(d),
    p = t !== te(t),
    m = i ? s : p ? d : f,
    h = C(
      async (e) => {
        if (i) {
          u(() => {
            o((t) =>
              t.routeId === n
                ? { routeId: n, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let a = r(),
          s = t;
        if ((await zh({ continueAfter: `paint` }), a || r() || c.current !== s)) return;
        let l = Yr();
        if (!l) return;
        let d = new URL(M.location.href),
          f = e(d.searchParams).toString();
        d.search = f;
        let p = l.queryParamBackAnchorSearch,
          m = M.location.search.slice(1),
          h = p === void 0 && f !== m,
          g = p !== void 0 && f === p,
          _ = { ...l, queryParamBackAnchorSearch: g ? void 0 : (p ?? (h ? m : void 0)) },
          v = d.toString();
        (h || g ? ii(_, v) : ni(_, v), bi());
      },
      [n, r, i, t]
    ),
    g = hi(() => ({ urlSearchParams: new URLSearchParams(m), replaceSearchParams: h }), [m, h]);
  return /* @__PURE__ */ O(pg.Provider, { value: g, children: e });
}
function Si(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = Ci(e),
    [r, i] = Ci(t),
    a = wi(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function Ci(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function wi(e, t) {
  if (e === t || ((e = `/` + Ti(e)), (t = `/` + Ti(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = gg(e, 1 + s);
    if (n !== gg(t, 1 + s)) break;
    n === hg && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (gg(t, 1 + s) === hg) return vg(t, 1 + s + 1);
      if (s === 0) return vg(t, 1 + s);
    } else r > a && (gg(e, 1 + s) === hg ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || gg(e, s) === hg) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${vg(t, 1 + o)}`;
}
function Ti(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = gg(e, o);
    else if (bg(a)) break;
    else a = hg;
    if (bg(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || gg(t, t.length - 1) !== mg || gg(t, t.length - 2) !== mg) {
            if (t.length > 2) {
              let e = _g(t, yg);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = vg(t, 0, e)), (n = t.length - 1 - _g(t, yg))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${yg}${vg(e, r + 1, o)}`) : (t = vg(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === mg && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function Ei(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || M.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Di(e, t) {
  let n = e.replace(Vh, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Oi(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Di(i, r);
  }
  if (e.includes(`:`)) return Di(e, r);
  let i = t.elements?.[e];
  return i ? Di(i, r) : e;
}
function ki(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: f,
  }
) {
  let p;
  if ((i && e && (p = Oi(i, e, o)), l)) return p ?? ``;
  let m = t ?? `/`;
  (n && d && (m = n[d] ?? m), r && (m = m.replace(Vh, (e, t) => String(r[t] || e))));
  let h = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (h = h.replace(Vh, (e, t) => String(a[t] || e)));
  let g = !!(m === h && p),
    _ = !g && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && m !== h;
  if (s) {
    if (g) return `#${p}`;
    if (xg.has(m) && M !== void 0) {
      let e = Ei(u);
      h = Si(M.location.pathname, e + h);
    } else h = Si(m, h);
  } else h = pr(h, f);
  let v = g || _;
  return ((c || v) && (h = ur(h, v)), p && (h = `${h}#${p}`), h);
}
function Ai(e, t) {
  let n = document.currentScript?.parentElement;
  n &&
    n.addEventListener(`submit`, (r) => {
      n.hasAttribute(e) || (r.preventDefault(), n.setAttribute(t, ``));
    });
}
function ji() {
  return `(${Ai.toString()})("${wg}","${Tg}")`;
}
function Mi(e, t) {
  h(() => {
    let n = e.current;
    if (!n || (n.setAttribute(wg, ``), !n.hasAttribute(Tg))) return;
    n.removeAttribute(Tg);
    let r = !1;
    return (
      queueMicrotask(() => {
        r || (n.reportValidity() && t(n));
      }),
      () => {
        r = !0;
      }
    );
  }, []);
}
function Ni() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[Sg] = 1), e);
}
function Pi() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[Sg] = 1), e);
}
function Fi(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function Ii(e) {
  return Sg in e && e[Sg] === 1;
}
function Li(e) {
  return Cg in e.nativeEvent && e.nativeEvent[Cg] === 1;
}
function Ri(e) {
  let t = j(!1),
    n = j(null),
    r = l(vt, bt, Eg);
  return (
    h(() => {
      if (!r) return;
      let i = n.current;
      if (t.current || !i) return;
      t.current = !0;
      let a = Fi(i),
        o = i[a];
      if (o === (a === `checked` ? !!e : e)) return;
      if (i.type === `radio` && o === !0) {
        ((i.checked = !1), i.dispatchEvent(Pi()));
        return;
      }
      if (a === `checked`) {
        let e = Pi();
        ((e[Cg] = 1), i.dispatchEvent(e), i.dispatchEvent(Pi()));
        return;
      }
      if (i.nodeName === `SELECT`) {
        i.dispatchEvent(Ni());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), a)?.set;
      if (!s) return;
      s.call(i, ``);
      let c = Ni();
      ((c[Cg] = 1),
        i.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(i, o), i.dispatchEvent(Ni()));
        }));
    }, [r]),
    n
  );
}
function zi() {
  if (!Dg) return;
  ((kg = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  Dg.forEach((n) => t.addEventListener(n, Og, e));
}
function Bi() {
  return (
    h(() => {
      if (!kg || !Dg) return;
      let e = { capture: !0 },
        t = document.body;
      (Dg.forEach((n) => t.removeEventListener(n, Og, e)),
        (Dg = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function Vi(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function Hi(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function Ui() {
  ((jg = new Ag()), jg.render.markStart());
}
function Wi() {
  (c(() => {
    jg?.useInsertionEffects.markRouterStart();
  }, []),
    n(() => {
      jg?.useLayoutEffects.markRouterStart();
    }, []),
    h(() => {
      jg?.useEffects.markRouterStart();
    }, []));
}
function Gi() {
  (c(() => {
    (jg?.render.markEnd(), jg?.useInsertionEffects.markStart());
  }, []),
    n(() => {
      (jg?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? R.read(() => {
              (jg?.browserRendering.requestAnimationFrame.markStart(),
                jg?.unattributedHydrationOverhead.measure());
            })
          : (Mg = !0));
    }, []),
    h(() => {
      (jg?.useEffects.markStart(),
        jg?.browserRendering.hasStarted ||
          (jg?.mutationEffects.measure(), jg?.useEffects.markAreSynchronous()));
    }, []));
}
function Ki() {
  (c(() => {
    jg?.useInsertionEffects.markEnd();
  }, []),
    n(() => {
      (jg?.useLayoutEffects.markEnd(),
        Mg ||
          document.visibilityState !== `visible` ||
          R.read(() => {
            (jg?.browserRendering.requestAnimationFrame.markEnd(),
              zh().then(() => {
                jg?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    h(() => {
      jg?.useEffects.markEnd();
    }, []));
}
function qi() {
  return (Gi(), null);
}
function Ji() {
  return (Ki(), null);
}
function Yi(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return f.isValidElement(e) ? f.cloneElement(e, n) : /* @__PURE__ */ O(e, { ...n });
}
function Xi() {
  return Ig;
}
function Zi(e) {
  if (Lg?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      U(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: ea(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          U(t, `localizedPath must be defined`);
          let i = ea(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    Lg = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: Lg.pathRoutes,
    paths: Lg.paths,
    pathRoutesLocalized: Lg.pathRoutesLocalized,
    pathsLocalized: Lg.pathsLocalized,
  };
}
function Qi(e, t, n = !0, r = Xi()) {
  return $i(e, t, r, n);
}
function $i(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = Zi(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = ta(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = ta(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = ta(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = ta(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function ea(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function ta(e, t) {
  let n = [],
    r = na(t).replace(Vh, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function na(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function ra({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: Bn(a) },
    l = s.find(({ id: e }) => e === eh),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? hr({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error(Ke(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await _r({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function ia(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function aa(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = ia(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function oa(e, t) {
  let n = e.toLowerCase(),
    r = aa(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function sa(e) {
  if (M === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in M)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function ca() {
  let e = sa(`abtests`);
  return new URLSearchParams(e?.description);
}
function la(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestingVariantName: i === n ? `control` : r.abTestingVariantName,
    abTestId: t,
  };
}
function ua(e, t) {
  for (let [n, r] of t) la(e, n, r);
}
function da(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function fa(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n in e) {
    let r = e[n]?.abTestingVariantId;
    r && !e[r] && t.set(r, n);
  }
  return (e) => t.get(e) ?? e;
}
function pa(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function ma(e, t) {
  if ((t && pa(e, t), M === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (ua(e, ca()), da(e), n);
}
function ha(e) {
  (h(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    c(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function ga(e, ...t) {
  Rg.has(e) || (Rg.add(e), console.warn(e, ...t));
}
function _a(e, t, n) {
  ga(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function va(e) {
  return (
    typeof e == `object` &&
    !!e &&
    Vg in e &&
    e[Vg] instanceof Function &&
    Hg in e &&
    e[Hg] instanceof Function
  );
}
function ya(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = Bg(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function ba(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function xa(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function Sa(e) {
  return Math.round(e * 2) / 2;
}
function Ca(e, t) {
  return { x: e, y: t };
}
function wa(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Ta(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function Ea(e) {
  let t = Da(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Da(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function Oa(e, t, n) {
  return (
    (Kg.rgb_r = e / 255),
    (Kg.rgb_g = t / 255),
    (Kg.rgb_b = n / 255),
    Kg.rgbToHsluv(),
    { h: Kg.hsluv_h, s: Kg.hsluv_s, l: Kg.hsluv_l }
  );
}
function ka(e, t, n, r = 1) {
  return (
    (Kg.hsluv_h = e),
    (Kg.hsluv_s = t),
    (Kg.hsluv_l = n),
    Kg.hsluvToRgb(),
    { r: Kg.rgb_r * 255, g: Kg.rgb_g * 255, b: Kg.rgb_b * 255, a: r }
  );
}
function Aa(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function ja(e, t, n) {
  return {
    r: Ta(e) ? Ra(e, 255) * 255 : 0,
    g: Ta(t) ? Ra(t, 255) * 255 : 0,
    b: Ta(n) ? Ra(n, 255) * 255 : 0,
  };
}
function Ma(e, t, n, r) {
  let i = [
    Va(Math.round(e).toString(16)),
    Va(Math.round(t).toString(16)),
    Va(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function Na(e, t, n) {
  let r,
    i,
    a = Ra(e, 255),
    o = Ra(t, 255),
    s = Ra(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function Pa(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 0.5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Fa(e, t, n) {
  let r, i, a;
  if (((e = Ra(e, 360)), (t = Ra(t * 100, 100)), (n = Ra(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = Pa(s, o, e + 1 / 3)), (i = Pa(s, o, e)), (a = Pa(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function Ia(e, t, n) {
  ((e = Ra(e, 255)), (t = Ra(t, 255)), (n = Ra(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function La(e, t, n) {
  ((e = Ra(e, 360) * 6), (t = Ra(t * 100, 100)), (n = Ra(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function Ra(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    za(e) && (e = `100%`);
    let t = Ba(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function za(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function Ba(e) {
  return typeof e == `string` && e.includes(`%`);
}
function Va(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function Ha(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = Wg[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = qg.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = qg.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = qg.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: Ea(r[2] ?? ``), l: Ea(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = qg.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: Ea(r[2] ?? ``),
              l: Ea(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = qg.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: Ea(r[2] ?? ``), v: Ea(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = qg.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: Ea(r[2] ?? ``),
                  v: Ea(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = qg.hex8.exec(t))
                ? {
                    r: Ua(r[1] ?? ``),
                    g: Ua(r[2] ?? ``),
                    b: Ua(r[3] ?? ``),
                    a: Wa(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = qg.hex6.exec(t))
                  ? {
                      r: Ua(r[1] ?? ``),
                      g: Ua(r[2] ?? ``),
                      b: Ua(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = qg.hex4.exec(t))
                    ? {
                        r: Ua(`${r[1]}${r[1]}`),
                        g: Ua(`${r[2]}${r[2]}`),
                        b: Ua(`${r[3]}${r[3]}`),
                        a: Wa(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = qg.hex3.exec(t))
                      ? {
                          r: Ua(`${r[1]}${r[1]}`),
                          g: Ua(`${r[2]}${r[2]}`),
                          b: Ua(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function Ua(e) {
  return parseInt(e, 16);
}
function Wa(e) {
  return Ua(e) / 255;
}
function Ga(e) {
  let t = Jg.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function Ka(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function qa({ r: e, g: t, b: n, a: r }) {
  return { r: Ka(e), g: Ka(t), b: Ka(n), a: r };
}
function Ja(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function Ya({ r: e, g: t, b: n, a: r }) {
  return { r: Ja(e), g: Ja(t), b: Ja(n), a: r };
}
function Xa({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function Za(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function Qa({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = Za(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function $a(e) {
  return Qg(Zg(e));
}
function eo(e) {
  return Xg(Yg(e));
}
function to(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = io({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = no(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? io(e)
              : ao(e)),
    i
  );
}
function no(e) {
  let t = Ha(e);
  if (t) return t.format === `hsl` ? ao(t) : t.format === `hsv` ? ro(t) : io(t);
}
function ro(e) {
  let t = La(e.h, e.s, e.v);
  return { ...Na(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : oo(e.a) };
}
function io(e) {
  let t = ja(e.r, e.g, e.b);
  return { ...Na(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : oo(e.a) };
}
function ao(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Ta(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Ta(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Da(e.s)),
    (r = Ta(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Da(e.l)),
    (i = Fa(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function oo(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function so({ children: e }) {
  if (S(f_).top) return e;
  let t = j({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    n = j({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    r = j(/* @__PURE__ */ new Set()),
    i = C(({ id: e, name: i, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = r.current,
        s = i ? `byName` : `byId`,
        c = t.current[s][e];
      if (c) return c;
      let l = i || e;
      if (!a && !o.has(l) && (!t.current.byLayoutId[l] || t.current.byLayoutId[l] === l))
        return (
          t.current.count[s][l] === void 0 &&
            ((t.current.count[s][l] = 0), (t.current.byLayoutId[l] = l), (n.current[s][e] = l)),
          o.add(l),
          l
        );
      let u;
      if (a?.length)
        for (let r = a.length - 1; r >= 0; r--) {
          let c = a[r];
          U(!!c, `duplicatedId must be defined`);
          let l = t.current[s][c],
            d = t.current.byLastId[c];
          if (d && !u) {
            let e = t.current.byLayoutId[d],
              n = !e || e === i;
            d && !o.has(d) && (!i || n) && (u = [d, c]);
          }
          let f = l ? t.current.byLayoutId[l] : void 0,
            p = !f || f === i;
          if (l && !o.has(l) && (!i || p))
            return ((n.current[s][e] = l), (n.current.byLastId[c] = l), o.add(l), l);
        }
      let d = t.current.byLastId[e];
      if (d && !o.has(d)) return (o.add(d), (n.current.byId[e] = d), d);
      if (u) {
        let [t, r] = u;
        return ((n.current[s][e] = t), (n.current.byLastId[r] = t), o.add(t), t);
      }
      let f = t.current.byPossibleId[e];
      if (f && !o.has(f)) return (o.add(f), (n.current.byId[e] = f), f);
      let p = a?.[0],
        m = i || p || e,
        { layoutId: h, value: g } = co(m, (t.current.count[s][m] ?? -1) + 1, o);
      if (((t.current.count[s][m] = g), (n.current[s][e] = h), a?.length && !i)) {
        let e = a[a.length - 1];
        if ((e && (n.current.byLastId[e] = h), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (n.current.byPossibleId[t] || (n.current.byPossibleId[t] = h));
          }
      }
      return ((n.current.byLayoutId[h] = l), o.add(h), h);
    }, []),
    a = C(() => {
      ((t.current = {
        byId: { ...t.current.byId, ...n.current.byId },
        byLastId: { ...t.current.byLastId, ...n.current.byLastId },
        byPossibleId: { ...t.current.byPossibleId, ...n.current.byPossibleId },
        byName: { ...t.current.byName, ...n.current.byName },
        byLastName: { ...t.current.byLastName, ...n.current.byLastName },
        byLayoutId: { ...t.current.byLayoutId, ...n.current.byLayoutId },
        count: { ...t.current.count, byName: {} },
      }),
        (n.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        r.current.clear());
    }, []),
    o = j({ getLayoutId: i, persistLayoutIdCache: a, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ O(f_.Provider, { value: o, children: e });
}
function co(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i);) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function lo({ enabled: e = !0, ...t }) {
  let n = S(f_),
    r = s(() => ({ ...n, enabled: e }), [e]);
  return /* @__PURE__ */ O(f_.Provider, { ...t, value: r });
}
function uo(e) {
  let t = j(null);
  return (t.current === null && (t.current = e()), t.current);
}
function fo(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${po(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ ee(`div`, {
    style: m_,
    children: [
      /* @__PURE__ */ O(`div`, { className: `text`, style: g_, children: r }),
      i && /* @__PURE__ */ O(`div`, { className: `text`, style: __, children: i }),
    ],
  });
}
function po(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function mo() {
  let e = G.current();
  return e === G.canvas || e === G.export;
}
function ho() {
  let [e] = k(() => mo());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function go(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function _o() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: Ge(T_.imagePlaceholderSvg),
  };
}
function vo(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function yo(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function bo(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...D_,
    objectPosition: yo(e.positionX, e.positionY),
    objectFit: vo(e.fit),
  };
}
function xo(e) {
  let t = f.useRef(e ? `auto` : `async`),
    n = C((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = C(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = C(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function So({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = T_.useImageSource(e, t, n),
    s = bo(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = xo(a);
  return /* @__PURE__ */ O(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: o,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function Co({ image: e, containerSize: t, nodeId: n }) {
  let r = f.useRef(null),
    i = T_.useImageElement(e, t, n),
    a = bo(e);
  return (
    f.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ O(`div`, { ref: r, style: { display: `contents`, ...D_ } })
  );
}
function wo({ nodeId: e, image: t, containerSize: n }) {
  let r = f.useRef(null),
    i = T_.useImageSource(t, n, e);
  return (
    f.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = bo(t);
      T_.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ O(`div`, { ref: r, style: { display: `contents`, ...D_ } })
  );
}
function To({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (B(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = V(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = Sa(e * (t.pixelWidth / 2)),
        s = T_.useImageSource(t, n);
      ((r = {
        ...O_,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: yo(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        G.current() === G.canvas
          ? T_.canRenderOptimizedCanvasImage(T_.useImageSource(t))
            ? /* @__PURE__ */ O(wo, { image: t, ...n })
            : /* @__PURE__ */ O(Co, { image: t, ...n })
          : /* @__PURE__ */ O(So, { image: t, avoidAsyncDecoding: G.current() === G.export, ...n });
  }
  let o = a ? O_ : (r ?? { ...O_, ..._o() });
  return i
    ? /* @__PURE__ */ O(P.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ O(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function Eo(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function Do(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...D_,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ O(P.div, { style: n }))
    : (Eo(e, n, !1), /* @__PURE__ */ O(P.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Oo(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function ko(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !A_.isImageObject(t)) return;
  let r = null;
  if (((r = B(n) ? { alt: ``, src: n } : Bg.get(t, null)), A_.isImageObject(r))) return Oo(r, e);
}
function Ao(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function jo(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Mo(e) {
  return e != null && typeof e != `boolean` && !Ao(e);
}
function J(e) {
  return Number.isFinite(e);
}
function No(e) {
  return (Math.PI / 180) * e;
}
function Po(e) {
  return He(e) ? !1 : e === 2 || e === 5;
}
function Fo(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function Io(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return Lo(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Lo(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      qe(e, `unknown constraint key`);
  }
}
function Ro(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(Io(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(Io(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function zo(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(Io(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(Io(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function Bo(e, t, n, r, i) {
  let a = zo(J(e) ? e : F_, n, r, i),
    o = Ro(J(t) ? t : I_, n, r, i);
  return (
    J(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (J(n.left) && J(n.right)
        ? (o = a / n.aspectRatio)
        : (J(n.top) && J(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function Vo(e, t) {
  return !J(e) || !J(t) ? null : e + t;
}
function Ho(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function Uo(e) {
  return !e._constraints || Ho(e) ? !1 : e._constraints.enabled;
}
function Wo(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    J(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    J(n) && J(r) ? { width: n, height: r } : null
  );
}
function Go(e) {
  let t = Wo(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return J(n) && J(r) ? { x: n, y: r, ...t } : null;
}
function Ko(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!Uo(e) || r) return Go(e);
  let i = qo(e),
    a = Jo(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return P_.toRect(i, o, null, n, null);
}
function qo(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = N_.quickfix({
      left: J(t),
      right: J(n),
      top: J(r),
      bottom: J(i),
      widthType: Fo(c),
      heightType: Fo(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function Jo(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function Yo() {
  return f.useContext(L_).parentSize;
}
function Xo(e) {
  return typeof e == `object`;
}
function Zo(e) {
  return Xo(e) ? e.width : e;
}
function Qo(e) {
  return Xo(e) ? e.height : e;
}
function $o(e, t) {
  return /* @__PURE__ */ O(R_, { parentSize: t, children: e });
}
function es(e) {
  return Ko(e, Yo(), !0);
}
function ts({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function ns(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function rs(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? P[e] : P.div;
}
function is() {
  return !1;
}
function as() {
  return Ye() ? G.preview : G.current();
}
function os() {
  return (K_ ??= import("./chunk.hquyOiBY.BWvQoJOo.mjs").then((e) => {
    if (((q_ = e.getCombinedCSSRules), er())) for (let e of q_()) Xe(e, void 0);
    return e;
  }));
}
function ss() {
  return q_ ? q_() : (er() && os(), []);
}
function cs(e) {
  return U_(e, ss, `framer-lib-combinedCSSRules`);
}
function ls(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function us(e, t) {
  let n = {};
  return (
    G.current() === G.canvas &&
      ls(n, J_ ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function ds(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function fs(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return (
    n &&
      (t = f.Children.map(t, (e) =>
        f.isValidElement(e) ? f.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function ps(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function ms(e, { specificLayoutId: t, postfix: n } = {}) {
  let { name: r, layoutIdKey: i, duplicatedFrom: a, __fromCodeComponentNode: o = !1, drag: c } = e,
    { getLayoutId: l, enabled: u } = S(f_);
  return s(() => {
    if (!u) return e.layoutId;
    let s = t || e.layoutId;
    if (!s && (c || !i || o)) return;
    let d = s || l({ id: i, name: r, duplicatedFrom: a });
    if (d) return n ? `${d}-${n}` : d;
  }, [u]);
}
function hs() {
  let [e, t] = f.useState(0);
  return f.useCallback(() => t((e) => e + 1), []);
}
function gs(e) {
  let t = hs();
  h(() => {
    let n = e?.current;
    if (n)
      return (
        Z_?.observeElementWithCallback(e.current, t),
        () => {
          Z_?.unobserve(n);
        }
      );
  }, [e, t]);
}
function _s(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(vs)
    .map(ys);
}
function vs(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function ys(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(vs);
  return t ? ys(t) : e;
}
function bs(e, t, n = () => [], r = {}) {
  let { id: i, visible: a, _needsMeasure: o } = e,
    { skipHook: s = !1 } = r,
    c = S(Y_),
    l = G.current() === G.canvas;
  dg(() => {
    !l ||
      c ||
      s ||
      (t.current && i && a && o && T_.queueMeasureRequest(ds(i), t.current, n(t.current)));
  });
}
function xs(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && T_.queueMeasureRequest(ds(t.id), t, _s(t));
}
function Ss(e) {
  e.willChange = `transform`;
  let t = G.current() === G.canvas;
  e1 && t && (e.translateZ = Q_);
}
function Cs(e) {
  ((e.willChange = `transform`), ws(e, !0));
}
function ws(e, t) {
  let n = G.current() === G.canvas;
  if (!e1 || !n) return;
  let r = (B(e.transform) && e.transform) || ``;
  t ? r.includes($_) || (e.transform = r + $_) : (e.transform = r.replace($_, ``));
}
function Ts(e, t, n, r = !0) {
  if (!e) return;
  let i = v_(e.style),
    a = n || i[t],
    o = () => {
      Es(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function Es(e) {
  return B(e) || V(e) || Ue(e);
}
function Ds(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Os(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Ds(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function ks(e, t) {
  let n = [e, t];
  return i1.test(e) ? e : Os(1e3, a1, n, () => r1.multiplyAlpha(e, t));
}
function As(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: ks(e.value, t) }))
  );
}
function js(e, t) {
  let n = 0;
  return (
    As(e, t).forEach((e) => {
      n ^= n1(e.value) ^ e.position;
    }),
    n
  );
}
function Ms(e) {
  return o1.every((t) => t in e);
}
function Ns(e) {
  return s1.every((t) => t in e);
}
function Ps({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || t_(t)
      ? (n.backgroundColor = t)
      : X.isColorObject(e) && (n.backgroundColor = e.initialValue || X.toRgbString(e))
    : e &&
      ((e = Bg.get(e, null)),
      typeof e == `string` || t_(e)
        ? (n.background = e)
        : l1.isLinearGradient(e)
          ? (n.background = l1.toCSS(e))
          : d1.isRadialGradient(e)
            ? (n.background = d1.toCSS(e))
            : X.isColorObject(e) && (n.backgroundColor = e.initialValue || X.toRgbString(e)));
}
function Y(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function Fs(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function Is(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function Ls(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    Fe(n)
      ? (t.cornerShape = Ce(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    Y(e, `size`, t),
    Y(e, `width`, t),
    Y(e, `height`, t),
    Y(e, `minWidth`, t),
    Y(e, `minHeight`, t),
    Y(e, `top`, t),
    Y(e, `right`, t),
    Y(e, `bottom`, t),
    Y(e, `left`, t),
    Y(e, `position`, t),
    Y(e, `overflow`, t),
    Y(e, `opacity`, t),
    e._border?.borderWidth || Y(e, `border`, t),
    Y(e, `borderRadius`, t),
    Y(e, `radius`, t, `borderRadius`),
    Y(e, `color`, t),
    Y(e, `shadow`, t, `boxShadow`),
    Y(e, `x`, t),
    Y(e, `y`, t),
    Y(e, `z`, t),
    Y(e, `rotate`, t),
    Y(e, `rotateX`, t),
    Y(e, `rotateY`, t),
    Y(e, `rotateZ`, t),
    Y(e, `scale`, t),
    Y(e, `scaleX`, t),
    Y(e, `scaleY`, t),
    Y(e, `skew`, t),
    Y(e, `skewX`, t),
    Y(e, `skewY`, t),
    Y(e, `originX`, t),
    Y(e, `originY`, t),
    Y(e, `originZ`, t),
    Ps(e, t),
    t
  );
}
function Rs(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof v_(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function zs(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (p1.has(t)) return `pointer`;
}
function Bs(e) {
  return Vs(e) ? !0 : e.style ? !!Vs(e.style) : !1;
}
function Vs(e) {
  return m1 in e && (e[m1] === `scroll` || e[m1] === `auto`);
}
function Hs(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = F(e.minWidth),
    h = F(e.minHeight),
    g = F(e.maxWidth),
    _ = F(e.maxHeight);
  return {
    top: F(n),
    left: F(t),
    bottom: F(r),
    right: F(i),
    width: F(a),
    height: F(o),
    size: F(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function Us(e) {
  let t = S(Y_),
    { style: n, _initialStyle: r, __fromCanvasComponent: i, size: a } = e,
    o = Hs(e),
    s = es(o),
    c = {
      display: `block`,
      flex: n?.flex ?? `0 0 auto`,
      userSelect: G.current() === G.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (c.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let l = !Rs(e) && !e.__fromCanvasComponent && !Bs(e),
    u = !e.style || !(`pointerEvents` in e.style);
  l && u && (c.pointerEvents = `none`);
  let d = f.Children.count(e.children) > 0 &&
      f.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    p = Ls(e);
  (a === void 0 && !i && (Fs(p) || (c.width = h1.width), Is(p) || (c.height = h1.height)),
    o.minWidth !== void 0 && (c.minWidth = o.minWidth),
    o.minHeight !== void 0 && (c.minHeight = o.minHeight));
  let m = {};
  (Uo(o) &&
    s &&
    !ts(e) &&
    (m = { left: s.x, top: s.y, width: s.width, height: s.height, right: void 0, bottom: void 0 }),
    Object.assign(c, d, r, p, m, n),
    Object.assign(c, {
      overflowX: c.overflowX ?? c.overflow,
      overflowY: c.overflowY ?? c.overflow,
      overflow: void 0,
    }),
    t1.applyWillChange(e, c, !0));
  let h = c;
  c.transform || (h = { x: 0, y: 0, ...c });
  let g = mo();
  return (
    e.positionSticky
      ? (!g || T_.isOnPageCanvas || t) &&
        ((h.position = `sticky`),
        (h.willChange = `transform`),
        (h.top = e.positionStickyTop),
        (h.right = e.positionStickyRight),
        (h.bottom = e.positionStickyBottom),
        (h.left = e.positionStickyLeft))
      : g &&
        (e.positionFixed
          ? (h.position = T_.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (h.position = `absolute`)),
    `rotate` in h && h.rotate === void 0 && delete h.rotate,
    [h, s]
  );
}
function Ws(e) {
  let t = {};
  for (let n in e)
    (me(n) || b_(n)) && !g1.has(n)
      ? (t[n] = v_(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof v_(e)[n] != `boolean` && !e.transition && (t.transition = v_(e)[n]));
  return t;
}
function Gs(e) {
  return `data-framer-name` in e;
}
function Ks(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function qs(e) {
  return /* @__PURE__ */ O(P.div, { layoutId: y1, style: S1, children: e.children });
}
function Js(e, t) {
  Re(e) ? e(t) : Ys(e) && (e.current = t);
}
function Ys(e) {
  return H(e) && `current` in e;
}
function Xs() {
  let e = uo(() => /* @__PURE__ */ new Set()),
    t = uo(() => /* @__PURE__ */ new Map());
  return uo(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function Zs(e) {
  let t = j(null),
    n = Xs();
  return uo(() => (Ys(e) ? n(e) : Re(e) ? n(t, e) : n(t)));
}
function Qs(e, t, n) {
  let r = j(),
    i = j();
  (hi(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function $s(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (s && s.root === r?.current) ||
      ((s = new C1({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function ec(e, t, n) {
  let r = uo(() => `${n.rootMargin}`),
    i = S(w1),
    { enabled: a, root: o, rootMargin: s, threshold: c } = n;
  Qs(
    e,
    (e) => {
      if (a && e !== null) return $s(i, r, e, o, t, s, c);
    },
    [a, t, o, s, c]
  );
}
function tc(e, t, n) {
  let r = f.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n,
    c = f.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = rc(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
        } else if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
        }
      },
      [a, o?.y, t]
    );
  T1(e, c, { threshold: E1, rootMargin: s, enabled: i ?? !0 });
}
function nc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, W.innerHeight);
}
function rc({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && nc(t, e) >= r;
}
function ic() {
  return /* @__PURE__ */ new Map();
}
function ac() {
  return uo(ic);
}
function oc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function sc(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (J(t.originX) && (r.originX = t.originX),
      J(t.originY) && (r.originY = t.originY),
      J(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (J(n.originX) && (r.originX = n.originX),
      J(n.originY) && (r.originY = n.originY),
      J(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function cc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function lc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return L1.PushLeft;
    case `left`:
      return L1.PushRight;
    case `bottom`:
      return L1.PushUp;
    case `top`:
      return L1.PushDown;
  }
}
function uc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return L1.OverlayLeft;
    case `left`:
      return L1.OverlayRight;
    case `bottom`:
      return L1.OverlayUp;
    case `top`:
      return L1.OverlayDown;
  }
}
function dc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return L1.FlipLeft;
    case `left`:
      return L1.FlipRight;
    case `bottom`:
      return L1.FlipUp;
    case `top`:
      return L1.FlipDown;
  }
}
function fc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return mc(e, t.transition, t.component);
    case `removeOverlay`:
      return hc(e);
    case `add`:
      return gc(e, t.key, t.transition, t.component);
    case `remove`:
      return yc(e);
    case `update`:
      return pc(e, t.key, t.component);
    case `back`:
      return _c(e);
    case `forward`:
      return vc(e);
    default:
      return;
  }
}
function pc(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function mc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function hc(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function gc(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? wc(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Sc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = bc(e, t, c),
    p = Cc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function _c(e) {
  let t = { ...e.containers },
    n = yc(e);
  if (n) return ((n.containers = t), n);
}
function vc(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = gc(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function yc(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (U(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = xc(e, r, n),
    u = Cc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function bc(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function xc(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Sc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Cc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Tc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function wc(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Tc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Ec(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Ec(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Ec(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Ec(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Ec(e, t, n) {
  let r = {},
    i = {};
  return (
    z1.forEach((e) => {
      ((r[e] = P1[e]), (i[e] = { ...n, from: P1[e] }));
    }),
    t &&
      Jm(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${P1[a]}%` : P1[a];
        ((r[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Dc(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Oc({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function kc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : U1;
}
function Ac({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function jc(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function Mc(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function Nc(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function Pc(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function Fc(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function Ic(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return U1;
}
function Lc(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function Rc(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function zc(e) {
  return f.Children.map(e.component, (t) => {
    if (!Mo(t) || !jo(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? H(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      f.cloneElement(t, n)
    );
  });
}
function Bc(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function Vc(e, t) {
  let n = ge(),
    r = ie();
  return /* @__PURE__ */ O(H1, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function Hc(e) {
  return H(e) && K1 in e;
}
function Uc(e) {
  return H(e) || Re(e);
}
function Wc(e) {
  return !!e && q1 in e && e[q1] === !0;
}
function Gc(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !Hc(e.definition)) return;
        let { definition: t } = e;
        if (t.kind === `enum`)
          return B(e.defaultValue) && t.options.includes(e.defaultValue) ? e.defaultValue : void 0;
        t.kind;
        return;
      }
      case `boolean`:
        return ze(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return He(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return V(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
      case `border`:
      case `font`:
      case `location`:
        return H(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
      case `multicollectionreference`:
        return Be(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = H(e.defaultValue) ? e.defaultValue : {};
        return (H(e.controls) && Kc(t, e.controls), t);
      }
      case `array`:
        return Be(e.defaultValue) ? e.defaultValue : void 0;
      default:
        return;
    }
  } catch {
    return;
  }
}
function Kc(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r || !He(e[n]) || Wc(r)) continue;
    let i = Gc(r);
    He(i) || (e[n] = i);
  }
}
function qc(e) {
  if (H(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function Jc(e, t) {
  Uc(e) && Kc(qc(e), t);
}
function Yc(e, t) {
  Object.assign(e, { [J1]: t });
}
function Xc(e, t, n) {
  (Object.assign(e, { propertyControls: t }), Zc(t), Jc(e, t), n !== void 0 && Yc(e, n));
}
function Zc(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      Hc(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function Qc(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function $c(e) {
  return e.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
}
function el(e, t) {
  e.shadows && e.shadows.length !== 0 && (t.textShadow = $c(e.shadows));
}
function tl(e, t) {
  let n = [];
  (J(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    J(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    J(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    J(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    J(e.invert) && n.push(`invert(${e.invert / 100})`),
    J(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    J(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    J(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...Qc(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function nl(e, t) {
  J(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function rl(e, t) {
  (nl(e, t), tl(e, t));
}
function il(e, t) {
  let n,
    r = (...r) => {
      (W.clearTimeout(n), (n = W.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      W.clearTimeout(n);
    }),
    r
  );
}
function al(...e) {
  return e.filter(Boolean).join(` `);
}
function ol(e) {
  if (e.startsWith(i0)) return e.substr(a0);
}
function sl(e, t, n) {
  let i = r.map(e, (e) => (b(e) ? a(e, t) : e));
  return n ? i : /* @__PURE__ */ O(w, { children: i });
}
function cl(e) {
  let t = uo(() => ll(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function ll(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = ul(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = ul(t)));
    },
    i = !1;
  function o(o, s) {
    if (i)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (i = !0),
      r.count(o) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      r.map(o, (e) => {
        if (b(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = Re(s) ? s(e.props) : s;
          return a(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let s = function (e, t) {
    return /* @__PURE__ */ O(w, { children: o(e, t) });
  };
  return (
    (s.cloneAsArray = o),
    {
      useSetup: (e) => {
        ((i = !1), n(e, t.childRef));
      },
      cloneAsElement: s,
    }
  );
}
function ul(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (Js(n, e), Js(t, e));
  };
}
function dl(e, t, n, r, i, a, o, s) {
  let c = f.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !f.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !hl(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = ml([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let p = ml([i, ...d], a);
  p.length && u.unshift({ variants: p });
  let m = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ O(
        s0.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = pl(e, a, r);
    (f.length
      ? (U(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ O(
          `div`,
          { className: `${c0} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : U(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      m.push(d));
  }
  return (
    U(!s || m.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? m : [...m, /* @__PURE__ */ O(`div`, { className: l0 }, `property-overrides-separator`)]
  );
}
function fl(e) {
  return e.split(`-`)[2];
}
function pl(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${fl(a)}`);
  }
  return r;
}
function ml(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function hl(e, t) {
  for (let n of Object.keys(t)) if (!ln(e[n], t[n], !0)) return !0;
  return !1;
}
function gl(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function _l(e) {
  return f.forwardRef(({ optimized: t, ...n }, r) => {
    let i = f.useContext(o0),
      a = f.useContext(s0)?.variants,
      o = n[_0];
    o && !er() && h0.setAll(o, a, t ? n : null, i);
    let s = y0(n);
    return /* @__PURE__ */ O(e, { ref: r, ...n, ...s });
  });
}
function vl(e) {
  return B(e) || Array.isArray(e);
}
function yl(e) {
  return e in Q;
}
function bl(e, t) {
  let n = uo(() => ({ values: x0(t ? e : void 0) }));
  return (
    f.useEffect(() => {
      if (!t)
        for (let e of b0) {
          let t = Q[e];
          He(t) || n.values[e].set(t);
        }
    }, [t, n]),
    n
  );
}
function xl(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  o
) {
  let c = ne(),
    l = uo(x0),
    d = j(!1),
    f = T0(),
    p = j(null),
    m = C(async () => {
      if (!i) return;
      let e = n || void 0,
        t = d.current && r === `mirror`,
        a = t ? Q : i,
        o = t ? i : Q;
      return (
        (d.current = !d.current),
        (p.current = Promise.all(
          b0.map((t) => {
            if (!(c && t !== `opacity`))
              return (
                l[t].jump(o[t] ?? Q[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && ke(l[t], i, r);
                })
              );
          })
        )),
        p.current
      );
    }, [i, r, n, c, l]),
    [g, _] = k(!1),
    v = j(!1),
    y = C(
      async function n() {
        e && v.current && (await m(), await f(t ?? 0), n());
      },
      [m, f, e, t]
    ),
    b = C(() => {
      v.current || ((v.current = !0), u(() => _(!0)), y());
    }, [y]),
    x = C(
      (e = !0) => {
        (b0.forEach((e) => {
          l[e].stop();
        }),
          b0.forEach((e) => {
            l[e].set(Q[e]);
          }),
          (d.current = !1),
          e && ((v.current = !1), u(() => _(!1))));
      },
      [l]
    ),
    S = e && i,
    w = C(() => {
      document.hidden ? x(!1) : v.current && ((v.current = !1), b());
    }, [b, x]);
  (h(() => {
    if (S)
      return (
        document.addEventListener(`visibilitychange`, w),
        () => {
          document.removeEventListener(`visibilitychange`, w);
        }
      );
  }, [S, w]),
    h(() => {
      (S && a) || (S ? b() : x());
    }, [b, x, a, S]),
    h(() => () => x(), [x]));
  let T = j(!1),
    E = C(async () => {
      p.current && (await p.current, T.current || x());
    }, [x]),
    D = C(
      (e) => {
        e.isIntersecting ? ((T.current = !0), b()) : ((T.current = !1), E());
      },
      [b, E]
    );
  T1(o, D, { enabled: S && a });
  let O = g || !a;
  return s(() => ({ values: l, style: S && O ? S0 : C0 }), [S, O, l]);
}
function Sl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Cl(e, t, n) {
  let { speed: r = 100, offset: i = 0, adjustPosition: a = !1, parallaxTransformEnabled: o } = e,
    s = f.useRef(null),
    c = ne(),
    l = f.useCallback(
      (e) => (s.current === null || r === 100 ? 0 : Sl(e, s.current, r, i, a)),
      [r, i, a]
    ),
    { scrollY: u } = oe(),
    d = L(u, l),
    p = ce(a && s.current === null ? `hidden` : n),
    m = ce(0),
    h = S(w1);
  return (
    Qs(
      t,
      (e) => {
        if (e === null || !o) return;
        let t = $s(h, `undefined`, e, null, (e) => {
          ((s.current = e.boundingClientRect.top),
            R.update(() => {
              (d.set(l(u.get())), a && p.set(n ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [a, o]
    ),
    gn(() => {
      o && d.set(0);
    }),
    { values: { y: c || !o ? m : d }, style: o ? { ...S0, visibility: p } : C0 }
  );
}
function wl(e) {
  return typeof e == `object` && !!e;
}
function Tl(e) {
  if (wl(e)) return e?.transition;
}
function El(e, t, n, r, i, a) {
  let o = Tl(e);
  return Promise.all(
    b0.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = wl(e) ? (e?.[s] ?? Q[s]) : Q[s];
          if ((Fe(u) && (u = u.get()), !V(u))) return c();
          let d = ae.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (B(i) && !l?.hasAnimated && W.MotionHandoffAnimation) {
            let e = W.MotionHandoffAnimation(i, s, R);
            e && (f = e);
          } else B(i) && W.MotionCancelOptimisedAnimation?.(i, s, R);
          a ? l.set(u) : ke(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function Dl(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  o,
  c,
  l,
  u
) {
  let d = r ?? e,
    f = i ?? t,
    p = a ?? n,
    [m, h] = pe(),
    g = j({ lastPresence: !1, lastAnimate: f, hasMounted: !1, running: !1 }),
    _ = uo(() => {
      let e = d ?? l;
      if (!H(e)) return { values: x0() };
      let t = {};
      for (let n in e) {
        let r = H(e) ? e[n] : void 0;
        V(r) && (t[n] = r);
      }
      return { values: x0(t) };
    });
  Qs(
    o,
    (e) => {
      let { hasMounted: t } = g.current;
      if (t && f) return;
      let n = ae.get(e);
      if (n) {
        Object.assign(g.current, { hasMounted: !0 });
        for (let e in _.values) {
          if (!yl(e)) continue;
          let t = l?.[e];
          n.setBaseTarget(e, V(t) ? t : Q[e]);
        }
      }
    },
    [f]
  );
  let v = ne();
  Qs(o, (e) => {
    if (!c) {
      h?.();
      return;
    }
    if (e === null) return;
    if (m !== g.current.lastPresence) {
      (Object.assign(g.current, { lastPresence: m }),
        m
          ? d &&
            f &&
            (Object.assign(g.current, { running: !0 }),
            El(f, _, v, o, u).then(() => Object.assign(g.current, { running: !1 })))
          : p
            ? (Object.assign(g.current, { running: !0 }),
              El(p, _, v, o, u)
                .then(() => Object.assign(g.current, { running: !1 }))
                .then(() => h()))
            : h());
      return;
    }
    let { lastAnimate: t, running: n } = g.current;
    !ln(f, t) &&
      f &&
      (Object.assign(g.current, { lastAnimate: f }),
      El(f, _, v, o, u, !n).then(() => Object.assign(g.current, { running: !1 })));
  });
  let y = c && f;
  return s(() => ({ values: _.values, style: y ? S0 : C0 }), [y, _]);
}
function Ol(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement;) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function kl(e, t = 0, n) {
  let r = [];
  for (let n = e.length - 1; n >= 0; n--) {
    let { ref: i, offset: a } = e[n] ?? {},
      o = i?.current;
    if (!o) continue;
    let s = Ol(o, document.documentElement) - O0,
      c = s - (a ?? (parseFloat(getComputedStyle(o).scrollMarginTop) || 0)) - t,
      l = a === void 0 ? s - t : void 0;
    r.push({ index: n, top: c, unadjustedTop: l, height: o.clientHeight });
  }
  let i = [];
  for (let e of r.reverse()) {
    let { top: t } = e,
      n = i[i.length - 2] ?? 0;
    e.unadjustedTop !== void 0 &&
      Math.max(t - 1, 0) < n &&
      e.unadjustedTop - 1 >= n &&
      (t = e.unadjustedTop);
    let r = i.length - 1,
      a = i[r];
    (a !== void 0 && (i[r] = Math.min(a, Math.max(t - 1, 0))),
      i.push(Math.max(t, 0), Math.max(t + e.height, 0)));
  }
  if (n) for (let { index: e } of r.reverse()) n(e);
  return i;
}
function Al(e, t = 0) {
  return e < t ? `up` : `down`;
}
function jl(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = hn();
  f.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return re((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = Al(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < k0) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function Ml(e, t, n) {
  let r = kl(e, t),
    i = [...j0],
    a = r[0];
  if (!V(a)) return M0;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!V(e)) return M0;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function Nl(e) {
  return {
    x: e?.x ?? Q.x,
    y: e?.y ?? Q.y,
    scale: e?.scale ?? Q.scale,
    opacity: e?.opacity ?? Q.opacity,
    transformPerspective: e?.transformPerspective ?? Q.transformPerspective,
    rotate: e?.rotate ?? Q.rotate,
    rotateX: e?.rotateX ?? Q.rotateX,
    rotateY: e?.rotateY ?? Q.rotateY,
    skewX: e?.skewX ?? Q.skewX,
    skewY: e?.skewY ?? Q.skewY,
    transition: e?.transition ?? void 0,
  };
}
function Pl({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return f.useMemo(
    () => ({
      initial: r ?? Nl({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? Nl({ opacity: t }),
      exit: i ?? Nl(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function Fl(e, t) {
  let n = ne(),
    r = Pl(e),
    i = e.styleAppearEffectEnabled,
    a = bl(i ? r.initial : r.animate, i),
    o = f.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    c = hn(),
    l = f.useRef(),
    u = f.useCallback(async ({ transition: i, ...o }, s) => {
      let c = i ?? r.animate.transition ?? e.transition;
      await l.current;
      let u = ae.get(t.current);
      l.current = Promise.all(
        b0.map((e) => {
          s && a.values[e].set(r.initial[e] ?? Q[e]);
          let t = o[e] ?? Q[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (V(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...c, onComplete: () => r() };
                typeof t == `number` && ke(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    d = e.animateOnce && o.current.lastAppearState === !0;
  tc(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = o.current;
      t
        ? (o.current.scheduledAppearState = e)
        : ((o.current.scheduledAppearState = void 0),
          (o.current.lastAppearState = e),
          n !== e && u(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !d,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let p = e.targets && i && !e.scrollDirection;
  return (
    f.useEffect(() => {
      if (!p) return;
      let t = { initial: !0 },
        n = `initial`;
      return re((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = Ml(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let l = N(a.current, s, c);
        if ((e.animateOnce && t[l]) || ((t[l] = !0), n === l)) return;
        n = l;
        let d = v_(r)[l];
        d && u(d);
      });
    }, [c, p]),
    jl(e.scrollDirection, (e) => void u(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    gn(() => {
      if (i && (e.targets || e.scrollDirection))
        for (let e of b0) a.values[e].set(r.initial?.[e] ?? Q[e]);
    }),
    s(() => ({ values: a.values, style: i ? S0 : C0 }), [i, a])
  );
}
function Il(e, t) {
  let n = f.useRef({});
  f.useEffect(() => {
    if (t !== void 0)
      for (let r of Jm(e)) {
        let i = e[r],
          a,
          o;
        function s() {
          let e = n.current[r];
          (e && e.stop(),
            (n.current[r] = Ee({
              keyframes: [i.get(), o],
              velocity: i.getVelocity(),
              ...t,
              restDelta: 0.001,
              onUpdate: a,
            })));
        }
        i.attach((e, t) => ((o = e), (a = t), R.postRender(s), i.get()));
      }
  }, [JSON.stringify(t)]);
}
function Ll(e, t) {
  let n = F0();
  return {
    inputRange: kl(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of b0) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function Rl(e) {
  let t = F0();
  for (let { target: n } of e) for (let e of b0) t[e]?.push(n[e]);
  return t;
}
function zl(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: r,
    spring: i,
    transformViewportThreshold: a = 0,
  },
  o
) {
  let s = ne(),
    c = bl(P0(r, s), t),
    l = !t || !r,
    u = e === `onScrollTarget`,
    d = hn();
  return (
    n(() => {
      if (!l && u)
        return re((e, { y: t }) => {
          if (!r[0] || (r[0].ref && !r[0].ref.current)) return;
          let { inputRange: n, effectKeyOutputRange: i } = Ll(r, a * t.containerLength);
          if (n.length !== 0)
            for (let e of b0)
              (s && e !== `opacity`) ||
                (n.length === i[e].length &&
                  i[e][0] !== void 0 &&
                  c.values[e].set(N(t.current, n, i[e])));
        });
    }, [s, u, a, r, l, c]),
    Qs(
      o,
      (t) => {
        if (l || u || t === null) return;
        let n = Rl(r);
        return re(
          (e, { y: t }) => {
            for (let e of b0)
              (s && e !== `opacity`) ||
                (I0.length === n[e].length &&
                  n[e][0] !== void 0 &&
                  c.values[e].set(N(t.progress, I0, n[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [d, s, e, u, r, l]
    ),
    Il(c.values, i),
    gn(() => {
      if (l) return;
      let e = P0(r, s);
      for (let t of b0) c.values[t].set(e?.[t] ?? Q[t]);
    }),
    f.useMemo(() => ({ values: c.values, style: t ? S0 : C0 }), [t, c])
  );
}
function Bl(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function Vl(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = ol(n);
    if (r) {
      for (let i of R0)
        if (L0[i]?.has(r)) {
          t[i][r] = v_(e)[n];
          break;
        }
    } else t.forwardedProps[n] = v_(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = Bl(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = Bl(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function Hl(e) {
  return H(e) && V0 in e;
}
function Ul(e, t) {
  if (!e || !H(e)) return t;
  for (let n in e) {
    let r = e[n];
    Fe(r) && yl(n) && V(r.get()) && t[n].push(r);
  }
}
function Wl(e) {
  return B(e) || Array.isArray(e);
}
function Gl() {
  return f.useContext(U0);
}
function Kl(e) {
  let t = ms(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function ql(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function Jl() {
  if (M === void 0 || Y0)
    return /* @__PURE__ */ O(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw Z0;
}
function Yl({ children: e }) {
  return S($0) ? e : /* @__PURE__ */ O(y, { fallback: Q0, children: e });
}
function Xl() {
  return /* @__PURE__ */ O(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function Zl(e, t) {
  if (!mt || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  kn(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function Ql(...e) {
  console.error(...e);
}
function $l() {
  return G.current() !== G.canvas;
}
function eu({ getErrorMessage: e, fallback: t, children: n }) {
  return $l()
    ? /* @__PURE__ */ O(tu, {
        fallback: t,
        children: /* @__PURE__ */ O(tv, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function tu({ children: e, fallback: t = ev }) {
  return M === void 0
    ? /* @__PURE__ */ O(y, { fallback: t, children: e })
    : /* @__PURE__ */ O(Yl, { children: e });
}
function nu() {
  return /* @__PURE__ */ O(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function ru() {
  return f.useContext(rv);
}
function iu() {
  let e = ru();
  return f.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0;) t = t.parent;
    return t;
  }, [e]);
}
function au({ children: e, scopeId: t, nodeId: n }) {
  let r = ru(),
    i = f.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ O(rv.Provider, { value: i, children: e });
}
function ou(e, t) {
  return `${iv}${e}:${t}`;
}
function su(e, t) {
  return lu(`component`, e, t);
}
function cu(e, t) {
  return lu(`override`, e, t);
}
function lu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${ou(t, n)} → click “Show Layer”.`;
}
function uu(e, t, n, r, i, a) {
  let o = fu(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function du(e, t, n, r) {
  return fu(e, t, n, r);
}
function fu(e, t, n, r) {
  return !!(He(n) || (n === 1 && r && e === t));
}
function pu(e, t, n, r, i, a) {
  let o = ru();
  if (He(t) || He(n)) return /* @__PURE__ */ O(nv, { children: e });
  let { disableCustomCode: s } = q0();
  return s && r
    ? /* @__PURE__ */ O(nu, {})
    : (uu(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ O(eu, {
          getErrorMessage: su.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ O(au, { scopeId: t, nodeId: n, children: e })),
      e);
}
function mu(e) {
  if (e !== ov) {
    ov = e;
    for (let e of sv) e();
  }
}
function hu(e) {
  function t(n) {
    n.pointerType === `mouse` && (W.removeEventListener(`pointermove`, t, !0), e());
  }
  W.addEventListener(`pointermove`, t, !0);
}
function gu() {
  if (ov !== void 0 || M === void 0) return;
  let e = W.matchMedia(`(any-hover: hover)`);
  ov = e.matches;
  let t = !1;
  (ov ||
    hu(() => {
      ((t = !0), mu(!0));
    }),
    e.addEventListener(`change`, function (e) {
      mu(e.matches || t);
    }));
}
function _u() {
  return (gu(), vu());
}
function vu() {
  return ov ?? !1;
}
function yu(e) {
  return (
    sv.add(e),
    gu(),
    () => {
      sv.delete(e);
    }
  );
}
function bu(e = !1) {
  let [t, n] = k(e);
  return (
    dg(function () {
      function e(e = !0) {
        let t = vu();
        e ? u(() => n(t)) : n(t);
      }
      let t = yu(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function xu(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function Su(e) {
  return !(!e || e.placement || e.alignment);
}
function Cu(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      qe(e);
  }
}
function wu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${Cu(t)}, -100%`;
    case `right`:
      return `0%, ${Cu(t)}`;
    case `bottom`:
      return `${Cu(t)}, 0%`;
    case `left`:
      return `-100%, ${Cu(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Tu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n;) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    n = Eu(n);
  }
}
function Eu(e) {
  let t = e.getAttribute(mv),
    n = t ? document.getElementById(t) : null;
  return n ? (e.hasAttribute(`data-framer-lightbox-portal`) ? n : Eu(n)) : e.parentElement;
}
function Du(e) {
  let { registerCursors: t } = S(cv),
    r = uo(() => e),
    i = A();
  n(() => t(r, i), [t, r, i]);
}
function Ou(e) {
  return !!(e && typeof e == `object` && _v in e);
}
function ku(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function Au() {
  return G.current() === G.canvas;
}
function ju(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function Mu(e) {
  return e.startsWith(`/_framer/`);
}
function Nu(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function Pu(e, t, n, r) {
  if (B(e)) {
    let i = ju(e);
    if (!t.routes || !t.getRoute || !n || !i || Mu(e)) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = Qi(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function Fu(e) {
  return B(e) && e.startsWith(`data:${wv}`);
}
function Iu(e) {
  if (Fu(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(bv) ? r.get(bv) : void 0,
        a,
        o = r.get(xv),
        s = r.get(Sv),
        c = r.get(Cv);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function Lu(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = Iu(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function Ru(e) {
  if (!Fu(e)) return e;
  let t = Iu(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: zu(i) };
}
function zu(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function Bu(e, t, n, i, a, o, c) {
  let l = S(Tv),
    u = iu(),
    d = s(() => ({ scopeId: t, nodeId: n, furthestExternalComponent: u }), [t, n, u]),
    f = fn(),
    p = mn(),
    { locales: m } = vr(),
    h = s(() => {
      let e = Ou(i) ? i : Ru(i);
      if (e) return Pu(e, f, p, m);
    }, [p, i, f, m]),
    g = !!(!Au() && l?.nodeId && d.nodeId),
    _ = C(
      (e) => {
        let { href: t, rel: n, target: r, navigate: i } = a;
        if (!t) return;
        let s = () => void o?.(t);
        e ? (s(), Uu(t, ``, `_blank`)) : h ? i?.(s) : (s(), Uu(t, n, r));
      },
      [a, h, o]
    ),
    y = C(
      (e) => {
        a.href && (e.preventDefault(), e.stopPropagation(), _(ir(e)));
      },
      [a, _]
    ),
    b = C(
      (e) => {
        a.href && e.button === 1 && (e.preventDefault(), e.stopPropagation(), _(!0));
      },
      [a, _]
    ),
    x = C(
      (e) => {
        a.href && e.key === `Enter` && (e.preventDefault(), e.stopPropagation(), e.repeat || _(!1));
      },
      [a, _]
    );
  Qs(
    c,
    (e) => {
      e !== null && g && (e.dataset.hydrated = `true`);
    },
    [g]
  );
  let w = e;
  return (
    g &&
      (r.forEach(e, (e) => {
        Hu(e) &&
          (U(
            Vu(l),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          U(
            Vu(d),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          yv.collectNestedLink(l, d));
      }),
      (w = r.map(e, (e) => {
        if (!Hu(e)) return e;
        let t = Wu(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: y,
            onAuxClick: b,
            onKeyDown: x,
            as: r.as && Wu(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return v(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ O(Tv.Provider, { value: d, children: w })
  );
}
function Vu(e) {
  return !He(e?.nodeId);
}
function Hu(e) {
  return b(e) && (Wu(e.type) !== e.type || Wu(e.props.as) !== e.props.as);
}
function Uu(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function Wu(e) {
  return e === `a` ? `span` : ve(e) && le(e) === `a` ? P.span : e;
}
function Gu(e) {
  Dv = e;
}
function Ku() {
  return Dv;
}
function qu(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : qu(e.parentElement, t)
      : null;
}
function Ju({ children: e }) {
  return /* @__PURE__ */ O(Yl, { children: e });
}
function Yu(e) {
  return T(function (t, n) {
    return /* @__PURE__ */ O(Ju, { children: /* @__PURE__ */ O(e, { ...t, ref: n }) });
  });
}
function Xu(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return Qu(e, t, o, s, a, c, l, i, r);
}
function Zu(e, t, n, r) {
  if (e.routes && e.getRoute && ju(t) && !Mu(t))
    try {
      let [i, a] = t.split(`#`, 2);
      U(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      U(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = Qi(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function Qu(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = ki(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function $u() {
  let e = S(kv),
    t = mn()?.pathVariables;
  return e || t;
}
function ed(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(Ov)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function td() {
  return !!sa(`ss-only-routes`);
}
function nd(e) {
  if (M === void 0) return;
  let t = M.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function rd(e) {
  return oa(`rewrite`, e)?.description === `external`;
}
function id() {
  if (!q0().checkServerSideRouter) return !1;
  if (Nv === void 0) {
    let e = td();
    ((Pv = !e && Qn() && tr() < 16.4), (Nv = e || Pv));
  }
  return Nv;
}
function ad(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: rd(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === Ku() ? `client` : `server` };
}
async function od(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (Pv &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((Pv = !1), oa(`ss-only-routes`, t.headers.get(`server-timing`)) || (Nv = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return ad(t, e);
}
function sd(e, t) {
  Av.has(e) && Av.set(e, t);
}
async function cd(e) {
  await Gn(jv);
  try {
    sd(e, await od(e));
  } catch {
    Av.delete(e);
  }
}
async function ld(e) {
  try {
    let t = await od(e);
    return (sd(e, t), t);
  } catch {
    return (cd(e), { decision: `server` });
  }
}
function ud(e) {
  if (!id()) return;
  let t = nd(e);
  if (!t || t.origin !== M.location.origin) return;
  let n = t.href;
  Av.has(n) || Av.set(n, ld(n));
}
function dd(e) {
  let t = nd(e);
  if (!t) return;
  let n = Av.get(t.href);
  return n && !We(n) ? n : void 0;
}
async function fd(e) {
  let t = nd(e);
  if (!t) return;
  let n = Av.get(t.href);
  if (n) return We(n) ? Promise.race([n, Gn(Mv).then(() => void 0)]) : n;
}
function pd() {
  let e = d.connection || d.mozConnection || d.webkitConnection || {},
    t = d.deviceMemory && d.deviceMemory < Lv,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? Rv : zv));
  }
  (e.addEventListener?.(`change`, a), a());
  let o = new IntersectionObserver(l, { threshold: Iv }),
    s = 0;
  async function c(e, t) {
    if (r) return;
    ud(e.navigationUrl);
    let { id: n, preload: a } = e,
      l = Hv.get(n);
    if (!l?.size || Vv.has(n)) return;
    if (s >= i) {
      setTimeout(() => c(e, t), Fv);
      return;
    }
    (++s, Vv.add(n));
    let u = a()?.catch(() => {});
    (o.unobserve(t), Bv.delete(t));
    for (let e of l) (o.unobserve(e), Bv.delete(e));
    (l.clear(), Hv.delete(n), await u, --s);
  }
  function l(e) {
    for (let t of e) {
      let e = t.target,
        n = Bv.get(e);
      if (!n || Vv.has(n.id)) {
        (o.unobserve(e), Bv.delete(e));
        continue;
      }
      let r = n.id,
        i = Hv.get(r),
        a = Hv.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : Hv.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => c(n, e), Fv))
        : (i && i.delete(e), a <= 1 && Hv.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!Vv.has(n))
      return (
        Bv.set(e, { id: n, preload: t, navigationUrl: r }),
        o.observe(e),
        () => {
          (Bv.delete(e), o.unobserve(e));
        }
      );
  };
}
function md(e, t) {
  let n = ju(e),
    r = {
      href: e === `` || Nu(e, n) ? e : `https://${e}`,
      target: hd(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = ur(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function hd(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function gd(e, t) {
  console.warn(
    Ke(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function _d(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return gd(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return We(i) ? i.catch(gd) : i;
  } catch (e) {
    gd(e);
  }
}
async function vd(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      U(a, `unresolvedSlug should be defined`);
      let o = _d(a, r, n),
        s = We(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function yd(e, t, n, r, i = []) {
  if (G.current() === G.canvas) return { path: void 0, hash: void 0 };
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = _d(o, r, n);
      We(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function bd() {
  let e = Hn();
  return C((t, n, r, i = []) => yd(t, n, r, e, i), [e]);
}
function xd({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = Hn();
  return C(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = Ou(r) ? r : Ru(r);
      if (!Ou(c))
        return kn(
          `published_site_click`,
          {
            ...s,
            href: o ? Sd(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId),
          [t] = Object.values(c.pathVariables);
        if (e && B(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (We(n) ? await n : n) ?? null;
        }
      }
      return kn(
        `published_site_click`,
        {
          ...s,
          href: o ? Sd(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function Sd(e) {
  try {
    let t = new URL(e, W.document.baseURI);
    return t.origin === W.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Cd(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function wd(e, t, n) {
  return async (r) => {
    let i = ir(r),
      a = qu(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await zh({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function Td(e, t, n) {
  return async (r) => {
    let i = await Ed(t);
    i.decision === `client` ? n(r) : Dd(t ?? e, r, i.redirectUrl);
  };
}
async function Ed(e) {
  return !e || !id()
    ? { decision: `client` }
    : dd(e) || (ud(e), (await fd(e)) ?? { decision: `server` });
}
async function Dd(e, t, n) {
  (await zh({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    M.location.assign(Od(e, n)));
}
function Od(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, M.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function kd(e) {
  let t = Ei(e);
  if (t && M.location.pathname === t) {
    let e = new URL(M.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return M.location.href;
}
function Ad(e, t, n) {
  if (t || M === void 0) return;
  let r = kd(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function jd(e, t, n, r, i, a, o, s) {
  if (!n) return md(e, r);
  let c = Zu(t, e, s, o);
  if (!c) return md(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return md(e, r);
  let m = ki(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !ht,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = hd(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = Ad(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = Td(m, _, (e) =>
      Cd(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: wd(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && ed(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function Md(e, t, n) {
  let r = Pd(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (Re(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (Re(c) && c?.(e, t), Nd(e.target, n.current) || a?.(e, t));
          }
        : void 0,
  };
}
function Nd(e, t) {
  if (!(e instanceof Element)) return !1;
  let n = e.closest(`[data-nested-link][href]`);
  return !!(n && n !== t && t?.contains(n));
}
function Pd(e, t) {
  let n = H(e) ? e : void 0,
    r = n && !Ve(n),
    i = t && !Ve(t);
  if (r || i) return { ...n, ...t };
}
function Fd(e, t, n) {
  if (!t) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: Id } : { ...i, onTap: r }) : e;
}
function Id(e) {
  let t = qu(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function Ld() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l;) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function Rd() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, Ld(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: Gv, difficulty: Kv, tokenLength: qv, maxTime: Jv }));
  });
}
function zd(e) {
  return Yv.exec(e)?.[1];
}
function Bd(e, t) {
  return JSON.stringify(t === void 0 ? [e] : [e, t]);
}
function Vd() {
  let e = f.useContext(cy),
    t = f.useMemo(
      () =>
        Zv.map((e) => ({
          inputRef: f.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: f.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${Et}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: f.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [$v.name]: e.originalName,
                [$v.value]: o,
                [$v.setAttribute]: e.methodsUsed.setAttribute,
                [$v.valueProperty]: e.methodsUsed.valueProperty,
                [$v.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [$v.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [$v.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${Et}_${ey.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${Et}_${ey.fieldCount}`, r.toString()),
          n.append(`${Et}_${ey.fieldFilledCount}`, i.toString()),
          n.append(`${Et}_${ey.hpVersion}`, Xv),
          n.append(`${Et}_${ey.siteId}`, e || ``),
          n.append(`${Et}_${ey.timeToSubmissionSinceModuleLoad}`, ty()));
      },
      [t, e]
    ),
  };
}
function Hd({ states: e }) {
  return /* @__PURE__ */ O(w, {
    children: e.map((e) => /* @__PURE__ */ O(ny, { inputStateRef: e }, `hp_${e.originalName}`)),
  });
}
function Ud({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          Wd(e, t, n);
        })
      : Wd(e.pageviewEventData.current, t, n));
}
function Wd(e, t, n) {
  return kn(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function Gd({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? sy : oy;
    case `incomplete`:
      return e === `error` ? sy : ay;
    case `submit`:
      return ry;
    case `success`:
      return iy;
    case `error`:
      return sy;
    default:
      qe(t);
  }
}
function Kd({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function qd(e) {
  e.preventDefault();
}
function Jd(e, t) {
  let n = Nu(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function Yd(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if ((t.required && t.value === ``) || at(t)) return !0;
    } else if (Yd(t)) return !0;
  return !1;
}
async function Xd(e, t, n, r, i) {
  let a = await Rd();
  if (!a) throw Error(`Failed to calculate proof of work`);
  let o = { "Framer-Site-Id": r, "Framer-POW": a.secret, "Framer-Form-Fields": et(n, t) };
  i && (o[`Framer-Form-Schema`] = i);
  let s = await fetch(e, { body: t, method: `POST`, headers: o });
  if (s.ok) return s;
  {
    let e = await s.json(),
      t = `Failed to submit form`;
    throw Zd(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function Zd(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    H(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function Qd({ EditorBar: e, fast: t = !1 }) {
  let n = S(cy),
    r = l(vt, t ? fy : py, bt),
    i = q0(),
    a = s(() => {
      let e = {},
        t;
      for (t in i)
        i.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = i[t]);
      return e;
    }, [i]);
  return !e || !n || !r
    ? null
    : /* @__PURE__ */ O(dy, {
        children: /* @__PURE__ */ O(y, {
          children: /* @__PURE__ */ O(e, { framerSiteId: n, features: a }),
        }),
      });
}
function $d(e, t) {
  return e.replace(Vh, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function ef({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = j(),
    i = j(),
    a = j(t),
    o = j(null);
  ((a.current = t),
    h(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = k(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? nf(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? nf(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && tf(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ O(my.Provider, { value: s, children: n });
}
async function tf(e, t) {
  if (!Mn(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    kn(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function nf(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? $d(r.path, n) : r.path) : ``;
}
function rf(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function af() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((hy = e.timeZone), (gy = e.locale));
}
function of({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  ii(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: Yr()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function sf(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = Yr();
  ii(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function cf(e, t, n, r) {
  let i = Yr();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    ii(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      ki(t, n)
    ));
}
function lf() {
  return Qn() ? (tr() >= 17 ? by : yy) : xy;
}
function uf(e = gf) {
  let t = (e) => {
    e.persisted && yf();
  };
  (Qn() && M.addEventListener(`pageshow`, t), (vy = Date.now() - lf()));
  let n = df(),
    r = _f(e);
  return function () {
    (M.removeEventListener(`pageshow`, t), n(), r());
  };
}
function df() {
  let e = M.history.scrollRestoration;
  return (
    (M.history.scrollRestoration = `manual`),
    function () {
      M.history.scrollRestoration = e;
    }
  );
}
function ff(e) {
  return H(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function pf() {
  return { x: M.scrollX, y: M.scrollY };
}
function mf() {
  let e = Yr();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (ff(t)) return t;
}
function hf(e) {
  let t = Yr();
  t && (ni({ ...t, scrollPosition: e }), (vy = Date.now()));
}
function gf(e, t = !1) {
  let n = mf();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (!t) {
      let e = lf();
      if (Date.now() - vy < e) return;
    }
    hf(e);
  }
}
function _f(e) {
  let t = () => {
      e(pf());
    },
    n = () => {
      e(pf(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), M.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), M.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in M)) {
    let e = vf(t);
    return function () {
      (i(), e());
    };
  }
  return (
    M.addEventListener(`scrollend`, t),
    function () {
      (i(), M.removeEventListener(`scrollend`, t));
    }
  );
}
function vf(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && Xr(Yr()) === t && e());
    },
    a = () => {
      let e = Xr(Yr());
      e === void 0 ? r() : (clearTimeout(t), (n = e), (t = M.setTimeout(i, lf())));
    };
  return (
    M.addEventListener(`scroll`, a),
    function () {
      (M.removeEventListener(`scroll`, a), r());
    }
  );
}
function yf() {
  let e = mf();
  return e ? (M.scrollTo(e.x, e.y), !0) : !1;
}
function bf(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function xf(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (bf(n, t), !0);
}
function Sf(e, t, n) {
  n !== `preserve-scroll-position` &&
    R.render(
      () => {
        (n === `restore-scroll-position` && yf()) || xf(e, t) || M.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function Cf(e, t) {
  R.read(() => {
    M.scrollY === 0 &&
      M.scrollX === 0 &&
      R.render(
        () => {
          yf() || xf(e, t);
        },
        !1,
        !0
      );
  });
}
function wf(e) {
  let t = q0().scrollRestoration,
    r = j(void 0),
    i = j(!1),
    a = !(!t || e),
    o = C(
      (e) => {
        ((r.current = e), a && (i.current = !0));
      },
      [a]
    ),
    s = C((e, t = !1) => {
      i.current || gf(e, t);
    }, []),
    c = C(() => {
      a && (i.current = !0);
    }, [a]),
    l = C(() => r.current !== void 0 || i.current, []),
    u = C((e, t) => {
      let n = r.current;
      n &&
        n.routeId === e &&
        n.remountKey === t &&
        ((r.current = void 0), (i.current = !1), Sf(n.hash, n.shouldSmoothScroll, n.behavior));
    }, []);
  return (
    n(() => {
      if (a) return uf(s);
    }, [a, s]),
    {
      usesCustomScrollRestoration: a,
      isNavigationCommitPending: l,
      onHistoryTraversal: c,
      scheduleScroll: o,
      commitNavigationScroll: u,
    }
  );
}
function Tf({ currentRouteId: e, remountKey: t, scrollRestoration: r }) {
  let { commitNavigationScroll: i, usesCustomScrollRestoration: a } = r;
  return (
    n(() => {
      i(e, t);
    }),
    h(() => {
      a && Cf(M.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Ef() {
  let [e, t] = f.useState(0);
  return [e, f.useCallback(() => t((e) => e + 1), [])];
}
function Df({ children: e, loadSnippetsModule: t, serverDatabaseClient: n }) {
  let r = f.useMemo(() => ({ loadSnippetsModule: t, serverDatabaseClient: n }), [t, n]);
  return /* @__PURE__ */ O(My.Provider, { value: r, children: e });
}
function Of() {
  return f.useContext(My);
}
function kf(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function Af(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (U(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (U(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      qe(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await jf(a.createContextualFragment(e), r, i));
}
async function jf(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Mf(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await jf(r, e, null)));
  }
}
function Mf(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return Nf(r, t, n);
}
function Nf(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function Pf(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = Oy), (n = ky));
      break;
    case `bodyEnd`:
      ((t = Ay), (n = jy));
      break;
    case `headStart`:
      ((t = wy), (n = Ty));
      break;
    case `headEnd`:
      ((t = Ey), (n = Dy));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function Ff(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = kf(e),
    s = t.nextSibling;
  for (; s && s !== n;) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function If(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = Pf(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = Ff(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((Lf(t, o), s)) {
      await Af(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = kf(e.id),
      u = `${c}
${e.code}
${l}`,
      d = zf(e.id, n, r, i);
    d ? await Af(u, d, `afterend`) : await Af(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function Lf(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t;) {
    let e = n.nextSibling;
    (Rf(n) && n.remove(), (n = e));
  }
}
function Rf(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function zf(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = Ff(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function Bf() {
  let { loadSnippetsModule: e, serverDatabaseClient: t } = Of();
  return C(
    async (n, r, i, a) => {
      if (!e) return;
      let o = document.getElementById(Sy)?.dataset[Cy] !== void 0;
      if (a && o) return;
      let { getSnippets: s, snippetsSorting: c } = await e.readMaybeAsync(),
        l = await s(n, r, i, t);
      for (let e in l) {
        let t = e;
        await If(t, l[t], c[t]);
      }
    },
    [e, t]
  );
}
function Vf(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function Hf({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === eh),
    { path: d } = await mr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = Vf(d, e));
  let f;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await mr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = Vf(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === "default" && (f = d));
  }
  let p = l.length > 1;
  return (
    f && p && l.push({ href: f, hrefLang: `x-default` }),
    () => {
      (Wr(c, M.location.href), Gr(p ? l : []));
    }
  );
}
function Uf({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = Hn(),
    l = Bf();
  h(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && Zl(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ or()
          : mr({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === eh),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await Hf({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && Zl(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function Wf(e) {
  if (!e) return pt;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function Gf(e) {
  let t = ui(e),
    n = j(void 0),
    r = C(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: C(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = yn(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(pt);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let f = M.navigation?.transition;
        u();
        try {
          await f?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || ag();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function Kf({
  defaultPageStyle: e,
  disableHistory: t,
  initialPathVariables: r,
  initialRoute: a,
  notFoundPage: o,
  collectionUtils: c,
  routes: l,
  initialLocaleId: d,
  initialCollectionItemId: f,
  initialContentLocaleIdOverride: p,
  locales: m = $m,
  initialCanonicalPathVariables: g,
  preserveQueryParams: _ = !1,
  LayoutTemplate: v,
  EditorBar: y,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x,
}) {
  Wi();
  let w = s(() => fa(l), [l]),
    T = C((e) => l[w(e)], [l, w]),
    E = ai({
      disabled: t,
      routes: l,
      routeId: a,
      initialPathVariables: r,
      initialLocaleId: d,
      initialContentLocaleId: p,
      initialCanonicalPathVariables: g,
    }),
    D = Hr(),
    [k, A] = Ef(),
    te = qr(`framer-route-change`),
    N = j(!0),
    ne = j(),
    P = j(0),
    re = j(a),
    F = j(r),
    ie = j(),
    ae = j(d),
    oe = wf(t),
    { isNavigationCommitPending: se, usesCustomScrollRestoration: ce } = oe,
    { startNavigation: le, cancelPendingNavigation: ue } = Gf(ce),
    de = Hn(),
    fe = oe.scheduleScroll,
    pe = ae.current,
    me = re.current,
    he = F.current,
    I = l[me],
    ge = I?.path;
  if (!I) throw Error(`Router cannot find route for ${me}`);
  let L = s(() => m.find(({ id: e }) => e === eh), [m]),
    R = s(() => m.find(({ id: e }) => (pe ? e === pe : e === "default")) ?? null, [pe, m]),
    _e = S(Zm);
  h(() => {
    _e?.(me, he, pe ?? `default`);
  }, [_e, me, he, pe]);
  let {
      contentLocale: ve,
      currentCanonicalPathVariables: z,
      pageExistsInCurrentLocale: ye,
      setRouteContentState: be,
    } = Jf({
      activeLocale: R,
      currentRoute: I,
      initialCanonicalPathVariables: g,
      initialContentLocaleIdOverride: p,
      locales: m,
      routes: l,
    }),
    xe = R?.textDirection ?? `ltr`,
    Se = x ? xe : `ltr`;
  n(() => {
    x && document.documentElement.setAttribute(`dir`, xe);
  }, [xe, x]);
  let Ce = R?.code;
  n(() => {
    Ce && document.documentElement.setAttribute(`lang`, Ce);
  }, [Ce]);
  let we = ci(),
    Te = s(
      () => ({
        activeLocale: R,
        contentLocale: ve,
        locales: m,
        setLocale: async (e) => {
          let n = ++P.current,
            r = te({ localized: !0 });
          if ((await zh({ priority: `user-blocking`, continueAfter: `paint` }), n !== P.current)) {
            r.ignore?.();
            return;
          }
          let i;
          B(e) ? (i = e) : H(e) && (i = e.id);
          let a = m.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let o = re.current,
            s = l[o];
          if (!s) {
            r.ignore?.();
            return;
          }
          let c = Ei(b);
          try {
            let e = await we({
              currentLocale: R,
              nextLocale: a,
              route: s,
              routeId: o,
              defaultLocale: L,
              pathVariables: F.current,
              preserveQueryParams: _,
              sitePrefix: c,
            });
            if (!e || n !== P.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && c + e.path,
              { contentLocaleId: l, canonicalPathVariables: d } = await _r({
                activeLocale: a,
                defaultLocale: L,
                collectionUtilsCache: de,
                locales: m,
                pathVariables: e.pathVariables,
                route: s,
                routeId: o,
              });
            if (n !== P.current) {
              r.ignore?.();
              return;
            }
            ((N.current = !1),
              (ae.current = a.id),
              (ne.current = i),
              (F.current = e.pathVariables),
              be(l, d));
            let f = s.path && e.pathVariables ? $d(s.path, e.pathVariables) : s.path;
            (fe({
              routeId: o,
              remountKey: `${a.id}${f}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              le(
                () => {
                  D(o, o, () => u(A));
                },
                r,
                t
                  ? void 0
                  : i
                    ? () => {
                        of({
                          routeId: o,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: l,
                          canonicalPathVariables: d,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [R, L, ve, t, A, m, _, be, l, fe, le, D, te, we, de, b]
    ),
    Ee = C(
      (e, t, n, r, i, a, o, s, c, d, f) => {
        N.current = !1;
        let p = re.current,
          m = l[e],
          h = vn(m, n),
          g = m?.path && i ? $d(m.path, i) : m?.path;
        ((re.current = e),
          (ae.current = t),
          (F.current = i),
          (ie.current = void 0),
          be(a, o),
          (ne.current = r),
          fe({
            routeId: e,
            remountKey: `${t}${g}`,
            hash: h,
            shouldSmoothScroll: d ?? !1,
            behavior: s
              ? ce
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          s
            ? (ue(), u(A))
            : le(
                (t) => {
                  D(p, e, () => u(A), t);
                },
                c,
                f,
                !0
              ));
      },
      [A, be, l, ce, fe, le, D, ue]
    );
  (oi(oe, re, Ee, E),
    h(() => {
      if (t) return;
      let e = () => {
        let e = Yr(),
          t = M.location.hash === `` ? void 0 : M.location.hash.slice(1);
        (e && vn(l[e.routeId], e.hash) === t) ||
          ri({
            ...(e ||
              (Qr() ?? { routeId: re.current, pathVariables: F.current, localeId: ae.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (M.addEventListener(`hashchange`, e), () => M.removeEventListener(`hashchange`, e));
    }, [t, l]));
  let De = C(
      async (e, n, r, i, a) => {
        let o = w(e),
          s = l[o],
          c = Jt(s?.page) ? s.page.getStatus() : void 0,
          u = c?.hasRendered,
          d = te({ cached: u, preloaded: u ? void 0 : c?.hasLoaded }),
          f = Wf(a);
        if (
          (zh({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(f),
          await zh({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = s?.path ?? `/`;
          for (let n of t.matchAll(Vh)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let p = vn(s, n),
          h = F.current,
          g = ae.current;
        if (
          ie.current === void 0 &&
          rf({ routeId: re.current, pathVariables: h }, { routeId: o, pathVariables: r })
        ) {
          let e = se();
          if (e) {
            let e = s?.path && r ? $d(s.path, r) : s?.path;
            fe({
              routeId: o,
              remountKey: `${g}${e}`,
              hash: p,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else ue();
          (d.ignore?.(), !e && ce && Sf(p, i, `scroll-to-hash-or-top`));
          let a = l[o];
          (!t &&
            a &&
            cf(
              o,
              a,
              {
                currentRoutePath: a.path,
                currentRoutePathLocalized: a.pathLocalized,
                currentPathVariables: h,
                pathVariables: r,
                hash: n,
                localeId: g,
                preserveQueryParams: _,
                siteCanonicalURL: b,
              },
              f
            ),
            !e && !ce && Sf(p, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!s) return;
        let v = l[re.current],
          y =
            Ei(b) +
            ki(s, {
              currentRoutePath: v?.path,
              currentRoutePathLocalized: v?.pathLocalized,
              currentPathVariables: h,
              hash: n,
              pathVariables: r,
              localeId: g,
              localeSlug: m.find(({ id: e }) => e === g)?.slug,
              preserveQueryParams: _,
              relative: !1,
              siteCanonicalURL: b,
            }),
          x = {};
        ie.current = x;
        let { contentLocaleId: S, canonicalPathVariables: C } = await _r({
          activeLocale: R,
          defaultLocale: L,
          collectionUtilsCache: de,
          locales: m,
          pathVariables: r,
          route: s,
          routeId: o,
        });
        ie.current === x &&
          Ee(
            o,
            g,
            n,
            y,
            r,
            S,
            C,
            !1,
            d,
            i,
            t
              ? void 0
              : () => {
                  (f(),
                    sf(o, s, {
                      historyPath: y,
                      currentRoutePath: v?.path,
                      hash: n,
                      pathVariables: r,
                      contentLocaleId: S,
                      canonicalPathVariables: C,
                      localeId: g,
                    }));
                }
          );
      },
      [ue, w, l, m, Ee, t, _, b, te, ce, se, fe, de, L, R]
    ),
    Oe = ne.current,
    ke = _y(I, me, Oe, he, R, f),
    Ae = N.current;
  Uf({
    activeLocale: R,
    contentLocale: ve,
    currentPathVariables: he,
    currentRoute: I,
    currentRouteId: me,
    isInitialNavigation: Ae,
    locales: m,
    siteCanonicalURL: b,
  });
  let je = s(
      () => ({
        navigate: De,
        getRoute: T,
        currentRouteId: me,
        currentPathVariables: he,
        currentCanonicalPathVariables: z,
        routes: l,
        collectionUtils: c,
        preserveQueryParams: _,
        pageviewEventData: ke,
        siteCanonicalURL: b,
        isInitialNavigation: Ae,
      }),
      [De, T, me, he, z, l, c, _, b, ke, Ae]
    ),
    Me = ge && he ? $d(ge, he) : ge,
    Ne = `${pe}${Me}`,
    Pe = uo(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ O(dn, {
    api: je,
    children: /* @__PURE__ */ O(Wh.Provider, {
      value: Te,
      children: /* @__PURE__ */ O(Gh.Provider, {
        value: Se,
        children: /* @__PURE__ */ O(fv, {
          children: /* @__PURE__ */ O(xi, {
            routerRenderKey: k,
            currentRouteId: me,
            isNavigationCommitPending: oe.isNavigationCommitPending,
            children: /* @__PURE__ */ ee(ef, {
              currentRoutePath: Me,
              routerAPI: je,
              children: [
                y && /* @__PURE__ */ O(Qd, { EditorBar: y, fast: !0 }),
                /* @__PURE__ */ O(X0, {
                  children: /* @__PURE__ */ ee(Yl, {
                    children: [
                      /* @__PURE__ */ O(Ng.Start, {}),
                      /* @__PURE__ */ O(Tf, {
                        currentRouteId: me,
                        remountKey: Ne,
                        scrollRestoration: oe,
                      }),
                      /* @__PURE__ */ O(Fg, {
                        notFoundPage: o,
                        defaultPageStyle: e,
                        routerRenderKey: k,
                        children: /* @__PURE__ */ O(qf, {
                          LayoutTemplate: v,
                          webPageId: I?.abTestingVariantId ?? me,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ O(
                              i,
                              { children: ye ? Yi(I.page, t ? Pe : e) : o && Yi(o, e) },
                              Ne
                            ),
                        }),
                      }),
                      y && /* @__PURE__ */ O(Qd, { EditorBar: y }),
                      /* @__PURE__ */ O(Bi, {}),
                      /* @__PURE__ */ O(Ng.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function qf({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ O(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function Jf({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let o = j(n),
    c = j(r),
    l = c.current,
    u = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    d = s(() => {
      if (!e) return null;
      let n;
      return (
        (n = u
          ? (l ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && xg.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, l, u, a]),
    f = C((e, t) => {
      ((c.current = e), (o.current = t));
    }, []);
  return {
    contentLocale: d,
    currentCanonicalPathVariables: o.current,
    pageExistsInCurrentLocale: u,
    setRouteContentState: f,
  };
}
function Yf(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function Xf(e) {
  return typeof e == `object` && !!e;
}
function Zf(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!Xf(r)) return;
    r = r[e];
  }
  return r;
}
function Qf(e) {
  return `${e.credentials}:${e.url}`;
}
function $f(e) {
  return B(e) && !Number.isNaN(Number(e));
}
function ep(e, t) {
  switch (e) {
    case `string`:
      return B(t) || V(t);
    case `color`:
      return B(t);
    case `boolean`:
      return ze(t);
    case `number`:
      return V(t) || $f(t);
    case `link`:
    case `image`:
      return B(t) && Nu(t, !1);
    default:
      return !1;
  }
}
function tp(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = Zf(e.data, t.resultKeyPath);
  if (He(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!ep(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function np(e) {
  return Math.max(e * 1e3, Py);
}
function rp(e, t) {
  if (G.current() === G.canvas) return !1;
  let n = np(t);
  return Date.now() >= e + n;
}
function ip(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    formFieldSchemaHashes: o,
    pathVariables: s,
    canonicalPathVariables: c,
    routes: l,
    collectionUtils: u,
    serverDatabaseClient: d,
    notFoundPage: p,
    isReducedMotion: m = !1,
    skipAnimations: h = !1,
    includeDataObserver: g = !1,
    localeId: _,
    locales: v,
    preserveQueryParams: y,
    EditorBar: b,
    defaultPageStyle: x,
    disableHistory: S,
    LayoutTemplate: C,
    siteCanonicalURL: w,
    adaptLayoutToTextDirection: T,
    loadSnippetsModule: E,
    initialCollectionItemId: D,
    initialContentLocaleIdOverride: ee,
  } = e;
  if (
    (f.useEffect(() => {
      n || u_.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ O(pi, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ O(Se, {
        reducedMotion: h ? `always` : m ? `user` : `never`,
        skipAnimations: h,
        children: /* @__PURE__ */ O(Vn, {
          collectionUtils: u,
          children: /* @__PURE__ */ O(Un, {
            client: d,
            children: /* @__PURE__ */ O(zy, {
              children: /* @__PURE__ */ O(cy.Provider, {
                value: a,
                children: /* @__PURE__ */ O(ly.Provider, {
                  value: o,
                  children: /* @__PURE__ */ O(Df, {
                    loadSnippetsModule: E,
                    serverDatabaseClient: d,
                    children: /* @__PURE__ */ O(Kf, {
                      initialRoute: i,
                      initialPathVariables: s,
                      initialCanonicalPathVariables: c,
                      initialLocaleId: _,
                      initialCollectionItemId: D,
                      initialContentLocaleIdOverride: ee,
                      routes: l,
                      collectionUtils: u,
                      notFoundPage: p,
                      locales: v,
                      defaultPageStyle: x ?? { minHeight: `100vh`, width: `auto` },
                      preserveQueryParams: y,
                      EditorBar: b,
                      disableHistory: S,
                      LayoutTemplate: C,
                      siteCanonicalURL: w,
                      adaptLayoutToTextDirection: T,
                    }),
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = g ? r0 : f.Fragment;
    return /* @__PURE__ */ O(e, {
      children: /* @__PURE__ */ O(pn, {
        routes: l,
        children: /* @__PURE__ */ O(W1, {
          children: f.isValidElement(t) ? t : f.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function ap(e) {
  let t = [];
  for (let { id: n } of op(e)) n !== "default" && t.push(n);
  return t;
}
function* op(e) {
  let t = e;
  for (; t;) (yield t, (t = t.fallback));
}
function sp(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !(He(e) || H(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function cp(e) {
  let t = j(e);
  return (
    c(() => {
      t.current = e;
    }, [e]),
    gi((...e) => (0, t.current)(...e), [])
  );
}
function lp(e, t, n) {
  return f.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function up(e) {
  for (let [t, n] of Object.entries(e)) if (W.matchMedia(n).matches) return t;
}
function dp(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && W.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function fp(e, t, n = !0) {
  let r = S(V1),
    i = ho(),
    a = Ye(),
    o = er() && (!i || a),
    s = j(o ? (up(t) ?? e) : e),
    c = j(n && r ? e : s.current),
    l = hs(),
    d = se(),
    f = C(
      (e) => {
        if (e !== s.current || e !== c.current) {
          function t() {
            ((s.current = c.current = e),
              u(() => {
                l();
              }));
          }
          i
            ? t()
            : d(() => {
                t();
              });
        }
      },
      [d, l, i]
    );
  return (
    dg(() => {
      i && f(a ? (up(t) ?? e) : e);
    }, [e, a, i, t, f]),
    dg(() => {
      n && r === !0 && f(s.current);
    }, []),
    h(() => {
      if (!o || a) return;
      let e = [];
      for (let [n, r] of Object.entries(t)) {
        let t = W.matchMedia(r),
          i = (e) => {
            e.matches && f(n);
          };
        (pp(t, i), e.push([t, i]));
      }
      let n = up(t);
      return (n && f(n), () => e.forEach(([e, t]) => mp(e, t)));
    }, [a, t, f, o]),
    [s.current, c.current]
  );
}
function pp(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function mp(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function hp(e) {
  setTimeout(e, 1);
}
function gp(e) {
  let t = /* @__PURE__ */ new Set(),
    n = dp(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (_p(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (gt ? W.requestIdleCallback : hp)(() => {
    document.querySelector(By)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (_p(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    vp(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function _p(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function vp(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function yp(e) {
  return H(e) && Vy in e && e.page !== void 0;
}
function bp(e, t) {
  return `${e}-${t}`;
}
function xp(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (U(r !== void 0, `nextVariant should be defined`), r);
}
function Sp(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Cp(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function wp(e, t) {
  return t[e] || `framer-v-${e}`;
}
function Tp(e, t, n) {
  return e && n.has(e) ? e : t;
}
function Ep() {
  let e = j(),
    t = j(),
    n = C(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    h(
      () => () => {
        n();
      },
      [n]
    ),
    C(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function Dp() {
  let e = j(),
    t = j(!1),
    n = j(),
    r = S(w1);
  return (
    h(
      () => () => {
        (e.current?.(), (n.current = void 0), (e.current = void 0));
      },
      []
    ),
    C(
      (i, a) => {
        if (!a?.current || t.current) {
          i();
          return;
        }
        if (((n.current = i), e.current)) return;
        let o = !1;
        e.current = $s(r, `undefined`, a.current, null, (e) => {
          ((t.current = e.isIntersecting),
            o ||
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), t.current && n.current?.());
              })));
        });
      },
      [r]
    )
  );
}
function Op(e) {
  let t = Ep(),
    n = Dp();
  return C(
    (r, i = !1) => {
      ht ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function kp() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (Wy = () => {
        (e(), (t = void 0));
      }));
  });
}
function Ap(e) {
  e.isTrusted && e.button === 0 && (performance.mark(`pointerdown-listener`), (Uy = kp()));
}
function jp() {
  (performance.mark(`click-received-listener`), (Uy = void 0), Wy?.(), (Wy = void 0));
}
function Mp(e = !1) {
  h(() => {
    e &&
      (document.addEventListener(`pointerup`, Ap, !0),
      document.__proto__.addEventListener.call(document, `click`, jp, !0));
  }, [e]);
}
function Np({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: o = {},
  ref: c,
}) {
  let l = hs(),
    d = Au(),
    f = uo(() => new Set(i));
  Mp(q0().yieldOnTap);
  let p = Op(c),
    m = j({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: Tp(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    h = C(
      (e) => {
        let {
            isHovered: t,
            isPressed: n,
            isError: r,
            enabledGestures: i,
            defaultVariant: a,
          } = m.current,
          o = Tp(e, a, f),
          s = Cp(i?.[o], t, n, !1, r);
        return [o, s ? bp(o, s) : void 0];
      },
      [f]
    ),
    g = C(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = h(r);
        if (o === e && s === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = s));
        let c = q0().yieldOnTap && m.current.isPressedHasUpdated;
        (c &&
          Uy &&
          (performance.mark(`wait-for-tap-start`),
          await Uy,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          c &&
            (performance.mark(`yield-on-tap-start`),
            await zh({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: g,
          isPressedHasUpdated: _,
        } = m.current;
        d || g || f || _ ? u(l) : p(() => u(l), i);
      },
      [h, l, p]
    ),
    _ = C(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !d && q0().disableHoverOnMobile && !_u() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          g(a, o, s, a, !1));
      },
      [g, d]
    ),
    v = C(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === Hy ? xp(r || [], i || n) : e;
        g(i, a, n, o, t, !0);
      },
      [g]
    ),
    y = C(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => u(l), !0));
    }, [l, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = h(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: b,
      gestureVariant: x,
      defaultVariant: S,
      enabledGestures: w,
      isHovered: T,
      isPressed: E,
      isError: D,
      loadedBaseVariant: O,
    } = m.current,
    ee = lp(m.current.baseVariant, m.current.gestureVariant, a);
  return s(() => {
    let e = [];
    b !== S && e.push(b);
    let t = w?.[b]?.loading,
      n = !D && !d && !!t && !O[b],
      r = n ? bp(b, `loading`) : x;
    r && e.push(r);
    let i = w?.[b],
      a = { onMouseEnter: () => _({ isHovered: !0 }), onMouseLeave: () => _({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => _({ isPressed: !0 }),
          onTapCancel: () => _({ isPressed: !1 }),
          onTap: () => _({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: b,
        gestureVariant: r,
        isLoading: n,
        transition: Sp(m.current.transitions, b),
        setVariant: v,
        setGestureState: _,
        clearLoadingGesture: y,
        addVariantProps: ee,
        gestureHandlers: a,
        classNames: al(wp(b, o), Cp(i, T, E, n, D)),
      }
    );
  }, [b, x, T, E, O, ee, v, S, w, _, y, o]);
}
function Pp(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (q0().disableCustomCode) return e;
  if (!$l()) return Ip(e, r, t, n);
  let a = Fp(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = ru();
    if (du(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ O(lg.Provider, {
            value: n,
            children: /* @__PURE__ */ O(eu, {
              getErrorMessage: cu.bind(null, t, n),
              fallback: /* @__PURE__ */ O(e, { ...r, ref: s }),
              children: /* @__PURE__ */ O(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (Ql(a.error), Ql(cu(t, n)), Zl(a.error), !0)),
          /* @__PURE__ */ O(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ O(lg.Provider, {
        value: n,
        children: /* @__PURE__ */ O(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return f.forwardRef(s);
}
function Fp(e, t, n, r) {
  try {
    return { status: `success`, Component: Ip(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Ip(e, t, n, r) {
  let i = Gy.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), Gy.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function Lp(e, t, n, r = qy) {
  let [i, a] = f.useState(e),
    [o, s] = f.useState(e);
  return (
    t && e !== o && (s(e), a(e)),
    [
      i,
      a,
      f.useCallback(
        (e) => {
          Li(e) ||
            (t && a(r(e)),
            n &&
              f.startTransition(() => {
                n(e);
              }));
        },
        [r, n, t]
      ),
    ]
  );
}
function Rp(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function zp() {
  return /* @__PURE__ */ O(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: /* @__PURE__ */ O(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function Bp(e, t) {
  h(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (M.addEventListener(`keyup`, n), () => M.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function Vp(e, t, n, r) {
  let i = M.innerHeight - r,
    a = Math.min(M.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function Hp(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new M.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function Up() {
  return (
    document.getElementById(`template-overlay`) ??
    document.getElementById(`overlay`) ??
    document.body
  );
}
function Wp(e, t) {
  return V(e) ? e : (t ?? 0);
}
function Gp(e) {
  return Wp(e?.paddingTop, e?.padding) + Wp(e?.paddingBottom, e?.padding);
}
function Kp(e) {
  return Wp(e?.paddingLeft, e?.padding) + Wp(e?.paddingRight, e?.padding);
}
function qp(e, t) {
  return !e || !t?.src ? t : { ...t, sizes: `min(100vw, ${e.maxWidth - Kp(e)}px)`, srcSet: void 0 };
}
function Jp(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in i2)) continue;
    let n = i2[t],
      r = e[t];
    if (V(n) && V(r) && n !== r) return !0;
  }
  return !1;
}
function Yp(e) {
  let t = ae.get(e.current);
  if (!t) return !1;
  if (Jp(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (Jp(e.latestValues)) return !0;
  return !1;
}
function Xp(e) {
  return T(function (
    { lightbox: t, lightboxClassName: n, onClick: r, onLayoutAnimationComplete: a, ...o },
    c
  ) {
    let l = S(_e),
      d = S(Ky),
      f = d?.stop,
      p = j(null),
      m = c ?? p,
      g = j(null),
      _ = j(),
      v = s(() => qp(t, o.background), [t, o.background]),
      [y, b] = k(!1),
      [T, E] = k(),
      D = C(() => {
        t &&
          (y
            ? u(() => {
                b(!0);
              })
            : R.read(() => {
                if (!m.current) return;
                let e = getComputedStyle(m.current),
                  n =
                    m.current.getAttribute(`data-border`) === `true`
                      ? getComputedStyle(m.current, `::after`)
                      : void 0,
                  r = m.current.offsetWidth ?? 1,
                  i = m.current.offsetHeight ?? 1,
                  a = Yp(m) ? { duration: 0 } : t.transition;
                u(() => {
                  (E({
                    borderRadius: e.borderRadius,
                    aspectRatio: r / (i || 1),
                    borderTop: n?.borderTopWidth,
                    borderRight: n?.borderRightWidth,
                    borderBottom: n?.borderBottomWidth,
                    borderLeft: n?.borderLeftWidth,
                    borderStyle: n?.borderStyle,
                    borderColor: n?.borderColor,
                    transition: a,
                    imageRendering: e.imageRendering,
                    filter: e.filter,
                  }),
                    b(!0),
                    f?.());
                });
              }));
      }, [t, y, m, f]),
      te = T?.aspectRatio ?? 1,
      M = cp(() => {
        if (!t || !v?.src) return;
        let e = _.current?.[v.src];
        if (e) return e;
        let n = Vp(te, t.maxWidth, Kp(t), Gp(t)),
          r = Hp(v, { width: n, height: n * te });
        return ((_.current = { [v.src]: r }), r);
      }),
      N = C(
        async (e) => {
          (r?.(e), !y && t && v && (await M(), D()));
        },
        [r, D, y, v, t, M]
      ),
      ne = C((e) => {
        (e?.stopPropagation(),
          u(() => {
            b(!1);
          }));
      }, []),
      re = C(() => {
        (y || g.current?.classList.remove(a2), a?.());
      }, [y, a]);
    (Bp(y, ne),
      h(() => {
        if (!t) return;
        let e;
        function n() {
          e = setTimeout(() => {
            M();
          }, 50);
        }
        function r() {
          clearTimeout(e);
        }
        let i = m.current;
        return (
          i?.addEventListener(`mouseenter`, n),
          i?.addEventListener(`mouseleave`, r),
          i?.addEventListener(`pointerdown`, M),
          () => {
            (r(),
              i?.removeEventListener(`mouseenter`, n),
              i?.removeEventListener(`mouseleave`, r),
              i?.removeEventListener(`pointerdown`, M));
          }
        );
      }, [M, m, t]));
    let F = A(),
      ie = T?.transition ?? o.transition ?? l.transition,
      ae = T?.borderRadius,
      oe = T?.imageRendering,
      se = T?.filter,
      ce = T?.borderTop,
      le = T?.borderRight,
      ue = T?.borderBottom,
      de = T?.borderLeft,
      fe = T?.borderStyle,
      pe = T?.borderColor,
      me = !!(ce || le || ue || de || fe || pe),
      he = me
        ? {
            "--border-top-width": ce,
            "--border-right-width": le,
            "--border-bottom-width": ue,
            "--border-left-width": de,
            "--border-style": fe,
            "--border-color": pe,
          }
        : void 0,
      I = { [mv]: o.id, [hv]: `` },
      ge = Wp(t?.paddingTop, t?.padding),
      L = Wp(t?.paddingBottom, t?.padding),
      ve = Wp(t?.paddingLeft, t?.padding),
      z = Wp(t?.paddingRight, t?.padding),
      ye = T?.borderRadius ? { ...o.style, borderRadius: T.borderRadius } : o.style,
      be = y ? (o.layoutDependency ? `${o.layoutDependency}-open` : `open`) : o.layoutDependency,
      xe = o.layoutId ?? (t ? F : void 0);
    return /* @__PURE__ */ ee(w, {
      children: [
        /* @__PURE__ */ O(e, {
          ...o,
          style: ye,
          onClick: N,
          layoutId: xe,
          ref: m,
          layoutDependency: be,
          transition: ie,
          onLayoutAnimationComplete: re,
        }),
        /* @__PURE__ */ O(De, {
          onExitComplete: () => {
            u(() => {
              (E(void 0), d?.start());
            });
          },
          children:
            y &&
            t &&
            v &&
            /* @__PURE__ */ O(
              i,
              {
                children: x(
                  /* @__PURE__ */ ee(w, {
                    children: [
                      /* @__PURE__ */ O(P.div, {
                        ...I,
                        className: n,
                        onClick: ne,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: t.zIndex,
                          backgroundColor: t.backdrop ?? `transparent`,
                        },
                        transition: ie,
                        initial: o2,
                        animate: s2,
                        exit: o2,
                      }),
                      /* @__PURE__ */ O(P.div, {
                        ...I,
                        className: n,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${ge}px ${z}px ${L}px ${ve}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: t.zIndex,
                        },
                        children: /* @__PURE__ */ O(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: te,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: t.maxWidth,
                          },
                          children: /* @__PURE__ */ O(P.div, {
                            ref: g,
                            layoutId: xe,
                            transition: ie,
                            onClick: D,
                            className: a2,
                            "data-border": me,
                            style: {
                              aspectRatio: te,
                              borderRadius: ae,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: oe,
                              filter: se,
                              ...he,
                            },
                            children: /* @__PURE__ */ O(To, {
                              image: v,
                              alt: v.alt,
                              draggable: o.draggable,
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  Up()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function Zp(e) {
  let t = {};
  for (let n in e) (me(n) || b_(n)) && (t[n] = e[n]);
  return t;
}
function Qp(e, t) {
  return u2 && !t
    ? Document.parseHTMLUnsafe(e)
    : ((l2 ??= new DOMParser()), l2.parseFromString(e, t ?? `text/html`));
}
function $p(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function em(e, t, n, r) {
  return e.replace(d2, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = Iu(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!yp(f) || !yp(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = vn(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = Ru(u);
    if (!_ || B(_)) return e;
    ed(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace(Ov, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = Si(m, v)), i + o + `"${$p(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function tm(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function nm(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function rm(e, t, n) {
  let r = j([]);
  tm(r.current, e) ||
    ((r.current = e),
    T_.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && G.current() === G.canvas && e > 0 && xs(n.current);
    }));
}
function im() {
  return { current: null };
}
async function am(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function om(e) {
  return e in h2;
}
function sm(e, t) {
  let n = {};
  for (let r in e) {
    if (!om(r)) continue;
    let i = e[r],
      a = h2[r];
    He(i) || He(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function cm(e, t = `character`, n, r, a) {
  if (r) {
    let t = im();
    return (n.add(t), /* @__PURE__ */ O(`span`, { ref: t, style: a, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let o = t === r,
          s = e.length <= 12;
        return /* @__PURE__ */ ee(
          i,
          {
            children: [
              /* @__PURE__ */ O(`span`, {
                style: { ..._2, whiteSpace: s ? `nowrap` : `unset` },
                children: e.match(g2)?.map((e, t) => {
                  let r = im();
                  return (
                    n.add(r),
                    /* @__PURE__ */ O(`span`, { ref: r, style: a, children: e }, e + t)
                  );
                }),
              }),
              o ? null : ` `,
            ],
          },
          e + t + o
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let o = t === r,
          s = im();
        return (
          n.add(s),
          /* @__PURE__ */ ee(
            i,
            {
              children: [
                /* @__PURE__ */ O(`span`, { ref: s, style: a, children: e }),
                o ? null : ` `,
              ],
            },
            e + t + o
          )
        );
      });
    }
    default:
      return e;
  }
}
function lm(e) {
  let t = e.type;
  if (t === `appear`) return e.tokenization ?? `character`;
  qe(t);
}
function um(e) {
  let t = [];
  return (
    V(e.x) && t.push(`translateX(${e.x}px)`),
    V(e.y) && t.push(`translateY(${e.y}px)`),
    V(e.scale) && t.push(`scale(${e.scale})`),
    V(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    V(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    V(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    V(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    V(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function dm(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  if (i === `appear`)
    return n.tokenization === `element`
      ? !e || !t
        ? void 0
        : {
            opacity: n.effect.opacity,
            filter: r ? void 0 : n.effect.filter,
            transform: r ? void 0 : um(n.effect),
          }
      : !e || !t
        ? { ..._2, display: `inline-block` }
        : {
            ..._2,
            display: `inline-block`,
            opacity: n.effect.opacity,
            filter: r ? void 0 : n.effect.filter,
            transform: r ? void 0 : um(n.effect),
          };
  qe(i);
}
function fm(e, t, n) {
  let r = uo(() => /* @__PURE__ */ new Set()),
    i = mo(),
    a = n || !i,
    o = ne(),
    c = j({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  c.current.effect = e;
  let l = e?.trigger ?? `onMount`,
    u = e?.target,
    d = e?.threshold;
  h(() => {
    if (!a || n) return;
    c.current.hasMounted = !0;
    function e() {
      let { effect: e } = c.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && c.current.hasAnimatedOnce) ||
        (e?.type === `appear` && c.current.isAnimating)
      )
        return;
      Object.assign(c.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      if (t === `appear`) {
        let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
          s = { current: void 0 };
        return (
          mm(
            a,
            e.effect,
            r,
            t,
            n,
            i,
            o,
            () => {
              Object.assign(c.current, { isAnimating: !1 });
            },
            s
          ),
          () => s.current?.()
        );
      }
      qe(t);
    }
    switch (l) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? Ne(n, e, { amount: d ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = u?.ref?.current;
        return t
          ? Ne(t, e, {
              amount: d ?? 0,
              root: document,
              margin: u?.offset ? `${u.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        qe(l);
    }
  }, [a, r, n, t, u, d, l]);
  let f = !!e,
    p = e ? lm(e) : void 0;
  return s(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !f)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = c.current,
          s = dm(a, n || pm(e, t, i), c.current.effect, o);
        return {
          text: (e) => cm(e, p, r, o, s),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = im();
            return (r.add(t), { ref: t, style: { ...e, ...s } });
          },
        };
      },
      play: () => {
        let { effect: e } = c.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            mm(p, e.effect, r, t, n, !1, o);
            break;
          }
          default:
            qe(t);
        }
      },
    }),
    [a, f, r, n, p]
  );
}
function pm(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function mm(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = sm(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await hm(n, u);
      if (
        e === null ||
        (ke(e, l, { ...r, restDelta: 0.001, delay: we(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        ke(e, n, { ...r, restDelta: 0.001, delay: we(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await am(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (R.read(() => {
          ((e = gm(n)),
            e.length !== 0 &&
              R.update(() => {
                let t = e.map((e, t) =>
                  ke(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          ke(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      qe(e);
  }
}
async function hm(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await am(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function gm(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function _m(e) {
  return e.type === i;
}
function vm(e) {
  return e.type === `br`;
}
function ym(e, t, n, i, o = {}, s, c = _m(e) ? -1 : 0) {
  let l = r.toArray(e.props.children);
  He(n) || (l = l.slice(0, 1));
  let u = !0;
  l = l.map((e) => {
    if (((b(e) && vm(e)) || (u = !1), b(e))) return ym(e, t, n, i, o, s, c + 1);
    let r = He(n) ? e : n;
    return B(r) && s ? s.text(r) : r;
  });
  let { "data-preset-tag": d, ...f } = e.props;
  if (B(e.type) || ve(e.type)) {
    let n = le(e.type) || e.type,
      a = d || n,
      p = B(a) ? t?.[a] : void 0;
    ((f.className = al(`framer-text`, f.className, p)),
      s && c === 0 && !u && Object.assign(f, s.props(f.style)));
    let m = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (m && h) {
      let e = bm(l, o);
      f.id = e;
      let t = al(`framer-text`, h),
        n = /* @__PURE__ */ O(`a`, { href: `#${e}`, className: t, children: l });
      ((f.style = { ...f.style, scrollMarginTop: i }), (l = [n]));
    }
    a === `ol` &&
      (f.style = {
        ...f.style,
        [Ht]: Sm(f.start ?? 1, r.count(f.children), f.style?.[`--list-style-type`] ?? ``),
      });
  }
  return a(e, f, ...l);
}
function bm(e, t) {
  let n = fi(e.map(xm).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function xm(e) {
  return B(e) || V(e)
    ? e.toString()
    : b(e)
      ? xm(e.props.children)
      : Array.isArray(e)
        ? e.map(xm).join(``)
        : ``;
}
function Sm(e, t, n) {
  return ct(Number(e) || 1, t, n);
}
function Cm(e) {
  try {
    let t = Qp(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function wm(e, t) {
  Em(e, Tm(t));
}
function Tm(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function Em(e, t) {
  (Dm(e, t),
    Array.from(e.children).forEach((e) => {
      Em(e, t);
    }));
}
function Dm(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function Om(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (A2[t[2]] || 1));
}
function km(e) {
  let t = Om(e.getAttribute(`width`)),
    n = Om(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function Am(e) {
  return e > j2 ? `lazy` : void 0;
}
function jm(e, t, n) {
  let r = Pm(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function Mm(e) {
  return e ? (e.fonts ?? Xi()) : Xi();
}
function Nm(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : Pm(e);
}
function Pm(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    Fm(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map(Im) })
      : t.fonts.push(Im(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function Fm(e) {
  return N2 in e;
}
function Im(e) {
  let t = Lm(e) || Rm(e) ? e : zm(e);
  return Rm(t) ? t : Bm(t);
}
function Lm(e) {
  return `source` in e;
}
function Rm(e) {
  return `cssFamilyName` in e;
}
function zm(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function Bm(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${M2}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function Vm(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
var Hm,
  Um,
  Wm,
  Gm,
  Km,
  qm,
  Jm,
  Ym,
  Xm,
  Zm,
  Qm,
  $m,
  eh,
  th,
  nh,
  rh,
  ih,
  ah,
  oh,
  sh,
  ch,
  lh,
  uh,
  dh,
  fh,
  ph,
  mh,
  hh,
  gh,
  _h,
  vh,
  yh,
  bh,
  xh,
  Sh,
  Ch,
  wh,
  Th,
  Eh,
  Dh,
  Oh,
  kh,
  Ah,
  jh,
  Mh,
  Nh,
  Ph,
  Fh,
  Ih,
  Lh,
  Rh,
  zh,
  Bh,
  Vh,
  Hh,
  Uh,
  Wh,
  Gh,
  Kh,
  qh,
  Jh,
  Yh,
  Xh,
  Zh,
  Qh,
  $h,
  eg,
  tg,
  ng,
  rg,
  ig,
  ag,
  og,
  sg,
  cg,
  lg,
  ug,
  dg,
  fg,
  pg,
  mg,
  hg,
  gg,
  _g,
  vg,
  yg,
  bg,
  xg,
  Sg,
  Cg,
  wg,
  Tg,
  Eg,
  Dg,
  Og,
  kg,
  Ag,
  jg,
  Mg,
  Ng,
  Pg,
  Fg,
  Ig,
  Lg,
  Rg,
  zg,
  Bg,
  Vg,
  Hg,
  Ug,
  Wg,
  Gg,
  Kg,
  qg,
  Jg,
  Yg,
  Xg,
  Zg,
  Qg,
  $g,
  e_,
  X,
  t_,
  n_,
  r_,
  i_,
  a_,
  o_,
  s_,
  c_,
  l_,
  u_,
  d_,
  f_,
  p_,
  m_,
  h_,
  g_,
  __,
  v_,
  y_,
  b_,
  x_,
  S_,
  C_,
  w_,
  T_,
  E_,
  D_,
  O_,
  k_,
  A_,
  j_,
  Z,
  M_,
  N_,
  P_,
  F_,
  I_,
  L_,
  R_,
  z_,
  B_,
  V_,
  H_,
  U_,
  W_,
  G_,
  K_,
  q_,
  J_,
  Y_,
  X_,
  Z_,
  Q_,
  $_,
  e1,
  t1,
  n1,
  r1,
  i1,
  a1,
  o1,
  s1,
  c1,
  l1,
  u1,
  d1,
  f1,
  p1,
  m1,
  h1,
  g1,
  _1,
  v1,
  y1,
  b1,
  x1,
  S1,
  C1,
  w1,
  T1,
  E1,
  D1,
  O1,
  k1,
  A1,
  j1,
  M1,
  N1,
  P1,
  F1,
  I1,
  L1,
  R1,
  z1,
  B1,
  V1,
  H1,
  U1,
  W1,
  G1,
  K1,
  q1,
  J1,
  Y1,
  X1,
  Z1,
  Q1,
  $1,
  e0,
  t0,
  n0,
  r0,
  i0,
  a0,
  o0,
  s0,
  c0,
  l0,
  u0,
  d0,
  f0,
  p0,
  m0,
  h0,
  g0,
  _0,
  v0,
  y0,
  b0,
  x0,
  Q,
  S0,
  C0,
  w0,
  T0,
  E0,
  D0,
  O0,
  k0,
  A0,
  j0,
  M0,
  N0,
  P0,
  F0,
  I0,
  L0,
  R0,
  z0,
  B0,
  V0,
  H0,
  U0,
  W0,
  G0,
  K0,
  q0,
  J0,
  Y0,
  X0,
  Z0,
  Q0,
  $0,
  ev,
  tv,
  nv,
  rv,
  iv,
  av,
  ov,
  sv,
  cv,
  lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  $,
  Xy,
  Zy,
  Qy,
  $y,
  e2,
  t2,
  n2,
  r2,
  i2,
  a2,
  o2,
  s2,
  c2,
  l2,
  u2,
  d2,
  f2,
  p2,
  m2,
  h2,
  g2,
  _2,
  v2,
  y2,
  b2,
  x2,
  S2,
  C2,
  w2,
  T2,
  E2,
  D2,
  O2,
  k2,
  A2,
  j2,
  M2,
  N2;
function P2() {
  return (P2 = e(() => {
    (o(),
      p(),
      Wt(),
      g(),
      Ie(),
      E(),
      (Hm = /* @__PURE__ */ new Map()),
      (Um = /* @__PURE__ */ new Map()),
      (Wm = /* @__PURE__ */ new Set()),
      (Gm = `:`),
      (Km = mt ? void 0 : /* @__PURE__ */ new Set()),
      (qm = `preload`),
      (Jm = Object.keys),
      (Ym = `equals`),
      (Xm = /* @__PURE__ */ f.createContext({})),
      (Zm = /* @__PURE__ */ f.createContext(void 0)),
      (Qm = /* @__PURE__ */ f.createContext({})),
      ($m = []),
      (eh = `default`),
      (th = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (nh = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = th.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && Kt(t, e));
        }
        then(e, t) {
          return this.promiseState === th.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === th.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== th.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && Km !== void 0 && Km.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = th.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = th.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && Hm.has(this.cacheHash) ? Hm.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!We(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === th.Fulfilled) return this.value;
          throw this.promiseState === th.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (rh = 2 ** 32 - 1),
      (ih = rh - 1),
      (ah = typeof Uint8Array.fromBase64 == `function`),
      (oh = typeof process == `object` && process.versions?.node !== void 0),
      (sh = ah ? Cn : oh ? wn : Tn),
      (ch = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (lh =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (uh = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            ch.call(t);
          } catch (e) {
            if (!lh) throw e;
            lh.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[ih] = void 0), delete t[ih], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (dh = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (fh = { QueryCache: 0, CollectionUtilsCache: 1, ServerDatabaseClient: 2 }),
      (mh = class {
        payload = Nn();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (hh = mt ? void 0 : new mh()),
      (gh = fh.CollectionUtilsCache),
      (_h = /* @__PURE__ */ new WeakMap()),
      (vh = /* @__PURE__ */ _(void 0)),
      (yh = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new nh(async () => {
              try {
                let t = await e();
                return (U(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error(Ke(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          return Pn(() => {
            let r = Rn(n),
              i = zn(e, this.collectionId, r, t);
            if (this.cacheMap.has(i)) {
              let e = this.cacheMap.get(i)?.readMaybeAsync();
              if (hh !== void 0) {
                if (We(e)) return e.then((e) => (hh.set(gh, i, e), e));
                hh.set(gh, i, e);
              }
              return e;
            }
            if (In(gh, i)) {
              let e = Ln(gh, i);
              return (this.cacheMap.set(i, new nh(() => e)), e);
            }
            let a = this.module.readMaybeAsync(),
              o = We(a),
              s;
            try {
              s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
            } catch (e) {
              (console.error(Ke(`Failed to call CollectionUtils method.`, e)), (s = void 0));
            }
            if (s === void 0) {
              (hh !== void 0 && hh.set(gh, i, s), this.cacheMap.set(i, s));
              return;
            }
            let c = new nh(async () => {
              try {
                let e = We(s) ? await s : s;
                return (hh !== void 0 && hh.set(gh, i, e), e);
              } catch (e) {
                console.error(Ke(`Failed to call CollectionUtils method.`, e));
                return;
              }
            });
            return (this.cacheMap.set(i, c), c.readMaybeAsync());
          });
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (bh = /* @__PURE__ */ (() => {
        let e = _(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (xh = `__framer_force_showing_editorbar_since`),
      (Sh = /Mac/u),
      (Ch = /iPhone|iPod|iPad/iu),
      (wh = /MacIntel/iu),
      (Th = /Edg\//u),
      (Eh = /Chrome/u),
      (Dh = /Google Inc/u),
      (Oh = /Safari/u),
      (kh = /Apple Computer/u),
      (Ah = /Firefox\/\d+\.\d+$/u),
      (jh = /Version\/([\d.]+)/u),
      (Mh = /FramerX/u),
      (Nh = 1e3 / 60),
      (Ph = 40),
      (Fh = 500),
      (Ih = /* @__PURE__ */ Promise.resolve()),
      (Lh = 100),
      (Rh = (e) => {
        R.read(e, !1, !0);
      }),
      (zh = /* @__PURE__ */ lr(Rh)),
      (Bh = `framer_variant`),
      (Vh = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (Hh = async () => {}),
      (Uh = { contentLocale: null, activeLocale: null, locales: [], setLocale: Hh }),
      (Wh = /* @__PURE__ */ (() => {
        let e = f.createContext(Uh);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (Gh = /* @__PURE__ */ (() => {
        let e = f.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (Kh = !ht),
      (qh = !1),
      (Jh = /* @__PURE__ */ f.createContext({ global: void 0, routes: {} })),
      (Yh = 10),
      (Xh = 1e4),
      (Zh = (e) => `--view-transition-${e}`),
      (Qh = {
        circle: {
          makeKeyframe: (e, t) => `${Zh(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * var(${Zh(`circle-progress`)}))`,
              n = `radial-gradient(circle ${jr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${Zh(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: {
          makeKeyframe: (e, t, n) => {
            let r = 0;
            return (
              ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
                (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
                (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
                (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
                (r = (e.sweepAngle / 360) * 100),
              `${Zh(`conic-offset`)}: ${r}%;`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${Zh(`conic-offset`)})`,
              r =
                (t === `exit` && e.angularDirection === `clockwise`) ||
                (t === `enter` && e.angularDirection === `counter-clockwise`),
              i = r ? `transparent` : `black`,
              a = r ? `black` : `transparent`,
              o = `conic-gradient(from `;
            return (
              (o += `${e.angle}deg at ${e.x} ${e.y}, `),
              (o += `${i} 0%, ${i} ${n}, `),
              (o += `${a} ${n}, ${a} 100%)`),
              `mask-image: ${o}; -webkit-mask-image: ${o};`
            );
          },
          makePropertyRules: () => `
        @property ${Zh(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
        },
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${Ar(e.x)} ${Ar(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Or(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${Zh(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${Zh(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Zh(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${Zh(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${Zh(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${Zh(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      ($h = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (eg = `view-transition-styles`),
      (tg = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (ng = () => {}),
      (rg = `link[rel='canonical'][data-framer-generated-canonical]`),
      (ig = `link[rel='canonical']:not([data-framer-generated-canonical])`),
      (ag = () => {
        Je(document.title, `high`);
      }),
      (sg =
        mt &&
        typeof M.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (d === void 0) return !1;
            let e = d.userAgent,
              t = e.indexOf(`Chrome/`),
              n = +e.slice(t + 7, e.indexOf(`.`, t));
            return n > 101 && n < 128;
          })()
        ) &&
        !Qn()),
      (cg = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (lg = /* @__PURE__ */ f.createContext(null)),
      (ug = /* @__PURE__ */ (() => {
        let e = _(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (dg = typeof document < `u` ? n : h),
      (fg = /* @__PURE__ */ new Set()),
      (pg = /* @__PURE__ */ (() => {
        let e = _({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (mg = 46),
      (hg = 47),
      (gg = (e, t) => e.charCodeAt(t)),
      (_g = (e, t) => e.lastIndexOf(t)),
      (vg = (e, t, n) => e.slice(t, n)),
      (yg = `/`),
      (bg = (e) => e === hg),
      (xg = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (Sg = `__f_replay`),
      (Cg = `__f_replay_ignore`),
      (wg = `data-framer-form-hydrated`),
      (Tg = `data-framer-form-pending-submit`),
      (Eg = () => mt),
      (Dg =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (Og = (e) => {
        e.target?.closest?.(`#main`) &&
          (Ii(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (kg = !1),
      (Ag = class {
        markRenderStart = Vi(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = Vi(() => {
          (performance.mark(`framer-hydration-render-end`),
            Hi(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = Vi(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = Vi(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = Vi(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            Hi(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = Vi(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = Vi(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = Vi(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            Hi(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = Vi(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = Vi(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = Vi(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = Vi(() => {
          (performance.mark(`framer-hydration-effects-end`),
            Hi(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = Vi(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = Vi(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            Hi(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = Vi(() => {
          (performance.mark(`framer-hydration-first-paint`),
            Hi(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            Hi(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = Vi(() => {
          Hi(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = Vi(() => {
          Hi(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      (Mg = !1),
      (Ng = { Start: qi, End: Ji }),
      (Pg = class extends Error {}),
      (Fg = class extends D {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof Pg)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return Yi(e, t);
        }
      }),
      (Ig = /* @__PURE__ */ Object.freeze([])),
      (Rg = /* @__PURE__ */ new Set()),
      (zg = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (Bg = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            _a(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            va(e) ? e : new Ug(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : va(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = va(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (Vg = `onUpdate`),
      (Hg = `finishTransaction`),
      (Ug = class {
        value;
        observers = new zg();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (va(e)) return ya(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (va(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: xa(e.x, t.x), y: xa(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }),
          (e.center = function (e, t) {
            return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
          }),
          (e.centroid = function (e) {
            let t = 0,
              n = 0;
            return (
              e.forEach((e) => {
                ((t += e.x), (n += e.y));
              }),
              { x: t / e.length, y: n / e.length }
            );
          }),
          (e.sortClockwise = function (e) {
            let t = Ca.centroid(e),
              n = /* @__PURE__ */ new Map();
            for (let r = 0; r < e.length; r++) {
              let i = e[r];
              i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
            }
            return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
          }));
      })((Ca ||= {})),
      (Wg = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (Gg = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (Gg.hexChars = `0123456789abcdef`),
      (Gg.refY = 1),
      (Gg.refU = 0.19783000664283),
      (Gg.refV = 0.46831999493879),
      (Gg.kappa = 903.2962962),
      (Gg.epsilon = 0.0088564516),
      (Gg.m_r0 = 3.240969941904521),
      (Gg.m_r1 = -1.537383177570093),
      (Gg.m_r2 = -0.498610760293),
      (Gg.m_g0 = -0.96924363628087),
      (Gg.m_g1 = 1.87596750150772),
      (Gg.m_g2 = 0.041555057407175),
      (Gg.m_b0 = 0.055630079696993),
      (Gg.m_b1 = -0.20397695888897),
      (Gg.m_b2 = 1.056971514242878),
      (Kg = /* @__PURE__ */ new Gg()),
      (qg = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (Jg =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (Yg = (e) => {
        let { r: t, g: n, b: r, a: i } = qa(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (Xg = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        Ya({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (Zg = (e) => {
        let { r: t, g: n, b: r, a: i } = qa(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (Qg = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        Ya({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      ($g = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return Xa(this);
        }
        rgb() {
          return eo(this);
        }
        hsl() {
          return Na(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(Qa(t));
            case `srgb`:
              return new e($a(Qa(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            $a({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = X(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = Ga(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!B(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (e_ = /* @__PURE__ */ new Map()),
      (X = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = e_.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (e_.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = to(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && Ha(e) !== !1),
          (e.isColorObject = (e) =>
            H(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => Ma(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && $g.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...Oa(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = Ia(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = Ia(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = Ma(e.r, e.g, e.b, !0);
            for (let e of Object.keys(Wg)) if (Wg[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: wa(i, [0, 1], [t.r, r.r], a),
                g: wa(i, [0, 1], [t.g, r.g], a),
                b: wa(i, [0, 1], [t.b, r.b], a),
                a: wa(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: wa(i, [0, 1], [u, u + f], a),
                s: wa(i, [0, 1], [c.s, l.s], a),
                l: wa(i, [0, 1], [c.l, l.l], a),
                a: wa(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(ka(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => Na(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (t_ = (e) => e instanceof je),
      (n_ = /* @__PURE__ */ ye((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn !== t || (i && !o.once) || (n && o.context !== n) || s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (r_ = n_().EventEmitter),
      (i_ = class {
        _emitter = new r_();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (a_ = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (o_ = W.requestAnimationFrame || a_),
      (s_ = (e) => o_(e)),
      (c_ = 1 / 60),
      (l_ = class extends i_ {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          c_ = e;
        }
        static get TimeStep() {
          return c_;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), s_(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * c_;
        }
        tick = () => {
          this._started &&
            (s_(this.tick),
            this.emit(`update`, this._frame, c_),
            this.emit(`render`, this._frame, c_),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (u_ = /* @__PURE__ */ new l_()),
      (d_ = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      be({
        borderTopWidth: d_(`y`),
        borderLeftWidth: d_(`x`),
        borderRightWidth: d_(`x`),
        borderBottomWidth: d_(`y`),
      }),
      (f_ = /* @__PURE__ */ f.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (p_ = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (m_ = {
        ...p_,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (h_ = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (g_ = { ...h_, fontWeight: 500 }),
      (__ = {
        ...h_,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (v_ = (e) => e),
      (y_ =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (b_ = /* #__PURE__ */ go(
        (e) =>
          y_.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (x_ = (e) => () => {
        ga(e);
      }),
      (S_ = () => () => {}),
      (C_ = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = T_.useImageSource(e, t, n);
          return s(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (w_ = !1),
      (T_ = /* @__PURE__ */ new Proxy(C_, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? S_()
              : x_(
                  w_
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (E_ = {
        isSelectorLoaded(e) {
          return T_.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return T_.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return T_.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return T_.fontStore.loadMissingFonts(e, t);
        },
      }),
      (D_ = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (O_ = { position: `absolute`, ...D_, top: 0, right: 0, bottom: 0, left: 0 }),
      (k_ = `src`),
      (A_ = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && k_ in e;
        },
      }),
      (j_ = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = No(Ca.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(Ca(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => Ca.distance(e.a, e.b)),
          e
        );
      })()),
      (Z = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => Z.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: ba(e.x, t),
          y: ba(e.y, t),
          width: ba(e.width, t),
          height: ba(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: Z.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: Z.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: Ca.distance(t, n), height: Ca.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(Z.minX)), y: Math.min(...e.map(Z.minY)) },
            n = { x: Math.max(...e.map(Z.maxX)), y: Math.max(...e.map(Z.maxY)) };
          return Z.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: Z.minX(e), y: Z.minY(e) },
          { x: Z.minX(e), y: Z.maxY(e) },
          { x: Z.maxX(e), y: Z.minY(e) },
          { x: Z.maxX(e), y: Z.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < Z.minX(e) ||
            t.x > Z.maxX(e) ||
            t.y < Z.minY(e) ||
            t.y > Z.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of Z.points(t)) if (!Z.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= Z.maxX(e) || Z.maxX(t) <= e.x || t.y >= Z.maxY(e) || Z.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = Z.maxX(e),
            r = Z.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = Z.maxY(e),
            r = Z.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => Z.intersects(t, e)),
        isEqual: (e, t) => Z.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > Z.maxX(e) && (n = t.x - Z.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > Z.maxY(e) && (r = t.y - Z.maxY(e)),
            Ca.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: Z.minX(e), y: Z.minY(e) },
            r = { x: Z.minX(t), y: Z.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = Z.minX(e),
            r = Z.minY(e),
            i = Z.maxX(e),
            a = Z.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = Z.cornerPoints(e);
          return [j_(t, n), j_(n, r), j_(r, i), j_(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  qe(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              qe(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  qe(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              qe(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = Z.center(e),
            r = j_(t, n),
            i = Z.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && j_.intersection(r, t, !0)) {
              let n = M_[e];
              return (U(n, () => `Invalid edge name: ${JSON.stringify(M_)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          U(r, `Rect array is empty`);
          let i = Z.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            U(o);
            let s = Z.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      (M_ = [`top`, `right`, `bottom`, `left`]),
      (N_ = {
        quickfix: (e) => (
          (Po(e.widthType) || Po(e.heightType)) && (e.aspectRatio = null),
          J(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || Po(e.widthType) || J(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || Po(e.heightType) || J(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (P_ = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = N_.quickfix({
              left: J(t) || va(t),
              right: J(n) || va(n),
              top: J(r) || va(r),
              bottom: J(i) || va(i),
              widthType: Fo(a),
              heightType: Fo(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = Bg.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = Bg.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? Bg.getNumber(t) : null,
              right: d.right ? Bg.getNumber(n) : null,
              top: d.top ? Bg.getNumber(r) : null,
              bottom: d.bottom ? Bg.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? Bg.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? Bg.getNumber(t?.sizing.height) : null,
            c = Vo(e.left, e.right);
          if (o && J(c)) i = o - c;
          else if (n && Po(e.widthType)) i = n.width;
          else if (J(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                qe(e.widthType);
            }
          let l = Vo(e.top, e.bottom);
          if (s && J(l)) a = s - l;
          else if (n && Po(e.heightType)) a = n.height;
          else if (J(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                qe(e.heightType);
            }
          return Bo(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = P_.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? Bg.getNumber(l.width) : null,
            d = l ? Bg.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? Z.pixelAligned(f) : f;
        },
      }),
      (F_ = 200),
      (I_ = 200),
      (L_ = /* @__PURE__ */ f.createContext({ parentSize: 0 })),
      (R_ = (e) => {
        let t = Yo(),
          { parentSize: n, children: r } = e,
          i = f.useMemo(() => ({ parentSize: n }), [Zo(n), Qo(n)]);
        return t === 1 ? r || null : /* @__PURE__ */ O(L_.Provider, { value: i, children: r });
      }),
      (z_ = /* @__PURE__ */ f.createContext(void 0)),
      (B_ = `style[data-framer-css-ssr-minified]`),
      (V_ = /* #__PURE__ */ (() => {
        if (!er()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(B_)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (H_ = `data-framer-css-ssr`),
      (U_ = (e, t, n) => (
        is() &&
          n !== void 0 &&
          !Re(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        f.forwardRef((r, i) => {
          let { sheet: a, cache: o } = f.useContext(z_) ?? {},
            s = n;
          if (!er()) {
            Re(t) && (t = t(as(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            G_.add(e, s);
          }
          return (
            c(() => {
              (s && V_.has(s)) ||
                (Re(t)
                  ? t(as(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && Xe(e, a, o));
            }, []),
            /* @__PURE__ */ O(e, { ...r, ref: i })
          );
        })
      )),
      (W_ = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (G_ = /* @__PURE__ */ new W_()),
      (J_ = /* @__PURE__ */ Zn()),
      (Y_ = /* @__PURE__ */ f.createContext(!1)),
      (X_ = class {
        sharedResizeObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (Z_ = er() ? new X_() : void 0),
      (Q_ = `0.000001px`),
      ($_ = ` translateZ(${Q_})`),
      (e1 = nr() || Qn() || rr()),
      (t1 = /* @__PURE__ */ (() => {
        class e extends D {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? Ss(t) : Cs(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !ln(this.props, e);
          }
          componentDidUpdate(e) {
            v_(this.props).clip &&
              v_(this.props).radius === 0 &&
              v_(e).radius !== 0 &&
              Ts(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (n1 = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (r1 = {
        hueRotate: (e, t) => X.toHslString(X.hueRotate(X(e), t)),
        setAlpha: (e, t) => X.toRgbString(X.alpha(X(e), t)),
        getAlpha: (e) => {
          let t = Ha(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => X.toRgbString(X.multiplyAlpha(X(e), t)),
        toHexValue: (e) => X.toHex(X(e)).toUpperCase(),
        toHex: (e) => X.toHexString(X(e)).toUpperCase(),
        toRgb: (e) => X.toRgb(X(e)),
        toRgbString: (e) => X.toRgbString(X(e)),
        toHSV: (e) => X.toHsv(X(e)),
        toHSL: (e) => X.toHsl(X(e)),
        toHslString: (e) => X.toHslString(X(e)),
        toHsvString: (e) => X.toHsvString(X(e)),
        hsvToHSLString: (e) => X.toHslString(X(Aa(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => X.toHex(X(Aa(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => X.toHexString(X(Aa(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => X.toRgbString(X(Aa(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => Aa(e.h, e.s, e.v),
        rgbaToString: (e) => X.toRgbString(X(e)),
        rgbToHexValue: (e) => X.toHex(X(e)),
        rgbToHexString: (e) => X.toHexString(X(e)),
        hslToString: (e) => X.toHslString(X(e)),
        hslToRgbString: (e) => X.toRgbString(X(e)),
        toColorPickerSquare: (e) => X.toRgbString(X({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => X(e).isValid !== !1,
        equals: (e, t) =>
          X.isP3String(e) || X.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = X(e)),
              typeof t == `string` && (t = X(t)),
              X.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = X(e);
          return t.a === 1 ? X.toHexString(t) : X.toRgbString(t);
        },
        toFormatString: (e) => (X.isP3String(e) ? e : X.toRgbString(X(e))),
      }),
      (i1 = /var\(.+\)/u),
      (a1 = /* @__PURE__ */ new Map()),
      (o1 = [`stops`]),
      (s1 = [`start`, `end`]),
      (c1 = [`angle`, `alpha`]),
      (l1 = {
        isLinearGradient: (e) => H(e) && c1.every((t) => t in e) && (Ns(e) || Ms(e)),
        hash: (e) => e.angle ^ js(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = As(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (u1 = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (d1 = {
        isRadialGradient: (e) => H(e) && u1.every((t) => t in e) && (Ns(e) || Ms(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ js(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = As(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (f1 = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (p1 = /* @__PURE__ */ new Set([...f1, ...f1.map((e) => `${e}Capture`)])),
      (m1 = `overflow`),
      (h1 = { x: 0, y: 0, width: 200, height: 200 }),
      (g1 = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (_1 = /* @__PURE__ */ T(function (e, t) {
        let { name: n, center: r, border: i, _border: a, __portal: o } = e,
          { props: s, children: c } = fs(e),
          l = Ws(s),
          u = ms(e),
          d = zs(e),
          f = j(null),
          p = t ?? f,
          m = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": d,
            "data-framer-highlight": d === `pointer` || void 0,
            "data-layoutid": u,
            "data-framer-offset-parent-id": v_(e)[`data-framer-offset-parent-id`],
          };
        !Gs(e) && n && (v_(m)[`data-framer-name`] = n);
        let [h, g] = Us(s),
          _ = Hs(s),
          v = ts(_),
          y = r && !(g && !v && Uo(_)) ? r : void 0;
        (y ? (l.transformTemplate ||= ps(r)) : (l.transformTemplate ||= void 0),
          Object.assign(m, us(y, s.style)),
          bs(e, p));
        let b = ko(e),
          x = Ks(s, _, g, S(Y_)),
          C = $o(
            /* @__PURE__ */ ee(w, {
              children: [
                b
                  ? /* @__PURE__ */ O(To, {
                      alt: e.alt ?? ``,
                      image: b,
                      containerSize: g ?? void 0,
                      nodeId: e.id && ds(e.id),
                      layoutId: u,
                    })
                  : null,
                c,
                /* @__PURE__ */ O(Do, { ...a, border: i, layoutId: u }),
              ],
            }),
            x
          ),
          T = rs(e.as),
          E = ns(b);
        return (
          e.fitImageDimension &&
            E &&
            ((h[e.fitImageDimension] = `auto`), (h.aspectRatio = E.width / E.height)),
          /* @__PURE__ */ ee(T, { ...m, ...l, layoutId: u, style: h, ref: p, children: [C, o] })
        );
      })),
      (v1 = /* @__PURE__ */ cs(
        /* @__PURE__ */ T(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ O(_1, { ...e, ref: t }) : null;
        })
      )),
      (y1 = `__LAYOUT_TREE_ROOT`),
      (b1 = /* @__PURE__ */ f.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (x1 = class extends D {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ O(b1.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (S1 = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (C1 = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (w1 = /* @__PURE__ */ _(/* @__PURE__ */ new Map())),
      (T1 = typeof IntersectionObserver > `u` ? pt : ec),
      (E1 = /* @__PURE__ */ Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (D1 = /* @__PURE__ */ f.createContext(null)),
      (O1 = class extends D {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ O(Te.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (k1 = (e) => {
        let t = f.useContext(b1);
        return /* @__PURE__ */ O(O1, { ...e, sharedLayoutContext: t });
      }),
      (A1 = /* @__PURE__ */ f.createContext(!0)),
      (j1 = /* @__PURE__ */ _({ register: () => {}, deregister: () => {} })),
      (M1 = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = ac(),
          i = C(
            (e) => {
              r.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : r.set(e, void 0);
            },
            [r]
          ),
          a = C(
            (e) => {
              (r.get(e)?.(), r.delete(e));
            },
            [r]
          ),
          o = j({ register: i, deregister: a }).current;
        return (
          h(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, Re(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          /* @__PURE__ */ O(j1.Provider, { value: o, children: n })
        );
      }),
      (N1 = /* @__PURE__ */ f.memo(function ({
        isLayeredContainer: e,
        isCurrent: t,
        isPrevious: n,
        isOverlayed: r = !1,
        visible: i,
        transitionProps: a,
        children: o,
        backdropColor: s,
        onTapBackdrop: c,
        backfaceVisible: l,
        exitBackfaceVisible: u,
        animation: d,
        exitAnimation: f,
        instant: p,
        initialProps: m,
        exitProps: g,
        position: _ = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: v,
        index: y,
        areMagicMotionLayersPresent: b,
        id: x,
        isInitial: C,
      }) {
        let w = ue(),
          T = S(z),
          { persistLayoutIdCache: E } = S(f_),
          D = j({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: sc({}, m, a),
          }),
          k = j(null),
          A = T !== null && !T.isPresent;
        (t && D.current.wasCurrent === void 0 && E(),
          h(() => {
            if (e || !w) return;
            if (A) {
              D.current = { ...D.current, wasBeingRemoved: A };
              return;
            }
            let { wasPrevious: r, wasCurrent: i } = D.current,
              o = (t && !i) || (!A && D.current.wasBeingRemoved && t),
              s = n && !r,
              c = sc(D.current.origins, m, a),
              l = D.current.wasReset;
            (o || s
              ? (w.stop(), w.start({ zIndex: y, ...c, ...a }), (l = !1))
              : l === !1 && (w.stop(), w.set({ zIndex: y, ...P1, opacity: 0 }), (l = !0)),
              (D.current = {
                wasCurrent: !!t,
                wasPrevious: !!n,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [t, n, A]));
        let te = p ? { type: !1 } : `velocity` in d ? { ...d, velocity: 0 } : d,
          M = p ? { type: !1 } : f || d,
          N = { ..._ };
        ((N.left === void 0 || N.right === void 0) && (N.width = `auto`),
          (N.top === void 0 || N.bottom === void 0) && (N.height = `auto`));
        let ne = (cc(a) || cc(m)) && (e || t || n) ? 1200 : void 0,
          P = { ...P1, ...D.current.origins },
          re = e
            ? {
                initial: { ...P, ...m },
                animate: { ...P, ...a, transition: te },
                exit: { ...P, ...g, transition: d },
              }
            : { animate: w, exit: { ...P, ...g, transition: M } },
          F = !(A || b === !1),
          ie = !!t && F,
          ae = t && C;
        return /* @__PURE__ */ ee(v1, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || A || (t && v) ? y : void 0,
            pointerEvents: void 0,
            visibility: i ? `visible` : `hidden`,
            perspective: ne,
          },
          children: [
            e &&
              /* @__PURE__ */ O(v1, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: d,
                initial: { opacity: p && i ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: s || `transparent`,
                onTap: A ? void 0 : c,
              }),
            /* @__PURE__ */ O(v1, {
              ...N,
              ...re,
              transition: {
                default: te,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: A ? u : l,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!t,
              style: { pointerEvents: void 0, opacity: ae || e || (t && v) ? 1 : 0 },
              "data-is-present": F ? void 0 : !1,
              ref: k,
              children: /* @__PURE__ */ O(D1.Provider, {
                value: k,
                children: /* @__PURE__ */ O(A1.Provider, {
                  value: ie,
                  children: /* @__PURE__ */ O(M1, {
                    isCurrent: ie,
                    isOverlayed: r,
                    children: /* @__PURE__ */ O(k1, {
                      isLead: t,
                      animatesLayout: !!v,
                      transition: te,
                      isExiting: !F,
                      isOverlayed: r,
                      id: x,
                      children: o,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, oc)),
      (P1 = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (F1 = class {
        warning = () => {
          ga(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (I1 = /* @__PURE__ */ _(/* @__PURE__ */ new F1())),
      (L1 = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (R1 = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (z1 = /* @__PURE__ */ Jm(P1)),
      (B1 = /* @__PURE__ */ f.createContext(void 0)),
      (V1 = /* @__PURE__ */ f.createContext(void 0)),
      (H1 = /* @__PURE__ */ (() => {
        class e extends D {
          #e = null;
          state = R1();
          static defaultProps = { enabled: !0 };
          static contextType = B1;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !Mo(t) || !jo(t)) return;
            let n = { ...L1.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = fc(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!Mo(t) || !jo(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, L1.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = fc(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !Mo(e) || !jo(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, L1.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, L1.Fade, t);
          }
          push(e, t) {
            this.#i(e, lc(t), t);
          }
          modal(e, t) {
            this.#i(e, L1.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, uc(t), t);
          }
          flip(e, t) {
            this.#i(e, dc(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, L1.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = Dc(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              U(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              U(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ O(
                  N1,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: Lc(o, e),
                    transitionProps: u,
                    animation: Ic(o, e),
                    backfaceVisible: Pc(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ O(qs, {
                      children: zc({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ O(
                N1,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: Nc(n, t),
                  transitionProps: Fc(n, t),
                  instant: Lc(n, t, !0),
                  animation: Ic(n, t),
                  exitProps: e.transition.enter,
                  visible: Rc(n, t),
                  backdropColor: jc(e.transition),
                  backfaceVisible: Mc(n, t),
                  onTapBackdrop: Bc(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: zc({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ O(v1, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ O(I1.Provider, {
                value: this,
                children: /* @__PURE__ */ ee(V1.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ O(N1, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Oc(n),
                      animation: kc(n),
                      backfaceVisible: Ac(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ O(so, {
                        children: /* @__PURE__ */ O(x1, {
                          children: /* @__PURE__ */ O(De, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ O(De, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (U1 = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (W1 = /* @__PURE__ */ cs(/* @__PURE__ */ f.forwardRef(Vc))),
      (G1 = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (K1 = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (q1 = `optional`),
      (J1 = `outputControls`),
      (Y1 = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (X1 = /* @__PURE__ */ Symbol(`private`)),
      (Z1 = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [X1]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new zg(),
                reset() {
                  for (let t in i)
                    if (Y1(i, t)) {
                      let n = Y1(e, t) ? v_(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, $1);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[X1].reset()),
          (e.addObserver = (e, t) => e[X1].observers.add(t)),
          e
        );
      })()),
      (Q1 = class {
        set = (e, t, n, r) => {
          if (t === X1) return !1;
          let i = e[X1],
            a,
            o;
          if (
            (va(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = Bg(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = v_(e)[t];
          if (l !== void 0) {
            va(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (v_(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === X1) return v_(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[X1].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(X1);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== X1) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      ($1 = /* @__PURE__ */ new Q1()),
      (e0 = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = Z1(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => Z1.resetObject(e));
          }),
          (e.addObserver = (e, t) => Z1.addObserver(e, t)),
          e
        );
      })()),
      (t0 = { update: 0 }),
      (n0 = /* @__PURE__ */ f.createContext({ update: NaN })),
      (r0 = class extends D {
        observers = [];
        state = t0;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), u_.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), e0.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            e0._stores.forEach((e) => {
              let t = e0.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ O(n0.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (i0 = `__framer__`),
      (a0 = 10),
      (o0 = /* @__PURE__ */ f.createContext(void 0)),
      (s0 = /* @__PURE__ */ f.createContext(void 0)),
      (c0 = `ssr-variant`),
      (l0 = `ssr-variant-group-separator`),
      (u0 = /* @__PURE__ */ f.forwardRef(function (e, t) {
        let n = cl(t),
          r = f.useContext(s0),
          i = f.useSyncExternalStore(vt, bt, yt),
          a = uo(() => (i ? (er() ? 1 : 2) : 0)),
          o = f.useContext(o0);
        return hi(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, gl(t, c, i));
            case 1:
              return dl(i, s, c, u, l, d, n, t);
            case 2:
              return dl(i, s, c, u, l, d, sl, void 0);
            default:
              qe(a);
          }
        }, [o, r, n, e, a]);
      })),
      (d0 = /* @__PURE__ */ U_(u0, `.${c0} { display: contents }`, `PropertyOverrides`)),
      (f0 = `default`),
      (p0 = /* @__PURE__ */ new Set([f0])),
      (m0 = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (U(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (U(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = f0, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return f0;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = fl(r)) : f0;
        }
        setAll(e, t = p0, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = Re(n.transformTemplate) ? n.transformTemplate?.({}, g0) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: H(a) ? a : void 0,
              animate: H(o) ? o : void 0,
              transformTemplate: B(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (h0 = /* @__PURE__ */ new m0()),
      (g0 = `__Appear_Animation_Transform__`),
      (_0 = `data-framer-appear-id`),
      (v0 = `data-framer-appear-animation`),
      (y0 = (e) => {
        if (mo())
          return {
            animate: vl(e.animate) ? e.animate : void 0,
            initial: vl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (b0 = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (x0 = (e) => ({
        x: Pe(e?.x ?? 0),
        y: Pe(e?.y ?? 0),
        opacity: Pe(e?.opacity ?? 1),
        scale: Pe(e?.scale ?? 1),
        rotate: Pe(e?.rotate ?? 0),
        rotateX: Pe(e?.rotateX ?? 0),
        rotateY: Pe(e?.rotateY ?? 0),
        skewX: Pe(e?.skewX ?? 0),
        skewY: Pe(e?.skewY ?? 0),
        transformPerspective: Pe(e?.transformPerspective ?? 0),
      })),
      (Q = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (S0 = /* @__PURE__ */ Object.freeze({ willChange: `transform` })),
      (C0 = /* @__PURE__ */ Object.freeze({})),
      (w0 = /* @__PURE__ */ new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (T0 = () => {
        let e = j();
        return (
          h(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (E0 = /* @__PURE__ */ new Set([
        `speed`,
        `adjustPosition`,
        `offset`,
        `parallaxTransformEnabled`,
      ])),
      (D0 = /* @__PURE__ */ new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (O0 = 1),
      (k0 = 4),
      (A0 = /* @__PURE__ */ new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (j0 = [`animate`, `animate`]),
      (M0 = { inputRange: [], outputRange: [] }),
      (N0 = /* @__PURE__ */ new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (P0 = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (F0 = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (I0 = [0, 1]),
      (L0 = { parallax: E0, styleAppear: A0, styleTransform: N0, loop: w0, presence: D0 }),
      (R0 = /* @__PURE__ */ Jm(L0)),
      (z0 = (e) => e.reduce((e, t) => (e += t), 0)),
      (B0 = (e) => e.reduce((e, t) => (e *= t), 1)),
      (V0 = `current`),
      (H0 = (e) =>
        f.forwardRef((t, n) => {
          let r = !ve(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              /* @__PURE__ */ O(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = y0(t);
          if (i) return /* @__PURE__ */ O(e, { ...Vl(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: p,
              inSmartComponent: m = !1,
            } = Vl(t),
            h = Zs(n),
            { values: g, style: _ } = Dl(
              c,
              h,
              m,
              He(d) ? t.style : { ...t.style, opacity: void 0 },
              t[he]
            ),
            { values: v, style: y } = Cl(a, h, t.style?.visibility),
            { values: b, style: x } = zl(s, h),
            { values: S, style: C } = Fl(o, h),
            { values: w, style: T } = xl(l, h),
            E = f.useMemo(() => {
              let e = new je(d ?? 1);
              return {
                scale: [S.scale, w.scale, g.scale, b.scale],
                opacity: [S.opacity, w.opacity, g.opacity, e, b.opacity],
                x: [S.x, w.x, g.x, b.x],
                y: [S.y, w.y, v.y, g.y, b.y],
                rotate: [S.rotate, w.rotate, g.rotate, b.rotate],
                rotateX: [S.rotateX, w.rotateX, g.rotateX, b.rotateX],
                rotateY: [S.rotateY, w.rotateY, g.rotateY, b.rotateY],
                skewX: [S.skewX, w.skewX, g.skewX, b.skewX],
                skewY: [S.skewY, w.skewY, g.skewY, b.skewY],
                transformPerspective: [b.transformPerspective, S.transformPerspective],
              };
            }, [d, b, v, S, w, g]);
          Ul(t.style, E);
          let D = L(E.scale, B0),
            ee = L(E.opacity, B0),
            k = L(E.x, z0),
            A = L(E.y, z0),
            j = L(E.rotate, z0),
            te = L(E.rotateX, z0),
            M = L(E.rotateY, z0),
            N = L(E.skewX, z0),
            ne = L(E.skewY, z0),
            P = L(E.transformPerspective, z0),
            { drag: re, dragConstraints: F } = u;
          gs(re && Hl(F) ? F : void 0);
          let ie = {
            opacity: ee,
            scale: D,
            x: k,
            y: A,
            rotate: j,
            rotateX: te,
            rotateY: M,
            skewX: N,
            skewY: ne,
          };
          He(p) && (ie.transformPerspective = P);
          let ae = Wl(t.animate) ? t.animate : void 0,
            oe = Wl(t.initial) ? t.initial : void 0,
            se = Wl(t.exit) ? t.exit : void 0,
            ce = m && !c.presenceInitial ? { initial: oe, animate: ae, exit: se } : {},
            le = r ? { __withFX: !0 } : {};
          return /* @__PURE__ */ O(e, {
            ...u,
            ...ce,
            ...le,
            style: { ...t.style, ...y, ...x, ...T, ...ie, ...C, ..._ },
            values: g,
            ref: h,
          });
        })),
      (U0 = /* @__PURE__ */ f.createContext({})),
      (W0 = /* @__PURE__ */ f.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = f.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = cl(a);
        return /* @__PURE__ */ O(U0.Provider, { value: o, children: s(r, i) });
      })),
      (G0 = (e) =>
        f.forwardRef((t, n) => {
          let r = Kl(t);
          return /* @__PURE__ */ O(e, { ...r, ref: n });
        })),
      (K0 = {}),
      (q0 = () => K0),
      (J0 = (e) => {
        K0 = e;
      }),
      (Y0 = !1),
      (X0 = class extends D {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!ql(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              Ke(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          kn(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!ql(e)) throw e;
          return ((Y0 = !0), this.props.children);
        }
      }),
      (Z0 = M === void 0 ? null : new Promise(() => {})),
      (Q0 = /* @__PURE__ */ O(Jl, {})),
      ($0 = /* @__PURE__ */ (() => {
        let e = _(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (ev = /* @__PURE__ */ O(Xl, {})),
      (tv = class extends D {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (Ql(this.props.getErrorMessage(), t?.componentStack), Zl(e, t));
        }
        render() {
          let { children: e, fallback: t = ev } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (nv = class extends D {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            Zl(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (rv = /* @__PURE__ */ f.createContext(void 0)),
      (iv = `code-crash:`),
      (av = /* @__PURE__ */ G0(
        /* @__PURE__ */ f.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let p = uo(() => (t ? `${t}-container` : void 0)),
            m = rs(n),
            h = f.useId(),
            g = pu(
              f.Children.map(e, (e) =>
                f.isValidElement(e) ? f.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ O(m, {
            layoutId: p,
            ...u,
            ref: d,
            children: /* @__PURE__ */ O(Y_.Provider, {
              value: !0,
              children: /* @__PURE__ */ O(lg.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ O(lo, {
                  enabled: !1,
                  children: /* @__PURE__ */ O(Ae, {
                    id: t ?? (s ? h : ``),
                    inherit: u.layout ? !0 : `id`,
                    children: g,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (sv = /* @__PURE__ */ new Set()),
      (cv = /* @__PURE__ */ _({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (lv = `framer-cursor-none`),
      (uv = `framer-pointer-events-none`),
      (dv = /* @__PURE__ */ t(function ({ children: e }) {
        let t = uo(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = xu(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = ne();
        return /* @__PURE__ */ ee(cv.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ O(gv, {})],
        });
      })),
      (fv = /* @__PURE__ */ U_(
        dv,
        [
          `.${lv}, .${lv} * { cursor: none !important; }`,
          `.${uv}, .${uv} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (pv = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (mv = `data-framer-portal-id`),
      (hv = `data-framer-lightbox-portal`),
      (gv = /* @__PURE__ */ t(function () {
        let { onRegisterCursors: e } = S(cv),
          t = bu(!1),
          r = ce(0),
          i = ce(0),
          a = ce(0),
          o = j(null),
          s = j({ cursors: {}, cursorHash: void 0 }),
          c = hs();
        (h(() => {
          if (!t) return;
          let e = 0,
            n = 0;
          function l() {
            (r.set(e), i.set(n), ke(a, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (Ve(s.current.cursors)) return;
            let t = Tu(e, n);
            t !== s.current.cursorHash && ((s.current.cursorHash = t), R.update(() => c()));
          };
          function d(t) {
            t.pointerType === `touch`
              ? xe(u)
              : (R.read(u, !0), (e = t.clientX), (n = t.clientY), R.update(l));
          }
          function f(e) {
            if (e.target === o.current || !o.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            R.update(() => {
              o.current?.dispatchEvent(t);
            });
          }
          return (
            W.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            R.read(u, !0),
            () => {
              (W.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                xe(u));
            }
          );
        }, [a, r, i, c, t]),
          h(() => {
            if (!t) return;
            function e() {
              ke(a, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              W.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), W.removeEventListener(`blur`, e));
              }
            );
          }, [a, t]),
          n(() => {
            function t(e) {
              ((s.current.cursors = e),
                (s.current.cursorHash = Ve(e) ? null : Tu(r.get(), i.get())),
                c());
            }
            let n = e(t);
            return () => {
              (n(), document.body.classList.toggle(lv, !1));
            };
          }, [r, i, e, c]));
        let { cursors: l, cursorHash: u } = s.current,
          d = u ? l[u] : null,
          f = Su(d);
        n(() => {
          t && document.body.classList.toggle(lv, f);
        }, [f, t]);
        let p = d?.component,
          m = d?.transition ?? { duration: 0 },
          g = m.duration === void 0 ? m : { ...m, duration: m.duration * 1e3 },
          _ = I(r, g),
          v = I(i, g),
          b = L(() => _.get() + (d?.offset?.x ?? 0)),
          x = L(() => v.get() + (d?.offset?.y ?? 0)),
          w = d?.alignment,
          T = d?.placement,
          E = C((e, t) => `translate(${wu(T, w)}) ${t}`, [w, T]);
        return !t || !d || !p
          ? null
          : /* @__PURE__ */ O(y, {
              children: /* @__PURE__ */ O(p, {
                transformTemplate: E,
                style: { ...pv, x: b, y: x, opacity: a },
                globalTapTarget: !0,
                variant: d?.variant,
                ref: o,
                className: uv,
              }),
            });
      })),
      (_v = `webPageId`),
      (vv = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            U(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (U(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((mt && !rr()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(ku(e), e), this.collectedLinks.set(ku(t), t));
          let n = this.nestingInfo.get(ku(e)) ?? /* @__PURE__ */ new Set();
          (n.add(ku(t)), this.nestingInfo.set(ku(e), n));
        }
      }),
      (yv = /* @__PURE__ */ new vv()),
      (bv = `element`),
      (xv = `collection`),
      (Sv = `collectionItemId`),
      (Cv = `pathVariables`),
      (wv = `framer/page-link,`),
      (Tv = /* @__PURE__ */ _(void 0)),
      (Ev = class extends D {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((M.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error(Ke(ht ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          kn(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (ht && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ O(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${Ke()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      (Ov = /:([a-z]\w*)/gi),
      (kv = /* @__PURE__ */ _(void 0)),
      (Av = /* @__PURE__ */ new Map()),
      (jv = 500),
      (Mv = 500),
      (Pv = !1),
      (Fv = 500),
      (Iv = 0.9),
      (Lv = 1.7),
      (Rv = 4),
      (zv = 1 / 0),
      (Bv = /* @__PURE__ */ new WeakMap()),
      (Vv = /* @__PURE__ */ new Set()),
      (Hv = /* @__PURE__ */ new Map()),
      (Uv = !Kh || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ pd()),
      (Wv = /* @__PURE__ */ Yu(
        /* @__PURE__ */ T(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: c,
            scopeId: l,
            motionChild: u,
            ...d
          },
          f
        ) {
          let p = fn(),
            m = mn(),
            h = $u(),
            { activeLocale: g, locales: _ } = vr(),
            v = bd(),
            y = yr(),
            x = Au(),
            S = xd({ nodeId: c, clickTrackingId: i, router: p, href: t, activeLocale: g }),
            C = s(() => {
              if (!t) return {};
              let e = Ou(t) ? t : Ru(t);
              if (!e) return {};
              if (B(e))
                return jd(
                  e,
                  p,
                  m,
                  {
                    openInNewTab: n,
                    trackLinkClick: S,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  y,
                  g?.id,
                  _,
                  h
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = v(i, s, g);
              if (We(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: f,
                  locale: b,
                } = Xu(p, m, e, g, c, h),
                x = hd(n, !0),
                C = x === `_blank`,
                w = Ad(u, C, p.siteCanonicalURL),
                T = { pathVariables: f, locale: b },
                E = Td(u, w, (e) =>
                  Cd(
                    p,
                    l,
                    () =>
                      y(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    f,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: x,
                onClick: wd(u, S, E),
                "data-framer-page-link-current": (m && ed(m, e, h)) || void 0,
                navigate: E,
                preload: () =>
                  y(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: f,
                _locale: b,
                _navigationUrl: w,
              };
            }, [t, p, g, h, n, m, r, S, a, _, o, v, y]),
            w = Zs(b(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: T,
              preload: E,
              _routeId: D,
              _pathVariables: O,
              _locale: ee,
              _navigationUrl: k,
              ...A
            } = C;
          Qs(
            w,
            (e) => {
              if (e !== null && D && E && k && !x)
                return Uv?.(e, E, `${D}:${ee?.id}:${JSON.stringify(O)}`, k);
            },
            [E, D, O, ee, k, x]
          );
          let j = !!T,
            te = !!(u && Jn());
          return Bu(
            cl(f).cloneAsArray(e, (e) => Md(e, { ...d, ...Fd(A, te, j) }, w)),
            l,
            c,
            t,
            C,
            te ? void 0 : S,
            w
          );
        })
      )),
      (Gv = `framer`),
      (Kv = 3),
      (qv = 30),
      (Jv = 1e4),
      (Yv = /\/forms\/v1\/forms\/([^/]+)\/submit$/),
      (Xv = `3`),
      (Zv = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (Qv = /* @__PURE__ */ Date.now()),
      ($v = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (ey = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (ty = () => ((Date.now() - Qv) / 1e3).toFixed(2)),
      (ny = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          f.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          f.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = ty())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = ty()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = ty()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          /* @__PURE__ */ O(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (ry = { state: `pending` }),
      (iy = { state: `success` }),
      (ay = { state: `incomplete` }),
      (oy = { state: `complete` }),
      (sy = { state: `error` }),
      (cy = /* @__PURE__ */ f.createContext(void 0)),
      (ly = /* @__PURE__ */ f.createContext(void 0)),
      (uy = /* @__PURE__ */ f.forwardRef(function (
        {
          action: e,
          children: t,
          redirectUrl: n,
          onSuccess: r,
          onError: i,
          onLoading: a,
          submitTrackingId: o,
          nodeId: s,
          ...c
        },
        l
      ) {
        let d = f.useRef(null),
          p = fe(l, d),
          {
            states: m,
            convertHoneypotFieldsForSubmission: h,
            replaceHoneypotWithMetadata: g,
          } = Vd(),
          _ = fn(),
          v = mn(),
          y = $u(),
          b = Hn(),
          [x, C] = f.useReducer(Gd, ay),
          { activeLocale: w, locales: T } = vr(),
          E = S(cy),
          D = S(ly),
          k = f.useRef({ onSuccess: r, onError: i, onLoading: a });
        k.current = { onSuccess: r, onError: i, onLoading: a };
        let A = f.useRef(!1),
          j = f.useRef(!1);
        (f.useEffect(
          function () {
            let e = {
              pending: `Submitting form`,
              success: `Form submitted`,
              error: `Form submission failed`,
              incomplete: ``,
              complete: ``,
            }[x.state];
            e && Je(e, `normal`);
          },
          [x.state]
        ),
          f.useEffect(
            function () {
              if (x.state !== `pending` && x.state !== `success` && x.state !== `error`) return;
              let e = j.current;
              j.current = !1;
              let t = d.current;
              if (!e || (x.state === `success` && n) || !t?.isConnected) return;
              let r = document.activeElement;
              function i() {
                if (
                  !t?.isConnected ||
                  (document.activeElement && document.activeElement !== document.body)
                )
                  return;
                let e = Array.from(
                  t.querySelectorAll(`h1, h2, h3, h4, h5, h6, [role=heading]`)
                ).find(
                  (e) =>
                    e.checkVisibility?.({ visibilityProperty: !0 }) ?? e.getClientRects().length > 0
                );
                function n(e) {
                  let t = !e.hasAttribute(`tabindex`),
                    n = e.style.outline;
                  return (
                    t && ((e.tabIndex = -1), (e.style.outline = `none`)),
                    e.focus({ preventScroll: !0 }),
                    document.activeElement === e ||
                      (t && (e.removeAttribute(`tabindex`), (e.style.outline = n)), !1)
                  );
                }
                (e && n(e)) || n(t);
              }
              if (!r || r === document.body) {
                i();
                return;
              }
              if (r === t || !t.contains(r)) return;
              let a = new MutationObserver(() => {
                r.isConnected || (o(), i());
              });
              function o() {
                (a.disconnect(), document.removeEventListener(`focusin`, o));
              }
              return (
                a.observe(t, { childList: !0, subtree: !0 }),
                document.addEventListener(`focusin`, o),
                o
              );
            },
            [x.state, n]
          ));
        async function te(e) {
          if (B(e)) {
            let t = Zu(_, e, y, T);
            if (!t) {
              Jd(e, d);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            _.navigate?.(n, r, i);
            return;
          }
          U(
            Ou(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await vd(e.unresolvedPathSlugs, e.unresolvedHashSlugs, w, b),
            { routeId: n, elementId: r, pathVariables: i } = Xu(_, v, e, w, t, y);
          _.navigate?.(n, r, i);
        }
        let M = (e) => {
          (e.preventDefault(), N(e.currentTarget));
        };
        async function N(t) {
          if (!e || !E || A.current) return;
          ((A.current = !0), (j.current = t.contains(document.activeElement)), h());
          let r = new FormData(t),
            i = Qe(t);
          (await zh({ priority: `user-visible`, continueAfter: `paint` }),
            g(r),
            u(() => C({ type: `submit` })),
            tt(r, W.document));
          for (let [e, t] of r) t instanceof File && r.delete(e);
          try {
            (k.current.onLoading?.(),
              Ud({ router: _, nodeId: s, submitTrackingId: o, activeLocale: w }));
            let a = zd(e),
              c = a ? D?.[Bd(a, s)] : void 0;
            (await Xd(e, r, i, E, c),
              (j.current = t.contains(document.activeElement)),
              u(() => C({ type: `success` })),
              k.current.onSuccess?.(),
              n && (await te(n)));
          } catch (e) {
            ((j.current = t.contains(document.activeElement)),
              u(() => C({ type: `error` })),
              k.current.onError?.(),
              console.error(e));
          }
          A.current = !1;
        }
        let ne = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), M(e)));
          },
          re = async (e) => {
            let t = e.currentTarget;
            (await zh({ priority: `background`, continueAfter: `paint` }),
              u(() => C({ type: Yd(t) ? `incomplete` : `complete` })));
          };
        Mi(d, (e) => void N(e));
        let F = f.useMemo(() => t(x), [t, x]);
        return /* @__PURE__ */ ee(P.form, {
          ...c,
          method: `post`,
          "data-framer-form": ``,
          "aria-busy": x.state === `pending` || c[`aria-busy`],
          onSubmit: Kd(x) ? M : qd,
          onKeyDown: ne,
          onChange: re,
          ref: p,
          children: [
            F,
            /* @__PURE__ */ O(Hd, { states: m }),
            /* @__PURE__ */ O(`script`, { dangerouslySetInnerHTML: { __html: ji() } }),
            /* @__PURE__ */ ee(`noscript`, {
              children: [
                /* @__PURE__ */ O(`style`, {
                  children: `[data-framer-form] input[name=framer-noscript] { position: absolute; transform: scale(0); }`,
                }),
                /* @__PURE__ */ O(`input`, {
                  required: !0,
                  pattern: `(?!)`,
                  name: `framer-noscript`,
                  tabIndex: -1,
                  "aria-label": `Enable JavaScript to submit this form`,
                  title: `Enable JavaScript to submit this form`,
                }),
                /* @__PURE__ */ O(`p`, { children: `Enable JavaScript to submit this form.` }),
              ],
            }),
          ],
        });
      })),
      (dy = class extends D {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (fy = () => {
        try {
          return !!localStorage[xh];
        } catch {
          return !1;
        }
      }),
      (py = () => !fy()),
      (my = /* @__PURE__ */ (() => {
        let e = _(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (hy = null),
      (gy = null),
      _t(af),
      (_y = (e, t, n, r, i, a) => {
        let o = S(cy),
          s = j(),
          c = Hn(),
          l = j(!0);
        return (
          h(() => {
            function u() {
              (hy && gy) || af();
              let s = n ? new URL(n, W.location.href) : W.location,
                u = e?.abTestingVariantId,
                d = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: o ?? null,
                  webPageId: u ?? t,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: i?.code || null,
                  referrer: null,
                  url: s.href,
                  hostname: s.hostname,
                  pathname: s.pathname,
                  search: s.search || null,
                  hash: s.hash || null,
                  timezone: hy,
                  locale: gy,
                };
              u !== void 0 &&
                ((d.controlWebPageId = t), (d.abTestingVariantName = e?.abTestingVariantName));
              let f = l.current && a !== void 0 ? a : void 0;
              return e?.collectionId && r
                ? (async () => {
                    let t = f ?? null;
                    if (f === void 0) {
                      let n = e.collectionId && c?.get(e.collectionId),
                        [a] = Object.values(r);
                      if (n && B(a)) {
                        let e = n.getRecordIdBySlug(a, i || void 0);
                        t = (We(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...d, collectionItemId: t };
                  })()
                : d;
            }
            (async () => {
              let e = (s.current = u()),
                t = e instanceof Promise ? await e : e;
              ((s.current = t),
                l.current ? (l.current = !1) : kn(`published_site_pageview`, t, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (s.current = u()),
                  t = e instanceof Promise ? await e : e;
                ((s.current = t), kn(`published_site_pageview`, t, `eager`));
              }
            };
            return (
              M.addEventListener(`pageshow`, d),
              () => {
                M.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, t, n, r, i, o, c, a]),
          s
        );
      }),
      (vy = 0),
      (yy = 500),
      (by = 200),
      (xy = 100),
      (Sy = `main`),
      (Cy = `framerGeneratedPage`),
      (wy = `<!-- Start of headStart -->`),
      (Ty = `<!-- End of headStart -->`),
      (Ey = `<!-- Start of headEnd -->`),
      (Dy = `<!-- End of headEnd -->`),
      (Oy = `<!-- Start of bodyStart -->`),
      (ky = `<!-- End of bodyStart -->`),
      (Ay = `<!-- Start of bodyEnd -->`),
      (jy = `<!-- End of bodyEnd -->`),
      (My = /* @__PURE__ */ f.createContext({
        loadSnippetsModule: void 0,
        serverDatabaseClient: void 0,
      })),
      (Ny = { status: `loading`, data: void 0 }),
      (Py = 5e3),
      (Fy = () => {}),
      (Iy = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = Qf(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = Qf(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(np(r), 2 ** 31 - 1),
            a = W.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              rp(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = il(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && rp(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!er() || !Nu(e.url, !1)) return;
          let t = Qf(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = tp(n, e);
          return (e.resultOutputType === `image` && B(i) && (await Yf(i).catch(Fy)), i);
        }
        async fetchWithCache(e) {
          if (!er()) return;
          let t = Qf(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && rp(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, Ny);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!Nu(r, !1)) return Fy;
          let a = Qf(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (Ly = /* @__PURE__ */ _(void 0)),
      (Ry = /* @__PURE__ */ _(!0)),
      (zy = ({ children: e, client: t }) => {
        let [n] = k(() => t ?? new Iy()),
          [r, i] = k(!0);
        return (
          h(
            () => (
              n.hydrateCache(),
              u(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ O(Ry.Provider, {
            value: r,
            children: /* @__PURE__ */ O(Ly.Provider, { value: n, children: e }),
          })
        );
      }),
      (Oe.WillChange = class extends Me {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (By = `style[data-framer-breakpoint-css]`),
      (Vy = `page`),
      (Hy = /* @__PURE__ */ Symbol(`cycle`)),
      (Gy = /* @__PURE__ */ new WeakMap()),
      (Ky = /* @__PURE__ */ (() => {
        let e = _(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (qy = (e) => e.target.value),
      (Jy = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      (Yy = /* @__PURE__ */ T(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: s,
            max: c,
            min: l,
            placeholder: d,
            required: f,
            step: p,
            style: h,
            type: g,
            maxLength: _,
            value: v,
            defaultValue: y,
            autofillEnabled: b,
            onChange: x,
            onBlur: S,
            onInvalid: w,
            onFocus: T,
            onValid: E,
            onClear: D,
            ...k
          } = e,
          A = Rp(v ?? y, g) ?? ``,
          [j, te, M] = Lp(A, !0, x),
          N = Ri(A),
          ne = C(() => {
            (m(() => te(``)), N.current?.focus(), D && u(() => D()));
          }, [D, te, N]),
          re = st({ controlRef: N, onValid: E, onInvalid: w, onChange: M, onBlur: S, onFocus: T }),
          F = C(
            (e) => {
              e.target === e.currentTarget && N.current?.focus();
            },
            [N]
          );
        if (g === `hidden`)
          return /* @__PURE__ */ O(P.input, { type: `hidden`, name: s, defaultValue: y });
        let ie = b === !1 ? Jy : void 0,
          ae = !!j,
          oe = !!D && ae,
          se = al($, kt, o, g === `text` && Xy, g === `textarea` && Zy);
        return /* @__PURE__ */ ee(P.div, {
          ref: t,
          onClick: F,
          style: h,
          className: se,
          ...k,
          children: [
            g === `textarea`
              ? /* @__PURE__ */ O(P.textarea, {
                  ref: N,
                  ...ie,
                  ...re,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  required: f,
                  autoFocus: a,
                  name: s,
                  placeholder: d,
                  className: Ot,
                  value: j,
                  maxLength: _,
                })
              : /* @__PURE__ */ O(P.input, {
                  ref: N,
                  ...ie,
                  ...re,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  type: g,
                  required: f,
                  autoFocus: a,
                  name: s,
                  placeholder: d,
                  className: al(Ot, !ae && `framer-form-input-empty`),
                  value: j,
                  min: l,
                  max: c,
                  step: p,
                  maxLength: _,
                }),
            oe &&
              /* @__PURE__ */ O(`button`, {
                type: `button`,
                className: Qy,
                onClick: ne,
                "aria-label": `Clear`,
                children: /* @__PURE__ */ O(zp, {}),
              }),
          ],
        });
      })),
      ($ = `framer-form-text-input`),
      (Xy = `framer-form-text-input-type`),
      (Zy = `framer-form-textarea-input-type`),
      (Qy = `framer-form-text-input-clear`),
      ($y = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (e2 = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (t2 = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      (n2 = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (r2 = /* @__PURE__ */ U_(
        Yy,
        [
          ...Mt,
          ...Ft,
          ...Nt,
          q(`.${kt}`, {
            boxShadow: q.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: q.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: q.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: q.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: q.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: q.variable(`--framer-input-corner-shape`),
            background: q.variable(`--framer-input-background`),
            transition: q.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          q(`.${$} .${Ot}::placeholder`, { color: q.variable(`--framer-input-placeholder-color`) }),
          q(`.${$}`, {
            display: `flex`,
            alignItems: `center`,
            padding: q.variable(`--framer-input-padding`),
          }),
          q(`.${$} .${Ot}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          q(`.${$}.${Zy}`, { padding: 0 }),
          q(`.${$}.${Zy} textarea.${Ot}`, {
            width: `100%`,
            padding: q.variable(`--framer-input-padding`),
          }),
          q(`.${$} .${Ot}[type="date"], .${$} .${Ot}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          q(`.${$} .${Ot}::-webkit-date-and-time-value`, { textAlign: `start` }),
          q(`.${$} textarea`, {
            display: `flex`,
            resize: q.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          q(`.${$} textarea::-webkit-resizer`, { background: `no-repeat ${Ge($y)}` }),
          q(`.${$}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${Ge(e2)}` }),
          q(`.${$} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          q(`.${$} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          q(`.${$} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          q(`.${$} .${Ot}::-webkit-datetime-edit`, {
            height: q.variable(`--framer-input-font-line-height`),
          }),
          q(`.${$} .${Ot}.${At}::-webkit-datetime-edit`, {
            color: q.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": q.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          q(`.${$}.${Xy}::before`, {
            content: q.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginRight: `8px`,
            ...zt,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: q.variable(`--framer-input-icon-mask-image`),
            backgroundImage: q.variable(`--framer-input-icon-image`),
          }),
          q(`.${$} .${Ot}[type="date"]::before, .${$} .${Ot}[type="time"]::before`, {
            ...Bt,
            paddingLeft: `10px`,
            maskPosition: `10px center`,
            backgroundPosition: `10px center`,
          }),
          q(`.${$} .${Ot}[type="date"]::before`, {
            maskImage: q.variable(`--framer-input-icon-mask-image`, Ge(t2)),
            backgroundImage: q.variable(`--framer-input-icon-image`),
          }),
          q(`.${$} .${Ot}[type="time"]::before`, {
            maskImage: q.variable(`--framer-input-icon-mask-image`, Ge(n2)),
            backgroundImage: q.variable(`--framer-input-icon-image`),
          }),
          q(`.${$} .${Ot}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: q.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `16px`,
            height: `100%`,
          }),
          q(`.${$}:focus-within, .${$}.${jt}`, {
            boxShadow: q.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: q.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          q(`.${$}:focus-within::after, .${$}.${jt}::after`, {
            borderColor: q.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: q.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: q.variable(`--framer-input-focused-border-width`, Pt),
          }),
          q(`.${Qy}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginLeft: `8px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: q.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
          }),
          q(`.${Qy}:hover, .${Qy}:focus-visible`, {
            color: q.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (i2 = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (a2 = `framer-lightbox-container`),
      (o2 = { opacity: 0 }),
      (s2 = { opacity: 1 }),
      (c2 = /* @__PURE__ */ Xp(
        /* @__PURE__ */ f.forwardRef(function (e, t) {
          let {
              background: n,
              children: r,
              alt: i,
              draggable: a,
              fitImageDimension: o,
              style: c,
              ...l
            } = e,
            d = { ...c },
            p = s(() => ns(n), [n]),
            [m, h] = k();
          f.useEffect(() => {
            if (!n?.src || !o || p) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                u(() => h({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, o, p]);
          let g = p ?? m;
          (o && g && ((d[o] = `auto`), (d.aspectRatio = g.width / g.height)),
            n && delete d.background);
          let _ = rs(e.as);
          return /* @__PURE__ */ ee(_, {
            ...l,
            style: d,
            ref: t,
            draggable: a,
            children: [n && /* @__PURE__ */ O(To, { image: n, alt: i, draggable: a }), r],
          });
        })
      )),
      (u2 = !$n() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (d2 =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (f2 = `{{ text-placeholder }}`),
      (p2 = `rich-text-wrapper`),
      (m2 = /* @__PURE__ */ cs(
        /* @__PURE__ */ T(function (e, t) {
          let {
              id: n,
              name: r,
              html: i,
              htmlFromDesign: a,
              text: o,
              textFromDesign: c,
              fonts: l = [],
              width: u,
              height: d,
              left: f,
              right: p,
              top: m,
              bottom: g,
              center: _,
              className: v,
              stylesPresetsClassName: y,
              visible: b = !0,
              opacity: x,
              rotation: C = 0,
              verticalAlignment: w = `top`,
              isEditable: T = !1,
              environment: E = G.current,
              withExternalLayout: D = !1,
              positionSticky: ee,
              positionStickyTop: k,
              positionStickyRight: A,
              positionStickyBottom: te,
              positionStickyLeft: M,
              __htmlStructure: N,
              __fromCanvasComponent: ne = !1,
              _forwardedOverrideId: re,
              _forwardedOverrides: F,
              _usesDOMRect: ie,
              children: ae,
              ...oe
            } = e,
            se = Yo(),
            ce = ms(e),
            le = j(null),
            ue = t ?? le,
            { navigate: de, getRoute: fe } = fn(),
            pe = mn();
          (br(e.preload ?? []), bs(e, ue));
          let me = S(Y_),
            he = Au(),
            I = o,
            ge = re ?? n;
          if (ge && F) {
            let e = F[ge];
            typeof e == `string` && (I = e);
          }
          let L = ``;
          if (I) {
            let e = $p(I);
            L = N ? N.replace(f2, e) : `<p>${e}</p>`;
          } else if (i) L = i;
          else if (c) {
            let e = $p(c);
            L = N ? N.replace(f2, e) : `<p>${e}</p>`;
          } else a && (L = a);
          let R = $u(),
            _e = s(() => (he || !fe || !pe ? L : em(L, fe, pe, R)), [L, fe, pe, R]);
          if (
            (h(() => {
              let e = ue.current;
              if (e === null) return;
              function t(e) {
                let t = qu(e.target, ue.current);
                !ir(e) &&
                  de &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  Lu(de, t, R) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [de, R]),
            rm(l, ne, ue),
            !b)
          )
            return null;
          let ve = T && E() === G.canvas,
            z = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: nm(w),
              opacity: ve ? 0 : x,
              flexShrink: 0,
            },
            ye = G.hasRestrictions(),
            be = Ko(e, se || 0, !1),
            xe = ie && (u === `auto` || d === `auto`),
            Se = !!e.transformTemplate || !be || !ye || ne || xe,
            Ce = Se ? (e.transformTemplate ?? ps(_)) : void 0;
          if (!D) {
            if (be && ye && !xe) {
              let e = Bg.getNumber(C).toFixed(4);
              ((z.transform = `translate(${be.x}px, ${be.y}px) rotate(${e}deg)`),
                (z.width = be.width),
                (z.minWidth = be.width),
                (z.height = be.height));
            } else
              ((z.left = f),
                (z.right = p),
                (z.top = m),
                (z.bottom = g),
                (z.width = u),
                (z.height = d),
                (z.rotate = C));
            ee
              ? (!he || me) &&
                ((z.position = `sticky`),
                (z.willChange = `transform`),
                (z.top = k),
                (z.right = A),
                (z.bottom = te),
                (z.left = M))
              : he && (e.positionFixed || e.positionAbsolute) && (z.position = `absolute`);
          }
          return (
            rl(e, z),
            el(e, z),
            Object.assign(z, e.style),
            /* @__PURE__ */ O(P.div, {
              id: n,
              ref: ue,
              ...Zp(v_(oe)),
              ...us(Se ? _ : void 0, e.style),
              style: z,
              layoutId: ce,
              "data-framer-name": r,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": _,
              className: al(v, y, p2),
              transformTemplate: Ce,
              dangerouslySetInnerHTML: { __html: _e },
            })
          );
        })
      )),
      (h2 = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (g2 =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (_2 = { textDecoration: `inherit` }),
      (v2 = /* @__PURE__ */ T(function (e, t) {
        return /* @__PURE__ */ O(`svg`, { ...e, ref: t, children: e.children });
      })),
      (y2 = /* @__PURE__ */ P.create(v2)),
      (b2 = /* @__PURE__ */ T(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ O(y2, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ O(P.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (x2 = []),
      (S2 = `RichTextContainer`),
      (C2 = /* @__PURE__ */ T(function (e, t) {
        let {
            __fromCanvasComponent: n = !1,
            _forwardedOverrideId: r,
            _forwardedOverrides: i,
            _usesDOMRect: a,
            anchorLinkOffsetY: o,
            as: c,
            bottom: l,
            center: u,
            children: d,
            environment: f = G.current,
            fonts: p = x2,
            height: m,
            isEditable: h = !1,
            left: g,
            name: _,
            opacity: v,
            positionSticky: y,
            positionStickyBottom: b,
            positionStickyLeft: x,
            positionStickyRight: C,
            positionStickyTop: w,
            right: T,
            rotation: E = 0,
            style: D,
            _initialStyle: ee,
            stylesPresetsClassNames: k,
            text: A,
            top: te,
            verticalAlignment: M = `top`,
            visible: N = !0,
            width: ne,
            withExternalLayout: P = !1,
            viewBox: re,
            viewBoxScale: F = 1,
            effect: ie,
            ...ae
          } = e,
          oe = Yo(),
          se = f(),
          ce = se === G.canvas,
          le = ce || se === G.export,
          ue = S(Y_),
          de = ms(e),
          fe = j(null),
          pe = t ?? fe;
        (bs(e, pe), rm(p, n, pe));
        let me = fm(ie, pe),
          he = s(() => {
            if (d) return ym(d, k, A, o, void 0, me.getTokenizer());
          }, [d, k, A, o, me]);
        if (!N) return null;
        let I = { opacity: h && ce ? 0 : v },
          ge = nm(M);
        ge !== Vt.justifyContent && (I.justifyContent = ge);
        let L = {},
          R = G.hasRestrictions(),
          _e = Ko(e, oe || 0, !1),
          ve = a && (ne === `auto` || m === `auto`),
          z = !!e.transformTemplate || !_e || !R || n || ve,
          ye = z ? (e.transformTemplate ?? ps(u)) : void 0;
        (P ||
          (_e && R && !ve
            ? ((L.x = _e.x + (V(D?.x) ? D.x : 0)),
              (L.y = _e.y + (V(D?.y) ? D.y : 0)),
              (L.left = 0),
              (L.top = 0),
              (I.rotate = Bg.getNumber(E)),
              (I.width = _e.width),
              (I.minWidth = _e.width),
              (I.height = _e.height))
            : ((I.left = g),
              (I.right = T),
              (I.top = te),
              (I.bottom = l),
              (I.width = ne),
              (I.height = m),
              (I.rotate = E)),
          y
            ? (!le || ue) &&
              ((I.position = `sticky`),
              (I.willChange = `transform`),
              (I.top = w),
              (I.right = C),
              (I.bottom = b),
              (I.left = x))
            : ce && (e.positionFixed || e.positionAbsolute) && (I.position = `absolute`)),
          rl(e, I),
          el(e, I),
          Object.assign(I, ee, D, L),
          de && (ae.layout = `preserve-aspect`));
        let be = rs(e.as),
          xe = ae[`data-framer-name`] ?? _,
          Se = Zp(v_(ae)),
          Ce = us(z ? u : void 0, D);
        return B(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ O(b2, {
                ...Se,
                ...Ce,
                ref: pe,
                style: I,
                layoutId: de,
                viewBox: re,
                viewBoxScale: F,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": S2,
                children: he,
              })
            : /* @__PURE__ */ O(be, {
                ...Se,
                ...Ce,
                ref: pe,
                style: I,
                layoutId: de,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": S2,
                children: /* @__PURE__ */ O(b2, {
                  viewBox: re,
                  viewBoxScale: F,
                  style: { width: `100%`, height: `100%` },
                  children: he,
                }),
              })
          : /* @__PURE__ */ O(be, {
              ...Se,
              ...Ce,
              ref: pe,
              style: I,
              layoutId: de,
              transformTemplate: ye,
              "data-framer-name": xe,
              "data-framer-component-type": S2,
              children: he,
            });
      })),
      (w2 = /* @__PURE__ */ cs(
        /* @__PURE__ */ T(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (B(a)) {
            !r.stylesPresetsClassName &&
              H(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [B(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ O(m2, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && B(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ O(C2, { ...r, ref: i, children: b(a) ? a : void 0 });
        })
      )),
      (T2 = /* @__PURE__ */ er()),
      (E2 = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      (D2 = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (O2 = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(n1(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = Cm(e);
            (s &&
              (t && wm(s, n),
              (s.id = n),
              (o = km(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, t.count > 0 || setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          T2 && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = D2),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          T2 && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new E2(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !T2) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  t.count > 0 ||
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        T2 && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${D2}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (k2 = /* @__PURE__ */ new O2()),
      (A2 = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (j2 = 1e3),
      (M2 = `Variable`),
      (N2 = `explicitInter`),
      (je.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = Pe(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  ha as $,
  sp as A,
  ma as B,
  _0 as C,
  Mm as D,
  ap as E,
  Xt as F,
  k2 as G,
  ra as H,
  Km as I,
  mn as J,
  zi as K,
  os as L,
  Qi as M,
  qt as N,
  Nm as O,
  P2 as P,
  vr as Q,
  Ui as R,
  h0 as S,
  H_ as T,
  Gu as U,
  gp as V,
  J0 as W,
  fp as X,
  Du as Y,
  Au as Z,
  Xc as _,
  uy as a,
  H0 as at,
  E_ as b,
  Ev as c,
  zh as ct,
  Wv as d,
  Vt as dt,
  bn as et,
  wr as f,
  Wt as ft,
  jm as g,
  w2 as h,
  fo as i,
  Pp as it,
  hh as j,
  Am as k,
  c2 as l,
  G as lt,
  d0 as m,
  Ht as mt,
  av as n,
  Np as nt,
  r2 as o,
  _l as ot,
  ip as p,
  Xe as pt,
  Gl as q,
  G1 as r,
  U_ as rt,
  o0 as s,
  Vm as st,
  W0 as t,
  fn as tt,
  nh as u,
  q as ut,
  G_ as v,
  g0 as w,
  v0 as x,
  al as y,
  yv as z,
};
//# sourceMappingURL=framer.BWsIkOZ5.mjs.map
