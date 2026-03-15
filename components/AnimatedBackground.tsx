
import React, { useEffect, useRef, useMemo } from 'react';

// --- EMOJI LIBRARY ---
// Mappa parole chiave a set di emoji per l'animazione di sfondo
const EMOJI_LIBRARY: Record<string, string[]> = {
  // GENERIC CHEF / MIX (Used for default or fallback)
  // Questo set include praticamente tutto per garantire varietà costante
  chef: [
    "👨‍🍳", "👩‍🍳", "🔪", "🥢", "🧂", "🍽️", "🥡", 
    "🥘", "🥗", "🍝", "🍲", "🍛", "🍱", "🥟", "🍤", "🍙", 
    "🌭", "🌮", "🌯", "🥙", "🥪", "🍕", "🍟", "🍖", "🍗", "🍔", 
    "🥞", "🧇", "🥐", "🥯", "🥨", "🥖", "🍞", "🧀", "🥚", "🍳", "🧈", 
    "🧂", "🥫", "🍘", "🍜", "🍝", "🍠", "🍢", "🍣", "🍤", "🍥", "🥮", 
    "🍡", "🥟", "🥡", "🦪", "🍦", "🍧", "🍨", "🍩", "🍪", "🎂", "🍰", 
    "🧁", "🥧", "🍫", "🍬", "🍭", "🍮", "🍯", "🍼", "🥛", "☕", "🫖", 
    "🍵", "🍶", "🍾", "🍷", "🍸", "🍹", "🍺", "🍻", "🥂", "🥃", "🥤", 
    "🧃", "🧉", "🧊", "🥢", "🍽️", "🍴", "🥄", "🍅", "🥑", "🥦", "🥕",
    "🌽", "🌶️", "🫑", "🥒", "🥬", "🧄", "🧅", "🍄", "🥜", "🌰", "🍞",
    "🥐", "🥖", "🥨", "🥯", "🥞", "🧇", "🧀", "🍖", "🍗", "🥩", "🥓",
    "🍔", "🍟", "🍕", "🌭", "🥪", "🌮", "🌯", "🫔", "🥙", "🧆", "🥚",
    "🍳", "🥘", "🍲", "🫕", "🥣", "🥗", "🍿", "🧈", "🧂", "🥫"
  ]
};

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  emoji: string;
  opacity: number;
  blur: number;
}

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Usa sempre il set completo per garantire la massima varietà
  // Non dipende più dagli input dell'utente
  const activeEmojis = useMemo(() => {
    return EMOJI_LIBRARY.chef;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    setSize();
    window.addEventListener('resize', setSize);

    // Init Particles - Reduced count for cleaner look (Less is more)
    const particleCount = width < 768 ? 10 : 20; 
    const particles: Particle[] = [];

    const createParticle = (): Particle => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 35 + 25, 
      speedX: (Math.random() - 0.5) * 0.4, 
      speedY: (Math.random() - 0.5) * 0.4,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.003,
      emoji: activeEmojis[Math.floor(Math.random() * activeEmojis.length)],
      opacity: Math.random() * 0.25 + 0.1,
      blur: Math.random() * 1.5 
    });

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Wrap around screen with buffer
        if (p.x < -60) p.x = width + 60;
        if (p.x > width + 60) p.x = -60;
        if (p.y < -60) p.y = height + 60;
        if (p.y > height + 60) p.y = -60;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        
        // Settings for "Premium Aesthetic"
        // 1. Blur for depth of field effect
        if (p.blur > 0.1) {
            ctx.filter = `blur(${p.blur}px)`;
        }
        
        // 2. Opacity handled via globalAlpha
        const isDark = document.documentElement.classList.contains('dark');
        // In dark mode, slightly less opaque to avoid distraction, but enough to see
        ctx.globalAlpha = isDark ? p.opacity * 0.9 : p.opacity; 
        
        // 3. Draw Emoji
        ctx.font = `${p.size}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        
        // Explicit fill style ensures fallback rendering
        ctx.fillStyle = isDark ? '#FFFFFF' : '#000000';
        
        ctx.fillText(p.emoji, 0, 0);
        
        ctx.restore();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', setSize);
      cancelAnimationFrame(animationId);
    };
  }, [activeEmojis]); 

  return (
    // Z-index 0 ensures it sits behind content (z-10) but above body background
    <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-slate-50 dark:bg-dark-bg transition-colors duration-1000 pointer-events-none">
      
      {/* 1. Gradient Mesh Blobs (Soft ambient colors) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-emerald-200/40 dark:bg-emerald-900/10 rounded-full blur-[100px] animate-blob mix-blend-multiply dark:mix-blend-normal filter" />
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-blue-200/40 dark:bg-blue-900/10 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-normal filter" />
      <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] bg-orange-100/60 dark:bg-orange-900/10 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-normal filter" />

      {/* 2. Grid Pattern Overlay (Tech feel) */}
      <div 
        className="absolute inset-0 opacity-[0.3] dark:opacity-[0.05]"
        style={{
            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
            color: '#cbd5e1'
        }}
      />

      {/* 3. Canvas Layer for Floating Emojis */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 10s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
