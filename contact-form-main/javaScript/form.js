/**
 * CONTACT FORM FUNCTIONALITY
 *
 * This file handles form validation, submission, and error display.
 * Tasks for you to implement:
 * 1. Get the form and input elements
 * 2. Validate required fields
 * 3. Validate email format
 * 4. Display and clear error messages
 * 5. Handle form submission
 * 6. Prevent form submission if validation fails
 * 7. Reset form on successful submission
 */

/* global showToast */

// ===== VARIABLES =====
// Get form element
const contactForm = document.querySelector("#contactForm");

// Get all input elements
const firstNameInput = document.querySelector("#firstName");
const lastNameInput = document.querySelector("#lastName");
const emailInput = document.querySelector("#email");
const queryTypeRadios = document.querySelectorAll('input[name="queryType"]');
const messageInput = document.querySelector("#message");
const consentCheckbox = document.getElementById("consent");

// ===== VALIDATION FUNCTIONS =====

/**
 * Check if a value is empty
 * @param {string} value - The value to check
 * @returns {boolean} - True if empty, false otherwise
 */
function isEmpty(value) {
  if (value.trim().length === 0) {
    return true;
  }
  return false;
}

/**
 * Validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Check if at least one radio button is selected
 * @returns {boolean} - True if one is selected, false otherwise
 */
function isQueryTypeSelected() {
  return Array.from(queryTypeRadios).some((item) => item.checked);
}

// ===== ERROR DISPLAY FUNCTIONS =====

/**
 * Display an error message for a specific field
 * @param {string} fieldId - The id of the input field
 * @param {string} message - The error message to display
 */

function showError(fieldId, message) {
  const errorElement = document.querySelector(`#${fieldId}Error`);
  errorElement.textContent = message;
  errorElement.classList.add("show");

  if (fieldId === "queryType") {
    queryTypeRadios.forEach((radio) => {
      radio.classList.add("error");
    });
  } else {
    const inputError = document.querySelector(`#${fieldId}`);
    inputError.classList.add("error");
  }
}

/**
 * Clear error message for a specific field
 * @param {string} fieldId - The id of the input field
 */
function clearError(fieldId) {
  const errorElement = document.querySelector(`#${fieldId}Error`);
  errorElement.textContent = "";
  errorElement.classList.remove("show");

  if (fieldId === "queryType") {
    queryTypeRadios.forEach((radio) => {
      radio.classList.remove("error");
    });
  } else {
    const errorInput = document.querySelector(`#${fieldId}`);
    errorInput.classList.remove("error");
  }
}

/**
 * Clear all error messages
 */
function clearAllErrors() {
  const fields = [
    "firstName",
    "lastName",
    "email",
    "queryType",
    "message",
    "consent",
  ];

  fields.forEach((item) => {
    clearError(item);
  });
}

// ===== VALIDATION CHECK FUNCTIONS =====

/**
 * Validate the entire form
 * @returns {boolean} - True if valid, false otherwise
 */
function validateForm() {
  clearAllErrors();
  let isValid = true;
  if (isEmpty(firstNameInput.value)) {
    showError("firstName", "This field is required");
    isValid = false;
  }

  if (isEmpty(lastNameInput.value)) {
    showError("lastName", "This field is required");
    isValid = false;
  }

  if (isEmpty(emailInput.value)) {
    showError("email", "This field is required");
    isValid = false;
  } else if (!isValidEmail(emailInput.value)) {
    showError("email", "Please enter a valid email address");
    isValid = false;
  }

  if (!isQueryTypeSelected()) {
    showError("queryType", "Please select a query type");
    isValid = false;
  }

  if (isEmpty(messageInput.value)) {
    showError("message", "This field is required");
    isValid = false;
  }
  if (!consentCheckbox.checked) {
    showError(
      "consent",
      "To submit this form, please consent to being contacted",
    );
    isValid = false;
  }

  return isValid;
}

// ===== FORM SUBMISSION HANDLER =====

/**
 * Handle form submission
 * @param {Event} event - The submit event
 */
function handleSubmit(event) {
  event.preventDefault();
  const formIsValid = validateForm();
  if (formIsValid) {
    showToast("Form successfully sent");
    contactForm.reset();
  }
}

// ===== REAL-TIME VALIDATION =====

/**
 * Validate a single field as user types
 * This provides real-time feedback to the user
 */
function setupRealtimeValidation() {
  firstNameInput.addEventListener("input", () => {
    clearError("firstName");
    if (isEmpty(firstNameInput.value)) {
      showError("firstName", "This field is required");
    }
  });
  lastNameInput.addEventListener("input", () => {
    clearError("lastName");
    if (isEmpty(lastNameInput.value)) {
      showError("lastName", "This field is required");
    }
  });
  messageInput.addEventListener("input", () => {
    clearError("message");
    if (isEmpty(messageInput.value)) {
      showError("message", "This field is required");
    }
  });
  emailInput.addEventListener("input", () => {
    clearError("email");
    if (isEmpty(emailInput.value)) {
      showError("email", "This field is required");
    } else if (!isValidEmail(emailInput.value)) {
      showError("email", "Please enter a valid email address");
    }
  });
  queryTypeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      clearError("queryType");
      if (!isQueryTypeSelected()) {
        showError("queryType", "Please select a query type");
      }
    });
  });
  consentCheckbox.addEventListener("change", () => {
    clearError("consent");
    if (!consentCheckbox.checked) {
      showError(
        "consent",
        "To submit this form, please consent to being contacted",
      );
    }
  });
}
// ===== INITIALIZATION =====

/**
 * Initialize the form when the page loads
 */
function initializeForm() {
  if (!contactForm) {
    return;
  }
  contactForm.addEventListener("submit", handleSubmit);
  setupRealtimeValidation();
}

// Initialize form when DOM is ready
document.addEventListener("DOMContentLoaded", initializeForm);
