// Ultimate Main Controller - أعظم منصة شرائح إلكترونية
// Developer: Murtaza (@hd34)

class UltimateMainController {
    constructor() {
        this.cardGenerator = null;
        this.animationSystem = null;
        this.currentCardData = null;
        this.isGenerating = false;
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Ultimate eSIM Platform...');
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }

    async initializeComponents() {
        try {
            // Initialize card generator
            this.cardGenerator = new UltimateCardGenerator();
            
            // Initialize form handlers
            this.initializeFormHandlers();
            
            // Initialize UI enhancements
            this.initializeUIEnhancements();
            
            // Initialize real-time preview
            this.initializeRealTimePreview();
            
            // Initialize advanced features
            this.initializeAdvancedFeatures();
            
            console.log('✅ Ultimate eSIM Platform Initialized Successfully');
            
            // Show success notification
            this.showNotification('🌟 أعظم منصة شرائح إلكترونية جاهزة للاستخدام!', 'success');
            
        } catch (error) {
            console.error('❌ Initialization Error:', error);
            this.showNotification('❌ حدث خطأ في تهيئة المنصة', 'error');
        }
    }

    initializeFormHandlers() {
        const form = document.getElementById('ultimateCardForm');
        const generateBtn = document.getElementById('ultimateGenerateBtn');
        const downloadBtn = document.getElementById('ultimateDownloadBtn');

        if (!form || !generateBtn) {
            console.error('Form elements not found');
            return;
        }

        // Form submission handler
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.handleCardGeneration();
        });

        // Generate button click handler
        generateBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            await this.handleCardGeneration();
        });

        // Download button handler
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                this.downloadCard();
            });
        }

        // Form validation
        this.initializeFormValidation();
    }

    initializeFormValidation() {
        const form = document.getElementById('ultimateCardForm');
        const inputs = form.querySelectorAll('input[required], select[required]');

        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('input', () => {
                this.validateField(input);
            });

            input.addEventListener('blur', () => {
                this.validateField(input);
            });
        });
    }

    validateField(field) {
        const isValid = field.checkValidity();
        const fieldGroup = field.closest('.ultimate-form-group');
        
        if (fieldGroup) {
            fieldGroup.classList.toggle('invalid', !isValid);
            fieldGroup.classList.toggle('valid', isValid);
        }

        // Custom validation messages
        if (!isValid) {
            this.showFieldError(field);
        } else {
            this.hideFieldError(field);
        }

        return isValid;
    }

    showFieldError(field) {
        const fieldGroup = field.closest('.ultimate-form-group');
        let errorElement = fieldGroup.querySelector('.field-error');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            fieldGroup.appendChild(errorElement);
        }

        // Custom error messages in Arabic
        const errorMessages = {
            'userName': 'يرجى إدخال اسم صحيح',
            'country': 'يرجى اختيار الدولة',
            'duration': 'يرجى اختيار مدة الصلاحية',
            'phone': 'يرجى إدخال رقم هاتف صحيح',
            'email': 'يرجى إدخال بريد إلكتروني صحيح'
        };

        errorElement.textContent = errorMessages[field.name] || 'يرجى إدخال قيمة صحيحة';
        errorElement.style.cssText = `
            color: #ff4444;
            font-size: 12px;
            margin-top: 5px;
            animation: ultimateShake 0.5s ease-in-out;
        `;
    }

    hideFieldError(field) {
        const fieldGroup = field.closest('.ultimate-form-group');
        const errorElement = fieldGroup.querySelector('.field-error');
        
        if (errorElement) {
            errorElement.remove();
        }
    }

    async handleCardGeneration() {
        if (this.isGenerating) return;

        try {
            this.isGenerating = true;
            
            // Show loading state
            this.showGenerationLoading();
            
            // Validate form
            if (!this.validateForm()) {
                this.hideGenerationLoading();
                this.isGenerating = false;
                return;
            }

            // Get form data
            const formData = this.getFormData();
            
            // Generate eSIM data
            this.showNotification('🔄 جاري توليد بيانات eSIM المتقدمة...', 'info');
            const cardData = await this.cardGenerator.generateUltimateESIMData(formData);
            
            // Generate card image
            this.showNotification('🎨 جاري إنشاء الشريحة بجودة عالية...', 'info');
            const cardImage = await this.cardGenerator.generateUltimateCard(cardData);
            
            // Display result
            this.displayGeneratedCard(cardImage, cardData);
            
            // Store for download
            this.currentCardData = { image: cardImage, data: cardData };
            
            // Show success
            this.showNotification('🎉 تم توليد الشريحة الإلكترونية بنجاح!', 'success');
            
            // Analytics
            this.trackCardGeneration(cardData);
            
        } catch (error) {
            console.error('Card generation error:', error);
            this.showNotification('❌ حدث خطأ في توليد الشريحة: ' + error.message, 'error');
        } finally {
            this.hideGenerationLoading();
            this.isGenerating = false;
        }
    }

    validateForm() {
        const form = document.getElementById('ultimateCardForm');
        const requiredFields = form.querySelectorAll('input[required], select[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) {
            this.showNotification('⚠️ يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'warning');
        }

        return isValid;
    }

    getFormData() {
        const form = document.getElementById('ultimateCardForm');
        const formData = new FormData(form);
        
        return {
            userName: formData.get('userName'),
            country: formData.get('country'),
            duration: formData.get('duration'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            smDpAddress: formData.get('smDpAddress')
        };
    }

    showGenerationLoading() {
        const generateBtn = document.getElementById('ultimateGenerateBtn');
        const originalText = generateBtn.textContent;
        
        generateBtn.disabled = true;
        generateBtn.style.opacity = '0.7';
        generateBtn.innerHTML = `
            <span class="loading-spinner"></span>
            🔄 جاري التوليد...
        `;

        // Add loading spinner styles
        if (!document.querySelector('#loading-spinner-styles')) {
            const style = document.createElement('style');
            style.id = 'loading-spinner-styles';
            style.textContent = `
                .loading-spinner {
                    display: inline-block;
                    width: 20px;
                    height: 20px;
                    border: 3px solid rgba(255,255,255,.3);
                    border-radius: 50%;
                    border-top-color: #fff;
                    animation: spin 1s ease-in-out infinite;
                    margin-right: 10px;
                }
                
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }

        // Store original text for restoration
        generateBtn.dataset.originalText = originalText;
    }

    hideGenerationLoading() {
        const generateBtn = document.getElementById('ultimateGenerateBtn');
        
        generateBtn.disabled = false;
        generateBtn.style.opacity = '1';
        generateBtn.textContent = generateBtn.dataset.originalText || '✨ توليد الشريحة الأسطورية ✨';
    }

    displayGeneratedCard(cardImage, cardData) {
        const previewContainer = document.getElementById('ultimateCardPreview');
        const downloadBtn = document.getElementById('ultimateDownloadBtn');

        if (!previewContainer) return;

        // Clear previous content
        previewContainer.innerHTML = '';

        // Create card image element
        const cardImg = document.createElement('img');
        cardImg.src = cardImage;
        cardImg.alt = 'Generated eSIM Card';
        cardImg.style.cssText = `
            max-width: 100%;
            height: auto;
            border-radius: 20px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: ultimateCardReveal 1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        `;

        previewContainer.appendChild(cardImg);

        // Show download button
        if (downloadBtn) {
            downloadBtn.style.display = 'block';
            downloadBtn.style.animation = 'ultimateSlideUp 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.5s both';
        }

        // Add card reveal animation
        if (!document.querySelector('#card-reveal-styles')) {
            const style = document.createElement('style');
            style.id = 'card-reveal-styles';
            style.textContent = `
                @keyframes ultimateCardReveal {
                    0% {
                        opacity: 0;
                        transform: scale(0.8) rotateY(90deg);
                    }
                    50% {
                        opacity: 0.5;
                        transform: scale(0.9) rotateY(45deg);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) rotateY(0deg);
                    }
                }
                
                @keyframes ultimateSlideUp {
                    0% {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Scroll to preview
        previewContainer.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }

    downloadCard() {
        if (!this.currentCardData) {
            this.showNotification('❌ لا توجد شريحة للتحميل', 'error');
            return;
        }

        try {
            // Create download link
            const link = document.createElement('a');
            link.download = `esim-card-${this.currentCardData.data.userName}-${Date.now()}.png`;
            link.href = this.currentCardData.image;
            
            // Trigger download
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            this.showNotification('📥 تم تحميل الشريحة بنجاح!', 'success');
            
            // Analytics
            this.trackCardDownload();
            
        } catch (error) {
            console.error('Download error:', error);
            this.showNotification('❌ حدث خطأ في التحميل', 'error');
        }
    }

    initializeUIEnhancements() {
        // Enhanced form interactions
        this.initializeFormEnhancements();
        
        // Dynamic country flags
        this.initializeCountryFlags();
        
        // Advanced tooltips
        this.initializeTooltips();
        
        // Keyboard shortcuts
        this.initializeKeyboardShortcuts();
    }

    initializeFormEnhancements() {
        const inputs = document.querySelectorAll('.ultimate-form-input, .ultimate-form-select');
        
        inputs.forEach(input => {
            // Enhanced focus effects
            input.addEventListener('focus', (e) => {
                this.createInputFocusEffect(e.target);
            });

            input.addEventListener('blur', (e) => {
                this.removeInputFocusEffect(e.target);
            });

            // Input animation
            input.addEventListener('input', (e) => {
                this.createInputParticles(e.target);
            });
        });
    }

    createInputFocusEffect(input) {
        const rect = input.getBoundingClientRect();
        const effect = document.createElement('div');
        
        effect.className = 'input-focus-effect';
        effect.style.cssText = `
            position: fixed;
            left: ${rect.left - 5}px;
            top: ${rect.top - 5}px;
            width: ${rect.width + 10}px;
            height: ${rect.height + 10}px;
            border: 2px solid var(--gold-color);
            border-radius: 16px;
            pointer-events: none;
            z-index: 1000;
            animation: inputFocusGlow 0.3s ease-out;
            box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
        `;
        
        document.body.appendChild(effect);
        input.focusEffect = effect;
    }

    removeInputFocusEffect(input) {
        if (input.focusEffect) {
            input.focusEffect.style.animation = 'inputFocusOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (input.focusEffect && input.focusEffect.parentNode) {
                    input.focusEffect.parentNode.removeChild(input.focusEffect);
                }
                input.focusEffect = null;
            }, 300);
        }
    }

    createInputParticles(input) {
        const rect = input.getBoundingClientRect();
        
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${rect.right - 20 + Math.random() * 10}px;
                top: ${rect.top + rect.height/2 + Math.random() * 10 - 5}px;
                width: 4px;
                height: 4px;
                background: var(--gold-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: inputParticleFloat 1s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            setTimeout(() => particle.remove(), 1000);
        }
    }

    initializeCountryFlags() {
        const countrySelect = document.getElementById('country');
        if (!countrySelect) return;

        countrySelect.addEventListener('change', (e) => {
            const selectedOption = e.target.selectedOptions[0];
            if (selectedOption && selectedOption.textContent.includes('🇮🇶')) {
                this.showCountryInfo(e.target.value);
            }
        });
    }

    showCountryInfo(countryCode) {
        // Enhanced country information display
        const countryInfo = this.getCountryInfo(countryCode);
        if (countryInfo) {
            this.showNotification(`🌍 ${countryInfo.name} - ${countryInfo.region}`, 'info');
        }
    }

    getCountryInfo(countryCode) {
        const countryData = {
            'iraq': { name: 'العراق', region: 'الشرق الأوسط', currency: 'IQD' },
            'egypt': { name: 'مصر', region: 'الشرق الأوسط', currency: 'EGP' },
            'saudi': { name: 'السعودية', region: 'الخليج العربي', currency: 'SAR' },
            // Add more as needed
        };
        
        return countryData[countryCode];
    }

    initializeTooltips() {
        const tooltipElements = document.querySelectorAll('[data-tooltip]');
        
        tooltipElements.forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target, e.target.dataset.tooltip);
            });
            
            element.addEventListener('mouseleave', (e) => {
                this.hideTooltip();
            });
        });
    }

    showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'ultimate-tooltip';
        tooltip.textContent = text;
        
        const rect = element.getBoundingClientRect();
        tooltip.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top - 40}px;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 8px 12px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10000;
            pointer-events: none;
            animation: tooltipFadeIn 0.3s ease-out;
        `;
        
        document.body.appendChild(tooltip);
        this.currentTooltip = tooltip;
    }

    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.style.animation = 'tooltipFadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (this.currentTooltip && this.currentTooltip.parentNode) {
                    this.currentTooltip.parentNode.removeChild(this.currentTooltip);
                }
                this.currentTooltip = null;
            }, 300);
        }
    }

    initializeKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to generate card
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                this.handleCardGeneration();
            }
            
            // Ctrl/Cmd + D to download card
            if ((e.ctrlKey || e.metaKey) && e.key === 'd' && this.currentCardData) {
                e.preventDefault();
                this.downloadCard();
            }
        });
    }

    initializeRealTimePreview() {
        const form = document.getElementById('ultimateCardForm');
        const inputs = form.querySelectorAll('input, select');
        
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updatePreviewInfo();
            });
        });
    }

    updatePreviewInfo() {
        const formData = this.getFormData();
        const previewInfo = document.querySelector('.preview-info');
        
        if (previewInfo && formData.userName && formData.country) {
            previewInfo.innerHTML = `
                <div class="preview-user">👤 ${formData.userName}</div>
                <div class="preview-country">🌍 ${this.getCountryName(formData.country)}</div>
                <div class="preview-duration">⏰ ${formData.duration} يوم</div>
            `;
        }
    }

    initializeAdvancedFeatures() {
        // Performance monitoring
        this.initializePerformanceMonitoring();
        
        // Error tracking
        this.initializeErrorTracking();
        
        // User analytics
        this.initializeUserAnalytics();
    }

    initializePerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            const loadTime = performance.now();
            console.log(`⚡ Page loaded in ${loadTime.toFixed(2)}ms`);
            
            if (loadTime > 3000) {
                console.warn('⚠️ Slow page load detected');
            }
        });
    }

    initializeErrorTracking() {
        window.addEventListener('error', (e) => {
            console.error('🚨 JavaScript Error:', e.error);
            this.showNotification('❌ حدث خطأ تقني، يرجى المحاولة مرة أخرى', 'error');
        });
        
        window.addEventListener('unhandledrejection', (e) => {
            console.error('🚨 Unhandled Promise Rejection:', e.reason);
            this.showNotification('❌ حدث خطأ في المعالجة، يرجى المحاولة مرة أخرى', 'error');
        });
    }

    initializeUserAnalytics() {
        // Track user interactions (privacy-friendly)
        this.analytics = {
            pageViews: 0,
            cardsGenerated: 0,
            cardsDownloaded: 0,
            errors: 0
        };
        
        this.analytics.pageViews++;
        console.log('📊 Analytics initialized');
    }

    trackCardGeneration(cardData) {
        this.analytics.cardsGenerated++;
        console.log(`📈 Cards generated: ${this.analytics.cardsGenerated}`);
    }

    trackCardDownload() {
        this.analytics.cardsDownloaded++;
        console.log(`📥 Cards downloaded: ${this.analytics.cardsDownloaded}`);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `ultimate-notification ${type}`;
        notification.textContent = message;
        
        // Styling
        const colors = {
            success: '#4CAF50',
            error: '#F44336',
            warning: '#FF9800',
            info: '#2196F3'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${colors[type]};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 600;
            z-index: 10000;
            max-width: 400px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            animation: notificationSlideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'notificationSlideOut 0.5s ease-in forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 5000);
        
        // Click to dismiss
        notification.addEventListener('click', () => {
            notification.style.animation = 'notificationSlideOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        });
    }

    getCountryName(countryCode) {
        const names = {
            'iraq': 'العراق',
            'egypt': 'مصر',
            'syria': 'سوريا',
            'yemen': 'اليمن',
            'saudi': 'السعودية',
            'uae': 'الإمارات',
            'jordan': 'الأردن',
            'lebanon': 'لبنان',
            'kuwait': 'الكويت',
            'qatar': 'قطر',
            'bahrain': 'البحرين',
            'oman': 'عمان',
            'morocco': 'المغرب',
            'algeria': 'الجزائر',
            'tunisia': 'تونس',
            'libya': 'ليبيا',
            'sudan': 'السودان',
            'usa': 'أمريكا',
            'turkey': 'تركيا',
            'malaysia': 'ماليزيا',
            'france': 'فرنسا',
            'switzerland': 'سويسرا',
            'australia': 'أستراليا',
            'germany': 'ألمانيا',
            'italy': 'إيطاليا',
            'spain': 'إسبانيا',
            'canada': 'كندا',
            'japan': 'اليابان',
            'korea': 'كوريا الجنوبية'
        };
        return names[countryCode] || 'دولة دولية';
    }
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes notificationSlideIn {
        0% {
            opacity: 0;
            transform: translateX(100%) scale(0.8);
        }
        100% {
            opacity: 1;
            transform: translateX(0) scale(1);
        }
    }
    
    @keyframes notificationSlideOut {
        0% {
            opacity: 1;
            transform: translateX(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateX(100%) scale(0.8);
        }
    }
    
    @keyframes inputFocusGlow {
        0% {
            opacity: 0;
            transform: scale(0.9);
        }
        100% {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes inputFocusOut {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(1.1);
        }
    }
    
    @keyframes inputParticleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-30px) scale(0);
        }
    }
    
    @keyframes tooltipFadeIn {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(10px);
        }
        100% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes tooltipFadeOut {
        0% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
        }
    }
    
    .ultimate-notification {
        cursor: pointer;
        transition: transform 0.2s ease;
    }
    
    .ultimate-notification:hover {
        transform: scale(1.02);
    }
    
    .field-error {
        animation: ultimateShake 0.5s ease-in-out;
    }
    
    @keyframes ultimateShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .ultimate-form-group.invalid .ultimate-form-input,
    .ultimate-form-group.invalid .ultimate-form-select {
        border-color: #ff4444;
        box-shadow: 0 0 10px rgba(255, 68, 68, 0.3);
    }
    
    .ultimate-form-group.valid .ultimate-form-input,
    .ultimate-form-group.valid .ultimate-form-select {
        border-color: #4CAF50;
        box-shadow: 0 0 10px rgba(76, 175, 80, 0.3);
    }
`;

document.head.appendChild(notificationStyles);

// Initialize the Ultimate Main Controller
let ultimateMainController;

document.addEventListener('DOMContentLoaded', () => {
    ultimateMainController = new UltimateMainController();
});

// Export for global access
window.UltimateMainController = UltimateMainController;

