/* Engine preference is local and is not included in the conversation archive. */
(() => {
  const valid = value => value === 'light' || value === 'semantic';
  const key = 'geremia.f6.language-mode.v1';
  const file = location.protocol === 'file:' || Boolean(window.GeremiaStandalone);
  let mode = file ? 'light' : 'semantic';
  try {
    const saved = localStorage.getItem(key);
    if (valid(saved)) mode = saved;
  } catch { /* blocked storage: stay usable for the current page */ }
  window.GeremiaLanguagePreference = Object.freeze({ current: () => mode });
  const control = document.getElementById('f6-language-mode');
  if (!control) return;
  control.value = mode;
  control.addEventListener('change', () => {
    if (!valid(control.value)) { control.value = mode; return; }
    mode = control.value;
    try { localStorage.setItem(key, mode); } catch { /* survive browser restrictions */ }
  });
})();
