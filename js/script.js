document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const navArea = document.querySelector('.nav-area');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-area .button');

  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 28);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const closeMenu = () => { navArea.classList.remove('open'); toggle.classList.remove('active'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Abrir menu'); document.body.classList.remove('menu-open'); };
  toggle.addEventListener('click', () => {
    const isOpen = navArea.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', isOpen);
  });
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  window.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  const observer = new IntersectionObserver((entries) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

  const status = document.getElementById('store-status');
  const statusDot = document.getElementById('status-dot');
  function updateStoreStatus() {
    const now = new Date();
    const day = now.getDay();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const opening = 7 * 60 + 30;
    const closing = day === 0 ? 19 * 60 + 50 : 21 * 60 + 50;
    const isOpen = minutes >= opening && minutes <= closing;
    status.textContent = isOpen ? 'Aberto hoje' : 'Fechado no momento';
    statusDot.classList.toggle('closed', !isOpen);
  }
  updateStoreStatus();
  setInterval(updateStoreStatus, 60000);

  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  const validators = {
    name: value => value.trim().length >= 3 ? '' : 'Informe seu nome.',
    email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Informe um e-mail válido.',
    phone: value => value.replace(/\D/g, '').length >= 10 ? '' : 'Informe um telefone válido.',
    message: value => value.trim().length >= 10 ? '' : 'Escreva uma mensagem com pelo menos 10 caracteres.'
  };
  function showError(field, error) { const input = form.elements[field]; document.getElementById(`${field}-error`).textContent = error; input.classList.toggle('invalid', Boolean(error)); return !error; }
  Object.keys(validators).forEach(field => form.elements[field].addEventListener('input', () => showError(field, validators[field](form.elements[field].value))));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const valid = Object.keys(validators).every(field => showError(field, validators[field](form.elements[field].value)));
    success.textContent = valid ? 'Mensagem preenchida com sucesso!' : '';
    if (valid) { form.reset(); }
    // Integre aqui o serviço de formulário ou backend quando estiver disponível.
  });
});
