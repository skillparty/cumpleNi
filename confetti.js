/**
 * 🎊 Confeti de Cumpleaños para Nicole
 * Efecto de confeti animado para celebrar
 */

class ConfettiCelebration {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        this.colors = [
            '#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3',
            '#54a0ff', '#5f27cd', '#00d2d3', '#1dd1a1'
        ];
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    /**
     * Crea una partícula de confeti
     */
    createParticle(x, y) {
        const particle = {
            x: x || Math.random() * this.canvas.width,
            y: y || -20,
            size: Math.random() * 10 + 5,
            color: this.colors[Math.floor(Math.random() * this.colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5,
            opacity: 1
        };
        return particle;
    }
    
    /**
     * Actualiza el estado de las partículas
     */
    update() {
        // Agregar nuevas partículas
        if (this.particles.length < 150) {
            this.particles.push(this.createParticle());
        }
        
        // Actualizar cada partícula
        this.particles.forEach((particle, index) => {
            particle.y += particle.speedY;
            particle.x += particle.speedX;
            particle.rotation += particle.rotationSpeed;
            particle.opacity -= 0.002;
            
            // Eliminar partículas fuera de pantalla o transparentes
            if (particle.y > this.canvas.height || particle.opacity <= 0) {
                this.particles.splice(index, 1);
            }
        });
    }
    
    /**
     * Dibuja las partículas
     */
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            this.ctx.save();
            this.ctx.translate(particle.x, particle.y);
            this.ctx.rotate((particle.rotation * Math.PI) / 180);
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fillStyle = particle.color;
            this.ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
            this.ctx.restore();
        });
    }
    
    /**
     * Inicia la animación
     */
    start() {
        if (this.animationId) return;
        
        const animate = () => {
            this.update();
            this.draw();
            this.animationId = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    /**
     * Detiene la animación
     */
    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        this.particles = [];
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    /**
     * Explosión de confeti
     */
    explode(x, y) {
        for (let i = 0; i < 50; i++) {
            const particle = this.createParticle(x, y);
            particle.speedY = Math.random() * -10 - 5;
            particle.speedX = Math.random() * 10 - 5;
            this.particles.push(particle);
        }
    }
    
    /**
     * Lluvia de confeti
     */
    shower() {
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                this.particles.push(this.createParticle());
            }, i * 50);
        }
    }
}

// Inicializar confeti
const confetti = new ConfettiCelebration();

// Iniciar confeti cuando se carga la página
window.addEventListener('load', () => {
    // Iniciar confeti suave en la pantalla de bienvenida
    confetti.start();
    
    // Detener confeti cuando se entra a la pizarra
    const originalShowCanvasScreen = window.app?.showCanvasScreen;
    if (window.app) {
        window.app.showCanvasScreen = function() {
            confetti.stop();
            if (originalShowCanvasScreen) {
                originalShowCanvasScreen.call(this);
            }
        };
    }
    
    // Explosión de confeti al crear sala
    const originalCreateRoom = window.app?.createRoom;
    if (window.app) {
        window.app.createRoom = function() {
            if (originalCreateRoom) {
                originalCreateRoom.call(this);
            }
            setTimeout(() => {
                confetti.explode(window.innerWidth / 2, window.innerHeight / 2);
                confetti.shower();
            }, 1000);
        };
    }
    
    // Explosión de confeti al unirse a sala
    const originalJoinRoom = window.app?.joinRoom;
    if (window.app) {
        window.app.joinRoom = function() {
            if (originalJoinRoom) {
                originalJoinRoom.call(this);
            }
            setTimeout(() => {
                confetti.explode(window.innerWidth / 2, window.innerHeight / 2);
            }, 500);
        };
    }
});
