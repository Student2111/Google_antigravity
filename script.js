document.addEventListener('DOMContentLoaded', () => {
    // Select all elements to be revealed
    const reveals = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.progress');

    // 1. Scroll Reveal Animation
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% is visible
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(element => {
        revealObserver.observe(element);
    });

    // 2. Skill Bar Animation
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        // Set initial width to 0 via JS (or reliance on CSS if set there)
        // actually we will handle the transition in CSS
        skillObserver.observe(bar);
    });
});
