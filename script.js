const registrationGate = document.querySelector("#registration-gate");
const siteContent = document.querySelector("#site-content");
const registrationForm = document.querySelector("#registration-form");
const nameInput = document.querySelector("#user-name");
const ageInput = document.querySelector("#user-age");
const phoneInput = document.querySelector("#user-phone");
const formMessage = document.querySelector("#form-message");
const nameError = document.querySelector("#name-error");
const ageError = document.querySelector("#age-error");
const phoneError = document.querySelector("#phone-error");
const logoutButton = document.querySelector("#logout-button");

const SESSION_KEYS = ["userName", "userAge", "userPhone", "loggedIn"];

function showSite() {
  registrationGate.classList.add("is-hidden");
  siteContent.removeAttribute("aria-hidden");
  siteContent.removeAttribute("inert");
  document.querySelector(".site-header a").focus({ preventScroll: true });
}

function showRegistration() {
  registrationGate.classList.remove("is-hidden");
  siteContent.setAttribute("aria-hidden", "true");
  siteContent.setAttribute("inert", "");
  nameInput.focus({ preventScroll: true });
}

function clearSession() {
  SESSION_KEYS.forEach((key) => localStorage.removeItem(key));
}

function isValidPhone(phone) {
  return /^\+?[0-9() -]{7,20}$/.test(phone) && phone.replace(/\D/g, "").length >= 7;
}

function restoreSession() {
  const savedName = localStorage.getItem("userName");
  const savedAge = localStorage.getItem("userAge");
  const savedPhone = localStorage.getItem("userPhone");
  const age = Number(savedAge);
  const hasValidSession =
    localStorage.getItem("loggedIn") === "true" &&
    savedName !== null &&
    savedName.trim() !== "" &&
    savedAge !== null &&
    Number.isInteger(age) &&
    age >= 18 &&
    savedPhone !== null &&
    isValidPhone(savedPhone);

  if (hasValidSession) {
    showSite();
    return;
  }

  clearSession();
  showRegistration();
}

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.hidden = true;
  formMessage.textContent = "";

  const name = nameInput.value.trim();
  const ageValue = ageInput.value.trim();
  const age = Number(ageValue);
  const phone = phoneInput.value.trim();
  const validName = name !== "";
  const validAge = ageValue !== "" && Number.isInteger(age) && age >= 0;
  const underage = validAge && age < 18;
  const validPhone = isValidPhone(phone);

  nameError.textContent = "Ingresa tu nombre completo.";
  ageError.textContent = validAge
    ? "Debes tener 18 años o más para acceder."
    : "Ingresa una edad válida en años.";
  phoneError.textContent = "Ingresa un teléfono válido (mínimo 7 dígitos).";

  nameInput.classList.toggle("is-invalid", !validName);
  ageInput.classList.toggle("is-invalid", !validAge || underage);
  phoneInput.classList.toggle("is-invalid", !validPhone);

  if (underage) {
    formMessage.textContent = "No tienes permitido acceder: debes tener 18 años o más.";
    formMessage.hidden = false;
  }

  if (!validName || !validAge || !validPhone || underage) {
    return;
  }

  localStorage.setItem("userName", name);
  localStorage.setItem("userAge", String(age));
  localStorage.setItem("userPhone", phone);
  localStorage.setItem("loggedIn", "true");
  showSite();
});

logoutButton.addEventListener("click", () => {
  clearSession();
  registrationForm.reset();
  nameInput.classList.remove("is-invalid");
  ageInput.classList.remove("is-invalid");
  phoneInput.classList.remove("is-invalid");
  formMessage.hidden = true;
  formMessage.textContent = "";
  showRegistration();
});

restoreSession();
