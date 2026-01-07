import { useEffect, useRef } from 'react';

export default function CyberGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resize);
        resize();

        let time = 0;

        const draw = () => {
            ctx.fillStyle = '#0a0a0f'; // Deep black background
            ctx.fillRect(0, 0, width, height);

            // Grid settings
            const gridSize = 40;
            const horizon = height * 0.4;

            ctx.strokeStyle = 'rgba(0, 255, 65, 0.15)'; // Neon green low opacity
            ctx.lineWidth = 1;

            // Perspective effect
            const fov = 300;

            ctx.beginPath();

            // Vertical lines
            for (let x = -width; x < width * 2; x += gridSize) {
                // Simple perspective approx
                const xOffset = (x - width / 2);

                ctx.moveTo(width / 2 + xOffset * 0.2, horizon);
                ctx.lineTo(width / 2 + xOffset * 4, height);
            }

            // Horizontal lines
            for (let y = 0; y < height; y += gridSize) {
                const yPos = (y + time) % (height - horizon) + horizon;
                // Fade out towards horizon
                const alpha = ((yPos - horizon) / (height - horizon)) * 0.2;
                ctx.strokeStyle = `rgba(0, 255, 65, ${alpha})`;

                ctx.beginPath();
                ctx.moveTo(0, yPos);
                ctx.lineTo(width, yPos);
                ctx.stroke();
            }

            ctx.stroke();

            // Moving effect
            time += 0.5;
            requestAnimationFrame(draw);
        };

        const animationId = requestAnimationFrame(draw);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 pointer-events-none opacity-60"
        />
    );
}
