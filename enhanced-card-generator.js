// Enhanced Realistic Card Generator
// Developer: Murtaza (@hd34)

// Enhanced card generation with more realistic features
async function generateUltraRealisticCard(cardData) {
    const canvas = document.getElementById('cardCanvas');
    if (!canvas) {
        throw new Error('Canvas element not found');
    }
    
    const ctx = canvas.getContext('2d');
    
    // Set ultra high resolution for premium quality
    const scale = 3;
    canvas.width = 800 * scale;
    canvas.height = 500 * scale;
    canvas.style.width = '800px';
    canvas.style.height = '500px';
    ctx.scale(scale, scale);
    
    // Generate comprehensive card data
    const enhancedCardData = await generateEnhancedCardData(cardData);
    
    // Clear canvas
    ctx.clearRect(0, 0, 800, 500);
    
    // Draw ultra realistic background
    await drawUltraRealisticBackground(ctx);
    
    // Draw security layers
    await drawSecurityLayers(ctx);
    
    // Draw main card content
    await drawRealisticCardContent(ctx, enhancedCardData);
    
    // Draw enhanced QR code with security features
    await drawSecurityQRCode(ctx, enhancedCardData);
    
    // Add holographic effects
    drawHolographicEffects(ctx);
    
    // Add micro-text security features
    drawMicroTextSecurity(ctx);
    
    // Store enhanced data globally
    generatedCardData = enhancedCardData;
    
    // Display with premium animation
    displayPremiumCard(canvas);
}

// Generate comprehensive card data
async function generateEnhancedCardData(cardData) {
    const now = new Date();
    const issueDate = new Date(now);
    const expiryDate = new Date(now);
    expiryDate.setDate(issueDate.getDate() + cardData.duration);
    
    // Generate realistic card number with check digit
    const cardNumber = generateRealisticCardNumber();
    
    // Generate security features
    const securityCode = generateSecurityCode();
    const batchNumber = generateBatchNumber();
    const serialNumber = generateSerialNumber();
    
    return {
        ...cardData,
        cardNumber,
        securityCode,
        batchNumber,
        serialNumber,
        issueDate: formatPremiumDate(issueDate),
        expiryDate: formatPremiumDate(expiryDate),
        issueDateObj: issueDate,
        expiryDateObj: expiryDate,
        issueTime: formatTime(issueDate),
        expiryTime: formatTime(expiryDate),
        timezone: 'GMT+3',
        generatedAt: now.toISOString(),
        version: '3.0',
        cardType: 'PREMIUM',
        status: 'ACTIVE',
        region: getRegionFromCountry(cardData.country),
        operator: 'أسطورة الشرائح',
        technology: '5G/4G/3G',
        encryption: 'AES-256',
        validationHash: generateValidationHash(cardData)
    };
}

// Generate realistic card number with proper formatting
function generateRealisticCardNumber() {
    const prefix = '8964'; // Unique prefix for our platform
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const checkDigit = calculateLuhnCheckDigit(prefix + timestamp + random);
    
    const fullNumber = prefix + timestamp + random + checkDigit;
    
    // Format as groups of 4
    return fullNumber.replace(/(.{4})/g, '$1 ').trim();
}

// Calculate Luhn check digit for card validation
function calculateLuhnCheckDigit(number) {
    let sum = 0;
    let alternate = false;
    
    for (let i = number.length - 1; i >= 0; i--) {
        let n = parseInt(number.charAt(i));
        
        if (alternate) {
            n *= 2;
            if (n > 9) {
                n = (n % 10) + 1;
            }
        }
        
        sum += n;
        alternate = !alternate;
    }
    
    return (10 - (sum % 10)) % 10;
}

// Generate security code
function generateSecurityCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Generate batch number
function generateBatchNumber() {
    const year = new Date().getFullYear().toString().slice(-2);
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    const batch = Math.floor(Math.random() * 999).toString().padStart(3, '0');
    return `B${year}${month}${batch}`;
}

