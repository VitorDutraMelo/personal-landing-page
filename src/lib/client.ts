// Runs on every page: remembers the language choice and, when configured, counts visits and clicks.
document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-lang]');
  if (!link) return;
  try { localStorage.setItem('vm-lang', link.dataset.lang!); } catch { /* private mode: the link still works */ }
  if (location.hash) link.hash = location.hash;
});

// GoatCounter: no cookies, no identifiers. Off without a site code, on localhost, or if the visitor asks not to be tracked.
const code = document.body.dataset.goat;
const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
const optedOut = nav.globalPrivacyControl || nav.doNotTrack === '1';
if (code && !optedOut && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) {
  const count = (path: string, title: string, event = false) => {
    const q = new URLSearchParams({ p: path, t: title, r: event ? '' : document.referrer, q: event ? '' : location.search });
    if (event) q.set('e', 'true');
    const url = `https://${code}.goatcounter.com/count?${q}`;
    if (!navigator.sendBeacon?.(url)) new Image().src = url;
  };
  count(location.pathname, document.title);
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[data-track]');
    if (link) count(`click/${link.dataset.track}`, link.textContent?.trim() || link.dataset.track!, true);
  });
}
