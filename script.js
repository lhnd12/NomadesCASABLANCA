document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.main-header');
    const menuTrigger = document.querySelector('.menu-trigger');
    const navOverlay = document.querySelector('.nav-overlay');
    const navLinks = document.querySelectorAll('.nav-item');

    // 1. Toggle Menu
    const toggleMenu = () => {
        document.body.classList.toggle('menu-open'); // For burger icon animation
        navOverlay.classList.toggle('active');
    };

    menuTrigger.addEventListener('click', toggleMenu);

    // 2. Close Menu when clicking any link (for Responsive)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navOverlay.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 3. Header Scroll Effect (Luxury UI touch)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 5, 5, 0.95)';
            header.style.padding = '1.2rem 0';
        } else {
            header.style.background = 'transparent';
            header.style.padding = '2rem 0';
        }
    });
});

// Add to your existing window scroll listener or create a new one
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.menu-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.8s ease-out";
    observer.observe(card);
});

// Add this inside your DOMContentLoaded block
const cocktailItems = document.querySelectorAll('.cocktail-item');

const revealCocktails = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Delay each item for a "staggered" appearance
            setTimeout(() => {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateX(0)";
            }, index * 150); 
        }
    });
}, { threshold: 0.2 });

cocktailItems.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateX(-20px)";
    item.style.transition = "all 0.6s ease-out";
    revealCocktails.observe(item);
});

window.addEventListener('scroll', () => {
    const smallImg = document.querySelector('.small img');
    const scrollValue = window.scrollY;
    
    // Subtle parallax effect on the small image
    if (smallImg) {
        smallImg.style.transform = `translateY(${scrollValue * 0.05}px) scale(1.1)`;
    }
});

const resForm = document.getElementById('res-form');

resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.querySelector('.btn-submit');
    
    // Luxury Feedback
    btn.textContent = "Processing...";
    btn.style.opacity = "0.7";
    
    setTimeout(() => {
        btn.textContent = "Reservation Requested";
        btn.style.background = "#fff";
        btn.style.opacity = "1";
        resForm.reset();
    }, 2000);
});

const socialLinks = document.querySelectorAll('.social-link');

socialLinks.forEach(link => {
    link.addEventListener('mousemove', (e) => {
        const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = link;
        const x = e.pageX - offsetLeft - offsetWidth / 2;
        const y = e.pageY - offsetTop - offsetHeight / 2;
        
        // Follow cursor slightly
        link.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    link.addEventListener('mouseleave', () => {
        link.style.transform = `translate(0, 0)`;
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.2
    };

    const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.story-row').forEach((row, index) => {
        row.style.opacity = "0";
        row.style.transform = "translateY(100px)";
        row.style.transition = `all 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.2}s`;
        storyObserver.observe(row);
    });
});

const vaultGrid = document.querySelector('.vault-grid');

if (vaultGrid) {
    vaultGrid.addEventListener('wheel', (evt) => {
        evt.preventDefault();
        vaultGrid.scrollLeft += evt.deltaY;
    });
}