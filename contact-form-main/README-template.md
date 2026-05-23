# Contact Form Practice Notes

This exercise focused on building the JavaScript behavior for a contact form and its toast notifications.

## What I worked on

- Selected DOM elements for the form, inputs, radios, and checkbox.
- Built validation helpers like `isEmpty()`, `isValidEmail()`, and `isQueryTypeSelected()`.
- Implemented `showError()`, `clearError()`, and `clearAllErrors()`.
- Completed `validateForm()` with required field, email, radio group, message, and consent checks.
- Finished `handleSubmit()` so the form validates, shows a success toast, and resets on success.
- Built the toast system in `toast.js`, including toast creation, success/error display, delayed removal, and initialization.
- Added real-time validation for text fields, email, radio buttons, and consent.

## Process

I worked through the form one function at a time instead of trying to finish the whole file at once. That made it easier to understand what each helper function expected, especially the difference between passing a DOM element, a field id string, and an input value.

The trickiest parts were:

- handling `queryType` as a radio group instead of a single input
- understanding when to use `.value` vs `.checked`
- fixing event listener structure and closing braces correctly
- connecting `toast.js` and `form.js` while using regular browser scripts

## Skills Developed

- DOM selection with `querySelector`, `querySelectorAll`, and `getElementById`
- form validation logic with `if`, `else if`, and boolean checks
- working with `NodeList` and `forEach()`
- handling events like `input`, `change`, and `submit`
- using helper functions to avoid repeating logic
- debugging scope, syntax, and linter warnings
- reading existing HTML structure to make JavaScript decisions

## Expected Behavior

Users should be able to:

- fill in the first name, last name, email, query type, message, and consent fields
- get immediate feedback while typing or changing fields
- see error messages when a required field is empty
- see an error message if the email format is invalid
- see a query type error if no radio option is selected
- see a consent error if the checkbox is left unchecked
- submit the form only when all validations pass
- receive a success toast after a valid submission
- see the form reset after a successful submission

From the implemented logic, the expected behavior is:

- errors are cleared before each full validation
- each field is validated with the rule that matches its input type
- radio buttons are handled as a group, not as a single text field
- the checkbox is validated through its checked state
- toast notifications appear for successful submission and disappear automatically after a short delay

## Key Takeaway

This project helped reinforce that front-end JavaScript is not only about writing code that works, but also about understanding the structure of the HTML, the flow of events, and how small helper functions connect together.
