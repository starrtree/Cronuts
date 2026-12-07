        const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');
        const lyricClueBox = document.getElementById('lyricClueBox');
        const levelIndicator = document.getElementById('levelIndicator');
        const inventoryBox = document.getElementById('inventoryBox');
        const levelIntro = document.getElementById('levelIntro');
        const levelTitle = document.getElementById('levelTitle');
        const levelObjective = document.getElementById('levelObjective');
        const levelStartButton = document.getElementById('levelStartButton');
        const endScreen = document.getElementById('endScreen');
        const pauseButton = document.getElementById('pauseButton');
        const menuButton = document.getElementById('menuButton');
        const pauseMenu = document.getElementById('pauseMenu');
        const magicCodeModal = document.getElementById('magicCodeModal');
        const magicCodeButton = document.getElementById('magicCodeButton');
        const magicCodeInput = document.getElementById('magicCodeInput');
        const submitMagicCodeButton = document.getElementById('submitMagicCodeButton');
        const cancelMagicCodeButton = document.getElementById('cancelMagicCodeButton');
        const levelSelectScreen = document.getElementById('levelSelectScreen');
        const levelGrid = document.getElementById('levelGrid');
        const resumeButton = document.getElementById('resumeButton');
        const hintMessage = document.getElementById('hintMessage');
        const mobileControls = document.getElementById('mobileControls');
        const timerDisplay = document.getElementById('timerDisplay');
        const livesDisplay = document.getElementById('livesDisplay');
        const moneyDisplay = document.getElementById('moneyDisplay');
        
        // Title Screen Elements
        const titleScreen = document.getElementById('titleScreen');
        const titleCanvas = document.getElementById('titleCanvas');
        const titleCtx = titleCanvas.getContext('2d');
        const enterDreamButton = document.getElementById('enterDreamButton');
        let titleAnimId;

        // --- GLOBAL LEGEND (Defaults) ---
        const GLOBAL_EMOJIS = {
            '#': '🧱', 'P': '', ' ': '', '.': '',
            'W': '🧱', 
            'B': '🛏️', 'L': '💡', 'C': '🥐', 'M': '☁️', 'H': '❤️', 'R': '🪨',
            'm': '🪞', 'E': '👁️', 'J': '🎃', 'G': '👻', 'c': '🐈‍⬛', 'b': '🦇',
            'k': '🚗', 'F': '🐠', 'Z': '🦀', 'T': '🐢', 'O': '🐙', 'N': '🌰',
            'S': '🌊', 'A': '🥃', 'U': '🏖️', 'Y': '✔️', 'No': '❌',
            'd': '💎', '$': '💰', 'p': '📈', 'i': '🏢', 'h': '🏦', 'w': '💼',
            'v': '✨', '8': '∞', 'z': '🧘', 'X': '🚁', 'g': '👓', 'o': '👵',
            's': '🛥️', 'e': '🎖️', 'y': '🍬', 'V': '🦇', 'K': '🚓', 'Q': '🐿️',
            '|': '', ':': '', 'f': '👨‍👩‍👧‍👦', 'n': '👧', 'z': '💤', 'D': '👿'
        };

        // --- Game State ---
        let game = {
            currentLevel: 0,
            maxLevelReached: 0,
            lucidModeUnlocked: false,
            fixedTileSize: 40,
            isGameRunning: false,
            isPaused: false,
            isLevelTransitioning: false,
            levelMap: [],    
            worldData: [],   
            dangers: [],
            particles: [], 
            floatingTexts: [],
            shake: 0,
            target: null,
            targetCount: 0,
            collected: 0,
            moneyCollected: 0,
            officeClicks: 0,
            investedStar: 0,
            investedHouse: 0,
            levelCleared: false,
            timeLeft: 0, 
            inventory: [],
            lives: 3,
            lastTime: 0,
            camera: { x: 0, y: 0, lerp: 0.1 },
            interactionTarget: null,
            // Sub-timers
            hintTimer: null,
            heartTimer: 0,
            mirrorHintTimer: 0,
            supplyDropTimer: 0,
            levelHintTimer: null,
            persistentWinnerIdx: -1,
            actionTimers: [],
            visionWord: '',
            visionSlots: [],
            visionMistakes: 0,
            visionMaxMistakes: 6,
            visionWrongLetters: [],
            visionMatrixSeed: 0,
            sweetRushTimer: 0,
            surfBoostTimer: 0,
            surfCurrentBands: [],
            astralFreezeTimer: 0,
            tvGlitchActive: false,
            tvGlitchTimer: 0,
            tvGlitchSource: null,
            mindPalette: [],
            mindActiveColor: '#8af5ff',
            mindSparksCollected: 0,
            mindPortalUnlocked: false
        };

        let player = {
            x: 0, y: 0,
            width: game.fixedTileSize * 0.8,
            height: game.fixedTileSize * 1.6,
            baseSpeed: 0.25, 
            dashSpeed: 0.7,
            isDashing: false, dashCooldown: 0, dashDuration: 0,
            isSpinning: false, spinAngle: 0, spinTimer: 0, invulnerable: false,
            runFrame1: null, runFrame2: null, currentFrame: 1, lastFrameTime: 0,
            outfit: 'normal', facing: {x: 0, y: 1}, scale: 1
        };

        let keys = { up: false, down: false, left: false, right: false, touch: false, dash: false, joyX: 0, joyY: 0, joyActive: false };
        let cheatCodeBuffer = "";

