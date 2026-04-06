/* ComwithLea — Scripts */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Navbar scroll --- */
    const nav = document.getElementById('nav');
    const onScroll = () => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* --- Mobile menu toggle --- */
    const toggle = document.querySelector('.nav__toggle');
    const links = document.querySelector('.nav__links');

    toggle.addEventListener('click', () => {
        const open = links.classList.toggle('nav__links--open');
        toggle.setAttribute('aria-expanded', open);
    });

    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('nav__links--open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });

    /* --- Scroll reveal --- */
    const reveals = document.querySelectorAll(
        '.service-card, .about__grid, .portfolio__item, .result-card, .testimonial-card, .contact__grid'
    );

    reveals.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal--visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(el => observer.observe(el));

    /* --- Smooth anchor scroll (fallback for older browsers) --- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* --- Contact form (placeholder handler) --- */
    const form = document.querySelector('.contact__form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('.btn');
            btn.textContent = 'Message envoyé ✓';
            btn.style.background = '#C9A96E';
            btn.style.borderColor = '#C9A96E';
            setTimeout(() => {
                btn.textContent = 'Envoyer le message';
                btn.style.background = '';
                btn.style.borderColor = '';
                form.reset();
            }, 3000);
        });
    }
});
