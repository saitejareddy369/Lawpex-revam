// gold hover popup
const popup = document.getElementById('popup');
if (popup) {
  document.querySelectorAll('.popup-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      popup.style.opacity = 1;
      popup.style.transform = 'translate(-50%, 0)';
    });
    btn.addEventListener('mouseleave', () => {
      popup.style.opacity = 0;
      popup.style.transform = 'translate(-50%, -20px)';
    });
  });
}

// mega menu logic
const megaParent = document.querySelector('.has-mega');
if (megaParent) {
  const megaToggle = document.querySelector('.mega-toggle');
  const megaMenu = document.querySelector('.mega-menu');

  megaToggle.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    megaParent.classList.toggle('open');
  });

  megaMenu.addEventListener('click', (e) => e.stopPropagation());

  document.addEventListener('click', (e) => {
    if (!megaParent.contains(e.target)) megaParent.classList.remove('open');
  });

  megaMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      megaParent.classList.remove('open');
      setTimeout(() => {
        window.location.href = link.getAttribute('href');
      }, 50);
    });
  });
}
