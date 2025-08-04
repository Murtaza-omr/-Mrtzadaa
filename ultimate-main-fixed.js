// Ultimate eSIM Platform - Main Controller (Fixed Version)
class UltimateMainController {
    constructor() {
        this.isInitialized = false;
        this.cardCanvas = null;
        this.cardContext = null;
        this.currentCard = null;
        
        this.init();
    }

    async init() {
        console.log('🚀 Initializing Ultimate eSIM Platform...');
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupPlatform());
        } else {
            this.setupPlatform();
        }
    }

    setupPlatform() {
        try {
            // Initialize canvas
            this.cardCanvas = document.getElementById('ultimateCardCanvas');
            if (this.cardCanvas) {
                this.cardContext = this.cardCanvas.getContext('2d');
            }

            // Setup event listeners
            this.setupEventListeners();

            // Initialize animations if available
            if (typeof UltimateAnimations !== 'undefined') {
                new UltimateAnimations();
            }

            // Hide loading screen
            this.hideLoadingScreen();

            this.isInitialized = true;
            console.log('✅ Ultimate eSIM Platform Initialized Successfully');

        } catch (error) {
            console.error('❌ Platform initialization error:', error);
        }
    }

    setupEventListeners() {
        // Form submission
        const form = document.getElementById('ultimateCardForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Generate button
        const generateBtn = document.getElementById('ultimateGenerateBtn');
        if (generateBtn) {
            generateBtn.addEventListener('click', (e) => this.handleFormSubmit(e));
        }

        // Download button
        const downloadBtn = document.getElementById('ultimateDownloadBtn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => this.downloadCard());
        }

        // Input enhancements
        this.enhanceInputs();
    }

    enhanceInputs() {
        const inputs = document.querySelectorAll('.ultimate-form-input, .ultimate-form-select');
        inputs.forEach(input => {
            input.addEventListener('focus', (e) => {
                e.target.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', (e) => {
                if (!e.target.value) {
                    e.target.parentElement.classList.remove('focused');
                }
            });

            input.addEventListener('input', (e) => {
                if (e.target.value) {
                    e.target.parentElement.classList.add('has-value');
                } else {
                    e.target.parentElement.classList.remove('has-value');
                }
            });
        });
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        
        try {
            // Get form data
            const formData = this.getFormData();
            
            // Validate required fields
            if (!this.validateForm(formData)) {
                return;
            }

            // Show loading state
            this.showGeneratingState();

            // Generate card
            await this.generateCard(formData);

            // Show success state
            this.showSuccessState();

        } catch (error) {
            console.error('Card generation error:', error);
            this.showErrorState(error.message);
        }
    }

    getFormData() {
        return {
            userName: document.getElementById('userName')?.value || '',
            country: document.getElementById('country')?.value || '',
            duration: document.getElementById('duration')?.value || '',
            phone: document.getElementById('phone')?.value || '',
            email: document.getElementById('email')?.value || '',
            smDpAddress: document.getElementById('smDpAddress')?.value || ''
        };
    }

    validateForm(data) {
        if (!data.userName.trim()) {
            this.showNotification('يرجى إدخال اسم المستخدم', 'error');
            return false;
        }

        if (!data.country) {
            this.showNotification('يرجى اختيار الدولة', 'error');
            return false;
        }

        if (!data.duration) {
            this.showNotification('يرجى اختيار مدة الصلاحية', 'error');
            return false;
        }

        return true;
    }

    async generateCard(formData) {
        if (!this.cardCanvas || !this.cardContext) {
            throw new Error('Canvas not initialized');
        }

        // Set canvas size
        this.cardCanvas.width = 800;
        this.cardCanvas.height = 500;

        const ctx = this.cardContext;

        // Clear canvas
        ctx.clearRect(0, 0, 800, 500);

        // Draw background gradient
        const bgGradient = ctx.createLinearGradient(0, 0, 800, 500);
        bgGradient.addColorStop(0, '#1a1a3a');
        bgGradient.addColorStop(0.5, '#2d2d5a');
        bgGradient.addColorStop(1, '#4a4a8a');
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, 800, 500);

        // Add decorative elements
        this.drawDecorativeElements(ctx);

        // Draw main title
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 28px Arial, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('أسطورة الشرائح الإلكترونية', 750, 60);

        // Draw user information
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial, sans-serif';
        ctx.fillText(formData.userName, 750, 120);

        ctx.font = '20px Arial, sans-serif';
        ctx.fillText(`الدولة: ${this.getCountryName(formData.country)}`, 750, 160);
        ctx.fillText(`المدة: ${formData.duration} يوم`, 750, 190);

        if (formData.phone) {
            ctx.fillText(`الهاتف: ${formData.phone}`, 750, 220);
        }

        if (formData.smDpAddress) {
            ctx.font = '16px Arial, sans-serif';
            ctx.fillStyle = '#00FFFF';
            ctx.fillText(`SM-DP+: ${formData.smDpAddress}`, 750, 250);
        }

        // Generate card details
        const cardDetails = this.generateCardDetails(formData);
        this.drawCardDetails(ctx, cardDetails);

        // Generate and draw QR code
        await this.drawQRCode(ctx, formData, cardDetails);

        // Draw security features
        this.drawSecurityFeatures(ctx);

        // Store current card data
        this.currentCard = {
            formData,
            cardDetails,
            canvas: this.cardCanvas
        };

        // Display the card
        this.displayCard();
    }

    drawDecorativeElements(ctx) {
        // Add some decorative circles
        ctx.save();
        ctx.globalAlpha = 0.1;
        
        // Large circle
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(700, 400, 80, 0, Math.PI * 2);
        ctx.fill();

        // Medium circle
        ctx.fillStyle = '#00FFFF';
        ctx.beginPath();
        ctx.arc(100, 100, 50, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    generateCardDetails(formData) {
        const now = new Date();
        const expiryDate = new Date(now.getTime() + (parseInt(formData.duration) * 24 * 60 * 60 * 1000));
        
        return {
            iccid: this.generateICCID(),
            imsi: this.generateIMSI(),
            activationCode: this.generateActivationCode(),
            confirmationCode: this.generateConfirmationCode(),
            serialNumber: this.generateSerialNumber(),
            securityCode: this.generateSecurityCode(),
            issueDate: now.toLocaleDateString('ar-SA'),
            expiryDate: expiryDate.toLocaleDateString('ar-SA'),
            batchNumber: `BATCH-${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
        };
    }

    drawCardDetails(ctx, details) {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = '14px Arial, sans-serif';
        ctx.textAlign = 'left';

        const startY = 300;
        const lineHeight = 25;
        let currentY = startY;

        const detailsToShow = [
            `ICCID: ${details.iccid}`,
            `IMSI: ${details.imsi}`,
            `رمز التنشيط: ${details.activationCode}`,
            `رمز التأكيد: ${details.confirmationCode}`,
            `الرقم التسلسلي: ${details.serialNumber}`,
            `رمز الأمان: ${details.securityCode}`,
            `تاريخ الإصدار: ${details.issueDate}`,
            `تاريخ الانتهاء: ${details.expiryDate}`
        ];

        detailsToShow.forEach(detail => {
            ctx.fillText(detail, 50, currentY);
            currentY += lineHeight;
        });

        ctx.restore();
    }

    async drawQRCode(ctx, formData, cardDetails) {
        try {
            // Create QR data
            const qrData = JSON.stringify({
                type: 'eSIM',
                platform: 'Ultimate eSIM Platform',
                user: formData.userName,
                country: formData.country,
                duration: formData.duration,
                smDpAddress: formData.smDpAddress,
                activationCode: cardDetails.activationCode,
                confirmationCode: cardDetails.confirmationCode,
                iccid: cardDetails.iccid,
                imsi: cardDetails.imsi,
                timestamp: new Date().toISOString()
            });

            // Check if QRCode library is available
            if (typeof QRCode !== 'undefined') {
                const qrCanvas = document.createElement('canvas');
                await QRCode.toCanvas(qrCanvas, qrData, {
                    width: 150,
                    margin: 2,
                    color: {
                        dark: '#000000',
                        light: '#FFFFFF'
    }
                });

                // Draw QR code background
                ctx.fillStyle = 'white';
                ctx.fillRect(550, 300, 170, 170);

                // Draw QR code border
                ctx.strokeStyle = '#FFD700';
                ctx.lineWidth = 3;
                ctx.strokeRect(550, 300, 170, 170);

                // Draw QR code
                ctx.drawImage(qrCanvas, 560, 310, 150, 150);

                // QR code label
                ctx.fillStyle = 'white';
                ctx.font = 'bold 14px Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('QR Code', 635, 490);

            } else {
                // Fallback QR pattern
                this.drawFallbackQR(ctx, 560, 310, 150);
            }

        } catch (error) {
            console.error('QR Code generation failed:', error);
            this.drawFallbackQR(ctx, 560, 310, 150);
        }
    }

    drawFallbackQR(ctx, x, y, size) {
        // Draw a simple QR-like pattern
        ctx.fillStyle = 'white';
        ctx.fillRect(x - 10, y - 10, size + 20, size + 20);
        
        ctx.fillStyle = 'black';
        ctx.font = '16px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QR Code', x + size/2, y + size/2);
        ctx.fillText('eSIM Data', x + size/2, y + size/2 + 20);
    }

    drawSecurityFeatures(ctx) {
        // Add security watermark
        ctx.save();
        ctx.globalAlpha = 0.1;
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 48px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.rotate(-Math.PI / 6);
        ctx.fillText('AUTHENTIC', 200, 400);
        ctx.restore();
    }

    displayCard() {
        const preview = document.getElementById('ultimateCardPreview');
        if (!preview) return;

        preview.innerHTML = '';

        const img = document.createElement('img');
        img.src = this.cardCanvas.toDataURL('image/png');
        img.style.maxWidth = '100%';
        img.style.borderRadius = '20px';
        img.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.3)';
        img.style.animation = 'cardAppear 0.8s ease-out';

        preview.appendChild(img);

        // Show download button
        const downloadBtn = document.getElementById('ultimateDownloadBtn');
        if (downloadBtn) {
            downloadBtn.style.display = 'block';
            downloadBtn.style.animation = 'fadeInUp 0.5s ease-out 0.3s both';
        }
    }

    downloadCard() {
        if (!this.currentCard) return;

        const link = document.createElement('a');
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        link.download = `esim-card-${this.currentCard.formData.userName}-${timestamp}.png`;
        link.href = this.cardCanvas.toDataURL('image/png');
        link.click();

        this.showNotification('تم تحميل الشريحة بنجاح! 📥', 'success');
    }

    // Utility functions
    getCountryName(countryCode) {
        const countries = {
            'iraq': 'العراق 🇮🇶',
            'egypt': 'مصر 🇪🇬',
            'syria': 'سوريا 🇸🇾',
            'yemen': 'اليمن 🇾🇪',
            'saudi': 'السعودية 🇸🇦',
            'uae': 'الإمارات 🇦🇪',
            'jordan': 'الأردن 🇯🇴',
            'lebanon': 'لبنان 🇱🇧',
            'kuwait': 'الكويت 🇰🇼',
            'qatar': 'قطر 🇶🇦',
            'bahrain': 'البحرين 🇧🇭',
            'oman': 'عمان 🇴🇲',
            'morocco': 'المغرب 🇲🇦',
            'algeria': 'الجزائر 🇩🇿',
            'tunisia': 'تونس 🇹🇳',
            'libya': 'ليبيا 🇱🇾',
            'sudan': 'السودان 🇸🇩',
            'usa': 'أمريكا 🇺🇸',
            'turkey': 'تركيا 🇹🇷',
            'malaysia': 'ماليزيا 🇲🇾',
            'france': 'فرنسا 🇫🇷',
            'switzerland': 'سويسرا 🇨🇭',
            'australia': 'أستراليا 🇦🇺',
            'germany': 'ألمانيا 🇩🇪',
            'uk': 'بريطانيا 🇬🇧',
            'canada': 'كندا 🇨🇦',
            'japan': 'اليابان 🇯🇵',
            'south_korea': 'كوريا الجنوبية 🇰🇷',
            'singapore': 'سنغافورة 🇸🇬'
        };
        return countries[countryCode] || countryCode;
    }

    generateICCID() {
        return '89' + Array.from({length: 17}, () => Math.floor(Math.random() * 10)).join('');
    }

    generateIMSI() {
        return Array.from({length: 15}, () => Math.floor(Math.random() * 10)).join('');
    }

    generateActivationCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        return Array.from({length: 12}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
    }

    generateConfirmationCode() {
        return Array.from({length: 8}, () => Math.floor(Math.random() * 10)).join('');
    }

    generateSerialNumber() {
        return 'ESM-' + Array.from({length: 10}, () => Math.floor(Math.random() * 10)).join('');
    }

    generateSecurityCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        return Array.from({length: 6}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
    }

    // UI State Management
    showGeneratingState() {
        const btn = document.getElementById('ultimateGenerateBtn');
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<span class="btn-text">🔄 جاري التوليد...</span>';
            btn.classList.add('generating');
        }
    }

    showSuccessState() {
        const btn = document.getElementById('ultimateGenerateBtn');
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<span class="btn-text">✅ تم التوليد بنجاح!</span>';
            btn.classList.remove('generating');
            btn.classList.add('success');
            
            setTimeout(() => {
                btn.innerHTML = '<span class="btn-text">✨ توليد الشريحة الأسطورية ✨</span>';
                btn.classList.remove('success');
            }, 2000);
        }

        this.showNotification('تم توليد الشريحة بنجاح! 🎉', 'success');
    }

    showErrorState(message) {
        const btn = document.getElementById('ultimateGenerateBtn');
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<span class="btn-text">❌ حدث خطأ</span>';
            btn.classList.remove('generating');
            btn.classList.add('error');
            
            setTimeout(() => {
                btn.innerHTML = '<span class="btn-text">✨ توليد الشريحة الأسطورية ✨</span>';
                btn.classList.remove('error');
            }, 2000);
        }

        this.showNotification(`حدث خطأ: ${message}`, 'error');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 1000);
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.ultimateController = new UltimateMainController();
});

// Also initialize if DOM is already loaded
if (document.readyState !== 'loading') {
    window.ultimateController = new UltimateMainController();
}

