// open and close the menu on mobile
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", menu.classList.contains("open"));
});

// no backend, so just show a message
document.getElementById("join-form").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("msg").textContent = "Thanks! (demo form, nothing is saved)";
});
