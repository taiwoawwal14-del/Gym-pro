function goToDashboard() {

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const passwordPattern =
    /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  // Validation
  if (
    firstName == "" ||
    lastName == "" ||
    email == "" ||
    password == ""
  ) {
    alert("Please fill in all fields.");
    return;
  }

  else if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  else if (!passwordPattern.test(password)) {
    alert(
      "Password must be at least 8 characters long and contain both letters and numbers."
    );
    return;
  }

  // Save user data
  const userData = {
    firstName,
    lastName,
    email,
    password
  };

  localStorage.setItem(
    "userData",
    JSON.stringify(userData)
  );

  // Save login status
  localStorage.setItem("registered", "true");

  // Go to dashboard
  window.location.href = "dashboard.html";
}