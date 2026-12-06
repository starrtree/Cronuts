        function getVisionMatrixLetter(col, row) {
            const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            const seeded = Math.sin(((col + 11) * 12.9898) + ((row + 7) * 78.233) + game.visionMatrixSeed) * 43758.5453;
            const normalized = seeded - Math.floor(seeded);
            return alphabet[Math.floor(normalized * alphabet.length)] || 'V';
        }

        function drawVisionMatrixBackground() {
            const tile = game.fixedTileSize;
            const startCol = Math.floor((game.camera.x - canvas.width / 2) / tile) - 2;
            const endCol = Math.floor((game.camera.x + canvas.width / 2) / tile) + 2;
            const startRow = Math.floor((game.camera.y - canvas.height / 2) / tile) - 2;
            const endRow = Math.floor((game.camera.y + canvas.height / 2) / tile) + 2;

            ctx.save();
            for (let r = startRow; r <= endRow; r++) {
                for (let c = startCol; c <= endCol; c++) {
                    const seeded = Math.sin(((c + 3) * 45.233) + ((r + 5) * 11.135) + (game.visionMatrixSeed * 0.5)) * 12000;
                    const variance = seeded - Math.floor(seeded);
                    ctx.globalAlpha = 0.08 + (variance * 0.05);
                    ctx.fillStyle = variance > 0.65 ? '#173042' : '#0d1c29';
                    ctx.fillRect((c * tile) + 6, (r * tile) + 6, tile - 12, tile - 12);
                }
            }
            ctx.restore();
        }

        function drawVisionHangmanHud() {
            const hudY = canvas.height - 120;
            const word = game.visionWord || 'VISION';

            ctx.save();
            ctx.fillStyle = 'rgba(2, 8, 16, 0.72)';
            ctx.fillRect(16, hudY - 20, canvas.width - 32, 104);
            ctx.strokeStyle = 'rgba(255,255,255,0.15)';
            ctx.strokeRect(16, hudY - 20, canvas.width - 32, 104);

            const scaffoldX = 70;
            const scaffoldY = hudY + 52;
            ctx.strokeStyle = '#d5e4ff';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(scaffoldX - 30, scaffoldY);
            ctx.lineTo(scaffoldX + 40, scaffoldY);
            ctx.moveTo(scaffoldX - 5, scaffoldY);
            ctx.lineTo(scaffoldX - 5, scaffoldY - 70);
            ctx.lineTo(scaffoldX + 32, scaffoldY - 70);
            ctx.lineTo(scaffoldX + 32, scaffoldY - 55);
            ctx.stroke();

            const mistakes = game.visionMistakes;
            if (mistakes >= 1) { ctx.beginPath(); ctx.arc(scaffoldX + 32, scaffoldY - 44, 10, 0, Math.PI * 2); ctx.stroke(); }
            if (mistakes >= 2) { ctx.beginPath(); ctx.moveTo(scaffoldX + 32, scaffoldY - 34); ctx.lineTo(scaffoldX + 32, scaffoldY - 2); ctx.stroke(); }
            if (mistakes >= 3) { ctx.beginPath(); ctx.moveTo(scaffoldX + 32, scaffoldY - 24); ctx.lineTo(scaffoldX + 14, scaffoldY - 12); ctx.stroke(); }
            if (mistakes >= 4) { ctx.beginPath(); ctx.moveTo(scaffoldX + 32, scaffoldY - 24); ctx.lineTo(scaffoldX + 50, scaffoldY - 12); ctx.stroke(); }
            if (mistakes >= 5) { ctx.beginPath(); ctx.moveTo(scaffoldX + 32, scaffoldY - 2); ctx.lineTo(scaffoldX + 18, scaffoldY + 20); ctx.stroke(); }
            if (mistakes >= 6) { ctx.beginPath(); ctx.moveTo(scaffoldX + 32, scaffoldY - 2); ctx.lineTo(scaffoldX + 46, scaffoldY + 20); ctx.stroke(); }

            const gap = 42;
            const startX = (canvas.width / 2) - (((word.length - 1) * gap) / 2);
            ctx.textAlign = 'center';
            for (let i = 0; i < word.length; i++) {
                const x = startX + (i * gap);
                ctx.strokeStyle = '#f2f7ff';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(x - 14, hudY + 34);
                ctx.lineTo(x + 14, hudY + 34);
                ctx.stroke();

                if (game.visionSlots[i]) {
                    ctx.fillStyle = '#59f48a';
                    ctx.font = 'bold 28px Inter';
                    ctx.fillText(word[i], x, hudY + 12);
                }
            }

            if (game.visionWrongLetters.length > 0) {
                ctx.fillStyle = '#ffb347';
                ctx.font = 'bold 16px Inter';
                ctx.textAlign = 'right';
                ctx.fillText(`Misses: ${game.visionWrongLetters.join(' ')}`, canvas.width - 32, hudY + 6);
            }
            ctx.restore();
        }

        function drawMindManifestHud() {
            ctx.save();
            ctx.fillStyle = 'rgba(8, 10, 26, 0.72)';
            ctx.fillRect(16, canvas.height - 72, canvas.width - 32, 56);
            ctx.strokeStyle = 'rgba(255,255,255,0.12)';
            ctx.strokeRect(16, canvas.height - 72, canvas.width - 32, 56);
            ctx.fillStyle = '#f6f7ff';
            ctx.font = 'bold 18px Inter';
            ctx.textAlign = 'left';
            ctx.fillText(`Reality: ${Math.min(game.collected, game.targetCount)} / ${game.targetCount}`, 28, canvas.height - 38);
            ctx.textAlign = 'right';
            const requiredSparks = (levels[game.currentLevel]?.requiredSparks) || 4;
            ctx.fillText(`Sparks: ${game.mindSparksCollected} / ${requiredSparks}`, canvas.width - 28, canvas.height - 38);
            ctx.restore();
        }

        function drawTvGlitchOverlay() {
            if (!game.tvGlitchActive || !game.tvGlitchSource) return;

            const progress = Math.min(1, game.tvGlitchTimer / 1300);
            const screenX = (game.tvGlitchSource.x - game.camera.x) + (canvas.width / 2);
            const screenY = (game.tvGlitchSource.y - game.camera.y) + (canvas.height / 2);

            ctx.save();
            ctx.fillStyle = `rgba(170, 235, 255, ${0.18 + (progress * 0.4)})`;
            ctx.beginPath();
            ctx.arc(screenX, screenY, 32 + (progress * 260), 0, Math.PI * 2);
            ctx.fill();

            for (let i = 0; i < 18; i++) {
                const y = ((i / 18) * canvas.height) + ((Date.now() / 18) % 22);
                ctx.fillStyle = `rgba(255,255,255,${0.04 + Math.random() * 0.12})`;
                ctx.fillRect(0, y, canvas.width, 3 + Math.random() * 5);
            }

            for (let i = 0; i < 8; i++) {
                ctx.fillStyle = `rgba(${120 + Math.random() * 120}, ${200 + Math.random() * 40}, 255, 0.14)`;
                ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 60 + Math.random() * 120, 6 + Math.random() * 20);
            }

            ctx.globalAlpha = 0.9;
            ctx.fillStyle = '#ffffff';
            ctx.font = `bold ${28 + Math.floor(progress * 16)}px Inter`;
            ctx.textAlign = 'center';
            ctx.fillText('SIGNAL FOUND', canvas.width / 2, (canvas.height / 2) + 30);
            ctx.restore();
        }

        function draw() {
            const level = levels[game.currentLevel];
            
            // Dynamic Background for Timer Levels
            if (level.timeLimit && game.timeLeft !== undefined) {
                const p = Math.max(0, game.timeLeft / level.timeLimit); // 1.0 to 0.0
                // Orange (255, 165, 0) to Purple (75, 0, 130)
                const r = Math.floor(75 + (255 - 75) * p);
                const g = Math.floor(0 + (165 - 0) * p);
                const b = Math.floor(130 + (0 - 130) * p);
                ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            } else {
                if (level.type === 'ascension') {
                    // Sky gradient
                    let grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
                    grad.addColorStop(0, "#8A2BE2"); // Purple top
                    grad.addColorStop(1, "#FAFAD2"); // Light Yellow bottom
                    ctx.fillStyle = grad;
                } else {
                    ctx.fillStyle = level.backgroundColor;
                }
            }
            
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            drawOpeningArcBackdrop(level);
            drawDreamAtmosphere();

            // Ascension Text
            if (level.type === 'ascension') {
                const startY = (level.map.length - 2) * game.fixedTileSize;
                const progress = Math.max(0, (startY - player.y) / (startY));
                ctx.save();
                ctx.globalAlpha = Math.min(1, progress * 1.5);
                ctx.fillStyle = "#fff";
                ctx.font = "bold 80px Inter";
                ctx.textAlign = "center";
                ctx.shadowColor = "rgba(0,0,0,0.5)";
                ctx.shadowBlur = 10;
                ctx.fillText("AMAZING", canvas.width/2, 200);
                ctx.restore();
            }

            let sx = (Math.random() - 0.5) * game.shake * 10; let sy = (Math.random() - 0.5) * game.shake * 10;
            ctx.save(); ctx.translate(canvas.width/2 + sx, canvas.height/2 + sy); ctx.translate(-game.camera.x, -game.camera.y);

            ctx.fillStyle = "#ffffff"; ctx.font = `${game.fixedTileSize * 0.8}px 'Inter', sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            if (level.type === 'vision_hangman') drawVisionMatrixBackground();
            
            // Draw Map
            for (let r = 0; r < game.levelMap.length; r++) {
                for (let c = 0; c < game.levelMap[r].length; c++) {
                    const obj = game.levelMap[r][c];
                    drawDreamTileDepth(level,obj,r,c);

                    if (level.type === 'surf_runner') {
                        const shoreRows = level.shoreRows || 4;
                        if (obj.char === '|') {
                            ctx.fillStyle = '#0b2239';
                            ctx.fillRect(obj.x, obj.y, game.fixedTileSize, game.fixedTileSize);
                            ctx.fillStyle = 'rgba(255,255,255,0.2)';
                            ctx.fillRect(obj.x + (c === 0 ? game.fixedTileSize - 8 : 0), obj.y, 8, game.fixedTileSize);
                            continue;
                        }

                        if (r < shoreRows) {
                            ctx.fillStyle = r === 0 ? '#f2d59c' : '#e9c67b';
                            ctx.fillRect(obj.x, obj.y, game.fixedTileSize, game.fixedTileSize);
                            ctx.fillStyle = 'rgba(255,255,255,0.18)';
                            ctx.fillRect(obj.x + 6, obj.y + 8 + ((c % 2) * 4), game.fixedTileSize - 12, 4);
                        } else {
                            const current = getSurfCurrentAtPosition(level, obj.x + 20, obj.y + 20);
                            const waveShift = Math.sin((Date.now() / 220) + (r * 0.6) + (c * 0.35));
                            ctx.fillStyle = waveShift > 0 ? '#0f6a92' : '#0b4f74';
                            ctx.fillRect(obj.x, obj.y, game.fixedTileSize, game.fixedTileSize);
                            ctx.save();
                            ctx.strokeStyle = 'rgba(255,255,255,0.20)';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(obj.x + 8, obj.y + 20 - (current.x * 8));
                            ctx.lineTo(obj.x + game.fixedTileSize - 8, obj.y + 20 + (current.x * 8));
                            ctx.stroke();
                            ctx.restore();
                        }
                        continue;
                    }
                    
                    if (level.type === 'mind_manifest') {
                        if (obj.char === '#' || obj.char === 'x') {
                            ctx.fillStyle = obj.char === 'x' ? '#26173f' : '#140f28';
                            ctx.fillRect(obj.x, obj.y, game.fixedTileSize, game.fixedTileSize);
                            ctx.fillStyle = 'rgba(255,255,255,0.04)';
                            ctx.fillRect(obj.x + 4, obj.y + 4, game.fixedTileSize - 8, game.fixedTileSize - 8);
                            continue;
                        }
                        if (obj.char === '.') {
                            if (obj.painted) {
                                ctx.save();
                                ctx.fillStyle = obj.paintColor || game.mindActiveColor;
                                ctx.globalAlpha = 0.78;
                                ctx.fillRect(obj.x + 4, obj.y + 4, game.fixedTileSize - 8, game.fixedTileSize - 8);
                                ctx.fillStyle = '#ffffff';
                                ctx.globalAlpha = 0.16;
                                ctx.fillRect(obj.x + 10, obj.y + 10, game.fixedTileSize - 20, game.fixedTileSize - 20);
                                ctx.restore();
                            } else {
                                ctx.fillStyle = 'rgba(255,255,255,0.035)';
                                ctx.fillRect(obj.x + 14, obj.y + 14, game.fixedTileSize - 28, game.fixedTileSize - 28);
                            }
                            continue;
                        }
                    }
                    
                    // Specific Logic for Road Lines
                    if (level.type === 'car_runner' && obj.char === ':') {
                         ctx.fillStyle = "#666";
                         ctx.fillRect(obj.x + 18, obj.y + 5, 4, 30); // Road dash
                         continue;
                    }
                    if (level.type === 'car_runner' && obj.char === '|') {
                         ctx.fillStyle = "#006400"; // Grass
                         ctx.fillRect(obj.x, obj.y, game.fixedTileSize, game.fixedTileSize);
                         continue;
                    }
                    
                    // Draw Eye Chart Letters as Walls
                    if (level.title.includes("Eye Test") && ['E','F','P','T','O','Z','L','D','C','A','B','J','K','M','N','Q','R','U','V','W','X'].includes(obj.char)) {
                        // Eye test logic: Low opacity until cleared
                        const alpha = game.levelCleared ? 1.0 : 0.3;
                        ctx.save();
                        ctx.globalAlpha = alpha;
                        ctx.fillStyle = "#ffffff"; 
                        ctx.fillText(obj.char, obj.x + 20, obj.y + 20);
                        ctx.restore();
                        continue;
                    }

                    if (level.type === 'tile_light_up' && obj.char === 'F') {
                        ctx.save();
                        if (obj.active) { ctx.shadowBlur = 20; ctx.shadowColor = "#fff"; ctx.fillStyle = "rgba(255, 255, 200, 0.8)"; } else { ctx.fillStyle = "rgba(50, 50, 50, 0.5)"; }
                        ctx.fillRect(obj.x+2, obj.y+2, game.fixedTileSize-4, game.fixedTileSize-4); ctx.restore();
                    } 
                    else if (level.type === 'drop_catch' && obj.char === 'G') { ctx.fillStyle = "#228B22"; ctx.fillRect(obj.x, obj.y, game.fixedTileSize, game.fixedTileSize); }
                    else if (obj.emoji) { 
                        // Eye test override for opacity
                        if (level.title.includes("Eye Test")) {
                            const alpha = game.levelCleared ? 1.0 : 0.3;
                            ctx.save();
                            ctx.globalAlpha = alpha;
                            ctx.fillText(obj.emoji, obj.x+20, obj.y+20); 
                            ctx.restore();
                        } else {
                            ctx.fillText(obj.emoji, obj.x+20, obj.y+20); 
                        }
                    }
                }
            }
            
            if (game.currentLevel === 2) {
                game.worldData.forEach(obj => { if (obj.trueForm === 'H' && !obj.isCollected) { ctx.fillText(obj.display, obj.x+20, obj.y+15); } });
                for (const obj of game.worldData) { if (obj.emoji && obj.trueForm !== 'H') { if(!obj.isCollected) ctx.fillText(obj.emoji, obj.x+20, obj.y+20); } }
            } else {
                for (const obj of game.worldData) {
                    if (obj.emoji && !obj.isCollected) {
                         // Eye test override for opacity (Granny excluded via check below, but worldData items need check)
                         // Wait, Granny is in worldData.
                         let alpha = obj.opacity !== undefined ? obj.opacity : 1.0;
                         if (level.title.includes("Eye Test") && !game.levelCleared) {
                             // Granny (X) should be full opacity. Glasses (g) low.
                             if (obj.char !== 'X') alpha = 0.3; 
                         }
                        
                        if (obj.isInteractable) { ctx.shadowBlur = 15; ctx.shadowColor = "rgba(255, 255, 255, 0.5)"; }
                        
                        ctx.save();
                        if (level.type === 'vision_hangman' && obj.type === 'vision_letter') {
                            ctx.fillStyle = obj.revealed ? (obj.color || (obj.isCorrect ? '#59f48a' : '#ffb347')) : '#ffffff';
                            ctx.font = `bold ${Math.floor(game.fixedTileSize * 0.72)}px Inter`;
                        } else if (level.type === 'vision_hangman' && obj.type === 'vision_granny') {
                            alpha = 0.95;
                            ctx.fillStyle = '#ffffff';
                        } else if (level.title.includes("Sweet Dream") && obj.type === 'sweet_boost') {
                            ctx.fillStyle = '#fff1a8';
                            ctx.shadowBlur = 18;
                            ctx.shadowColor = '#ffe87e';
                        } else if (level.title.includes("Astral Rising") && obj.type === 'astral_orb') {
                            ctx.fillStyle = '#f4d7ff';
                            ctx.shadowBlur = 18;
                            ctx.shadowColor = '#d9b7ff';
                        } else if (level.type === 'surf_runner' && obj.type === 'surf_finish') {
                            alpha = obj.isOn ? 1 : 0.78;
                            ctx.fillStyle = '#ffffff';
                            if (obj.isOn) {
                                ctx.shadowBlur = 20;
                                ctx.shadowColor = '#8de9ff';
                            }
                        } else if (level.type === 'surf_runner' && obj.type === 'surf_boost') {
                            ctx.fillStyle = '#fff6a5';
                            ctx.shadowBlur = 18;
                            ctx.shadowColor = '#fff6a5';
                        } else if (level.type === 'mind_manifest' && obj.type === 'mind_portal') {
                            alpha = game.mindPortalUnlocked ? 1 : 0;
                            ctx.fillStyle = '#f3ddff';
                        }
                        ctx.globalAlpha = alpha;
                        ctx.fillText(obj.emoji, obj.x+20, obj.y+20); 
                        ctx.restore();
                        ctx.shadowBlur = 0;
                    }
                }
            }
            
            // Celebration stars for Eye Test
            if (level.title.includes("Eye Test") && game.levelCleared) {
                if (Math.random() < 0.1) spawnParticles(Math.random()*canvas.width, Math.random()*canvas.height, 1, "#ffff00");
            }

            game.particles.forEach(p => p.draw(ctx));
            drawPlayer();
            game.floatingTexts.forEach(t => t.draw(ctx));

            if (level.effect === 'hazy' && !game.levelCleared) { 
                ctx.fillStyle = 'rgba(180, 180, 180, 0.3)'; 
                ctx.fillRect(game.camera.x-canvas.width, game.camera.y-canvas.height, canvas.width*2, canvas.height*2); 
            }
            
            ctx.restore(); 

            if (level.type === 'vision_hangman') {
                drawVisionHangmanHud();
            }
            if (level.type === 'mind_manifest') {
                drawMindManifestHud();
            }
            drawOpeningArcHud(level);
            drawTvGlitchOverlay();
            
            let grad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 100, canvas.width/2, canvas.height/2, canvas.width);
            grad.addColorStop(0, "rgba(0,0,0,0)"); grad.addColorStop(1, "rgba(0,0,0,0.6)");
            ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width, canvas.height);
        }

