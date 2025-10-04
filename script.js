function animateCounter(id, start, end, duration) {
  let obj = document.getElementById(id);
  let range = end - start;
  let stepTime = Math.abs(Math.floor(duration / range));
  let current = start;
  let increment = end > start ? 1000000 : -1000000;
  let timer = setInterval(function () {
    current += increment;
    if (
      (increment > 0 && current >= end) ||
      (increment < 0 && current <= end)
    ) {
      current = end;
      clearInterval(timer);
    }
    obj.textContent = current.toLocaleString();
  }, stepTime);
}

function toggleMenu() {
  document.getElementById('nav-links').classList.toggle('show');
}

const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  faders.forEach((fader) => {
    const rect = fader.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      fader.classList.add('visible');
    }
  });
});

window.addEventListener('scroll', function () {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

window.onload = function () {
  animateCounter('counter', 0, 1000000000, 2000);
};
