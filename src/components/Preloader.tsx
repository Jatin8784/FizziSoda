"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import { useProgress } from "@react-three/drei";
import { FizziLogo } from "./FizziLogo";

export default function Preloader() {
  const { progress: r3fProgress } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Drive progress naturally through real asset loading percentages (1, 2, 3... 25... 65... 79... 100%)
  useEffect(() => {
    const targetProgress = Math.max(1, Math.round(r3fProgress));

    const interval = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev < targetProgress) {
          const step = Math.ceil((targetProgress - prev) * 0.25);
          return Math.min(prev + Math.max(1, step), targetProgress);
        } else if (prev < 100 && r3fProgress >= 100) {
          return prev + 1;
        }
        return prev;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [r3fProgress]);

  // Baseline progression step to ensure steady continuous counting
  useEffect(() => {
    const timer = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev < 100) {
          return prev + 1;
        }
        return 100;
      });
    }, 25);

    return () => clearInterval(timer);
  }, []);

  // When counter hits 100%, trigger curtain wipe reveal
  useEffect(() => {
    if (displayProgress >= 100) {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsLoaded(true);
        },
      });

      tl.to(contentRef.current, {
        opacity: 0,
        y: -25,
        scale: 0.96,
        duration: 0.4,
        ease: "power2.inOut",
      }).to(
        preloaderRef.current,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        "-=0.15"
      );
    }
  }, [displayProgress]);

  if (isLoaded) return null;

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#710523] text-white"
    >
      {/* Animated Carbonation Bubbles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/20 backdrop-blur-xs animate-float-up"
            style={{
              width: `${(i % 5) * 4 + 8}px`,
              height: `${(i % 5) * 4 + 8}px`,
              left: `${(i * 7 + 5) % 100}%`,
              bottom: "-40px",
              animationDuration: `${(i % 3) + 2.5}s`,
              animationDelay: `${(i % 4) * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Main Preloader Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center px-4 text-center"
      >
        {/* Brand Logo with Cursor Pointer and Hover Scale */}
        <div className="group relative mb-8 cursor-pointer">
          <div className="absolute -inset-4 rounded-full bg-pink-500/25 blur-xl animate-pulse transition-colors group-hover:bg-pink-500/40" />
          <FizziLogo className="relative h-20 w-auto cursor-pointer text-yellow-300 drop-shadow-[0_10px_25px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105 active:scale-95 md:h-28" />
        </div>

        {/* Loading Tagline */}
        <p className="mb-6 text-xs font-bold tracking-[0.25em] uppercase text-white/85 md:text-sm">
          Refreshing Your Experience...
        </p>

        {/* Progress Bar Container */}
        <div className="relative h-3 w-64 overflow-hidden rounded-full border border-white/25 bg-white/10 p-0.5 shadow-inner md:w-80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-yellow-300 via-pink-400 to-yellow-300 shadow-[0_0_12px_rgba(253,224,71,0.9)] transition-all duration-75 ease-out"
            style={{ width: `${displayProgress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <span className="mt-4 text-2xl font-black tracking-tight text-yellow-300 md:text-3xl">
          {displayProgress}%
        </span>
      </div>

      <style jsx global>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(0.8);
            opacity: 0;
          }
          50% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-105vh) scale(1.2);
            opacity: 0;
          }
        }
        .animate-float-up {
          animation: float-up linear infinite;
        }
      `}</style>
    </div>
  );
}
