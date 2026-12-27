const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
}));
const form = document.getElementById('contactForm');
const toast = document.getElementById('toast');
form.addEventListener('submit', event => {
    event.preventDefault();
    toast.classList.add('show');
    form.reset();
    window.setTimeout(() => toast.classList.remove('show'), 3500);
});


