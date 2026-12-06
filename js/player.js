        // --- Core Functions ---
        
        // This is the NEW Scoped GetEmoji function
        function getEmoji(char) {
            // 1. Check Level-Specific Custom Legend
            const currentLvlData = levels[game.currentLevel];
            if (currentLvlData.customLegend && currentLvlData.customLegend[char]) {
                return currentLvlData.customLegend[char];
            }
            
            // 2. Check Global Legend
            if (GLOBAL_EMOJIS[char] !== undefined) {
                return GLOBAL_EMOJIS[char];
            }
            
            // 3. Fallback: Return raw character (useful for Level 12 letters)
            return char;
        }

        function createPlayerTextures() {
            player.runFrame1 = document.createElement('canvas'); player.runFrame1.width = 64; player.runFrame1.height = 128;
            player.runFrame2 = document.createElement('canvas'); player.runFrame2.width = 64; player.runFrame2.height = 128;
            drawPlayerSprite(player.runFrame1.getContext('2d'), 'run1'); drawPlayerSprite(player.runFrame2.getContext('2d'), 'run2');
        }
        
        function updatePlayerTexture() {
             if (!player.runFrame1 || !player.runFrame2) createPlayerTextures();
             if (player.outfit !== 'car' && player.outfit !== 'surfer') {
                 player.runFrame1.width = 64; player.runFrame1.height = 128;
                 player.runFrame2.width = 64; player.runFrame2.height = 128;
             }
             if(player.outfit === 'mj') {
                 drawMJSprite(player.runFrame1.getContext('2d'), 'run1'); drawMJSprite(player.runFrame2.getContext('2d'), 'run2');
             } else if (player.outfit === 'batman') {
                 drawBatmanSprite(player.runFrame1.getContext('2d'), 'run1'); drawBatmanSprite(player.runFrame2.getContext('2d'), 'run2');
             } else if (player.outfit === 'surfer') {
                 player.runFrame1.width = 80; player.runFrame1.height = 128;
                 player.runFrame2.width = 80; player.runFrame2.height = 128;
                 drawSurferSprite(player.runFrame1.getContext('2d'), 'run1'); drawSurferSprite(player.runFrame2.getContext('2d'), 'run2');
             } else if (player.outfit === 'car') {
                 // Bigger canvas for the car
                 player.runFrame1.width = 80; player.runFrame1.height = 128;
                 player.runFrame2.width = 80; player.runFrame2.height = 128;
                 drawCarSprite(player.runFrame1.getContext('2d'), 'run1'); drawCarSprite(player.runFrame2.getContext('2d'), 'run2');
             } else {
                 player.runFrame1.width = 64; player.runFrame1.height = 128;
                 player.runFrame2.width = 64; player.runFrame2.height = 128;
                 drawPlayerSprite(player.runFrame1.getContext('2d'), 'run1'); drawPlayerSprite(player.runFrame2.getContext('2d'), 'run2');
             }
        }

        function drawPlayerSprite(ctx, mode) { drawDreamOutfit(ctx, mode); }

        function drawMJSprite(ctx, mode) {
            ctx.clearRect(0, 0, 64, 128);
            const skinTone = '#A67A53'; 
            ctx.fillStyle = '#111'; ctx.fillRect(12, 15, 40, 12); ctx.fillRect(18, 5, 28, 12); 
            ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(20, 30, 6, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(44, 30, 6, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = skinTone; ctx.fillRect(22, 25, 20, 20);
            ctx.fillStyle = '#222'; ctx.fillRect(14, 50, 36, 35);
            ctx.fillStyle = '#ffcccc'; ctx.beginPath(); ctx.moveTo(26, 50); ctx.lineTo(32, 70); ctx.lineTo(38, 50); ctx.fill();
            ctx.fillStyle = '#111';
            if (mode === 'run1') { ctx.fillRect(6, 50, 8, 30); ctx.fillRect(50, 50, 8, 30); }
            else { ctx.fillRect(6, 54, 8, 30); ctx.fillRect(50, 54, 8, 30); }
            ctx.fillStyle = '#111';
            if (mode === 'run1') { ctx.fillRect(18, 85, 10, 28); ctx.fillRect(36, 85, 10, 24); }
            else { ctx.fillRect(18, 85, 10, 24); ctx.fillRect(36, 85, 10, 28); }
            ctx.fillStyle = '#fff';
            if (mode === 'run1') { ctx.fillRect(20, 113, 6, 6); ctx.fillRect(38, 109, 6, 6); }
            else { ctx.fillRect(20, 109, 6, 6); ctx.fillRect(38, 113, 6, 6); }
            ctx.fillStyle = '#000';
            if (mode === 'run1') { ctx.fillRect(18, 119, 10, 6); ctx.fillRect(36, 115, 10, 6); }
            else { ctx.fillRect(18, 115, 10, 6); ctx.fillRect(36, 119, 10, 6); }
        }

        function drawBatmanSprite(ctx, mode) {
            ctx.clearRect(0, 0, 64, 128);
            const skinTone = '#A67A53'; const suitColor = '#444444'; const capeColor = '#111111'; const beltColor = '#FFD700';
            ctx.fillStyle = capeColor; ctx.beginPath(); ctx.moveTo(20, 5); ctx.lineTo(25, 25); ctx.lineTo(15, 25); ctx.fill(); 
            ctx.beginPath(); ctx.moveTo(44, 5); ctx.lineTo(49, 25); ctx.lineTo(39, 25); ctx.fill(); 
            ctx.fillStyle = capeColor; ctx.fillRect(18, 20, 28, 20);
            ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(22, 28); ctx.lineTo(28, 32); ctx.lineTo(22, 32); ctx.fill();
            ctx.beginPath(); ctx.moveTo(42, 28); ctx.lineTo(36, 32); ctx.lineTo(42, 32); ctx.fill();
            ctx.fillStyle = skinTone; ctx.fillRect(26, 34, 12, 6);
            ctx.fillStyle = suitColor; ctx.fillRect(14, 45, 36, 40);
            ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(32, 55, 10, 5, 0, 0, Math.PI*2); ctx.fill();
            ctx.fillStyle = capeColor;
            if (mode === 'run1') { ctx.fillRect(10, 50, 4, 50); ctx.fillRect(50, 50, 4, 50); }
            else { ctx.fillRect(8, 52, 4, 52); ctx.fillRect(52, 52, 4, 52); }
            ctx.fillStyle = beltColor; ctx.fillRect(14, 80, 36, 6);
            ctx.fillStyle = suitColor;
            if (mode === 'run1') { ctx.fillRect(18, 86, 10, 28); ctx.fillRect(36, 86, 10, 24); }
            else { ctx.fillRect(18, 86, 10, 24); ctx.fillRect(36, 86, 10, 28); }
            ctx.fillStyle = capeColor;
            if (mode === 'run1') { ctx.fillRect(16, 114, 14, 10); ctx.fillRect(34, 110, 14, 10); }
            else { ctx.fillRect(16, 110, 14, 10); ctx.fillRect(34, 114, 14, 10); }
        }

        function drawCarSprite(ctx, mode) {
            ctx.clearRect(0, 0, 80, 128); // Larger Clear
            // Big Top-Down Red Sports Car
            ctx.fillStyle = '#ff0000'; 
            ctx.beginPath();
            ctx.moveTo(20, 10);
            ctx.lineTo(60, 10);
            ctx.lineTo(70, 30);
            ctx.lineTo(70, 110);
            ctx.lineTo(60, 120);
            ctx.lineTo(20, 120);
            ctx.lineTo(10, 110);
            ctx.lineTo(10, 30);
            ctx.fill();

            // Tires
            ctx.fillStyle = '#222';
            ctx.fillRect(0, 25, 10, 20); ctx.fillRect(70, 25, 10, 20);
            ctx.fillRect(0, 85, 10, 20); ctx.fillRect(70, 85, 10, 20);

            // Windshield
            ctx.fillStyle = '#87CEEB'; 
            ctx.fillRect(20, 35, 40, 20);
            ctx.fillRect(20, 80, 40, 10); // Rear

            // Stripe
            ctx.fillStyle = '#fff';
            ctx.fillRect(36, 10, 8, 110);
        }

        function drawSurferSprite(ctx, mode) {
            ctx.clearRect(0, 0, 80, 128);
            const skinTone = '#9B6A43';
            const wetsuit = '#111827';
            const board = '#fff7ed';
            const stripe = '#06b6d4';

            ctx.fillStyle = board;
            ctx.beginPath();
            ctx.moveTo(40, 6);
            ctx.quadraticCurveTo(68, 18, 70, 52);
            ctx.lineTo(70, 92);
            ctx.quadraticCurveTo(66, 118, 40, 124);
            ctx.quadraticCurveTo(14, 118, 10, 92);
            ctx.lineTo(10, 52);
            ctx.quadraticCurveTo(12, 18, 40, 6);
            ctx.fill();

            ctx.fillStyle = stripe;
            ctx.fillRect(36, 12, 8, 108);
            ctx.fillStyle = '#f97316';
            ctx.beginPath();
            ctx.moveTo(36, 104); ctx.lineTo(44, 104); ctx.lineTo(40, 118); ctx.fill();

            ctx.fillStyle = wetsuit;
            ctx.fillRect(24, 34, 32, 42);
            ctx.fillStyle = skinTone;
            ctx.fillRect(28, 20, 24, 18);
            ctx.fillStyle = '#111';
            ctx.fillRect(28, 16, 24, 8);

            ctx.fillStyle = skinTone;
            if (mode === 'run1') {
                ctx.fillRect(18, 40, 8, 24); ctx.fillRect(54, 46, 8, 24);
                ctx.fillRect(30, 76, 8, 22); ctx.fillRect(44, 72, 8, 22);
            } else {
                ctx.fillRect(18, 46, 8, 24); ctx.fillRect(54, 40, 8, 24);
                ctx.fillRect(30, 72, 8, 22); ctx.fillRect(44, 76, 8, 22);
            }

            ctx.fillStyle = wetsuit;
            if (mode === 'run1') {
                ctx.fillRect(22, 40, 6, 26); ctx.fillRect(52, 46, 6, 26);
                ctx.fillRect(30, 80, 10, 18); ctx.fillRect(42, 74, 10, 18);
            } else {
                ctx.fillRect(22, 46, 6, 26); ctx.fillRect(52, 40, 6, 26);
                ctx.fillRect(30, 74, 10, 18); ctx.fillRect(42, 80, 10, 18);
            }
        }

        function drawPlayer() {
            drawDreamContactShadow();
            let frame = player.currentFrame === 1 ? player.runFrame1 : player.runFrame2;
            if (keys.up || keys.down || keys.left || keys.right || keys.joyActive) {
                if (Date.now() - player.lastFrameTime > 150) {
                    player.currentFrame = player.currentFrame === 1 ? 2 : 1; player.lastFrameTime = Date.now();
                    if (keys.up) player.facing = {x: 0, y: -1}; else if (keys.down) player.facing = {x: 0, y: 1}; else if (keys.left) player.facing = {x: -1, y: 0}; else if (keys.right) player.facing = {x: 1, y: 0}; else if (keys.joyActive) { if (Math.abs(keys.joyX) > Math.abs(keys.joyY)) { player.facing = {x: keys.joyX > 0 ? 1 : -1, y: 0}; } else { player.facing = {x: 0, y: keys.joyY > 0 ? 1 : -1}; } }
                }
            }
            
            ctx.save(); 
            // Handle Spinout Transformation
            if (player.isSpinning) {
                ctx.translate(player.x + player.width/2, player.y + player.height/2);
                ctx.rotate(player.spinAngle);
                ctx.translate(-(player.x + player.width/2), -(player.y + player.height/2));
            }
            
            // Invulnerable flashing
            if (player.invulnerable && Math.floor(Date.now() / 100) % 2 === 0) {
                ctx.globalAlpha = 0.5;
            }

            ctx.globalCompositeOperation = 'source-over'; 
            
            if (player.outfit !== 'car') {
                ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; ctx.beginPath(); ctx.arc(player.x + player.width/2, player.y + player.height/2, 30, 0, Math.PI*2); ctx.fill(); ctx.restore();
            }

            // Draw player with scaling
            ctx.translate(player.x + player.width/2, player.y + player.height/2);
            ctx.scale(player.scale, player.scale);
            ctx.drawImage(frame, -player.width/2, -player.height/2, player.width, player.height);
            ctx.restore();
            
            let target = game.interactionTarget;
            if (!target && levels[game.currentLevel].type === 'tile_light_up') {
                 target = getTileAt(player.x+player.width/2, player.y+player.height/2);
                 if (target && !target.active) target = null;
            }
            if (target) {
                if(target.isCollected || (target.emoji === '' && !target.active)) return;
                const x = (target.x !== undefined ? target.x : (target.c * game.fixedTileSize)) + game.fixedTileSize/2;
                const y = (target.y !== undefined ? target.y : (target.r * game.fixedTileSize)) + game.fixedTileSize/2;
                ctx.save(); ctx.strokeStyle = "#ffff00"; ctx.lineWidth = 4;
                const scale = 1 + Math.sin(Date.now() / 200) * 0.15;
                ctx.beginPath(); ctx.arc(x, y, 25 * scale, 0, Math.PI*2); ctx.stroke();
                ctx.fillStyle = "#ffff00"; ctx.font = "bold 24px Inter"; ctx.textAlign = "center"; ctx.shadowColor = "black"; ctx.shadowBlur = 4;
                ctx.fillText("!", x, y - 35); ctx.restore();
            }
        }

