// Advanced Animations for Electronic Cards Platform
// Developer: Murtaza (@hd34)

// Initialize advanced animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAdvancedAnimations();
    createParticleSystem();
    initScrollAnimations();
    initInteractiveElements();
    initLoadingAnimations();
});

// Initialize all advanced animations
function initAdvancedAnimations() {
    // Add floating particles background
    createFloatingParticles();
    
    // Add morphing background
    createMorphingBackground();
    
    // Add interactive cursor effects
    initCursorEffects();
    
    // Add page transition effects
    initPageTransitions();
    
    // Add form field animations
    enhanceFormAnimations();
    
    // Add button ripple effects
    addRippleEffects();
    
    // Add typing animation for hero text
    initTypingAnimation();
    
    // Add counter animations
    initCounterAnimations();
}

// Create floating particles background
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'floating-particles';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    // Create multiple particles
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 20 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }
    
    document.body.appendChild(particleContainer);
}

// Create morphing background
function createMorphingBackground() {
    const morphContainer = document.createElement('div');
    morphContainer.className = 'morphing-background';
    morphContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -2;
        background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
        background-size: 400% 400%;
        animation: morphingGradient 15s ease infinite;
    `;
    
    document.body.appendChild(morphContainer);
}

// Initialize cursor effects
function initCursorEffects() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(102, 126, 234, 0.8);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease;
        transform: translate(-50%, -50%);
        backdrop-filter: blur(5px);
        border: 2px solid rgba(255, 255, 255, 0.3);
    `;
    
    const cursorTrail = document.createElement('div');
    cursorTrail.className = 'cursor-trail';
    cursorTrail.style.cssText = `
        position: fixed;
        width: 40px;
        height: 40px;
        background: rgba(102, 126, 234, 0.2);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transition: all 0.3s ease;
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(cursor);
    document.body.appendChild(cursorTrail);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorTrail.style.left = e.clientX + 'px';
            cursorTrail.style.top = e.clientY + 'px';
        }, 100);
    });
    
    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('button, a, input, select, .card-preview');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.background = 'rgba(255, 215, 0, 0.8)';
            cursorTrail.style.transform = 'translate(-50%, -50%) scale(1.2)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = 'rgba(102, 126, 234, 0.8)';
            cursorTrail.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// Initialize page transitions
function initPageTransitions() {
    // Add page load animation
    const pageLoader = document.createElement('div');
    pageLoader.className = 'page-loader';
    pageLoader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea, #764ba2);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        animation: pageLoaderFade 2s ease-in-out forwards;
    `;
    
    const loaderIcon = document.createElement('div');
    loaderIcon.innerHTML = '📱';
    loaderIcon.style.cssText = `
        font-size: 4rem;
        margin-bottom: 20px;
        animation: loaderSpin 2s ease-in-out infinite;
    `;
    
    const loaderText = document.createElement('div');
    loaderText.innerHTML = 'أسطورة الشرائح الإلكترونية';
    loaderText.style.cssText = `
        color: white;
        font-size: 1.5rem;
        font-weight: 700;
        animation: loaderPulse 1.5s ease-in-out infinite;
    `;
    
    pageLoader.appendChild(loaderIcon);
    pageLoader.appendChild(loaderText);
    document.body.appendChild(pageLoader);
    
    // Remove loader after animation
    setTimeout(() => {
        pageLoader.remove();
    }, 2000);
}

// Enhance form animations
function enhanceFormAnimations() {
    const formInputs = document.querySelectorAll('.form-input, .form-select');
    
    formInputs.forEach(input => {
        // Add focus animations
        input.addEventListener('focus', () => {
            input.style.transform = 'translateY(-2px) scale(1.02)';
            input.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.3)';
            
            // Add label animation
            const label = input.previousElementSibling;
            if (label && label.classList.contains('form-label')) {
                label.style.transform = 'translateY(-5px)';
                label.style.color = '#667eea';
            }
        });
        
        input.addEventListener('blur', () => {
            input.style.transform = 'translateY(0) scale(1)';
            input.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            
            // Reset label animation
            const label = input.previousElementSibling;
            if (label && label.classList.contains('form-label')) {
                label.style.transform = 'translateY(0)';
                label.style.color = '';
            }
        });
        
        // Add typing animation
        input.addEventListener('input', () => {
            input.style.animation = 'inputPulse 0.3s ease';
            setTimeout(() => {
                input.style.animation = '';
            }, 300);
        });
    });
}

// Add ripple effects to buttons
function addRippleEffects() {
    const buttons = document.querySelectorAll('button, .contact-link');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.6);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Initialize typing animation for hero text
function initTypingAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const originalText = heroTitle.textContent;
    heroTitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Add blinking cursor
            const cursor = document.createElement('span');
            cursor.innerHTML = '|';
            cursor.style.cssText = `
                animation: blink 1s infinite;
                color: #FFD700;
            `;
            heroTitle.appendChild(cursor);
        }
    };
    
    setTimeout(typeWriter, 1000);
}

// Initialize counter animations
function initCounterAnimations() {
    // Add animated counters for features
    const features = document.querySelectorAll('.feature');
    features.forEach((feature, index) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add counter animation
                    const counter = document.createElement('div');
                    counter.className = 'feature-counter';
                    counter.style.cssText = `
                        position: absolute;
                        top: -10px;
                        right: -10px;
                        width: 25px;
                        height: 25px;
                        background: linear-gradient(135deg, #FFD700, #FFA500);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 12px;
                        font-weight: bold;
                        color: white;
                        animation: counterPop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                    `;
                    counter.textContent = index + 1;
                    
                    feature.style.position = 'relative';
                    feature.appendChild(counter);
                    
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(feature);
    });
}

