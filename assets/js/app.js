// Main Application Entry Point
// Initializes all modules and handles global events

(function() {
    'use strict';

    window.App = {
        initialized: false,

        init: function() {
            if (this.initialized) return;
            
            console.log('LibraryFlow Application Initializing...');
            
            // Initialize AOS animations
            this.initAOS();
            
            // Initialize Swiper sliders
            this.initSwiper();
            
            // Initialize Bootstrap components
            this.initBootstrap();
            
            // Load page-specific content
            this.loadPageContent();
            
            // Setup global event listeners
            this.setupGlobalListeners();
            
            this.initialized = true;
            console.log('LibraryFlow Application Ready');
        },

        initAOS: function() {
            if (typeof AOS !== 'undefined') {
                AOS.init({
                    duration: 800,
                    once: true,
                    offset: 100,
                    disable: window.innerWidth < 768
                });
            }
        },

        initSwiper: function() {
            // Featured Books Swiper
            const featuredSwiper = document.querySelector('.featured-swiper');
            if (featuredSwiper && typeof Swiper !== 'undefined') {
                new Swiper('.featured-swiper', {
                    slidesPerView: 1,
                    spaceBetween: 20,
                    loop: true,
                    autoplay: { delay: 4000, disableOnInteraction: false },
                    pagination: { el: '.swiper-pagination', clickable: true },
                    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                    breakpoints: {
                        640: { slidesPerView: 2 },
                        768: { slidesPerView: 3 },
                        1024: { slidesPerView: 4 }
                    }
                });
            }

            // Testimonials Swiper
            const testimonialsSwiper = document.querySelector('.testimonials-swiper');
            if (testimonialsSwiper && typeof Swiper !== 'undefined') {
                new Swiper('.testimonials-swiper', {
                    slidesPerView: 1,
                    spaceBetween: 30,
                    loop: true,
                    autoplay: { delay: 5000, disableOnInteraction: false },
                    pagination: { el: '.swiper-pagination', clickable: true },
                    breakpoints: {
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 }
                    }
                });
            }
        },

        initBootstrap: function() {
            // Initialize tooltips
            const tooltips = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
            tooltips.map(t => new bootstrap.Tooltip(t));
            
            // Initialize popovers
            const popovers = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
            popovers.map(p => new bootstrap.Popover(p));
        },

        loadPageContent: function() {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            
            if (currentPage === 'index.html' || currentPage === '') {
                this.loadHomePageStats();
            }
            
            // Initialize counters
            this.initCounters();
        },

        loadHomePageStats: function() {
            const stats = DataManager.getDashboardStats();
            
            const studentCount = document.getElementById('total-students-count');
            const bookCount = document.getElementById('total-books-count');
            const borrowedCount = document.getElementById('borrowed-count');
            
            if (studentCount) Utils.animateCounter(studentCount, stats.totalStudents);
            if (bookCount) Utils.animateCounter(bookCount, stats.totalBooks);
            if (borrowedCount) Utils.animateCounter(borrowedCount, stats.borrowedBooks);
        },

        initCounters: function() {
            const counters = document.querySelectorAll('.counter');
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'));
                if (target && !isNaN(target)) {
                    Utils.animateCounter(counter, target);
                }
            });
        },

        setupGlobalListeners: function() {
            // Handle escape key for modals
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    const openModal = document.querySelector('.modal.show');
                    if (openModal) {
                        const modal = bootstrap.Modal.getInstance(openModal);
                        if (modal) modal.hide();
                    }
                }
            });

            // Handle smooth scrolling for anchor links
            document.addEventListener('click', (e) => {
                const link = e.target.closest('a[href^="#"]');
                if (link && link.hash && link.hash !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(link.hash);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        }
    };

    // Initialize app
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => App.init());
    } else {
        App.init();
    }
})();