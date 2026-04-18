function signup() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if (!email || !pass) {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem(email, pass);

  alert("Signup Successful!");
  window.location.href = "login.html";
}


// LOGIN
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if (!email || !pass) {
    alert("Fill all fields");
    return;
  }

  let storedPass = localStorage.getItem(email);

  if (storedPass === pass) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("userEmail", email);

    alert("Login Successful!");
    window.location.href = "main-dashboard.html";
  } else {
    alert("Wrong Email or Password");
  }
}


// LOGOUT
function logout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("userEmail");

  window.location.href = "main-dashboard.html";
}


// MENU TOGGLE
function toggleMenu(element) {
  let items = element.nextElementSibling;

  items.style.display =
    items.style.display === "block" ? "none" : "block";
}


// SIDEBAR TOGGLE (mobile)
function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("active");
}