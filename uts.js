

const main = document.querySelector('main');
if (main && document.querySelectorAll('main section').length > 0) {
  const navLinks = document.querySelectorAll('nav a[href^="#"]:not(.dropbutton)');
  const sections = document.querySelectorAll('main section');

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        e.preventDefault();
        sections.forEach(sec => sec.style.display = 'none');
        targetSection.style.display = 'block';
        document.querySelectorAll('.dropdown-content').forEach(menu => menu.classList.remove('show'));
      }
    });
  });

  sections.forEach(sec => (sec.style.display = 'none'));
  document.getElementById('home').style.display = 'block';
}


// Navigasi antar section
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      e.preventDefault();
      // Sembunyikan semua section
      sections.forEach(sec => sec.style.display = 'none');
      // Tampilkan section yang diklik
      targetSection.style.display = 'block';
      // Tutup dropdown (jika terbuka)
      document.querySelectorAll('.dropdown-content').forEach(menu => menu.classList.remove('show'));
    }
  });
});

// Tampilkan hanya HOME saat awal load
sections.forEach(sec => (sec.style.display = 'none'));
document.getElementById('home').style.display = 'block';


// ============================
// DROPDOWN (KLIK)
// ============================
document.querySelectorAll('.dropbutton').forEach(button => {
  button.addEventListener('click', e => {
    e.preventDefault();
    const dropdown = button.nextElementSibling;
    dropdown.classList.toggle('show');
  });
});

document.addEventListener('click', e => {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown-content').forEach(menu => menu.classList.remove('show'));
  }
});


// ============================
// JAM REALTIME
// ============================
function updateClock() {
  const clock = document.getElementById('clock');
  if (clock) {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('id-ID');
  }
}
setInterval(updateClock, 1000);
updateClock();


// ============================
// FORM HANDLING
// ============================
const regForm = document.getElementById('regForm');
const contactForm = document.getElementById('contactForm');

if (regForm) {
  regForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Terima kasih telah bergabung dengan Tangan Harapan! Kami akan segera menghubungi Anda.');
  });
}

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Pesan Anda telah terkirim ke Tangan Harapan. Terima kasih!');
  });
}
