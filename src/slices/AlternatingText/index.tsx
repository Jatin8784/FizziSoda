"use client";

import { Bounded } from "@/components/Bounded";
import { asText, Content } from "@prismicio/client";
import {
  PrismicRichText,
  PrismicText,
  SliceComponentProps,
} from "@prismicio/react";
import { View } from "@react-three/drei";
import Scene from "./Scene";
import clsx from "clsx";
import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const CAN_SPECS = [
  {
    id: "strawberryLemonade",
    name: "Strawberry Lemonade",
    icon: "🍓",
    tagline: "Sun-ripened organic strawberries blended with crisp Meyer lemons and fine bubbly carbonation.",
    accentColor: "#FF3B6B",
    badgeBg: "bg-pink-500/10 text-pink-600",
    barColor: "bg-pink-500",
    iconBg: "bg-pink-100",
    stats: {
      fiber: "9g (32% DV)",
      fiberPercent: "90%",
      sugar: "Only 3g",
      sugarPercent: "25%",
      calories: "35 kcal",
      calPercent: "35%",
      juice: "15% Organic Juice",
    },
  },
  {
    id: "blackCherry",
    name: "Black Cherry",
    icon: "🍒",
    tagline: "Rich, decadent wild dark cherries with a tart finish and refreshing sparkling fizz.",
    accentColor: "#E30044",
    badgeBg: "bg-red-500/10 text-red-600",
    barColor: "bg-red-500",
    iconBg: "bg-red-100",
    stats: {
      fiber: "8g (28% DV)",
      fiberPercent: "80%",
      sugar: "Only 3g",
      sugarPercent: "25%",
      calories: "35 kcal",
      calPercent: "35%",
      juice: "18% Organic Juice",
    },
  },
  {
    id: "grape",
    name: "Grape Goodness",
    icon: "🍇",
    tagline: "Classic juicy Concord grape elixir elevated with gut-healthy plant prebiotic fibers.",
    accentColor: "#9028A0",
    badgeBg: "bg-purple-500/10 text-purple-600",
    barColor: "bg-purple-500",
    iconBg: "bg-purple-100",
    stats: {
      fiber: "9g (32% DV)",
      fiberPercent: "90%",
      sugar: "Only 2g",
      sugarPercent: "20%",
      calories: "30 kcal",
      calPercent: "30%",
      juice: "12% Organic Juice",
    },
  },
  {
    id: "lemonLime",
    name: "Lemon Lime",
    icon: "🍋",
    tagline: "Ultra-crisp, citrus burst of sun-drenched lemons and punchy key lime zest.",
    accentColor: "#8AC400",
    badgeBg: "bg-lime-500/10 text-lime-600",
    barColor: "bg-lime-500",
    iconBg: "bg-lime-100",
    stats: {
      fiber: "10g (35% DV)",
      fiberPercent: "100%",
      sugar: "Only 2g",
      sugarPercent: "20%",
      calories: "25 kcal",
      calPercent: "25%",
      juice: "20% Organic Juice",
    },
  },
  {
    id: "watermelon",
    name: "Watermelon Crush",
    icon: "🍉",
    tagline: "Refreshing splash of sun-ripened summer watermelon with a sparkling mineral fizz.",
    accentColor: "#38C138",
    badgeBg: "bg-emerald-500/10 text-emerald-600",
    barColor: "bg-emerald-500",
    iconBg: "bg-emerald-100",
    stats: {
      fiber: "8g (28% DV)",
      fiberPercent: "80%",
      sugar: "Only 3g",
      sugarPercent: "25%",
      calories: "30 kcal",
      calPercent: "30%",
      juice: "15% Organic Juice",
    },
  },
];

/**
 * Props for `AlternatingText`.
 */
export type AlternatingTextProps =
  SliceComponentProps<Content.AlternatingTextSlice>;

/**
 * Component for "AlternatingText" Slices.
 */
