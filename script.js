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

// DOM elements
const cardForm = document.getElementById('cardForm');
const cardPreview = document.getElementById('cardPreview');
const downloadSection = document.getElementById('downloadSection');
const downloadBtn = document.getElementById('downloadBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    addFormAnimations();
});

// Setup event listeners
function setupEventListeners() {
    cardForm.addEventListener('submit', handleFormSubmit);
    downloadBtn.addEventListener('click', downloadCard);
    
    // Add real-time preview updates
    const inputs = cardForm.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', updatePreview);
        input.addEventListener('change', updatePreview);
    });
}

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(cardForm);
    const cardData = {
        userName: formData.get('userName').trim(),
        country: formData.get('country'),
        duration: parseInt(formData.get('duration')),
        phone: formData.get('phone').trim(),
        email: formData.get('email').trim()
    };
    
    // Validate required fields
    if (!cardData.userName || !cardData.country || !cardData.duration) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = cardForm.querySelector('.generate-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<div class="loading"></div> جاري التوليد...';
    submitBtn.disabled = true;
    
    try {
        // Generate card
        await generateCard(cardData);
        showNotification('تم توليد الشريحة بنجاح!', 'success');
        downloadSection.style.display = 'block';
        downloadSection.classList.add('fade-in');
    } catch (error) {
        console.error('Error generating card:', error);
        showNotification('حدث خطأ أثناء توليد الشريحة', 'error');
    } finally {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// Generate electronic card
async function generateCard(cardData) {
    const canvas = document.getElementById('cardCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 700;
    canvas.height = 440;
    
    // Calculate dates
    const issueDate = new Date();
    const expiryDate = new Date();
    expiryDate.setDate(issueDate.getDate() + cardData.duration);
    
    // Generate unique card number
    const cardNumber = generateCardNumber();
    
    // Store card data globally
    generatedCardData = {
        ...cardData,
        cardNumber,
        issueDate: formatDate(issueDate),
        expiryDate: formatDate(expiryDate),
        issueDateObj: issueDate,
        expiryDateObj: expiryDate
    };
    
    // Draw card background
    drawCardBackground(ctx, canvas.width, canvas.height);
    
    // Draw card content
    await drawCardContent(ctx, generatedCardData);
    
    // Generate and draw QR code
    await drawQRCode(ctx, generatedCardData);
    
    // Display the card in preview
    displayCardPreview(canvas);
}

// Draw card background
function drawCardBackground(ctx, width, height) {
    // Create gradient background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add border radius effect
    ctx.globalCompositeOperation = 'destination-in';
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, 30);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    
    // Add shimmer effect
    const shimmerGradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width);
    shimmerGradient.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
    shimmerGradient.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
    
    ctx.fillStyle = shimmerGradient;
    ctx.fillRect(0, 0, width, height);
}

// Draw card content
async function drawCardContent(ctx, cardData) {
    const canvas = ctx.canvas;
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.fillStyle = 'white';
    ctx.textAlign = 'right';
    
    // Platform title
    ctx.font = 'bold 24px Cairo, Arial';
    ctx.fillText('أسطورة الشرائح الإلكترونية', width - 40, 50);
    
    // Card type
    ctx.font = '18px Cairo, Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillText('شريحة إلكترونية محدودة المدة', width - 40, 80);
    
    // Card number
    ctx.font = 'bold 28px monospace';
    ctx.fillStyle = 'white';
    ctx.fillText(cardData.cardNumber, width - 40, 130);
    
    // User name
    ctx.font = 'bold 22px Cairo, Arial';
    ctx.fillText(cardData.userName, width - 40, 170);
    
    // Country with flag
    ctx.font = '20px Cairo, Arial';
    const countryText = `${countryFlags[cardData.country]} ${countryNames[cardData.country]}`;
    ctx.fillText(countryText, width - 40, 200);
    
    // Dates section
    ctx.font = '16px Cairo, Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    
    // Issue date
    ctx.fillText('تاريخ الإصدار:', width - 40, 250);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Cairo, Arial';
    ctx.fillText(cardData.issueDate, width - 40, 275);
    
    // Expiry date
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px Cairo, Arial';
    ctx.fillText('تاريخ الانتهاء:', width - 40, 310);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Cairo, Arial';
    ctx.fillText(cardData.expiryDate, width - 40, 335);
    
    // Duration
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '16px Cairo, Arial';
    ctx.fillText(`صالحة لمدة: ${cardData.duration} يوم`, width - 40, 370);
    
    // Developer info
    ctx.font = '14px Cairo, Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.textAlign = 'left';
    ctx.fillText('المطور: مرتضى', 40, height - 60);
    ctx.fillText('للتواصل: @hd34', 40, height - 40);
    
    // SIM card icon (simplified)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(40, 40, 60, 40);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillRect(45, 45, 50, 30);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fillRect(50, 50, 15, 10);
    ctx.fillRect(70, 50, 15, 10);
    ctx.fillRect(50, 65, 15, 10);
    ctx.fillRect(70, 65, 15, 10);
}

// Generate and draw QR code
async function drawQRCode(ctx, cardData) {
    const qrData = {
        name: cardData.userName,
        country: countryNames[cardData.country],
        cardNumber: cardData.cardNumber,
        issueDate: cardData.issueDate,
        expiryDate: cardData.expiryDate,
        duration: `${cardData.duration} يوم`,
        platform: 'أسطورة الشرائح الإلكترونية',
        developer: 'مرتضى',
        contact: '@hd34'
    };
    
    const qrString = JSON.stringify(qrData, null, 2);
    
    // Create QR code
    const qrCanvas = document.createElement('canvas');
    await QRCode.toCanvas(qrCanvas, qrString, {
        width: 120,
        margin: 1,
        color: {
            dark: '#000000',
            light: '#FFFFFF'
        }
    });
    
    // Draw QR background
    ctx.fillStyle = 'white';
    ctx.fillRect(40, height - 160, 130, 130);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.lineWidth = 2;
    ctx.strokeRect(40, height - 160, 130, 130);
    
    // Draw QR code
    ctx.drawImage(qrCanvas, 45, height - 155, 120, 120);
    
    // QR label
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '12px Cairo, Arial';
    ctx.textAlign = 'center';
    ctx.fillText('امسح للقراءة', 105, height - 15);
}

// Display card preview
function displayCardPreview(canvas) {
    const cardPreview = document.getElementById('cardPreview');
    
    // Clear previous content
    cardPreview.innerHTML = '';
    
    // Create image from canvas
    const img = document.createElement('img');
    img.src = canvas.toDataURL();
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
    img.style.borderRadius = '15px';
    img.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    img.classList.add('scale-in');
    
    cardPreview.appendChild(img);
}

// Update preview in real-time
function updatePreview() {
    const formData = new FormData(cardForm);
    const userName = formData.get('userName')?.trim();
    const country = formData.get('country');
    const duration = formData.get('duration');
    
    if (userName && country && duration) {
        // Show a simple preview
        const previewHTML = `
            <div class="electronic-card fade-in">
                <div class="card-header">
                    <div class="card-title">أسطورة الشرائح الإلكترونية</div>
                    <div class="card-logo">📱</div>
                </div>
                <div class="card-number">**** **** **** ****</div>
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
                    <div style="width: 100%; height: 100%; background: #f0f0f0; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 10px; color: #999;">QR</div>
                </div>
            </div>
        `;
        
        cardPreview.innerHTML = previewHTML;
    }
}

// Download card
function downloadCard() {
    if (!generatedCardData) {
        showNotification('لا توجد شريحة للتحميل', 'error');
        return;
    }
    
    const canvas = document.getElementById('cardCanvas');
    const link = document.createElement('a');
    link.download = `electronic-card-${generatedCardData.cardNumber}.png`;
    link.href = canvas.toDataURL();
    link.click();
    
    showNotification('تم تحميل الشريحة بنجاح!', 'success');
}

// Generate unique card number
function generateCardNumber() {
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${timestamp.slice(0, 4)} ${timestamp.slice(4)} ${random.slice(0, 2)}${random.slice(2)}`;
}

// Format date
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        timeZone: 'Asia/Baghdad'
    };
    return date.toLocaleDateString('ar-IQ', options);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '10px',
        color: 'white',
        fontWeight: '600',
        zIndex: '10000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.background = '#28a745';
            break;
        case 'error':
            notification.style.background = '#dc3545';
            break;
        default:
            notification.style.background = '#667eea';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add form animations
function addFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        group.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Add Canvas roundRect polyfill for older browsers
if (!CanvasRenderingContext2D.prototype.roundRect) {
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

