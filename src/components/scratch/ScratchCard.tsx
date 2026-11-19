import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Calendar, MapPin, Clock, Heart, Hand, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';
import { weddingConfig } from '../../config/weddingConfig';
import { CardCornerOrnaments } from '../decorative/CornerOrnaments';

interface ScratchCardProps {
  onReveal?: () => void;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({ onReveal }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasStartedScratching, setHasStartedScratching] = useState(false);

  // Stable refs to prevent re-render closure staleness and infinite effect loops
  const isRevealedRef = useRef<boolean>(false);
  const isScratchingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastPercentCalcRef = useRef<number>(0);

  // Sync ref with state
  useEffect(() => {
    isRevealedRef.current = isRevealed;
  }, [isRevealed]);

  useEffect(() => {
    isScratchingRef.current = isScratching;
  }, [isScratching]);

  // Trigger celebration confetti (refined golden & rose petals)
  const triggerCelebration = useCallback(() => {
    try {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#D9BC82', '#B58A45', '#681D32', '#FFF9EF', '#E2C58D'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 40,
          angle: 60,
          spread: 55,
          origin: { x: 0.15, y: 0.65 },
          colors: ['#D9BC82', '#E2C58D', '#681D32'],
        });
        confetti({
          particleCount: 40,
          angle: 120,
          spread: 55,
          origin: { x: 0.85, y: 0.65 },
          colors: ['#D9BC82', '#E2C58D', '#681D32'],
        });
      }, 220);
    } catch {
      // Fallback if canvas-confetti is unavailable
    }
  }, []);

  // Initialize and paint the champagne-gold foil scratch coating
  const initCanvas = useCallback(() => {
    // If already revealed, do not re-paint
    if (isRevealedRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current || canvas?.parentElement;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.floor(rect.width);
    const height = Math.floor(rect.height);

    if (width === 0 || height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Reset transform matrix and composite mode
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.setLineDash([]);
    ctx.globalCompositeOperation = 'source-over';

    // 1. Premium Champagne-Gold Metallic Gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#A77B35'); // Antique gold base
    gradient.addColorStop(0.18, '#D9BC82'); // Champagne gold
    gradient.addColorStop(0.35, '#FFF6D1'); // Soft champagne gold shimmer
    gradient.addColorStop(0.50, '#E2C58D'); // Warm gold sheen
    gradient.addColorStop(0.68, '#B58A45'); // Antique gold depth
    gradient.addColorStop(0.85, '#FBF3D4'); // Golden silk highlight
    gradient.addColorStop(1, '#8C6424'); // Burnished gold shadow

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 2. Fine Traditional Indian Jali / Geometric Lattice Texture
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.lineWidth = 0.8;
    const spacing = 22;

    for (let x = -height; x < width + height; x += spacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height, height);
      ctx.stroke();
    }
    for (let x = width + height; x > -height; x -= spacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - height, height);
      ctx.stroke();
    }

    // Micro gold pearl dots at lattice intersections
    ctx.fillStyle = 'rgba(255, 250, 220, 0.45)';
    for (let y = spacing / 2; y < height; y += spacing) {
      for (let x = spacing / 2; x < width; x += spacing) {
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // 3. Ornate Gold Foil Borders
    const padding = 12;
    ctx.save();
    // Outer solid gold foil line
    ctx.strokeStyle = '#7A521A';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(padding, padding, width - padding * 2, height - padding * 2);

    // Inner dashed gold stitching
    ctx.strokeStyle = '#FFF6D1';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(padding + 5, padding + 5, width - (padding + 5) * 2, height - (padding + 5) * 2);

    // Corner L-Bracket Accents
    ctx.setLineDash([]);
    ctx.strokeStyle = '#FFF6D1';
    ctx.lineWidth = 2;
    const cornerArm = 16;
    const cornerInset = padding + 8;

    // Top-Left
    ctx.beginPath();
    ctx.moveTo(cornerInset, cornerInset + cornerArm);
    ctx.lineTo(cornerInset, cornerInset);
    ctx.lineTo(cornerInset + cornerArm, cornerInset);
    ctx.stroke();

    // Top-Right
    ctx.beginPath();
    ctx.moveTo(width - cornerInset - cornerArm, cornerInset);
    ctx.lineTo(width - cornerInset, cornerInset);
    ctx.lineTo(width - cornerInset, cornerInset + cornerArm);
    ctx.stroke();

    // Bottom-Left
    ctx.beginPath();
    ctx.moveTo(cornerInset, height - cornerInset - cornerArm);
    ctx.lineTo(cornerInset, height - cornerInset);
    ctx.lineTo(cornerInset + cornerArm, height - cornerInset);
    ctx.stroke();

    // Bottom-Right
    ctx.beginPath();
    ctx.moveTo(width - cornerInset - cornerArm, height - cornerInset);
    ctx.lineTo(width - cornerInset, height - cornerInset);
    ctx.lineTo(width - cornerInset, height - cornerInset - cornerArm);
    ctx.stroke();
    ctx.restore();

    // 4. Center Royal Insignia Seal
    const centerX = width / 2;
    const centerY = height / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;

    // Outer gold medallion ring
    const sealRadius = Math.min(34, Math.floor(width * 0.09));
    const sealCenterY = centerY - 18;

    ctx.fillStyle = '#681D32'; // Deep royal burgundy
    ctx.beginPath();
    ctx.arc(centerX, sealCenterY, sealRadius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FFF6D1';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Seal inner decorative ring
    ctx.save();
    ctx.strokeStyle = 'rgba(217, 188, 130, 0.6)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(centerX, sealCenterY, sealRadius - 4, 0, Math.PI * 2);
    ctx.stroke();

    // Center Sanskrit / Monogram text
    ctx.fillStyle = '#FFF6D1';
    ctx.font = `bold ${Math.max(14, Math.floor(sealRadius * 0.6))}px "Cinzel", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('शुभ', centerX, sealCenterY);
    ctx.restore();

    // 5. Scratch Instruction Typography on Foil
    ctx.save();
    ctx.textAlign = 'center';

    // Top small hint above seal
    ctx.fillStyle = '#5A3710';
    ctx.font = 'bold 11px "Cinzel", Georgia, serif';
    ctx.fillText('|| A SACRED CELEBRATION ||', centerX, sealCenterY - sealRadius - 12);

    // Main scratch title
    ctx.fillStyle = '#462C0B';
    ctx.font = 'bold 14px "Cinzel", Georgia, serif';
    ctx.fillText('Gently Scratch to Reveal', centerX, centerY + 34);

    // Wedding Date label
    ctx.fillStyle = '#681D32';
    ctx.font = 'bold 12px "Cinzel", Georgia, serif';
    ctx.fillText('THE WEDDING DATE', centerX, centerY + 52);

    // Touch/cursor helper text
    ctx.font = '500 11px "Montserrat", sans-serif';
    ctx.fillStyle = '#7A521A';
    ctx.fillText('✦ Drag with finger or cursor ✦', centerX, centerY + 72);
    ctx.restore();
  }, []);

  // Mount effect: paint on mount and on resize, but NEVER re-trigger when isRevealed changes!
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Direct initial paint
    initCanvas();

    // Next animation frame in case container size settles
    const rafId = requestAnimationFrame(() => {
      initCanvas();
    });

    // Timeout backup (100ms)
    const timeoutId = setTimeout(() => {
      initCanvas();
    }, 100);

    // ResizeObserver tracks dynamic dimensions
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
          if (!isRevealedRef.current) {
            initCanvas();
          }
        }
      }
    });

    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      resizeObserver.disconnect();
    };
  }, [initCanvas]);

  // Global mouseup and touchend listener to guarantee smooth scratching release
  useEffect(() => {
    const handleGlobalEnd = () => {
      setIsScratching(false);
      lastPointRef.current = null;
    };

    window.addEventListener('mouseup', handleGlobalEnd);
    window.addEventListener('touchend', handleGlobalEnd);

    return () => {
      window.removeEventListener('mouseup', handleGlobalEnd);
      window.removeEventListener('touchend', handleGlobalEnd);
    };
  }, []);

  // Calculate scratched area percentage with sampling for optimal 60fps performance
  const calculateScratchedPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    const width = canvas.width;
    const height = canvas.height;
    if (width === 0 || height === 0) return 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sampleStep = Math.max(12, Math.floor(18 * dpr));
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;

    let transparentPixels = 0;
    let totalSampled = 0;

    for (let y = 0; y < height; y += sampleStep) {
      for (let x = 0; x < width; x += sampleStep) {
        const index = (y * width + x) * 4;
        const alpha = data[index + 3];
        totalSampled++;
        if (alpha < 128) {
          transparentPixels++;
        }
      }
    }

    const percentage = totalSampled > 0 ? (transparentPixels / totalSampled) * 100 : 0;
    return Math.round(percentage);
  }, []);

  // Scratch action at coordinates (clientX, clientY)
  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealedRef.current) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.setLineDash([]); // Ensure 100% solid stroke, not dashed!
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000000'; // 100% solid alpha
      ctx.strokeStyle = '#000000'; // 100% solid alpha
      ctx.lineWidth = 44; // in CSS pixels
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (lastPointRef.current) {
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      lastPointRef.current = { x, y };

      if (!hasStartedScratching) {
        setHasStartedScratching(true);
      }

      // Throttle percentage calculation to preserve smooth 60fps performance
      const now = performance.now();
      if (now - lastPercentCalcRef.current > 60) {
        lastPercentCalcRef.current = now;
        const percent = calculateScratchedPercentage();
        setScratchPercent(percent);

        // Threshold of ~40% so scratching feels natural, rewarding and responsive
        if (percent >= 40 && !isRevealedRef.current) {
          isRevealedRef.current = true;
          setIsRevealed(true);
          setScratchPercent(100);
          triggerCelebration();

          // Smoothly clear remaining canvas after celebration triggers
          setTimeout(() => {
            const currentCtx = canvas.getContext('2d');
            if (currentCtx) {
              currentCtx.clearRect(0, 0, canvas.width, canvas.height);
            }
          }, 300);

          if (onReveal) {
            onReveal();
          }
        }
      }
    },
    [calculateScratchedPercentage, triggerCelebration, onReveal, hasStartedScratching]
  );

  // Mouse event handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isScratchingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsScratching(false);
    lastPointRef.current = null;
  };

  // Touch handlers with e.preventDefault() to prevent page scroll jitter while scratching
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (e.touches.length > 0) {
      setIsScratching(true);
      lastPointRef.current = null;
      scratchAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!isScratchingRef.current) return;
    if (e.touches.length > 0) {
      scratchAt(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setIsScratching(false);
    lastPointRef.current = null;
  };

  // Reset / Scratch Again
  const handleReset = () => {
    isRevealedRef.current = false;
    setIsRevealed(false);
    setScratchPercent(0);
    setHasStartedScratching(false);
    lastPointRef.current = null;
    initCanvas();
  };

  // Keyboard / Direct Reveal Button
  const handleDirectReveal = () => {
    if (!isRevealedRef.current) {
      isRevealedRef.current = true;
      setIsRevealed(true);
      setScratchPercent(100);
      triggerCelebration();

      // Clear the canvas immediately so the wedding date is shown 100% clearly
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      }

      if (onReveal) {
        onReveal();
      }
    }
  };

  const weddingDateStr =
    weddingConfig.scratchSecret.dateReveal ||
    weddingConfig.weddingDateDisplay ||
    'Tuesday, December 15, 2026';

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center">
      {/* =====================================================================
          LUXURY HANDCRAFTED WEDDING STATIONERY CARD CONTAINER
          Warm ivory paper, antique gold borders, Indian corner flourishes
      ====================================================================== */}
      <div
        className="relative w-full rounded-2xl sm:rounded-3xl p-4 xs:p-5 sm:p-7 sm:px-8 bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EF] to-[#F5EBD9] border-2 border-[#B58A45]/70 shadow-[0_15px_40px_-5px_rgba(104,29,50,0.12),0_6px_20px_rgba(181,138,69,0.15)] text-center select-none overflow-hidden"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 0%, rgba(217, 188, 130, 0.18) 0%, transparent 70%),
            radial-gradient(rgba(181, 138, 69, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 20px 20px',
        }}
      >
        {/* Subtle Gold Floral Corner Ornaments */}
        <CardCornerOrnaments size={36} className="opacity-80" />

        {/* -----------------------------------------------------------------
            1. BEFORE & ALWAYS: STATIONERY CARD HEADER
        ------------------------------------------------------------------ */}
        <div className="flex flex-col items-center mb-3 sm:mb-4 px-2">
          <div className="inline-flex items-center space-x-1.5 xs:space-x-2 text-[#B58A45] font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[10px] xs:text-xs uppercase font-bold">
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-[#D9BC82] animate-pulse" />
            <span>|| श्री गणेशाय नमः ||</span>
            <Sparkles className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-[#D9BC82] animate-pulse" />
          </div>

          <h3 className="font-display text-xl xs:text-2xl sm:text-3xl text-[#681D32] font-bold tracking-wide mt-0.5 sm:mt-1">
            Our Special Day
          </h3>

          <p className="font-serif italic text-xs xs:text-sm sm:text-base text-[#6E5D53] mt-0.5">
            A beautiful date awaits you...
          </p>
        </div>

        {/* -----------------------------------------------------------------
            2. RECESSED SCRATCH WINDOW INSET (With Champagne Gold Foil)
            containerRef is attached here so getBoundingClientRect() is 100% accurate!
        ------------------------------------------------------------------ */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/11] xs:aspect-[16/10] sm:aspect-[16/9] min-h-[230px] xs:min-h-[250px] sm:min-h-[280px] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#B58A45]/80 shadow-[inset_0_2px_8px_rgba(104,29,50,0.14),0_6px_20px_rgba(0,0,0,0.08)] bg-[#FFFDF9]"
          style={{ touchAction: 'none' }}
        >
          {/* UNDERNEATH LAYER: The Revealed Royal Wedding Date Card (z-0) */}
          <div className="absolute inset-0 z-0 p-3 xs:p-4 sm:p-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EF] to-[#F5EBD9] select-none">
            {/* Subtle Lotus Watermark in Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <svg width="220" height="220" viewBox="0 0 100 100" fill="#681D32">
                <path d="M50 15 C45 35 30 50 10 55 C30 60 45 75 50 95 C55 75 70 60 90 55 C70 50 55 35 50 15 Z" />
              </svg>
            </div>

            {/* Inner Gold Foil Frame */}
            <div className="absolute inset-1.5 sm:inset-2 border border-dashed border-[#D9BC82]/70 rounded-lg pointer-events-none" />

            <motion.div
              initial={{ opacity: 0.8, scale: 0.96 }}
              animate={
                isRevealed
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0.8, scale: 0.96, y: 2 }
              }
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative z-0 flex flex-col items-center max-w-md px-1 xs:px-2"
            >
              {/* <small>OUR SPECIAL DAY</small> */}
              <div className="inline-flex items-center space-x-1.5 text-[#681D32] font-royal tracking-[0.2em] sm:tracking-[0.25em] text-[9px] xs:text-[10px] sm:text-xs uppercase font-bold">
                <Sparkles className="w-3 h-3 text-[#B58A45]" />
                <span>OUR SPECIAL DAY</span>
                <Sparkles className="w-3 h-3 text-[#B58A45]" />
              </div>

              {/* Elegant Gold Decorative Divider */}
              <div className="flex items-center justify-center space-x-2 my-1 xs:my-1.5 w-32 xs:w-36 sm:w-48">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B58A45] to-[#D9BC82]" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#681D32]" />
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B58A45] to-[#D9BC82]" />
              </div>

              {/* **[Wedding Date]** in Large Regal Serif Typography */}
              <h4 className="font-display text-xl xs:text-2xl sm:text-3xl md:text-4xl text-[#681D32] font-bold tracking-wide leading-tight my-0.5 xs:my-1 drop-shadow-xs px-1">
                {weddingDateStr}
              </h4>

              {/* Auspicious Muhurat & Venue Tag */}
              <div className="inline-flex flex-wrap items-center justify-center gap-1 xs:gap-1.5 sm:gap-2 bg-[#F5EBD9]/80 border border-[#D9BC82] px-2.5 xs:px-3.5 py-0.5 xs:py-1 rounded-full text-[#46352C] font-medium text-[10px] xs:text-[11px] sm:text-xs my-0.5 xs:my-1 shadow-xs">
                {weddingConfig.scratchSecret.dayReveal && (
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-[#B58A45]" />
                    <span>{weddingConfig.scratchSecret.dayReveal}</span>
                  </div>
                )}
                {weddingConfig.scratchSecret.timeReveal && (
                  <>
                    <span className="text-[#B58A45] hidden sm:inline">•</span>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-[#B58A45]" />
                      <span>{weddingConfig.scratchSecret.timeReveal}</span>
                    </div>
                  </>
                )}
                {weddingConfig.scratchSecret.venueReveal && (
                  <>
                    <span className="text-[#B58A45] hidden sm:inline">•</span>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-[#681D32]" />
                      <span className="font-serif italic">
                        {weddingConfig.scratchSecret.venueReveal}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* <small>A DAY TO REMEMBER FOREVER</small> */}
              <div className="mt-1 xs:mt-2 text-[#B58A45] font-royal tracking-[0.18em] sm:tracking-[0.2em] text-[8px] xs:text-[9px] sm:text-[10px] uppercase font-bold">
                A DAY TO REMEMBER FOREVER
              </div>

              {/* Romantic Tagline / Message */}
              {weddingConfig.scratchSecret.message && (
                <div className="mt-0.5 xs:mt-1 flex items-center space-x-1 xs:space-x-1.5 text-[#681D32] px-2">
                  <Heart className="w-3 h-3 fill-[#681D32] text-[#681D32] shrink-0" />
                  <p className="font-script text-base xs:text-lg sm:text-xl text-[#681D32] font-semibold truncate">
                    "{weddingConfig.scratchSecret.message}"
                  </p>
                  <Heart className="w-3 h-3 fill-[#681D32] text-[#681D32] shrink-0" />
                </div>
              )}
            </motion.div>
          </div>

          {/* TOP LAYER: Interactive Scratch Canvas (z-10) */}
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            className={`absolute inset-0 z-10 cursor-crosshair scratch-touch-none transition-opacity duration-500 ${
              isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
            }`}
            style={{ touchAction: 'none' }}
            aria-label="Golden scratch card to reveal the wedding date. Gently scratch using cursor or touch."
          />

          {/* Animated Hand/Finger Hint (Visible before scratch begins) (z-20) */}
          <AnimatePresence>
            {!hasStartedScratching && !isRevealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center z-20"
              >
                <motion.div
                  animate={{
                    x: [-24, 24, -16, 16, 0],
                    y: [-10, 8, 10, -8, 0],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="flex flex-col items-center bg-[#3D101D]/75 backdrop-blur-xs px-3 py-1 xs:px-3.5 xs:py-1.5 rounded-full text-[#FFF9EF] text-xs border border-[#D9BC82]/70 shadow-lg"
                >
                  <Hand className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-[#FFF6D1] animate-bounce" />
                  <span className="font-royal text-[9px] xs:text-[10px] tracking-wider uppercase mt-0.5">
                    Scratch with finger or mouse
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* =====================================================================
          CONTROLS & ACCESSIBILITY BAR (Below Card)
      ====================================================================== */}
      <div className="w-full mt-3 sm:mt-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#6E5D53] px-1 sm:px-2">
        {/* Scratched Progress Bar */}
        <div className="flex items-center space-x-1.5 xs:space-x-2">
          <span className="font-royal font-semibold text-[10px] xs:text-[11px] uppercase tracking-wider text-[#46352C]">
            Foil Removed:
          </span>
          <div className="w-20 xs:w-24 sm:w-32 bg-[#F5EBD9] rounded-full h-2 overflow-hidden border border-[#D9BC82]/60">
            <div
              className="bg-gradient-to-r from-[#B58A45] via-[#D9BC82] to-[#B58A45] h-full transition-all duration-200"
              style={{ width: `${Math.min(100, isRevealed ? 100 : scratchPercent)}%` }}
            />
          </div>
          <span className="font-semibold text-[#681D32] text-xs">
            {isRevealed ? '100%' : `${scratchPercent}%`}
          </span>
        </div>

        {/* Action Buttons: Reset Card & Direct Reveal Option */}
        <div className="flex items-center space-x-1.5 xs:space-x-2">
          {!isRevealed && (
            <button
              onClick={handleDirectReveal}
              className="inline-flex items-center space-x-1 px-2.5 xs:px-3 py-1 rounded-full border border-[#D9BC82] bg-[#FFFDF9] hover:bg-[#F5EBD9] text-[#681D32] text-[10px] xs:text-[11px] font-royal uppercase font-semibold transition-colors shadow-xs active:scale-95 cursor-pointer"
              title="Reveal wedding date directly"
              aria-label="Directly reveal wedding date without scratching"
            >
              <Eye className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-[#B58A45]" />
              <span>Reveal Date</span>
            </button>
          )}

          <button
            onClick={handleReset}
            className="inline-flex items-center space-x-1 xs:space-x-1.5 px-2.5 xs:px-3 py-1 rounded-full border border-[#B58A45]/80 bg-[#FFFDF9] hover:bg-[#F5EBD9] text-[#46352C] font-royal text-[10px] xs:text-[11px] uppercase font-semibold transition-colors shadow-xs active:scale-95 cursor-pointer"
            title="Cover card with golden foil to scratch again"
            aria-label="Reset scratch card"
          >
            <RotateCcw className="w-3 h-3 xs:w-3.5 xs:h-3.5 text-[#B58A45]" />
            <span>Reset Card</span>
          </button>
        </div>
      </div>

      {/* Screen reader live announcement */}
      <div className="sr-only" aria-live="polite">
        {isRevealed
          ? `Wedding date revealed: ${weddingDateStr}. Shubh Vivah Muhurat at The Oberoi Udaivilas, Udaipur.`
          : 'Wedding date is currently hidden under the golden scratch foil.'}
      </div>
    </div>
  );
};