// Generate serial number
function generateSerialNumber() {
    const prefix = 'ASE'; // أسطورة الشرائح الإلكترونية
    const number = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
    return `${prefix}${number}`;
}

// Get region from country
function getRegionFromCountry(country) {
    const regions = {
        // Arab countries
        'iraq': 'الشرق الأوسط',
        'egypt': 'الشرق الأوسط',
        'syria': 'الشرق الأوسط',
        'yemen': 'الشرق الأوسط',
        'saudi': 'الخليج العربي',
        'uae': 'الخليج العربي',
        'jordan': 'الشرق الأوسط',
        'lebanon': 'الشرق الأوسط',
        'kuwait': 'الخليج العربي',
        'qatar': 'الخليج العربي',
        'bahrain': 'الخليج العربي',
        'oman': 'الخليج العربي',
        'morocco': 'شمال أفريقيا',
        'algeria': 'شمال أفريقيا',
        'tunisia': 'شمال أفريقيا',
        'libya': 'شمال أفريقيا',
        'sudan': 'شمال أفريقيا',
        // Foreign countries
        'usa': 'أمريكا الشمالية',
        'turkey': 'أوروبا وآسيا',
        'malaysia': 'جنوب شرق آسيا',
        'france': 'أوروبا الغربية',
        'switzerland': 'أوروبا الوسطى',
        'australia': 'أوقيانوسيا',
        'germany': 'أوروبا الوسطى',
        'italy': 'أوروبا الجنوبية',
        'spain': 'أوروبا الجنوبية',
        'canada': 'أمريكا الشمالية',
        'japan': 'شرق آسيا',
        'korea': 'شرق آسيا'
    };
    
    return regions[country] || 'منطقة دولية';
}

// Generate validation hash
function generateValidationHash(cardData) {
    const dataString = `${cardData.userName}-${cardData.country}-${cardData.duration}-${Date.now()}`;
    let hash = 0;
    for (let i = 0; i < dataString.length; i++) {
        const char = dataString.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16).toUpperCase().padStart(8, '0');
}

// Format premium date
function formatPremiumDate(date) {
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        timeZone: 'Asia/Baghdad'
    };
    return date.toLocaleDateString('ar-IQ', options);
}

// Format time
function formatTime(date) {
    const options = { 
        hour: '2-digit', 
        minute: '2-digit',
        timeZone: 'Asia/Baghdad'
    };
    return date.toLocaleTimeString('ar-IQ', options);
}

// Draw ultra realistic background
async function drawUltraRealisticBackground(ctx) {
    const width = 800;
    const height = 500;
    
    // Base gradient with multiple stops
    const baseGradient = ctx.createLinearGradient(0, 0, width, height);
    baseGradient.addColorStop(0, '#1e3c72');
    baseGradient.addColorStop(0.25, '#2a5298');
    baseGradient.addColorStop(0.5, '#667eea');
    baseGradient.addColorStop(0.75, '#764ba2');
    baseGradient.addColorStop(1, '#f093fb');
    
    ctx.fillStyle = baseGradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add texture overlay
    const textureGradient = ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width/2);
    textureGradient.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
    textureGradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.08)');
    textureGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.05)');
    textureGradient.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
    
    ctx.fillStyle = textureGradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add geometric patterns
    drawGeometricPatterns(ctx, width, height);
    
    // Add corner radius
    ctx.globalCompositeOperation = 'destination-in';
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, 25);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
}

// Draw geometric patterns for premium look
function drawGeometricPatterns(ctx, width, height) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    
    // Grid pattern
    for (let x = 0; x < width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    
    for (let y = 0; y < height; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    
    // Diagonal lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = -height; i < width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + height, height);
        ctx.stroke();
    }
}

