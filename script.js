document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navUl = document.querySelector('nav ul');
    const navLinks = document.querySelectorAll('nav ul li a');

    // Toggle Mobile Menu
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        navUl.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navUl.classList.remove('active');
        });
    });

    // Close menu when clicking outside of nav
    document.addEventListener('click', (e) => {
        if (!navUl.contains(e.target) && !hamburger.contains(e.target)) {
            navUl.classList.remove('active');
        }
    });
});
