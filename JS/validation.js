/* ============================================================
   PETCARE FORM VALIDATION HELPER MODULE
   ============================================================ */

const ValidationModule = {
  isValidEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  },

  isValidPhone(phone) {
    const re = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    return re.test(String(phone));
  },

  showError(inputElement, message) {
    const formGroup = inputElement.closest('.mb-3, .mb-4, .form-group, .form-floating-custom') || inputElement.parentElement;
    let errorDiv = formGroup.querySelector('.invalid-feedback-custom');
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.className = 'invalid-feedback-custom text-danger mt-1 font-size-sm';
      errorDiv.style.fontSize = '0.85rem';
      formGroup.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
    inputElement.classList.add('is-invalid');
  },

  clearError(inputElement) {
    const formGroup = inputElement.closest('.mb-3, .mb-4, .form-group, .form-floating-custom') || inputElement.parentElement;
    const errorDiv = formGroup.querySelector('.invalid-feedback-custom');
    if (errorDiv) {
      errorDiv.remove();
    }
    inputElement.classList.remove('is-invalid');
  }
};
