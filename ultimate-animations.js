// Ultimate Animations System - أعظم نظام أنيميشن في العالم
// Developer: Murtaza (@hd34)

class UltimateAnimationSystem {
    constructor() {
        this.particles = [];
        this.isInitialized = false;
        this.performanceMode = this.detectPerformanceMode();
        this.init();
    }

    // Detect device performance for optimization
    detectPerformanceMode() {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        const isLowEnd = navigator.hardwareConcurrency < 4 || navigator.deviceMemory < 4;
        
        return {
            high: !isMobile && !isLowEnd && gl,
            medium: !isMobile || (!isLowEnd && gl),
            low: isMobile || isLowEnd || !gl
        };
    }

    // Initialize all animation systems
    init() {
        if (this.isInitialized) return;
        
        this.createUltimateParticleSystem();
        this.initUltimateScrollAnimations();
        this.initUltimateInteractions();
        this.initUltimateLoading();
        this.initUltimateTypingEffect();
        this.initUltimateFormAnimations();
        this.initUltimateHoverEffects();
        this.initUltimateBackgroundAnimations();
        
        this.isInitialized = true;
        console.log('🌟 Ultimate Animation System Initialized');
    }

    // Create Advanced Particle System
    createUltimateParticleSystem() {
        const particleContainer = document.getElementById('ultimateParticles');
        if (!particleContainer) return;

        const particleCount = this.performanceMode.high ? 100 : 
                             this.performanceMode.medium ? 60 : 30;

        // Create Canvas-based particle system for better performance
        const canvas = document.createElement('canvas');
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -5;
        `;
        
        particleContainer.appendChild(canvas);
        
        const ctx = canvas.getContext('2d');
        let animationId;
        
        // Resize canvas
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle class
        class UltimateParticle {
            constructor() {
                this.reset();
                this.y = Math.random() * canvas.height;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + 10;
                this.vx = (Math.random() - 0.5) * 2;
                this.vy = -(Math.random() * 3 + 1);
                this.radius = Math.random() * 4 + 1;
                this.hue = Math.random() * 60 + 200; // Blue to purple range
                this.saturation = Math.random() * 50 + 50;
                this.lightness = Math.random() * 30 + 60;
                this.life = 1;
                this.decay = Math.random() * 0.02 + 0.005;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.life -= this.decay;
                
                // Add some drift
                this.vx += (Math.random() - 0.5) * 0.1;
                this.vy += (Math.random() - 0.5) * 0.1;
                
                // Boundary check and reset
                if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10 || this.life <= 0) {
                    this.reset();
                    this.life = 1;
                }
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.life * this.opacity;
                
                // Create gradient for particle
                const gradient = ctx.createRadialGradient(
                    this.x, this.y, 0,
                    this.x, this.y, this.radius
                );
                gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 1)`);
                gradient.addColorStop(1, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0)`);
                
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fill();
                
                // Add glow effect for high performance mode
                if (this.performanceMode.high) {
                    ctx.shadowColor = `hsl(${this.hue}, ${this.saturation}%, ${this.lightness}%)`;
                    ctx.shadowBlur = this.radius * 2;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.radius * 0.5, 0, Math.PI * 2);
                    ctx.fill();
                }
                
                ctx.restore();
            }
        }

        // Create particles
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new UltimateParticle());
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            this.particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            
            // Draw connections between nearby particles (high performance only)
            if (this.performanceMode.high) {
                this.drawParticleConnections(ctx);
            }
            
            animationId = requestAnimationFrame(animate);
        };
        
        animate();
        
        // Cleanup function
        this.cleanup = () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
            window.removeEventListener('resize', resizeCanvas);
        };
    }

    // Draw connections between particles
    drawParticleConnections(ctx) {
        const maxDistance = 100;
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    const opacity = (1 - distance / maxDistance) * 0.2;
                    ctx.save();
                    ctx.globalAlpha = opacity;
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    ctx.stroke();
                    ctx.restore();
                }
            }
        }
    }

    // Initialize Ultimate Scroll Animations
    initUltimateScrollAnimations() {
        const observerOptions = {
            threshold: [0, 0.25, 0.5, 0.75, 1],
            rootMargin: '-50px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const element = entry.target;
                const ratio = entry.intersectionRatio;
                
                if (entry.isIntersecting) {
                    element.classList.add('ultimate-visible');
                    
                    // Progressive animation based on intersection ratio
                    element.style.transform = `translateY(${(1 - ratio) * 50}px)`;
                    element.style.opacity = ratio;
                    
                    // Trigger stagger animation for children
                    const children = element.querySelectorAll('.ultimate-feature, .ultimate-form-group');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('ultimate-animate-in');
                        }, index * 100);
                    });
                } else {
                    element.classList.remove('ultimate-visible');
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        const animatableElements = document.querySelectorAll(`
            .ultimate-features,
            .ultimate-form-section,
            .ultimate-preview-section,
            .ultimate-footer
        `);
        
        animatableElements.forEach(el => {
            el.classList.add('ultimate-scroll-animate');
            observer.observe(el);
        });
    }

    // Initialize Ultimate Interactions
    initUltimateInteractions() {
        // Advanced hover effects for features
        const features = document.querySelectorAll('.ultimate-feature');
        features.forEach(feature => {
            feature.addEventListener('mouseenter', (e) => {
                this.createRippleEffect(e.target, e);
                this.createFloatingElements(e.target);
            });
            
            feature.addEventListener('mouseleave', (e) => {
                this.removeFloatingElements(e.target);
            });
        });

        // Interactive logo
        const logo = document.querySelector('.ultimate-logo');
        if (logo) {
            logo.addEventListener('click', () => {
                this.triggerLogoAnimation();
            });
        }

        // Form field interactions
        const formInputs = document.querySelectorAll('.ultimate-form-input, .ultimate-form-select');
        formInputs.forEach(input => {
            input.addEventListener('focus', (e) => {
                this.createFocusGlow(e.target);
            });
            
            input.addEventListener('blur', (e) => {
                this.removeFocusGlow(e.target);
            });
            
            input.addEventListener('input', (e) => {
                this.createTypingParticles(e.target);
            });
        });
    }

    // Create ripple effect
    createRippleEffect(element, event) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, transparent 70%);
            border-radius: 50%;
            transform: scale(0);
            animation: ultimateRipple 0.6s ease-out;
            pointer-events: none;
            z-index: 1;
        `;
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    // Create floating elements
    createFloatingElements(element) {
        const floatingCount = 5;
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < floatingCount; i++) {
            const floating = document.createElement('div');
            floating.className = 'ultimate-floating-element';
            floating.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: var(--gold-gradient);
                border-radius: 50%;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                pointer-events: none;
                z-index: 1000;
                animation: ultimateFloat 2s ease-out forwards;
            `;
            
            document.body.appendChild(floating);
            
            setTimeout(() => floating.remove(), 2000);
        }
    }

    // Remove floating elements
    removeFloatingElements(element) {
        const floatingElements = document.querySelectorAll('.ultimate-floating-element');
        floatingElements.forEach(el => {
            el.style.animation = 'ultimateFadeOut 0.3s ease-out forwards';
        });
    }

    // Initialize Ultimate Loading Animation
    initUltimateLoading() {
        // Create advanced loading screen
        const loader = document.createElement('div');
        loader.className = 'ultimate-loader';
        loader.innerHTML = `
            <div class="ultimate-loader-content">
                <div class="ultimate-loader-icon">📱</div>
                <div class="ultimate-loader-text">أسطورة الشرائح الإلكترونية</div>
                <div class="ultimate-loader-subtitle">أعظم منصة في العالم</div>
                <div class="ultimate-loader-progress">
                    <div class="ultimate-loader-bar"></div>
                </div>
            </div>
        `;
        
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--dark-gradient);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: ultimateLoaderFade 3s ease-in-out forwards;
        `;
        
        document.body.appendChild(loader);
        
        // Simulate loading progress
        const progressBar = loader.querySelector('.ultimate-loader-bar');
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            progressBar.style.width = progress + '%';
            
            if (progress >= 100) {
                clearInterval(progressInterval);
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => loader.remove(), 500);
                }, 500);
            }
        }, 100);
    }

    // Initialize Ultimate Typing Effect
    initUltimateTypingEffect() {
        const subtitle = document.querySelector('.ultimate-subtitle');
        if (!subtitle) return;
        
        const text = subtitle.textContent;
        subtitle.textContent = '';
        subtitle.style.borderRight = '2px solid var(--gold-color)';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                subtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                // Blinking cursor effect
                setInterval(() => {
                    subtitle.style.borderRight = subtitle.style.borderRight === 'none' ? 
                        '2px solid var(--gold-color)' : 'none';
                }, 500);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }

    // Initialize Ultimate Form Animations
    initUltimateFormAnimations() {
        const form = document.getElementById('ultimateCardForm');
        if (!form) return;
        
        // Staggered form element animation
        const formElements = form.querySelectorAll('.ultimate-form-group');
        formElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 150 + 1000);
        });
        
        // Generate button animation
        const generateBtn = document.getElementById('ultimateGenerateBtn');
        if (generateBtn) {
            generateBtn.style.opacity = '0';
            generateBtn.style.transform = 'scale(0.8)';
            generateBtn.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                generateBtn.style.opacity = '1';
                generateBtn.style.transform = 'scale(1)';
            }, formElements.length * 150 + 1200);
        }
    }

    // Initialize Ultimate Hover Effects
    initUltimateHoverEffects() {
        // Advanced button hover effects
        const buttons = document.querySelectorAll('.ultimate-generate-btn, .ultimate-download-btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createButtonGlow(e.target);
            });
            
            button.addEventListener('mouseleave', (e) => {
                this.removeButtonGlow(e.target);
            });
            
            button.addEventListener('click', (e) => {
                this.createClickExplosion(e.target, e);
            });
        });
        
        // Link hover effects
        const links = document.querySelectorAll('.ultimate-contact-link');
        links.forEach(link => {
            link.addEventListener('mouseenter', (e) => {
                this.createLinkSparkle(e.target);
            });
        });
    }

    // Initialize Ultimate Background Animations
    initUltimateBackgroundAnimations() {
        // Dynamic background color shifting based on time
        const background = document.querySelector('.ultimate-background');
        if (!background) return;
        
        let hue = 0;
        setInterval(() => {
            hue = (hue + 1) % 360;
            background.style.filter = `hue-rotate(${hue}deg)`;
        }, 100);
        
        // Mouse-following gradient effect
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth) * 100;
            const y = (e.clientY / window.innerHeight) * 100;
            
            background.style.backgroundPosition = `${x}% ${y}%`;
        });
    }

    // Create focus glow effect
    createFocusGlow(element) {
        element.style.boxShadow = '0 0 30px rgba(255, 215, 0, 0.5)';
        element.style.transform = 'translateY(-2px) scale(1.02)';
    }

    // Remove focus glow effect
    removeFocusGlow(element) {
        element.style.boxShadow = '';
        element.style.transform = '';
    }

    // Create typing particles
    createTypingParticles(element) {
        const rect = element.getBoundingClientRect();
        const particle = document.createElement('div');
        
        particle.style.cssText = `
            position: fixed;
            width: 3px;
            height: 3px;
            background: var(--gold-color);
            border-radius: 50%;
            left: ${rect.right - 10}px;
            top: ${rect.top + rect.height / 2}px;
            pointer-events: none;
            z-index: 1000;
            animation: ultimateTypingParticle 1s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }

    // Trigger logo animation
    triggerLogoAnimation() {
        const logo = document.querySelector('.ultimate-logo');
        if (!logo) return;
        
        logo.style.animation = 'ultimateLogoSpin 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        setTimeout(() => {
            logo.style.animation = '';
        }, 1000);
        
        // Create explosion effect
        this.createLogoExplosion(logo);
    }

    // Create logo explosion effect
    createLogoExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            const angle = (i / 20) * Math.PI * 2;
            const velocity = 100 + Math.random() * 50;
            
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: var(--gold-gradient);
                border-radius: 50%;
                left: ${centerX}px;
                top: ${centerY}px;
                pointer-events: none;
                z-index: 1000;
                animation: ultimateExplosion 1.5s ease-out forwards;
                --angle: ${angle}rad;
                --velocity: ${velocity}px;
            `;
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 1500);
        }
    }

    // Create button glow effect
    createButtonGlow(button) {
        button.style.boxShadow = '0 0 40px rgba(255, 215, 0, 0.6), 0 0 80px rgba(255, 215, 0, 0.3)';
        button.style.transform = 'translateY(-3px) scale(1.05)';
    }

    // Remove button glow effect
    removeButtonGlow(button) {
        button.style.boxShadow = '';
        button.style.transform = '';
    }

    // Create click explosion effect
    createClickExplosion(button, event) {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            const angle = (i / 15) * Math.PI * 2;
            const velocity = 50 + Math.random() * 30;
            
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: white;
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                z-index: 1;
                animation: ultimateClickExplosion 0.8s ease-out forwards;
                --angle: ${angle}rad;
                --velocity: ${velocity}px;
            `;
            
            button.style.position = 'relative';
            button.appendChild(particle);
            setTimeout(() => particle.remove(), 800);
        }
    }

    // Create link sparkle effect
    createLinkSparkle(link) {
        const rect = link.getBoundingClientRect();
        
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: fixed;
                width: 2px;
                height: 2px;
                background: var(--gold-color);
                border-radius: 50%;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                pointer-events: none;
                z-index: 1000;
                animation: ultimateSparkle 1s ease-out forwards;
            `;
            
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }
    }

    // Cleanup function
    destroy() {
        if (this.cleanup) {
            this.cleanup();
        }
        this.isInitialized = false;
    }
}

