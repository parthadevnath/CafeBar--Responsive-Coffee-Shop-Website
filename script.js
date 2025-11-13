
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  toggle.addEventListener('click', () => menu.classList.toggle('show'));

  
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', () => menu.classList.remove('show'));
  });

  
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
});
<script>
  document.getElementById("year").textContent = new Date().getFullYear();
</script>