/* ============================================
   EAP — Contact JS (Form Validation)
   ============================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const successMsg = document.getElementById('form-success');
  const submitBtn = form.querySelector('.form-submit');

  // Live validation on blur
  const inputs = form.querySelectorAll('.form-input, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    inputs.forEach(input => {
      if (!validateField(input)) valid = false;
    });

    if (!valid) return;

    // Simulate async submit
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(() => {
      form.style.display = 'none';
      if (successMsg) {
        successMsg.classList.add('visible');
      }
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }, 1800);
  });
}

function validateField(input) {
  const group = input.closest('.form-group');
  const errorEl = group ? group.querySelector('.form-error') : null;

  let message = '';

  if (input.hasAttribute('required') && !input.value.trim()) {
    message = 'This field is required.';
  } else if (input.type === 'email' && input.value.trim()) {
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailReg.test(input.value.trim())) {
      message = 'Please enter a valid email address.';
    }
  } else if (input.tagName === 'TEXTAREA' && input.value.trim().length < 10 && input.hasAttribute('required')) {
    message = 'Please enter at least 10 characters.';
  }

  if (message) {
    input.classList.add('error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
    return false;
  } else {
    input.classList.remove('error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
    return true;
  }
}
