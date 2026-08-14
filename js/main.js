// SD39 DFL — shared site behavior
document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Mark active nav link based on current page
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a[data-page]').forEach(function (a) {
    if (a.getAttribute('data-page') === path) a.classList.add('active');
  });

  // Scroll reveal. Elements are visible plain HTML/CSS by default.
  // Only here, at runtime, do we opt eligible elements into a
  // hide-then-fade-in treatment — and only for elements confirmed to
  // start off-screen, so there's never a state where content depends
  // on a callback firing correctly to become visible.
  if ('IntersectionObserver' in window) {
    var revealEls = document.querySelectorAll('.reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      var offscreenBelow = rect.top >= window.innerHeight;
      if (offscreenBelow) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(14px)';
        io.observe(el);
        // Safety net: guarantee visibility even if the observer
        // never reports intersection for some reason.
        setTimeout(function () {
          el.style.opacity = '1';
          el.style.transform = 'none';
        }, 4000);
      }
    });
  }

  // Donate tier selection (donate page)
  var tierCards = document.querySelectorAll('.tier-card');
  var customInput = document.getElementById('custom-amount');
  if (tierCards.length) {
    tierCards.forEach(function (card) {
      card.addEventListener('click', function () {
        tierCards.forEach(function (c) { c.classList.remove('selected'); });
        card.classList.add('selected');
        if (customInput) customInput.value = '';
      });
    });
    if (customInput) {
      customInput.addEventListener('input', function () {
        tierCards.forEach(function (c) { c.classList.remove('selected'); });
      });
    }
  }

  // Simple client-side form handling (prototype only — no backend wired up)
  document.querySelectorAll('form[data-prototype-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-success');
      if (msg) {
        msg.style.display = 'block';
        form.reset();
        if (tierCards.length) tierCards.forEach(function (c) { c.classList.remove('selected'); });
        msg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
});
