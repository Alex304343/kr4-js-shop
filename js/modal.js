function initModals() {
  // Кнопки, которые открывают окно: data-dialog-open="id окна"
  document.querySelectorAll('[data-dialog-open]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.dialogOpen);
    if (dialog) {
      button.addEventListener('click', () => dialog.showModal());
    }
  });

  // Кнопки, которые закрывают окно
  document.querySelectorAll('[data-dialog-close]').forEach((button) => {
    button.addEventListener('click', () => button.closest('dialog').close());
  });

  document.querySelectorAll('dialog').forEach((dialog) => {
    // Клик по тёмному фону закрывает окно
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });
    // При закрытии прячем старое сообщение об отправке
    dialog.addEventListener('close', () => {
      const message = dialog.querySelector('[data-form-message]');
      if (message) {
        message.hidden = true;
      }
    });
  });
}
