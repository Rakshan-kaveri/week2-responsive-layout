// show or hide the top menu
const btn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

btn.addEventListener("click", function () {
  menu.classList.toggle("open");
  btn.setAttribute("aria-expanded", menu.classList.contains("open"));
});
