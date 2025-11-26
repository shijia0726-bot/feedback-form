document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedbackForm');
  const errorsDiv = document.getElementById('formErrors');
  const successDiv = document.getElementById('success');

  // REGEX patterns required by assignment
  const icRegex = /^\d{6}-\d{2}-\d{4}$/;     // Example: 900101-05-1234
  const phoneRegex = /^\d{2,4}-\d{7,8}$/;   // Example: 03-12345678 or 019-1234567

  // Function to validate each field
  function validateField(field) {
    const value = field.value.trim();

    // Required field check
    if (!value) {
      return `${field.previousElementSibling.innerText} is required.`;
    }

    // Email validation (simple)
    if (field.id === 'email') {
      if (!/\S+@\S+\.\S+/.test(value)) {
        return `Please enter a valid email address.`;
      }
    }

    // IC validation
    if (field.id === 'ic') {
      if (!icRegex.test(value)) {
        return `IC format must be YYMMDD-XX-XXXX (e.g., 900101-05-1234).`;
      }
    }

    // Phone validation
    if (field.id === 'phone') {
      if (!phoneRegex.test(value)) {
        return `Phone number must follow Malaysian format (e.g., 03-12345678 or 019-1234567).`;
      }
    }

    // Minimum length check (for Name)
    if (field.hasAttribute('minlength')) {
      const min = parseInt(field.getAttribute('minlength'), 10);
      if (value.length < min) {
        return `${field.previousElementSibling.innerText} must be at least ${min} characters.`;
      }
    }

    return null; // No errors
  }

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorsDiv.innerHTML = "";  // Reset error display
    successDiv.hidden = true;  // Hide success message

    const fields = Array.from(form.querySelectorAll('input, textarea'));
    const errors = [];

    fields.forEach(field => {
      const error = validateField(field);
      if (error) {
        errors.push(error);
      }
    });

    // If errors exist, show them
    if (errors.length > 0) {
      errorsDiv.innerHTML = `<ul><li>${errors.join('</li><li>')}</li></ul>`;
      return;
    }

    // If validation passes
    form.reset();
    successDiv.hidden = false;
  });
});
