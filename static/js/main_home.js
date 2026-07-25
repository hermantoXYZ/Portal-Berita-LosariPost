document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelector('.slides');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (slides && prevBtn && nextBtn) {
        const scrollAmount = slides.clientWidth;

        // Fungsi scroll ke kanan
        const scrollNext = () => {
            slides.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        };

        // Fungsi scroll ke kiri
        const scrollPrev = () => {
            slides.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        };

        // Tombol manual
        nextBtn.addEventListener('click', scrollNext);
        prevBtn.addEventListener('click', scrollPrev);

        // Scroll otomatis setiap 5 detik (5000 ms)
        setInterval(scrollNext, 4000);
    }

    // ——— Mobile Search Toggle ———
    const mobileSearchToggle = document.getElementById('mobile-search-toggle');
    const mobileSearchBar    = document.getElementById('mobile-search-bar');
    const mobileSearchClose  = document.getElementById('mobile-search-close');
    const mobileSearchInput  = document.getElementById('mobile-search-input');

    if (mobileSearchToggle && mobileSearchBar) {
        // Buka/tutup saat ikon search diklik
        mobileSearchToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = mobileSearchBar.classList.toggle('active');
            if (isActive && mobileSearchInput) {
                mobileSearchInput.focus();
            }
        });

        // Tutup saat tombol × diklik
        if (mobileSearchClose) {
            mobileSearchClose.addEventListener('click', () => {
                mobileSearchBar.classList.remove('active');
            });
        }

        // Tutup saat klik di luar area search bar
        document.addEventListener('click', (e) => {
            if (
                !mobileSearchBar.contains(e.target) &&
                !mobileSearchToggle.contains(e.target)
            ) {
                mobileSearchBar.classList.remove('active');
            }
        });
    }
});