// Draw security layers
async function drawSecurityLayers(ctx) {
    const width = 800;
    const height = 500;
    
    // Security border
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 5]);
    ctx.strokeRect(15, 15, width - 30, height - 30);
    ctx.setLineDash([]);
    
    // Inner security border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(25, 25, width - 50, height - 50);
    
    // Security watermark
    ctx.save();
    ctx.globalAlpha = 0.03;
    ctx.fillStyle = 'white';
    ctx.font = '120px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.translate(width/2, height/2);
    ctx.rotate(-Math.PI/6);
    ctx.fillText('أسطورة', 0, -20);
    ctx.fillText('الشرائح', 0, 60);
    ctx.restore();
}

// Draw realistic card content
async function drawRealisticCardContent(ctx, cardData) {
    const width = 800;
    const height = 500;
    
    // Platform header with premium styling
    ctx.fillStyle = 'white';
    ctx.font = 'bold 32px Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    ctx.fillText('أسطورة الشرائح الإلكترونية', width - 50, 70);
    
    // Reset shadow
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    
    // Card type badge
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(width - 200, 85, 150, 25);
    ctx.fillStyle = '#000';
    ctx.font = 'bold 14px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PREMIUM CARD', width - 125, 102);
    
    // Card number with premium formatting
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 28px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(cardData.cardNumber, width - 50, 150);
    
    // User information section
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.fillText(cardData.userName, width - 50, 190);
    
    // Country with flag
    ctx.font = '20px Arial, sans-serif';
    const countryText = `${countryFlags[cardData.country]} ${countryNames[cardData.country]}`;
    ctx.fillText(countryText, width - 50, 220);
    
    // Region
    ctx.font = '16px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fillText(`المنطقة: ${cardData.region}`, width - 50, 245);
    
    // Technology support
    ctx.fillText(`التقنية: ${cardData.technology}`, width - 50, 270);
    
    // Dates section with enhanced layout
    ctx.font = '16px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    
    // Issue date and time
    ctx.fillText('📅 تاريخ الإصدار:', width - 50, 310);
    ctx.fillStyle = 'white';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText(`${cardData.issueDate} - ${cardData.issueTime}`, width - 50, 335);
    
    // Expiry date and time
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText('⏰ تاريخ الانتهاء:', width - 50, 365);
    ctx.fillStyle = '#FFD700';
    ctx.font = 'bold 16px Arial, sans-serif';
    ctx.fillText(`${cardData.expiryDate} - ${cardData.expiryTime}`, width - 50, 390);
    
    // Duration and status
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText(`⏳ المدة: ${cardData.duration} يوم`, width - 50, 420);
    
    // Status indicator
    ctx.fillStyle = '#00FF00';
    ctx.fillText(`🟢 الحالة: ${cardData.status}`, width - 50, 445);
    
    // Security information (left side)
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.font = '12px Arial, sans-serif';
    
    ctx.fillText(`رقم الأمان: ${cardData.securityCode}`, 50, 350);
    ctx.fillText(`رقم الدفعة: ${cardData.batchNumber}`, 50, 370);
    ctx.fillText(`الرقم التسلسلي: ${cardData.serialNumber}`, 50, 390);
    ctx.fillText(`التشفير: ${cardData.encryption}`, 50, 410);
    ctx.fillText(`رمز التحقق: ${cardData.validationHash}`, 50, 430);
    
    // Developer info with enhanced styling
    ctx.font = '14px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText('👨‍💻 المطور: مرتضى', 50, height - 60);
    ctx.fillText('📱 للتواصل: @hd34', 50, height - 40);
    ctx.fillText('🌐 أسطورة الشرائح الإلكترونية', 50, height - 20);
    
    // Enhanced SIM card icon
    drawEnhancedSIMIcon(ctx, 50, 50);
}

