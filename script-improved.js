// Enhanced Electronic Cards Generator
// Developer: Murtaza (@hd34)

// Country names mapping
const countryNames = {
    // Arabic countries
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
    // Foreign countries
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

// Country flags mapping
const countryFlags = {
    'iraq': '🇮🇶',
    'egypt': '🇪🇬',
    'syria': '🇸🇾',
    'yemen': '🇾🇪',
    'saudi': '🇸🇦',
    'uae': '🇦🇪',
    'jordan': '🇯🇴',
    'lebanon': '🇱🇧',
    'kuwait': '🇰🇼',
    'qatar': '🇶🇦',
    'bahrain': '🇧🇭',
    'oman': '🇴🇲',
    'morocco': '🇲🇦',
    'algeria': '🇩🇿',
    'tunisia': '🇹🇳',
    'libya': '🇱🇾',
    'sudan': '🇸🇩',
    'usa': '🇺🇸',
    'turkey': '🇹🇷',
    'malaysia': '🇲🇾',
    'france': '🇫🇷',
    'switzerland': '🇨🇭',
    'australia': '🇦🇺',
    'germany': '🇩🇪',
    'italy': '🇮🇹',
    'spain': '🇪🇸',
    'canada': '🇨🇦',
    'japan': '🇯🇵',
    'korea': '🇰🇷'
};

// Global variables
let generatedCardData = null;
let isGenerating = false;

// DOM elements
let cardForm, cardPreview, downloadSection, downloadBtn;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    addFormAnimations();
    addPageAnimations();
});

// Initialize DOM elements
function initializeElements() {
    cardForm = document.getElementById('cardForm');
    cardPreview = document.getElementById('cardPreview');
    downloadSection = document.getElementById('downloadSection');
    downloadBtn = document.getElementById('downloadBtn');
    
    // Create canvas if it doesn't exist
    if (!document.getElementById('cardCanvas')) {
        const canvas = document.createElement('canvas');
        canvas.id = 'cardCanvas';
        canvas.style.display = 'none';
        document.body.appendChild(canvas);
    }
}

// Setup event listeners
function setupEventListeners() {
    if (cardForm) {
        cardForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadCard);
    }
    
    // Add real-time preview updates
    const inputs = document.querySelectorAll('#cardForm input, #cardForm select');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(updatePreview, 300));
        input.addEventListener('change', debounce(updatePreview, 300));
    });
}

// Debounce function to limit API calls
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    if (isGenerating) {
        showNotification('يتم توليد الشريحة حالياً، يرجى الانتظار...', 'info');
        return;
    }
    
    const formData = new FormData(cardForm);
    const cardData = {
        userName: formData.get('userName')?.trim() || '',
        country: formData.get('country') || '',
        duration: parseInt(formData.get('duration')) || 0,
        phone: formData.get('phone')?.trim() || '',
        email: formData.get('email')?.trim() || ''
    };
    
    // Enhanced validation
    if (!validateCardData(cardData)) {
        return;
    }
    
    // Show loading state with animation
    const submitBtn = cardForm.querySelector('.generate-btn');
    showLoadingState(submitBtn);
    isGenerating = true;
    
    try {
        // Generate card with enhanced features
        await generateEnhancedCard(cardData);
        showNotification('🎉 تم توليد الشريحة بنجاح!', 'success');
        
        if (downloadSection) {
            downloadSection.style.display = 'block';
            downloadSection.classList.add('fade-in');
        }
        
        // Add success animation
        addSuccessAnimation();
        
    } catch (error) {
        console.error('Error generating card:', error);
        showNotification('❌ حدث خطأ أثناء توليد الشريحة. يرجى المحاولة مرة أخرى.', 'error');
    } finally {
        // Reset button state
        hideLoadingState(submitBtn);
        isGenerating = false;
    }
}

