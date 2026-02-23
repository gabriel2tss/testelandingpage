import { Navbar, Hero } from "./components/Hero";
import { LogoSlider } from "./components/LogoSlider";
import { ValuePropositions } from "./components/ValuePropositions";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500 selection:text-black" id="app-root">
      <Navbar />
      <main id="main-content">
        <Hero />
        <LogoSlider />
        <ValuePropositions />
        
        {/* Final CTA Section */}
        <section className="py-32 text-center border-t border-white/5" id="final-cta">
          <div className="container mx-auto px-4" id="final-cta-container">
            <h2 className="text-4xl md:text-6xl mb-12" id="final-cta-title">Pronto para expandir <br/> sua realidade?</h2>
            <button className="px-12 py-6 bg-white text-black font-black rounded-full hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105 shadow-xl" id="final-cta-btn">
              Criar Conta Gratuita
            </button>
            <p className="mt-8 text-white/30 text-sm" id="final-cta-footer">
              Junte-se a milhares de mentes em transformação.
            </p>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 bg-black" id="app-footer">
        <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8" id="footer-content">
          <div className="flex items-center gap-2" id="footer-logo">
            <div className="w-6 h-6 bg-orange-500 rounded-full blur-[1px]" id="footer-logo-glow"></div>
            <span className="text-xl font-extrabold tracking-tighter" id="footer-brand">StrobeZen</span>
          </div>
          <div className="flex gap-8 text-sm text-white/40" id="footer-links">
            <a href="#" className="hover:text-white transition-colors" id="footer-privacy">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors" id="footer-terms">Termos</a>
            <a href="#" className="hover:text-white transition-colors" id="footer-contact">Contato</a>
          </div>
          <div className="text-sm text-white/20" id="footer-copyright">
            © 2026 StrobeZen. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
