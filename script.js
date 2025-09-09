let latitude, longitude;

function showLogin() {
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}

function showRegister() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");
}

function register() {
  const username = document.getElementById("newUsername").value;
  const password = document.getElementById("newPassword").value;

  if (username && password) {
    localStorage.setItem(username, password);
    alert("Account created! You can now login.");
    showLogin();
  } else {
    alert("Please fill both fields.");
  }
}

function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const storedPass = localStorage.getItem(username);

  if (storedPass && storedPass === password) {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("welcome").classList.remove("hidden");
    document.getElementById("userDisplay").innerText = username;
  } else {
    alert("Invalid credentials. Try again or create an account.");
  }
}

function logout() {
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}

function forgotPassword() {
  const username = prompt("Enter your username:");
  if (username) {
    const storedPass = localStorage.getItem(username);
    if (storedPass) {
      alert("Your password is: " + storedPass);
    } else {
      alert("No account found with that username.");
    }
  }
}

function getLocation() {
  const locationDiv = document.getElementById("location");

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        latitude = position.coords.latitude;
        longitude = position.coords.longitude;

        locationDiv.innerHTML = `Latitude: ${latitude}<br>Longitude: ${longitude}`;
        document.getElementById("mapBtn").disabled = false;
      },
      (error) => {
        locationDiv.innerHTML = `Error: ${error.message}`;
      }
    );
  } else {
    locationDiv.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function openMap() {
  if (latitude && longitude) {
    const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
    window.open(url, "_blank");
  }
}