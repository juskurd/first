console.log('Сторінка завантажена');
const menuLinks = document.querySelectorAll('.menu a');

menuLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    menuLinks.forEach(function (item) {
      item.classList.remove('active');
    });
    link.classList.add('active');
  });
});