(function(){
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav){
    toggle.addEventListener('click', ()=>{
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Active nav item based on data-page
  const pageKey = document.body.dataset.page;
  const links = document.querySelectorAll('#site-nav a[data-key]');
  links.forEach(a=>{
    if(a.dataset.key === pageKey){
      a.setAttribute('aria-current','page');
    }
  });

  // Footer year
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Prevent demo form submission
  const form = document.querySelector('form.form');
  if (form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Demo only. Replace with your form handler.');
    });
  }
})();
