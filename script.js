/* ── Animate skill bars on load ── */
window.addEventListener('DOMContentLoaded', () => {
  // Staggered bar animation
  const fills = document.querySelectorAll('.sk-fill');
  fills.forEach((fill, i) => {
    const w = fill.dataset.w;
    setTimeout(() => {
      fill.style.width = w + '%';
    }, 300 + i * 120);
  });

  // Fade-in sections
  const sections = document.querySelectorAll('.ms, .side-block, .sidebar-top');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = `opacity 0.55s ease ${i * 0.07}s, transform 0.55s ease ${i * 0.07}s`;
    obs.observe(el);
  });

  document.addEventListener('animationstart', () => {}, { once: true });
});

// Make sections visible on scroll
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
  document.head.appendChild(style);
});

/* ── Download PDF ── */
document.getElementById('downloadBtn').addEventListener('click', () => {
  const btn    = document.getElementById('downloadBtn');
  const label  = document.getElementById('btnLabel');
  const cvDoc  = document.getElementById('cvDoc');

  label.textContent        = 'Generating…';
  btn.style.pointerEvents  = 'none';
  btn.style.opacity        = '0.7';

  const scrollY = window.scrollY;
  window.scrollTo(0, 0);

  const options = {
    margin: 0,
    filename: 'Resume_Andrey_Paez_Henao.pdf',
    image: { type: 'jpeg', quality: 1 },
    html2canvas: {
      scale:        3,
      useCORS:      true,
      logging:      false,
      scrollX:      0,
      scrollY:      0,
      windowWidth:  cvDoc.scrollWidth,
      windowHeight: cvDoc.scrollHeight,
      width:        cvDoc.scrollWidth,
      height:       cvDoc.scrollHeight,
    },
    jsPDF: {
      unit:        'px',
      format:      [cvDoc.scrollWidth, cvDoc.scrollHeight],
      orientation: 'portrait',
      hotfixes:    ['px_scaling'],
    },
    pagebreak: { mode: ['avoid-all'] }
  };

  html2pdf()
    .set(options)
    .from(cvDoc)
    .save()
    .then(() => {
      window.scrollTo(0, scrollY);
      label.textContent       = '✓ Downloaded!';
      btn.style.pointerEvents = '';
      btn.style.opacity       = '';
      setTimeout(() => {
        label.textContent = 'Download Resume';
      }, 2500);
    })
    .catch((err) => {
      console.error(err);
      window.scrollTo(0, scrollY);
      label.textContent       = 'Error — try again';
      btn.style.pointerEvents = '';
      btn.style.opacity       = '';
      setTimeout(() => {
        label.textContent = 'Download Resume';
      }, 3000);
    });
});