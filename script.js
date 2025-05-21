const toggleButton = document.getElementById('toggle-button');
const navLinks = document.getElementById('nav-links');

// Alternar visibilidad del menú hamburguesa
toggleButton.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Asegurar que el menú se restaure al agrandar la ventana
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    navLinks.classList.remove('active');
  }
});