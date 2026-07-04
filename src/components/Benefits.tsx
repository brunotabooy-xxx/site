import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const benefits = [
  "Atendimento verdadeiramente personalizado",
  "Estratégias sob medida (sem fórmulas prontas)",
  "Transparência total nos resultados",
  "Relatórios claros e em tempo real",
  "Crescimento previsível e sustentável",
  "Equipe de especialistas focada no seu negócio",
  "Suporte rápido e eficiente",
  "Foco exclusivo em conversão e lucro"
];

export default function Benefits() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="glass-panel rounded-3xl p-8 md:p-16 relative overflow-hidden">
          {/* Gold glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-premium/10 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
              >
                Por que somos a <span className="italic font-normal text-gold-premium">escolha certa?</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[#E5E5E5]/60 font-light text-lg mb-8 leading-relaxed"
              >
                Diferente das agências tradicionais que entregam apenas "posts bonitos" ou relatórios confusos, nós operamos como parceiros estratégicos do seu negócio. Nosso foco é 100% no seu retorno sobre investimento.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <a
                  href="#diagnostico"
                  className="inline-flex px-8 py-4 bg-gold-premium text-black font-bold text-xs uppercase tracking-widest rounded-sm hover:brightness-110 transition-all duration-300"
                >
                  Quero escalar minha empresa
                </a>
              </motion.div>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3 bg-[#1A1A1A] border border-white/5 p-4 rounded-xl hover:border-gold-premium/50 transition-colors"
                >
                  <div className="mt-1 flex-shrink-0">
                    <Check className="w-5 h-5 text-gold-premium" />
                  </div>
                  <span className="text-[#E5E5E5]/80 font-medium text-sm">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
