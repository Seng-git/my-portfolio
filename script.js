// Create animated particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const section = entry.target;
            
            // About section animations
            if (section.classList.contains('about')) {
                animateAboutSection(section);
            }
            
            // Hobbies section animations
            if (section.classList.contains('hobbies')) {
                animateHobbiesSection(section);
            }
            
            // Contact section animations
            if (section.classList.contains('contact')) {
                animateContactSection(section);
            }
        }
    });
}, observerOptions);

// Animation functions for different sections
function animateAboutSection(section) {
    const h2 = section.querySelector('h2');
    const p = section.querySelector('p');
    h2.style.animation = 'slideInLeft 0.8s ease forwards';
    p.style.animation = 'slideInRight 0.8s ease forwards 0.3s';
}

function animateHobbiesSection(section) {
    const cards = section.querySelectorAll('.hobby-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.animation = 'fadeInUp 0.8s ease forwards';
        }, index * 200);
    });
}

// Remove old animation functions for deleted sections

function animateContactSection(section) {
    const links = section.querySelectorAll('.contact-link');
    links.forEach((link, index) => {
        setTimeout(() => {
            link.style.animation = 'fadeInUp 0.8s ease forwards';
        }, index * 200);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create background particles
    createParticles();
    
    // Start observing all sections for scroll animations
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => observer.observe(section));
});

// Enhanced smooth scroll for better performance
document.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > 10) {
        e.preventDefault();
        window.scrollBy({
            top: e.deltaY * 2,
            behavior: 'smooth'
        });
    }
}, { passive: false });

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    const sections = document.querySelectorAll('.section');
    let currentSection = 0;
    
    // Find current section based on scroll position
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = index;
        }
    });
    
    // Navigate with arrow keys
    if (e.key === 'ArrowDown' && currentSection < sections.length - 1) {
        e.preventDefault();
        sections[currentSection + 1].scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' && currentSection > 0) {
        e.preventDefault();
        sections[currentSection - 1].scrollIntoView({ behavior: 'smooth' });
    }
});

// Add window resize handler for responsive particles
window.addEventListener('resize', () => {
    const particlesContainer = document.getElementById('particles');
    // Clear existing particles
    particlesContainer.innerHTML = '';
    // Recreate particles with new dimensions
    createParticles();
});

// Add loading animation
window.addEventListener('load', () => {
    // Add a subtle fade-in effect to the entire page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});