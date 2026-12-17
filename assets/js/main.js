(function () {
  'use strict';

  // Mobile menu
  var menuButton = document.getElementById('menu-button');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  // Privacy and terms modals. Esc is handled by the native dialog element.
  document.querySelectorAll('button[data-opens]').forEach(function (button) {
    var dialog = document.getElementById(button.dataset.opens);

    button.addEventListener('click', function () {
      dialog.showModal();
      dialog.scrollTop = 0;
      document.documentElement.classList.add('modal-open');
    });

    dialog.addEventListener('close', function () {
      document.documentElement.classList.remove('modal-open');
    });

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog || event.target.closest('button[data-close]')) {
        dialog.close();
      }
    });
  });

  // Copyright year
  var year = document.getElementById('year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
