export class NeuralNetwork {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'neural-canvas';
        document.body.prepend(this.canvas);
        this.ctx = this.canvas.getContext('2d');

        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.particles = [];

        // Increased density: Lower divisor = more particles
        this.particleCount = Math.floor((this.width * this.height) / 9000);

        // Increased interaction radius
        this.mouse = { x: null, y: null, radius: 400 };

        this.init();
        this.animate();
        this.addEventListeners();
    }

    init() {
        this.resize();
        this.createParticles();
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    createParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            const x = Math.random() * this.width;
            const y = Math.random() * this.height;

            const directionX = (Math.random() * 0.6) - 0.3; // Slightly faster
            const directionY = (Math.random() * 0.6) - 0.3;
            const size = Math.random() * 2.5 + 1;

            // Mix of Neon Cyan and Bright Red
            const isBlue = Math.random() > 0.4; // 60% Blue, 40% Red preference
            const color = isBlue ? '77, 238, 234' : '255, 60, 80';

            this.particles.push({
                x, y, directionX, directionY, size, color
            });
        }
    }

    addEventListeners() {
        window.addEventListener('resize', () => {
            this.resize();
            this.particleCount = Math.floor((this.width * this.height) / 9000);
            this.createParticles();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.x;
            this.mouse.y = e.y;
        });

        window.addEventListener('mouseout', () => {
            this.mouse.x = undefined;
            this.mouse.y = undefined;
        });
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        this.ctx.clearRect(0, 0, this.width, this.height);

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            p.x += p.directionX;
            p.y += p.directionY;

            if (p.x < 0 || p.x > this.width) p.directionX = -p.directionX;
            if (p.y < 0 || p.y > this.height) p.directionY = -p.directionY;

            let dxMouse = this.mouse.x - p.x;
            let dyMouse = this.mouse.y - p.y;
            let distanceMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

            let opacity = 0;

            if (distanceMouse < this.mouse.radius) {
                // Steeper falloff but brighter core
                opacity = 1 - (distanceMouse / this.mouse.radius);
                opacity = Math.pow(opacity, 1.5); // Smoother fade

                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(${p.color}, ${opacity})`;
                this.ctx.fill();
            }

            // Check connections
            for (let j = i; j < this.particles.length; j++) {
                const p2 = this.particles[j];

                let dx = p.x - p2.x;
                let dy = p.y - p2.y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                // Increased connection distance for "denser" look
                if (distance < 120) {

                    if (distanceMouse < this.mouse.radius) {
                        let lineOpacity = (1 - (distanceMouse / this.mouse.radius)) * (1 - (distance / 120));

                        // Boost visibility: 0.8 max opacity
                        lineOpacity *= 0.8;

                        this.ctx.beginPath();

                        // Create gradient for mixed-color connections
                        const gradient = this.ctx.createLinearGradient(p.x, p.y, p2.x, p2.y);
                        gradient.addColorStop(0, `rgba(${p.color}, ${lineOpacity})`);
                        gradient.addColorStop(1, `rgba(${p2.color}, ${lineOpacity})`);

                        this.ctx.strokeStyle = gradient;
                        this.ctx.lineWidth = 1.2; // Slightly thicker
                        this.ctx.moveTo(p.x, p.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.stroke();
                    }
                }
            }
        }
    }
}