// Enhanced SIM card icon with more details
function drawEnhancedSIMIcon(ctx, x, y) {
    const width = 100;
    const height = 65;
    
    // Main SIM card body with gradient
    const simGradient = ctx.createLinearGradient(x, y, x + width, y + height);
    simGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    simGradient.addColorStop(1, 'rgba(255, 255, 255, 0.1)');
    
    ctx.fillStyle = simGradient;
    ctx.fillRect(x, y, width, height);
    
    // SIM card notch
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fillRect(x + width - 20, y, 20, 20);
    
    // Contact pads with metallic effect
    const padGradient = ctx.createLinearGradient(x, y, x + width, y + height);
    padGradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
    padGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.6)');
    padGradient.addColorStop(1, 'rgba(255, 215, 0, 0.4)');
    
    ctx.fillStyle = padGradient;
    const padWidth = 15;
    const padHeight = 10;
    const startX = x + 15;
    const startY = y + 15;
    
    for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 4; col++) {
            ctx.fillRect(
                startX + col * (padWidth + 3),
                startY + row * (padHeight + 3),
                padWidth,
                padHeight
            );
        }
    }
    
    // SIM card border with glow
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = 2;
    ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
    ctx.shadowBlur = 5;
    ctx.strokeRect(x, y, width, height);
    ctx.shadowBlur = 0;
    
    // SIM text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = '10px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SIM', x + width/2, y + height - 5);
}

// Draw security QR code with enhanced features
async function drawSecurityQRCode(ctx, cardData) {
    const width = 800;
    const height = 500;
    
    // Comprehensive QR data with security features
    const qrData = {
        platform: 'أسطورة الشرائح الإلكترونية',
        version: cardData.version,
        cardType: cardData.cardType,
        name: cardData.userName,
        country: countryNames[cardData.country],
        countryCode: cardData.country,
        region: cardData.region,
        cardNumber: cardData.cardNumber,
        securityCode: cardData.securityCode,
        batchNumber: cardData.batchNumber,
        serialNumber: cardData.serialNumber,
        issueDate: cardData.issueDate,
        expiryDate: cardData.expiryDate,
        issueTime: cardData.issueTime,
        expiryTime: cardData.expiryTime,
        timezone: cardData.timezone,
        duration: `${cardData.duration} يوم`,
        status: cardData.status,
        technology: cardData.technology,
        encryption: cardData.encryption,
        phone: cardData.phone || 'غير محدد',
        email: cardData.email || 'غير محدد',
        operator: cardData.operator,
        developer: 'مرتضى',
        contact: '@hd34',
        validationHash: cardData.validationHash,
        generatedAt: cardData.generatedAt,
        checksum: generateQRChecksum(cardData)
    };
    
    const qrString = JSON.stringify(qrData, null, 1);
    
    try {
        // Create high-quality QR code
        const qrCanvas = document.createElement('canvas');
        await QRCode.toCanvas(qrCanvas, qrString, {
            width: 180,
            margin: 3,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            },
            errorCorrectionLevel: 'H'
        });
        
        // QR background with premium styling
        const qrX = 50;
        const qrY = height - 220;
        const qrSize = 170;
        
        // Outer glow
        ctx.shadowColor = 'rgba(255, 215, 0, 0.5)';
        ctx.shadowBlur = 20;
        ctx.fillStyle = 'white';
        ctx.fillRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 10);
        
        // Reset shadow
        ctx.shadowBlur = 0;
        
        // QR border with gradient
        const borderGradient = ctx.createLinearGradient(qrX, qrY, qrX + qrSize, qrY + qrSize);
        borderGradient.addColorStop(0, '#FFD700');
        borderGradient.addColorStop(0.5, '#FFA500');
        borderGradient.addColorStop(1, '#FFD700');
        
        ctx.strokeStyle = borderGradient;
        ctx.lineWidth = 3;
        ctx.strokeRect(qrX - 5, qrY - 5, qrSize + 10, qrSize + 10);
        
        // Inner white background
        ctx.fillStyle = 'white';
        ctx.fillRect(qrX, qrY, qrSize, qrSize);
        
        // Draw QR code
        ctx.drawImage(qrCanvas, qrX + 5, qrY + 5, qrSize - 10, qrSize - 10);
        
        // QR label with enhanced styling
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = 'bold 14px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🔒 امسح للتحقق من الأمان', qrX + qrSize/2, qrY + qrSize + 20);
        
        // Security level indicator
        ctx.fillStyle = '#00FF00';
        ctx.font = '12px Arial, sans-serif';
        ctx.fillText('🛡️ مستوى الأمان: عالي', qrX + qrSize/2, qrY + qrSize + 40);
        
    } catch (error) {
        console.error('Enhanced QR Code generation failed:', error);
        // Enhanced fallback
        drawPremiumQRFallback(ctx, qrX, qrY, qrSize);
    }
}

