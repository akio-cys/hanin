/* ==========================================================================
   LUXURY INTERACTIVE BIRTHDAY WEBSITE CONTROLLER (100% ARABIC & RTL)
   Colloquial Basrawi Iraqi dialect - Sibling Haneen Variant
   ========================================================================== */

/* ══════════════════════════════════════════════════════════════════════════
   1. EDITABLE FAMILY CONTENT CONFIGURATION (BASRAWI COLLOQUIAL)
   ══════════════════════════════════════════════════════════════════════════ */

// 📝 Family Messages - Sibling tone (Warm, family-focused, name: Haneen)
const messages = {
    banin: "كل عام وأنتِ بألف خير حنين. اليوم عيد ميلادج وترستِ البيت علينا فرحة. أتمنى لج سنة جديدة حلوة وتتحقق بيها كل أمنياتج وتنجحين بدراستج وحياتج. عيد ميلاد سعيد حنين! ❤️",
    yasmin: "أختي حنين، اليوم صار عمرج عشرين سنة وعيد ميلاد سعيد يا رب. أتمنى لج حياة مليانة فرح وراحة بال وتوفيق بكل دراستج. أحبج وعيد ميلاد سعيد حنين ✨",
    yaqeen: "كل عام وأنتِ بألف خير أختنا حنين. بهيج يوم مميز، أتمنى ربي يترس حياتج فرح وتوفيق بكل خطوة تخطينها. ربي يحفظج ويوفقج دوم حنين ❤️",
    shereen: "عيد ميلاد سعيد لأختنا حنين! السنين ركضت ركض، وها إنتي اليوم كبرتي ودخلتي سنة جديدة من عمرج. أتمنى ربي يحفظج ويكتب لج النجاح والتوفيق بكل خطوة. دومج سعادتنا حنين 💖",
    akio: "( ها هلو 😐 )" // Exact brotherly phrase as requested
};

// 📸 Family Photo Arrays - Add relative paths inside the /images folder
const photos = {
    banin: ["images/banin.png"],
    yasmin: ["images/yasmin.png"],
    yaqeen: ["images/yaqeen.png"],
    shereen: ["images/shereen.png"],
    akio: ["images/akio.png"]
};

// 📅 Correct Birthdate to open the website (Format: DD/MM/YYYY)
const TARGET_BIRTHDATE = "14/06/2006";


/* ══════════════════════════════════════════════════════════════════════════
   2. INITIALIZATION & STATE MANAGEMENT
   ══════════════════════════════════════════════════════════════════════════ */

let audioCtx = null;
let currentBgmNode = null;
let bgmMusicInterval = null;
let isMuted = false;
let currentVolume = 0.5;

// DOM Elements
const loadingScreen = document.getElementById("loading-screen");
const appContainer = document.getElementById("app-container");
const scenes = document.querySelectorAll(".scene");

const birthdateInput = document.getElementById("birthdate-input");
const gateSubmitBtn = document.getElementById("gate-submit-btn");
const gateError = document.getElementById("gate-error");

const wishBtn = document.getElementById("wish-btn");

const candles = document.querySelectorAll(".candle");
const cakeStatus = document.getElementById("cake-status");

const luxuryGiftBox = document.getElementById("luxury-gift-box");

const replayBtn = document.getElementById("replay-btn");

// Global Event Listeners
window.addEventListener("DOMContentLoaded", () => {
    // Hide loading screen smoothly after 1.5 seconds
    setTimeout(() => {
        loadingScreen.classList.add("fade-out");
    }, 1500);
    
    initParticles();
    initAudioFallbacks();
    setupBirthdateInputFormatting();
});




/* ══════════════════════════════════════════════════════════════════════════
   3. WEB AUDIO API SYNTHESIZER (MAGICAL BACKUP SYSTEM)
   ══════════════════════════════════════════════════════════════════════════ */

function initAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