// Enhanced validation
function validateCardData(cardData) {
    if (!cardData.userName) {
        showNotification('⚠️ يرجى إدخال اسم المستخدم', 'error');
        focusField('userName');
        return false;
    }
    
    if (cardData.userName.length < 2) {
        showNotification('⚠️ اسم المستخدم يجب أن يكون أكثر من حرفين', 'error');
        focusField('userName');
        return false;
    }
    
    if (!cardData.country) {
        showNotification('⚠️ يرجى اختيار الدولة', 'error');
        focusField('country');
        return false;
    }
    
    if (!cardData.duration || cardData.duration < 10 || cardData.duration > 30) {
        showNotification('⚠️ يرجى اختيار مدة صلاحية صحيحة (10-30 يوم)', 'error');
        focusField('duration');
        return false;
    }
    
    // Validate phone if provided
    if (cardData.phone && !isValidPhone(cardData.phone)) {
        showNotification('⚠️ رقم الهاتف غير صحيح', 'error');
        focusField('phone');
        return false;
    }
    
    // Validate email if provided
    if (cardData.email && !isValidEmail(cardData.email)) {
        showNotification('⚠️ البريد الإلكتروني غير صحيح', 'error');
        focusField('email');
        return false;
    }
    
    return true;
}

// Validation helpers
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function focusField(fieldName) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.focus();
        field.classList.add('error-shake');
        setTimeout(() => field.classList.remove('error-shake'), 600);
    }
}

// Enhanced card generation
async function generateEnhancedCard(cardData) {
    const canvas = document.getElementById('cardCanvas');
    if (!canvas) {
        throw new Error('Canvas element not found');
    }
    
    const ctx = canvas.getContext('2d');
    
    // Set high resolution for better quality
    const scale = 2;
    canvas.width = 700 * scale;
    canvas.height = 440 * scale;
    canvas.style.width = '700px';
    canvas.style.height = '440px';
    ctx.scale(scale, scale);
    
    // Calculate dates
    const issueDate = new Date();
    const expiryDate = new Date();
    expiryDate.setDate(issueDate.getDate() + cardData.duration);
    
    // Generate unique card number with better format
    const cardNumber = generateEnhancedCardNumber();
    
    // Store card data globally
    generatedCardData = {
        ...cardData,
        cardNumber,
        issueDate: formatArabicDate(issueDate),
        expiryDate: formatArabicDate(expiryDate),
        issueDateObj: issueDate,
        expiryDateObj: expiryDate,
        generatedAt: new Date().toISOString()
    };
    
    // Clear canvas
    ctx.clearRect(0, 0, 700, 440);
    
    // Draw enhanced card background
    await drawEnhancedBackground(ctx);
    
    // Draw card content with better styling
    await drawEnhancedContent(ctx, generatedCardData);
    
    // Generate and draw QR code
    await drawEnhancedQRCode(ctx, generatedCardData);
    
    // Add security features
    drawSecurityFeatures(ctx);
    
    // Display the card in preview with animation
    displayEnhancedPreview(canvas);
}

// Enhanced background with gradients and patterns
async function drawEnhancedBackground(ctx) {
    const width = 700;
    const height = 440;
    
    // Main gradient background
    const mainGradient = ctx.createLinearGradient(0, 0, width, height);
    mainGradient.addColorStop(0, '#667eea');
    mainGradient.addColorStop(0.5, '#764ba2');
    mainGradient.addColorStop(1, '#f093fb');
    
    ctx.fillStyle = mainGradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add subtle pattern overlay
    const patternGradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width/2);
    patternGradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
    patternGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
    patternGradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
    
    ctx.fillStyle = patternGradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add corner decorations
    drawCornerDecorations(ctx, width, height);
}

// Corner decorations for premium look
function drawCornerDecorations(ctx, width, height) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 2;
    
    // Top left corner
    ctx.beginPath();
    ctx.moveTo(20, 60);
    ctx.lineTo(20, 20);
    ctx.lineTo(60, 20);
    ctx.stroke();
    
    // Top right corner
    ctx.beginPath();
    ctx.moveTo(width - 60, 20);
    ctx.lineTo(width - 20, 20);
    ctx.lineTo(width - 20, 60);
    ctx.stroke();
    
    // Bottom left corner
    ctx.beginPath();
    ctx.moveTo(20, height - 60);
    ctx.lineTo(20, height - 20);
    ctx.lineTo(60, height - 20);
    ctx.stroke();
    
    // Bottom right corner
    ctx.beginPath();
    ctx.moveTo(width - 60, height - 20);
    ctx.lineTo(width - 20, height - 20);
    ctx.lineTo(width - 20, height - 60);
    ctx.stroke();
}