// Generate QR checksum
function generateQRChecksum(cardData) {
    const dataString = `${cardData.cardNumber}${cardData.securityCode}${cardData.validationHash}`;
    let checksum = 0;
    for (let i = 0; i < dataString.length; i++) {
        checksum += dataString.charCodeAt(i);
    }
    return (checksum % 10000).toString().padStart(4, '0');
}

// Premium QR fallback
function drawPremiumQRFallback(ctx, x, y, size) {
    // Gradient background
    const fallbackGradient = ctx.createLinearGradient(x, y, x + size, y + size);
    fallbackGradient.addColorStop(0, '#f0f0f0');
    fallbackGradient.addColorStop(1, '#e0e0e0');
    
    ctx.fillStyle = fallbackGradient;
    ctx.fillRect(x, y, size, size);
    
    // QR pattern simulation
    ctx.fillStyle = '#000';
    const cellSize = size / 20;
    for (let i = 0; i < 20; i++) {
        for (let j = 0; j < 20; j++) {
            if ((i + j) % 3 === 0) {
                ctx.fillRect(x + i * cellSize, y + j * cellSize, cellSize, cellSize);
            }
        }
    }
    
    // Center logo
    ctx.fillStyle = 'white';
    ctx.fillRect(x + size/2 - 20, y + size/2 - 20, 40, 40);
    ctx.fillStyle = '#000';
    ctx.font = '16px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('QR', x + size/2, y + size/2 + 5);
}

// Draw holographic effects
function drawHolographicEffects(ctx) {
    const width = 800;
    const height = 500;
    
    // Holographic gradient overlay
    const holoGradient = ctx.createLinearGradient(0, 0, width, height);
    holoGradient.addColorStop(0, 'rgba(255, 0, 255, 0.08)');
    holoGradient.addColorStop(0.2, 'rgba(0, 255, 255, 0.08)');
    holoGradient.addColorStop(0.4, 'rgba(255, 255, 0, 0.08)');
    holoGradient.addColorStop(0.6, 'rgba(255, 0, 0, 0.08)');
    holoGradient.addColorStop(0.8, 'rgba(0, 255, 0, 0.08)');
    holoGradient.addColorStop(1, 'rgba(0, 0, 255, 0.08)');
    
    ctx.fillStyle = holoGradient;
    ctx.fillRect(0, 0, width, height);
    
    // Holographic lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    
    for (let i = 0; i < width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 50, height);
        ctx.stroke();
    }
}

// Draw micro-text security features
function drawMicroTextSecurity(ctx) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.font = '8px Arial, sans-serif';
    ctx.textAlign = 'left';
    
    const microText = 'أسطورة الشرائح الإلكترونية - PREMIUM SECURITY - مرتضى - @hd34 - ';
    let x = 0;
    
    // Top micro-text
    while (x < 800) {
        ctx.fillText(microText, x, 10);
        x += ctx.measureText(microText).width;
    }
    
    // Bottom micro-text
    x = 0;
    while (x < 800) {
        ctx.fillText(microText, x, 490);
        x += ctx.measureText(microText).width;
    }
    
    // Side micro-text (vertical)
    ctx.save();
    ctx.translate(10, 250);
    ctx.rotate(-Math.PI/2);
    x = 0;
    while (x < 400) {
        ctx.fillText(microText, x, 0);
        x += ctx.measureText(microText).width;
    }
    ctx.restore();
    
    ctx.save();
    ctx.translate(790, 250);
    ctx.rotate(Math.PI/2);
    x = 0;
    while (x < 400) {
        ctx.fillText(microText, x, 0);
        x += ctx.measureText(microText).width;
    }
    ctx.restore();
}

