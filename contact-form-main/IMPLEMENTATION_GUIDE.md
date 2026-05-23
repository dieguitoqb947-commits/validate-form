# Contact Form - Implementation Guide for Junior Developers

Welcome! This guide will walk you through implementing the JavaScript functionality for the contact form. The HTML and CSS are already done—you just need to add the JavaScript logic.

---

## 📋 Project Overview

You're building a **Contact Form** with:
- Form validation (required fields, email format)
- Real-time error messages
- Success toast notification
- Full keyboard accessibility
- Responsive design

### Files Structure
```
contact-form-main/
├── index.html          ✅ Done (semantic HTML, accessibility)
├── styles.css          ✅ Done (design, hover/focus states, responsive)
├── form.js             👈 Your main work here
├── toast.js            👈 Your secondary work here
└── IMPLEMENTATION_GUIDE.md (this file)
```

---

## 🎯 Key Requirements

- ✅ Validate all form fields before submission
- ✅ Show error messages inline under each field
- ✅ Display a success message when form submits successfully
- ✅ Work with keyboard navigation only
- ✅ Announce messages to screen readers
- ✅ Responsive on mobile, tablet, and desktop
- ✅ Show hover and focus states

---

## 📝 Implementation Roadmap

### Phase 1: DOM Element Selection (Easy)
**File:** `form.js` | **Time:** 10 minutes

Get references to all the HTML elements you need.

```javascript
// ❌ BEFORE (empty)
const contactForm = null;
const firstNameInput = null;

// ✅ AFTER
const contactForm = document.getElementById('contactForm');
const firstNameInput = document.getElementById('firstName');
```

**TODO Items:**
1. `contactForm` - Select form with id "contactForm"
2. `firstNameInput` - Select input with id "firstName"
3. `lastNameInput` - Select input with id "lastName"
4. `emailInput` - Select input with id "email"
5. `queryTypeRadios` - Select ALL radio inputs with name "queryType" (use `querySelectorAll`)
6. `messageInput` - Select textarea with id "message"
7. `consentCheckbox` - Select checkbox with id "consent"

**Tip:** Use `document.getElementById()` for single elements and `document.querySelectorAll()` for multiple elements.

---

### Phase 2: Validation Functions (Medium)
**File:** `form.js` | **Time:** 20 minutes

Create functions to check if data is valid.

#### 2.1 - `isEmpty(value)`

Check if a value is empty.

```javascript
// Logic:
// 1. Remove whitespace from both ends using trim()
// 2. Check if the result has length 0
// 3. Return true if empty, false if has content

// ✅ EXAMPLE:
function isEmpty(value) {
    return value.trim().length === 0;
}

// Test cases:
isEmpty("") // true
isEmpty("  ") // true
isEmpty("John") // false
```

#### 2.2 - `isValidEmail(email)`

Check if email format is correct.

```javascript
// Logic using Regex:
// Email pattern: something@something.something

// ✅ REGEX PATTERN:
/^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Breakdown:
// ^ = start of string
// [^\s@]+ = one or more characters that are NOT space or @
// @ = the @ symbol
// [^\s@]+ = one or more characters that are NOT space or @
// \. = a literal dot (escaped because . means "any character")
// [^\s@]+ = one or more characters that are NOT space or @
// $ = end of string

// ✅ EXAMPLE:
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Test cases:
isValidEmail("user@example.com") // true
isValidEmail("user@domain.co.uk") // true
isValidEmail("invalid-email") // false
isValidEmail("user@") // false
isValidEmail("@example.com") // false
```

#### 2.3 - `isQueryTypeSelected()`

Check if a radio button is selected.

```javascript
// Logic:
// 1. Use Array.from() to convert NodeList to Array
// 2. Use .some() to check if ANY radio is checked
// 3. Return true if at least one is checked

// ✅ EXAMPLE:
function isQueryTypeSelected() {
    return Array.from(queryTypeRadios).some(radio => radio.checked);
}

// OR alternative:
function isQueryTypeSelected() {
    for (let radio of queryTypeRadios) {
        if (radio.checked) return true;
    }
    return false;
}
```

---

### Phase 3: Error Display Functions (Medium)
**File:** `form.js` | **Time:** 20 minutes

Show and hide error messages on the page.

#### 3.1 - `showError(fieldId, message)`

Display an error under a field.

```javascript
// Logic:
// 1. Get the error message container (id is fieldId + "Error")
// 2. Set the error text
// 3. Add CSS classes to display it visually
// 4. Add 'error' class to the input for red styling

// ✅ EXAMPLE:
function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}Error`);
    const inputElement = document.getElementById(fieldId);
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.classList.add('error');
}

