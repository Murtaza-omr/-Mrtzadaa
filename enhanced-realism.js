// Enhanced Realism Module - تحسين الواقعية البصرية للشرائح
// Developer: Murtaza (@hd34)

class EnhancedRealismEngine {
    constructor() {
        this.textures = new Map();
        this.gradients = new Map();
        this.patterns = new Map();
        this.init();
    }

    init() {
        this.createAdvancedTextures();
        this.createRealisticGradients();
        this.createSecurityPatterns();
        console.log('🎨 Enhanced Realism Engine Initialized');
    }

    // Create advanced textures for ultra-realistic appearance
    createAdvancedTextures() {
        // Metallic texture for contact pads
        this.textures.set('metallic', this.createMetallicTexture());
        
        // Holographic texture
        this.textures.set('holographic', this.createHolographicTexture());
        
        // Plastic texture for card body
        this.textures.set('plastic', this.createPlasticTexture());
        
        // Security thread texture
        this.textures.set('security', this.createSecurityTexture());
    }

    createMetallicTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 100;
        canvas.height = 100;
        const ctx = canvas.getContext('2d');

        // Base metallic color
        const gradient = ctx.createLinearGradient(0, 0, 100, 100);
        gradient.addColorStop(0, '#FFD700');
        gradient.addColorStop(0.3, '#FFF8DC');
        gradient.addColorStop(0.6, '#DAA520');
        gradient.addColorStop(1, '#B8860B');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 100, 100);

        // Add metallic shine lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 100; i += 5) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 20, 100);
            ctx.stroke();
        }

        // Add subtle noise for texture
        const imageData = ctx.getImageData(0, 0, 100, 100);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * 20;
            data[i] += noise;     // Red
            data[i + 1] += noise; // Green
            data[i + 2] += noise; // Blue
        }
        ctx.putImageData(imageData, 0, 0);

        return canvas;
    }

    createHolographicTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');

        // Create rainbow holographic effect
        const gradient = ctx.createConicGradient(0, 100, 100);
        gradient.addColorStop(0, '#ff0080');
        gradient.addColorStop(0.16, '#ff8000');
        gradient.addColorStop(0.33, '#ffff00');
        gradient.addColorStop(0.5, '#80ff00');
        gradient.addColorStop(0.66, '#00ff80');
        gradient.addColorStop(0.83, '#0080ff');
        gradient.addColorStop(1, '#8000ff');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 200, 200);

        // Add interference patterns
        ctx.globalCompositeOperation = 'multiply';
        for (let i = 0; i < 200; i += 3) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 + Math.sin(i * 0.1) * 0.05})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, 200);
            ctx.stroke();
        }

        ctx.globalCompositeOperation = 'source-over';
        return canvas;
    }

    createPlasticTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');

        // Base plastic gradient
        const gradient = ctx.createLinearGradient(0, 0, 300, 200);
        gradient.addColorStop(0, '#1a1a3a');
        gradient.addColorStop(0.3, '#2d2d5f');
        gradient.addColorStop(0.7, '#4a4a8a');
        gradient.addColorStop(1, '#6767b7');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 300, 200);

        // Add plastic shine
        const shineGradient = ctx.createLinearGradient(0, 0, 300, 0);
        shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
        shineGradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.1)');
        shineGradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)');
        shineGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = shineGradient;
        ctx.fillRect(0, 0, 300, 200);

        return canvas;
    }

    createSecurityTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        // Transparent base
        ctx.clearRect(0, 0, 400, 300);

        // Security micropatterns
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 0.5;

        // Guilloche patterns
        for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
            const radius = 50 + Math.sin(angle * 8) * 20;
            const x = 200 + Math.cos(angle) * radius;
            const y = 150 + Math.sin(angle) * radius;
            
            if (angle === 0) {
                ctx.beginPath();
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();

        // Micro text security
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.font = '4px Arial, sans-serif';
        const securityText = 'ULTIMATE eSIM SECURITY ';
        for (let y = 10; y < 300; y += 15) {
            for (let x = 0; x < 400; x += ctx.measureText(securityText).width) {
                ctx.fillText(securityText, x, y);
            }
        }

        return canvas;
    }

    createRealisticGradients() {
        // Premium card gradient
        this.gradients.set('premium', {
            type: 'linear',
            stops: [
                { offset: 0, color: '#0f0f23' },
                { offset: 0.2, color: '#1a1a3a' },
                { offset: 0.4, color: '#2d2d5f' },
                { offset: 0.6, color: '#4a4a8a' },
                { offset: 0.8, color: '#6767b7' },
                { offset: 1, color: '#8484d4' }
            ]
        });

        // Gold accent gradient
        this.gradients.set('gold', {
            type: 'linear',
            stops: [
                { offset: 0, color: '#FFD700' },
                { offset: 0.3, color: '#FFF8DC' },
                { offset: 0.6, color: '#DAA520' },
                { offset: 1, color: '#B8860B' }
            ]
        });

        // Security border gradient
        this.gradients.set('security', {
            type: 'linear',
            stops: [
                { offset: 0, color: 'rgba(255, 215, 0, 0.8)' },
                { offset: 0.5, color: 'rgba(255, 255, 255, 0.6)' },
                { offset: 1, color: 'rgba(255, 215, 0, 0.8)' }
            ]
        });
    }

    createSecurityPatterns() {
        // Guilloche pattern
        this.patterns.set('guilloche', this.createGuillochePattern());
        
        // Rosette pattern
        this.patterns.set('rosette', this.createRosettePattern());
        
        // Wave pattern
        this.patterns.set('wave', this.createWavePattern());
    }

    createGuillochePattern() {
        const canvas = document.createElement('canvas');
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;

        // Create complex guilloche pattern
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            for (let angle = 0; angle < Math.PI * 2; angle += 0.01) {
                const r1 = 60 + Math.sin(angle * 7 + i) * 15;
                const r2 = 40 + Math.cos(angle * 5 + i) * 10;
                const x = 100 + Math.cos(angle) * r1 + Math.cos(angle * 3) * r2;
                const y = 100 + Math.sin(angle) * r1 + Math.sin(angle * 3) * r2;
                
                if (angle === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }

        return canvas;
    }

    createRosettePattern() {
        const canvas = document.createElement('canvas');
        canvas.width = 150;
        canvas.height = 150;
        const ctx = canvas.getContext('2d');

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;

        // Create rosette pattern
        const centerX = 75;
        const centerY = 75;
        const petals = 12;

        for (let i = 0; i < petals; i++) {
            const angle = (i / petals) * Math.PI * 2;
            ctx.beginPath();
            
            for (let t = 0; t <= 1; t += 0.01) {
                const r = 30 * Math.sin(Math.PI * t);
                const x = centerX + Math.cos(angle) * r;
                const y = centerY + Math.sin(angle) * r;
                
                if (t === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }

        return canvas;
    }

    createWavePattern() {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 100;
        const ctx = canvas.getContext('2d');

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;

        // Create wave interference pattern
        for (let y = 10; y < 90; y += 5) {
            ctx.beginPath();
            for (let x = 0; x < 300; x++) {
                const wave1 = Math.sin(x * 0.02) * 10;
                const wave2 = Math.sin(x * 0.03 + y * 0.1) * 5;
                const finalY = y + wave1 + wave2;
                
                if (x === 0) {
                    ctx.moveTo(x, finalY);
                } else {
                    ctx.lineTo(x, finalY);
                }
            }
            ctx.stroke();
        }

        return canvas;
    }

    // Apply enhanced realism to card generation
    enhanceCardRealism(ctx, width, height, cardData) {
        // Apply advanced background texture
        this.applyBackgroundTexture(ctx, width, height);
        
        // Add security watermarks
        this.addSecurityWatermarks(ctx, width, height);
        
        // Enhance contact pads with metallic texture
        this.enhanceContactPads(ctx);
        
        // Add holographic security strip
        this.addHolographicStrip(ctx, width, height);
        
        // Apply micro-printing
        this.addMicroPrinting(ctx, width, height);
        
        // Add UV-reactive elements simulation
        this.addUVReactiveElements(ctx, width, height);
        
        // Add tactile features simulation
        this.addTactileFeatures(ctx, width, height);
    }

    applyBackgroundTexture(ctx, width, height) {
        // Apply plastic texture
        const plasticTexture = this.textures.get('plastic');
        if (plasticTexture) {
            ctx.save();
            ctx.globalAlpha = 0.3;
            ctx.drawImage(plasticTexture, 0, 0, width, height);
            ctx.restore();
        }

        // Add subtle noise for realism
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
            const noise = (Math.random() - 0.5) * 8;
            data[i] = Math.max(0, Math.min(255, data[i] + noise));
            data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
            data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
        }
        
        ctx.putImageData(imageData, 0, 0);
    }

    addSecurityWatermarks(ctx, width, height) {
        // Add multiple security watermarks
        ctx.save();
        ctx.globalAlpha = 0.03;
        
        // Main watermark
        ctx.fillStyle = 'white';
        ctx.font = 'bold 120px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.translate(width/2, height/2);
        ctx.rotate(-Math.PI/6);
        ctx.fillText('eSIM', 0, -20);
        ctx.fillText('أسطورة', 0, 40);
        
        ctx.restore();

        // Secondary watermarks
        ctx.save();
        ctx.globalAlpha = 0.02;
        ctx.fillStyle = 'white';
        ctx.font = '60px Arial, sans-serif';
        ctx.textAlign = 'center';
        
        // Corner watermarks
        ctx.fillText('PREMIUM', width * 0.2, height * 0.2);
        ctx.fillText('SECURE', width * 0.8, height * 0.8);
        ctx.fillText('ULTIMATE', width * 0.8, height * 0.2);
        ctx.fillText('AUTHENTIC', width * 0.2, height * 0.8);
        
        ctx.restore();
    }

    enhanceContactPads(ctx) {
        // This would be called during contact pad drawing
        // Apply metallic texture to contact pads
        const metallicTexture = this.textures.get('metallic');
        if (metallicTexture) {
            // Apply to contact pad areas
            ctx.save();
            ctx.globalCompositeOperation = 'multiply';
            // Contact pad positions would be passed as parameters
            ctx.restore();
        }
    }

    addHolographicStrip(ctx, width, height) {
        // Add holographic security strip
        const stripWidth = 80;
        const stripHeight = height * 0.8;
        const stripX = width - stripWidth - 30;
        const stripY = height * 0.1;

        // Holographic gradient
        const holoGradient = ctx.createLinearGradient(stripX, stripY, stripX + stripWidth, stripY + stripHeight);
        holoGradient.addColorStop(0, 'rgba(255, 0, 255, 0.3)');
        holoGradient.addColorStop(0.2, 'rgba(0, 255, 255, 0.3)');
        holoGradient.addColorStop(0.4, 'rgba(255, 255, 0, 0.3)');
        holoGradient.addColorStop(0.6, 'rgba(255, 0, 0, 0.3)');
        holoGradient.addColorStop(0.8, 'rgba(0, 255, 0, 0.3)');
        holoGradient.addColorStop(1, 'rgba(0, 0, 255, 0.3)');

        ctx.fillStyle = holoGradient;
        ctx.fillRect(stripX, stripY, stripWidth, stripHeight);

        // Add holographic interference lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < stripHeight; i += 3) {
            ctx.beginPath();
            ctx.moveTo(stripX, stripY + i);
            ctx.lineTo(stripX + stripWidth, stripY + i);
            ctx.stroke();
        }

        // Add holographic text
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = 'bold 12px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.translate(stripX + stripWidth/2, stripY + stripHeight/2);
        ctx.rotate(-Math.PI/2);
        ctx.fillText('HOLOGRAPHIC SECURITY', 0, 0);
        ctx.restore();
    }

    addMicroPrinting(ctx, width, height) {
        // Add micro-printing around borders
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.font = '6px Arial, sans-serif';
        
        const microText = 'ULTIMATE eSIM PLATFORM • أسطورة الشرائح الإلكترونية • PREMIUM SECURITY • ';
        
        // Top border micro-printing
        let x = 0;
        while (x < width) {
            ctx.fillText(microText, x, 12);
            x += ctx.measureText(microText).width;
        }
        
        // Bottom border micro-printing
        x = 0;
        while (x < width) {
            ctx.fillText(microText, x, height - 8);
            x += ctx.measureText(microText).width;
        }
        
        // Left border micro-printing (vertical)
        ctx.save();
        ctx.translate(12, height/2);
        ctx.rotate(-Math.PI/2);
        let y = 0;
        while (y < height) {
            ctx.fillText(microText, y, 0);
            y += ctx.measureText(microText).width;
        }
        ctx.restore();
        
        // Right border micro-printing (vertical)
        ctx.save();
        ctx.translate(width - 12, height/2);
        ctx.rotate(Math.PI/2);
        y = 0;
        while (y < height) {
            ctx.fillText(microText, y, 0);
            y += ctx.measureText(microText).width;
        }
        ctx.restore();
        
        ctx.restore();
    }

    addUVReactiveElements(ctx, width, height) {
        // Simulate UV-reactive ink elements
        ctx.save();
        ctx.globalAlpha = 0.1;
        
        // UV-reactive logo
        ctx.fillStyle = '#00FFFF';
        ctx.font = 'bold 40px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('UV', width * 0.15, height * 0.85);
        
        // UV-reactive patterns
        ctx.strokeStyle = '#00FFFF';
        ctx.lineWidth = 2;
        
        // UV pattern 1
        ctx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
            const x = width * 0.15 + Math.cos(angle) * 20;
            const y = height * 0.25 + Math.sin(angle) * 20;
            if (angle === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();
        
        ctx.restore();
    }

    addTactileFeatures(ctx, width, height) {
        // Simulate raised/embossed text and elements
        ctx.save();
        
        // Main title with embossed effect
        const titleText = 'أسطورة الشرائح الإلكترونية';
        ctx.font = 'bold 32px Arial, sans-serif';
        ctx.textAlign = 'right';
        
        // Shadow for embossed effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillText(titleText, width - 48, 82);
        
        // Highlight for embossed effect
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fillText(titleText, width - 52, 78);
        
        // Main text
        ctx.fillStyle = 'white';
        ctx.fillText(titleText, width - 50, 80);
        
        // Add tactile dots pattern (Braille-like)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        for (let x = 30; x < 150; x += 15) {
            for (let y = 480; y < 520; y += 10) {
                ctx.beginPath();
                ctx.arc(x, y, 1.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        ctx.restore();
    }

    // Add advanced security features
    addAdvancedSecurityFeatures(ctx, width, height, cardData) {
        // Add RFID/NFC indicator
        this.addRFIDIndicator(ctx, width, height);
        
        // Add security thread
        this.addSecurityThread(ctx, width, height);
        
        // Add color-changing ink simulation
        this.addColorChangingInk(ctx, width, height);
        
        // Add intaglio printing simulation
        this.addIntaglioPrinting(ctx, width, height);
    }

    addRFIDIndicator(ctx, width, height) {
        // RFID/NFC symbol
        const rfidX = 60;
        const rfidY = 120;
        const rfidSize = 30;

        ctx.save();
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.8)';
        ctx.lineWidth = 3;

        // RFID waves
        for (let i = 1; i <= 3; i++) {
            ctx.beginPath();
            ctx.arc(rfidX, rfidY, rfidSize * i * 0.3, -Math.PI/4, Math.PI/4);
            ctx.stroke();
        }

        // RFID center
        ctx.fillStyle = 'rgba(255, 215, 0, 0.8)';
        ctx.fillRect(rfidX - 3, rfidY - 8, 6, 16);

        // NFC text
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = 'bold 10px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('NFC', rfidX, rfidY + rfidSize + 15);

        ctx.restore();
    }

    addSecurityThread(ctx, width, height) {
        // Security thread running through the card
        const threadWidth = 4;
        const threadX = width * 0.3;

        ctx.save();
        
        // Thread gradient
        const threadGradient = ctx.createLinearGradient(threadX, 0, threadX + threadWidth, 0);
        threadGradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
        threadGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.9)');
        threadGradient.addColorStop(1, 'rgba(255, 215, 0, 0.8)');

        ctx.fillStyle = threadGradient;
        ctx.fillRect(threadX, 0, threadWidth, height);

        // Thread micro-text
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.font = '4px Arial, sans-serif';
        ctx.textAlign = 'center';
        
        for (let y = 20; y < height - 20; y += 25) {
            ctx.save();
            ctx.translate(threadX + threadWidth/2, y);
            ctx.rotate(-Math.PI/2);
            ctx.fillText('SECURE', 0, 0);
            ctx.restore();
        }

        ctx.restore();
    }

    addColorChangingInk(ctx, width, height) {
        // Simulate color-changing ink
        const changeX = width * 0.7;
        const changeY = height * 0.3;
        const changeSize = 60;

        // Create color-changing gradient
        const colorGradient = ctx.createRadialGradient(
            changeX, changeY, 0,
            changeX, changeY, changeSize
        );
        colorGradient.addColorStop(0, 'rgba(255, 0, 128, 0.6)');
        colorGradient.addColorStop(0.3, 'rgba(128, 255, 0, 0.6)');
        colorGradient.addColorStop(0.6, 'rgba(0, 128, 255, 0.6)');
        colorGradient.addColorStop(1, 'rgba(255, 128, 0, 0.6)');

        ctx.save();
        ctx.fillStyle = colorGradient;
        ctx.beginPath();
        ctx.arc(changeX, changeY, changeSize, 0, Math.PI * 2);
        ctx.fill();

        // Add shimmer effect
        const shimmerGradient = ctx.createLinearGradient(
            changeX - changeSize, changeY - changeSize,
            changeX + changeSize, changeY + changeSize
        );
        shimmerGradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
        shimmerGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
        shimmerGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = shimmerGradient;
        ctx.beginPath();
        ctx.arc(changeX, changeY, changeSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    addIntaglioPrinting(ctx, width, height) {
        // Simulate intaglio (raised) printing
        const intaglioText = 'PREMIUM eSIM';
        ctx.save();
        
        ctx.font = 'bold 24px Arial, sans-serif';
        ctx.textAlign = 'left';
        
        const textX = 50;
        const textY = height - 100;

        // Deep shadow for raised effect
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillText(intaglioText, textX + 2, textY + 2);

        // Medium shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fillText(intaglioText, textX + 1, textY + 1);

        // Highlight
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillText(intaglioText, textX - 1, textY - 1);

        // Main text
        ctx.fillStyle = 'white';
        ctx.fillText(intaglioText, textX, textY);

        ctx.restore();
    }

    // Apply all realism enhancements
    applyAllEnhancements(ctx, width, height, cardData) {
        this.enhanceCardRealism(ctx, width, height, cardData);
        this.addAdvancedSecurityFeatures(ctx, width, height, cardData);
        
        console.log('✨ All realism enhancements applied');
    }
}

// Export for global use
window.EnhancedRealismEngine = EnhancedRealismEngine;

