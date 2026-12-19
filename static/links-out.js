// Outbound links in the owner's self-hosted Umami (owner 2026-12-19). DataFast counted every click on a link
// to another site; Umami does not by itself. A click (left or middle button, or a tap) on a link whose address
// is on another site sends Umami one event, "outbound", with the address and its host. The site's own name
// with or without www is not another site. Without Umami (blocked, or off) nothing happens. Loaded only
// where Umami's script is (themes/anemone/templates/base.html).
(function () {
  function site(host) { return host.replace(/^www\./, ''); }

  function sent(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    var link = event.target && event.target.closest && event.target.closest('a[href]');
    if (!link || !window.umami || typeof window.umami.track !== 'function') return;
    var url;
    try { url = new URL(link.href, location.href); } catch (e) { return; }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    if (site(url.hostname) === site(location.hostname)) return;
    try { window.umami.track('outbound', { url: url.href.slice(0, 500), host: url.hostname }); } catch (e) { /* the click itself is never affected */ }
  }

  document.addEventListener('click', sent, true);
  document.addEventListener('auxclick', sent, true);
})();
