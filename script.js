document.addEventListener('DOMContentLoaded', () => {
  const menuToggleButtons = document.querySelectorAll('.menu-toggle');
const navs = document.querySelectorAll('.nav');

  
  menuToggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const header = btn.closest('.site-header');
      const nav = header.querySelector('#site-nav');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
      btn.classList.toggle('active');
    });
  });

 
  const currentPage = document.body.getAttribute('data-page'); 
  if (currentPage) {
    document.querySelectorAll('.nav-link').forEach(a => {
      const href = a.getAttribute('href') || '';
      if (href.includes(currentPage)) {
        a.classList.add('active');     
      } else {
        a.classList.remove('active');
      }
    });
  }

  
  const year = new Date().getFullYear();
  document.querySelectorAll('#year, #year-2, #year-3, #year-4').forEach(el => {
    if (el) el.textContent = year;
  });


  window.handleForm = function(ev) {
    ev.preventDefault();
    const form = ev.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      alert('Please fill all fields.');
      return false;
    }
    alert('Thanks, ' + name + '! Your message was received (demo).');
    form.reset();
    return false;
  };
});
