const header = document.querySelector('header'), burger = document.getElementById('burger');
const setMenu = open => { header.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => setMenu(!header.classList.contains('open'));
header.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 10), { passive: true });

// Slider
const slides = [...document.querySelectorAll('.slide')], dots = document.querySelector('.dots');
let current = 0, timer;
function show(n) {
  current = n;
  slides.forEach((s, i) => s.classList.toggle('on', i === n));
  [...dots.children].forEach((d, i) => d.classList.toggle('on', i === n));
}
function play() {
  clearInterval(timer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    timer = setInterval(() => show((current + 1) % slides.length), 7000);
}
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Banner ' + (i + 1));
  b.onclick = () => { show(i); play(); };
  dots.append(b);
});
show(0); play();

// Fade-in
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