// Sound effects synth
const soundSynth = {
    // Extinguish candle sound (filtered white noise + decay)
    playExtinguish: function() {
        if (isMuted) return;
        initAudioContext();
        
        const bufferSize = audioCtx.sampleRate * 0.4;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        
        const noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = buffer;
        
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(800, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.35);
        
        const gainNode = audioCtx.createGain();
        gainNode.gain.setValueAtTime(currentVolume * 0.4, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
        
        noiseNode.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        noiseNode.start();
        
        const osc = audioCtx.createOscillator();
        const oscGain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(120, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);
        oscGain.gain.setValueAtTime(currentVolume * 0.3, audioCtx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        
        osc.connect(oscGain);
        oscGain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
    },
    
    // Gift box golden explosion sound (rich chime arpeggio)
    playGiftExplosion: function() {
        if (isMuted) return;
        initAudioContext();
        
        const now = audioCtx.currentTime;
        const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
        
        notes.forEach((freq, index) => {
            const delay = index * 0.06;
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = (index % 2 === 0) ? "sine" : "triangle";
            osc.frequency.setValueAtTime(freq, now + delay);
            
            gain.gain.setValueAtTime(0, now + delay);
            gain.gain.linearRampToValueAtTime(currentVolume * 0.15, now + delay + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.8);
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.start(now + delay);
            osc.stop(now + delay + 0.9);
        });
    },


    
    // Correct input validation sound
    playSuccessChime: function() {
        if (isMuted) return;
        initAudioContext();
        const now = audioCtx.currentTime;
        const freqs = [523.25, 659.25, 783.99, 1046.50];
        freqs.forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + idx * 0.08);
            gain.gain.setValueAtTime(0, now + idx * 0.08);
            gain.gain.linearRampToValueAtTime(currentVolume * 0.2, now + idx * 0.08 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.6);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + idx * 0.08);
            osc.stop(now + idx * 0.08 + 0.65);
        });
    },

    // Incorrect input validation sound
    playErrorBuzz: function() {
        if (isMuted) return;
        initAudioContext();
        const now = audioCtx.currentTime;
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc1.type = "sawtooth";
        osc1.frequency.setValueAtTime(130, now);
        osc2.type = "square";
        osc2.frequency.setValueAtTime(132, now);
        
        gain.gain.setValueAtTime(currentVolume * 0.15, now);
        gain.gain.linearRampToValueAtTime(currentVolume * 0.15, now + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.4);
        osc2.stop(now + 0.4);
    }
};

// Emotional Synthesizer Background Music Player
function startSynthesizedBgm(melodyType) {
    stopSynthesizedBgm();
    initAudioContext();
    
    let timeStep = 0;
    const tempo = 400;
    
    const chords = {
        intro: [
            [220.00, 261.63, 329.63, 440.00],
            [196.00, 246.94, 293.66, 392.00],
            [174.61, 220.00, 261.63, 349.23],
            [164.81, 207.65, 246.94, 329.63]
        ],
        birthday: [
            [261.63, 329.63, 392.00, 523.25],
            [196.00, 246.94, 293.66, 392.00],
            [220.00, 261.63, 329.63, 440.00],
            [174.61, 220.00, 261.63, 349.23]
        ],
        finale: [
            [261.63, 329.63, 392.00, 523.25],
            [349.23, 440.00, 523.25, 698.46],
            [293.66, 392.00, 440.00, 587.33],
            [523.25, 659.25, 783.99, 1046.50]
        ]
    };
    
    const activeChordSet = chords[melodyType] || chords.intro;
    
    bgmMusicInterval = setInterval(() => {
        if (isMuted || !audioCtx) return;
        
        const now = audioCtx.currentTime;
        const chordIndex = Math.floor((timeStep / 8) % activeChordSet.length);
        const currentChord = activeChordSet[chordIndex];
        const noteOffset = timeStep % 8;
        
        if (noteOffset < 4) {
            playSynthPianoTone(currentChord[noteOffset], now, 1.2);
        } else if (noteOffset === 4) {
            currentChord.forEach(freq => {
                playSynthPianoTone(freq * 0.5, now, 1.8, 0.05);
            });
        } else if (noteOffset < 8) {
            const noteIdx = 7 - noteOffset;
            if (currentChord[noteIdx]) {
                playSynthPianoTone(currentChord[noteIdx] * 2, now, 1.0);
            }
        }
        
        timeStep++;
    }, tempo);
}

