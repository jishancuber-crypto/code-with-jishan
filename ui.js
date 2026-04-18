window.addEventListener("load", function () {
  let authDiv = document.querySelector(".auth");
  let isLoggedIn = localStorage.getItem("loggedIn");

  if (isLoggedIn === "true") {
    authDiv.innerHTML = `
      <span style="color:white; margin-right:10px;">
        ${localStorage.getItem("userEmail")}
      </span>
      <a href="#" onclick="logout()">Logout</a>
    `;
  }
});