// Display premium card with advanced animation
function displayPremiumCard(canvas) {
    if (!cardPreview) return;
    
    // Clear previous content
    cardPreview.innerHTML = '';
    
    // Create premium container
    const cardContainer = document.createElement('div');
    cardContainer.className = 'premium-card-container';
    cardContainer.style.cssText = `
        position: relative;
        display: inline-block;
        border-radius: 25px;
        overflow: hidden;
        box-shadow: 
            0 25px 50px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 215, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.2);
        transform: perspective(1000px) rotateY(5deg) rotateX(2deg);
        transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        background: linear-gradient(145deg, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0.1));
        backdrop-filter: blur(10px);
    `;
    
    // Create image from canvas
    const img = document.createElement('img');
    img.src = canvas.toDataURL('image/png', 1.0);
    img.style.cssText = `
        width: 100%;
        height: auto;
        display: block;
        border-radius: 25px;
    `;
    
    // Add premium hover effects
    cardContainer.addEventListener('mouseenter', () => {
        cardContainer.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1.05)';
        cardContainer.style.boxShadow = `
            0 35px 70px rgba(0, 0, 0, 0.5),
            0 0 0 1px rgba(255, 215, 0, 0.5),
            inset 0 1px 0 rgba(255, 255, 255, 0.3),
            0 0 50px rgba(102, 126, 234, 0.3)
        `;
    });
    
    cardContainer.addEventListener('mouseleave', () => {
        cardContainer.style.transform = 'perspective(1000px) rotateY(5deg) rotateX(2deg) scale(1)';
        cardContainer.style.boxShadow = `
            0 25px 50px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 215, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.2)
        `;
    });
    
    // Add premium shine effect
    const shineOverlay = document.createElement('div');
    shineOverlay.style.cssText = `
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
        transition: left 0.6s ease;
        pointer-events: none;
        border-radius: 25px;
    `;
    
    cardContainer.addEventListener('mouseenter', () => {
        shineOverlay.style.left = '100%';
    });
    
    cardContainer.addEventListener('mouseleave', () => {
        setTimeout(() => {
            shineOverlay.style.left = '-100%';
        }, 200);
    });
    
    cardContainer.appendChild(img);
    cardContainer.appendChild(shineOverlay);
    cardPreview.appendChild(cardContainer);
    
    // Add premium entrance animation
    cardContainer.classList.add('premium-card-entrance');
    
    // Add floating animation
    setTimeout(() => {
        cardContainer.style.animation = 'premiumFloat 6s ease-in-out infinite';
    }, 1000);
}

// Add premium CSS animations
const premiumStyles = document.createElement('style');
premiumStyles.textContent = `
    @keyframes premiumFloat {
        0%, 100% { transform: perspective(1000px) rotateY(5deg) rotateX(2deg) translateY(0px); }
        50% { transform: perspective(1000px) rotateY(5deg) rotateX(2deg) translateY(-10px); }
    }
    
    .premium-card-entrance {
        animation: premiumCardEntrance 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    @keyframes premiumCardEntrance {
        0% {
            opacity: 0;
            transform: perspective(1000px) rotateY(90deg) rotateX(45deg) scale(0.3);
        }
        50% {
            opacity: 0.8;
            transform: perspective(1000px) rotateY(45deg) rotateX(20deg) scale(0.8);
        }
        100% {
            opacity: 1;
            transform: perspective(1000px) rotateY(5deg) rotateX(2deg) scale(1);
        }
    }
`;

document.head.appendChild(premiumStyles);

// Replace the original generateEnhancedCard function
window.generateEnhancedCard = generateUltraRealisticCard;

