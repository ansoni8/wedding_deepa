import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  C as t,
  D as n,
  F as r,
  L as i,
  P as a,
  R as o,
  T as s,
  _ as c,
  b as l,
  f as u,
  g as d,
  i as f,
  k as p,
  n as m,
  o as h,
  r as g,
  t as _,
  v as ee,
  x as te,
  z as v,
} from "./react.CH8lQWY-.mjs";
import {
  B as y,
  E as b,
  F as x,
  H as S,
  J as ne,
  K as C,
  L as w,
  M as T,
  N as E,
  P as D,
  Q as O,
  R as k,
  U as A,
  V as j,
  W as M,
  c as N,
  ct as P,
  f as F,
  i as I,
  p as L,
  st as R,
  tt as z,
  u as B,
} from "./framer.BWsIkOZ5.mjs";
function V({ routeId: e, pathVariables: t, localeId: n, collectionUtils: r }) {
  return (re ??= S({
    routes: G,
    routeId: e,
    pathVariables: t,
    localeId: n,
    locales: K,
    collectionUtils: r,
  }));
}
async function H({
  routeId: e,
  pathVariables: i,
  canonicalPathVariables: a,
  localeId: o,
  collectionItemId: s,
  contentLocaleId: c,
  shouldResolveInitialRouteContentState: d = !1,
  serverDatabaseClient: m,
}) {
  (M({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    scrollRestoration: !0,
    yieldOnTap: !0,
  }),
    A(Y));
  let h = !X && G[e].abTestingParentId ? { ...G } : G;
  h !== G && y(h, e);
  let g = J(m),
    _ = G[e].page.preload(),
    S = G[e];
  if (d && s === void 0 && S.collectionId) {
    let t = await V({ routeId: e, pathVariables: i, localeId: o, collectionUtils: g });
    ((c ??= t.contentLocaleId), (a ??= t.canonicalPathVariables));
  }
  let C = u(L, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: i,
      canonicalPathVariables: a,
      routes: h,
      collectionUtils: g,
      serverDatabaseClient: m,
      framerSiteId: Y,
      formFieldSchemaHashes: Q,
      notFoundPage: x(() => import(`./SitesNotFoundPage.js@1.4.DCl2O7NY.mjs`)),
      isReducedMotion: void 0,
      localeId: o,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://fluid-talk-043710.framer.app`,
      EditorBar:
        v === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return x(async () => {
                  v.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: {
                      getChainedLocaleIds: b,
                      useCurrentRoute: ne,
                      useLocaleInfo: O,
                      useRouter: z,
                    },
                    react: {
                      createElement: u,
                      Fragment: r,
                      memo: t,
                      useCallback: p,
                      useEffect: l,
                      useRef: te,
                      useState: ee,
                      useLayoutEffect: n,
                    },
                    "react-dom": { createPortal: f },
                    serverDatabaseClient: m,
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !0,
      loadSnippetsModule: new B(
        () => import("./tCzLZvWvXhfqSGtVYG1MqoxocCOLbPKYL4gGFZbVmgQ.BwDTRoQH.mjs")
      ),
      initialCollectionItemId: s,
      initialContentLocaleIdOverride: c,
    }),
    w = u(N, { children: C }),
    T = u(F, { children: w, value: { routes: {} } });
  return (await _, T);
}
function U() {
  X && v.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || v.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, i, o, s, c, l, u;
    if (e)
      ((u = JSON.parse(t.dataset.framerHydrateV2)),
        (r = u.routeId),
        (i = u.localeId),
        (o = u.contentLocaleId),
        (s = u.pathVariables),
        (c = u.canonicalPathVariables),
        (l = u.breakpoints),
        (r = y(G, r)));
    else {
      y(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (i = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((s ??= {}), (s[e.slice(4)] = n));
      }
      if (!r || !i) {
        let e = T(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (i = e.localeId), (s = e.pathVariables));
      }
    }
    let d = q(),
      f = J(d),
      p = H({
        routeId: r,
        localeId: i,
        contentLocaleId: o,
        pathVariables: s,
        canonicalPathVariables: c,
        collectionItemId: e ? u?.collectionItemId : void 0,
        shouldResolveInitialRouteContentState: !e,
        serverDatabaseClient: d,
      });
    v !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (i ? e === i : e === "default")).code,
          n;
        n =
          u?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: s, localeId: i, collectionUtils: f })
                ).collectionItemId
              : null
            : u.collectionItemId;
        let a = Intl.DateTimeFormat().resolvedOptions(),
          o = a.timeZone,
          c = a.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          v.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: v.location.href,
              hostname: v.location.hostname || null,
              pathname: v.location.pathname || null,
              hash: v.location.hash || null,
              search: v.location.search || null,
              timezone: o,
              locale: c,
            },
            `eager`,
          ]),
          await P({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let m = await p;
    e
      ? (R(`framer-rewrite-breakpoints`, () => {
          (j(l), v.__framer_onRewriteBreakpoints?.(l));
        }),
        (Z ? (e) => e() : a)(() => {
          (k(), C(), _(t, m, { onRecoverableError: n }));
        }))
      : (await w(), g(t, { onRecoverableError: n }).render(m));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, re, Q;
function $() {
  return ($ = e(() => {
    if (
      (i(),
      D(),
      s(),
      h(),
      m(),
      (G = {
        augiA20Il: {
          elements: { FTsiHDpQs: `rsvp` },
          page: x(() => import("./StXEAmIqNeRk1WSkhbWRhI-DPGBaj5TffwKHcR1owKA.DlXneAMY.mjs")),
          path: `/`,
        },
      }),
      (K = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = () => void 0),
      (J = (e) => ({})),
      (Y = `8e15aedb2d8c16126099dfaea4ef48bcf409295fd5567654e43ef106b6144956`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(o.userAgent)),
      (Q = void 0),
      X)
    ) {
      ((v.__framer_importFromPackage = (e, t) => () =>
        u(I, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (v.__framer_events = v.__framer_events || []),
        E());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { q as createServerDatabaseClient, H as getPageRoot };
//# sourceMappingURL=script_main.rhdq4GaX.mjs.map
