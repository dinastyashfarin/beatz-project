
   //carousel
    const slides = document.querySelectorAll('.slide'); // ngambil semua yang di class .slide terus disimpen di list bernama slide
    let current = 0; // mulai dari awal, trus ngelacak

    function showSlide(index) {
     index = (index + slides.length) % slides.length; //bikin slidesnya ngulang abis yang terakhir

    // ngatur siapa yang keliatan siapa yang kaga tergantung index
    slides.forEach((s, i) => {
      if (i === index) {
        s.classList.add('active'); // bikin slides yang ini keliatan
        s.setAttribute('aria-hidden', 'false'); }
      else {
        s.classList.remove('active'); // nyembunyiin slides lain
        s.setAttribute('aria-hidden', 'true');
      }
    });
    current = index; //update indexnya
   
    startAutoRotate();
    }

    let autoRotateInterval = 10000; // 10 detik auto ngubah
    let autoRotateTimer; 

    // ngemulai auto rotate
    function startAutoRotate() {
      clearTimeout(autoRotateTimer);
       autoRotateTimer = setTimeout(() => {
      showSlide(current + 1);
       }, autoRotateInterval);
    }

    // restart fungsi auto rotate tiap slide ngubah gambar
    document.getElementById('nextBtn').addEventListener('click', () => {
      showSlide(current + 1);
    });
    document.getElementById('prevBtn').addEventListener('click', () => {
      showSlide(current - 1);
    });

    // ini beneran mulai
    startAutoRotate();

    //fungsional < >
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') showSlide(current + 1);
      if (e.key === 'ArrowLeft') showSlide(current - 1);
    });

   //animasi
    // kalo mau elemennya ada animasinya kasih class="reveal"
    const revealEls = document.querySelectorAll('.reveal');

    // scroll triggered animation ngertilah
    const observerOptions = {
      root: null, 
      rootMargin: '0px',
      threshold: 0.12 
    };

    // kalo keliatan kedeteksi
    const revealCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');

          // class top-item, biar muncul urut satu satu
    const topChildren = entry.target.querySelectorAll('.top-item');
        if (topChildren.length) {
            topChildren.forEach((child, idx) => {
              setTimeout(() => {
                child.classList.add('show');
              }, idx * 200); //200ms lama munculnya
            });
        }
          // animasiin sekali doang
          observer.unobserve(entry.target);
        }
      });
    };

    // bikin observer biar komputernya ngeliat
    const revealObserver = new IntersectionObserver(revealCallback, observerOptions);
    revealEls.forEach(el => {
      revealObserver.observe(el);
    });
