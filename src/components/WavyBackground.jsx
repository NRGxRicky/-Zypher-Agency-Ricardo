import React, { useRef, useEffect } from "react";

export default function WavyBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let time = 0;

    // Resize handler: set width/height on resize instead of every frame
    const handleResize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent ? parent.clientWidth : window.innerWidth;
      canvas.height = parent ? parent.clientHeight : window.innerHeight;
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Line styling: subtle semi-transparent grey/lavender lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(136, 136, 160, 0.15)";

      const waveCount = 20; // Number of lines
      const spacing = 40; // Vertical spacing

      // Draw lines
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        
        for (let x = 0; x <= canvas.width; x += 10) {
          // Trig math to create moving topographical wave curves
          const y =
            canvas.height / 3 +
            i * spacing +
            Math.sin(x * 0.003 + time + i * 0.1) * 80 +
            Math.cos(x * 0.002 - time * 0.5) * 40;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      time += 0.005; // Animation speed
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 z-10 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}
