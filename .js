window.addEventListener('load', () => {
    console.log("Sitio Nukak cargado correctamente.");

    // Loader Logic
    const loader = document.getElementById('loader');
    if (loader) {
        // Wait for animation to finish
        setTimeout(() => {
            loader.classList.add('loaded');
        }, 2000); // 2 seconds delay
    }

    // Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Animación solo una vez
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));

    // Parallax Effect for Selva Section
    const selvaSection = document.querySelector('.selva-section');
    if (selvaSection) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.pageYOffset;
            const sectionOffset = selvaSection.offsetTop;
            const windowHeight = window.innerHeight;

            // Only calculate parallax if the section is in view or approaching view
            if (scrollPosition + windowHeight > sectionOffset) {
                // Adjust speed value (0.5) to control parallax intensity
                const yPos = (scrollPosition - sectionOffset) * 0.5;
                // We use background-position-y to move the background
                // Creating a slight movement effect
                selvaSection.style.backgroundPosition = `center ${yPos}px`;
            }
        });
    }

    const scrollBtn = document.getElementById('scrollBtn');
    const mapSection = document.getElementById('mapa');

    if (scrollBtn && mapSection) {
        scrollBtn.addEventListener('click', () => {
            mapSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    const mapContainer = document.getElementById('mapContainer');
    if (mapContainer) {
        mapContainer.addEventListener('click', () => {
            mapContainer.classList.toggle('zoomed');
        });
    }
});
