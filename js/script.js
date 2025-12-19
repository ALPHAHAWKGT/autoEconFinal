//
// script.js
// Global site features: Smooth scrolling, scroll fade-ins, and navbar/footer logic.
//

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 2. Scroll Fade-In Animation
    const faders = document.querySelectorAll('.fade-in-up');

    const appearOptions = {
        threshold: 0,
        rootMargin: "0px 0px -100px 0px" // Start fade-in 100px before reaching viewport bottom
    };

    const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            }
            entry.target.classList.add('active');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. News Panel Toggle (Used on market.html)
    const newsToggleBtn = document.querySelector('.toggle-news');
    const newsContent = document.querySelector('.news-content');

    if (newsToggleBtn && newsContent) {
        newsToggleBtn.addEventListener('click', () => {
            newsContent.classList.toggle('open');
            newsToggleBtn.textContent = newsContent.classList.contains('open') 
                ? 'News Feed (Click to Collapse)' 
                : 'News Feed (Click to Toggle)';
        });
    }

    // 4. Parallax Mobile Fix
    // Disable background-attachment: fixed on smaller screens to prevent jank/bugs
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.parallax-section').forEach(section => {
            section.style.backgroundAttachment = 'scroll';
        });
    }
});