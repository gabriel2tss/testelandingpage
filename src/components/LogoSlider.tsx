import { motion } from "motion/react";

const universities = [
  "MIT", "Stanford", "Harvard", "Oxford", "Cambridge", "ETH Zurich", "UC Berkeley", "Johns Hopkins"
];

export function LogoSlider() {
  return (
    <section className="py-24 border-y border-white/5 overflow-hidden bg-black/50" id="estudos">
      <div className="container mx-auto px-4 mb-12 text-center" id="slider-header">
        <h3 className="text-sm font-bold tracking-[0.2em] uppercase text-white/40" id="slider-title">
          Baseado em estudos de grandes instituições
        </h3>
      </div>
      
      <div className="relative flex overflow-hidden" id="slider-track-container">
        <div className="flex animate-scroll whitespace-nowrap" id="slider-track">
          {[...universities, ...universities].map((uni, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center px-12 py-4"
              id={`uni-logo-${index}`}
            >
              <span className="text-3xl md:text-4xl font-black text-white/20 hover:text-white/40 transition-colors cursor-default select-none tracking-tighter">
                {uni}
              </span>
            </div>
          ))}
        </div>
        
        {/* Gradient Masks */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" id="mask-left"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" id="mask-right"></div>
      </div>
    </section>
  );
}
