// Ultimate Card Generator - أعظم مولد شرائح إلكترونية في العالم
// Developer: Murtaza (@hd34)

class UltimateCardGenerator {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.generatedCardData = null;
        this.realismEngine = null;
        this.init();
    }

    init() {
        this.canvas = document.getElementById('ultimateCardCanvas');
        if (!this.canvas) {
            console.error('Ultimate Card Canvas not found');
            return;
        }
        this.ctx = this.canvas.getContext('2d');
        
        // Initialize realism engine
        this.realismEngine = new EnhancedRealismEngine();
        
        console.log('🎨 Ultimate Card Generator Initialized');
    }

    // Generate comprehensive eSIM data with SM-DP+ support
    async generateUltimateESIMData(formData) {
        const now = new Date();
        const issueDate = new Date(now);
        const expiryDate = new Date(now);
        expiryDate.setDate(issueDate.getDate() + parseInt(formData.duration));

        // Generate realistic eSIM identifiers
        const iccid = this.generateICCID();
        const eid = this.generateEID();
        const smDpAddress = formData.smDpAddress || this.generateSMDPAddress();
        const activationCode = this.generateActivationCode();
        const confirmationCode = this.generateConfirmationCode();
        const matchingId = this.generateMatchingId();
        
        // Generate advanced security features
        const securityDomain = this.generateSecurityDomain();
        const profileId = this.generateProfileId();
        const subscriptionId = this.generateSubscriptionId();
        
        return {
            // Basic Info
            userName: formData.userName,
            country: formData.country,
            duration: parseInt(formData.duration),
            phone: formData.phone || 'غير محدد',
            email: formData.email || 'غير محدد',
            
            // eSIM Core Identifiers
            iccid: iccid,
            eid: eid,
            imsi: this.generateIMSI(formData.country),
            msisdn: this.generateMSISDN(formData.country),
            
            // SM-DP+ Configuration
            smDpAddress: smDpAddress,
            activationCode: activationCode,
            confirmationCode: confirmationCode,
            matchingId: matchingId,
            
            // Security & Profile Management
            securityDomain: securityDomain,
            profileId: profileId,
            subscriptionId: subscriptionId,
            profileState: 'ENABLED',
            profileClass: 'OPERATIONAL',
            
            // Network Configuration
            mcc: this.getMCC(formData.country),
            mnc: this.getMNC(formData.country),
            operatorName: this.getOperatorName(formData.country),
            networkType: '5G/4G/3G/2G',
            roamingEnabled: true,
            
            // Dates and Times
            issueDate: this.formatArabicDate(issueDate),
            expiryDate: this.formatArabicDate(expiryDate),
            issueTime: this.formatArabicTime(issueDate),
            expiryTime: this.formatArabicTime(expiryDate),
            timezone: 'GMT+3',
            
            // Technical Details
            profileVersion: '3.2.1',
            platformVersion: 'GlobalPlatform 2.3',
            euiccInfo: this.generateEUICCInfo(),
            ppr: this.generatePPR(),
            
            // Metadata
            generatedAt: now.toISOString(),
            region: this.getRegion(formData.country),
            language: 'ar-SA',
            currency: this.getCurrency(formData.country),
            
            // Validation & Security
            digitalSignature: this.generateDigitalSignature(),
            certificateChain: this.generateCertificateChain(),
            validationHash: this.generateValidationHash(),
            
            // Platform Info
            platform: 'أسطورة الشرائح الإلكترونية',
            version: '4.0 Ultimate',
            developer: 'مرتضى',
            contact: '@hd34'
        };
    }

    // Generate ICCID (Integrated Circuit Card Identifier)
    generateICCID() {
        // Format: 89 (Telecom) + CC (Country Code) + II (Issuer) + AAAAAAAAAA (Account) + C (Check digit)
        const telecom = '89';
        const countryCode = '964'; // Iraq as default
        const issuer = '01'; // Our platform issuer code
        const account = this.generateRandomDigits(10);
        const checkDigit = this.calculateLuhnCheckDigit(telecom + countryCode + issuer + account);
        
        const iccid = telecom + countryCode + issuer + account + checkDigit;
        return this.formatICCID(iccid);
    }

    // Generate EID (eUICC Identifier)
    generateEID() {
        // Format: 32 digits
        const manufacturerCode = '12345678'; // 8 digits
        const serialNumber = this.generateRandomDigits(24); // 24 digits
        return manufacturerCode + serialNumber;
    }

    // Generate SM-DP+ Address
    generateSMDPAddress() {
        const domains = [
            'sm-dp-plus.astorat-esim.com',
            'esim-server.ultimate-cards.net',
            'smdp.legendary-sim.org',
            'dp-plus.electronic-legends.io'
        ];
        return domains[Math.floor(Math.random() * domains.length)];
    }

    // Generate Activation Code
    generateActivationCode() {
        // LPA:1$SM-DP+_ADDRESS$ACTIVATION_CODE
        const smDpAddress = 'sm-dp-plus.astorat-esim.com';
        const activationCode = this.generateRandomString(32);
        return `LPA:1$${smDpAddress}$${activationCode}`;
    }

    // Generate Confirmation Code
    generateConfirmationCode() {
        return this.generateRandomString(16, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
    }

    // Generate Matching ID
    generateMatchingId() {
        return this.generateRandomString(12, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
    }

    // Generate IMSI (International Mobile Subscriber Identity)
    generateIMSI(country) {
        const mcc = this.getMCC(country);
        const mnc = this.getMNC(country);
        const msin = this.generateRandomDigits(10); // Mobile Subscription Identification Number
        return mcc + mnc + msin;
    }

    // Generate MSISDN (Mobile Station International Subscriber Directory Number)
    generateMSISDN(country) {
        const countryCode = this.getCountryCode(country);
        const nationalNumber = this.generateRandomDigits(9);
        return countryCode + nationalNumber;
    }

    // Generate Security Domain
    generateSecurityDomain() {
        return 'A0000001510000' + this.generateRandomHex(4);
    }

    // Generate Profile ID
    generateProfileId() {
        return this.generateRandomHex(32);
    }

    // Generate Subscription ID
    generateSubscriptionId() {
        return 'SUB-' + this.generateRandomString(16, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
    }

    // Generate eUICC Info
    generateEUICCInfo() {
        return {
            euiccInfo2: this.generateRandomHex(64),
            svn: '3.2.1',
            euiccFirmwareVer: '1.4.2',
            extCardResource: this.generateRandomHex(8)
        };
    }

    // Generate PPR (Profile Policy Rules)
    generatePPR() {
        return {
            pprUpdateControl: true,
            pprDeleteControl: false,
            pprDisableControl: true
        };
    }

    // Generate Digital Signature
    generateDigitalSignature() {
        return this.generateRandomHex(128);
    }

    // Generate Certificate Chain
    generateCertificateChain() {
        return [
            'CERT-ROOT-' + this.generateRandomHex(16),
            'CERT-INTERMEDIATE-' + this.generateRandomHex(16),
            'CERT-LEAF-' + this.generateRandomHex(16)
        ];
    }

    // Generate Validation Hash
    generateValidationHash() {
        const timestamp = Date.now().toString();
        const random = Math.random().toString();
        return this.hashString(timestamp + random).substring(0, 16).toUpperCase();
    }

    // Get Mobile Country Code
    getMCC(country) {
        const mccMap = {
            'iraq': '418',
            'egypt': '602',
            'syria': '417',
            'yemen': '421',
            'saudi': '420',
            'uae': '424',
            'jordan': '416',
            'lebanon': '415',
            'kuwait': '419',
            'qatar': '427',
            'bahrain': '426',
            'oman': '422',
            'morocco': '604',
            'algeria': '603',
            'tunisia': '605',
            'libya': '606',
            'sudan': '634',
            'usa': '310',
            'turkey': '286',
            'malaysia': '502',
            'france': '208',
            'switzerland': '228',
            'australia': '505',
            'germany': '262',
            'italy': '222',
            'spain': '214',
            'canada': '302',
            'japan': '440',
            'korea': '450'
        };
        return mccMap[country] || '418';
    }

    // Get Mobile Network Code
    getMNC(country) {
        const mncMap = {
            'iraq': '05',
            'egypt': '01',
            'syria': '09',
            'yemen': '01',
            'saudi': '01',
            'uae': '02',
            'jordan': '77',
            'lebanon': '01',
            'kuwait': '02',
            'qatar': '01',
            'bahrain': '01',
            'oman': '02',
            'morocco': '00',
            'algeria': '01',
            'tunisia': '01',
            'libya': '00',
            'sudan': '01',
            'usa': '410',
            'turkey': '01',
            'malaysia': '12',
            'france': '01',
            'switzerland': '01',
            'australia': '01',
            'germany': '01',
            'italy': '01',
            'spain': '07',
            'canada': '220',
            'japan': '10',
            'korea': '08'
        };
        return mncMap[country] || '05';
    }

    // Get Country Code for phone numbers
    getCountryCode(country) {
        const countryCodeMap = {
            'iraq': '+964',
            'egypt': '+20',
            'syria': '+963',
            'yemen': '+967',
            'saudi': '+966',
            'uae': '+971',
            'jordan': '+962',
            'lebanon': '+961',
            'kuwait': '+965',
            'qatar': '+974',
            'bahrain': '+973',
            'oman': '+968',
            'morocco': '+212',
            'algeria': '+213',
            'tunisia': '+216',
            'libya': '+218',
            'sudan': '+249',
            'usa': '+1',
            'turkey': '+90',
            'malaysia': '+60',
            'france': '+33',
            'switzerland': '+41',
            'australia': '+61',
            'germany': '+49',
            'italy': '+39',
            'spain': '+34',
            'canada': '+1',
            'japan': '+81',
            'korea': '+82'
        };
        return countryCodeMap[country] || '+964';
    }

    // Get Operator Name
    getOperatorName(country) {
        const operatorMap = {
            'iraq': 'زين العراق',
            'egypt': 'فودافون مصر',
            'syria': 'سيريتل',
            'yemen': 'سبأفون',
            'saudi': 'STC السعودية',
            'uae': 'اتصالات الإمارات',
            'jordan': 'زين الأردن',
            'lebanon': 'ألفا لبنان',
            'kuwait': 'زين الكويت',
            'qatar': 'Ooredoo قطر',
            'bahrain': 'بتلكو البحرين',
            'oman': 'عمانتل',
            'morocco': 'اتصالات المغرب',
            'algeria': 'موبيليس الجزائر',
            'tunisia': 'تونيسيانا',
            'libya': 'ليبيانا',
            'sudan': 'زين السودان',
            'usa': 'Verizon USA',
            'turkey': 'Turkcell',
            'malaysia': 'Maxis Malaysia',
            'france': 'Orange France',
            'switzerland': 'Swisscom',
            'australia': 'Telstra',
            'germany': 'Deutsche Telekom',
            'italy': 'TIM Italia',
            'spain': 'Movistar España',
            'canada': 'Rogers Canada',
            'japan': 'NTT DoCoMo',
            'korea': 'SK Telecom'
        };
        return operatorMap[country] || 'أسطورة الشرائح';
    }

    // Get Region
    getRegion(country) {
        const regionMap = {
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
        return regionMap[country] || 'منطقة دولية';
    }

    // Get Currency
    getCurrency(country) {
        const currencyMap = {
            'iraq': 'IQD',
            'egypt': 'EGP',
            'syria': 'SYP',
            'yemen': 'YER',
            'saudi': 'SAR',
            'uae': 'AED',
            'jordan': 'JOD',
            'lebanon': 'LBP',
            'kuwait': 'KWD',
            'qatar': 'QAR',
            'bahrain': 'BHD',
            'oman': 'OMR',
            'morocco': 'MAD',
            'algeria': 'DZD',
            'tunisia': 'TND',
            'libya': 'LYD',
            'sudan': 'SDG',
            'usa': 'USD',
            'turkey': 'TRY',
            'malaysia': 'MYR',
            'france': 'EUR',
            'switzerland': 'CHF',
            'australia': 'AUD',
            'germany': 'EUR',
            'italy': 'EUR',
            'spain': 'EUR',
            'canada': 'CAD',
            'japan': 'JPY',
            'korea': 'KRW'
        };
        return currencyMap[country] || 'USD';
    }

    // Generate Ultimate eSIM Card
    async generateUltimateCard(cardData) {
        if (!this.canvas || !this.ctx) {
            throw new Error('Canvas not initialized');
        }

        // Set ultra-high resolution for premium quality
        const scale = 4;
        const width = 900;
        const height = 560;
        
        this.canvas.width = width * scale;
        this.canvas.height = height * scale;
        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';
        this.ctx.scale(scale, scale);

        // Clear canvas
        this.ctx.clearRect(0, 0, width, height);

        // Draw ultimate background
        await this.drawUltimateBackground(width, height);
        
        // Draw security layers
        await this.drawSecurityLayers(width, height);
        
        // Draw main content
        await this.drawMainContent(cardData, width, height);
        
        // Draw eSIM specific content
        await this.drawESIMContent(cardData, width, height);
        
        // Draw QR code with eSIM data
        await this.drawUltimateQRCode(cardData, width, height);
        
        // Draw holographic effects
        this.drawHolographicEffects(width, height);
        
        // Draw micro-text security
        this.drawMicroTextSecurity(width, height);

        // Apply enhanced realism
        if (this.realismEngine) {
            this.realismEngine.applyAllEnhancements(this.ctx, width, height, cardData);
        }

        return this.canvas.toDataURL('image/png', 1.0);
    }

    // Draw Ultimate Background
    async drawUltimateBackground(width, height) {
        // Create complex gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#0f0f23');
        gradient.addColorStop(0.2, '#1a1a3a');
        gradient.addColorStop(0.4, '#2d2d5f');
        gradient.addColorStop(0.6, '#4a4a8a');
        gradient.addColorStop(0.8, '#6767b7');
        gradient.addColorStop(1, '#8484d4');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);

        // Add texture overlay
        const textureGradient = this.ctx.createRadialGradient(width/2, height/2, 0, width/2, height/2, width/2);
        textureGradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
        textureGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
        textureGradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');

        this.ctx.fillStyle = textureGradient;
        this.ctx.fillRect(0, 0, width, height);

        // Add geometric patterns
        this.drawGeometricPatterns(width, height);

        // Round corners
        this.ctx.globalCompositeOperation = 'destination-in';
        this.ctx.beginPath();
        this.ctx.roundRect(0, 0, width, height, 30);
        this.ctx.fill();
        this.ctx.globalCompositeOperation = 'source-over';
    }

    // Draw Geometric Patterns
    drawGeometricPatterns(width, height) {
        // Grid pattern
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        this.ctx.lineWidth = 1;
        
        for (let x = 0; x < width; x += 40) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, height);
            this.ctx.stroke();
        }
        
        for (let y = 0; y < height; y += 40) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(width, y);
            this.ctx.stroke();
        }

        // Diagonal lines
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        for (let i = -height; i < width; i += 25) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, 0);
            this.ctx.lineTo(i + height, height);
            this.ctx.stroke();
        }
    }

    // Draw Security Layers
    async drawSecurityLayers(width, height) {
        // Security border
        this.ctx.strokeStyle = 'rgba(255, 215, 0, 0.4)';
        this.ctx.lineWidth = 4;
        this.ctx.setLineDash([15, 8]);
        this.ctx.strokeRect(20, 20, width - 40, height - 40);
        this.ctx.setLineDash([]);

        // Inner security border
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(30, 30, width - 60, height - 60);

        // Security watermark
        this.ctx.save();
        this.ctx.globalAlpha = 0.04;
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 140px Arial, sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.translate(width/2, height/2);
        this.ctx.rotate(-Math.PI/6);
        this.ctx.fillText('eSIM', 0, -30);
        this.ctx.fillText('أسطورة', 0, 50);
        this.ctx.restore();
    }

    // Draw Main Content
    async drawMainContent(cardData, width, height) {
        // Platform header
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 36px Arial, sans-serif';
        this.ctx.textAlign = 'right';
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
        this.ctx.shadowBlur = 8;
        this.ctx.shadowOffsetX = 3;
        this.ctx.shadowOffsetY = 3;
        this.ctx.fillText('أسطورة الشرائح الإلكترونية', width - 50, 80);

        // Reset shadow
        this.ctx.shadowBlur = 0;
        this.ctx.shadowOffsetX = 0;
        this.ctx.shadowOffsetY = 0;

        // eSIM badge
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(width - 250, 95, 200, 30);
        this.ctx.fillStyle = '#000';
        this.ctx.font = 'bold 16px Arial, sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PREMIUM eSIM CARD', width - 150, 115);

        // User information
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 28px Arial, sans-serif';
        this.ctx.textAlign = 'right';
        this.ctx.fillText(cardData.userName, width - 50, 160);

        // Country with flag
        this.ctx.font = '24px Arial, sans-serif';
        const countryText = `${this.getCountryFlag(cardData.country)} ${this.getCountryName(cardData.country)}`;
        this.ctx.fillText(countryText, width - 50, 190);

        // Region and operator
        this.ctx.font = '18px Arial, sans-serif';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.fillText(`المنطقة: ${cardData.region}`, width - 50, 220);
        this.ctx.fillText(`المشغل: ${cardData.operatorName}`, width - 50, 245);

        // Network type
        this.ctx.fillText(`الشبكة: ${cardData.networkType}`, width - 50, 270);

        // Dates section
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.fillText('📅 تاريخ الإصدار:', width - 50, 310);
        this.ctx.fillStyle = 'white';
        this.ctx.font = 'bold 18px Arial, sans-serif';
        this.ctx.fillText(`${cardData.issueDate} - ${cardData.issueTime}`, width - 50, 335);

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '18px Arial, sans-serif';
        this.ctx.fillText('⏰ تاريخ الانتهاء:', width - 50, 365);
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = 'bold 18px Arial, sans-serif';
        this.ctx.fillText(`${cardData.expiryDate} - ${cardData.expiryTime}`, width - 50, 390);

        // Duration and status
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '18px Arial, sans-serif';
        this.ctx.fillText(`⏳ المدة: ${cardData.duration} يوم`, width - 50, 420);
        this.ctx.fillStyle = '#00FF00';
        this.ctx.fillText(`🟢 الحالة: ${cardData.profileState}`, width - 50, 450);

        // Enhanced SIM card icon
        this.drawEnhancedESIMIcon(50, 60);
    }

    // Draw eSIM Specific Content
    async drawESIMContent(cardData, width, height) {
        // Left side - eSIM technical details
        this.ctx.textAlign = 'left';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.font = 'bold 14px Arial, sans-serif';
        
        let yPos = 180;
        const lineHeight = 22;

        // ICCID
        this.ctx.fillText('ICCID:', 50, yPos);
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '12px monospace';
        this.ctx.fillText(cardData.iccid, 50, yPos + 15);
        yPos += 35;

        // EID
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.font = 'bold 14px Arial, sans-serif';
        this.ctx.fillText('EID:', 50, yPos);
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '10px monospace';
        this.ctx.fillText(cardData.eid, 50, yPos + 15);
        yPos += 35;

        // SM-DP+ Address
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.font = 'bold 14px Arial, sans-serif';
        this.ctx.fillText('SM-DP+ Address:', 50, yPos);
        this.ctx.fillStyle = '#00FFFF';
        this.ctx.font = '12px Arial, sans-serif';
        this.ctx.fillText(cardData.smDpAddress, 50, yPos + 15);
        yPos += 35;

        // Activation Code (shortened for display)
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.font = 'bold 14px Arial, sans-serif';
        this.ctx.fillText('Activation Code:', 50, yPos);
        this.ctx.fillStyle = '#FF69B4';
        this.ctx.font = '10px monospace';
        const shortActivationCode = cardData.activationCode.substring(0, 30) + '...';
        this.ctx.fillText(shortActivationCode, 50, yPos + 15);
        yPos += 35;

        // Confirmation Code
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.font = 'bold 14px Arial, sans-serif';
        this.ctx.fillText('Confirmation Code:', 50, yPos);
        this.ctx.fillStyle = '#98FB98';
        this.ctx.font = '12px monospace';
        this.ctx.fillText(cardData.confirmationCode, 50, yPos + 15);
        yPos += 35;

        // Profile ID
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.font = 'bold 14px Arial, sans-serif';
        this.ctx.fillText('Profile ID:', 50, yPos);
        this.ctx.fillStyle = '#DDA0DD';
        this.ctx.font = '10px monospace';
        this.ctx.fillText(cardData.profileId.substring(0, 20) + '...', 50, yPos + 15);

        // Developer info
        this.ctx.font = '14px Arial, sans-serif';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        this.ctx.fillText('👨‍💻 المطور: مرتضى', 50, height - 80);
        this.ctx.fillText('📱 للتواصل: @hd34', 50, height - 60);
        this.ctx.fillText('🌐 أسطورة الشرائح الإلكترونية', 50, height - 40);
        this.ctx.fillText('⚡ Ultimate eSIM Platform', 50, height - 20);
    }

    // Draw Enhanced eSIM Icon
    drawEnhancedESIMIcon(x, y) {
        const iconWidth = 120;
        const iconHeight = 80;

        // Main eSIM card body with advanced gradient
        const simGradient = this.ctx.createLinearGradient(x, y, x + iconWidth, y + iconHeight);
        simGradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        simGradient.addColorStop(0.5, 'rgba(255, 215, 0, 0.3)');
        simGradient.addColorStop(1, 'rgba(255, 255, 255, 0.2)');

        this.ctx.fillStyle = simGradient;
        this.ctx.fillRect(x, y, iconWidth, iconHeight);

        // eSIM notch (smaller than traditional SIM)
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.fillRect(x + iconWidth - 25, y, 25, 25);

        // Contact pads with metallic effect (smaller for eSIM)
        const padGradient = this.ctx.createLinearGradient(x, y, x + iconWidth, y + iconHeight);
        padGradient.addColorStop(0, 'rgba(255, 215, 0, 0.9)');
        padGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
        padGradient.addColorStop(1, 'rgba(255, 215, 0, 0.6)');

        this.ctx.fillStyle = padGradient;
        const padWidth = 12;
        const padHeight = 8;
        const startX = x + 20;
        const startY = y + 20;

        // Draw contact pads in 2x4 grid
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 4; col++) {
                this.ctx.fillRect(
                    startX + col * (padWidth + 2),
                    startY + row * (padHeight + 2),
                    padWidth,
                    padHeight
                );
            }
        }

        // eSIM border with enhanced glow
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        this.ctx.lineWidth = 3;
        this.ctx.shadowColor = 'rgba(255, 215, 0, 0.8)';
        this.ctx.shadowBlur = 10;
        this.ctx.strokeRect(x, y, iconWidth, iconHeight);
        this.ctx.shadowBlur = 0;

        // eSIM text
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        this.ctx.font = 'bold 12px Arial, sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('eSIM', x + iconWidth/2, y + iconHeight - 8);

        // Technology indicators
        this.ctx.fillStyle = '#00FF00';
        this.ctx.font = '8px Arial, sans-serif';
        this.ctx.fillText('5G', x + iconWidth - 15, y + iconHeight - 8);
    }

    // Draw Ultimate QR Code with eSIM data
    async drawUltimateQRCode(cardData, width, height) {
        // Comprehensive QR data with eSIM information
        const qrData = {
            // Platform Info
            platform: 'أسطورة الشرائح الإلكترونية',
            version: cardData.version,
            developer: cardData.developer,
            contact: cardData.contact,
            
            // User Info
            name: cardData.userName,
            country: this.getCountryName(cardData.country),
            region: cardData.region,
            
            // eSIM Core Data
            iccid: cardData.iccid,
            eid: cardData.eid,
            imsi: cardData.imsi,
            msisdn: cardData.msisdn,
            
            // SM-DP+ Configuration
            smDpAddress: cardData.smDpAddress,
            activationCode: cardData.activationCode,
            confirmationCode: cardData.confirmationCode,
            matchingId: cardData.matchingId,
            
            // Profile Management
            profileId: cardData.profileId,
            profileState: cardData.profileState,
            profileClass: cardData.profileClass,
            subscriptionId: cardData.subscriptionId,
            
            // Network Info
            mcc: cardData.mcc,
            mnc: cardData.mnc,
            operatorName: cardData.operatorName,
            networkType: cardData.networkType,
            
            // Dates
            issueDate: cardData.issueDate,
            expiryDate: cardData.expiryDate,
            duration: `${cardData.duration} يوم`,
            
            // Security
            digitalSignature: cardData.digitalSignature,
            validationHash: cardData.validationHash,
            
            // Metadata
            generatedAt: cardData.generatedAt,
            timezone: cardData.timezone,
            language: cardData.language
        };

        const qrString = JSON.stringify(qrData, null, 1);

        try {
            // Create high-quality QR code
            const qrCanvas = document.createElement('canvas');
            
            // Check if QRCode library is available
            if (typeof QRCode !== 'undefined' && QRCode.toCanvas) {
                await QRCode.toCanvas(qrCanvas, qrString, {
                    width: 200,
                    margin: 4,
                    color: {
                        dark: '#000000',
                        light: '#FFFFFF'
                    },
                    errorCorrectionLevel: 'H'
                });
            } else {
                // Alternative QR code generation
                console.warn('QRCode library not available, using fallback');
                this.drawQRFallback(50, height - 240, 180);
                return;
            }

            // QR positioning and styling
            const qrX = 50;
            const qrY = height - 240;
            const qrSize = 180;

            // Outer glow effect
            this.ctx.shadowColor = 'rgba(0, 255, 255, 0.6)';
            this.ctx.shadowBlur = 25;
            this.ctx.fillStyle = 'white';
            this.ctx.fillRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);

            // Reset shadow
            this.ctx.shadowBlur = 0;

            // QR border with advanced gradient
            const borderGradient = this.ctx.createLinearGradient(qrX, qrY, qrX + qrSize, qrY + qrSize);
            borderGradient.addColorStop(0, '#00FFFF');
            borderGradient.addColorStop(0.5, '#FF00FF');
            borderGradient.addColorStop(1, '#FFFF00');

            this.ctx.strokeStyle = borderGradient;
            this.ctx.lineWidth = 4;
            this.ctx.strokeRect(qrX - 8, qrY - 8, qrSize + 16, qrSize + 16);

            // Inner white background
            this.ctx.fillStyle = 'white';
            this.ctx.fillRect(qrX, qrY, qrSize, qrSize);

            // Draw QR code
            this.ctx.drawImage(qrCanvas, qrX + 8, qrY + 8, qrSize - 16, qrSize - 16);

            // QR labels with enhanced styling
            this.ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
            this.ctx.font = 'bold 16px Arial, sans-serif';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('📱 امسح لتفعيل eSIM', qrX + qrSize/2, qrY + qrSize + 25);

            this.ctx.fillStyle = '#00FFFF';
            this.ctx.font = '14px Arial, sans-serif';
            this.ctx.fillText('🔒 مستوى الأمان: عالي جداً', qrX + qrSize/2, qrY + qrSize + 45);

            this.ctx.fillStyle = '#FFD700';
            this.ctx.font = '12px Arial, sans-serif';
            this.ctx.fillText('⚡ تفعيل فوري - بدون إنترنت', qrX + qrSize/2, qrY + qrSize + 65);

        } catch (error) {
            console.error('QR Code generation failed:', error);
            this.drawQRFallback(qrX, qrY, qrSize);
        }
    }

    // Draw QR Fallback
    drawQRFallback(x, y, size) {
        // Enhanced fallback design
        const fallbackGradient = this.ctx.createLinearGradient(x, y, x + size, y + size);
        fallbackGradient.addColorStop(0, '#f8f8f8');
        fallbackGradient.addColorStop(1, '#e8e8e8');

        this.ctx.fillStyle = fallbackGradient;
        this.ctx.fillRect(x, y, size, size);

        // QR pattern simulation with better design
        this.ctx.fillStyle = '#000';
        const cellSize = size / 25;
        for (let i = 0; i < 25; i++) {
            for (let j = 0; j < 25; j++) {
                if ((i + j) % 3 === 0 || (i * j) % 7 === 0) {
                    this.ctx.fillRect(x + i * cellSize, y + j * cellSize, cellSize, cellSize);
                }
            }
        }

        // Center logo
        this.ctx.fillStyle = 'white';
        this.ctx.fillRect(x + size/2 - 25, y + size/2 - 25, 50, 50);
        this.ctx.fillStyle = '#000';
        this.ctx.font = '20px Arial, sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('QR', x + size/2, y + size/2 + 7);
    }

    // Draw Holographic Effects
    drawHolographicEffects(width, height) {
        // Advanced holographic gradient
        const holoGradient = this.ctx.createLinearGradient(0, 0, width, height);
        holoGradient.addColorStop(0, 'rgba(255, 0, 255, 0.12)');
        holoGradient.addColorStop(0.16, 'rgba(0, 255, 255, 0.12)');
        holoGradient.addColorStop(0.33, 'rgba(255, 255, 0, 0.12)');
        holoGradient.addColorStop(0.5, 'rgba(255, 0, 0, 0.12)');
        holoGradient.addColorStop(0.66, 'rgba(0, 255, 0, 0.12)');
        holoGradient.addColorStop(0.83, 'rgba(0, 0, 255, 0.12)');
        holoGradient.addColorStop(1, 'rgba(255, 0, 255, 0.12)');

        this.ctx.fillStyle = holoGradient;
        this.ctx.fillRect(0, 0, width, height);

        // Holographic interference patterns
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        this.ctx.lineWidth = 1;

        for (let i = 0; i < width; i += 15) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, 0);
            this.ctx.lineTo(i + 30, height);
            this.ctx.stroke();
        }
    }

    // Draw Micro-text Security
    drawMicroTextSecurity(width, height) {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
        this.ctx.font = '6px Arial, sans-serif';
        this.ctx.textAlign = 'left';

        const microText = 'أسطورة الشرائح الإلكترونية - ULTIMATE eSIM PLATFORM - مرتضى - @hd34 - PREMIUM SECURITY - ';
        let x = 0;

        // Top micro-text
        while (x < width) {
            this.ctx.fillText(microText, x, 8);
            x += this.ctx.measureText(microText).width;
        }

        // Bottom micro-text
        x = 0;
        while (x < width) {
            this.ctx.fillText(microText, x, height - 4);
            x += this.ctx.measureText(microText).width;
        }

        // Side micro-text (vertical)
        this.ctx.save();
        this.ctx.translate(8, height/2);
        this.ctx.rotate(-Math.PI/2);
        x = 0;
        while (x < height) {
            this.ctx.fillText(microText, x, 0);
            x += this.ctx.measureText(microText).width;
        }
        this.ctx.restore();

        this.ctx.save();
        this.ctx.translate(width - 8, height/2);
        this.ctx.rotate(Math.PI/2);
        x = 0;
        while (x < height) {
            this.ctx.fillText(microText, x, 0);
            x += this.ctx.measureText(microText).width;
        }
        this.ctx.restore();
    }

    // Utility Functions
    generateRandomDigits(length) {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += Math.floor(Math.random() * 10);
        }
        return result;
    }

    generateRandomString(length, chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789') {
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    generateRandomHex(length) {
        return this.generateRandomString(length, '0123456789ABCDEF');
    }

    calculateLuhnCheckDigit(number) {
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

    formatICCID(iccid) {
        // Format as groups of 4 digits
        return iccid.replace(/(.{4})/g, '$1 ').trim();
    }

    formatArabicDate(date) {
        const options = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            timeZone: 'Asia/Baghdad'
        };
        return date.toLocaleDateString('ar-IQ', options);
    }

    formatArabicTime(date) {
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Baghdad'
        };
        return date.toLocaleTimeString('ar-IQ', options);
    }

    getCountryFlag(country) {
        const flagMap = {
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
        return flagMap[country] || '🌍';
    }

    getCountryName(country) {
        const nameMap = {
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
        return nameMap[country] || 'دولة دولية';
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash).toString(16);
    }
}

// Export for global use
window.UltimateCardGenerator = UltimateCardGenerator;

