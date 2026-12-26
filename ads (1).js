// Mukofotli reklama (Monetag). SDK muvaffaqiyat qaytarsagina true beradi.
(() => {
  const zone = String(window.MONETAG_ZONE || '').trim(), fn = 'show_' + zone;
  let busy = false;
  if (zone) {
    const s = document.createElement('script');
    s.src = 'https://libtl.com/sdk.js';
    s.dataset.zone = zone;
    s.dataset.sdk = fn;
    document.head.appendChild(s);
  }
  window.Ads = {
    get on() { return !!zone && typeof window[fn] === 'function'; },
    async watch() {
      if (!this.on || busy) return false;
      busy = true;
      try { await window[fn](); return true; }
      catch (e) { return false; }
      finally { busy = false; }
    }
  };
})();
