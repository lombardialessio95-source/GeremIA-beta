(() => {
  if (!isSecureContext || !/^https?:$/.test(location.protocol) || !navigator.serviceWorker) return;
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'});
      const notice = () => {
        if (!registration.waiting || !navigator.serviceWorker.controller || document.querySelector('[data-pwa-update]')) return;
        const row = document.createElement('aside');
        row.dataset.pwaUpdate = '';
        row.setAttribute('role','status');
        row.className = 'pwa-update';
        row.append('Aggiornamento pronto. Chiudi tutte le finestre di GeremIA e riaprilo quando hai finito di scrivere.');
        const dismiss = document.createElement('button');
        dismiss.type = 'button'; dismiss.textContent = 'Ho capito'; dismiss.onclick = () => row.remove();
        row.append(dismiss);
        document.body.append(row);
      };
      registration.addEventListener('updatefound', () => registration.installing?.addEventListener('statechange', notice));
      navigator.serviceWorker.addEventListener('controllerchange', () => document.querySelector('[data-pwa-update]')?.remove());
      // A reconnect is the second chance for a rollout that was incomplete
      // when the app was first opened. Never force a reload over unsent text.
      window.addEventListener('online',()=>{void registration.update().catch(()=>{});});
      notice();
    } catch (error) {
      // Registration is an enhancement; online chat and all backups remain available.
      console.warn('GeremIA: modalità offline non installata.', error.name);
    }
  }, {once:true});
})();
