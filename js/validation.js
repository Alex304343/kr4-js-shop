// Возвращает текст ошибки для поля. Пустая строка — ошибки нет.
function getErrorText(input) {
  if (input.type === 'checkbox') {
    return input.checked ? '' : 'Нужно согласие на обработку данных.';
  }

  const value = input.value.trim();

  if (value === '') {
    if (!input.required) {
      return '';
    }
    return input.tagName === 'SELECT' ? 'Выберите вариант из списка.' : 'Заполните это поле.';
  }

  // Имя
  if (input.name === 'name' && value.length < 2) {
    return 'Имя должно быть не короче 2 букв.';
  }
  // E-mail
  if (input.type === 'email' && !/^\S+@\S+\.\S+$/.test(value)) {
    return 'Введите e-mail в формате name@example.com.';
  }
  // Телефон: считаем только цифры
  if (input.type === 'tel') {
    const digits = value.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 11) {
      return 'Введите телефон: от 10 до 11 цифр.';
    }
  }
  return '';
}

// Показывает или убирает ошибку рядом с полем
function showError(input, text) {
  const field = input.closest('.order-form__field');
  let error = field.querySelector('.order-form__error');

  // Ошибки нет: убираем всё, что показывали
  if (text === '') {
    if (error) {
      error.remove();
    }
    input.classList.remove('order-form__input--invalid');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    return;
  }

  if (!error) {
    error = document.createElement('p');
    error.classList.add('order-form__error');
    error.id = input.id + '-error';
    field.append(error);
  }
  error.textContent = text;
  input.classList.add('order-form__input--invalid');
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', error.id);
}

function initForms() {
  document.querySelectorAll('form[data-validate]').forEach((form) => {
    const fields = form.querySelectorAll('input, select, textarea');
    const message = form.querySelector('[data-form-message]');
    const messageText = message.textContent; // текст успеха из HTML

    // Если у поля уже показана ошибка, проверяем его заново при вводе
    fields.forEach((input) => {
      input.addEventListener('input', () => {
        if (input.closest('.order-form__field').querySelector('.order-form__error')) {
          showError(input, getErrorText(input));
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      message.hidden = true;

      let firstInvalid = null;
      fields.forEach((input) => {
        const text = getErrorText(input);
        showError(input, text);
        if (text !== '' && firstInvalid === null) {
          firstInvalid = input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const name = form.querySelector('[name="name"]').value.trim();
      message.textContent = messageText + ' Имя в заявке: ' + name + '.';
      message.hidden = false;
      form.reset();
    });
  });
}
