/**
 * TOAST NOTIFICATION FUNCTIONALITY
 *
 * This file handles displaying success and error messages as toast notifications.
 * Tasks for you to implement:
 * 1. Get the toast container
 * 2. Create toast elements dynamically
 * 3. Show toasts with different types (success, error)
 * 4. Auto-hide toasts after a duration
 * 5. Handle toast removal with animation
 */

// ===== VARIABLES =====

// Get the toast container element
const toastContainer = document.querySelector("#toastContainer");

// Configuration
const TOAST_DURATION = 5000; // 5 seconds in milliseconds

// ===== TOAST CREATION =====

/**
 * Create a toast element with the given message and type
 * @param {string} message - The message to display
 * @param {string} type - The type of toast: 'success' or 'error'
 * @returns {HTMLElement} - The created toast element
 */
function createToastElement(message, type = "success") {
  const divElement = document.createElement("div");
  divElement.classList.add("toast");
  divElement.classList.add(type);
  const spanElement = document.createElement("span");
  spanElement.classList.add("toast-icon");
  if (type === "success") {
    spanElement.textContent = "\u2713";
  } else {
    spanElement.textContent = "\u2715";
  }
  const spanMessageElement = document.createElement("span");
  spanMessageElement.textContent = message;
  divElement.append(spanElement);
  divElement.append(spanMessageElement);
  return divElement;
}

// ===== TOAST DISPLAY =====

function showSuccessToast(message) {
  const successMessage = createToastElement(message, "success");
  toastContainer.append(successMessage);
  removeToastAfterDelay(successMessage);
}

function showErrorToast(message) {
  const errorMessage = createToastElement(message, "error");
  toastContainer.append(errorMessage);
  removeToastAfterDelay(errorMessage);
}

/**
 * Generic show toast function
 * @param {string} message - The message to display
 * @param {string} type - The type: 'success' or 'error'
 */
function showToast(message, type = "success") {
  if (type === "success") {
    showSuccessToast(message);
  } else if (type === "error") {
    showErrorToast(message);
  }
}

// ===== TOAST REMOVAL =====

/**
 * Remove a toast element with animation
 * @param {HTMLElement} toastElement - The toast element to remove
 */
function removeToast(toastElement) {
  toastElement.classList.add("removing");
  setTimeout(() => {
    toastElement.remove();
  }, 300);
}

/**
 * Remove a toast after a delay
 * @param {HTMLElement} toastElement - The toast element to remove
 */
function removeToastAfterDelay(toastElement) {
  setTimeout(() => {
    removeToast(toastElement);
  }, TOAST_DURATION);
}

// ===== INITIALIZATION =====

/**
 * Initialize the toast system when the page loads
 */
function initializeToast() {
  if (!toastContainer) {
    return;
  }
}

// Initialize toast system when DOM is ready
document.addEventListener("DOMContentLoaded", initializeToast);
