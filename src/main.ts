function getElement<T extends HTMLElement>(id: string, type: new () => T): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) throw new Error(`Missing element: #${id}`);
  return element;
}

const signup = getElement("signup", HTMLElement);
const form = getElement("signup-form", HTMLFormElement);
const emailInput = getElement("email", HTMLInputElement);
const emailError = getElement("email-error", HTMLElement);
const success = getElement("success", HTMLElement);
const successTitle = getElement("success-title", HTMLElement);
const successEmail = getElement("success-email", HTMLElement);
const dismissButton = getElement("dismiss", HTMLButtonElement);

// novalidate only turns off the browser's own messages; validity still works.
function getEmailError({ validity }: HTMLInputElement): string {
  if (validity.valueMissing) return "Email address required";
  if (!validity.valid) return "Valid email required";
  return "";
}

function showEmailError(message: string): void {
  emailError.textContent = message;
  if (message) emailInput.setAttribute("aria-invalid", "true");
  else emailInput.removeAttribute("aria-invalid");
}

function handleSubmit(event: SubmitEvent): void {
  event.preventDefault();

  const error = getEmailError(emailInput);
  showEmailError(error);
  if (error) {
    emailInput.focus();
    return;
  }

  const { email } = Object.fromEntries(new FormData(form));
  successEmail.textContent = String(email);
  signup.hidden = true;
  success.hidden = false;
  successTitle.focus(); // the submit button is gone, so move focus to the message
}

// After a failed submit, the error goes away as soon as the email is valid.
function handleInput(): void {
  if (emailInput.hasAttribute("aria-invalid") && !getEmailError(emailInput)) {
    showEmailError("");
  }
}

function handleDismiss(): void {
  form.reset();
  success.hidden = true;
  signup.hidden = false;
  emailInput.focus();
}

form.addEventListener("submit", handleSubmit);
emailInput.addEventListener("input", handleInput);
dismissButton.addEventListener("click", handleDismiss);