function stopSynthesizedBgm() {
    if (bgmMusicInterval) {
        clearInterval(bgmMusicInterval);
        bgmMusicInterval = null;
    }
}

function playSynthPianoTone(frequency, time, duration, gainMultiplier = 1.0) {
    if (!audioCtx) return;
    
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(frequency, time);
    
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(frequency * 2, time);
    
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1000, time);
    filter.frequency.exponentialRampToValueAtTime(100, time + duration);
    
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(currentVolume * 0.12 * gainMultiplier, time + 0.03);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc1.start(time);
    osc2.start(time);
    
    osc1.stop(time + duration + 0.1);
    osc2.stop(time + duration + 0.1);
}

// Seamless Continuous Audio Player Manager
const audioManager = {
    currentlyPlayingSrc: "",
    play: function(audioId, synthTheme) {
        initAudioContext();
        
        const audioEl = document.getElementById(audioId);
        const currentSrc = audioEl.getAttribute("src");
        
        // If the same file is already playing, do NOT restart it. Just make sure it plays.
        if (this.currentlyPlayingSrc === currentSrc) {
            if (!isMuted && audioEl.paused) {
                audioEl.volume = currentVolume;
                audioEl.play().catch(() => {});
            }
            return;
        }
        
        // Stop all other audio nodes
        document.querySelectorAll("audio").forEach(el => {
            el.pause();
            el.currentTime = 0;
        });
        
        stopSynthesizedBgm();
        
        if (isMuted) return;

        audioEl.volume = currentVolume;
        this.currentlyPlayingSrc = currentSrc;
        
        // Loop song after first 2 minutes (120 seconds)
        if (!audioEl.dataset.timeLimited) {
            audioEl.addEventListener("timeupdate", function() {
                if (this.currentTime >= 120) {
                    this.currentTime = 0;
                    this.play().catch(() => {});
                }
            });
            audioEl.dataset.timeLimited = "true";
        }
        
        const playPromise = audioEl.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Success
            }).catch(error => {
                console.log(`Sound file load failed for ${audioId}. Launching Web Audio Synthesizer fallback.`);
                startSynthesizedBgm(synthTheme);
            });
        }
    },
    
    setVolume: function(val) {
        currentVolume = val;
        document.querySelectorAll("audio").forEach(el => {
            el.volume = val;
        });
    }
};

function initAudioFallbacks() {
    const audios = document.querySelectorAll("audio");
    audios.forEach(aud => {
        aud.addEventListener("error", () => {
            console.log(`Audio error on: ${aud.id}. Will automatically use synthesizer backup.`);
        });
    });
    
    const muteBtn = document.getElementById("mute-btn");
    const volumeSlider = document.getElementById("volume-slider");
    const volumeIcon = document.getElementById("volume-icon");
    
    muteBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        if (isMuted) {
            volumeIcon.innerHTML = `<line x1="1" y1="1" x2="23" y2="23"></line><path d="M9 9v6a3 3 0 0 0 3 3h1.586l4.707 4.707A1 1 0 0 0 20 22V4a1 1 0 0 0-1.707-.707L13.586 8H12a3 3 0 0 0-3 1z"></path>`;
            document.querySelectorAll("audio").forEach(el => el.pause());
            stopSynthesizedBgm();
        } else {
            volumeIcon.innerHTML = `<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>`;
            const activeScene = document.querySelector(".scene.active");
            if (activeScene) {
                triggerSceneAudio(activeScene.id);
            }
        }
    });
    
    volumeSlider.addEventListener("input", (e) => {
        const val = parseFloat(e.target.value);
        audioManager.setVolume(val);
    });
}