// How it works:
// fieldId = "firstName"
// errorElement = document.getElementById("firstNameError") ✓
// The CSS class 'show' makes the error visible
// The CSS class 'error' makes the input red
```

#### 3.2 - `clearError(fieldId)`

Hide an error message.

```javascript
// Logic: Reverse of showError()
// 1. Get the error element
// 2. Clear the text
// 3. Remove CSS classes

// ✅ EXAMPLE:
function clearError(fieldId) {
    const errorElement = document.getElementById(`${fieldId}Error`);
    const inputElement = document.getElementById(fieldId);
    
    errorElement.textContent = '';
    errorElement.classList.remove('show');
    inputElement.classList.remove('error');
}
```

#### 3.3 - `clearAllErrors()`

Clear all error messages at once.

```javascript
// Logic: Call clearError() for each field

// ✅ EXAMPLE:
function clearAllErrors() {
    clearError('firstName');
    clearError('lastName');
    clearError('email');
    clearError('queryType');
    clearError('message');
    clearError('consent');
}
```

---

### Phase 4: Validation Logic (Medium)
**File:** `form.js` | **Time:** 30 minutes

Check all fields and mark invalid ones.

#### 4.1 - `validateForm()`

Validate the entire form.

```javascript
// Logic:
// 1. Clear previous errors
// 2. Check each field
// 3. If invalid, show error and set isValid = false
// 4. Return false if ANY field is invalid

