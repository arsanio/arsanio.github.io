import { useEffect, useRef } from 'react';

const BinaryRain: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let columns: number[] = [];
    let fontSize = 14;
    let colCount = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      colCount = Math.floor(canvas.width / fontSize);
      // Preserve existing columns, add new ones if needed
      const newColumns = new Array(colCount).fill(0);
      for (let i = 0; i < Math.min(columns.length, colCount); i++) {
        newColumns[i] = columns[i];
      }
      columns = newColumns;
    };

    resize();
    window.addEventListener('resize', resize);

    // Randomize starting positions
    for (let i = 0; i < columns.length; i++) {
      columns[i] = Math.random() * canvas.height / fontSize;
    }

    const draw = () => {
      // Semi-transparent black to create trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px 'Courier New', monospace`;

      for (let i = 0; i < colCount; i++) {
        const char = Math.random() > 0.5 ? '1' : '0';
        const x = i * fontSize;
        const y = columns[i] * fontSize;

        // Vary opacity for depth effect
        const opacity = 0.08 + Math.random() * 0.18;
        ctx.fillStyle = `rgba(250, 250, 210, ${opacity})`;
        ctx.fillText(char, x, y);

        // Brighter lead character
        if (Math.random() > 0.97) {
          ctx.fillStyle = `rgba(250, 250, 210, 0.6)`;
          ctx.fillText(char, x, y);
        }

        // Reset column randomly or when it goes off screen
        if (y > canvas.height && Math.random() > 0.985) {
          columns[i] = 0;
        }
        columns[i]++;
      }

      animationId = requestAnimationFrame(draw);
    };

    // Slow down the animation
    let lastTime = 0;
    const fps = 18;
    const interval = 1000 / fps;

    const animate = (time: number) => {
      animationId = requestAnimationFrame(animate);
      const delta = time - lastTime;
      if (delta > interval) {
        lastTime = time - (delta % interval);
        // Clear & draw
        ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `${fontSize}px 'Courier New', monospace`;

        for (let i = 0; i < colCount; i++) {
          const char = Math.random() > 0.5 ? '1' : '0';
          const x = i * fontSize;
          const y = columns[i] * fontSize;

          const opacity = 0.06 + Math.random() * 0.15;
          ctx.fillStyle = `rgba(250, 250, 210, ${opacity})`;
          ctx.fillText(char, x, y);

          if (Math.random() > 0.96) {
            ctx.fillStyle = `rgba(250, 250, 210, 0.5)`;
            ctx.fillText(char, x, y);
          }

          if (y > canvas.height && Math.random() > 0.985) {
            columns[i] = 0;
          }
          columns[i]++;
        }
      }
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="matrix-canvas"
    />
  );
};

export default BinaryRain;
