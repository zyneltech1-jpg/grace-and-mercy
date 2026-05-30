/* ===================================================
   GRACE & MERCY DELIVERANCE MINISTRY — script.js
   =================================================== */

/* ===== NAVBAR: Transparent → Solid on Scroll ===== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});


/* ===== MOBILE MENU: Open / Close ===== */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu   = document.getElementById('mobileMenu');
const mobileClose  = document.getElementById('mobileClose');

hamburgerBtn.addEventListener('click', () => {
  mobileMenu.classList.add('open');
});

mobileClose.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
});

// Called inline on each mobile nav link via onclick="closeMobile()"
function closeMobile() {
  mobileMenu.classList.remove('open');
}


/* ===== SCROLL REVEAL ANIMATION ===== */
// Elements with class "reveal" fade + slide up when they enter the viewport
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // animate once only
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));


/* ===== GIVE: Amount Selector ===== */
// Highlights the selected giving amount button
function selectAmount(el) {
  document.querySelectorAll('.amount-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  el.classList.add('active');
}


/* ===== PRAYER FORM: Submit & Show Success ===== */
function submitPrayer() {
  const name    = document.getElementById('prayerName').value.trim();
  const request = document.getElementById('prayerRequest').value.trim();

  if (!request) {
    alert('Please share your prayer request before submitting.');
    return;
  }

  // Hide the form, show the success message
  document.getElementById('prayerFormWrap').style.display = 'none';
  document.getElementById('prayerSuccess').style.display  = 'block';

  // Optional: log for debugging (remove in production)
  console.log('Prayer request submitted:', { name, request });
}


/* ===== ACTIVE NAV LINK HIGHLIGHT on Scroll ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    link.style.fontWeight =
      link.getAttribute('href') === '#' + current ? '700' : '';
  });
});