// Enhanced content drawing
async function drawEnhancedContent(ctx, cardData) {
    const width = 700;
    const height = 440;
    
    // Set text properties
    ctx.textAlign = 'right';
    ctx.fillStyle = 'white';
    
    // Platform title with glow effect
    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ctx.shadowBlur = 10;
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.fillText('أسطورة الشرائح الإلكترونية', width - 40, 60);
    
    // Reset shadow
    ctx.shadowBlur = 0;
    
    // Card type
    ctx.font = '18px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText('شريحة إلكترونية محدودة المدة', width - 40, 90);
    
    // Card number with special formatting
    ctx.font = 'bold 24px monospace';
    ctx.fillStyle = '#FFD700'; // Gold color
    ctx.fillText(cardData.cardNumber, width - 40, 140);
    
    // User name with emphasis
    ctx.font = 'bold 26px Arial, sans-serif';
    ctx.fillStyle = 'white';
    ctx.fillText(cardData.userName, width - 40, 180);
    
    // Country with flag
    ctx.font = '22px Arial, sans-serif';
    const countryText = `${countryFlags[cardData.country]} ${countryNames[cardData.country]}`;
    ctx.fillText(countryText, width - 40, 210);
    
    // Dates section with better layout
    ctx.font = '16px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    
    // Issue date
    ctx.fillText('📅 تاريخ الإصدار:', width - 40, 260);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText(cardData.issueDate, width - 40, 285);
    
    // Expiry date
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText('⏰ تاريخ الانتهاء:', width - 40, 320);
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText(cardData.expiryDate, width - 40, 345);
    
    // Duration
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText(`⏳ صالحة لمدة: ${cardData.duration} يوم`, width - 40, 380);
    
    // Developer info with style
    ctx.font = '14px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.textAlign = 'left';
    ctx.fillText('👨‍💻 المطور: مرتضى', 40, height - 60);
    ctx.fillText('📱 للتواصل: @hd34', 40, height - 40);
    ctx.fillText('🌐 أسطورة الشرائح الإلكترونية', 40, height - 20);
    
    // Add SIM card icon with better design
    drawSIMIcon(ctx, 40, 40);
}

// Enhanced SIM card icon
function drawSIMIcon(ctx, x, y) {
    const width = 80;
    const height = 50;
    
    // Main SIM card body
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(x, y, width, height);
    
    // SIM card notch
    ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.fillRect(x + width - 15, y, 15, 15);
    
    // Contact pads
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    const padWidth = 12;
    const padHeight = 8;
    const startX = x + 10;
    const startY = y + 10;
    
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
            ctx.fillRect(
                startX + col * (padWidth + 2),
                startY + row * (padHeight + 2),
                padWidth,
                padHeight
            );
        }
    }
    
    // Border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, height);
}

// Enhanced QR code generation
async function drawEnhancedQRCode(ctx, cardData) {
    const width = 700;
    const height = 440;
    
    // Comprehensive QR data
    const qrData = {
        platform: 'أسطورة الشرائح الإلكترونية',
        name: cardData.userName,
        country: countryNames[cardData.country],
        countryCode: cardData.country,
        cardNumber: cardData.cardNumber,
        issueDate: cardData.issueDate,
        expiryDate: cardData.expiryDate,
        duration: `${cardData.duration} يوم`,
        phone: cardData.phone || 'غير محدد',
        email: cardData.email || 'غير محدد',
        developer: 'مرتضى',
        contact: '@hd34',
        generatedAt: cardData.generatedAt,
        version: '2.0'
    };
    
    const qrString = JSON.stringify(qrData, null, 2);
    
    try {
        // Create QR code with high quality
        const qrCanvas = document.createElement('canvas');
        await QRCode.toCanvas(qrCanvas, qrString, {
            width: 140,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            },
            errorCorrectionLevel: 'H'
        });
        
        // QR background with glow effect
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        ctx.shadowBlur = 15;
        ctx.fillStyle = 'white';
        ctx.fillRect(30, height - 170, 150, 150);
        
        // Reset shadow
        ctx.shadowBlur = 0;
        
        // QR border
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 2;
        ctx.strokeRect(30, height - 170, 150, 150);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, 35, height - 165, 140, 140);
        
        // QR label with icon
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = '12px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('📱 امسح للقراءة', 105, height - 10);
        
    } catch (error) {
        console.error('QR Code generation failed:', error);
        // Fallback: draw placeholder
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fillRect(30, height - 170, 150, 150);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.font = '16px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('QR Code', 105, height - 95);
    }
}

