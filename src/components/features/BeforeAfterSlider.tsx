import { useState, useRef } from 'react';
import type { MouseEvent, TouchEvent } from 'react';
import { Section } from '../ui/Section';

export function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    
    setSliderPosition(percentage);
  };

  const onMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <Section className="bg-surface">
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
          The Transformation
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mb-6" />
        <p className="text-text-muted text-lg">
          Slide to see how we transform ordinary spaces into extraordinary living environments.
        </p>
      </div>

      <div 
        ref={containerRef}
        className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[600px] rounded-sm overflow-hidden cursor-ew-resize select-none shadow-2xl"
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
        onMouseUp={() => setIsDragging(false)}
        onTouchEnd={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseDown={(e) => {
          setIsDragging(true);
          handleMove(e.clientX);
        }}
        onTouchStart={(e) => {
          setIsDragging(true);
          handleMove(e.touches[0].clientX);
        }}
      >
        {/* Before Image (Background) */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200" 
            alt="Before Renovation" 
            className="w-full h-full object-cover grayscale"
            draggable={false}
          />
          <div className="absolute top-6 left-6 bg-surface/80 backdrop-blur-sm text-primary px-4 py-2 text-sm font-bold tracking-wider uppercase rounded-sm z-10 pointer-events-none">
            Before
          </div>
        </div>

        {/* After Image (Foreground, clipped) */}
        <div 
          className="absolute inset-0 w-full h-full"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=1200" 
            alt="After Renovation" 
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>
        
        {/* After Label (Need separate element so it moves or stays visible based on clip) */}
        <div className="absolute top-6 right-6 bg-accent text-surface px-4 py-2 text-sm font-bold tracking-wider uppercase rounded-sm z-10 pointer-events-none"
             style={{ opacity: sliderPosition > 80 ? 0 : 1, transition: 'opacity 0.2s' }}>
          After
        </div>

        {/* Slider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-surface shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20"
          style={{ left: `calc(${sliderPosition}% - 2px)` }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-surface rounded-full shadow-lg flex items-center justify-center pointer-events-none">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <path d="M15 18l6-6-6-6" />
              <path d="M9 18l-6-6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </Section>
  );
}
