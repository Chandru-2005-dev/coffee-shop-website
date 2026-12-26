const navMenu = document.querySelector('.nav-menu');
const openButton = document.getElementById('menu-open-button');
const closeButton = document.getElementById('menu-close-button');

openButton.addEventListener('click', () => navMenu.classList.add('open'));
closeButton.addEventListener('click', () => navMenu.classList.remove('open'));

// link click pannadhum menu close aagum
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// Form demo: message innum engayum anuppapadaadhu
const form = document.querySelector('.contact-form');
form.addEventListener('submit', event => {
    event.preventDefault();
    form.querySelector('.form-note').textContent = 'Demo form: message innum anuppapadala.';
});