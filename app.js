// PWA Registration for New Year 2027 Romantic Greeting App
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then((reg) => {
        console.log('Service Worker terdaftar:', reg.scope);
      })
      .catch((err) => {
        console.log('Gagal mendaftarkan Service Worker:', err);
      });
  });
}

// Helper: simpan & muat data lokal jika diperlukan
window.NewYear2027PWA = {
  version: '1.0.0',
  isOnline: () => navigator.onLine
};
