// PostHog analytics. Loads only when NEXT_PUBLIC_POSTHOG_KEY is set (in Vercel, or .env.local for
// local development). Crawlers are skipped so bot visits do not count as page views.
//
// Rendered inside <head> by the root layout as a plain inline script, so it runs while the HTML is
// still being parsed, before the Next.js bundles have downloaded, and starts fetching the PostHog
// library at once. Readers who close the page in the first seconds are then still counted. Do not
// move it back to next/script: afterInteractive waits for hydration, and an inline beforeInteractive
// script is only queued for the Next.js runtime, so it waits for the bundles too.
const KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
// The snippet below loads array.js from this host; events go to HOST.
const ASSETS = HOST.replace(".i.posthog.com", "-assets.i.posthog.com");

const SNIPPET = `(function(){
  var KEY=${JSON.stringify(KEY ?? "")};
  var HOST=${JSON.stringify(HOST)};
  var ua=navigator.userAgent||'';
  if(!KEY||/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|bingpreview|yandex|baidu/i.test(ua))return;
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]);t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.crossOrigin="anonymous",p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug getPageViewId captureTraceFeedback captureTraceMetric".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init(KEY,{api_host:HOST,defaults:'2026-08-30',person_profiles:'identified_only',autocapture:true,capture_pageview:'history_change',capture_pageleave:true});
})();`;
// Events tracked before this script runs (an autoplaying video's video_play, typically) stay in
// window.__phQueue until lib/analytics.ts sends them once PostHog has loaded. Do not hand them to
// the stub here: capture calls queued on the stub at this point are never sent (posthog-js 1.457).

// Goes inside <head>: preconnects to both PostHog hosts, then runs the snippet.
export default function Analytics() {
  if (!KEY) return null;
  return (
    <>
      <link rel="preconnect" href={ASSETS} crossOrigin="anonymous" />
      <link rel="preconnect" href={HOST} crossOrigin="anonymous" />
      <script id="posthog" dangerouslySetInnerHTML={{ __html: SNIPPET }} />
    </>
  );
}
