const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.page-section');

function openPage(targetId) {
  sections.forEach((sec) => sec.classList.remove('active'));
  navButtons.forEach((btn) => btn.classList.remove('active'));

  const targetSection = document.getElementById(targetId);
  const targetBtn = document.querySelector(`.nav-btn[data-target="${targetId}"]`);

  if (targetSection) targetSection.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => openPage(btn.dataset.target));
});

function filterProjects(status, btnEl) {
  document.querySelectorAll('#projectFilterBar .filter-btn').forEach((b) => b.classList.remove('active'));
  btnEl.classList.add('active');

  document.querySelectorAll('.project-item').forEach((item) => {
    item.style.display = (status === 'all' || item.dataset.status === status) ? 'block' : 'none';
  });
}

function filterBlog(category, btnEl) {
  document.querySelectorAll('#blogFilterBar .filter-btn').forEach((b) => b.classList.remove('active'));
  btnEl.classList.add('active');

  document.querySelectorAll('.blog-item').forEach((item) => {
    item.style.display = (category === 'all' || item.dataset.category === category) ? 'flex' : 'none';
  });
}

function openBlogModal(articleId) {
  const source = document.getElementById(articleId);
  const modal = document.getElementById('blogModal');
  const inner = document.getElementById('blogModalInner');
  if (source && modal && inner) {
    inner.innerHTML = source.innerHTML;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeBlogModal() {
  const modal = document.getElementById('blogModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function handleFeedback(e) {
  e.preventDefault();
  alert('Terima kasih atas saran dan kritikmu! (Hubungkan ke Formspree/Web3Forms agar masuk ke emailmu)');
  e.target.reset();
}

function handleContact(e) {
  e.preventDefault();
  alert('Pesan terkirim! (Hubungkan ke Formspree/Web3Forms agar masuk ke emailmu)');
  e.target.reset();
}

// Toggle Hamburger Menu untuk HP / Tablet
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Otomatis tutup menu setelah salah satu halaman dipilih
  navButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Tutup menu jika pengguna mengklik di luar area navbar
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Popup Zoom Gambar Sertifikat
function openCertModal(imgSrc, title) {
  const modal = document.getElementById('certModal');
  const img = document.getElementById('certModalImg');
  const heading = document.getElementById('certModalTitle');
  if (modal && img && heading) {
    img.src = imgSrc;
    heading.textContent = title;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCertModal() {
  const modal = document.getElementById('certModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}