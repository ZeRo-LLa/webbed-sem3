document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.querySelector(".header_menu");
    const nav = document.getElementById("nav-links");

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });
});