function triggerSceneAudio(sceneId) {
    if (sceneId === "scene-gate") {
        audioManager.play("audio-intro", "intro");
    } else if (sceneId === "scene-cake" || sceneId === "scene-wish") {
        audioManager.play("audio-birthday", "birthday");
    } else if (sceneId === "scene-gift") {
        audioManager.play("audio-birthday", "birthday");
    } else if (sceneId === "scene-finale") {
        audioManager.play("audio-ending", "finale");
    }
}


/* ══════════════════════════════════════════════════════════════════════════
   4. CANVAS PARTICLE ENGINE
   ══════════════════════════════════════════════════════════════════════════ */

const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworkSparks = [];
let screenFlash = 0;
let currentParticleMode = "INTRO";

function resizeCanvas() {
    canvas.width = document.body.clientWidth;
    canvas.height = document.body.clientHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y, mode) {
        this.x = x || Math.random() * canvas.width;
        this.y = y || (mode === "FINALE" && Math.random() < 0.2 ? canvas.height + 20 : Math.random() * canvas.height);
        this.mode = mode;
        this.reset();
    }
    
    reset() {
        this.alpha = Math.random() * 0.5 + 0.3;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = -(Math.random() * 1.2 + 0.3);
        
        if (this.mode === "INTRO") {
            this.size = Math.random() * 4 + 1;
            this.color = Math.random() > 0.5 ? "106, 13, 173" : "0, 191, 255";
            this.speedY = -(Math.random() * 0.6 + 0.2);
        } else if (this.mode === "WISH") {
            this.size = Math.random() * 5 + 2;
            this.color = "212, 175, 55";
            this.speedX = Math.random() * 2 - 1;
            this.speedY = -(Math.random() * 0.8 + 0.4);
        } else if (this.mode === "FINALE") {
            const rand = Math.random();
            if (rand < 0.45) {
                this.type = "confetti";
                this.y = -10;
                this.x = Math.random() * canvas.width;
                this.size = Math.random() * 6 + 4;
                this.speedY = Math.random() * 2.5 + 1.5;
                this.speedX = Math.random() * 2 - 1;
                const colors = ["212,175,55", "106,13,173", "0,191,255", "255,20,147", "255,255,255"];
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.rotation = Math.random() * 360;
                this.rotationSpeed = Math.random() * 10 - 5;
            } else if (rand < 0.8) {
                this.type = "lantern";
                this.y = canvas.height + 20;
                this.x = Math.random() * canvas.width;
                this.size = Math.random() * 12 + 8;
                this.speedY = -(Math.random() * 0.5 + 0.3);
                this.speedX = Math.random() * 0.4 - 0.2;
                this.color = "212, 175, 55";
                this.alpha = Math.random() * 0.6 + 0.4;
            } else {
                this.type = "balloon";
                this.y = canvas.height + 30;
                this.x = Math.random() * canvas.width;
                this.size = Math.random() * 15 + 12;
                this.speedY = -(Math.random() * 1.5 + 0.8);
                this.speedX = Math.random() * 0.6 - 0.3;
                const bColors = ["106,13,173", "0,191,255", "212,175,55", "255,51,102"];
                this.color = bColors[Math.floor(Math.random() * bColors.length)];
            }
        } else {
            this.color = Math.random() > 0.5 ? "106, 13, 173" : "212, 175, 55";
        }
    }
    
    update() {
        if (this.mode === "FINALE" && this.type === "confetti") {
            this.x += this.speedX + Math.sin(this.y / 30) * 0.5;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;
            if (this.y > canvas.height) this.reset();
        } else {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
                this.reset();
            }
        }
    }
    
    draw() {
        ctx.save();
        if (this.mode === "FINALE" && this.type === "confetti") {
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size * 0.6);
        } else if (this.mode === "FINALE" && this.type === "lantern") {
            ctx.shadowBlur = 15;
            ctx.shadowColor = `rgba(${this.color}, 0.8)`;
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(100, 50, 10, 0.7)";
            ctx.fillRect(this.x - 2, this.y + this.size, 4, 4);
        } else if (this.mode === "FINALE" && this.type === "balloon") {
            ctx.fillStyle = `rgba(${this.color}, 0.7)`;
            ctx.beginPath();
            ctx.ellipse(this.x, this.y, this.size * 0.75, this.size, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "rgba(255,255,255,0.3)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y + this.size);
            ctx.quadraticCurveTo(this.x + Math.sin(this.y/20)*5, this.y + this.size + 15, this.x, this.y + this.size + 30);
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.shadowBlur = this.size * 3;
            ctx.shadowColor = `rgba(${this.color}, 0.6)`;
            ctx.fill();
        }
        ctx.restore();
    }
}

