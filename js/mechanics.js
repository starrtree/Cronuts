        // --- Game Mechanics ---
        function loadLevel(levelIndex) {
            if (levelIndex >= levels.length) { winGame(); return; }
            clearGameActions();
            stopDreamLoop(); stopDreamAudio();
            clearTimeout(game.levelHintTimer); clearTimeout(game.hintTimer); hintMessage.classList.remove('show');
            game.isGameRunning = false; game.isPaused = false;
            game.isLevelTransitioning = false;
            if (levelIndex !== game.currentLevel) game.persistentWinnerIdx = -1; 
            game.currentLevel = levelIndex;
            if (levelIndex > game.maxLevelReached) game.maxLevelReached = levelIndex;
            
            const level = levels[levelIndex];
            player.outfit = level.outfit || 'normal';
            player.scale = 1; // Reset scale
            updatePlayerTexture();
            
            game.levelMap = []; game.worldData = []; game.dangers = []; game.particles = []; game.floatingTexts = []; game.shake = 0;
            game.target = level.target; game.collected = 0; game.targetCount = 0; game.heartTimer = 0; game.mirrorHintTimer = 0; game.supplyDropTimer = 0; game.levelHintTimer = null; game.inventory = [];
            game.interactionTarget = null;
            game.moneyCollected = 0;
            game.officeClicks = 0;
            game.investedStar = 0;
            game.investedHouse = 0;
            game.levelCleared = false;
            game.visionWord = '';
            game.visionSlots = [];
            game.visionMistakes = 0;
            game.visionWrongLetters = [];
            game.visionMatrixSeed = 0;
            game.sweetRushTimer = 0;
            game.surfBoostTimer = 0;
            game.surfCurrentBands = [];
            game.astralFreezeTimer = 0;
            game.tvGlitchActive = false;
            game.tvGlitchTimer = 0;
            game.tvGlitchSource = null;
            game.mindPalette = [];
            game.mindActiveColor = '#8af5ff';
            game.mindSparksCollected = 0;
            game.mindPortalUnlocked = false;
            
            player.isSpinning = false; player.invulnerable = false; player.spinTimer = 0; player.spinAngle = 0;
            player.isDashing = false; player.dashCooldown = 0; player.dashDuration = 0;
            Object.assign(keys,{up:false,down:false,left:false,right:false,touch:false,dash:false,joyActive:false,joyX:0,joyY:0});
            document.getElementById('stickKnob').style.transform = 'translate(0px,0px)';

            // Timer Setup
            if (level.timeLimit) {
                game.timeLeft = level.timeLimit;
                timerDisplay.style.display = "block";
            } else {
                game.timeLeft = 0;
                timerDisplay.style.display = "none";
            }

            // Lives Setup for Car Level
            if (level.type === 'car_runner') {
                game.lives = 3;
                updateLivesUI();
                livesDisplay.style.display = 'block';
            } else {
                livesDisplay.style.display = 'none';
            }
            
            // Money Setup for Level 16
            if (level.type === 'investment_run') {
                moneyDisplay.style.display = 'block';
                updateMoneyUI();
            } else {
                moneyDisplay.style.display = 'none';
            }
            
            updateInventoryUI();
            
            if (player.outfit === 'car') {
                player.width = 60; // Wider car
                player.height = 100; // Taller car
            } else if (player.outfit === 'surfer') {
                player.width = 58;
                player.height = 104;
            } else {
                player.width = game.fixedTileSize * 0.8; player.height = game.fixedTileSize * 1.6;
            }
            
            if (level.type === 'ascension') {
                player.scale = 2; // Start big
            }

            let map = level.map;
            let levelWorldData = level.worldData;
            if (level.type === 'vision_hangman') {
                const generatedVisionLevel = buildVisionHangmanLevel(level);
                map = generatedVisionLevel.map;
                levelWorldData = generatedVisionLevel.worldData;
                game.visionWord = level.word || 'VISION';
                game.visionSlots = Array.from({ length: game.visionWord.length }, () => false);
                game.visionMistakes = 0;
                game.visionWrongLetters = [];
                game.visionMatrixSeed = generatedVisionLevel.seed;
            } else if (level.type === 'car_runner') {
                const race = buildCrazyDriverLevel(level);
                map = race.map; levelWorldData = race.worldData;
            } else if (level.type === 'surf_runner') {
                const generatedSurfLevel = buildSurfRunnerLevel(level);
                map = generatedSurfLevel.map;
                levelWorldData = generatedSurfLevel.worldData;
                game.surfCurrentBands = createSurfCurrentBands(level, map.length);
            }
            const hideChars = ['L', 'B', 'H', 'S', 'm', 'c', 'k', 'N', 'A', 'n', 'f', 'y', 'X', 'g', 'o', 'e', 'd', '$', 'K', 'Q', 'P', 'E', 'F', 'T', 'O', 'Z', 'C', 'D'];

            for (let r = 0; r < map.length; r++) {
                game.levelMap[r] = [];
                for (let c = 0; c < map[r].length; c++) {
                    const char = map[r][c];
                    const obj = { c: c, r: r, x: c * game.fixedTileSize, y: r * game.fixedTileSize, emoji: getEmoji(char), char: char };
                    game.levelMap[r][c] = obj;
                    
                    if (char === 'P' || char === '@') {
                        player.x = obj.x; player.y = obj.y - (player.height - game.fixedTileSize); 
                        game.camera.x = player.x + (player.width / 2); game.camera.y = player.y + (player.height / 2);
                        // Only replace 'P', keep '@' for Eye Test so letter isn't removed visually if needed, though we usually hide it
                        if(char === 'P') { game.levelMap[r][c].emoji = ''; game.levelMap[r][c].char = '.'; }
                    } else if (char === 'X' && level.title.includes("Billie Jean")) {
                         player.x = obj.x; player.y = obj.y - (player.height - game.fixedTileSize);
                         game.camera.x = player.x; game.camera.y = player.y;
                    }
                }
            }
            
            if (levelWorldData) {
                game.worldData = levelWorldData.map(obj => ({
                    ...obj, x: obj.x * game.fixedTileSize, y: obj.y * game.fixedTileSize, emoji: obj.display ?? getEmoji(obj.char), isCollected: false, currentPathIndex: 0
                }));
                game.worldData.forEach(obj => { if (obj.char === level.danger) game.dangers.push(obj); });
                game.worldData.forEach(obj => {
                    const gridX = Math.round(obj.x / game.fixedTileSize); const gridY = Math.round(obj.y / game.fixedTileSize);
                    if (game.levelMap[gridY] && game.levelMap[gridY][gridX]) {
                         if(hideChars.includes(game.levelMap[gridY][gridX].char) || level.type === 'fetch_quest') {
                             game.levelMap[gridY][gridX].emoji = ''; game.levelMap[gridY][gridX].char = '.';
                         }
                    }
                });
            }

            if (level.title.includes("Mirrors")) {
                const mirrors = [];
                for (let r = 0; r < map.length; r++) { for (let c = 0; c < map[r].length; c++) { if (map[r][c] === 'm') { mirrors.push({ x: c, y: r }); game.levelMap[r][c].emoji = ''; } } }
                if (mirrors.length > 0) {
                    if (game.persistentWinnerIdx === -1 || game.persistentWinnerIdx >= mirrors.length) game.persistentWinnerIdx = Math.floor(Math.random() * mirrors.length);
                    mirrors.forEach((pos, idx) => { game.worldData.push({ x: pos.x * game.fixedTileSize, y: pos.y * game.fixedTileSize, emoji: '🪞', char: 'm', isInteractable: true, isHidden: false, trueForm: (idx === game.persistentWinnerIdx) ? 'S' : 'D', display: '🪞' }); });
                }
            }
            
            if (level.title.includes("Cat-Women")) {
                const cats = [];
                for (let r = 0; r < map.length; r++) { for (let c = 0; c < map[r].length; c++) { if (map[r][c] === 'c') { cats.push({ x: c, y: r }); game.levelMap[r][c].emoji = ''; } } }
                if (cats.length > 0) {
                    if (game.persistentWinnerIdx === -1 || game.persistentWinnerIdx >= cats.length) game.persistentWinnerIdx = Math.floor(Math.random() * cats.length);
                     cats.forEach((pos, idx) => { game.worldData.push({ x: pos.x * game.fixedTileSize, y: pos.y * game.fixedTileSize, emoji: '🐈‍⬛', char: 'c', isInteractable: true, isHidden: false, trueForm: (idx === game.persistentWinnerIdx) ? 'h' : 'G', display: '🐈‍⬛' }); });
                }
            }

            if (level.type === 'mind_manifest') {
                const portal = game.worldData.find(obj => obj.type === 'mind_portal');
                if (portal) {
                    portal.unlockForm = portal.trueForm || 'S';
                    portal.trueForm = '';
                    portal.emoji = '';
                    portal.isInteractable = false;
                }
            }
            
            if (level.type === 'tile_light_up') { game.targetCount = 10; activateRandomTile(); }
            if (level.type === 'drop_catch') { game.targetCount = 5; }
            if (level.type === 'surf_runner') { game.targetCount = level.boostGoal ?? 0; }
            if (level.type === 'mind_manifest') { game.targetCount = level.realityGoal || 60; }
            if (level.type === 'collect' || level.type === 'stealth_collect') {
                for (let r = 0; r < map.length; r++) { for (let c = 0; c < map[r].length; c++) { if (map[r][c] === level.target) game.targetCount++; } }
            } else if (level.type === 'lucid_find' && level.title.includes("Dying for Love")) { game.targetCount = 3; }

            if (game.levelHintTimer) clearTimeout(game.levelHintTimer);

            levelIndicator.textContent = `Level ${levelIndex + 1} / ${levels.length}`;
            levelTitle.textContent = level.title; levelObjective.textContent = level.objective; lyricClueBox.textContent = `"${level.lyric}"`;
            levelStartButton.textContent = "Begin Dream";
            levelStartButton.onclick = startGame;
            lyricClueBox.classList.add('hidden'); inventoryBox.classList.add('hidden');
            levelIntro.classList.toggle('hidden', !titleScreen.classList.contains('hidden')); pauseButton.classList.add('hidden'); menuButton.classList.add('hidden'); pauseMenu.classList.add('hidden'); magicCodeModal.classList.add('hidden'); levelSelectScreen.classList.add('hidden');
            prepareDreamIntro(levelIndex, titleScreen.classList.contains('hidden'));
            draw();
        }

        function activateRandomTile() {
            const tiles = [];
            for (let r = 0; r < game.levelMap.length; r++) { for (let c = 0; c < game.levelMap[r].length; c++) { if (game.levelMap[r][c].char === 'F') tiles.push(game.levelMap[r][c]); } }
            tiles.forEach(t => t.active = false); const rnd = tiles[Math.floor(Math.random() * tiles.length)]; rnd.active = true;
        }

        function getEmoji(char) {
            const currentLevelData = levels[game.currentLevel];
            if (currentLevelData && currentLevelData.customLegend && currentLevelData.customLegend[char] !== undefined) {
                return currentLevelData.customLegend[char];
            }

            // FIX: Prioritize the main game emojis before handling special logic to avoid overwrites.
            // If it is the Eye Test level, ONLY then treat letters as letters.
            if (game.currentLevel === 12) { // Index 12 is "Dream 13: Lost Vision" after inserting the new Dream 11
                // Added C to exclusion list so C becomes C
                if (['E','F','P','T','O','Z','L','D','A','B','C','J','K','M','N','Q','R','U','V','W','X'].includes(char)) return char; 
            }

            const map = {
                '#': '🧱', 'L': '💡', 'B': '🛏️', 'C': '🥐', 'M': '☁️', 'W': '💨', 'H': '❤️', 'R': '🪨', 'D': '💤', 'm': '🪞', 'E': '👁️', 'J': '🎃', 'G': '👻', 'c': '🐈‍⬛', 'b': '🦇', 'k': '🚗', 'F': '🐠', 'Z': '🦀', 'T': '🐢', 'O': '🐙', 'N': '🌰', 'S': '🌊', 'A': '🥃', 'U': '🏖️', 'Y': '✔️', 'N': '❌',
                'd': '💎', '$': '💰', 'p': '📈', 'i': '🏢', 'h': '🏦', 'w': '💼',
                'v': '✨', '8': '∞', 'z': '🧘', 'X': '🚁', 'g': '👓', 'o': '👵',
                's': '🛥️', 'e': '🎖️', 'y': '🍬', 'V': '🦇', 'K': '🚓', 'Q': '🐿️',
                '|': '', ':': '', 'f': '👨‍👩‍👧‍👦', 'n': '👧', 'z': '💤', 'D': '👿'
            };
            return map[char] || '';
        }

        function shuffleArray(items) {
            for (let i = items.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [items[i], items[j]] = [items[j], items[i]];
            }
            return items;
        }

        function buildVisionHangmanLevel(level) {
            const width = level.mapWidth || 24;
            const height = level.mapHeight || 18;
            const seed = Math.floor(Math.random() * 100000);
            const spawnX = Math.floor(width / 2);
            const spawnY = Math.max(2, height - 6);
            const grannyX = Math.max(1, spawnX - 2);
            const grannyY = Math.min(height - 2, spawnY + 1);
            const map = Array.from({ length: height }, (_, r) => {
                if (r === 0 || r === height - 1) return '#'.repeat(width);
                const row = Array.from({ length: width }, (_, c) => (c === 0 || c === width - 1 ? '#' : '.'));
                if (r === spawnY) row[spawnX] = 'P';
                return row.join('');
            });

            const positions = [];
            for (let r = 1; r < height - 1; r++) {
                for (let c = 1; c < width - 1; c++) {
                    if (r === spawnY && c === spawnX) continue;
                    if (r === grannyY && c === grannyX) continue;
                    positions.push({ x: c, y: r });
                }
            }

            const word = level.word || 'VISION';
            const guaranteedOffsets = [
                { x: -3, y: -3 }, { x: -1, y: -3 }, { x: 1, y: -3 },
                { x: -2, y: -1 }, { x: 0, y: -1 }, { x: 2, y: -1 }
            ];
            const guaranteedPositions = word.split('').map((letter, idx) => {
                const offset = guaranteedOffsets[idx] || { x: idx - 2, y: -2 };
                const safeX = Math.min(width - 2, Math.max(1, spawnX + offset.x));
                const safeY = Math.min(height - 2, Math.max(1, spawnY + offset.y));
                return { x: safeX, y: safeY, letter };
            });

            const guaranteedKeys = new Set(guaranteedPositions.map(pos => `${pos.x},${pos.y}`));
            const filteredPositions = positions.filter(pos => !guaranteedKeys.has(`${pos.x},${pos.y}`));
            const pool = [];
            const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            while (pool.length < filteredPositions.length) {
                const fillerLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
                if (word.includes(fillerLetter)) continue;
                pool.push(fillerLetter);
            }
            shuffleArray(pool);

            const worldData = [];

            guaranteedPositions.forEach(({ x, y, letter }) => {
                worldData.push({
                    x,
                    y,
                    char: letter,
                    letter,
                    isInteractable: true,
                    type: 'vision_letter',
                    display: letter,
                    opacity: 0.3,
                    color: '#ffffff',
                    revealed: false,
                    isCorrect: false
                });
            });

            pool.forEach((letter, idx) => {
                const pos = filteredPositions[idx];
                if (!pos) return;
                worldData.push({
                    x: pos.x,
                    y: pos.y,
                    char: letter,
                    letter,
                    isInteractable: true,
                    type: 'vision_letter',
                    display: letter,
                    opacity: 0.2,
                    color: '#ffffff',
                    revealed: false,
                    isCorrect: false
                });
            });

            worldData.push({ x: grannyX, y: grannyY, char: 'o', display: '👵🏿', type: 'vision_granny', isFollower: true, speedMult: 0.22 });

            return { map, worldData, seed };
        }

        function buildCrazyDriverLevel(level) {
            const width = 17, height = level.courseHeight || 48, finishRow = level.finishRow || 2;
            const map = Array.from({length:height},(_,row)=>{
                const tiles = Array.from({length:width},(_,col)=>col===0||col===width-1?'|':col%4===0?':':'.');
                if(row===height-3) tiles[10]='P';
                return tiles.join('');
            });
            const traffic = [
                [2,7,23,'🚘',1.35,2], [6,10,26,'🚔',1.45,6],
                [10,6,20,'👩🏽‍🍼',1.1,10], [14,12,30,'🚘',1.4,14],
                [3,24,42,'🙎🏽‍♀️',1.15,3], [7,26,44,'🚘',1.65,11],
                [11,21,39,'🚔',1.35,7], [14,31,44,'👩🏽‍🍼',1.2,14],
                [5,15,29,'🚘',1.3,9], [12,35,44,'🚔',1.55,12]
            ].map(([x,y,end,display,speedMult,endX])=>({x,y,char:'M',display,isMoving:true,speedMult,path:[{x,y},{x:endX,y:end}]}));
            const cones = [[3,16],[12,19],[8,33],[4,39],[13,40]].map(([x,y])=>({x,y,char:'M',display:'🚧',type:'race_cone'}));
            return {map,worldData:[...traffic,...cones],finishRow};
        }

        function buildSurfRunnerLevel(level) {
            const width = level.courseWidth || 23;
            const height = level.courseHeight || 34;
            const spawnX = Math.floor(width / 2);
            const spawnY = height - 5;
            const map = Array.from({ length: height }, (_, r) => {
                const row = Array.from({ length: width }, (_, c) => (c === 0 || c === width - 1 ? '|' : '.'));
                if (r === spawnY) row[spawnX] = 'P';
                return row.join('');
            });

            return { map, worldData: level.worldData || [] };
        }

        function createSurfCurrentBands(level, mapHeight) {
            const bandCount = level.currentBands || 6;
            return Array.from({ length: bandCount }, (_, idx) => ({
                xBase: (Math.random() * 1.1) - 0.55,
                xSwing: 0.18 + Math.random() * 0.38,
                yBase: -0.18 - Math.random() * 0.18,
                ySwing: 0.03 + Math.random() * 0.06,
                phase: Math.random() * Math.PI * 2,
                rowStart: Math.floor((idx / bandCount) * mapHeight)
            }));
        }

        function getSurfCurrentAtPosition(level, x, y) {
            if (y < (level.shoreRows || 4) * game.fixedTileSize) return {x:0,y:0};
            const bands = game.surfCurrentBands;
            if (!bands || bands.length === 0) return { x: 0, y: -0.2 };
            const row = Math.max(0, Math.floor(y / game.fixedTileSize));
            const shoreRows = level.shoreRows || 4;
            const mapHeight = game.levelMap.length || level.courseHeight || bands.length;
            const playableRows = Math.max(1, mapHeight - shoreRows);
            const normalized = Math.max(0, row - shoreRows) / playableRows;
            const bandIndex = Math.min(bands.length - 1, Math.floor(normalized * bands.length));
            const band = bands[bandIndex];
            const t = Date.now() / 1000;

            return {
                x: band.xBase + Math.sin(t * 1.15 + band.phase + (x / 180)) * band.xSwing,
                y: band.yBase + Math.cos(t * 0.8 + band.phase + (row * 0.3)) * band.ySwing
            };
        }

        function startTvGlitchTransition(obj) {
            if (game.tvGlitchActive) return;
            clearGameActions();
            game.isLevelTransitioning = true;
            game.tvGlitchActive = true;
            game.tvGlitchTimer = 0;
            game.tvGlitchSource = { x: obj.x + game.fixedTileSize / 2, y: obj.y + game.fixedTileSize / 2 };
            obj.isOn = true;
            showHint("Signal locked. Entering the TV...", 1800);
            spawnParticles(obj.x + 20, obj.y + 20, 80, "#9fe8ff");
        }

        function getInsomniaBlockers() {
            return game.worldData.filter(obj => obj.isSleepBlocker && !obj.cleared);
        }

        function drawOpeningArcBackdrop(level) {
            const t = Date.now();
            ctx.save();

            if (level.type === 'tutorial') {
                const glow = ctx.createRadialGradient(canvas.width * 0.72, canvas.height * 0.22, 12, canvas.width * 0.72, canvas.height * 0.22, 220);
                glow.addColorStop(0, "rgba(255, 244, 200, 0.26)");
                glow.addColorStop(1, "rgba(255, 244, 200, 0)");
                ctx.fillStyle = glow;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                for (let i = 0; i < 8; i++) {
                    const x = ((i * 97) + ((t / 28) % (canvas.width + 80))) % (canvas.width + 80) - 40;
                    const y = 70 + (i * 42);
                    ctx.fillStyle = "rgba(255,255,255,0.08)";
                    ctx.beginPath();
                    ctx.arc(x, y, 16, 0, Math.PI * 2);
                    ctx.arc(x + 16, y + 4, 14, 0, Math.PI * 2);
                    ctx.arc(x - 14, y + 6, 12, 0, Math.PI * 2);
                    ctx.fill();
                }
            } else if (level.title.includes("Sweet Dream")) {
                for (let i = 0; i < 6; i++) {
                    const x = ((i * 140) + ((t / 24) % (canvas.width + 120))) % (canvas.width + 120) - 60;
                    const y = 40 + (i * 52);
                    ctx.fillStyle = "rgba(255,255,255,0.16)";
                    ctx.beginPath();
                    ctx.arc(x, y, 24, 0, Math.PI * 2);
                    ctx.arc(x + 22, y + 6, 20, 0, Math.PI * 2);
                    ctx.arc(x - 20, y + 8, 18, 0, Math.PI * 2);
                    ctx.fill();
                }
                for (let i = 0; i < 16; i++) {
                    ctx.fillStyle = `rgba(255, 232, 120, ${0.08 + ((i % 3) * 0.03)})`;
                    ctx.fillRect(((i * 57) + ((t / 18) % canvas.width)) % canvas.width, (i * 31) % canvas.height, 3, 3);
                }
            } else if (level.title.includes("Dying for Love")) {
                for (let i = 0; i < 5; i++) {
                    const y = ((i * 90) + ((t / 55) % 70)) % canvas.height;
                    ctx.fillStyle = "rgba(255, 60, 90, 0.07)";
                    ctx.fillRect(0, y, canvas.width, 34);
                }
            } else if (level.title.includes("Astral Rising")) {
                for (let i = 0; i < 22; i++) {
                    const x = (i * 43) % canvas.width;
                    const y = ((i * 71) + ((t / 22) % canvas.height)) % canvas.height;
                    const size = i % 3 === 0 ? 3 : 2;
                    ctx.fillStyle = "rgba(230, 210, 255, 0.55)";
                    ctx.fillRect(x, y, size, size);
                }
                for (let i = 0; i < 4; i++) {
                    const beamX = ((i * 170) + ((t / 30) % 90)) % canvas.width;
                    const grad = ctx.createLinearGradient(beamX, 0, beamX + 90, 0);
                    grad.addColorStop(0, "rgba(195, 130, 255, 0)");
                    grad.addColorStop(0.5, "rgba(195, 130, 255, 0.14)");
                    grad.addColorStop(1, "rgba(195, 130, 255, 0)");
                    ctx.fillStyle = grad;
                    ctx.fillRect(beamX, 0, 90, canvas.height);
                }
            }

            ctx.restore();
        }

        function drawOpeningArcHud(level) {
            ctx.save();
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.font = 'bold 15px Inter';

            if (level.type === 'tutorial') {
                const blockers = getInsomniaBlockers();
                const text = blockers.length > 0
                    ? `Sleep Ritual: ${blockers.map(obj => obj.sleepLabel).join(' • ')}`
                    : 'Sleep Ritual: room settled';
                ctx.fillStyle = 'rgba(0,0,0,0.58)';
                ctx.fillRect(16, canvas.height - 48, Math.min(canvas.width - 32, 440), 32);
                ctx.fillStyle = blockers.length > 0 ? '#ffd37a' : '#9bf3b1';
                ctx.fillText(text, 28, canvas.height - 32);
            } else if (level.title.includes("Sweet Dream") && game.sweetRushTimer > 0) {
                ctx.fillStyle = 'rgba(57, 33, 0, 0.62)';
                ctx.fillRect(16, canvas.height - 48, 170, 32);
                ctx.fillStyle = '#ffe87e';
                ctx.fillText('SUGAR RUSH', 28, canvas.height - 32);
            } else if (level.title.includes("Astral Rising") && game.astralFreezeTimer > 0) {
                ctx.fillStyle = 'rgba(22, 9, 42, 0.64)';
                ctx.fillRect(16, canvas.height - 48, 220, 32);
                ctx.fillStyle = '#e5b8ff';
                ctx.fillText('ASTRAL ORBS ACTIVE', 28, canvas.height - 32);
            }

            ctx.restore();
        }

        function startVisionLevelHint(level) {
            if (level.startHint) {
                scheduleGameAction(() => showHint(level.startHint, 4200), 300);
            }
        }

        function startGame() {
            if (game.isGameRunning && !game.isPaused) return;
            game.isGameRunning = true; game.isPaused = false; game.lastTime = performance.now(); 
            keys.touch = false; keys.dash = false;
            // Title Screen Logic
            document.getElementById('titleScreen').classList.add('hidden');
            if (titleAnimId) cancelAnimationFrame(titleAnimId);

            levelIntro.classList.add('hidden'); pauseButton.classList.remove('hidden'); menuButton.classList.remove('hidden'); lyricClueBox.classList.remove('hidden'); inventoryBox.classList.remove('hidden');
            const activeLevel=levels[game.currentLevel];
            startVisionLevelHint(activeLevel);
            game.levelHintTimer = setTimeout(() => { if(game.isGameRunning && !game.isPaused) showHint(activeLevel.hint || 'Look for clues in the lyrics!'); },5000);
            playDreamAudio(game.currentLevel, true);
            startDreamLoop();
        }
        
        function togglePause() {
            if (!game.isGameRunning) return;
            game.isPaused = !game.isPaused;
            if (game.isPaused) { pauseMenu.classList.remove('hidden'); lyricClueBox.classList.add('hidden'); stopDreamLoop(); pauseDreamAudio(); } 
            else { pauseMenu.classList.add('hidden'); lyricClueBox.classList.remove('hidden'); game.lastTime = performance.now(); resumeDreamAudio(); startDreamLoop(); }
        }
        
        function openLevelSelect() {
            pauseMenu.classList.add('hidden'); levelSelectScreen.classList.remove('hidden');
            levelGrid.innerHTML = '';
            levels.forEach((lvl, idx) => {
                const btn = document.createElement('div'); btn.classList.add('level-btn'); btn.textContent = idx + 1;
                if (idx > game.maxLevelReached && !game.lucidModeUnlocked) { btn.classList.add('locked'); btn.textContent = "🔒"; } 
                else { 
                    if (game.lucidModeUnlocked) btn.classList.add('unlocked-cheat');
                    if (idx === game.currentLevel) btn.classList.add('active'); 
                    btn.onclick = () => { loadLevel(idx); }; 
                }
                levelGrid.appendChild(btn);
            });
        }
        
        function closeLevelSelect() { levelSelectScreen.classList.add('hidden'); pauseMenu.classList.remove('hidden'); }
        function openMagicCodeModal() {
            pauseMenu.classList.add('hidden');
            magicCodeModal.classList.remove('hidden');
            magicCodeInput.value = '';
            magicCodeInput.focus();
        }
        function closeMagicCodeModal() {
            magicCodeModal.classList.add('hidden');
            pauseMenu.classList.remove('hidden');
        }
        function submitMagicCode() {
            const code = magicCodeInput.value.trim().toLowerCase();
            if (code === 'meditate') {
                activateLucidMode();
                closeMagicCodeModal();
                return;
            }
            showHint("That code stayed asleep.", 2400);
            magicCodeInput.select();
        }
        function showHint(message, duration = 2000) {
            if (game.hintTimer) clearTimeout(game.hintTimer);
            hintMessage.textContent = message; hintMessage.classList.add('show');
            game.hintTimer = setTimeout(() => { hintMessage.classList.remove('show'); }, duration);
        }
        
        function updateInventoryUI() {
            inventoryBox.innerHTML = '';
            if (game.inventory.length === 0) { inventoryBox.style.display = 'none'; } 
            else { inventoryBox.style.display = 'flex'; game.inventory.forEach(item => { const el = document.createElement('div'); el.textContent = getEmoji(item) || item; el.style.fontSize = '1.2rem'; inventoryBox.appendChild(el); }); }
        }
        
        function updateLivesUI() {
            livesDisplay.textContent = "💪🏾 ".repeat(game.lives);
        }
        
        function updateMoneyUI() {
            moneyDisplay.textContent = `💰 ${game.moneyCollected}`;
        }

        function scheduleGameAction(callback, delay) {
            const actionId = setTimeout(() => {
                game.actionTimers = game.actionTimers.filter(id => id !== actionId);
                callback();
            }, delay);
            game.actionTimers.push(actionId);
            return actionId;
        }

        function clearGameActions() {
            game.actionTimers.forEach(clearTimeout);
            game.actionTimers = [];
        }

        function nextLevel() {
            if(game.isLevelTransitioning) return;
            game.isLevelTransitioning = true;
            clearGameActions();
            game.persistentWinnerIdx = -1; if (game.levelHintTimer) clearTimeout(game.levelHintTimer);
            spawnParticles(player.x, player.y, 50, "#fff");
            scheduleGameAction(() => { loadLevel(game.currentLevel + 1); }, 800);
        }

        function gameOver(message) {
            clearGameActions();
            if (game.levelHintTimer) clearTimeout(game.levelHintTimer);
            shakeScreen(10); game.isGameRunning = false; stopDreamLoop(); stopDreamAudio();
            levelTitle.textContent = "Nightmare..."; levelObjective.textContent = message || "You got lost in the dream.";
            levelStartButton.textContent = "Try Again";
            prepareDreamIntro(game.currentLevel,false);
            levelStartButton.onclick = () => { loadLevel(game.currentLevel); };
            levelIntro.classList.remove('hidden'); pauseButton.classList.add('hidden'); menuButton.classList.add('hidden'); lyricClueBox.classList.add('hidden'); magicCodeModal.classList.add('hidden');
        }
        
        function winGame() {
            clearGameActions();
            game.isGameRunning = false; stopDreamLoop(); stopDreamAudio(); endScreen.classList.remove('hidden'); pauseButton.classList.add('hidden'); menuButton.classList.add('hidden'); lyricClueBox.classList.add('hidden'); magicCodeModal.classList.add('hidden');
        }
        
        function startSpinout() {
            if (player.invulnerable) return;
            player.isSpinning = true;
            player.spinTimer = 1000;
            player.invulnerable = true;
            game.lives--;
            updateLivesUI();
            shakeScreen(20);
            spawnText(player.x + player.width/2, player.y, "CRASH!", "#ff0000");
            
            if (game.lives <= 0) {
                scheduleGameAction(() => gameOver("Too many crashes!"), 1000);
            }
        }
        
        function activateLucidMode() {
            if (game.lucidModeUnlocked) return;
            game.lucidModeUnlocked = true;
            showHint("Third Eye Opened 👁️ - Lucid Mode Active");
            spawnParticles(canvas.width/2, canvas.height/2, 100, "#00ffff");
        }
        
        function doLucidTouch() {
            if (keys.touch) keys.touch = false;
            
            const level = levels[game.currentLevel];
            if (level.type === 'tile_light_up') {
                 const t = getTileAt(player.x + player.width/2, player.y + player.height/2);
                 if (t && t.active) {
                     t.active = false; game.collected++;
                     spawnParticles(t.x+20, t.y+20, 20, "#fff"); spawnText(t.x+20, t.y, "👟", "#fff");
                     if (game.collected >= game.targetCount) { showHint("Dance complete!"); scheduleGameAction(nextLevel, 1000); } 
                     else { activateRandomTile(); }
                     return;
                 }
            }
            
            // Interaction logic for standard levels
            if (game.interactionTarget) {
                const obj = game.interactionTarget;
                const ox = obj.x + game.fixedTileSize / 2; const oy = obj.y + game.fixedTileSize / 2;
                spawnParticles(ox, oy, 10, "#ffcc00");

                if (level.type === 'vision_hangman' && obj.type === 'vision_letter') {
                    if (obj.revealed) {
                        showHint("That letter is already locked in.", 2200);
                        return;
                    }

                    obj.revealed = true;
                    obj.opacity = 1;
                    obj.isInteractable = false;

                    const slotIndex = game.visionSlots.findIndex((filled, idx) => !filled && game.visionWord[idx] === obj.letter);
                    if (slotIndex !== -1) {
                        obj.isCorrect = true;
                        obj.color = '#59f48a';
                        game.visionSlots[slotIndex] = true;
                        spawnParticles(ox, oy, 25, "#ffff88");
                        spawnText(ox, oy - 20, obj.letter, "#ffff88");
                        showHint(`Found ${obj.letter}!`, 1800);

                        if (game.visionSlots.every(Boolean)) {
                            game.levelCleared = true;
                            showHint("Her vision is back!", 2600);
                            scheduleGameAction(nextLevel, 1200);
                        }
                    } else {
                        obj.isCorrect = false;
                        obj.color = '#ffb347';
                        game.visionMistakes++;
                        if (!game.visionWrongLetters.includes(obj.letter)) game.visionWrongLetters.push(obj.letter);
                        spawnParticles(ox, oy, 18, "#ff6666");
                        spawnText(ox, oy - 20, "NOPE", "#ff6666");

                        if (game.visionMistakes >= game.visionMaxMistakes) {
                            scheduleGameAction(() => gameOver("The hangman was completed before she got her vision back."), 900);
                        } else {
                            showHint(`Wrong letter. ${game.visionMaxMistakes - game.visionMistakes} tries left.`, 2200);
                        }
                    }
                    return;
                }

                if (level.type === 'tutorial') {
                    if (obj.isBed) {
                        const blockers = getInsomniaBlockers();
                        if (blockers.length > 0) {
                            showHint(`Still awake: ${blockers.map(item => item.sleepLabel).join(', ')}`, 2600);
                            spawnText(ox, oy - 20, "Not Yet", "#ff5555");
                        } else {
                            showHint("Sweet dreams...");
                            spawnText(ox, oy - 20, "Zzz...", "#aaa");
                            nextLevel();
                        }
                        return;
                    }
                    if (obj.isSleepBlocker && !obj.cleared) {
                        obj.cleared = true;
                        obj.isInteractable = false;
                        obj.emoji = obj.settledDisplay || '';
                        if (obj.type === 'lamp') {
                            obj.isLightOn = false;
                            spawnText(ox, oy - 20, "Click!", "#ffff00");
                            showHint("The light clicked off.");
                        } else if (obj.type === 'phone') {
                            spawnText(ox, oy - 20, "Silent", "#7ee2ff");
                            showHint("The phone stopped buzzing.");
                        } else if (obj.type === 'blinds') {
                            spawnText(ox, oy - 20, "Moonlight", "#cbd5ff");
                            showHint("You closed the blinds and let the moon in.");
                        } else if (obj.type === 'thought') {
                            spawnText(ox, oy - 20, "Breathe", "#d7c6ff");
                            showHint("Your racing thoughts finally slowed down.");
                        }
                        return;
                    }
                }
                
                if (level.type === 'ascension' && obj.char === 'X') {
                    spawnText(ox, oy-20, "WAKING UP...", "#ffffff");
                    winGame();
                    return;
                }
                
                if (level.type === 'investment_run') {
                    if (obj.type === 'office') {
                        const paycheckEvery = level.paycheckEvery || 3;
                        game.officeClicks++;
                        spawnText(ox, oy-20, "WORK", "#ffff00");
                        if (game.officeClicks % paycheckEvery === 0) {
                            // Spawn money at bank location (Bank is at index 1 in worldData based on current map)
                            const bank = game.worldData.find(d => d.type === 'bank');
                            if (bank) {
                                // Add new money entity slightly randomized near bank
                                game.worldData.push({
                                    x: bank.x + (Math.random()*20 - 10),
                                    y: bank.y + (Math.random()*20 - 10) + 40, // Below bank
                                    char: '$',
                                    emoji: '💰',
                                    isInteractable: true,
                                    type: 'money',
                                    display: '💰'
                                });
                                showHint("Paycheck deposited at Bank!");
                            }
                        }
                    }
                    if (obj.type === 'money') {
                        game.moneyCollected++;
                        updateMoneyUI();
                        showHint(`Got Cash! (${game.moneyCollected})`);
                        spawnText(ox, oy-20, "$$$", "#00ff00");
                        // Remove this specific money bag
                        const idx = game.worldData.indexOf(obj);
                        if (idx > -1) game.worldData.splice(idx, 1);
                        game.interactionTarget = null; // Clear target so we don't re-click
                    }
                    if (obj.type === 'home') {
                        if (game.moneyCollected > 0) {
                            game.investedHouse += game.moneyCollected;
                            game.moneyCollected = 0;
                            updateMoneyUI();
                            showHint(`Saved at home. (Total: ${game.investedHouse})`);
                            spawnText(ox, oy-20, "SAVED", "#00ffff");
                        } else {
                            showHint("Need money from bank first!");
                        }
                    }
                    if (obj.type === 'invest') {
                        if (game.moneyCollected > 0) {
                            game.investedStar += game.moneyCollected;
                            game.moneyCollected = 0;
                            updateMoneyUI();
                            spawnText(ox, oy-20, "INVESTED", "#ff00ff");
                            
                            const investGoal = level.investGoal || 3;
                            if (game.investedStar > game.investedHouse && game.investedStar >= investGoal) {
                                showHint("Self-Investment Pays Off!");
                                scheduleGameAction(nextLevel, 1500);
                            } else {
                                showHint(`Invested: ${game.investedStar}. Need more than House (${game.investedHouse})!`);
                            }
                        } else {
                            showHint("Need cash to invest!");
                        }
                    }
                    return;
                }


                if (level.type === 'surf_runner' && obj.char === 'X') {
                    if (game.targetCount > 0 && game.collected < game.targetCount) {
                        showHint(`Need ${game.targetCount - game.collected} more boost${game.targetCount - game.collected === 1 ? '' : 's'} before the TV can power on.`);
                        spawnText(ox, oy - 20, "LOW POWER", "#ffd166");
                        return;
                    }
                    obj.isOn = true;
                    spawnParticles(ox, oy, 70, "#9fe8ff");
                    spawnText(ox, oy - 20, "TV ON", "#9fe8ff");
                    startTvGlitchTransition(obj);
                    return;
                }

                if (level.type === 'mind_manifest') {
                    if (obj.type === 'mind_spark') {
                        obj.isCollected = true;
                        obj.isInteractable = false;
                        obj.emoji = '';
                        game.mindSparksCollected++;
                        game.mindActiveColor = obj.trailColor;
                        game.mindPalette.push(obj.trailColor);
                        spawnParticles(ox, oy, 40, obj.trailColor);
                        spawnText(ox, oy - 20, obj.label || "IDEA", obj.trailColor);
                        showHint(`${obj.label || "Inspiration"} awakened.`, 2200);

                        const requiredSparks = level.requiredSparks || 4;
                        if (!game.mindPortalUnlocked && game.collected >= game.targetCount && game.mindSparksCollected >= requiredSparks) {
                            const portal = game.worldData.find(item => item.type === 'mind_portal');
                            if (portal) {
                                portal.char = 'S';
                                portal.trueForm = portal.unlockForm || 'S';
                                portal.emoji = portal.display;
                                portal.isInteractable = true;
                                game.mindPortalUnlocked = true;
                                showHint("A new reality just opened.", 2600);
                            }
                        }
                        return;
                    }

                    if (obj.type === 'mind_portal') {
                        if (!game.mindPortalUnlocked) {
                            const requiredSparks = level.requiredSparks || 4;
                            showHint(`Paint ${game.targetCount} tiles and awaken all ${requiredSparks} sparks first.`, 2400);
                            return;
                        }
                        spawnParticles(ox, oy, 90, "#d8b4ff");
                        spawnText(ox, oy - 20, "MANIFEST", "#d8b4ff");
                        scheduleGameAction(nextLevel, 900);
                        return;
                    }
                }
                
                if (level.type === 'lucid_choice') { if (obj.trueForm === 'D') gameOver("Wrong choice..."); else { showHint("Wisely chosen."); nextLevel(); } return; }
                
                if (level.title.includes("Mirrors")) {
                    obj.isInteractable = false; 
                    if (obj.trueForm === 'D') { obj.emoji = '👿'; spawnParticles(ox, oy, 30, "#555"); shakeScreen(10); spawnText(ox, oy - 20, "DEMON!", "#ff0000"); scheduleGameAction(() => gameOver("Broken Mirror... Bad luck!"), 1000); } 
                    else { obj.emoji = '⭐'; spawnParticles(ox, oy, 100, "#ffff00"); spawnParticles(ox, oy, 80, "#ffffff"); shakeScreen(30); spawnText(ox, oy - 40, "SUPER NOVA!", "#ffff00"); showHint("You found the Star!"); scheduleGameAction(nextLevel, 1500); }
                    return;
                }

                if (level.title.includes("Cat-Women")) {
                    obj.isInteractable = false;
                    if (obj.trueForm === 'G') { obj.emoji = '👻'; spawnParticles(ox, oy, 20, "#888"); spawnText(ox, oy - 20, "BOO!", "#fff"); scheduleGameAction(() => gameOver("It was a ghost!"), 800); } 
                    else { obj.emoji = '💃'; spawnParticles(ox, oy, 50, "#ff00ff"); spawnText(ox, oy - 20, "HALLE!", "#ff00ff"); showHint("Found her!"); scheduleGameAction(nextLevel, 1500); }
                    return;
                }
                
                if (obj.isCollectible || obj.char === game.target || (level.title.includes("Dying for Love") && obj.trueForm === 'H')) {
                    spawnParticles(ox, oy, 15, "#00ff00"); spawnText(ox, oy - 20, "+1", "#00ff00");
                    if (obj.isCollectible) {
                        game.inventory.push(obj.char); updateInventoryUI(); obj.isCollected = true; obj.isInteractable = false; obj.emoji = '';
                        showHint(`Found ${getEmoji(obj.char)}!`);
                        const gate = game.worldData.find(g => g.isGate);
                        if (gate && game.inventory.length >= level.questItems.length) { showHint(`Return to the ${gate.display}!`); }
                        return;
                    } else if (level.type === 'lucid_find' || level.type === 'stealth_collect') {
                        obj.char = obj.trueForm; obj.emoji = obj.display || getEmoji(obj.char);
                        if (['D','G','x','P'].includes(obj.trueForm)) { 
                            if (level.title.includes("No Faking")) { showHint("Fake!"); obj.emoji = '🚫'; return; }
                            gameOver("It was a trap!"); return; 
                        }
                        if (obj.trueForm === 'S') { // Success
                             showHint("You found it!");
                             scheduleGameAction(nextLevel, 1000);
                             return;
                        }
                        // Eye Test Interaction Victory
                        if (level.title.includes("Eye Test") && obj.trueForm === 'g') {
                             game.levelCleared = true;
                             obj.isCollected = true; 
                             showHint("Vision Cleared!");
                             scheduleGameAction(nextLevel, 2000);
                             return;
                        }

                        if (level.title.includes("Dying for Love")) {
                            game.collected++; obj.isCollected = true; obj.isInteractable = false; obj.emoji = ''; 
                            spawnText(ox, oy - 20, "Got Heart!", "#ff0000"); showHint(`Collected ${game.collected}/3 Hearts`);
                            game.dangers.forEach(danger => {
                                if (danger.char === level.danger) {
                                    danger.speedMult = Math.min((danger.speedMult || 1) + 0.08, 1.75);
                                }
                            });
                            if (game.collected >= 3) { nextLevel(); } return;
                        }
                        // Stealth Collect logic (Badman)
                        if (level.type === 'stealth_collect') {
                            game.collected++; obj.isCollected = true; obj.isInteractable = false; obj.emoji = '';
                            spawnText(ox, oy - 20, "Saved Candy!", "#ffff00");
                            if (game.collected >= game.targetCount) { nextLevel(); }
                            return;
                        }
                        showHint(`Found it!`); if (obj.char === game.target) scheduleGameAction(nextLevel, 1000); return;
                    }
                }
                
                if (level.type === 'drop_catch' && obj.char === 'A') {
                     game.collected++; obj.isCollected = true; obj.emoji = '';
                     spawnParticles(ox, oy, 15, "#ffaa00"); spawnText(ox, oy, "Cheers!", "#ffaa00");
                     if (game.collected >= game.targetCount) { showHint("Bottoms Up!"); scheduleGameAction(nextLevel, 1000); }
                     return;
                }
                
                if (level.type === 'fetch_quest' && obj.isGate) {
                    if (game.inventory.length >= level.questItems.length) { spawnText(ox, oy - 20, "Thanks!", "#fff"); nextLevel(); } 
                    else { showHint(`Need more items!`); }
                    return;
                }
            } else {
                const cx = player.x + player.width / 2; const cy = player.y + player.height / 2;
                spawnText(cx, cy - 40, "?", "#ccc");
            }
        }

        function doDash() {
            if (game.isPaused || !game.isGameRunning) return;
            const now = Date.now();
            if (now - player.dashCooldown > 1000) { 
                player.isDashing = true; player.dashDuration = 200; player.dashCooldown = now;
                spawnParticles(player.x + player.width/2, player.y + player.height/2, 20, "#00ffff");
                spawnText(player.x, player.y, "DASH!", "#00ffff");
            }
        }

        // --- Updates ---
        function update(deltaTime) {
            const level = levels[game.currentLevel];

            if (game.tvGlitchActive) {
                game.tvGlitchTimer += deltaTime;
                updateParticles(deltaTime);
                if (game.tvGlitchTimer >= 1300) {
                    loadLevel(game.currentLevel + 1);
                }
                return;
            }
            
            // Spinout Logic
            if (player.isSpinning) {
                player.spinAngle += 0.4;
                player.spinTimer -= deltaTime;
                if (player.spinTimer <= 0) {
                    player.isSpinning = false;
                    player.spinAngle = 0;
                    scheduleGameAction(() => { player.invulnerable = false; }, 2000); // 2s Invuln after spin
                }
                return; // Disable movement while spinning
            }
            
            // Timer Logic
            if (level.timeLimit && !game.isPaused) {
                game.timeLeft -= deltaTime / 1000;
                timerDisplay.textContent = Math.max(0, game.timeLeft).toFixed(2);
                if (game.timeLeft <= 0) { gameOver("Kids Arrived! Game Over."); return; }
            }

            let currentSpeed = player.baseSpeed;
            
            // Lazy Legs Effect
            if (level.type === 'lazy_legs') {
                currentSpeed *= 0.5;
            }
            if (level.title.includes("Sweet Dream") && game.sweetRushTimer > 0) {
                currentSpeed *= 1.45;
                game.sweetRushTimer -= deltaTime;
            }
            if (level.type === 'surf_runner' && game.surfBoostTimer > 0) {
                currentSpeed *= 1.25;
                game.surfBoostTimer = Math.max(0,game.surfBoostTimer-deltaTime);
            }
            if (level.title.includes("Astral Rising") && game.astralFreezeTimer > 0) {
                game.astralFreezeTimer -= deltaTime;
            }

            if (player.isDashing) {
                currentSpeed = player.dashSpeed; player.dashDuration -= deltaTime;
                spawnParticles(player.x + player.width/2, player.y + player.height, 1, "#00ffff"); 
                if (player.dashDuration <= 0) player.isDashing = false;
            }

            const moveStep = currentSpeed * deltaTime;
            let dx = 0, dy = 0;

            if (keys.joyActive) { dx = keys.joyX * moveStep; dy = keys.joyY * moveStep; } 
            else {
                if (keys.up) dy = -moveStep; if (keys.down) dy = moveStep;
                if (keys.left) dx = -moveStep; if (keys.right) dx = moveStep;
            }

            if (level.title.includes("Sweet Dream")) {
                const gustTile = getTileAt(player.x + (player.width / 2), player.y + player.height - 6);
                if (gustTile && gustTile.char === 'W') {
                    dx += ((((gustTile.r + Math.floor(Date.now() / 650)) % 2 === 0) ? 1 : -1) * moveStep * 0.34);
                    if (Math.random() < 0.07) {
                        spawnParticles(player.x + player.width / 2, player.y + player.height / 2, 1, "#ffffff");
                    }
                }
                if (game.sweetRushTimer > 0 && Math.random() < 0.26) {
                    spawnParticles(player.x + player.width / 2, player.y + player.height / 2, 1, "#ffe87e");
                }
            }

            if (level.type === 'surf_runner') {
                const centerX=player.x+player.width/2, centerY=player.y+player.height/2;
                const shore = centerY < (level.shoreRows || 4)*game.fixedTileSize;
                const current = getSurfCurrentAtPosition(level,centerX,centerY);
                const inputX=keys.joyActive?keys.joyX:(Number(keys.right)-Number(keys.left));
                const inputY=keys.joyActive?keys.joyY:(Number(keys.down)-Number(keys.up));
                const reverse=inputY>0.08;
                // On dry sand, no current. Reverse is always positive in water, even during boost.
                if(shore){dx=inputX*moveStep*.9;dy=inputY*moveStep*.9;}
                else {
                    dx=(inputX*.98+current.x*(reverse?.22:.48))*moveStep;
                    if(reverse) dy=moveStep*(inputY*.68+Math.max(0,-current.y)*.04);
                    else dy=moveStep*(current.y*.72+inputY*.55-(game.surfBoostTimer>0?.13:0));
                }
                if(!shore && Math.random() < (game.surfBoostTimer > 0 ? 0.45 : 0.22)) {
                    spawnParticles(centerX,player.y+player.height-8,1,"#c9f6ff");
                }
            }

            if (level.title.includes("Astral Rising")) {
                dy -= moveStep * 0.08;
                if (game.astralFreezeTimer > 0 && Math.random() < 0.28) {
                    spawnParticles(player.x + player.width / 2, player.y + player.height / 2, 1, "#d9b7ff");
                }
            }
            
            if (level.effect === 'reversed') { dx = -dx; dy = -dy; }
            if (keys.touch) doLucidTouch();
            if (!game.isGameRunning || game.isLevelTransitioning) return;
            if (keys.dash) { doDash(); keys.dash = false; }

            const previousCenterY = player.y + player.height/2;
            const nextX = player.x + dx; const nextY = player.y + dy;
            if (!isWallCollision(nextX, player.y)) player.x = nextX;
            if (!isWallCollision(player.x, nextY)) player.y = nextY;
            
            // Full-width finish line; crossing with the car center is sufficient.
            if(level.type==='car_runner'){
                const lineY=((level.finishRow||2)+.5)*game.fixedTileSize;
                const centerX=player.x+player.width/2, centerY=player.y+player.height/2;
                if(previousCenterY>=lineY && centerY<=lineY && centerX>=game.fixedTileSize && centerX< (game.levelMap[0].length-1)*game.fixedTileSize){
                    showHint('FINISH!');nextLevel();return;
                }
                if(game.isLevelTransitioning)return;
            }
            // Ascension: clamp movement to the star horizon and use a bounded perspective scale.
            if (level.type === 'ascension') {
                const star=game.worldData.find(o=>o.char==='X');
                if(star){
                    const horizonY=star.y+game.fixedTileSize/2+12-player.height/2;
                    player.y=Math.max(horizonY,player.y);
                    const startY=(level.map.length-2)*game.fixedTileSize-(player.height-game.fixedTileSize);
                    const progress=Math.max(0,Math.min(1,(startY-player.y)/Math.max(1,startY-horizonY)));
                    player.scale=2-progress*1.76;
                }
            }

            updateWorldData(deltaTime);
            if (level.type === 'mind_manifest') {
                paintMindRealityTrail();
            }
            updateParticles(deltaTime);
            checkCollisions();
            
            // Interaction Target Logic
            const cx = player.x + player.width / 2; const cy = player.y + player.height / 2;
            const touchRadius = 100; game.interactionTarget = null; let bestDist = touchRadius;
            
            for (const obj of game.worldData) {
                if (obj.isInteractable && !obj.isCollected) {
                    const ox = obj.x + game.fixedTileSize / 2; const oy = obj.y + game.fixedTileSize / 2;
                    const dist = Math.hypot(cx - ox, cy - oy);
                    let bias = 0; if (oy > cy) bias = -15; 
                    if (dist + bias < bestDist) { bestDist = dist + bias; game.interactionTarget = obj; }
                }
            }
            
            // Level Specific Logics
            if (level.type === 'tutorial') {
                game.worldData.forEach(obj => {
                    if (obj.isSleepBlocker && !obj.cleared && Math.random() < 0.02) {
                        const color = obj.type === 'lamp' ? "#ffe8a3" : obj.type === 'phone' ? "#7ee2ff" : obj.type === 'blinds' ? "#cbd5ff" : "#d7c6ff";
                        spawnParticles(obj.x + 20, obj.y + 20, 1, color);
                    }
                });
            }
            if (game.currentLevel === 2) {
                game.heartTimer += deltaTime;
                const hearts = game.worldData.filter(o => o.trueForm === 'H' && !o.isCollected);
                if (hearts.length > 0 && Math.random() < 0.06) {
                    const pulse = hearts[Math.floor(Math.random() * hearts.length)];
                    spawnParticles(pulse.x + 20, pulse.y + 20, 1, "#ff6b8b");
                }
                if (game.heartTimer > 4500) {
                    game.heartTimer = 0;
                    const tombstones = shuffleArray(game.worldData.filter(o => o.char === 't' || o.type === 'grave'));
                    hearts.forEach(heart => {
                        if (tombstones.length > 0) {
                            const target = tombstones[Math.floor(Math.random() * tombstones.length)];
                            heart.x = target.x; heart.y = target.y; spawnParticles(heart.x + 20, heart.y + 20, 15, "#ff0000");
                        }
                    });
                }
            }
            if (level.title.includes("Mirrors")) {
                game.mirrorHintTimer += deltaTime;
                if (game.mirrorHintTimer > 2000) {
                    game.mirrorHintTimer = 0;
                    const starMirror = game.worldData.find(o => o.trueForm === 'S' && !o.isCollected);
                    if (starMirror) { spawnParticles(starMirror.x + 20, starMirror.y + 20, 8, "#ffffaa"); }
                }
            }
            if (level.type === 'drop_catch') {
                game.supplyDropTimer += deltaTime;
                if (game.supplyDropTimer > 2000) { 
                    game.supplyDropTimer = 0;
                    const dropX = Math.floor(Math.random() * 11) + 1; 
                    game.worldData.push({ x: dropX * game.fixedTileSize, y: 60, char: 'A', emoji: '🥃', isMoving: true, isInteractable: true, vy: 0.1 });
                }
                game.worldData.forEach(obj => {
                    if (obj.vy && !obj.isCollected) {
                        obj.y += obj.vy * deltaTime;
                        if (obj.y > canvas.height) { obj.isCollected = true; obj.emoji = ''; spawnText(obj.x, canvas.height-20, "Miss!", "#ff0000"); }
                    }
                });
            }
            
            const targetCamX = player.x + (player.width / 2); const targetCamY = player.y + (player.height / 2);
            game.camera.x += (targetCamX - game.camera.x) * 0.1; game.camera.y += (targetCamY - game.camera.y) * 0.1;
            if (game.shake > 0) game.shake *= 0.9; if (game.shake < 0.5) game.shake = 0;
        }
        
        function updateWorldData(deltaTime) {
            const level = levels[game.currentLevel];
            const moveSpeed = (player.baseSpeed * 0.5) * deltaTime;
            game.worldData.forEach(obj => {
                if (obj.isFollower) {
                    const solvedLetters = game.visionSlots.filter(Boolean).length;
                    const dx = player.x - obj.x;
                    const dy = player.y - obj.y;
                    const dist = Math.hypot(dx, dy);
                    const desiredDistance = Math.max(18, 96 - (solvedLetters * 12));
                    const speed = moveSpeed * ((obj.speedMult || 0.22) + (solvedLetters * 0.14));
                    if (dist > desiredDistance && dist > 0) {
                        obj.x += (dx / dist) * speed;
                        obj.y += (dy / dist) * speed;
                    }
                    return;
                }
                if (level.title.includes("Astral Rising") && game.astralFreezeTimer > 0 && obj.char === level.danger) {
                    return;
                }
                // Ghost / Chaser Logic
                if (obj.isMoving && obj.isChaser) {
                    // Simple Chasing Logic
                    const dx = player.x - obj.x; const dy = player.y - obj.y;
                    const dist = Math.hypot(dx, dy);
                    const speed = (moveSpeed * (obj.speedMult || 1));
                    if (dist > 5) {
                        obj.x += (dx / dist) * speed; obj.y += (dy / dist) * speed;
                    }
                }
                else if (obj.isMoving && obj.isGhost) {
                   if (!obj.dir) obj.dir = {x:1, y:0}; 
                   obj.x += obj.dir.x * moveSpeed; obj.y += obj.dir.y * moveSpeed;
                   if (isWallCollision(obj.x, obj.y, true)) {
                       obj.x -= obj.dir.x * moveSpeed; obj.y -= obj.dir.y * moveSpeed;
                       const dirs = [{x:1,y:0}, {x:-1,y:0}, {x:0,y:1}, {x:0,y:-1}];
                       obj.dir = dirs[Math.floor(Math.random()*dirs.length)];
                   }
                   if (Math.random() < 0.02) {
                        const dirs = [{x:1,y:0}, {x:-1,y:0}, {x:0,y:1}, {x:0,y:-1}];
                        obj.dir = dirs[Math.floor(Math.random()*dirs.length)];
                   }
                } else if (obj.isMoving && obj.path) {
                    const targetPos = obj.path[obj.currentPathIndex];
                    const tx = targetPos.x * game.fixedTileSize; const ty = targetPos.y * game.fixedTileSize;
                    const dist = Math.hypot(tx - obj.x, ty - obj.y);
                    const actualSpeed = moveSpeed * (obj.speedMult || 1);
                    
                    if (dist < actualSpeed) {
                        obj.x = tx; obj.y = ty; obj.currentPathIndex = (obj.currentPathIndex + 1) % obj.path.length;
                    } else if (dist > 0) {
                        obj.x += ((tx - obj.x) / dist) * actualSpeed; obj.y += ((ty - obj.y) / dist) * actualSpeed;
                    }
                    const danger = game.dangers.find(d => d.worldData === obj);
                    if (danger) { danger.x = obj.x; danger.y = obj.y; }
                }
            });
        }

        function paintMindRealityTrail() {
            const level = levels[game.currentLevel];
            const centerX = player.x + (player.width / 2);
            const centerY = player.y + (player.height / 2);
            const tile = getTileAt(centerX, centerY);
            if (!tile || tile.char !== '.') return;

            const radius = game.mindSparksCollected >= 3 ? 1 : 0;
            const baseColor = game.mindPalette.length > 0
                ? game.mindPalette[(game.collected + game.mindSparksCollected) % game.mindPalette.length]
                : game.mindActiveColor;

            for (let dr = -radius; dr <= radius; dr++) {
                for (let dc = -radius; dc <= radius; dc++) {
                    const nextTile = getTileAt(centerX + (dc * game.fixedTileSize), centerY + (dr * game.fixedTileSize));
                    if (!nextTile || nextTile.char !== '.' || nextTile.painted) continue;
                    nextTile.painted = true;
                    nextTile.paintColor = baseColor;
                    game.collected++;
                    if (Math.random() < 0.18) {
                        spawnParticles(nextTile.x + 20, nextTile.y + 20, 4, baseColor);
                    }
                }
            }

            const requiredSparks = level.requiredSparks || 4;
            if (!game.mindPortalUnlocked && game.collected >= game.targetCount && game.mindSparksCollected >= requiredSparks) {
                const portal = game.worldData.find(obj => obj.type === 'mind_portal');
                if (portal) {
                    portal.char = 'S';
                    portal.trueForm = portal.unlockForm || 'S';
                    portal.emoji = portal.display;
                    portal.isInteractable = true;
                    game.mindPortalUnlocked = true;
                    showHint("A new reality just opened.", 2600);
                    spawnParticles(portal.x + 20, portal.y + 20, 70, "#d8b4ff");
                }
            }
        }

        function getTileAt(x, y) {
            const c = Math.floor(x / game.fixedTileSize); const r = Math.floor(y / game.fixedTileSize);
            if (r >= 0 && r < game.levelMap.length && c >= 0 && c < game.levelMap[0].length) { return game.levelMap[r][c]; }
            return null;
        }
        
        function isWallCollision(x, y, isEmoji = false) {
            let w = isEmoji ? game.fixedTileSize : player.width; let h = isEmoji ? game.fixedTileSize : player.height;
            const footY = y + h - (game.fixedTileSize * 0.2);
            const footLeft = x + (w * 0.2); const footRight = x + (w * 0.8);
            const corners = [{x: footLeft, y: footY}, {x: footRight, y: footY}];
            for (const c of corners) {
                const tile = getTileAt(c.x, c.y);
                if (!tile) return true; 
                // Updated wall chars including Eye Chart letters
                if (['#', 'm', 'M', 'v', 'J', 'S', 'O', '|', 'x', 'B', 'Z', 't'].includes(tile.char)) return true;
                
                // Special Eye Test Level Wall Logic
                if (levels[game.currentLevel].title.includes("Eye Test") && 
                    ['E','F','P','T','O','Z','L','D','C','A','B','J','K','M','N','Q','R','U','V','W','X'].includes(tile.char)) {
                    return true;
                }

                if (['vvvvvvvvvv'].includes(tile.char)) return true;
            }
            return false;
        }

        function checkCollisions() {
            const pRect = { x: player.x, y: player.y, width: player.width, height: player.height };
            const level = levels[game.currentLevel];

            // Teleporters (Level 18)
            game.worldData.forEach(obj => {
                if (obj.isTeleporter) {
                    const tRect = { x: obj.x, y: obj.y, width: game.fixedTileSize, height: game.fixedTileSize };
                    if (isRectCollision(pRect, tRect)) {
                        player.x = obj.destX * game.fixedTileSize;
                        // FIX: Calculate Y to align player feet with tile bottom, avoiding wall clipping
                        player.y = (obj.destY * game.fixedTileSize) - (player.height - game.fixedTileSize);
                        
                        spawnParticles(player.x, player.y, 30, "#00ffff");
                        spawnText(player.x, player.y-20, "WARP!", "#00ffff");
                    }
                }
            });

            // Check WorldData Targets (for cases where map tiles are hidden/replaced)
            for (const obj of game.worldData) {
                if ((obj.char === game.target || obj.trueForm === game.target) && !obj.isCollected) {
                     const tRect = { x: obj.x, y: obj.y, width: game.fixedTileSize, height: game.fixedTileSize };
                     if (isRectCollision(pRect, tRect)) {
                         // trigger interaction
                         game.interactionTarget = obj;
                         
                         // Note: Removed automatic doLucidTouch here for specific levels
                         // to ensure manual interaction is required as per user request
                         
                         return;
                     }
                }
                
                // Also handle special named targets like Finish Line (X)
                if ((level.type === 'car_runner' && obj.char === 'X') || (level.type === 'ascension' && obj.char === 'X') || (level.type === 'surf_runner' && obj.char === 'X')) {
                    const tRect = { x: obj.x, y: obj.y, width: game.fixedTileSize, height: game.fixedTileSize };
                    if (isRectCollision(pRect, tRect)) {
                         game.interactionTarget = obj;
                         return;
                    }
                }

                if (level.title.includes("Sweet Dream") && obj.type === 'sweet_boost' && !obj.isCollected) {
                    const sweetRect = { x: obj.x + 6, y: obj.y + 6, width: game.fixedTileSize - 12, height: game.fixedTileSize - 12 };
                    if (isRectCollision(pRect, sweetRect)) {
                        obj.isCollected = true;
                        obj.emoji = '';
                        game.sweetRushTimer = 3500;
                        spawnParticles(obj.x + 20, obj.y + 20, 32, "#ffe87e");
                        spawnText(obj.x + 20, obj.y, "SUGAR RUSH!", "#ffe87e");
                        showHint("Golden cronut caught. Sugar Rush!", 1800);
                    }
                }

                if (level.title.includes("Astral Rising") && obj.type === 'astral_orb' && !obj.isCollected) {
                    const orbRect = { x: obj.x + 5, y: obj.y + 5, width: game.fixedTileSize - 10, height: game.fixedTileSize - 10 };
                    if (isRectCollision(pRect, orbRect)) {
                        obj.isCollected = true;
                        obj.emoji = '';
                        game.astralFreezeTimer = 3200;
                        spawnParticles(obj.x + 20, obj.y + 20, 36, "#d9b7ff");
                        spawnText(obj.x + 20, obj.y, "ASTRAL", "#d9b7ff");
                        showHint("The demons froze in the astral lane.", 1800);
                    }
                }

                if (level.type === 'surf_runner' && obj.type === 'surf_boost' && !obj.isCollected) {
                    const boostRect = { x: obj.x + 4, y: obj.y + 4, width: game.fixedTileSize - 8, height: game.fixedTileSize - 8 };
                    if (isRectCollision(pRect, boostRect)) {
                        obj.isCollected = true;
                        obj.emoji = '';
                        game.collected++;
                        game.surfBoostTimer = 1800;
                        spawnParticles(obj.x + 20, obj.y + 20, 30, "#fff2a8");
                        spawnText(obj.x + 20, obj.y, "BOOST!", "#fff2a8");
                        showHint(game.targetCount > 0 ? `Boost ${game.collected}/${game.targetCount}` : "Speed surge!", 1600);
                    }
                }
            }

            // Dangers
            if (!player.invulnerable) {
                for (const d of game.dangers) {
                    const dRect = { x: d.x+10, y: d.y+10, width: game.fixedTileSize-20, height: game.fixedTileSize-20 };
                    if (isRectCollision(pRect, dRect)) { 
                        if (level.type === 'car_runner' && d.char === 'M') {
                            startSpinout(); return;
                        }
                        if (level.type === 'surf_runner') {
                            gameOver("Wipeout!");
                            return;
                        }
                        gameOver("Caught!"); return; 
                    }
                }
                // Dynamic Dangers (Chasers)
                game.worldData.forEach(obj => {
                    if (obj.isChaser && obj.char === level.danger) {
                        const dRect = { x: obj.x+10, y: obj.y+10, width: game.fixedTileSize-20, height: game.fixedTileSize-20 };
                        if (isRectCollision(pRect, dRect)) { gameOver("Caught by Ghost!"); return; }
                    }
                    if (level.type === 'car_runner' && obj.char === 'M') {
                        const dRect = { x: obj.x, y: obj.y, width: 30, height: 30 }; // Smaller emoji hitbox
                        if (isRectCollision(pRect, dRect)) { startSpinout(); return; }
                    }
                    // Lazy Legs Obstacles
                    if (level.type === 'lazy_legs' && obj.char === 'C') {
                         const dRect = { x: obj.x+5, y: obj.y+5, width: 30, height: 30 };
                         if (isRectCollision(pRect, dRect)) { gameOver("Pinched by Crab!"); return; }
                    }
                });
            }

            if (level.type === 'drop_catch') {
                for (const obj of game.worldData) {
                    if (obj.vy && !obj.isCollected) {
                         const itemRect = { x: obj.x, y: obj.y, width: 40, height: 40 };
                         if (isRectCollision(pRect, itemRect)) { doLucidTouch(); game.interactionTarget = obj; doLucidTouch(); }
                    }
                }
            }

            for (let r = 0; r < game.levelMap.length; r++) {
                for (let c = 0; c < game.levelMap[r].length; c++) {
                    const obj = game.levelMap[r][c];
                    if (obj.char === game.target) {
                        const tRect = { x: obj.x, y: obj.y, width: game.fixedTileSize, height: game.fixedTileSize };
                        if (isRectCollision(pRect, tRect)) {
                            // Only auto-collect for 'collect' types, others require manual interaction
                            if (level.type === 'collect' || level.type === 'stealth_collect') {
                                game.collected++; obj.char = '.'; obj.emoji = ''; spawnParticles(obj.x+20, obj.y+20, 10, "#ffff00"); spawnText(obj.x, obj.y, "+1", "#ffff00"); showHint(`Collected ${game.collected}/${game.targetCount}`);
                                if (game.collected >= game.targetCount) nextLevel();
                            } else if (level.type === 'find' || level.type === 'find_reversed') { 
                                // Auto triggers for simple find levels
                                nextLevel(); 
                            }
                            else if (level.type === 'car_runner') { 
                                // Manual interaction required, do nothing on collision except set target
                                game.interactionTarget = obj; 
                            }
                            else if (level.type === 'lucid_find') {
                                // For lucid find, typically we require interaction unless specified otherwise
                                // The checkCollisions loop handles map tiles, but our targets might be in worldData or map tiles.
                                // If it's a map tile target for lucid_find, we usually require doLucidTouch.
                                // But if it's explicitly colliding, and not handled by worldData loop, we can set target here.
                                // However, most lucid_find targets are hidden/worldData.
                                // If it's visible on map, we treat it as interactable.
                                game.interactionTarget = obj;
                            }
                            return;
                        }
                    }
                }
            }
        }
        
        function isRectCollision(r1, r2) {
            return r1.x < r2.x+r2.width && r1.x+r1.width > r2.x && r1.y < r2.y+r2.height && r1.y+r1.height > r2.y;
        }

