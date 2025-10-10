document.addEventListener('DOMContentLoaded', () => {
  const burgers = document.querySelectorAll('.navbar-burger');
  burgers.forEach(el => {
    el.addEventListener('click', () => {
      const target = el.dataset.target;
      const menu = document.getElementById(target);
      el.classList.toggle('is-active');
      menu.classList.toggle('is-active');
    });
  });
});
