// === LANDING.JS ===

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('surveyCarousel');
  const leftBtn = document.querySelector('.left-btn');
  const rightBtn = document.querySelector('.right-btn');
  const paginationItems = document.querySelectorAll('.pagination span');

  const cardWidth = 280; // kira-kira lebar 1 kartu + gap
  let currentPage = 0;
  const totalPages = paginationItems.length;

  // === Fungsi update pagination ===
  const updatePagination = () => {
    paginationItems.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentPage);
    });

    // Ubah opacity tombol jika di ujung
    leftBtn.style.opacity = currentPage === 0 ? '0.4' : '1';
    rightBtn.style.opacity = currentPage === totalPages - 1 ? '0.4' : '1';
  };

  // === Fungsi scroll ke halaman tertentu ===
  const scrollToPage = (pageIndex) => {
    const scrollAmount = pageIndex * cardWidth * 3; // misal 3 kartu per tampilan
    carousel.scrollTo({
      left: scrollAmount,
      behavior: 'smooth'
    });
    currentPage = pageIndex;
    updatePagination();
  };

  // === Klik tombol kanan ===
  rightBtn.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
      scrollToPage(currentPage + 1);
    }
  });

  // === Klik tombol kiri ===
  leftBtn.addEventListener('click', () => {
    if (currentPage > 0) {
      scrollToPage(currentPage - 1);
    }
  });

  // === Klik pagination manual ===
  paginationItems.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      scrollToPage(index);
    });
  });

  // === Sinkronisasi pagination saat discroll manual ===
  carousel.addEventListener('scroll', () => {
    const scrollPos = carousel.scrollLeft;
    const newPage = Math.round(scrollPos / (cardWidth * 3));
    if (newPage !== currentPage) {
      currentPage = newPage;
      updatePagination();
    }
  });

  // === Inisialisasi awal ===
  updatePagination();

  // === SMOOTH SCROLL UNTUK NAV ITEM ===
  const navLinks = document.querySelectorAll('.nav-item');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
