(function () {
    "use strict";

    const initializeApp = () => {
        initializeIcons();
        initializeAOS();
        initializeNavbar();
        initializeStatsCounter();
        initializeBackToTopButton();
        initializeHeroSlider();
        initializeFAQ();
    };

    /**
     * Initializes Lucide icons.
     */
    const initializeIcons = () => {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    };

    /**
     * Initializes AOS (Animate On Scroll).
     */
    const initializeAOS = () => {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 600,
                easing: 'ease-in-out',
                once: true,
            });
        }
    };

    const initializeNavbar = () => {
        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const currentPage = window.location.pathname.split("/").pop() || 'index.html';

        // Active link highlighting
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });

        // Mobile menu toggle
        if (mobileMenuButton && mobileMenu) {
            mobileMenuButton.addEventListener('click', (e) => {
                e.stopPropagation();
                mobileMenu.classList.toggle('open');
                mobileMenuButton.classList.toggle('is-active');
            });
        }
    };

    /**
     * Initializes Hero Slider if exists.
     */
    const initializeHeroSlider = () => {
        const slider = document.querySelector('.hero-slider');
        if (!slider) return;

        const slides = slider.querySelectorAll('.hero-slide');
        const prevBtn = document.querySelector('.hero-slider-btn.prev-btn');
        const nextBtn = document.querySelector('.hero-slider-btn.next-btn');
        let currentIndex = 0;

        const goToSlide = (index) => {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            slider.style.transform = `translateX(-${index * 100}%)`;
            currentIndex = index;
        };

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
            prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
        }

        // Auto-play
        setInterval(() => goToSlide(currentIndex + 1), 8000);
    };

    /**
     * Initializes the animated statistics counter.
     */
    const initializeStatsCounter = () => {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                const statNumbers = statsSection.querySelectorAll('.stat-number');
                statNumbers.forEach(num => {
                    if (!num.classList.contains('animated')) {
                        animateStat(num);
                        num.classList.add('animated');
                    }
                });
                observer.unobserve(statsSection);
            }
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    };

    /**
     * Animates a single statistic number from 0 to its goal.
     * @param {HTMLElement} element - The element containing the stat number.
     */
    const animateStat = (element) => {
        const goal = +element.dataset.goal;
        const duration = 2000;
        let startTimestamp = null;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentCount = Math.floor(progress * goal);
            element.innerText = currentCount.toLocaleString('en-US');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.innerText = goal.toLocaleString('en-US');
            }
        };
        window.requestAnimationFrame(step);
    };

    /**
     * Manages the visibility and functionality of the "Back to Top" button.
     */
    const initializeBackToTopButton = () => {
        const backToTopButton = document.getElementById('back-to-top');
        if (!backToTopButton) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopButton.style.display = 'flex';
            } else {
                backToTopButton.style.display = 'none';
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    };

    /**
     * Handles the preloader fade-out effect.
     */
    const handlePreloader = () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('hidden');
        }
    };

    // --- App Initialization ---
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeApp);
    } else {
        initializeApp();
    }

    window.addEventListener('load', handlePreloader);

})();