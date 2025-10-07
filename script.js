// Early 2000s JavaScript - Retro and Interactive!

document.addEventListener('DOMContentLoaded', function() {
    // Visitor counter animation
    animateCounter();
    
    // Smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Add interactive effects
    initInteractiveEffects();
    
    // Matrix-style rain effect
    createMatrixRain();
    
    // Button click effects
    initButtonEffects();
    
    // Form validation with 2000s style alerts
    initFormValidation();
});

// Animate visitor counter
function animateCounter() {
    const counter = document.getElementById('counter');
    let count = 1;
    const targetCount = Math.floor(Math.random() * 999999) + 1000000;
    
    const increment = () => {
        if (count < targetCount) {
            count += Math.floor(Math.random() * 100) + 1;
            counter.textContent = count.toString().padStart(7, '0');
            setTimeout(increment, 50);
        }
    };
    
    setTimeout(increment, 1000);
}

// Smooth scrolling for navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Interactive effects
function initInteractiveEffects() {
    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 255, 255, 0.6)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 10px 30px rgba(0, 255, 255, 0.2)';
        });
    });
    
    // Add click effects to service items
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.background = 'linear-gradient(90deg, rgba(255, 0, 128, 0.3), rgba(255, 140, 0, 0.3))';
            this.style.transform = 'translateX(20px) scale(1.02)';
            
            setTimeout(() => {
                this.style.background = 'linear-gradient(90deg, rgba(255, 0, 128, 0.1), rgba(255, 140, 0, 0.1))';
                this.style.transform = 'translateX(10px) scale(1)';
            }, 200);
        });
    });
}

// Matrix-style rain effect
function createMatrixRain() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-1';
    canvas.style.opacity = '0.1';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const characters = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ffff';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = characters[Math.floor(Math.random() * characters.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 50);
    
    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Button click effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Add click sound effect (visual feedback)
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });
    
    // Add CSS for ripple animation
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
}

// Form validation with 2000s style
function initFormValidation() {
    const form = document.querySelector('.contact-form');
    const inputs = document.querySelectorAll('.form-input, .form-textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ff0080';
            this.style.boxShadow = '0 0 20px rgba(255, 0, 128, 0.5)';
        });
        
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#00ffff';
                this.style.boxShadow = 'none';
            }
        });
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            showAlert('Please fill in all fields!', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showAlert('Please enter a valid email address!', 'error');
            return;
        }
        
        showAlert('Message sent successfully! Welcome to the future!', 'success');
        this.reset();
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show alert with 2000s style
function showAlert(message, type) {
    const alert = document.createElement('div');
    alert.style.position = 'fixed';
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.padding = '20px 30px';
    alert.style.borderRadius = '10px';
    alert.style.fontFamily = 'Orbitron, monospace';
    alert.style.fontWeight = '700';
    alert.style.fontSize = '1.1rem';
    alert.style.zIndex = '10000';
    alert.style.maxWidth = '400px';
    alert.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
    alert.style.animation = 'slideIn 0.5s ease-out';
    
    if (type === 'success') {
        alert.style.background = 'linear-gradient(45deg, #40e0d0, #00ffff)';
        alert.style.color = '#000';
        alert.style.border = '3px solid #00ffff';
    } else {
        alert.style.background = 'linear-gradient(45deg, #ff0080, #ff8c00)';
        alert.style.color = '#fff';
        alert.style.border = '3px solid #ff0080';
    }
    
    alert.textContent = message;
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.style.animation = 'slideOut 0.5s ease-in';
        setTimeout(() => {
            alert.remove();
        }, 500);
    }, 3000);
    
    // Add CSS for slide animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Add keyboard shortcuts (classic 2000s feature)
document.addEventListener('keydown', function(e) {
    // Konami code for special effect
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    window.konamiIndex = window.konamiIndex || 0;
    
    if (e.keyCode === konamiCode[window.konamiIndex]) {
        window.konamiIndex++;
        if (window.konamiIndex === konamiCode.length) {
            activateSpecialMode();
            window.konamiIndex = 0;
        }
    } else {
        window.konamiIndex = 0;
    }
});

// Special mode activation
function activateSpecialMode() {
    document.body.style.animation = 'rainbow 2s infinite';
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    showAlert('CHEAT CODE ACTIVATED! Welcome to the secret mode!', 'success');
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 10000);
}

// Add mouse trail effect
let mouseTrail = [];
document.addEventListener('mousemove', function(e) {
    const trail = document.createElement('div');
    trail.style.position = 'fixed';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    trail.style.width = '6px';
    trail.style.height = '6px';
    trail.style.background = '#00ffff';
    trail.style.borderRadius = '50%';
    trail.style.pointerEvents = 'none';
    trail.style.zIndex = '9999';
    trail.style.opacity = '0.8';
    trail.style.animation = 'fadeOut 1s ease-out forwards';
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.remove();
    }, 1000);
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            to {
                opacity: 0;
                transform: scale(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// Add random glitch effects
setInterval(() => {
    if (Math.random() < 0.1) { // 10% chance every interval
        const elements = document.querySelectorAll('h1, h2, h3');
        const randomElement = elements[Math.floor(Math.random() * elements.length)];
        
        if (randomElement) {
            randomElement.style.transform = 'translateX(' + (Math.random() - 0.5) * 10 + 'px)';
            randomElement.style.color = Math.random() < 0.5 ? '#ff0080' : '#00ffff';
            
            setTimeout(() => {
                randomElement.style.transform = 'translateX(0)';
                randomElement.style.color = '';
            }, 100);
        }
    }
}, 2000);
