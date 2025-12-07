
import React, { useEffect, useRef } from 'react';

const Background: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Handle HiDPI screens for sharp stars
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // --- Star System Config ---
    const STAR_COUNT = 1500; // Increased count
    const STAR_BASE_SIZE = 1.5;
    
    // Stars Array
    interface Star {
      x: number;
      y: number;
      z: number; // Depth (0.1 to 2)
      o: number; // Opacity
      brightness: number; 
      size: number;
    }
    
    let stars: Star[] = [];
    
    // Mouse Interaction
    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetX = width / 2;
    let targetY = height / 2;

    // Initialize Stars
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5, 
        o: Math.random(),
        brightness: Math.random(),
        size: Math.random() * STAR_BASE_SIZE
      });
    }

    // Shooting Stars Config
    let shootingStar = {
        x: 0, y: 0, len: 0, speed: 0, size: 0, waitTime: 0, active: false
    };

    const resetShootingStar = () => {
        shootingStar.x = Math.random() * width;
        shootingStar.y = Math.random() * (height / 2); // Start from top half
        shootingStar.len = (Math.random() * 80) + 15;
        shootingStar.speed = (Math.random() * 15) + 10;
        shootingStar.size = (Math.random() * 2) + 0.5;
        shootingStar.waitTime =  new Date().getTime() + (Math.random() * 1000) + 200; // More frequent
        shootingStar.active = false;
    };
    resetShootingStar();

    // Animation Loop
    const animate = () => {
      // Clear with transparency to let CSS Gradient show through!
      ctx.clearRect(0, 0, width, height);

      // Smooth Mouse Movement (Lerp) - Parallax Effect
      // Move target towards mouse
      targetX += (mouseX - targetX) * 0.02;
      targetY += (mouseY - targetY) * 0.02;
      
      const cx = width / 2;
      const cy = height / 2;

      // Draw Stars
      stars.forEach(star => {
        // Parallax Math
        // Stars closer (z higher) move more than stars further away? 
        // Actually typically far stars move less.
        // Let's invert z for parallax: closer z (smaller) moves more.
        
        const parallaxX = (cx - targetX) * (1 / star.z) * 0.05;
        const parallaxY = (cy - targetY) * (1 / star.z) * 0.05;

        const x = star.x + parallaxX;
        const y = star.y + parallaxY;

        // Random twinkle
        if(Math.random() > 0.95) {
            star.o = Math.random() * 0.8 + 0.2; // Min opacity 0.2
        }

        // Only draw if within bounds
        if (x > 0 && x < width && y > 0 && y < height) {
            ctx.beginPath();
            // Star color: mostly white, slight blue tint for some
            const r = 255;
            const g = 255;
            const b = star.z > 1.5 ? 255 : 200 + Math.random() * 55;
            
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${star.o})`;
            
            // Size based on depth
            const radius = star.size * (1/star.z);
            ctx.arc(x, y, radius > 0 ? radius : 0.5, 0, Math.PI * 2);
            ctx.fill();
            
            // Add glow to bright stars
            if (star.o > 0.8 && radius > 1.2) {
                ctx.shadowBlur = 4;
                ctx.shadowColor = "white";
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }
      });

      // Draw Shooting Star
      if (shootingStar.active) {
          shootingStar.x -= shootingStar.speed;
          shootingStar.y += shootingStar.speed * 0.6; // Diagonal down
          
          if (shootingStar.x < -100 || shootingStar.y >= height + 100) {
              resetShootingStar();
          } else {
              // Draw tail
              const gradient = ctx.createLinearGradient(
                  shootingStar.x, shootingStar.y, 
                  shootingStar.x + shootingStar.len, shootingStar.y - shootingStar.len * 0.6
              );
              gradient.addColorStop(0, "rgba(255,255,255,1)");
              gradient.addColorStop(0.1, "rgba(100,200,255,1)"); // Blueish tint head
              gradient.addColorStop(1, "rgba(255,255,255,0)");

              ctx.lineWidth = shootingStar.size;
              ctx.lineCap = 'round';
              ctx.strokeStyle = gradient;
              ctx.beginPath();
              ctx.moveTo(shootingStar.x, shootingStar.y);
              ctx.lineTo(shootingStar.x + shootingStar.len, shootingStar.y - shootingStar.len * 0.6);
              ctx.stroke();
          }
      } else {
          if (new Date().getTime() > shootingStar.waitTime) {
              shootingStar.active = true;
          }
      }

      requestAnimationFrame(animate);
    };

    animate();

    // Event Listeners
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas 
        ref={canvasRef} 
        className="fixed inset-0 -z-50 pointer-events-none"
        style={{ background: 'transparent' }} 
    />
  );
};

export default Background;
