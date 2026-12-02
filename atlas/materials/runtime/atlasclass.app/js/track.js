// Product analytics: PostHog (US cloud, project "Atlas"), on every page but /admin/ (tools/build.mjs). PostHog records
// pageviews, clicks and session replays itself (text inputs masked; /login/, /account/ and /admin/ never recorded: set in
// PostHog). window.atlasTrack(name, props) adds Atlas's own events: chapter_page, paywall, checkout_start; a purchase is
// sent by the Stripe webhook. Kept in localStorage, no cookie. js/app.js ties a sign-in to its Supabase user id.
// The project key is public by design: it can only send events, never read them.
export const POSTHOG_KEY = 'phc_sHVsGCBASqjRVTtXPwfMowXctkaCzYLFkAqoAP8MWJgq';

// PostHog's loader: a queue at window.posthog until its library (us-assets.i.posthog.com/static/array.js) arrives
!function (t, e) { var o, n, p, r; e.__SV || (window.posthog = e, e._i = [], e.init = function (i, s, a) { function g(t, e) { var o = e.split('.'); 2 == o.length && (t = t[o[0]], e = o[1]), t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } } (p = t.createElement('script')).type = 'text/javascript', p.crossOrigin = 'anonymous', p.async = !0, p.src = s.api_host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js', (r = t.getElementsByTagName('script')[0]).parentNode.insertBefore(p, r); var u = e; for (void 0 !== a ? u = e[a] = [] : a = 'posthog', u.people = u.people || [], u.toString = function (t) { var e = 'posthog'; return 'posthog' !== a && (e += '.' + a), t || (e += ' (stub)'), e }, u.people.toString = function () { return u.toString(1) + '.people (stub)' }, o = 'init capture register register_once register_for_session unregister identify setPersonProperties reset get_distinct_id get_session_id alias set_config startSessionRecording stopSessionRecording opt_in_capturing opt_out_capturing has_opted_out_capturing'.split(' '), n = 0; n < o.length; n++)g(u, o[n]); e._i.push([i, s, a]) }, e.__SV = 1) }(document, window.posthog || []);

let left = false;
addEventListener('pagehide', () => left = true); addEventListener('beforeunload', () => left = true);
addEventListener('pageshow', () => left = false);
const leaving = () => left || document.visibilityState === 'hidden';
const LOAD_ERR = /Importing a module script failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Load failed|Failed to fetch/i;

// only the real site: a local build or a preview would count its test visits as people
const LIVE = /(^|\.)atlasclass\.app$/.test(location.hostname);
if (LIVE) posthog.init(POSTHOG_KEY, {
  api_host: 'https://us.i.posthog.com',
  persistence: 'localStorage',          // no cookie
  person_profiles: 'identified_only',   // a profile only once someone signs in
  capture_pageview: false,              // sent below, with whether the page is a locked chapter
  capture_exceptions: true,             // uncaught errors and rejections as $exception (QA 2026-11-09: none had ever arrived, so the nightly QA and the brief had no error signal)
  // a script or module fetch cut off because the visitor is leaving the page (a link, back, closing the tab, the phone
  // locking) is not an error. Dec 1: every "Importing a module script failed" / "Failed to fetch dynamically imported
  // module" / "Load failed" checked came 0–3 s before the next page's $pageview, or as the tab went to the background
  before_send: e => e?.event === '$exception' && leaving() && LOAD_ERR.test(JSON.stringify(e.properties?.$exception_list ?? e.properties?.$exception_values ?? '')) ? null : e,
  // replays never show what a student wrote: every input, the exam's math boxes and rich answers, their own tutor messages;
  // on exam pages all text (answers are shown back on the review) and every image (photos of handwritten work)
  session_recording: location.pathname.includes('/exam/')
    ? { maskAllInputs: true, maskTextSelector: '*', blockSelector: 'img' }
    : { maskAllInputs: true, maskTextSelector: 'math-field, [contenteditable], .pd-msg.me' },
});
// this page (the loader's stub methods exist only after posthog.init, so on a local build or preview nothing is called; QA 2026-11-08: they threw "posthog.capture is not a function" on every page): a locked chapter says so.
// first_src: where this browser first came from, read from the same first touch js/app.js records for a sign-up
// (tools/build.mjs FIRST, localStorage.ft), so PostHog's funnel by first_src matches private.signup_sources. In order: the
// link's ?src= (outreach emails) or ?utm_source= (Instagram's bio link adds utm_source=ig); the social app whose in-app
// browser this is; the referring site, as a channel; else 'direct'. Until 2026-11-16 only the first was kept, so 97% of
// visitors had no first_src. It goes on every event (register_once) and, once signed in, on the person ($set_once).
// keep in step with private.signup_channel (supabase/migrations/20261225000000_signup_channel.sql)
const CH = [[/instagram/, 'instagram'], [/tiktok/, 'tiktok'], [/^t\.co$|twitter|(^|\.)x\.com$/, 'x'], [/threads/, 'threads'],
  [/youtube|youtu\.be/, 'youtube'], [/facebook|^fb\./, 'facebook'], [/linkedin/, 'linkedin'], [/reddit/, 'reddit'], [/substack/, 'substack'],
  [/classroom\.google|instructure|schoology/, 'classroom'], [/(^|\.)mail\.|android\.gm$|outlook/, 'email_client'],
  [/qq\.com|weixin|wechat/, 'wechat'], [/google|bing|yahoo|duckduckgo|baidu|yandex|ecosia|brave/, 'search'], [/chatgpt|openai|perplexity|claude|gemini|copilot/, 'ai']];
const channel = h => !h || /atlasclass|accounts\.google/.test(h) ? '' : (CH.find(([re]) => re.test(h)) || [, 'other'])[1];
let ft = null;
try { ft = JSON.parse(localStorage.ft || 'null'); } catch {}
const q = new URLSearchParams(location.search), tag = (ft ? ft.src : q.get('src') || q.get('utm_source')) || '';
const ref = ft ? ft.ref : document.referrer ? new URL(document.referrer).hostname : '';
const first_src = (/^(ig|instagram)$/i.test(tag) ? 'instagram' : tag.toLowerCase().slice(0, 40)) || ft?.app || channel(ref) || 'direct';
if (LIVE) posthog.register_once({ first_src, first_ref: (ref || '').slice(0, 80) });
if (LIVE) posthog.capture('$pageview', { locked: document.documentElement.classList.contains('locked'), $set_once: { first_src } });
window.atlasTrack = (name, props = {}) => LIVE && posthog.capture(name, props);
