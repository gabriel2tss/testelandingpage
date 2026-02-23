import { motion } from "motion/react";
import { Brain, Zap, ShieldCheck } from "lucide-react";

const propositions = [
  {
    icon: <Brain className="text-orange-500" size={32} />,
    title: "Neural Entrainment",
    description: "Sincronização da atividade cortical através de estímulos rítmicos visuais e auditivos, induzindo estados profundos de consciência mensuráveis por EEG.",
    tag: "Neurociência"
  },
  {
    icon: <Zap className="text-purple-500" size={32} />,
    title: "Modulação de Ondas Gama",
    description: "Protocolos baseados em pesquisas do MIT para modulação da atividade gama, otimizando marcadores de atenção e conectividade funcional do cérebro.",
    tag: "Alta Performance"
  },
  {
    icon: <ShieldCheck className="text-emerald-500" size={32} />,
    title: "Evidência Clínica",
    description: "Tecnologia fundamentada em estudos publicados na Nature e Cell, com efeitos mensuráveis na redução do estresse e aumento da clareza mental.",
    tag: "Científico"
  }
];

export function ValuePropositions() {
  return (
    <section className="py-32 relative overflow-hidden" id="tecnologia">
      <div className="container mx-auto px-4 relative z-10" id="propositions-container">
        <div className="text-center mb-20" id="propositions-header">
          <h2 className="text-4xl md:text-6xl mb-6" id="propositions-title">A Ciência da Consciência</h2>
          <p className="text-white/50 max-w-xl mx-auto" id="propositions-subtitle">
            Neuromodulação sensorial baseada em evidência científica sólida e protocolos replicados globalmente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="propositions-grid">
          {propositions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="glass p-10 rounded-3xl group hover:border-orange-500/30 transition-all"
              id={`prop-card-${index}`}
            >
              <div className="mb-8 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform" id={`prop-icon-${index}`}>
                {item.icon}
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-2 block" id={`prop-tag-${index}`}>
                {item.tag}
              </span>
              <h4 className="text-2xl font-bold mb-4" id={`prop-title-${index}`}>{item.title}</h4>
              <p className="text-white/50 leading-relaxed text-sm" id={`prop-desc-${index}`}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background Decorative */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20" id="prop-bg-fx">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent"></div>
      </div>
    </section>
  );
}
