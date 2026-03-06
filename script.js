const elements = document.querySelectorAll('.fade-in, .slide-up, .zoom');

function reveal() {
  const trigger = window.innerHeight - 100;

  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < trigger) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', reveal);
reveal();