// ✅ EXAMPLE:
function validateForm() {
    clearAllErrors();
    let isValid = true;

    // Check First Name
    if (isEmpty(firstNameInput.value)) {
        showError('firstName', 'This field is required');
        isValid = false;
    }

    // Check Last Name
    if (isEmpty(lastNameInput.value)) {
        showError('lastName', 'This field is required');
        isValid = false;
    }

    // Check Email (two checks: empty, then format)
    if (isEmpty(emailInput.value)) {
        showError('email', 'This field is required');
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Check Query Type
    if (!isQueryTypeSelected()) {
        showError('queryType', 'Please select a query type');
        isValid = false;
    }

    // Check Message
    if (isEmpty(messageInput.value)) {
        showError('message', 'This field is required');
        isValid = false;
    }

    // Check Consent
    if (!consentCheckbox.checked) {
        showError('consent', 'To submit this form, please consent to being contacted');
        isValid = false;
    }

    return isValid;
}
```

---

### Phase 5: Form Submission Handler (Medium)
**File:** `form.js` | **Time:** 15 minutes

Handle what happens when user clicks Submit.

#### 5.1 - `handleSubmit(event)`

Process form submission.

```javascript
// Logic:
// 1. Prevent the default form submission (page refresh)
// 2. Validate the form
// 3. If valid: show success toast and reset form
// 4. If invalid: errors are already shown, do nothing

// ✅ EXAMPLE:
function handleSubmit(event) {
    event.preventDefault(); // Stop page from reloading
    
    if (validateForm()) {
        // All fields are valid!
        showSuccessToast('Message sent successfully!');
        contactForm.reset(); // Clear all input fields
    }
    // If validation fails, errors are already displayed
}

// Important: event.preventDefault() is CRITICAL
// Without it, the browser will try to submit the form to a server
```

---

### Phase 6: Real-Time Validation (Medium)
**File:** `form.js` | **Time:** 25 minutes

Validate fields as users type (better UX).

#### 6.1 - `setupRealtimeValidation()`

Add listeners to each field.

```javascript
// Logic:
// For each input field, listen for 'blur' event (when user leaves the field)
// When triggered: validate that field and show/hide errors

// ✅ EXAMPLE:
function setupRealtimeValidation() {
    firstNameInput.addEventListener('blur', () => {
        if (isEmpty(firstNameInput.value)) {
            showError('firstName', 'This field is required');
        } else {
            clearError('firstName');
        }
    });

    lastNameInput.addEventListener('blur', () => {
        if (isEmpty(lastNameInput.value)) {
            showError('lastName', 'This field is required');
        } else {
            clearError('lastName');
        }
    });

    emailInput.addEventListener('blur', () => {
        if (isEmpty(emailInput.value)) {
            showError('email', 'This field is required');
        } else if (!isValidEmail(emailInput.value)) {
            showError('email', 'Please enter a valid email address');
        } else {
            clearError('email');
        }
    });

    messageInput.addEventListener('blur', () => {
        if (isEmpty(messageInput.value)) {
            showError('message', 'This field is required');
        } else {
            clearError('message');
        }
    });

    consentCheckbox.addEventListener('change', () => {
        if (!consentCheckbox.checked) {
            showError('consent', 'To submit this form, please consent to being contacted');
        } else {
            clearError('consent');
        }
    });
}

// Note: Use 'blur' for text inputs (when user leaves field)
// Use 'change' for checkboxes (when user toggles it)
```

---

### Phase 7: Initialization (Easy)
**File:** `form.js` | **Time:** 5 minutes

Set everything up when page loads.

#### 7.1 - `initializeForm()`

Initialize the form.

```javascript
// Logic:
// 1. Check if form exists (defensive programming)
// 2. Add submit event listener
// 3. Setup real-time validation

// ✅ EXAMPLE:
function initializeForm() {
    if (!contactForm) return; // Exit if form not found
    
    contactForm.addEventListener('submit', handleSubmit);
    setupRealtimeValidation();
}

// This runs automatically when page loads:
document.addEventListener('DOMContentLoaded', initializeForm);
```

---

### Phase 8: Toast Notifications (Medium)
**File:** `toast.js` | **Time:** 30 minutes

Show success/error messages as pop-ups.

#### 8.1 - DOM Selection in `toast.js`

```javascript
// At the top of toast.js:
const toastContainer = document.getElementById('toastContainer');
const TOAST_DURATION = 5000; // 5 seconds
```

#### 8.2 - `createToastElement(message, type)`

Create a toast element.

```javascript
// Logic:
// 1. Create a div for the toast
// 2. Set classes: 'toast' and type (success/error)
// 3. Create icon span (✓ for success, ✕ for error)
// 4. Create message span
// 5. Append both to toast
// 6. Return the toast

// ✅ EXAMPLE:
function createToastElement(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = document.createElement('span');
    icon.className = 'toast-icon';
    icon.textContent = type === 'success' ? '✓' : '✕';
    
    const messageSpan = document.createElement('span');
    messageSpan.textContent = message;
    
    toast.appendChild(icon);
    toast.appendChild(messageSpan);
    
    return toast;
}
```

#### 8.3 - `showSuccessToast(message)`

Show a success toast.

```javascript
// Logic:
// 1. Create toast element
// 2. Add it to the container
// 3. Remove it after delay

// ✅ EXAMPLE:
function showSuccessToast(message) {
    const toastElement = createToastElement(message, 'success');
    toastContainer.appendChild(toastElement);
    removeToastAfterDelay(toastElement);
}
```

#### 8.4 - `showErrorToast(message)`

Show an error toast.

```javascript
// Same as showSuccessToast but with type 'error'

function showErrorToast(message) {
    const toastElement = createToastElement(message, 'error');
    toastContainer.appendChild(toastElement);
    removeToastAfterDelay(toastElement);
}
```

#### 8.5 - `removeToast(toastElement)`

Remove a toast with animation.

```javascript
// Logic:
// 1. Add 'removing' class (triggers CSS animation)
// 2. Wait for animation (300ms to match CSS)
// 3. Remove from DOM

// ✅ EXAMPLE:
function removeToast(toastElement) {
    toastElement.classList.add('removing');
    setTimeout(() => {
        toastElement.remove();
    }, 300); // 300ms matches the CSS animation duration
}
```

#### 8.6 - `removeToastAfterDelay(toastElement)`

Auto-remove toast after timeout.

```javascript
// Logic: Wait 5 seconds, then remove

// ✅ EXAMPLE:
function removeToastAfterDelay(toastElement) {
    setTimeout(() => {
        removeToast(toastElement);
    }, TOAST_DURATION); // 5000ms = 5 seconds
}
```

---

## 🧪 Testing Checklist

Before considering your work done, test these scenarios:

### Form Validation
- [ ] Leave all fields empty and click Submit → Should show 6 errors
- [ ] Fill First Name only → Should show 5 errors
- [ ] Enter invalid email (e.g., "notanemail") → Should show email error
- [ ] Fill all correctly → Should submit with success toast
- [ ] Leave checkbox unchecked → Should show consent error

### Real-Time Validation
- [ ] Click in First Name field, type nothing, click out → Should show error
- [ ] Click in First Name field, type text, click out → Error should clear
- [ ] Click in Email field, type invalid format, click out → Should show email error
- [ ] Click in Email field, fix it, click out → Error should clear

### Success Toast
- [ ] Fill all fields correctly and submit → Green toast should appear at bottom right
- [ ] Toast should disappear after 5 seconds automatically
- [ ] Form should reset after submission

### Accessibility
- [ ] Tab through all fields with keyboard only
- [ ] Error messages should be announced to screen readers
- [ ] All buttons and inputs should have focus states (visible outline)
- [ ] Radio buttons and checkboxes should be keyboard accessible

### Responsive Design
- [ ] Resize browser to mobile width (< 480px) → Form should fit
- [ ] Resize browser to tablet width (480px - 768px) → Layout should adjust
- [ ] Resize browser to desktop width (> 768px) → Two-column First/Last Name

---

## 💡 Helpful Tips

### Debugging Tricks

```javascript
// Log element values in console
console.log(firstNameInput.value);

// Check if element exists
console.log(contactForm); // Should show element, not null

// Test regex pattern
const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(regex.test('user@example.com')); // true
console.log(regex.test('notanemail')); // false

// Check if element has a class
console.log(inputElement.classList.contains('error')); // true/false
```

### Common Mistakes

❌ **Don't forget `event.preventDefault()`**
```javascript
// WITHOUT preventDefault - page reloads! ❌
function handleSubmit(event) {
    validateForm();
}

// WITH preventDefault - works! ✅
function handleSubmit(event) {
    event.preventDefault();
    validateForm();
}
```

❌ **Don't use `innerHTML` with user input (security risk)**
```javascript
// UNSAFE ❌
errorElement.innerHTML = message;

// SAFE ✅
errorElement.textContent = message;
```

❌ **Don't forget to call functions**
```javascript
// WRONG ❌
document.addEventListener('DOMContentLoaded', initializeForm); // No ()

// CORRECT ✅
document.addEventListener('DOMContentLoaded', initializeForm);
```

---

## 📚 Resources & Syntax Reference

### DOM Methods You'll Need

```javascript
// Get single element
document.getElementById('id')
document.querySelector('.class')

// Get multiple elements
document.querySelectorAll('selector')

// Create element
document.createElement('div')

// Add class
element.classList.add('className')

// Remove class
element.classList.remove('className')

// Set text
element.textContent = 'text'

// Set attribute
element.setAttribute('attr', 'value')

// Event listeners
element.addEventListener('click', callback)
element.addEventListener('blur', callback)
element.addEventListener('change', callback)
```

### Useful Array Methods

```javascript
// Convert NodeList to Array
Array.from(nodeList)

// Check if ANY element matches condition
array.some(item => item.condition)

// Filter array
array.filter(item => item.condition)

// Check if checkbox is checked
checkbox.checked // true/false

// Check if radio is checked
radio.checked // true/false

// Reset form (clears all inputs)
form.reset()
```

### String Methods

```javascript
// Remove whitespace from both ends
string.trim()

// Check length
string.length

// Test with regex
regex.test(string) // true/false
```

---

## 🚀 Implementation Order Recommendation

1. **Phase 1:** DOM Selection (10 min)
2. **Phase 2:** Validation functions (20 min)
3. **Phase 3:** Error display (20 min)
4. **Phase 4:** Form validation (30 min)
5. **Phase 5:** Form submission (15 min)
6. **Phase 7:** Initialization (5 min) - Test basic flow
7. **Phase 6:** Real-time validation (25 min) - Test live feedback
8. **Phase 8:** Toast notifications (30 min) - Test success message

**Total estimated time: 155 minutes (~2.5 hours)**

---

## ❓ Stuck? Debugging Steps

1. **Open Browser DevTools:** Press F12 or right-click → Inspect
2. **Check Console:** Click "Console" tab for error messages
3. **Log values:** Add `console.log()` before your code
4. **Check HTML:** Verify element IDs match exactly
5. **Test function:** Open Console and type: `validateForm()` → See if errors show
6. **Check CSS classes:** Inspect element to see if classes are added

---

## 📞 Common Error Solutions

| Error | Solution |
|-------|----------|
| "Cannot read property of null" | Element not found. Check ID in HTML matches your code |
| "event.preventDefault is not a function" | Use `event` not `this`. Make sure it's the event parameter |
| "regex.test is not a function" | You created regex incorrectly. Use `/pattern/` not `"pattern"` |
| "classList is not defined" | Use `element.classList.add()` not `element.class.add()` |
| Toast doesn't disappear | Check `removeToastAfterDelay()` is being called in `showToast()` |

---

## ✅ Final Checklist Before Submission

- [ ] All form fields validate correctly
- [ ] Error messages display inline under fields
- [ ] Success toast shows after valid submission
- [ ] Form resets after submission
- [ ] Real-time validation works (errors clear as you type)
- [ ] All accessibility attributes work (screen reader tests)
- [ ] Keyboard navigation works (Tab through all fields)
- [ ] Responsive on mobile/tablet/desktop
- [ ] No console errors
- [ ] Hover states visible on buttons
- [ ] Focus states visible on all inputs

---

Good luck! You've got this! 🎉
