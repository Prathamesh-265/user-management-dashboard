export const validateForm = (formData) => {
  const errors = {};

  if (!formData.firstName.trim()) {
    errors.firstName = "First Name is required";
  } else if (formData.firstName.trim().length < 2) {
    errors.firstName = "First Name must be at least 2 characters";
  } else if (!/^[a-zA-Z\s'-]+$/.test(formData.firstName.trim())) {
    errors.firstName = "First Name can only contain letters";
  }

  if (!formData.lastName.trim()) {
    errors.lastName = "Last Name is required";
  } else if (formData.lastName.trim().length < 2) {
    errors.lastName = "Last Name must be at least 2 characters";
  } else if (!/^[a-zA-Z\s'-]+$/.test(formData.lastName.trim())) {
    errors.lastName = "Last Name can only contain letters";
  }

  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = "Enter a valid email address";
  }

  if (!formData.department.trim()) {
    errors.department = "Department is required";
  }

  return errors;
};