class FireworkSpark {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 2;
        this.vx = Math.cos(angle) * velocity;
        this.vy = Math.sin(angle) * velocity;
        this.gravity = 0.08;
        this.alpha = 1.0;
        this.decay = Math.random() * 0.02 + 0.015;
        this.size = Math.random() * 2.5 + 1;
    }
    
    update() {
        this.x += this.vx;
        this.vy += this.gravity;
        this.y += this.vy;
        this.alpha -= this.decay;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function triggerFirework(x, y) {
    const colors = ["#ff0055", "#00ffcc", "#ffcc00", "#ff00ff", "#00bfff", "#d4af37", "#9900ff"];
    const chosenColor = colors[Math.floor(Math.random() * colors.length)];
    const sparkCount = Math.floor(Math.random() * 60) + 60;
    
    for (let i = 0; i < sparkCount; i++) {
        fireworkSparks.push(new FireworkSpark(x, y, chosenColor));
    }
}

function initParticles() {
    particles = [];
    let count = 60;
    if (currentParticleMode === "FINALE") count = 120;
    
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(null, null, currentParticleMode));
    }
}

function setParticleMode(newMode) {
    currentParticleMode = newMode;
    initParticles();
}

function spawnSmokeParticles(x, y) {
    for (let i = 0; i < 15; i++) {
        const p = new Particle(x, y, "CAKE");
        p.color = "150, 150, 150";
        p.speedX = Math.random() * 1.2 - 0.6;
        p.speedY = -(Math.random() * 1.5 + 0.5);
        p.alpha = 0.7;
        p.size = Math.random() * 5 + 3;
        particles.push(p);
    }
}

