document.documentElement.classList.add('js');
const menu = document.getElementById('menu');
const links = document.querySelector('.links');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', links.classList.toggle('open'));
});
links.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', false);
});

// Keep only one FAQ open at a time
const faqs = document.querySelectorAll('details');
faqs.forEach(item => item.addEventListener('toggle', () => {
  if (item.open) faqs.forEach(other => { if (other !== item) other.open = false; });
}));

// Contact form opens the visitor's email app
document.getElementById('form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const message = document.getElementById('message').value;
  location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('Enquiry from ' + name) + '&body=' + encodeURIComponent(message);
});

document.getElementById('year').textContent = new Date().getFullYear();
