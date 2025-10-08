export function validate(name, value) {
  if (Array.isArray(value)) {
    if (!value.length) {
      return 'Please select at least one option';
    }
    return '';
  }

  if (typeof value === 'string') {
    if (!value.trim()) {
      return 'This field is required';
    }

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (name === 'phone') {
      const phoneRegex = /^\+?\d{9,15}$/;
      if (!phoneRegex.test(value)) {
        return 'Please enter a valid phone number';
      }
    }
  }

  return '';
}

export function partialValidation(form, inputNames) {
  const newErrors = {};
  const keys = Object.keys(form).filter((key) => inputNames.includes(key));
  keys.forEach((key) => {
    const errorMessage = validate(key, form[key]);
    if (errorMessage) newErrors[key] = errorMessage;
  });
  return {
    isValid: Object.keys(newErrors).length === 0,
    errors: newErrors,
  };
}

export function validateAll(form) {
  const newErrors = {};
  for (const key in form) {
    const errorMessage = validate(key, form[key]);
    if (errorMessage) newErrors[key] = errorMessage;
  }
  return {
    isValid: Object.keys(newErrors).length === 0,
    errors: newErrors,
  };
}
