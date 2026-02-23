import { motion } from "motion/react";
import { LogIn, ArrowRight } from "lucide-react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md border-b border-white/5"
      id="navbar"
    >
      <div className="flex items-center gap-2" id="logo-container">
        <div className="w-8 h-8 bg-orange-500 rounded-full blur-[2px] animate-pulse" id="logo-glow"></div>
        <span className="text-2xl font-extrabold tracking-tighter" id="brand-name">StrobeZen</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70" id="nav-links">
        <a href="#" className="hover:text-white transition-colors" id="nav-home">Início</a>
        <a href="#estudos" className="hover:text-white transition-colors" id="nav-studies">Estudos</a>
        <a href="#tecnologia" className="hover:text-white transition-colors" id="nav-tech">Tecnologia</a>
      </div>

      <div className="flex items-center gap-4" id="nav-actions">
        <button className="flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm font-semibold" id="login-btn">
          <LogIn size={16} />
          Entrar
        </button>
      </div>
    </motion.nav>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden" id="hero-section">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 z-0" id="hero-bg">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[120px] animate-pulse" id="bg-glow-1"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px]" id="bg-glow-2"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-center" id="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          id="hero-philosophy"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-orange-500/10 text-orange-500 rounded-full border border-orange-500/20" id="hero-tag">
            Expanda a sua realidade
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 text-gradient" id="hero-title">
            A verdadeira transformação <br />
            <span className="italic font-light">acontece por dentro.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 mb-12 leading-relaxed" id="hero-description">
            Tecnologia neurossensorial que expande sua consciência e eleva a prática meditativa a outro nível.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          id="hero-cta-container"
        >
          <button className="group relative inline-flex items-center gap-3 px-10 py-5 bg-orange-500 text-black font-bold rounded-full hover:bg-orange-400 transition-all shadow-[0_0_40px_rgba(242,125,38,0.3)]" id="cta-register">
            Começar Jornada
            <ArrowRight className="group-hover:translate-x-1 transition-transform" id="cta-icon" />
          </button>
        </motion.div>
      </div>

      {/* Decorative Element */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
        className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent z-10"
        id="hero-fade"
      ></motion.div>
    </section>
  );
}
