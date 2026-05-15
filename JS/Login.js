// Get the form and inputs
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

// Get the error message spots
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const generalError = document.getElementById("generalError");

// Regex patterns
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // valid email format


form.addEventListener("submit", function (e) {

  // Stop the page from reloading
  e.preventDefault();

  // Clear all old error messages
  emailError.textContent = "";
  passwordError.textContent = "";
  generalError.textContent = "";

  // Assume everything is valid until we find a problem
  let isValid = true;


  // Check email
  if (email.value.trim() === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!emailRegex.test(email.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }


  // Check password
  if (password.value === "") {
    passwordError.textContent = "Password is required.";
    isValid = false;
  }


  // If the fields are filled correctly, check against the saved account
  if (isValid) {

    // Read the saved account from localStorage (created during sign up)
    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    // Compare what the user typed with what was saved
    if (email.value.trim() === savedEmail && password.value === savedPassword) {

      // Correct — go to the dashboard
      window.location.href = "dashboard.html";

    } else {

      // Wrong email or password
      generalError.textContent = "Incorrect email or password. Please try again.";

    }
  }

});