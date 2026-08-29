import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage?: string;
  afterImage?: string;
  title?: string;
  description?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeImage = '/assets/resultado-labial-1.jpg',
  afterImage = '/assets/resultado-labial-2.jpg',
  title = 'Transformação Labial com Ácido Hialurônico 1ml',
  description = 'Realce elegante do contorno labial e projeção natural sem efeito artificial.',
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handlePointerMove = useCallback(
    (clientX: number) => {
      if (!isDragging) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        updatePosition(clientX);
      });
    },
    [isDragging, updatePosition]
  );

  return (
    <div className="w-full max-w-3xl mx-auto rounded-3xl p-4 sm:p-6 bg-obsidian-900 border border-gold-500/25 shadow-2xl">
      <div className="text-center mb-4">
        <span className="text-[11px] font-bold uppercase tracking-widest text-gold-400 flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Comparador Interativo
        </span>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-100 mt-1">{title}</h3>
        <p className="text-xs text-slate-400 mt-0.5">{description}</p>
      </div>

      {/* Interactive Drag Container */}
      <div
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={(e) => handlePointerMove(e.clientX)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        onTouchMove={(e) => handlePointerMove(e.touches[0].clientX)}
        className="relative rounded-2xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] select-none cursor-ew-resize bg-obsidian-950 border border-gold-500/20 shadow-inner touch-none"
      >
        {/* "After" Image (Background) */}
        <img
          src={afterImage}
          alt="Resultado Depois"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold shadow-md">
          DEPOIS (Resultado)
        </div>

        {/* "Before" Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img
            src={beforeImage}
            alt="Resultado Antes"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-full bg-obsidian-950/90 border border-slate-700 text-slate-300 text-[11px] font-bold shadow-md">
            ANTES
          </div>
        </div>

        {/* Vertical Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-gold-400 pointer-events-none shadow-[0_0_10px_rgba(220,184,110,0.8)]"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Draggable Knob */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-gold-400 text-slate-950 flex items-center justify-center shadow-lg border border-white pointer-events-auto cursor-grab active:cursor-grabbing">
            <MoveHorizontal className="w-4 h-4 font-bold" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-3 px-2 font-medium">
        <span>⟵ Arraste para ver o Antes</span>
        <span>Arraste para ver o Depois ⟶</span>
      </div>
    </div>
  );
};
