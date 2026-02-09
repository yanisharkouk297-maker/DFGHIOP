// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navbar = document.querySelector('.navbar');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navbar.classList.toggle('active');
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.navbar a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });

    // Sticky Search & Header offset
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // === MENU LOGIC ===

    // 1. Quantity Management
    // Define globally or attach to window so onclick in HTML works
    window.updateQty = function (btn, change) {
        const card = btn.closest('.menu-item-card');
        const display = card.querySelector('.qty-val');

        let currentQty = parseInt(display.textContent);
        let newQty = currentQty + change;

        if (newQty < 0) newQty = 0;

        // Update DOM
        display.textContent = newQty;

        // Update active style
        if (newQty > 0) {
            card.style.borderColor = 'var(--color-primary)';
            card.style.backgroundColor = '#1a1a1a';
        } else {
            card.style.borderColor = '#222';
            card.style.backgroundColor = '#141414';
        }

        // Animation for feedback
        const activeBtn = change > 0 ? card.querySelector('.plus') : card.querySelector('.minus');
        activeBtn.style.transform = 'scale(0.9)';
        setTimeout(() => activeBtn.style.transform = 'scale(1)', 100);
    };

    // 2. Search Functionality
    const searchInput = document.getElementById('menuSearch');
    const menuItems = document.querySelectorAll('.menu-item-card');
    const categories = document.querySelectorAll('.menu-category-wrapper');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();

            menuItems.forEach(item => {
                const title = item.querySelector('h4').textContent.toLowerCase();
                const desc = item.querySelector('p')?.textContent.toLowerCase() || '';

                if (title.includes(term) || desc.includes(term)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });

            // Hide empty categories
            categories.forEach(cat => {
                // Check if any items are visible in this category
                const allItems = cat.querySelectorAll('.menu-item-card');
                let hasVisible = false;
                allItems.forEach(i => {
                    if (i.style.display !== 'none') hasVisible = true;
                });

                if (hasVisible) {
                    cat.style.display = 'block';
                } else {
                    cat.style.display = 'none';
                }
            });
        });
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
});