// Add Ultimate CSS Animations
const ultimateAnimationStyles = document.createElement('style');
ultimateAnimationStyles.textContent = `
    /* Ultimate Animation Keyframes */
    @keyframes ultimateRipple {
        0% { transform: scale(0); opacity: 1; }
        100% { transform: scale(2); opacity: 0; }
    }
    
    @keyframes ultimateFloat {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-100px) scale(0); opacity: 0; }
    }
    
    @keyframes ultimateFadeOut {
        0% { opacity: 1; }
        100% { opacity: 0; }
    }
    
    @keyframes ultimateLoaderFade {
        0% { opacity: 1; }
        80% { opacity: 1; }
        100% { opacity: 0; visibility: hidden; }
    }
    
    @keyframes ultimateTypingParticle {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-20px) scale(0); opacity: 0; }
    }
    
    @keyframes ultimateLogoSpin {
        0% { transform: rotate(0deg) scale(1); }
        50% { transform: rotate(180deg) scale(1.2); }
        100% { transform: rotate(360deg) scale(1); }
    }
    
    @keyframes ultimateExplosion {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(
                calc(cos(var(--angle)) * var(--velocity)),
                calc(sin(var(--angle)) * var(--velocity))
            ) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes ultimateClickExplosion {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(
                calc(cos(var(--angle)) * var(--velocity)),
                calc(sin(var(--angle)) * var(--velocity))
            ) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes ultimateSparkle {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        50% { transform: scale(1) rotate(180deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg); opacity: 0; }
    }
    
    /* Ultimate Loader Styles */
    .ultimate-loader-content {
        text-align: center;
        color: white;
    }
    
    .ultimate-loader-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
        animation: ultimateLogoSpin 2s ease-in-out infinite;
    }
    
    .ultimate-loader-text {
        font-size: 2rem;
        font-weight: 800;
        margin-bottom: 0.5rem;
        background: var(--gold-gradient);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
    }
    
    .ultimate-loader-subtitle {
        font-size: 1.2rem;
        margin-bottom: 2rem;
        opacity: 0.8;
    }
    
    .ultimate-loader-progress {
        width: 300px;
        height: 4px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 2px;
        overflow: hidden;
        margin: 0 auto;
    }
    
    .ultimate-loader-bar {
        height: 100%;
        background: var(--gold-gradient);
        width: 0%;
        transition: width 0.3s ease;
        border-radius: 2px;
    }
    
    /* Ultimate Scroll Animations */
    .ultimate-scroll-animate {
        opacity: 0;
        transform: translateY(50px);
        transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .ultimate-visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .ultimate-animate-in {
        animation: ultimateSlideIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
    }
    
    @keyframes ultimateSlideIn {
        0% {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
        }
        100% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
    
    /* Performance optimizations */
    @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

document.head.appendChild(ultimateAnimationStyles);

// Initialize Ultimate Animation System
let ultimateAnimationSystem;

document.addEventListener('DOMContentLoaded', () => {
    ultimateAnimationSystem = new UltimateAnimationSystem();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (ultimateAnimationSystem) {
        ultimateAnimationSystem.destroy();
    }
});

// Export for external use
window.UltimateAnimationSystem = UltimateAnimationSystem;

