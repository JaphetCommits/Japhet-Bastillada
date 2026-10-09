import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

// Import sample images
import imgRstw1 from '@/assets/EXHIBITOR DURING THE RSTW  (1).jpg';
import imgRstw2 from '@/assets/EXHIBITOR DURING THE RSTW  (2).jpg';
import imgRstw3 from '@/assets/EXHIBITOR DURING THE RSTW  (3).jpg';

import imgPitch1 from '@/assets/TECHTOPIA PITCH LAB COMPETITION (1).jpg';
import imgPitch2 from '@/assets/TECHTOPIA PITCH LAB COMPETITION (2).jpg';
import imgPitch3 from '@/assets/TECHTOPIA PITCH LAB COMPETITION (3).jpg';

import imgWorkshop1 from '@/assets/DOST SIDLAK TBI WEBDEV SESSION 4.jpg';
import imgWorkshop2 from '@/assets/DOST SIDLAK TBI n8n SESSION 3.jpg';

import imgTalk1 from '@/assets/STARTTALK WITH SUCCESFUL STUDENT LEADERS (1).jpg';
import imgTalk2 from '@/assets/STARTTALK WITH SUCCESFUL STUDENT LEADERS (2).jpg';

interface Slide {
  id: string;
  type: 'image' | 'video';
  url: string;
  duration?: number; // duration in ms
  timeAgo: string;
}

interface Highlight {
  id: string;
  title: string;
  cover: string;
  slides: Slide[];
}

const HIGHLIGHTS: Highlight[] = [
  {
    id: 'events',
    title: 'Events',
    cover: imgRstw1,
    slides: [
      { id: 'e1', type: 'image', url: imgRstw1, duration: 5000, timeAgo: '2w' },
      { id: 'e2', type: 'image', url: imgRstw2, duration: 5000, timeAgo: '2w' },
      { id: 'e3', type: 'image', url: imgRstw3, duration: 5000, timeAgo: '2w' },
    ]
  },
  {
    id: 'pitching',
    title: 'Pitching',
    cover: imgPitch1,
    slides: [
      { id: 'p1', type: 'image', url: imgPitch1, duration: 5000, timeAgo: '4w' },
      { id: 'p2', type: 'image', url: imgPitch2, duration: 5000, timeAgo: '4w' },
      { id: 'p3', type: 'image', url: imgPitch3, duration: 5000, timeAgo: '4w' },
    ]
  },
  {
    id: 'workshops',
    title: 'Workshops',
    cover: imgWorkshop1,
    slides: [
      { id: 'w1', type: 'image', url: imgWorkshop1, duration: 5000, timeAgo: '8w' },
      { id: 'w2', type: 'image', url: imgWorkshop2, duration: 5000, timeAgo: '8w' },
    ]
  },
  {
    id: 'talks',
    title: 'Talks',
    cover: imgTalk1,
    slides: [
      { id: 't1', type: 'image', url: imgTalk1, duration: 5000, timeAgo: '12w' },
      { id: 't2', type: 'image', url: imgTalk2, duration: 5000, timeAgo: '12w' },
    ]
  }
];

