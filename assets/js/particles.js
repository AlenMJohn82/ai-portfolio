// AI Neural Network Animation
(function () {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let nodes = [];
    let animationFrameId;

    // Set canvas size
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    // Neural Network Node class
    class NeuralNode {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.baseSize = Math.random() * 4 + 2; // Varying node sizes
            this.size = this.baseSize;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.3 + 0.5;
            this.pulsePhase = Math.random() * Math.PI * 2; // For pulsing effect
            this.pulseSpeed = 0.02 + Math.random() * 0.02;
            this.color = this.getNodeColor();
        }

        getNodeColor() {
            // Different shades of blue/cyan for variety
            const colors = [
                'rgba(20, 157, 221, ',    // Primary blue
                'rgba(55, 179, 237, ',    // Light blue
                'rgba(100, 150, 255, ',   // Purple-blue
                'rgba(0, 200, 255, '      // Cyan
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Wrap around edges
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;

            // Pulsing effect
            this.pulsePhase += this.pulseSpeed;
            this.size = this.baseSize + Math.sin(this.pulsePhase) * 1.5;
        }

        draw() {
            // Outer glow
            const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
            gradient.addColorStop(0, this.color + (this.opacity * 0.8) + ')');
            gradient.addColorStop(0.5, this.color + (this.opacity * 0.3) + ')');
            gradient.addColorStop(1, this.color + '0)');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
            ctx.fill();

            // Core node
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Initialize nodes
    function init() {
        resizeCanvas();
        nodes = [];
        const nodeCount = Math.floor((canvas.width * canvas.height) / 12000);
        for (let i = 0; i < nodeCount; i++) {
            nodes.push(new NeuralNode());
        }
    }

    // Draw neural network connections
    function drawConnections() {
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Only connect nearby nodes
                if (distance < 150) {
                    // Connection strength based on distance (like neural weights)
                    const strength = (1 - distance / 150);
                    const opacity = strength * 0.4;

                    // Gradient line for depth
                    const gradient = ctx.createLinearGradient(
                        nodes[i].x, nodes[i].y,
                        nodes[j].x, nodes[j].y
                    );
                    gradient.addColorStop(0, `rgba(55, 179, 237, ${opacity})`);
                    gradient.addColorStop(0.5, `rgba(100, 200, 255, ${opacity * 1.2})`);
                    gradient.addColorStop(1, `rgba(55, 179, 237, ${opacity})`);

                    ctx.strokeStyle = gradient;
                    ctx.lineWidth = strength * 2;
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw connections first (behind nodes)
        drawConnections();

        // Update and draw nodes
        nodes.forEach(node => {
            node.update();
            node.draw();
        });

        animationFrameId = requestAnimationFrame(animate);
    }

    // Handle window resize
    window.addEventListener('resize', () => {
        resizeCanvas();
        init();
    });

    // Start animation
    init();
    animate();
})();