const AlternatingText = ({ slice }: AlternatingTextProps): JSX.Element => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCanIndex, setCurrentCanIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const cardBodyRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (isModalOpen) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
      gsap.fromTo(
        modalRef.current,
        { scale: 0.85, opacity: 0, y: 25 },
        { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "back.out(1.7)" }
      );
      animateStatBars();
    }
  }, [isModalOpen]);

  const animateStatBars = () => {
    gsap.fromTo(
      ".stat-bar-fill",
      { width: "0%" },
      {
        width: (i, el) => el.getAttribute("data-width") || "100%",
        duration: 0.7,
        delay: 0.1,
        ease: "power2.out",
      }
    );
  };

  const changeCanSlide = (newIndex: number, direction: number = 1) => {
    if (!cardBodyRef.current) return;

    gsap.to(cardBodyRef.current, {
      x: -20 * direction,
      opacity: 0,
      duration: 0.15,
      ease: "power1.in",
      onComplete: () => {
        setCurrentCanIndex(newIndex);
        gsap.fromTo(
          cardBodyRef.current,
          { x: 20 * direction, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.3, ease: "power2.out" }
        );
        animateStatBars();
      },
    });
  };

  const closeModal = () => {
    gsap.to(modalRef.current, {
      scale: 0.9,
      opacity: 0,
      y: 20,
      duration: 0.25,
      ease: "power2.in",
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => setIsModalOpen(false),
    });
  };

  const activeCan = CAN_SPECS[currentCanIndex];

  return (
    <Bounded
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="alternating-text-container relative bg-yellow-300 text-sky-950"
    >
      <div>
        <div className="relative z-[100] grid">
          <View className="alternating-text-view absolute left-0 top-0 h-screen w-full cursor-pointer">
            <Scene onCanClick={() => setIsModalOpen(true)} />
          </View>

          {/* Floating Click Hint Pill */}
          <div className="pointer-events-none absolute left-1/2 top-8 z-[110] -translate-x-1/2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-5 py-2.5 text-sm font-semibold text-sky-950 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white/40"
            >
              <span className="inline-block animate-bounce">✨</span> Click Can to Inspect All 5 Flavor Specs
            </button>
          </div>

          {slice.primary.text_group.map((item, index) => (
            <div
              key={asText(item.heading)}
              className="alternating-section grid h-screen place-items-center gap-x-12 md:grid-cols-2"
            >
              <div
                className={clsx(
                  index % 2 === 0 ? "col-start-1" : "md:col-start-2",
                  "rounded-2xl p-6 backdrop-blur-lg transition-transform hover:scale-[1.01] max-md:bg-white/30",
                )}
              >
                <h2 className="text-balance text-6xl font-bold">
                  <PrismicText field={item.heading} />
                </h2>
                <div className="mt-4 text-xl">
                  <PrismicRichText field={item.body} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Flavor Paginated Specs Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            ref={backdropRef}
            onClick={closeModal}
            className="absolute inset-0 bg-sky-950/60 backdrop-blur-md"
          />

          {/* Modal Content */}
          <div
            ref={modalRef}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/40 bg-white/95 p-6 shadow-2xl backdrop-blur-xl text-sky-950 md:p-8"
          >
            {/* Top Bar: Slide Counter & Close Button */}
            <div className="flex items-center justify-between border-b border-sky-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-black uppercase tracking-wider text-sky-900">
                  Flavor Spec {currentCanIndex + 1} of {CAN_SPECS.length}
                </span>
              </div>
              <button
                onClick={closeModal}
                className="flex size-9 items-center justify-center rounded-full bg-sky-950/10 text-lg font-bold text-sky-950 transition-all hover:bg-sky-950 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Dynamic Animated Content Body */}
            <div ref={cardBodyRef} className="mt-5">
              {/* Header */}
              <div className="flex items-center gap-3.5">
                <span className={clsx("rounded-2xl p-3.5 text-3xl shadow-sm", activeCan.iconBg)}>
                  {activeCan.icon}
                </span>
                <div>
                  <span className={clsx("rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wider", activeCan.badgeBg)}>
                    {activeCan.name}
                  </span>
                  <h3 className="text-2xl font-black text-sky-950">Craft Can Specifications</h3>
                </div>
              </div>

              {/* Tasting Notes */}
              <p className="mt-4 rounded-xl border border-sky-100 bg-sky-50/80 p-3.5 text-sm font-medium italic text-sky-900/80">
                &quot;{activeCan.tagline}&quot;
              </p>

              {/* Stat Bars */}
              <div className="mt-5 space-y-3.5">
                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Prebiotic Plant Fiber</span>
                    <span style={{ color: activeCan.accentColor }}>{activeCan.stats.fiber}</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
                    <div
                      className={clsx("stat-bar-fill h-full rounded-full", activeCan.barColor)}
                      data-width={activeCan.stats.fiberPercent}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Real Organic Sugar</span>
                    <span className="text-emerald-600">{activeCan.stats.sugar}</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
                    <div
                      className="stat-bar-fill h-full rounded-full bg-emerald-500"
                      data-width={activeCan.stats.sugarPercent}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Calories per Can</span>
                    <span className="text-amber-600">{activeCan.stats.calories}</span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
                    <div
                      className="stat-bar-fill h-full rounded-full bg-amber-500"
                      data-width={activeCan.stats.calPercent}
                    />
                  </div>
                </div>
              </div>

              {/* Badges / Highlights */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 text-center text-xs font-bold">
                <div className="rounded-xl border border-sky-100 bg-white p-2.5 shadow-xs">
                  🌿 {activeCan.stats.juice}
                </div>
                <div className="rounded-xl border border-sky-100 bg-white p-2.5 shadow-xs">
                  ✨ Zero Artificial Flavors
                </div>
                <div className="rounded-xl border border-sky-100 bg-white p-2.5 shadow-xs">
                  🌱 Vegan & Gluten Free
                </div>
                <div className="rounded-xl border border-sky-100 bg-white p-2.5 shadow-xs">
                  🔋 Natural Electrolytes
                </div>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="mt-6 flex items-center justify-between border-t border-sky-100 pt-4">
              <button
                onClick={() =>
                  changeCanSlide(
                    (currentCanIndex - 1 + CAN_SPECS.length) % CAN_SPECS.length,
                    -1
                  )
                }
                className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-4 py-2 text-xs font-bold text-sky-950 transition-transform hover:scale-105 active:scale-95 shadow-xs"
              >
                ← Prev Can
              </button>

              {/* Bullet Pagination Indicators */}
              <div className="flex items-center gap-1.5">
                {CAN_SPECS.map((can, idx) => (
                  <button
                    key={can.id}
                    onClick={() => changeCanSlide(idx, idx > currentCanIndex ? 1 : -1)}
                    className={clsx(
                      "size-2.5 rounded-full transition-all duration-300",
                      idx === currentCanIndex
                        ? "w-6 bg-sky-950"
                        : "bg-sky-200 hover:bg-sky-400"
                    )}
                    aria-label={`Go to ${can.name} specs`}
                  />
                ))}
              </div>

              <button
                onClick={() =>
                  changeCanSlide((currentCanIndex + 1) % CAN_SPECS.length, 1)
                }
                className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-4 py-2 text-xs font-bold text-sky-950 transition-transform hover:scale-105 active:scale-95 shadow-xs"
              >
                Next Can →
              </button>
            </div>
          </div>
        </div>
      )}
    </Bounded>
  );
};

export default AlternatingText;
