function applyRadioStyles() {
  const ids = [
    'fieldWidget2491573', 'fieldWidget8617828', 'fieldWidget5772653',
    'fieldWidget7367197', 'fieldWidget7602026', 'fieldWidget3400392',
    'fieldWidget3812061', 'fieldWidget5635584'
  ];

  let appliedCount = 0;

  ids.forEach(id => {
    const widget = document.getElementById(id);
    if (!widget) {
      console.log(`Widget ${id} not found yet.`);
      return;
    }

    const inputContainer = widget.querySelector('.field-input');
    if (inputContainer) {
      inputContainer.style.display = 'flex';
      inputContainer.style.flexDirection = 'row';
      inputContainer.style.justifyContent = 'space-between';
      inputContainer.style.gap = '10px';
      inputContainer.style.marginTop = '10px';
      inputContainer.style.flexWrap = 'nowrap';
      inputContainer.style.width = '100%';
      console.log(`Applied flex to .field-input in ${id}`);
    } else {
      console.log(`.field-input not found in ${id}`);
    }

    const labels = widget.querySelectorAll('.field-input label');
    labels.forEach((label, index) => {
      label.style.display = 'flex';
      label.style.flexDirection = 'column'; // Input сверху, текст снизу
      label.style.alignItems = 'center';
      label.style.gap = '5px';
      label.style.margin = '0';
      label.style.fontSize = '14px';
      label.style.color = '#5f6368';
      label.style.cursor = 'pointer';
      label.style.minWidth = '30px';

      const input = label.querySelector('input[type="radio"]');
      if (input) {
        input.style.margin = '0';
        input.style.width = '20px';
        input.style.height = '20px';
        input.style.appearance = 'none';
        input.style.border = '1px solid #5f6368';
        input.style.borderRadius = '50%';
        input.style.background = 'white';

        if (input.checked) {
          input.style.background = 'radial-gradient(circle, #4285f4 40%, transparent 50%)';
        }

        input.addEventListener('change', () => {
          labels.forEach(l => l.querySelector('input[type="radio"]').style.background = 'white');
          if (input.checked) {
            input.style.background = 'radial-gradient(circle, #4285f4 40%, transparent 50%)';
          }
        });
      }
      console.log(`Styled label ${index + 1} in ${id}`);
    });

    appliedCount++;
  });

  if (appliedCount > 0) console.log(`Styled ${appliedCount} radio groups.`);
  return appliedCount > 0;
}

// Запуск сразу
applyRadioStyles();

// Observer для динамической загрузки
const observer = new MutationObserver(applyRadioStyles);
observer.observe(document.body, { childList: true, subtree: true });

// Интервал как fallback (каждые 0.5с, остановится после применения)
const intervalId = setInterval(() => {
  if (applyRadioStyles()) {
    clearInterval(intervalId);
    console.log('Styles applied successfully, interval stopped.');
  }
}, 500);

// Адаптивность на resize
window.addEventListener('resize', () => {
  applyRadioStyles(); // Переприменяем для медиа
});
