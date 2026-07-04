import { motion } from 'motion/react';
import { Search, PenTool, Rocket, BarChart } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: "Passo 1",
    subtitle: "Entendemos sua empresa",
    description: "Mergulhamos no seu negócio, analisamos concorrentes, definimos seu cliente ideal e encontramos os gargalos atuais."
  },
  {
    icon: PenTool,
    title: "Passo 2",
    subtitle: "Criamos a estratégia",
    description: "Desenhamos um plano de ação claro, combinando tráfego, design e posicionamento para atingir suas metas."
  },
  {
    icon: Rocket,
    title: "Passo 3",
    subtitle: "Executamos",
    description: "Nossa equipe multidisciplinar entra em campo. Subimos campanhas, criamos conteúdo e colocamos a máquina para rodar."
  },
  {
    icon: BarChart,
    title: "Passo 4",
    subtitle: "Você acompanha",
    description: "Otimização contínua e relatórios transparentes. Você foca em atender os clientes, nós focamos em trazer mais."
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#080808] relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Método <span className="italic font-normal text-gold-premium">Comprovado</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#E5E5E5]/60 text-lg font-light"
          >
            Sem achismos. Trabalhamos com processos validados para garantir que seu investimento se transforme em lucro.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[2.5rem] left-0 w-full h-[1px] bg-white/5 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-20 h-20 rounded-xl bg-[#1A1A1A] border border-white/5 flex items-center justify-center mb-6 relative group overflow-hidden">
                  <div className="absolute inset-0 bg-gold-premium/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <step.icon className="w-8 h-8 text-gold-premium relative z-10" />
                </div>
                
                <div className="glass-panel p-6 rounded-xl w-full h-full relative mt-4">
                  {/* Small arrow pointing up on desktop */}
                  <div className="hidden md:block absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 bg-[#1A1A1A] border-l border-t border-gold-premium/15" />
                  
                  <span className="text-gold-premium text-[10px] tracking-widest uppercase mb-2 block font-bold">{step.title}</span>
                  <h3 className="text-sm font-bold text-white mb-2">{step.subtitle}</h3>
                  <p className="text-[#E5E5E5]/50 text-xs font-light leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
