// Theme Management
let isDarkTheme = false;

function toggleTheme() {
    isDarkTheme = !isDarkTheme;
    const body = document.body;
    const toggleButton = document.querySelector('.theme-toggle .toggle-text');
    
    if (isDarkTheme) {
        body.classList.add('dark-theme');
        toggleButton.textContent = '☀️';
    } else {
        body.classList.remove('dark-theme');
        toggleButton.textContent = '🌙';
    }
    
    // Add animation effect
    const card = document.querySelector('.card');
    card.style.transform = 'scale(0.95)';
    setTimeout(() => {
        card.style.transform = '';
    }, 150);
}

// Color Customization
function changeAccentColor(color) {
    document.documentElement.style.setProperty('--accent-color', color);
    
    // Add visual feedback
    const avatar = document.querySelector('.avatar');
    avatar.style.transform = 'scale(1.1)';
    setTimeout(() => {
        avatar.style.transform = '';
    }, 200);
}

// Modal Management
function showMessage(message) {
    const modal = document.getElementById('message-modal');
    const modalMessage = document.getElementById('modal-message');
    
    modalMessage.textContent = message;
    modal.style.display = 'block';
    
    // Add entrance animation
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.animation = 'modalSlideIn 0.3s ease-out';
}

function closeModal() {
    const modal = document.getElementById('message-modal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('message-modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Interactive Card Effects
document.addEventListener('DOMContentLoaded', function() {
    const card = document.querySelector('.card');
    
    // Add mouse move effect for 3D tilt
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    // Reset transform on mouse leave
    card.addEventListener('mouseleave', function() {
        card.style.transform = '';
    });
    
    // Add click ripple effect
    card.addEventListener('click', function(e) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = (e.clientX - card.offsetLeft) + 'px';
        ripple.style.top = (e.clientY - card.offsetTop) + 'px';
        ripple.style.width = ripple.style.height = '20px';
        ripple.style.pointerEvents = 'none';
        
        card.style.position = 'relative';
        card.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
    
    // Add floating icons interaction
    const floatingIcons = document.querySelectorAll('.floating-icon');
    floatingIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(10deg)';
            this.style.opacity = '1';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.opacity = '0.7';
        });
    });
    
    // Add typing effect to passion text
    const passionText = document.querySelector('.passion-text');
    const originalText = passionText.textContent;
    passionText.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            passionText.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 30);
        }
    };
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
});

// Add ripple animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Toggle theme with 'T' key
    if (e.key.toLowerCase() === 't') {
        toggleTheme();
    }
    
    // Close modal with Escape key
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Add loading animation
window.addEventListener('load', function() {
    const card = document.querySelector('.card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.8s ease-out';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
});

// Add scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe animated elements
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.info-item, .passion-section, .interactive-section');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}); 