// Security features
function drawSecurityFeatures(ctx) {
    const width = 700;
    const height = 440;
    
    // Holographic effect
    const holoGradient = ctx.createLinearGradient(0, 0, width, 0);
    holoGradient.addColorStop(0, 'rgba(255, 0, 255, 0.1)');
    holoGradient.addColorStop(0.25, 'rgba(0, 255, 255, 0.1)');
    holoGradient.addColorStop(0.5, 'rgba(255, 255, 0, 0.1)');
    holoGradient.addColorStop(0.75, 'rgba(255, 0, 0, 0.1)');
    holoGradient.addColorStop(1, 'rgba(255, 0, 255, 0.1)');
    
    ctx.fillStyle = holoGradient;
    ctx.fillRect(0, 0, width, height);
    
    // Security watermark
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.font = '48px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.save();
    ctx.translate(width/2, height/2);
    ctx.rotate(-Math.PI/6);
    ctx.fillText('أسطورة الشرائح', 0, 0);
    ctx.restore();
}

// Enhanced card number generation
function generateEnhancedCardNumber() {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const checksum = (parseInt(timestamp.slice(-4)) + parseInt(random)) % 100;
    
    return `${timestamp.slice(-4)}-${random}-${checksum.toString().padStart(2, '0')}`;
}

// Arabic date formatting
function formatArabicDate(date) {
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        timeZone: 'Asia/Baghdad'
    };
    return date.toLocaleDateString('ar-IQ', options);
}

// Enhanced preview display
function displayEnhancedPreview(canvas) {
    if (!cardPreview) return;
    
    // Clear previous content
    cardPreview.innerHTML = '';
    
    // Create container for the card
    const cardContainer = document.createElement('div');
    cardContainer.className = 'card-container';
    cardContainer.style.cssText = `
        position: relative;
        display: inline-block;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        transform: perspective(1000px) rotateY(5deg);
        transition: all 0.3s ease;
    `;
    
    // Create image from canvas
    const img = document.createElement('img');
    img.src = canvas.toDataURL('image/png', 1.0);
    img.style.cssText = `
        width: 100%;
        height: auto;
        display: block;
        border-radius: 20px;
    `;
    
    // Add hover effects
    cardContainer.addEventListener('mouseenter', () => {
        cardContainer.style.transform = 'perspective(1000px) rotateY(0deg) scale(1.05)';
        cardContainer.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.4)';
    });
    
    cardContainer.addEventListener('mouseleave', () => {
        cardContainer.style.transform = 'perspective(1000px) rotateY(5deg) scale(1)';
        cardContainer.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
    });
    
    cardContainer.appendChild(img);
    cardPreview.appendChild(cardContainer);
    
    // Add entrance animation
    cardContainer.classList.add('card-entrance');
}

// Real-time preview update
function updatePreview() {
    const formData = new FormData(cardForm);
    const userName = formData.get('userName')?.trim();
    const country = formData.get('country');
    const duration = formData.get('duration');
    
    if (userName && country && duration) {
        const previewHTML = `
            <div class="electronic-card-preview">
                <div class="card-header">
                    <div class="card-title">أسطورة الشرائح الإلكترونية</div>
                    <div class="card-logo">📱</div>
                </div>
                <div class="card-number">**** **** ****</div>
                <div class="card-info">
                    <div class="info-item">
                        <div class="info-label">الاسم</div>
                        <div class="info-value">${userName}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">الدولة</div>
                        <div class="info-value">${countryFlags[country]} ${countryNames[country]}</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">المدة</div>
                        <div class="info-value">${duration} يوم</div>
                    </div>
                    <div class="info-item">
                        <div class="info-label">الحالة</div>
                        <div class="info-value">معاينة</div>
                    </div>
                </div>
                <div class="card-qr">
                    <div class="qr-placeholder">QR</div>
                </div>
            </div>
        `;
        
        cardPreview.innerHTML = previewHTML;
    }
}

// Loading state management
function showLoadingState(button) {
    const originalText = button.innerHTML;
    button.setAttribute('data-original-text', originalText);
    button.innerHTML = `
        <div class="loading-spinner"></div>
        <span>جاري التوليد...</span>
    `;
    button.disabled = true;
    button.classList.add('loading');
}

function hideLoadingState(button) {
    const originalText = button.getAttribute('data-original-text');
    button.innerHTML = originalText;
    button.disabled = false;
    button.classList.remove('loading');
}

