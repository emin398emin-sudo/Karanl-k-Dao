/* =========================================================================
   FAZ 2 — MOBİL PWA KURULUM YÖNETİCİSİ & CAPACITOR KÖPRÜSÜ
   ========================================================================= */

const MobilePWAManager = (() => {
  let deferredPrompt = null;

  function updateNetworkBadge() {
    const badge = document.getElementById('pwa-offline-pill');
    if (!badge) return;
    if (navigator.onLine) {
      badge.classList.add('hidden');
    } else {
      badge.classList.remove('hidden');
    }
  }

  function init() {
    const installBtn = document.getElementById('btn-pwa-install');

    // Detect Capacitor Native Android/iOS wrapper
    if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
      document.documentElement.classList.add('capacitor-native');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.classList.remove('hidden');
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) {
          if (typeof showToast === 'function') {
            showToast('Tarayıcı menüsünden "Ana Ekrana Ekle" seçeneğiyle kurabilirsin.', 'info');
          }
          return;
        }
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted' && typeof showToast === 'function') {
          showToast('Karanlık Dao telefonuna uygulama olarak kuruldu!', 'ok');
        }
        deferredPrompt = null;
        installBtn.classList.add('hidden');
      });
    }

    window.addEventListener('appinstalled', () => {
      if (installBtn) installBtn.classList.add('hidden');
    });

    window.addEventListener('online', updateNetworkBadge);
    window.addEventListener('offline', updateNetworkBadge);
    updateNetworkBadge();
  }

  return { init };
})();

window.addEventListener('DOMContentLoaded', () => {
  MobilePWAManager.init();
});
