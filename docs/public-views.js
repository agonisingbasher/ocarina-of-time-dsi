(() => {
// Replace ONLY with the public GoatCounter code (same for every site). Never use an API token.
const code = 'SUBSTITUIR_CODIGO_GOATCOUNTER';
const origin = 'https://agonisingbasher.github.io';
const pages = new Map(Object.entries({
  "/ocarina-of-time-dsi/docs/site-development.html": "/ocarina/site-development",
  "/ocarina-of-time-dsi/docs/support.html": "/ocarina/support",
  "/ocarina-of-time-dsi/docs/index.html": "/ocarina/inicio"
}));
const path = pages.get(location.pathname.replace(/\/$/, '/index.html'));
if (!path || /(?:^|[?&#/])(test|preview|debug|admin|private|login|access_token|code)(?:[=&/]|$)/i.test(location.search + location.hash)) return;

function record() {
  if (document.visibilityState !== 'visible') return;
  document.removeEventListener('visibilitychange', record);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(code) || location.origin !== origin ||
      window.top !== window || navigator.webdriver || navigator.doNotTrack === '1' ||
      ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl) ||
      document.visibilityState !== 'visible') return;
  // Only a fixed path. Never send URL parameters, fragments, titles or form values.
  void fetch('https://' + code + '.goatcounter.com/count?p=' + encodeURIComponent(path), {
    mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer',
    cache: 'no-store', keepalive: true
  }).catch(() => {});
}
if (document.visibilityState === 'visible') record();
else document.addEventListener('visibilitychange', record);
})();
