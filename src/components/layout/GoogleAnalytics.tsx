// Google Analytics 4: Google's basic tracking tag (gtag.js), nothing custom. Page views, scrolls, outbound
// clicks and the rest are set in GA under the stream's Enhanced measurement. Rendered inside <head> by the
// root layout, like PostHog, so it starts while the page loads.
const GA_ID = "G-JJ6C021QH6";

export default function GoogleAnalytics() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      <script
        id="google-analytics"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
        }}
      />
    </>
  );
}