// Initialize scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('.card-form-section, .card-preview-section');
    sections.forEach(section => {
        section.classList.add('scroll-animate');
        observer.observe(section);
    });
}

// Initialize interactive elements
function initInteractiveElements() {
    // Add hover effects to form groups
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.addEventListener('mouseenter', () => {
            group.style.transform = 'translateX(5px)';
            group.style.transition = 'all 0.3s ease';
        });
        
        group.addEventListener('mouseleave', () => {
            group.style.transform = 'translateX(0)';
        });
    });
    
    // Add interactive logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            logo.style.animation = 'logoSpin 1s ease-in-out';
            setTimeout(() => {
                logo.style.animation = '';
            }, 1000);
        });
    }
    
    // Add interactive features
    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('click', () => {
            feature.style.animation = 'featureBounce 0.6s ease';
            setTimeout(() => {
                feature.style.animation = '';
            }, 600);
        });
    });
}

// Initialize loading animations
function initLoadingAnimations() {
    // Add staggered animation to form elements
    const formElements = document.querySelectorAll('.form-group, .generate-btn');
    formElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 150 + 500);
    });
}

// Create particle system
function createParticleSystem() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    canvas.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 2;
            this.vy = (Math.random() - 0.5) * 2;
            this.radius = Math.random() * 3 + 1;
            this.alpha = Math.random() * 0.5 + 0.2;
            this.color = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, ${this.alpha})`;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }
    }
    
    // Create particles
    for (let i = 0; i < 100; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const distance = Math.sqrt(
                    Math.pow(particle.x - otherParticle.x, 2) +
                    Math.pow(particle.y - otherParticle.y, 2)
                );
                
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Add dynamic CSS animations
const advancedStyles = document.createElement('style');
advancedStyles.textContent = `
    /* Floating particles animation */
    @keyframes floatParticle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    /* Morphing background */
    @keyframes morphingGradient {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    
    /* Page loader animations */
    @keyframes pageLoaderFade {
        0% { opacity: 1; }
        80% { opacity: 1; }
        100% { opacity: 0; visibility: hidden; }
    }
    
    @keyframes loaderSpin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.2); }
        100% { transform: rotate(360deg) scale(1); }
    }
    
    @keyframes loaderPulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
    
    /* Input animations */
    @keyframes inputPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    /* Ripple effect */
    @keyframes rippleEffect {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    /* Typing cursor blink */
    @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
    
    /* Counter pop animation */
    @keyframes counterPop {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            transform: scale(1.3) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(1) rotate(360deg);
            opacity: 1;
        }
    }
    
    /* Logo spin animation */
    @keyframes logoSpin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.1); }
        100% { transform: rotate(360deg) scale(1); }
    }
    
    /* Feature bounce animation */
    @keyframes featureBounce {
        0%, 100% { transform: translateY(0) scale(1); }
        25% { transform: translateY(-10px) scale(1.05); }
        50% { transform: translateY(-5px) scale(1.02); }
        75% { transform: translateY(-2px) scale(1.01); }
    }
    
    /* Scroll animations */
    .scroll-animate {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .scroll-animate.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    /* Enhanced hover effects */
    .form-group:hover .form-label {
        color: #667eea;
        transform: translateX(-5px);
    }
    
    .feature:hover .feature-icon {
        animation: pulse 0.5s ease;
    }
    
    /* Glowing effects */
    .generate-btn:hover {
        box-shadow: 
            0 10px 30px rgba(102, 126, 234, 0.4),
            0 0 20px rgba(102, 126, 234, 0.3);
    }
    
    .download-btn:hover {
        box-shadow: 
            0 10px 30px rgba(17, 153, 142, 0.4),
            0 0 20px rgba(17, 153, 142, 0.3);
    }
    
    /* Card preview enhancements */
    .card-preview:empty::before {
        animation: pulse 2s ease-in-out infinite;
    }
    
    /* Mobile optimizations */
    @media (max-width: 768px) {
        .floating-particles,
        .morphing-background,
        .custom-cursor,
        .cursor-trail {
            display: none;
        }
        
        .particle {
            animation-duration: 15s;
        }
    }
    
    /* Accessibility improvements */
    @media (prefers-reduced-motion: reduce) {
        .floating-particles,
        .morphing-background,
        #particleCanvas {
            display: none;
        }
        
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
    
    /* High contrast mode */
    @media (prefers-contrast: high) {
        .floating-particles,
        .morphing-background {
            opacity: 0.1;
        }
    }
`;

document.head.appendChild(advancedStyles);

// Add performance monitoring
function monitorPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
            
            // Optimize animations based on performance
            if (loadTime > 3000) {
                // Reduce animations for slower devices
                document.documentElement.style.setProperty('--animation-speed', '0.5s');
            }
        });
    }
}

monitorPerformance();

// Export functions for external use
window.advancedAnimations = {
    createFloatingParticles,
    createMorphingBackground,
    initCursorEffects,
    initPageTransitions,
    enhanceFormAnimations,
    addRippleEffects,
    initTypingAnimation,
    initCounterAnimations
};