function spawnGiftExplosionParticles(x, y) {
    screenFlash = 1.0;
    
    for (let i = 0; i < 120; i++) {
        const p = new Particle(x, y, "WISH");
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 8 + 3;
        p.speedX = Math.cos(angle) * velocity;
        p.speedY = Math.sin(angle) * velocity;
        p.size = Math.random() * 6 + 2;
        p.color = Math.random() > 0.4 ? "212, 175, 55" : "0, 191, 255";
        p.alpha = 1.0;
        particles.push(p);
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (screenFlash > 0) {
        ctx.fillStyle = `rgba(255, 255, 255, ${screenFlash})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        screenFlash -= 0.03;
    }
    
    particles.forEach((p, idx) => {
        p.update();
        p.draw();
        
        if (p.alpha <= 0 && p.mode === "CAKE") {
            particles.splice(idx, 1);
        }
    });
    
    fireworkSparks.forEach((spark, idx) => {
        spark.update();
        if (spark.alpha <= 0) {
            fireworkSparks.splice(idx, 1);
        } else {
            spark.draw();
        }
    });
    
    if (currentParticleMode === "FINALE" && Math.random() < 0.035) {
        const targetX = Math.random() * (canvas.width - 200) + 100;
        const targetY = Math.random() * (canvas.height / 2);
        triggerFirework(targetX, targetY);
        if (Math.random() < 0.3) {
            soundSynth.playSuccessChime();
        }
    }
    
    requestAnimationFrame(animateParticles);
}
animateParticles();


/* ══════════════════════════════════════════════════════════════════════════
   5. NAVIGATION & SCENE CHANGE ANIMATIONS
   ========================================================================== */

function showScene(sceneId) {
    const currentActiveScene = document.querySelector(".scene.active");
    if (currentActiveScene) {
        currentActiveScene.classList.remove("active");
    }
    
    if (sceneId === "scene-gate") {
        setParticleMode("INTRO");
    } else if (sceneId === "scene-wish") {
        setParticleMode("WISH");
    } else if (sceneId === "scene-cake") {
        setParticleMode("CAKE");
    } else if (sceneId === "scene-gift") {
        setParticleMode("WISH");
    } else if (sceneId === "scene-finale") {
        setParticleMode("FINALE");
    }
    
    const purpleGlow = document.querySelector(".purple-glow");
    const blueGlow = document.querySelector(".blue-glow");
    
    if (sceneId === "scene-finale") {
        purpleGlow.style.background = "radial-gradient(circle, #ff0055 0%, transparent 70%)";
        blueGlow.style.background = "radial-gradient(circle, var(--gold) 0%, transparent 70%)";
    } else {
        purpleGlow.style.background = "radial-gradient(circle, var(--royal-purple) 0%, transparent 70%)";
        blueGlow.style.background = "radial-gradient(circle, var(--neon-blue) 0%, transparent 70%)";
    }
    
    triggerSceneAudio(sceneId);

    const nextScene = document.getElementById(sceneId);
    nextScene.classList.add("active");
}


/* ══════════════════════════════════════════════════════════════════════════
   6. SCENE 2: GATEWAY AND DATE VALIDATION (BASRAWI ERROR)
   ══════════════════════════════════════════════════════════════════════════ */

function setupBirthdateInputFormatting() {
    birthdateInput.addEventListener("input", (e) => {
        let val = e.target.value.replace(/\D/g, "");
        if (val.length > 2 && val.length <= 4) {
            val = val.slice(0, 2) + "/" + val.slice(2);
        } else if (val.length > 4) {
            val = val.slice(0, 2) + "/" + val.slice(2, 4) + "/" + val.slice(4, 8);
        }
        e.target.value = val;
    });
    
    birthdateInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            verifyBirthdate();
        }
    });

    gateSubmitBtn.addEventListener("click", verifyBirthdate);
}

function verifyBirthdate() {
    const inputVal = birthdateInput.value.trim();
    
    if (inputVal === TARGET_BIRTHDATE) {
        gateError.textContent = "";
        soundSynth.playSuccessChime();
        
        const gateCard = document.querySelector(".gate-card");
        gateCard.style.transform = "scale(0.8) translateY(-50px)";
        gateCard.style.opacity = "0";
        gateCard.style.transition = "all 1s ease";
        
        setTimeout(() => {
            showScene("scene-wish");
        }, 1000);
    } else {
        soundSynth.playErrorBuzz();
        // Warm Basrawi Iraqi dialect error (Haneen name reference)
        gateError.textContent = "جربي مرة ثانية حنين ❤️";
        
        const gateCard = document.querySelector(".gate-card");
        gateCard.classList.add("shake-animation");
        setTimeout(() => {
            gateCard.classList.remove("shake-animation");
        }, 600);
    }
}


/* ══════════════════════════════════════════════════════════════════════════
   7. SCENE 3: CLOSING EYES
   ========================================================================== */

wishBtn.addEventListener("click", () => {
    soundSynth.playSuccessChime();
    showScene("scene-cake");
});


/* ══════════════════════════════════════════════════════════════════════════
   8. SCENE 4: INTERACTIVE CANDLES
   ========================================================================== */

let remainingCandles = candles.length;

candles.forEach(candle => {
    candle.addEventListener("click", () => {
        if (candle.classList.contains("extinguished")) return;
        
        candle.classList.remove("active-candle");
        candle.classList.add("extinguished");
        remainingCandles--;
        
        soundSynth.playExtinguish();
        
        const rect = candle.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const topY = rect.top;
        spawnSmokeParticles(centerX, topY);
        
        if (remainingCandles === 0) {
            setTimeout(() => {
                cakeStatus.textContent = "انطفن كل الشموع حنين ✨";
                cakeStatus.style.opacity = "1";
                soundSynth.playSuccessChime();
                
                setTimeout(() => {
                    showScene("scene-gift");
                }, 2000);
            }, 800);
        }
    });
});


/* ══════════════════════════════════════════════════════════════════════════
   9. SCENE 5: OPENING GIFT BOX
   ========================================================================== */

luxuryGiftBox.addEventListener("click", () => {
    if (luxuryGiftBox.classList.contains("opened")) return;
    
    luxuryGiftBox.classList.add("opened");
    
    const rect = luxuryGiftBox.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    soundSynth.playGiftExplosion();
    spawnGiftExplosionParticles(centerX, centerY);
    
    setTimeout(() => {
        showScene("scene-finale");
        startFinaleScroller();
    }, 1500);
});





/* ══════════════════════════════════════════════════════════════════════════
   11. SCENE 7: GRAND FINALE
   ========================================================================== */

function startFinaleScroller() {
    const scrollerContainer = document.getElementById("scroller-container");
    const revealBox = document.getElementById("final-reveal-box");
    
    scrollerContainer.style.display = "flex";
    revealBox.classList.remove("show-final");
    
    const items = scrollerContainer.querySelectorAll(".scroll-item");
    items.forEach(it => it.className = "scroll-item hidden-scroller");
    
    let currentMsgIndex = 1;
    const totalMsgs = 5;
    
    function runNextScrollerMsg() {
        if (currentMsgIndex <= totalMsgs) {
            const currentItem = document.getElementById(`scroll-msg-${currentMsgIndex}`);
            
            currentItem.classList.remove("hidden-scroller");
            currentItem.classList.add("show-scroller");
            
            setTimeout(() => {
                currentItem.classList.remove("show-scroller");
                currentItem.classList.add("fade-scroller");
                
                setTimeout(() => {
                    currentMsgIndex++;
                    runNextScrollerMsg();
                }, 1000);
            }, 3000);
        } else {
            scrollerContainer.style.display = "none";
            revealBox.classList.add("show-final");
            triggerMultipleFireworks();
        }
    }
    
    setTimeout(() => {
        runNextScrollerMsg();
    }, 1000);
}

function triggerMultipleFireworks() {
    if (currentParticleMode !== "FINALE") return;
    
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            const rx = Math.random() * (canvas.width - 200) + 100;
            const ry = Math.random() * (canvas.height / 2.2) + 50;
            triggerFirework(rx, ry);
        }, i * 400);
    }
}


/* ══════════════════════════════════════════════════════════════════════════
   12. REPLAY CELEBRATION
   ========================================================================== */

replayBtn.addEventListener("click", () => {
    soundSynth.playSuccessChime();
    
    remainingCandles = candles.length;
    candles.forEach(c => {
        c.classList.remove("extinguished");
        c.classList.add("active-candle");
    });
    cakeStatus.textContent = "";
    cakeStatus.style.opacity = "0";
    
    luxuryGiftBox.classList.remove("opened");
    luxuryGiftBox.style.transform = "";
    luxuryGiftBox.style.opacity = "1";
    luxuryGiftBox.style.pointerEvents = "auto";
    
    showScene("scene-gate");
    
    birthdateInput.value = "";
    gateError.textContent = "";
});
