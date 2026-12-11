document.querySelectorAll('[data-dialog-open]').forEach((button) => {
  const dialog = document.getElementById(button.dataset.dialogOpen);
  if (dialog) {
    button.addEventListener('click', () => dialog.showModal());
  }
});

document.querySelectorAll('[data-dialog-close]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

// Клик по затемнённому фону закрывает окно
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

// Демо-отправка
document.querySelectorAll('form[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = form.querySelector('[data-form-message]');
    if (message) {
      message.hidden = false;
    }
    form.reset();
  });
});
