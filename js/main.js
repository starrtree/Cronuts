        let dreamLoopId=null;
        function stopDreamLoop(){ if(dreamLoopId!==null) cancelAnimationFrame(dreamLoopId); dreamLoopId=null; }
        function startDreamLoop(){ stopDreamLoop(); dreamLoopId=requestAnimationFrame(gameLoop); }
        function gameLoop(timestamp) {
            dreamLoopId=null;
            if (!game.isGameRunning || game.isPaused) return;
            const dt = Math.min(50,Math.max(0,timestamp-game.lastTime)); game.lastTime = timestamp;
            update(dt); draw();
            if(game.isGameRunning&&!game.isPaused) dreamLoopId=requestAnimationFrame(gameLoop);
        }
        
        function init() {
            createPlayerTextures(); loadLevel(0); initDreamWardrobe();
            function resize() { const c = document.getElementById('gameContainer'); canvas.width = c.clientWidth; canvas.height = c.clientHeight; draw(); }
            window.addEventListener('resize', resize); resize();
            
            // Title screen enter button
            enterDreamButton.addEventListener('click', () => {
                document.getElementById('titleScreen').classList.add('hidden');
                cancelAnimationFrame(titleAnimId);
                loadLevel(0); // Show lyric and hint before the first dream starts.
            });

            levelStartButton.onclick = startGame; pauseButton.addEventListener('click', togglePause); menuButton.addEventListener('click', () => { togglePause(); openLevelSelect(); }); resumeButton.addEventListener('click', togglePause);
            document.getElementById('restartLevelButton').addEventListener('click',()=>loadLevel(game.currentLevel));
            magicCodeButton.addEventListener('click', openMagicCodeModal);
            submitMagicCodeButton.addEventListener('click', submitMagicCode);
            cancelMagicCodeButton.addEventListener('click', closeMagicCodeModal);
            magicCodeInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') { e.preventDefault(); submitMagicCode(); }
            });
            
            const stick = document.getElementById('analogStick'); const knob = document.getElementById('stickKnob'); let drag = false; const maxDist = 35;
            const handleMove = (clientX, clientY) => {
                const rect = stick.getBoundingClientRect(); const centerX = rect.left + rect.width / 2; const centerY = rect.top + rect.height / 2;
                let dx = clientX - centerX; let dy = clientY - centerY; let dist = Math.hypot(dx, dy);
                if (dist > maxDist) { dx = (dx / dist) * maxDist; dy = (dy / dist) * maxDist; dist = maxDist; }
                knob.style.transform = `translate(${dx}px, ${dy}px)`;
                keys.joyActive = true; keys.joyX = dx / maxDist; keys.joyY = dy / maxDist;
            };
            stick.addEventListener('pointerdown', (e) => { drag = true; e.preventDefault(); handleMove(e.clientX, e.clientY); });
            window.addEventListener('pointermove', (e) => { if (drag) { e.preventDefault(); handleMove(e.clientX, e.clientY); } });
            const endDrag = () => { drag = false; keys.joyActive = false; keys.joyX = 0; keys.joyY = 0; knob.style.transform = `translate(0px, 0px)`; };
            window.addEventListener('pointerup', endDrag); window.addEventListener('pointercancel', endDrag);

            const bindBtn = (id, k) => {
                const el = document.getElementById(id);
                el.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[k] = true; });
                el.addEventListener('pointerup', (e) => { e.preventDefault(); keys[k] = false; });
                el.addEventListener('pointerleave', (e) => { e.preventDefault(); keys[k] = false; });
            };
            bindBtn('lucidTouchButton', 'touch'); bindBtn('dashButton', 'dash');

            window.addEventListener('keydown', (e) => {
                if (!document.getElementById('dreamWardrobe').classList.contains('hidden') || e.target.closest?.('.dream-wardrobe-button')) return;
                if (document.activeElement === magicCodeInput) {
                    if (e.key === 'Escape') { e.preventDefault(); closeMagicCodeModal(); }
                    return;
                }

                if (e.key === 'Enter') {
                    if(e.target instanceof HTMLButtonElement && e.target!==document.body){return;}
                    e.preventDefault();
                    if (!magicCodeModal.classList.contains('hidden')) { submitMagicCode(); return; }
                    if (!levelIntro.classList.contains('hidden')) { levelStartButton.click(); return; }
                    if (!pauseMenu.classList.contains('hidden')) { resumeButton.click(); return; }
                    if (!titleScreen.classList.contains('hidden')) { enterDreamButton.click(); return; }
                }

                // Cheat Code Listener
                if (e.key.length === 1 && !game.lucidModeUnlocked) {
                    cheatCodeBuffer += e.key.toLowerCase();
                    if (cheatCodeBuffer.length > 8) cheatCodeBuffer = cheatCodeBuffer.slice(-8);
                    if (cheatCodeBuffer === "meditate") activateLucidMode();
                }

                if (e.key === 'Escape') { 
                    if (!magicCodeModal.classList.contains('hidden')) { closeMagicCodeModal(); return; }
                    togglePause(); 
                    return; 
                }
                switch(e.key) { case 'ArrowUp': case 'w': case 'W': keys.up = true; break; case 'ArrowDown': case 's': case 'S': keys.down = true; break; case 'ArrowLeft': case 'a': case 'A': keys.left = true; break; case 'ArrowRight': case 'd': case 'D': keys.right = true; break; case 'e': case 'E': keys.touch = true; break; case ' ': keys.dash = true; break; }
            });
            window.addEventListener('keyup', (e) => {
                switch(e.key) { case 'ArrowUp': case 'w': case 'W': keys.up = false; break; case 'ArrowDown': case 's': case 'S': keys.down = false; break; case 'ArrowLeft': case 'a': case 'A': keys.left = false; break; case 'ArrowRight': case 'd': case 'D': keys.right = false; break; case 'e': case 'E': keys.touch = false; break; case ' ': keys.dash = false; break; }
            });
            document.body.addEventListener('touchstart', (e) => { if (e.target.closest('#mobileControls')) e.preventDefault(); }, { passive: false });
            
            // Title screen animation loop
            function animateTitle() {
                if (document.getElementById('titleScreen').classList.contains('hidden')) return;
                
                titleCtx.clearRect(0, 0, titleCanvas.width, titleCanvas.height);
                
                // Animate player on title screen
                const time = Date.now();
                const frame = (Math.floor(time / 200) % 2 === 0) ? player.runFrame1 : player.runFrame2;
                
                // Draw scaled up (2x)
                titleCtx.save();
                titleCtx.imageSmoothingEnabled = false;
                titleCtx.drawImage(frame, 0, 0, titleCanvas.width, titleCanvas.height);
                titleCtx.restore();
                
                titleAnimId = requestAnimationFrame(animateTitle);
            }
            
            // Start title animation immediately
            if(player.runFrame1) {
                 animateTitle();
            } else {
                 // Wait a bit for textures if init runs fast? 
                 // createPlayerTextures is synchronous so it's fine.
                 animateTitle();
            }
        }
        init();
