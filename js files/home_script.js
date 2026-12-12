function toggleMenu() {
  const mobileLinks = document.getElementById("mobileLinks");
  const btnMenu = document.querySelector(".menu-btn");
  if (mobileLinks) {
    if (mobileLinks.classList.contains("open")) {
      btnMenu.textContent = "☰"
    } else {
      btnMenu.textContent = "✖"
    }
    mobileLinks.classList.toggle("open");
  }
}
