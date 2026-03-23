document.addEventListener("DOMContentLoaded", () => {

    const users = [
      { username: "admin", password: "1234", name: "Admin", favoriteGame: "GTA V", role: "admin" },
      { username: "user", password: "abcd", name: "Player", favoriteGame: "Minecraft", role: "user" }
    ];
  
    const loginBtn = document.getElementById("loginBtn");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const errorText = document.querySelector(".error");
  
    if (loginBtn) {
      loginBtn.addEventListener("click", () => {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        const foundUser = users.find(u => u.username === username && u.password === password);
  
        if (foundUser) {
          sessionStorage.setItem("user", JSON.stringify(foundUser));
          window.location.href = "profile.html";
        } else {
          errorText.textContent = "Hibás felhasználónév vagy jelszó!";
          errorText.style.color = "red";
        }
      });
    }
  
    const protectedPages = ["profile.html", "tips.html"];
    const currentPage = window.location.pathname.split("/").pop();
    const storedUser = JSON.parse(sessionStorage.getItem("user"));
  
    if (protectedPages.includes(currentPage) && !storedUser) {
      window.location.href = "login.html";
    }
  
    if (currentPage === "profile.html" && storedUser) {
      document.getElementById("name").textContent = storedUser.name;
      document.getElementById("game").textContent = storedUser.favoriteGame;
    }
  
    const logoutBtns = document.querySelectorAll("#logoutBtn");
    logoutBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        sessionStorage.clear();
        window.location.href = "index.html";
      });
    });
  
    const navLogin = document.getElementById("navLogin");
    const navProfile = document.getElementById("navProfile");
    const navTips = document.getElementById("navTips");
    const navLogout = document.getElementById("navLogout");
  
    if (storedUser) {
      if(navLogin) navLogin.style.display = "none";
      if(navProfile) navProfile.style.display = "inline";
      if(navTips) navTips.style.display = "inline";
      if(navLogout) navLogout.style.display = "inline";
    } else {
      if(navLogin) navLogin.style.display = "inline";
      if(navProfile) navProfile.style.display = "none";
      if(navTips) navTips.style.display = "none";
      if(navLogout) navLogout.style.display = "none";
    }
  
  });
  