// Success animation
function addSuccessAnimation() {
    // Create success overlay
    const successOverlay = document.createElement('div');
    successOverlay.className = 'success-overlay';
    successOverlay.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✨</div>
            <div class="success-text">تم توليد الشريحة بنجاح!</div>
        </div>
    `;
    
    document.body.appendChild(successOverlay);
    
    // Remove after animation
    setTimeout(() => {
        successOverlay.remove();
    }, 2000);
}

// Download functionality
function downloadCard() {
    if (!generatedCardData) {
        showNotification('❌ لا توجد شريحة للتحميل', 'error');
        return;
    }
    
    const canvas = document.getElementById('cardCanvas');
    if (!canvas) {
        showNotification('❌ خطأ في تحميل الشريحة', 'error');
        return;
    }
    
    try {
        // Create download link
        const link = document.createElement('a');
        const fileName = `electronic-card-${generatedCardData.cardNumber}-${Date.now()}.png`;
        link.download = fileName;
        link.href = canvas.toDataURL('image/png', 1.0);
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification('📥 تم تحميل الشريحة بنجاح!', 'success');
        
        // Add download animation
        addDownloadAnimation();
        
    } catch (error) {
        console.error('Download failed:', error);
        showNotification('❌ فشل في تحميل الشريحة', 'error');
    }
}

// Download animation
function addDownloadAnimation() {
    const downloadIcon = document.createElement('div');
    downloadIcon.className = 'download-animation';
    downloadIcon.innerHTML = '📥';
    
    document.body.appendChild(downloadIcon);
    
    setTimeout(() => {
        downloadIcon.remove();
    }, 1500);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Add icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type] || icons.info}</span>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    // Style notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '12px',
        color: 'white',
        fontWeight: '600',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        maxWidth: '350px',
        wordWrap: 'break-word',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)'
    });
    
    // Set background color based on type
    const colors = {
        success: 'linear-gradient(135deg, #28a745, #20c997)',
        error: 'linear-gradient(135deg, #dc3545, #fd7e14)',
        warning: 'linear-gradient(135deg, #ffc107, #fd7e14)',
        info: 'linear-gradient(135deg, #17a2b8, #6f42c1)'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(0)';
    });
    
    // Auto remove with fade out
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Form animations
function addFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(30px)';
        group.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100 + 200);
    });
}

// Page animations
function addPageAnimations() {
    // Hero section animation
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroFeatures = document.querySelector('.hero-features');
    
    if (heroTitle) {
        heroTitle.style.opacity = '0';
        heroTitle.style.transform = 'translateY(-50px)';
        heroTitle.style.transition = 'all 1s ease';
        
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroSubtitle) {
        heroSubtitle.style.opacity = '0';
        heroSubtitle.style.transform = 'translateY(-30px)';
        heroSubtitle.style.transition = 'all 1s ease';
        
        setTimeout(() => {
            heroSubtitle.style.opacity = '1';
            heroSubtitle.style.transform = 'translateY(0)';
        }, 600);
    }
    
    if (heroFeatures) {
        heroFeatures.style.opacity = '0';
        heroFeatures.style.transform = 'translateY(-20px)';
        heroFeatures.style.transition = 'all 1s ease';
        
        setTimeout(() => {
            heroFeatures.style.opacity = '1';
            heroFeatures.style.transform = 'translateY(0)';
        }, 900);
    }
    
    // Add floating animation to features
    const features = document.querySelectorAll('.feature');
    features.forEach((feature, index) => {
        feature.style.animation = `float 3s ease-in-out infinite ${index * 0.5}s`;
    });
}

// Add Canvas roundRect polyfill for older browsers
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
        this.beginPath();
        this.moveTo(x + radius, y);
        this.lineTo(x + width - radius, y);
        this.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.lineTo(x + width, y + height - radius);
        this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.lineTo(x + radius, y + height);
        this.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.lineTo(x, y + radius);
        this.quadraticCurveTo(x, y, x + radius, y);
        this.closePath();
    };
}

// Error handling for missing QRCode library
if (typeof QRCode === 'undefined') {
    console.warn('QRCode library not loaded. QR codes will not be generated.');
    window.QRCode = {
        toCanvas: async function(canvas, text, options) {
            // Fallback implementation
            const ctx = canvas.getContext('2d');
            canvas.width = options.width || 100;
            canvas.height = options.width || 100;
            ctx.fillStyle = options.color?.light || '#FFFFFF';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = options.color?.dark || '#000000';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('QR', canvas.width/2, canvas.height/2);
        }
    };
}

