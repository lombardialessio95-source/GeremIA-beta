/* Engine preference is local and is not included in the conversation archive. */
(() => {
  const valid = value => value === 'light' || value === 'semantic';
  const key = 'geremia.f6.language-mode.v1';
  const storage=()=>window.GeremPwaStorage??localStorage;
  const file = location.protocol === 'file:' || Boolean(window.GeremiaStandalone);
  let mode = file ? 'light' : 'semantic';
  const control = document.getElementById('f6-language-mode');
  function readMode(){try {
    const saved = storage().getItem(key);
    if (valid(saved)) mode = saved;
    if (control) control.value=mode;
  } catch { /* blocked storage: stay usable for the current page */ }}
  if(window.GeremPwaBoot) window.GeremPwaBoot.then(readMode,()=>{});else readMode();
  window.GeremiaLanguagePreference = Object.freeze({ current: () => mode });
  if (!control) return;
  control.value = mode;
  control.addEventListener('change', () => {
    if (!valid(control.value)) { control.value = mode; return; }
    mode = control.value;
    try { storage().setItem(key, mode); } catch { /* survive browser restrictions */ }
  });
})();
