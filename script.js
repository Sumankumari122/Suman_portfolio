// Accordion toggle functionality
const navLinks = document.querySelectorAll('.nav-link');
const accordions = document.querySelectorAll('.accordion-content');

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('data-target');
    accordions.forEach(acc => {
      if(acc.parentElement.id === targetId){
        acc.classList.toggle('open');
      } else {
        acc.classList.remove('open');
      }
    });
    // Scroll to section
    document.getElementById(targetId).scrollIntoView({behavior:'smooth'});
  });
});
