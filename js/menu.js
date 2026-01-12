document.addEventListener("DOMContentLoaded", function () {
  window.toggleMenu = function () {
    const nav = document.getElementById("nav-menu");
    const burger = document.querySelector(".hamburger");

    if (!nav || !burger) {
      console.error("Navigation or hamburger not found");
      return;
    }

    nav.classList.toggle("open");
    burger.classList.toggle("active");
  };
});