export default function InstagramHighlights() {
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeHighlight = activeHighlightIndex !== null ? HIGHLIGHTS[activeHighlightIndex] : null;
  const activeSlide = activeHighlight ? activeHighlight.slides[activeSlideIndex] : null;
  
  const slideDuration = activeSlide?.duration || 5000;
  const progressRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const requestRef = useRef<number>(0);

  const nextSlide = () => {
    if (activeHighlightIndex === null || !activeHighlight) return;
    
    if (activeSlideIndex < activeHighlight.slides.length - 1) {
      setActiveSlideIndex(prev => prev + 1);
      setProgress(0);
      progressRef.current = 0;
    } else if (activeHighlightIndex < HIGHLIGHTS.length - 1) {
      setActiveHighlightIndex(prev => prev !== null ? prev + 1 : null);
      setActiveSlideIndex(0);
      setProgress(0);
      progressRef.current = 0;
    } else {
      closeViewer();
    }
  };

  const prevSlide = () => {
    if (activeHighlightIndex === null || !activeHighlight) return;
    
    if (activeSlideIndex > 0) {
      setActiveSlideIndex(prev => prev - 1);
      setProgress(0);
      progressRef.current = 0;
    } else if (activeHighlightIndex > 0) {
      setActiveHighlightIndex(prev => prev !== null ? prev - 1 : null);
      setActiveSlideIndex(HIGHLIGHTS[activeHighlightIndex - 1].slides.length - 1);
      setProgress(0);
      progressRef.current = 0;
    }
  };

  const closeViewer = () => {
    setActiveHighlightIndex(null);
    setActiveSlideIndex(0);
    setProgress(0);
    progressRef.current = 0;
  };

  useEffect(() => {
    if (activeHighlightIndex === null) {
      document.body.style.overflow = 'auto';
      cancelAnimationFrame(requestRef.current);
      return;
    }

    document.body.style.overflow = 'hidden';

    const animate = (time: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = time;
      }
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (!isPaused) {
        progressRef.current += (deltaTime / slideDuration) * 100;
        
        if (progressRef.current >= 100) {
          nextSlide();
        } else {
          setProgress(progressRef.current);
        }
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(requestRef.current);
      lastTimeRef.current = 0;
    };
  }, [activeHighlightIndex, activeSlideIndex, isPaused, slideDuration]);

  return (
    <div className="w-full mb-4 flex justify-center">
      <div className="flex justify-center gap-4 sm:gap-6 overflow-x-auto pb-2 scrollbar-hide snap-x px-4 w-full max-w-full">
        {HIGHLIGHTS.map((highlight, index) => (
          <div 
            key={highlight.id} 
            className="flex flex-col items-center gap-1.5 cursor-pointer snap-start"
            onClick={() => {
              setActiveHighlightIndex(index);
              setActiveSlideIndex(0);
              setProgress(0);
              progressRef.current = 0;
            }}
          >
            <div className="rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 hover:scale-105 transition-transform duration-200">
              <div className="rounded-full border-[3px] border-card p-[1px] bg-card">
                <img 
                  src={highlight.cover} 
                  alt={highlight.title} 
                  className="w-[50px] h-[50px] sm:w-[58px] sm:h-[58px] rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium text-foreground">
              {highlight.title}
            </span>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {activeHighlight !== null && activeSlide && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-[#111] sm:bg-black/95 flex items-center justify-center backdrop-blur-sm"
          >
            <button 
              onClick={closeViewer}
              className="absolute top-4 right-4 z-[110] p-2 text-white/70 hover:text-white hidden sm:block"
            >
              <X className="w-8 h-8" />
            </button>

            <button 
              onClick={(e) => { e.stopPropagation(); prevSlide(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-[110] p-3 text-white/50 hover:text-white bg-black/20 hover:bg-black/40 rounded-full hidden sm:block backdrop-blur-md"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); nextSlide(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-[110] p-3 text-white/50 hover:text-white bg-black/20 hover:bg-black/40 rounded-full hidden sm:block backdrop-blur-md"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="relative w-full max-w-[400px] h-[100dvh] sm:h-[80vh] sm:rounded-[2rem] bg-black overflow-hidden flex flex-col shadow-2xl">
              <div className="absolute top-0 inset-x-0 px-2 pt-3 sm:pt-4 pb-4 bg-gradient-to-b from-black/60 to-transparent z-10 flex gap-1">
                {activeHighlight.slides.map((slide, index) => (
                  <div key={slide.id} className="h-[2px] sm:h-[3px] flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
                    <div 
                      className="h-full bg-white transition-all duration-100 ease-linear rounded-full"
                      style={{ 
                        width: index === activeSlideIndex 
                          ? `${progress}%` 
                          : index < activeSlideIndex ? '100%' : '0%' 
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="absolute top-6 sm:top-8 inset-x-0 px-3 z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden">
                    <img src={activeHighlight.cover} className="w-full h-full object-cover" alt="Avatar" />
                  </div>
                  <div className="flex items-center gap-2 text-white drop-shadow-md">
                    <span className="font-semibold text-sm">{activeHighlight.title}</span>
                    <span className="text-white/60 text-xs font-medium">{activeSlide.timeAgo}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={closeViewer} className="sm:hidden text-white/90 drop-shadow-md">
                    <X className="w-6 h-6" />
                  </button>
                  <button className="text-white/90 drop-shadow-md hidden sm:block">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div 
                className="flex-1 w-full relative bg-[#1a1a1a]"
                onMouseDown={() => setIsPaused(true)}
                onMouseUp={() => setIsPaused(false)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setIsPaused(false)}
              >
                <img 
                  src={activeSlide.url} 
                  className="w-full h-full object-cover" 
                  alt="Story content" 
                  draggable={false}
                />
              </div>

              <div 
                className="absolute inset-y-16 left-0 w-1/3 z-20 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
              />
              <div 
                className="absolute inset-y-16 right-0 w-2/3 z-20 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
