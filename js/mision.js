(function () {
  // ========================
  // MENÚ RESPONSIVO
  // ========================
  const listElements = document.querySelectorAll('.menu__item--show');
  const list = document.querySelector('.menu__links');
  const menu = document.querySelector('.menu__hamburguer');

  function toggleSubMenu(element) {
    const subMenu = element.children[1];
    let height = 0;
    element.classList.toggle('menu__item--active');

    if (subMenu.clientHeight === 0) {
      height = subMenu.scrollHeight;
    }

    subMenu.style.height = `${height}px`;
  }const downloadBtn = document.querySelector('.btn-download');

  downloadBtn.addEventListener('click', function () {
    const originalText = this.innerHTML;
    this.innerHTML = '<span class="spinner"></span> Descargando…';

    setTimeout(() => {
      this.innerHTML = originalText;
    }, 1500); // duración del mensaje en milisegundos
  });})
