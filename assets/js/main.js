(function() {
    'use strict';

    const navToggle = document.getElementById('navToggle');
    const navDrawer = document.getElementById('navDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerOverlay = document.getElementById('drawerOverlay');

    function openDrawer() {
        navDrawer.classList.add('open');
        drawerOverlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        navDrawer.classList.remove('open');
        drawerOverlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    if (navToggle) {
        navToggle.addEventListener('click', openDrawer);
    }

    if (drawerClose) {
        drawerClose.addEventListener('click', closeDrawer);
    }

    if (drawerOverlay) {
        drawerOverlay.addEventListener('click', closeDrawer);
    }

    const drawerLinks = navDrawer ? navDrawer.querySelectorAll('a[href^="#"]') : [];
    drawerLinks.forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (header) {
            if (currentScroll > 50) {
                header.style.background = 'rgba(26, 26, 26, 0.98)';
            } else {
                header.style.background = 'rgba(26, 26, 26, 0.95)';
            }
        }
        
        lastScroll = currentScroll;
    }, { passive: true });

    const parentsWithReveals = document.querySelectorAll('.menu-grid, .waterfront-list, .reviews-grid, .hours-list');
    parentsWithReveals.forEach(parent => {
        const reveals = parent.querySelectorAll('.reveal');
        reveals.forEach((el, i) => {
            el.style.transitionDelay = `${i * 0.08}s`;
        });
    });

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

})();