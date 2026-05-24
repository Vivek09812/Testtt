/**
 * ==========================================================================
 * PRODUCTION JAVASCRIPT ARCHITECTURE
 * Engineered for vivekprajapati.in | Cousin's Birthday Project
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- MODULE 1: PRELOADER & INITIALIZATION ---
    const initApp = () => {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.display = 'none';
                    ParticleEngine.init();
                }, 800);
            }
        }, 2000); // System boot delay simulation
    };

    // --- MODULE 2: AUDIO & VISUALIZER ENGINE ---
    const AudioController = (() => {
        const audio = document.getElementById('bg-track');
        const playBtn = document.getElementById('master-play');
        const visualizer = document.getElementById('visualizer');
        let isPlaying = false;

        if (visualizer) {
            // Create DOM bars
            for(let i = 0; i < 15; i++) {
                const bar = document.createElement('div');
                bar.className = 'bar';
                visualizer.appendChild(bar);
            }
        }
        
        const bars = document.querySelectorAll('.bar');

        const animate = () => {
            if(!isPlaying) {
                bars.forEach(bar => bar.style.height = '4px');
                return;
            }
            bars.forEach(bar => {
                bar.style.height = `${Math.random() * 25 + 5}px`;
            });
            setTimeout(animate, 120);
        };

        if (playBtn && audio) {
            playBtn.addEventListener('click', () => {
                if(!isPlaying) {
                    audio.volume = 0.7;
                    audio.play().catch(err => console.error("Audio Blocked:", err));
                    playBtn.innerHTML = '⏸';
                    isPlaying = true;
                    animate();
                } else {
                    audio.pause();
                    playBtn.innerHTML = '▶';
                    isPlaying = false;
                }
            });
        }
    })();

    // --- MODULE 3: HARDWARE ACCELERATED PARTICLES (CANVAS) ---
    const ParticleEngine = {
        init() {
            this.canvas = document.getElementById("particles-canvas");
            if (!this.canvas) return;
            this.ctx = this.canvas.getContext("2d");
            this.particles = [];
            this.resize();
            window.addEventListener('resize', () => this.resize());
            
            for (let i = 0; i < 120; i++) {
                this.particles.push(this.createParticle());
            }
            this.animate();
        },
        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        },
        createParticle() {
            return {
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2.5,
                speedX: (Math.random() - 0.5) * 1.5,
                speedY: (Math.random() - 0.5) * 1.5,
                color: Math.random() > 0.5 ? '#ff1493' : '#00ffff'
            };
        },
        animate() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            this.particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.x > this.canvas.width || p.x < 0) p.speedX *= -1;
                if (p.y > this.canvas.height || p.y < 0) p.speedY *= -1;
                
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
            });
            requestAnimationFrame(() => this.animate());
        }
    };

    // --- MODULE 4: TERMINAL SECURITY LOGIC (COUSIN THEME) ---
    const TerminalDecoder = (() => {
        const input = document.getElementById('morse-input');
        const response = document.getElementById('terminal-response');
        
        if(input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const val = input.value.trim().toUpperCase();
                    response.style.display = 'block';
                    
                    if(val === 'COUSIN') {
                        response.style.color = '#00ff00';
                        response.innerHTML = "> ACCESS GRANTED. COUSIN PROTOCOL ACTIVE.";
                        triggerConfetti(false);
                    } else {
                        response.style.color = '#ff0000';
                        response.innerHTML = "> ERROR: INVALID DECRYPTION. TRY AGAIN.";
                        input.value = '';
                    }
                }
            });
        }
    })();

    // --- MODULE 5: ADVANCED SCRATCH CARD RENDERING ---
    const ScratchInterface = (() => {
        const canvas = document.getElementById('scratch-canvas');
        if(!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const wrapper = document.querySelector('.scratch-wrapper');
        let isDrawing = false;

        const setupCanvas = () => {
            canvas.width = wrapper.offsetWidth;
            canvas.height = wrapper.offsetHeight;
            
            // Draw scratch layer
            ctx.fillStyle = '#0f0f0f';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw overlay text
            ctx.font = '700 24px Montserrat';
            ctx.fillStyle = '#ff1493';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('SCRATCH TO DECRYPT MESSAGE', canvas.width / 2, canvas.height / 2);
        };

        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;
            return { x: clientX - rect.left, y: clientY - rect.top };
        };

        const scratch = (e) => {
            if (!isDrawing) return;
            e.preventDefault();
            const { x, y } = getPos(e);
            
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 45, 0, Math.PI * 2);
            ctx.fill();
        };

        // Event Listeners
        window.addEventListener('resize', setupCanvas);
        canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
        canvas.addEventListener('mousemove', scratch);
        window.addEventListener('mouseup', () => isDrawing = false);
        
        // Mobile Support
        canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, {passive: false});
        canvas.addEventListener('touchmove', scratch, {passive: false});
        window.addEventListener('touchend', () => isDrawing = false);

        setupCanvas(); // Initial render
    })();

    // --- GLOBAL UTILS: CONFETTI CONTROLLER ---
    function triggerConfetti(massive = false) {
        if (typeof confetti === 'undefined') return;
        const duration = massive ? 4000 : 2000;
        const end = Date.now() + duration;
        
        (function frame() {
            confetti({ particleCount: massive ? 10 : 5, angle: 60, spread: 60, origin: { x: 0 }, colors: ['#ff1493', '#00ffff'] });
            confetti({ particleCount: massive ? 10 : 5, angle: 120, spread: 60, origin: { x: 1 }, colors: ['#ff1493', '#00ffff'] });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }

    // Boot the system
    initApp();
});
