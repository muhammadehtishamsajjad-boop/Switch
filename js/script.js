document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
var navToggle = document.getElementById('navToggle');
var header = document.getElementById('header');
if (navToggle) {
  navToggle.addEventListener('click', function () {
    var isOpen = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.querySelectorAll('.nav a, .header-actions a').forEach(function (link) {
    link.addEventListener('click', function () {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Form handling (front-end only — no backend wired up yet)
function handleSubmit(formId, statusEl) {
  var form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var input = form.querySelector('input[type="email"]');
    var email = input ? input.value.trim() : '';
    if (!email) return;

    if (statusEl) {
      statusEl.textContent = "Thanks! We'll be in touch at " + email + ".";
    } else {
      alert("Thanks! We'll be in touch at " + email + ".");
    }
    form.reset();
  });
}

handleSubmit('heroForm', null);
handleSubmit('ctaForm', document.getElementById('formStatus'));
